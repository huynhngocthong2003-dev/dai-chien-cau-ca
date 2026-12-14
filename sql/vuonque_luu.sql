-- =====================================================================
-- VƯỜN QUÊ · LƯU GAME LÊN MẠNG
-- Chạy MỘT LẦN trong Supabase: Dashboard → SQL Editor → New query → dán → Run.
-- Chỉ TẠO MỚI 1 bảng vq_save; không sửa/xóa bảng nào đang có. Chạy lại nhiều lần cũng không sao.
-- Mỗi người chỉ đọc/ghi được bản lưu của chính mình (RLS).
-- =====================================================================

create table if not exists public.vq_save (
  uid        uuid primary key default auth.uid(),
  data       jsonb  not null,               -- toàn bộ bản lưu
  name       text   not null default '',
  year       int    not null default 1,
  season     int    not null default 0,
  day        int    not null default 1,
  days       int    not null default 0,     -- tổng số ngày đã chơi (để so bản nào mới hơn)
  gold       bigint not null default 0,
  updated_at timestamptz not null default now(),
  constraint vq_save_size check (pg_column_size(data) <= 4000000),
  constraint vq_save_name check (char_length(name) <= 24)
);
alter table public.vq_save enable row level security;

drop policy if exists vq_save_read on public.vq_save;
create policy vq_save_read on public.vq_save for select to authenticated using (uid = auth.uid());
drop policy if exists vq_save_ins on public.vq_save;
create policy vq_save_ins on public.vq_save for insert to authenticated with check (uid = auth.uid());
drop policy if exists vq_save_upd on public.vq_save;
create policy vq_save_upd on public.vq_save for update to authenticated using (uid = auth.uid()) with check (uid = auth.uid());
drop policy if exists vq_save_del on public.vq_save;
create policy vq_save_del on public.vq_save for delete to authenticated using (uid = auth.uid());

revoke all on public.vq_save from anon;
grant select, insert, update, delete on public.vq_save to authenticated;

-- giờ cập nhật do máy chủ ghi
create or replace function public.vq_save_stamp() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;
drop trigger if exists vq_save_stamp on public.vq_save;
create trigger vq_save_stamp before insert or update on public.vq_save for each row execute function public.vq_save_stamp();
