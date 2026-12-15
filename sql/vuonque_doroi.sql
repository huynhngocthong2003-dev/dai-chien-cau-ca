-- =====================================================================
-- VƯỜN QUÊ · ĐỒ RƠI TRÊN ĐẤT TRONG THẾ GIỚI CHUNG
-- Chạy MỘT LẦN trong Supabase: Dashboard → SQL Editor → New query → dán → Run.
-- Chỉ TẠO MỚI bảng vq_gnd, không sửa/xóa bảng nào đang có.
-- Mỗi dòng là một món đồ ai đó bỏ xuống đất (Miền Hoang chung, làng, nhà trong làng).
-- Nhặt = xoá dòng; Postgres chỉ trả dòng đã xoá cho đúng một người, nên hai người không nhặt trùng được.
-- =====================================================================

create table if not exists public.vq_gnd (
  id         uuid primary key default gen_random_uuid(),
  map        text not null check (map ~ '^(hoang|lang|r_[a-z0-9_]{1,24})$'),
  x          real not null check (x >= 0 and x < 100000),
  y          real not null check (y >= 0 and y < 100000),
  item       text not null check (char_length(item) between 1 and 32),
  n          int  not null check (n between 1 and 999),
  by         uuid not null default auth.uid(),
  by_name    text check (char_length(by_name) <= 24),
  created_at timestamptz not null default now()
);
create index if not exists vq_gnd_map_idx on public.vq_gnd(map, x, y);
create index if not exists vq_gnd_time_idx on public.vq_gnd(created_at);

alter table public.vq_gnd enable row level security;

-- Xem: ai đăng nhập cũng thấy.
drop policy if exists vq_gnd_read on public.vq_gnd;
create policy vq_gnd_read on public.vq_gnd for select to authenticated using (true);

-- Bỏ đồ: chỉ đứng tên mình, mỗi người tối đa 150 món đang nằm đất.
drop policy if exists vq_gnd_ins on public.vq_gnd;
create policy vq_gnd_ins on public.vq_gnd for insert to authenticated
  with check (by = auth.uid() and (select count(*) from public.vq_gnd g where g.by = auth.uid()) < 150);

-- Nhặt: ai cũng nhặt được (xoá dòng).
drop policy if exists vq_gnd_del on public.vq_gnd;
create policy vq_gnd_del on public.vq_gnd for delete to authenticated using (true);

-- Phát thay đổi theo thời gian thực.
do $$ begin
  begin alter publication supabase_realtime add table public.vq_gnd; exception when duplicate_object then null; end;
end $$;

-- quyền cho người đã đăng nhập; khách (anon) không được gì
grant select, insert, delete on public.vq_gnd to authenticated;
revoke all on public.vq_gnd from anon;
notify pgrst, 'reload schema';
