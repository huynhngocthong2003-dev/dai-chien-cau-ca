-- LÀNG BIỂN B4: Làng cùng xây. Chạy SAU B3. Chỉ tạo bảng mới (lb_build, lb_build_give) và hàm; thay hàm lb_mk_buy (phí chợ 3% khi có Chợ Đêm).
-- Mỗi lúc chỉ xây một công trình chung cho cả máy chủ. Người chơi góp đồ biển (dd:), đồ làng (vq:) từ kho chung và Xu trong ví.
-- Điểm góp = giá gốc của đồ; 1 Xu = 100 điểm. Phần nào đủ thì không nhận thêm phần đó. Đủ cả ba phần thì xong, mở công trình kế tiếp.
create table if not exists public.lb_build(
  id text primary key, ord int not null unique, name text not null,
  need_xu int not null, need_sea int not null, need_land int not null,
  got_xu int not null default 0, got_sea int not null default 0, got_land int not null default 0,
  done_at timestamptz);
alter table public.lb_build enable row level security;
revoke all on public.lb_build from anon, authenticated;
insert into public.lb_build(id,ord,name,need_xu,need_sea,need_land) values
  ('haidang',1,'Hải Đăng',300,20000,15000),
  ('bencang',2,'Bến Cảng',600,40000,30000),
  ('chodem',3,'Chợ Đêm',1000,60000,50000)
on conflict (id) do nothing;

create table if not exists public.lb_build_give(
  id bigserial primary key, uid uuid not null references auth.users(id) on delete cascade,
  build text not null references public.lb_build(id), pts int not null, at timestamptz not null default now());
create index if not exists lb_build_give_at on public.lb_build_give(at desc);
alter table public.lb_build_give enable row level security;
revoke all on public.lb_build_give from anon, authenticated;

create or replace function public.lb__vweek() returns timestamptz language sql stable as $$
  select (date_trunc('week', now() at time zone 'Asia/Ho_Chi_Minh')) at time zone 'Asia/Ho_Chi_Minh' $$;

create or replace function public.lb__vil(u uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'cur', (select jsonb_build_object('id',b.id,'name',b.name,'need_xu',b.need_xu,'need_sea',b.need_sea,'need_land',b.need_land,
             'got_xu',b.got_xu,'got_sea',b.got_sea,'got_land',b.got_land,
             'people',(select count(distinct g.uid) from lb_build_give g where g.build=b.id))
            from lb_build b where b.done_at is null order by b.ord limit 1),
    'done', coalesce((select jsonb_agg(b.id order by b.ord) from lb_build b where b.done_at is not null),'[]'::jsonb),
    'top', coalesce((select jsonb_agg(jsonb_build_object('name',t.name,'pts',t.pts) order by t.pts desc) from
             (select coalesce(nullif(p.name,''),'Người chơi') as name, sum(g.pts)::int as pts from lb_build_give g left join lb_profile p on p.uid=g.uid
              where g.at >= lb__vweek() group by g.uid, p.name order by sum(g.pts) desc limit 5) t),'[]'::jsonb),
    'me', case when u is null then null else (select coalesce(sum(pts),0)::int from lb_build_give where uid=u and at >= lb__vweek()) end) $$;
revoke all on function public.lb__vil(uuid) from public, anon, authenticated;

create or replace function public.lb_vil_get(p_game text) returns jsonb
language sql stable security definer set search_path = public as $$ select lb__vil(auth.uid()) $$;

-- p_item: góp đồ trong kho chung (p_qty cái); hoặc p_item null và p_xu > 0: góp Xu
create or replace function public.lb_vil_give(p_game text, p_item text, p_qty int, p_xu int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); b public.lb_build; it public.lb_items; q int; pts int; w public.lb_wallet; side text;
begin
  if u is null then raise exception 'chưa đăng nhập'; end if;
  if p_game not in ('vq','dd') then raise exception 'game sai'; end if;
  select * into b from lb_build where done_at is null order by ord limit 1 for update;
  if not found then raise exception 'làng đã xây xong mọi công trình'; end if;
  w := lb__wallet(u);
  if p_item is null then
    if p_xu is null or p_xu < 1 or p_xu > 500 then raise exception 'góp từ 1 đến 500 Xu'; end if;
    if b.got_xu >= b.need_xu then raise exception 'phần Xu đã đủ'; end if;
    if w.xu < p_xu then raise exception 'không đủ Xu'; end if;
    update lb_wallet set xu = xu - p_xu, updated_at=now() where uid=u;
    update lb_build set got_xu = least(need_xu, got_xu + p_xu) where id=b.id;
    pts := p_xu * 100;
  else
    if p_qty is null or p_qty < 1 or p_qty > 50 then raise exception 'số lượng từ 1 đến 50'; end if;
    select * into it from lb_items where id=p_item;
    if not found then raise exception 'món này không góp được'; end if;
    side := case when p_item like 'dd:%' then 'sea' else 'land' end;
    if side='sea' and b.got_sea >= b.need_sea then raise exception 'phần đồ biển đã đủ'; end if;
    if side='land' and b.got_land >= b.need_land then raise exception 'phần đồ làng đã đủ'; end if;
    select qty into q from lb_chest where uid=u and item=p_item for update;
    if q is null or q < p_qty then raise exception 'kho chung không đủ món này'; end if;
    if q = p_qty then delete from lb_chest where uid=u and item=p_item; else update lb_chest set qty=qty-p_qty where uid=u and item=p_item; end if;
    pts := it.price * p_qty;
    if side='sea' then update lb_build set got_sea = least(need_sea, got_sea + pts) where id=b.id;
    else update lb_build set got_land = least(need_land, got_land + pts) where id=b.id; end if;
  end if;
  insert into lb_build_give(uid,build,pts) values (u,b.id,pts);
  update lb_build set done_at = now() where id=b.id and got_xu>=need_xu and got_sea>=need_sea and got_land>=need_land;
  return jsonb_build_object('bank', lb__state(u,p_game), 'vil', lb__vil(u), 'pts', pts);
end $$;

revoke all on function public.lb_vil_get(text), public.lb_vil_give(text,text,int,int) from public, anon;
grant execute on function public.lb_vil_get(text) to anon, authenticated;
grant execute on function public.lb_vil_give(text,text,int,int) to authenticated;

-- Chợ Đêm xong: phí chợ 3%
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
  fee := round(m.price * case when exists(select 1 from lb_build where id='chodem' and done_at is not null) then 0.03 else 0.05 end)::int;
  update lb_wallet set xu = xu - m.price, updated_at=now() where uid=u;
  insert into lb_wallet(uid) values (m.seller) on conflict (uid) do nothing;
  update lb_wallet set xu = xu + (m.price - fee), updated_at=now() where uid=m.seller;
  update lb_market set status='sold', buyer=u, done_at=now() where id=m.id;
  perform lb__give(u, m.item, m.qty);
  return lb__state(u,p_game);
end $$;
revoke all on function public.lb_mk_buy(text,bigint,text) from public, anon;
grant execute on function public.lb_mk_buy(text,bigint,text) to authenticated;

-- phiên bản 7 = có làng cùng xây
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
  else 'B4 OK' end as ket_qua, public.lb_version() as phien_ban_may_chu;
