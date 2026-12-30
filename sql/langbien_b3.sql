-- LÀNG BIỂN B3: Chợ chung. Chạy SAU B2. Chỉ tạo bảng mới lb_market và hàm; không sửa bảng cũ.
-- Đồ bày bán lấy từ kho chung (máy chủ giữ); giá bằng Xu Làng. Mua: người mua trả đủ, người bán nhận 95% (5% phí rút khỏi game).
-- Giá cho phép: từ 1/2 đến 3 lần giá gốc (giá gốc 100 tiền game = 1 Xu). Tối đa 10 món đang bày mỗi người; quá 3 ngày tự về kho.
-- Bán riêng: có mã 6 ký tự, không hiện ở chợ, chỉ người có mã mua được.
create table if not exists public.lb_market(
  id bigserial primary key,
  seller uuid not null references auth.users(id) on delete cascade,
  item text not null references public.lb_items(id),
  qty int not null check (qty between 1 and 20),
  price int not null check (price between 1 and 1000000),
  code text,
  status text not null default 'open' check (status in ('open','sold','back')),
  buyer uuid, created_at timestamptz not null default now(), done_at timestamptz);
create index if not exists lb_market_open on public.lb_market(status, created_at desc);
alter table public.lb_market enable row level security;
revoke all on public.lb_market from anon, authenticated;

create or replace function public.lb__give(p_uid uuid, p_item text, p_qty int) returns void
language sql security definer set search_path = public as $$
  insert into lb_chest(uid,item,qty) values (p_uid,p_item,p_qty)
  on conflict (uid,item) do update set qty = least(999, lb_chest.qty + excluded.qty) $$;
revoke all on function public.lb__give(uuid,text,int) from public, anon, authenticated;

-- món quá 3 ngày chưa bán: trả về kho người bán
create or replace function public.lb__mkexpire() returns void
language plpgsql security definer set search_path = public as $$
declare r record;
begin
  for r in select * from lb_market where status='open' and created_at < now() - interval '3 days' for update skip locked loop
    update lb_market set status='back', done_at=now() where id=r.id;
    perform lb__give(r.seller, r.item, r.qty);
  end loop;
end $$;
revoke all on function public.lb__mkexpire() from public, anon, authenticated;

create or replace function public.lb__mkrow(m public.lb_market, me uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('id',m.id,'item',m.item,'qty',m.qty,'price',m.price,'mine',m.seller=me,
    'code',case when m.seller=me then m.code end,
    'name',coalesce(nullif((select p.name from lb_profile p where p.uid=m.seller),''),'Người chơi'),
    'left',greatest(0,extract(epoch from (m.created_at + interval '3 days' - now()))::int/3600)) $$;
revoke all on function public.lb__mkrow(public.lb_market, uuid) from public, anon, authenticated;

create or replace function public.lb_mk_list(p_game text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'chưa đăng nhập'; end if;
  perform lb__mkexpire();
  return jsonb_build_object(
    'list', coalesce((select jsonb_agg(lb__mkrow(m,u) order by m.created_at desc) from
      (select * from lb_market where status='open' and code is null and seller<>u order by created_at desc limit 60) m),'[]'::jsonb),
    'mine', coalesce((select jsonb_agg(lb__mkrow(m,u) order by m.created_at desc) from lb_market m where m.status='open' and m.seller=u),'[]'::jsonb),
    'px', coalesce((select jsonb_object_agg(c.item, i.price) from lb_chest c join lb_items i on i.id=c.item where c.uid=u),'{}'::jsonb));
end $$;

create or replace function public.lb_mk_sell(p_game text, p_item text, p_qty int, p_price int, p_private boolean) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); it public.lb_items; v int; q int; c text; n int;
begin
  if u is null then raise exception 'chưa đăng nhập'; end if;
  if p_game not in ('vq','dd') then raise exception 'game sai'; end if;
  if p_qty is null or p_qty < 1 or p_qty > 20 then raise exception 'số lượng từ 1 đến 20'; end if;
  select * into it from lb_items where id=p_item;
  if not found then raise exception 'món này không bán được'; end if;
  v := greatest(1, round(it.price * p_qty / 100.0)::int);
  if p_price is null or p_price < greatest(1, v/2) or p_price > greatest(3, v*3) then
    raise exception 'giá phải từ % đến % Xu', greatest(1, v/2), greatest(3, v*3); end if;
  select count(*) into n from lb_market where seller=u and status='open';
  if n >= 10 then raise exception 'đang bày đủ 10 món, thu về bớt đã'; end if;
  perform lb__wallet(u);
  select qty into q from lb_chest where uid=u and item=p_item for update;
  if q is null or q < p_qty then raise exception 'kho chung không đủ món này'; end if;
  if q = p_qty then delete from lb_chest where uid=u and item=p_item; else update lb_chest set qty=qty-p_qty where uid=u and item=p_item; end if;
  if p_private then
    loop
      c := ''; for i in 1..6 loop c := c || substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 1 + floor(random()*32)::int, 1); end loop;
      exit when not exists(select 1 from lb_market where code=c and status='open');
    end loop;
  end if;
  insert into lb_market(seller,item,qty,price,code) values (u,p_item,p_qty,p_price,c);
  return lb__state(u,p_game) || jsonb_build_object('code',c);
end $$;

create or replace function public.lb_mk_buy(p_game text, p_id bigint, p_code text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); m public.lb_market; w public.lb_wallet; have int; fee int;
begin
  if u is null then raise exception 'chưa đăng nhập'; end if;
  if p_game not in ('vq','dd') then raise exception 'game sai'; end if;
  select * into m from lb_market where id=p_id for update;
  if not found or m.status<>'open' or m.created_at < now() - interval '3 days' then raise exception 'món này đã được bán hoặc thu về'; end if;
  if m.seller=u then raise exception 'không mua được món của mình'; end if;
  if m.code is not null and m.code is distinct from upper(coalesce(p_code,'')) then raise exception 'sai mã'; end if;
  w := lb__wallet(u);
  if w.xu < m.price then raise exception 'không đủ Xu'; end if;
  select coalesce(sum(qty),0) into have from lb_chest where uid=u;
  if have + m.qty > 200 then raise exception 'kho chung đầy'; end if;
  fee := round(m.price * 0.05)::int;
  update lb_wallet set xu = xu - m.price, updated_at=now() where uid=u;
  insert into lb_wallet(uid) values (m.seller) on conflict (uid) do nothing;
  update lb_wallet set xu = xu + (m.price - fee), updated_at=now() where uid=m.seller;
  update lb_market set status='sold', buyer=u, done_at=now() where id=m.id;
  perform lb__give(u, m.item, m.qty);
  return lb__state(u,p_game);
end $$;

create or replace function public.lb_mk_cancel(p_game text, p_id bigint) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); m public.lb_market;
begin
  if u is null then raise exception 'chưa đăng nhập'; end if;
  if p_game not in ('vq','dd') then raise exception 'game sai'; end if;
  select * into m from lb_market where id=p_id and seller=u for update;
  if not found or m.status<>'open' then raise exception 'món này đã được bán hoặc thu về'; end if;
  update lb_market set status='back', done_at=now() where id=m.id;
  perform lb__wallet(u);
  perform lb__give(u, m.item, m.qty);
  return lb__state(u,p_game);
end $$;

create or replace function public.lb_mk_code(p_game text, p_code text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); m public.lb_market;
begin
  if u is null then raise exception 'chưa đăng nhập'; end if;
  perform lb__mkexpire();
  select * into m from lb_market where code=upper(coalesce(p_code,'')) and status='open';
  if not found then return null; end if;
  return lb__mkrow(m,u);
end $$;

revoke all on function public.lb_mk_list(text), public.lb_mk_sell(text,text,int,int,boolean), public.lb_mk_buy(text,bigint,text),
  public.lb_mk_cancel(text,bigint), public.lb_mk_code(text,text) from public, anon;
grant execute on function public.lb_mk_list(text), public.lb_mk_sell(text,text,int,int,boolean), public.lb_mk_buy(text,bigint,text),
  public.lb_mk_cancel(text,bigint), public.lb_mk_code(text,text) to authenticated;

-- phiên bản 6 = có chợ
create or replace function public.lb_version() returns int
language plpgsql stable security definer set search_path = public as $$
begin
  if to_regprocedure('public.lb_profile_get()') is null then return 0; end if;
  if to_regprocedure('public.lb_bank_get(text)') is null then return 1; end if;
  if to_regprocedure('public.lb_stat_add(text,integer,integer,integer)') is null then return 2; end if;
  if not exists(select 1 from lb_items where id='vq:qh_chaonhim') then return 3; end if;
  if not exists(select 1 from lb_items where id='vq:ghe3') then return 4; end if;
  if to_regprocedure('public.lb_mk_buy(text,bigint,text)') is null then return 5; end if;
  if to_regprocedure('public.lb_vil_give(text,text,integer,integer)') is null then return 6; end if;
  if to_regprocedure('public.lb_vq_claim(text)') is null then return 7; end if;
  return 8;
end $$;
revoke all on function public.lb_version() from public;
grant execute on function public.lb_version() to anon, authenticated;

notify pgrst, 'reload schema';
select case when not exists(select 1 from pg_stat_user_tables where schemaname='public' and relname='dd_save' and n_live_tup>0)
  then 'SAI CO SO DU LIEU: chuyen sang du an cua game'
  else 'B3 OK' end as ket_qua, public.lb_version() as phien_ban_may_chu;
