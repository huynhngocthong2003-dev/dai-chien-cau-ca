-- =====================================================================
-- Cổng Hừng Đông · Bước 6: giới hạn lượt chat AI của NPC (chống tốn tiền)
-- Chạy trong Supabase → SQL Editor. Chạy lại nhiều lần cũng không sao.
-- Mỗi người chơi đã đăng nhập: tối đa 30 câu / giờ. Cả máy chủ: tối đa 1500 câu / ngày.
-- Muốn đổi trần: sửa 2 con số trong hàm hd_ai_take bên dưới rồi chạy lại.
-- =====================================================================

create table if not exists public.hd_ai_rate (
  uid uuid not null,
  hr  timestamptz not null,
  n   int not null default 0,
  primary key (uid, hr)
);
create table if not exists public.hd_ai_day (
  day date primary key,
  n   int not null default 0
);

alter table public.hd_ai_rate enable row level security;
alter table public.hd_ai_day  enable row level security;
revoke all on public.hd_ai_rate from anon, authenticated;
revoke all on public.hd_ai_day  from anon, authenticated;

-- Trả về số lượt còn lại trong giờ (>=0) nếu được phép; -1 = hết lượt giờ này; -2 = máy chủ hết lượt hôm nay; -3 = chưa đăng nhập.
create or replace function public.hd_ai_take()
returns int
language plpgsql
security definer
set search_path = public
as $$
declare
  u uuid := auth.uid();
  h timestamptz := date_trunc('hour', now());
  d date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  per_hour constant int := 30;
  per_day  constant int := 1500;
  c int;
  g int;
begin
  if u is null then return -3; end if;

  insert into hd_ai_day(day, n) values (d, 0) on conflict (day) do nothing;
  select n into g from hd_ai_day where day = d for update;
  if g >= per_day then return -2; end if;

  insert into hd_ai_rate(uid, hr, n) values (u, h, 0) on conflict (uid, hr) do nothing;
  select n into c from hd_ai_rate where uid = u and hr = h for update;
  if c >= per_hour then return -1; end if;

  update hd_ai_rate set n = n + 1 where uid = u and hr = h;
  update hd_ai_day  set n = n + 1 where day = d;

  delete from hd_ai_rate where hr < now() - interval '2 days';
  delete from hd_ai_day  where day < d - 30;
  return per_hour - c - 1;
end;
$$;

revoke all on function public.hd_ai_take() from public, anon;
grant execute on function public.hd_ai_take() to authenticated;
