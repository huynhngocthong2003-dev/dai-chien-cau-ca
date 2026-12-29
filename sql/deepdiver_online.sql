-- =====================================================================
-- DEEP DIVER · LƯU ĐÁM MÂY, BẢNG XẾP HẠNG, NHIỆM VỤ NHÓM THEO TUẦN
-- Chạy MỘT LẦN trong Supabase: Dashboard → SQL Editor → New query → dán → Run.
-- Chỉ TẠO MỚI 3 bảng dd_save, dd_stats, dd_week và 3 hàm dd_top, dd_week_total, dd_week_add.
-- Không sửa/xóa bảng nào đang có (kể cả các bảng vq_ của Vườn Quê). Chạy lại nhiều lần cũng không sao.
-- Dùng chung tài khoản đăng nhập (auth.users) với Vườn Quê.
-- =====================================================================

-- 1) BẢN LƯU: mỗi người chỉ đọc/ghi bản của chính mình
create table if not exists public.dd_save (
  uid        uuid primary key default auth.uid(),
  data       jsonb  not null,
  name       text   not null default '',
  money      bigint not null default 0,
  xp         int    not null default 0,
  best       int    not null default 0,
  updated_at timestamptz not null default now(),
  constraint dd_save_size check (pg_column_size(data) <= 1000000),
  constraint dd_save_name check (char_length(name) <= 24)
);
alter table public.dd_save enable row level security;
drop policy if exists dd_save_read on public.dd_save;
create policy dd_save_read on public.dd_save for select to authenticated using (uid = auth.uid());
drop policy if exists dd_save_ins on public.dd_save;
create policy dd_save_ins on public.dd_save for insert to authenticated with check (uid = auth.uid());
drop policy if exists dd_save_upd on public.dd_save;
create policy dd_save_upd on public.dd_save for update to authenticated using (uid = auth.uid()) with check (uid = auth.uid());
revoke all on public.dd_save from anon;
grant select, insert, update on public.dd_save to authenticated;

-- 2) CHỈ SỐ CHO BẢNG XẾP HẠNG: mỗi người ghi dòng của mình; không ai đọc trực tiếp (xem qua hàm dd_top)
create table if not exists public.dd_stats (
  uid        uuid primary key default auth.uid(),
  name       text    not null default '' check (char_length(name) <= 24),
  best       int     not null default 0 check (best between 0 and 160),
  research   int     not null default 0 check (research between 0 and 400),
  sold       bigint  not null default 0 check (sold between 0 and 2000000000),
  logs       int     not null default 0 check (logs between 0 and 8),
  ending     boolean not null default false,
  updated_at timestamptz not null default now()
);
alter table public.dd_stats enable row level security;
drop policy if exists dd_stats_ins on public.dd_stats;
create policy dd_stats_ins on public.dd_stats for insert to authenticated with check (uid = auth.uid());
drop policy if exists dd_stats_upd on public.dd_stats;
create policy dd_stats_upd on public.dd_stats for update to authenticated using (uid = auth.uid()) with check (uid = auth.uid());
drop policy if exists dd_stats_read on public.dd_stats;
create policy dd_stats_read on public.dd_stats for select to authenticated using (uid = auth.uid());
revoke all on public.dd_stats from anon;
grant select, insert, update on public.dd_stats to authenticated;

-- giờ cập nhật do máy chủ ghi
create or replace function public.dd_stamp() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;
drop trigger if exists dd_save_stamp on public.dd_save;
create trigger dd_save_stamp before insert or update on public.dd_save for each row execute function public.dd_stamp();
drop trigger if exists dd_stats_stamp on public.dd_stats;
create trigger dd_stats_stamp before insert or update on public.dd_stats for each row execute function public.dd_stamp();

-- top 20 theo một tiêu chí; chỉ trả tên và con số, không trả uid; cột "me" đánh dấu dòng của người hỏi
create or replace function public.dd_top(kind text)
returns table(name text, val bigint, logs int, ending boolean, me boolean)
language sql stable security definer set search_path = public as $$
  select s.name,
         case kind when 'research' then s.research::bigint when 'sold' then s.sold else s.best::bigint end as val,
         s.logs, s.ending, (s.uid = auth.uid()) as me
  from public.dd_stats s
  where s.name <> ''
  order by val desc, s.updated_at asc
  limit 20 $$;
revoke all on function public.dd_top(text) from public;
grant execute on function public.dd_top(text) to anon, authenticated;

-- 3) NHIỆM VỤ NHÓM THEO TUẦN: mỗi người cộng dồn số sinh vật bắt được vào tuần hiện tại
create table if not exists public.dd_week (
  week       text not null check (week ~ '^W[0-9]{4,6}$'),
  uid        uuid not null default auth.uid(),
  n          int  not null default 0 check (n between 0 and 100000),
  updated_at timestamptz not null default now(),
  primary key (week, uid)
);
alter table public.dd_week enable row level security;
revoke all on public.dd_week from anon, authenticated;   -- chỉ đi qua 2 hàm dưới

create or replace function public.dd_week_total(w text)
returns table(total bigint, people int)
language sql stable security definer set search_path = public as $$
  select coalesce(sum(n),0)::bigint, count(*)::int from public.dd_week where week = w $$;
revoke all on function public.dd_week_total(text) from public;
grant execute on function public.dd_week_total(text) to anon, authenticated;

-- cộng tối đa 60 mỗi lần, mỗi người cách nhau ít nhất 20 giây (chống gửi ồ ạt)
create or replace function public.dd_week_add(w text, k int)
returns bigint language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); add int := least(greatest(coalesce(k,0),0),60); last timestamptz;
begin
  if me is null then raise exception 'cần đăng nhập'; end if;
  if w !~ '^W[0-9]{4,6}$' then raise exception 'tuần không hợp lệ'; end if;
  select updated_at into last from public.dd_week where week = w and uid = me;
  if last is null then
    insert into public.dd_week(week, uid, n) values (w, me, add);
  elsif last < now() - interval '20 seconds' then
    update public.dd_week set n = least(n + add, 100000), updated_at = now() where week = w and uid = me;
  end if;
  return (select coalesce(sum(n),0) from public.dd_week where week = w);
end $$;
revoke all on function public.dd_week_add(text,int) from public;
grant execute on function public.dd_week_add(text,int) to authenticated;
