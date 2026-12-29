-- LÀNG BIỂN A2, PHẦN 2/2 (hàm). Chạy SAU langbien_a2_1_bang.sql. Chạy toàn bộ tệp, đừng bôi đen một đoạn.
-- lấy (tạo nếu chưa có) ví của mình, sang ngày mới thì đặt lại hạn mức
create or replace function public.lb__wallet(p_uid uuid) returns public.lb_wallet
language plpgsql security definer set search_path = public as $$
declare w public.lb_wallet; td date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
begin
  insert into lb_wallet(uid) values (p_uid) on conflict (uid) do nothing;
  select * into w from lb_wallet where uid = p_uid for update;
  if w.day <> td then
    update lb_wallet set day=td, dep_vq=0, dep_dd=0, wd_vq=0, wd_dd=0, put_vq=0, put_dd=0 where uid=p_uid returning * into w;
  end if;
  return w;
end $$;
revoke all on function public.lb__wallet(uuid) from public, anon, authenticated;

create or replace function public.lb__state(p_uid uuid, p_game text) returns jsonb
language sql security definer set search_path = public as $$
  select jsonb_build_object(
    'xu', w.xu,
    'dep_left', 200 - case when p_game='vq' then w.dep_vq else w.dep_dd end,
    'wd_left',  200 - case when p_game='vq' then w.wd_vq  else w.wd_dd  end,
    'put_left', 20000 - case when p_game='vq' then w.put_vq else w.put_dd end,
    'chest', coalesce((select jsonb_object_agg(c.item, c.qty) from lb_chest c where c.uid = p_uid), '{}'::jsonb))
  from lb_wallet w where w.uid = p_uid $$;
revoke all on function public.lb__state(uuid, text) from public, anon, authenticated;

create or replace function public.lb_bank_get(p_game text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'chưa đăng nhập'; end if;
  if p_game not in ('vq','dd') then raise exception 'game sai'; end if;
  perform lb__wallet(u);
  return lb__state(u, p_game);
end $$;

-- gửi tiền game vào ví: p_xu Xu (người chơi trả p_xu*100 tiền game ở máy mình)
create or replace function public.lb_deposit(p_game text, p_xu int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); w public.lb_wallet; used int;
begin
  if u is null then raise exception 'chưa đăng nhập'; end if;
  if p_game not in ('vq','dd') then raise exception 'game sai'; end if;
  if p_xu is null or p_xu < 1 or p_xu > 200 then raise exception 'số Xu không hợp lệ'; end if;
  w := lb__wallet(u);
  used := case when p_game='vq' then w.dep_vq else w.dep_dd end;
  if used + p_xu > 200 then raise exception 'hết hạn mức gửi hôm nay'; end if;
  update lb_wallet set xu = xu + p_xu, updated_at = now(),
    dep_vq = dep_vq + case when p_game='vq' then p_xu else 0 end,
    dep_dd = dep_dd + case when p_game='dd' then p_xu else 0 end
  where uid = u;
  return lb__state(u, p_game);
end $$;

-- rút Xu ra tiền game: máy người chơi cộng p_xu*90 sau khi hàm trả về
create or replace function public.lb_withdraw(p_game text, p_xu int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); w public.lb_wallet; used int;
begin
  if u is null then raise exception 'chưa đăng nhập'; end if;
  if p_game not in ('vq','dd') then raise exception 'game sai'; end if;
  if p_xu is null or p_xu < 1 or p_xu > 200 then raise exception 'số Xu không hợp lệ'; end if;
  w := lb__wallet(u);
  used := case when p_game='vq' then w.wd_vq else w.wd_dd end;
  if used + p_xu > 200 then raise exception 'hết hạn mức rút hôm nay'; end if;
  if w.xu < p_xu then raise exception 'không đủ Xu'; end if;
  update lb_wallet set xu = xu - p_xu, updated_at = now(),
    wd_vq = wd_vq + case when p_game='vq' then p_xu else 0 end,
    wd_dd = wd_dd + case when p_game='dd' then p_xu else 0 end
  where uid = u;
  return lb__state(u, p_game);
end $$;

-- gửi đồ của game mình vào kho chung
create or replace function public.lb_put(p_game text, p_item text, p_qty int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); w public.lb_wallet; it public.lb_items; val int; used int; have int;
begin
  if u is null then raise exception 'chưa đăng nhập'; end if;
  if p_game not in ('vq','dd') then raise exception 'game sai'; end if;
  if p_qty is null or p_qty < 1 or p_qty > 20 then raise exception 'số lượng không hợp lệ'; end if;
  select * into it from lb_items where id = p_item;
  if not found or it.src <> p_game then raise exception 'món này không gửi được'; end if;
  w := lb__wallet(u);
  val := it.price * p_qty;
  used := case when p_game='vq' then w.put_vq else w.put_dd end;
  if used + val > 20000 then raise exception 'hết hạn mức gửi đồ hôm nay'; end if;
  select coalesce(sum(qty),0) into have from lb_chest where uid = u;
  if have + p_qty > 200 then raise exception 'kho chung đầy'; end if;
  insert into lb_chest(uid,item,qty) values (u,p_item,p_qty)
    on conflict (uid,item) do update set qty = lb_chest.qty + excluded.qty;
  update lb_wallet set updated_at = now(),
    put_vq = put_vq + case when p_game='vq' then val else 0 end,
    put_dd = put_dd + case when p_game='dd' then val else 0 end
  where uid = u;
  return lb__state(u, p_game);
end $$;

-- nhận đồ của game kia từ kho chung
create or replace function public.lb_take(p_game text, p_item text, p_qty int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); it public.lb_items; q int;
begin
  if u is null then raise exception 'chưa đăng nhập'; end if;
  if p_game not in ('vq','dd') then raise exception 'game sai'; end if;
  if p_qty is null or p_qty < 1 or p_qty > 99 then raise exception 'số lượng không hợp lệ'; end if;
  select * into it from lb_items where id = p_item;
  if not found or it.src = p_game then raise exception 'món này không nhận ở đây được'; end if;
  perform lb__wallet(u);
  select qty into q from lb_chest where uid = u and item = p_item for update;
  if q is null or q < p_qty then raise exception 'kho không đủ món này'; end if;
  if q = p_qty then delete from lb_chest where uid = u and item = p_item;
  else update lb_chest set qty = qty - p_qty where uid = u and item = p_item; end if;
  return lb__state(u, p_game);
end $$;

revoke all on function public.lb_bank_get(text), public.lb_deposit(text,int), public.lb_withdraw(text,int),
  public.lb_put(text,text,int), public.lb_take(text,text,int) from public, anon;
grant execute on function public.lb_bank_get(text), public.lb_deposit(text,int), public.lb_withdraw(text,int),
  public.lb_put(text,text,int), public.lb_take(text,text,int) to authenticated;

notify pgrst, 'reload schema';
select case when not exists(select 1 from pg_stat_user_tables where schemaname='public' and relname='dd_save' and n_live_tup>0) then 'SAI CO SO DU LIEU: chuyen sang du an cua game'
  when (select count(*) from pg_proc where proname in ('lb_bank_get','lb_deposit','lb_withdraw','lb_put','lb_take'))=5
  then 'PHAN 2 OK' else 'PHAN 2 THIEU' end as ket_qua,
  (select count(*) from pg_proc where proname in ('lb_bank_get','lb_deposit','lb_withdraw','lb_put','lb_take')) as so_ham;
