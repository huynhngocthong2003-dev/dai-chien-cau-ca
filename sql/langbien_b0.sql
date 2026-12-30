-- LÀNG BIỂN B0: phiên bản máy chủ + số liệu ẩn danh theo ngày.
-- Chạy được độc lập với A1/A2. Chỉ tạo bảng mới (lb_meta, lb_seen, lb_stat_day) và hàm; không sửa bảng cũ.
-- Xem số liệu: select * from lb_stat_day order by day desc, game;

-- muối bí mật để băm mã người chơi (sinh một lần, người chơi không đọc được)
create table if not exists public.lb_meta(k text primary key, v text not null);
alter table public.lb_meta enable row level security;
revoke all on public.lb_meta from anon, authenticated;
insert into public.lb_meta(k,v) values ('salt', md5(random()::text || clock_timestamp()::text || random()::text))
  on conflict (k) do nothing;

-- phiên bản = các phần đã chạy: 1 = A1 hồ sơ, 2 = A2 ví và kho, 3 = B0 số liệu, 4 = B1 món quán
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

-- ai đã báo hôm nay: chỉ giữ mã băm (muối + mã người chơi + ngày), đổi mỗi ngày, xóa sau 7 ngày
create table if not exists public.lb_seen(
  day date not null, game text not null check (game in ('vq','dd')), h text not null,
  last_at timestamptz not null default now(),
  primary key (day, game, h));
alter table public.lb_seen enable row level security;
revoke all on public.lb_seen from anon, authenticated;

create table if not exists public.lb_stat_day(
  day date not null, game text not null check (game in ('vq','dd')),
  players int not null default 0, reports int not null default 0,
  earn bigint not null default 0, spend bigint not null default 0, minutes int not null default 0,
  primary key (day, game));
alter table public.lb_stat_day enable row level security;
revoke all on public.lb_stat_day from anon, authenticated;

-- game gửi mỗi 5 phút: tiền sinh ra, tiền tiêu, số phút chơi kể từ lần trước
create or replace function public.lb_stat_add(p_game text, p_earn int, p_spend int, p_min int) returns void
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); td date := (now() at time zone 'Asia/Ho_Chi_Minh')::date; hh text; prev timestamptz; first boolean := false;
begin
  if u is null or p_game not in ('vq','dd') then return; end if;
  hh := md5((select v from lb_meta where k='salt') || u::text || td::text || p_game);
  select last_at into prev from lb_seen where day=td and game=p_game and h=hh;
  if prev is null then
    insert into lb_seen(day,game,h) values (td,p_game,hh) on conflict do nothing; first := true;
  elsif prev > now() - interval '60 seconds' then return;  -- chống gửi dồn
  else update lb_seen set last_at = now() where day=td and game=p_game and h=hh; end if;
  insert into lb_stat_day(day,game) values (td,p_game) on conflict do nothing;
  update lb_stat_day set
    players = players + case when first then 1 else 0 end,
    reports = reports + 1,
    earn  = earn  + least(greatest(coalesce(p_earn,0),0), 200000),
    spend = spend + least(greatest(coalesce(p_spend,0),0), 200000),
    minutes = minutes + least(greatest(coalesce(p_min,0),0), 10)
  where day=td and game=p_game;
  if random() < 0.02 then delete from lb_seen where day < td - 7; end if;
end $$;
revoke all on function public.lb_stat_add(text,int,int,int) from public, anon;
grant execute on function public.lb_stat_add(text,int,int,int) to authenticated;

notify pgrst, 'reload schema';
-- chỉ báo OK khi đang ở đúng cơ sở dữ liệu của game (có bản lưu Deep Diver)
select case when not exists(select 1 from pg_stat_user_tables where schemaname='public' and relname='dd_save' and n_live_tup>0)
  then 'SAI CO SO DU LIEU: chuyen sang du an cua game'
  else 'B0 OK' end as ket_qua, public.lb_version() as phien_ban_may_chu;
