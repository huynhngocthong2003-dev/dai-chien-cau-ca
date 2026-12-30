-- LÀNG BIỂN B4b: Việc làng trong tuần (cần nhiều nghề) và bảng nghề chung theo tuần. Chạy SAU B4.
-- Chỉ tạo bảng mới (lb_vq_week, lb_vq_give, lb_vq_claim) và hàm; không sửa bảng cũ.
-- Mỗi tuần (thứ Hai, giờ VN) cả máy chủ có một việc làng gồm bốn phần theo nghề:
--   Lặn biển (đồ dd:), Thủy sản (vq:nc_), Săn bắn (vq:n_), Nấu ăn (các món vq: còn lại, trừ ghe).
-- Góp đồ từ kho chung, điểm = giá gốc x số lượng. Đủ cả bốn phần thì xong; ai góp từ 100 điểm được nhận thưởng Xu:
--   10 Xu + 10 Xu cho mỗi nghề mình có góp (tối đa 50). Nhận được trong tuần đó và tuần kế tiếp.

create table if not exists public.lb_vq_week(
  wk date primary key,
  got_sea int not null default 0, got_fish int not null default 0, got_meat int not null default 0, got_cook int not null default 0,
  done_at timestamptz);
alter table public.lb_vq_week enable row level security;
revoke all on public.lb_vq_week from anon, authenticated;

create table if not exists public.lb_vq_give(
  id bigserial primary key, uid uuid not null references auth.users(id) on delete cascade,
  wk date not null, part text not null check (part in ('sea','fish','meat','cook')), pts int not null, at timestamptz not null default now());
create index if not exists lb_vq_give_wk on public.lb_vq_give(wk, part);
alter table public.lb_vq_give enable row level security;
revoke all on public.lb_vq_give from anon, authenticated;

create table if not exists public.lb_vq_claim(
  uid uuid not null references auth.users(id) on delete cascade, wk date not null, xu int not null, at timestamptz not null default now(),
  primary key (uid, wk));
alter table public.lb_vq_claim enable row level security;
revoke all on public.lb_vq_claim from anon, authenticated;

create or replace function public.lb__vqwk() returns date language sql stable as $$
  select date_trunc('week', now() at time zone 'Asia/Ho_Chi_Minh')::date $$;

-- mức cần mỗi phần
create or replace function public.lb__vqneed(p text) returns int language sql immutable as $$
  select case p when 'sea' then 6000 when 'fish' then 4000 when 'meat' then 2500 when 'cook' then 6000 else 0 end $$;

create or replace function public.lb__vqpart(p_item text) returns text language sql immutable as $$
  select case when p_item like 'dd:%' then 'sea'
              when p_item like 'vq:nc\_%' then 'fish'
              when p_item like 'vq:n\_%' then 'meat'
              when p_item like 'vq:ghe%' then null
              when p_item like 'vq:%' then 'cook' end $$;

create or replace function public.lb__vqtop(w date, p text) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('name',t.name,'pts',t.pts) order by t.pts desc),'[]'::jsonb) from
   (select coalesce(nullif(pr.name,''),'Người chơi') as name, sum(g.pts)::int as pts
    from lb_vq_give g left join lb_profile pr on pr.uid=g.uid
    where g.wk=w and g.part=p group by g.uid, pr.name order by sum(g.pts) desc limit 3) t $$;
revoke all on function public.lb__vqtop(date,text) from public, anon, authenticated;

-- thưởng của người u cho tuần w (0 nếu chưa đủ điều kiện)
create or replace function public.lb__vqprize(u uuid, w date) returns int
language sql stable security definer set search_path = public as $$
  select case when coalesce(sum(pts),0) < 100 then 0 else least(50, 10 + 10*count(distinct part))::int end
  from lb_vq_give where uid=u and wk=w $$;
revoke all on function public.lb__vqprize(uuid,date) from public, anon, authenticated;

create or replace function public.lb__vq(u uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare w date := lb__vqwk(); r public.lb_vq_week; pw date := lb__vqwk() - 7; pr public.lb_vq_week; mine jsonb := null; claim int := 0;
begin
  select * into r from lb_vq_week where wk=w;
  select * into pr from lb_vq_week where wk=pw;
  if u is not null then
    select coalesce(jsonb_object_agg(part, s),'{}'::jsonb) into mine from (select part, sum(pts)::int s from lb_vq_give where uid=u and wk=w group by part) x;
    if r.done_at is not null and not exists(select 1 from lb_vq_claim where uid=u and wk=w) then claim := claim + lb__vqprize(u,w); end if;
    if pr.done_at is not null and not exists(select 1 from lb_vq_claim where uid=u and wk=pw) then claim := claim + lb__vqprize(u,pw); end if;
  end if;
  return jsonb_build_object('wk', w, 'n', (w - date '2024-01-01')/7,
    'need', jsonb_build_object('sea',lb__vqneed('sea'),'fish',lb__vqneed('fish'),'meat',lb__vqneed('meat'),'cook',lb__vqneed('cook')),
    'got', jsonb_build_object('sea',coalesce(r.got_sea,0),'fish',coalesce(r.got_fish,0),'meat',coalesce(r.got_meat,0),'cook',coalesce(r.got_cook,0)),
    'done', r.done_at is not null,
    'people', (select count(distinct uid) from lb_vq_give where wk=w),
    'top', jsonb_build_object('sea',lb__vqtop(w,'sea'),'fish',lb__vqtop(w,'fish'),'meat',lb__vqtop(w,'meat'),'cook',lb__vqtop(w,'cook')),
    'me', mine, 'claim', claim);
end $$;
revoke all on function public.lb__vq(uuid) from public, anon, authenticated;

create or replace function public.lb_vq_get(p_game text) returns jsonb
language sql stable security definer set search_path = public as $$ select lb__vq(auth.uid()) $$;

create or replace function public.lb_vq_give(p_game text, p_item text, p_qty int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); w date := lb__vqwk(); r public.lb_vq_week; it public.lb_items; q int; pts int; p text; got int;
begin
  if u is null then raise exception 'chưa đăng nhập'; end if;
  if p_game not in ('vq','dd') then raise exception 'game sai'; end if;
  if p_qty is null or p_qty < 1 or p_qty > 50 then raise exception 'số lượng từ 1 đến 50'; end if;
  select * into it from lb_items where id=p_item;
  p := lb__vqpart(p_item);
  if it.id is null or p is null then raise exception 'món này không góp được'; end if;
  insert into lb_vq_week(wk) values (w) on conflict do nothing;
  select * into r from lb_vq_week where wk=w for update;
  if r.done_at is not null then raise exception 'việc làng tuần này đã xong'; end if;
  got := case p when 'sea' then r.got_sea when 'fish' then r.got_fish when 'meat' then r.got_meat else r.got_cook end;
  if got >= lb__vqneed(p) then raise exception 'phần này đã đủ'; end if;
  select qty into q from lb_chest where uid=u and item=p_item for update;
  if q is null or q < p_qty then raise exception 'kho chung không đủ món này'; end if;
  if q = p_qty then delete from lb_chest where uid=u and item=p_item; else update lb_chest set qty=qty-p_qty where uid=u and item=p_item; end if;
  pts := it.price * p_qty;
  update lb_vq_week set
    got_sea  = case when p='sea'  then least(lb__vqneed('sea'),  got_sea  + pts) else got_sea  end,
    got_fish = case when p='fish' then least(lb__vqneed('fish'), got_fish + pts) else got_fish end,
    got_meat = case when p='meat' then least(lb__vqneed('meat'), got_meat + pts) else got_meat end,
    got_cook = case when p='cook' then least(lb__vqneed('cook'), got_cook + pts) else got_cook end
  where wk=w;
  insert into lb_vq_give(uid,wk,part,pts) values (u,w,p,pts);
  update lb_vq_week set done_at = now() where wk=w and done_at is null
    and got_sea>=lb__vqneed('sea') and got_fish>=lb__vqneed('fish') and got_meat>=lb__vqneed('meat') and got_cook>=lb__vqneed('cook');
  return jsonb_build_object('bank', lb__state(u,p_game), 'vq', lb__vq(u), 'pts', pts, 'part', p);
end $$;

-- nhận thưởng: tuần này và tuần trước, nếu việc làng đã xong và mình góp từ 100 điểm
create or replace function public.lb_vq_claim(p_game text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); w date; x int; tot int := 0;
begin
  if u is null then raise exception 'chưa đăng nhập'; end if;
  if p_game not in ('vq','dd') then raise exception 'game sai'; end if;
  perform lb__wallet(u);
  perform 1 from lb_wallet where uid=u for update;
  foreach w in array array[lb__vqwk(), lb__vqwk() - 7] loop
    if exists(select 1 from lb_vq_week where wk=w and done_at is not null) and not exists(select 1 from lb_vq_claim where uid=u and wk=w) then
      x := lb__vqprize(u,w);
      if x > 0 then insert into lb_vq_claim(uid,wk,xu) values (u,w,x); tot := tot + x; end if;
    end if;
  end loop;
  if tot = 0 then raise exception 'chưa có thưởng để nhận'; end if;
  update lb_wallet set xu = xu + tot, updated_at=now() where uid=u;
  return jsonb_build_object('bank', lb__state(u,p_game), 'vq', lb__vq(u), 'xu', tot);
end $$;

revoke all on function public.lb_vq_get(text), public.lb_vq_give(text,text,int), public.lb_vq_claim(text) from public, anon;
grant execute on function public.lb_vq_get(text) to anon, authenticated;
grant execute on function public.lb_vq_give(text,text,int), public.lb_vq_claim(text) to authenticated;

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
  else 'B4b OK' end as ket_qua, public.lb_version() as phien_ban_may_chu;
