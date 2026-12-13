-- CỔNG HỪNG ĐÔNG – CẬP NHẬT 5: LƯU 10 NHÀ THÁM HIỂM (NPC) TRÊN MÁY CHỦ.
-- Chạy SAU hd-setup.sql, hd-setup-2.sql, hd-setup-3.sql (và -4 nếu có). Supabase → SQL Editor → New query → dán toàn bộ → Run.
-- Chạy lại nhiều lần cũng an toàn. Chỉ tạo bảng / hàm tiền tố hd_av – không đụng bảng nào khác.
--
-- Game lưu gì:
--  · Số quái mỗi nhà thám hiểm đã hạ TRƯỚC MẶT người chơi (kills). Phần này cộng thêm vào phần farm tự động theo giờ
--    (vẫn tính trên máy người chơi), nên con quái bạn thấy họ hạ được tính thật vào EXP / cấp của họ,
--    và mọi người chơi đều thấy cùng một cấp.
--  · Số trùm họ cùng hạ (bosses).
--
-- Nguyên tắc an toàn:
--  · Không ai ghi thẳng vào bảng. Chỉ đọc qua hd_av_all(), chỉ cộng qua hd_av_kill() (security definer).
--  · Chỉ người chơi đã đăng nhập mới được báo quái hạ; mỗi lần báo tối đa 20 con.
--  · Có trần: mỗi người chơi báo tối đa 400 con / giờ (cộng mọi NPC), mỗi NPC nhận tối đa 240 con / giờ (cộng mọi người chơi)
--    → có ai cố gửi bậy cũng không đẩy NPC lên cấp vọt được.
--  · Chỉ nhận đúng 10 mã NPC có sẵn.

-- ===================== BẢNG =====================
create table if not exists public.hd_av (
  id text primary key check (id in ('tisun','gaubong','bodau','meomap','banhbao','susu','cutun','chethai','khoailang','mituot')),
  kills bigint not null default 0 check (kills >= 0),
  bosses int not null default 0 check (bosses >= 0),
  win_at timestamptz not null default now(),
  win_n int not null default 0,
  updated_at timestamptz not null default now()
);
insert into public.hd_av (id) values
  ('tisun'),('gaubong'),('bodau'),('meomap'),('banhbao'),('susu'),('cutun'),('chethai'),('khoailang'),('mituot')
on conflict (id) do nothing;

-- trần báo cáo của từng người chơi theo giờ
create table if not exists public.hd_av_rate (
  uid uuid not null,
  hr timestamptz not null,
  n int not null default 0,
  primary key (uid, hr)
);

alter table public.hd_av enable row level security;
alter table public.hd_av_rate enable row level security;
-- không tạo policy nào: máy người chơi không đọc / ghi thẳng được hai bảng này
revoke all on public.hd_av from anon, authenticated;
revoke all on public.hd_av_rate from anon, authenticated;

-- ===================== HÀM =====================
-- đọc trạng thái 10 NPC (ai cũng đọc được, kể cả chưa đăng nhập)
create or replace function public.hd_av_all()
returns table (id text, kills bigint, bosses int)
language sql stable security definer set search_path = public as $$
  select a.id, a.kills, a.bosses from public.hd_av a order by a.id;
$$;
revoke all on function public.hd_av_all() from public;
grant execute on function public.hd_av_all() to anon, authenticated;

-- báo NPC vừa hạ p_n con quái (p_boss = 1 nếu là trùm). Trả về tổng số quái mới, hoặc -1 nếu bị từ chối vì vượt trần.
create or replace function public.hd_av_kill(p_id text, p_n int, p_boss int default 0)
returns bigint
language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  h timestamptz := date_trunc('hour', now());
  used int;
  r public.hd_av%rowtype;
begin
  if me is null then raise exception 'not_logged_in'; end if;
  if p_n is null or p_n < 1 or p_n > 20 then raise exception 'bad_count'; end if;
  if p_boss is null or p_boss not in (0, 1) then raise exception 'bad_boss'; end if;

  -- trần theo người chơi
  insert into public.hd_av_rate (uid, hr, n) values (me, h, 0) on conflict (uid, hr) do nothing;
  select n into used from public.hd_av_rate where uid = me and hr = h for update;
  if used + p_n > 400 then return -1; end if;

  -- trần theo NPC (cửa sổ 1 giờ)
  select * into r from public.hd_av where id = p_id for update;
  if not found then raise exception 'bad_id'; end if;
  if r.win_at < now() - interval '1 hour' then r.win_at := now(); r.win_n := 0; end if;
  if r.win_n + p_n > 240 then return -1; end if;

  update public.hd_av_rate set n = n + p_n where uid = me and hr = h;
  update public.hd_av
     set kills = kills + p_n,
         bosses = bosses + p_boss,
         win_at = r.win_at,
         win_n = r.win_n + p_n,
         updated_at = now()
   where id = p_id
  returning kills into r.kills;

  -- dọn bản ghi trần cũ (giữ 2 ngày)
  delete from public.hd_av_rate where hr < now() - interval '2 days';
  return r.kills;
end $$;
revoke all on function public.hd_av_kill(text, int, int) from public;
grant execute on function public.hd_av_kill(text, int, int) to authenticated;
