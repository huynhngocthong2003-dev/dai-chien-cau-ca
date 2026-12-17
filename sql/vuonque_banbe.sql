-- =====================================================================
-- VƯỜN QUÊ · BẠN BÈ + THĂM VƯỜN BẠN
-- Chạy MỘT LẦN trong Supabase: Dashboard → SQL Editor → New query → dán → Run.
-- Chỉ TẠO MỚI 2 bảng có tiền tố vq_ (vq_friend, vq_farm); không sửa/xóa bảng nào đang có.
-- Game chỉ dùng khóa công khai (publishable/anon); quyền được kiểm bằng RLS bên dưới.
-- =====================================================================

-- 1) Kết bạn: a gửi lời mời cho b; b bấm Nhận thì ok = true. Một trong hai xóa dòng là hủy kết bạn.
create table if not exists public.vq_friend (
  a          uuid not null default auth.uid(),
  b          uuid not null,
  a_name     text not null default '',
  b_name     text not null default '',
  ok         boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (a, b),
  constraint vq_friend_self check (a <> b),
  constraint vq_friend_names check (char_length(a_name) <= 24 and char_length(b_name) <= 24)
);
-- không cho có cả (a,b) lẫn (b,a)
create unique index if not exists vq_friend_pair on public.vq_friend (least(a, b), greatest(a, b));
alter table public.vq_friend enable row level security;
drop policy if exists vq_friend_sel on public.vq_friend;
create policy vq_friend_sel on public.vq_friend for select to authenticated using (auth.uid() = a or auth.uid() = b);
drop policy if exists vq_friend_ins on public.vq_friend;
create policy vq_friend_ins on public.vq_friend for insert to authenticated with check (a = auth.uid() and ok = false);
drop policy if exists vq_friend_upd on public.vq_friend;
create policy vq_friend_upd on public.vq_friend for update to authenticated using (b = auth.uid()) with check (b = auth.uid());
drop policy if exists vq_friend_del on public.vq_friend;
create policy vq_friend_del on public.vq_friend for delete to authenticated using (auth.uid() = a or auth.uid() = b);
-- người nhận chỉ được sửa cột ok và tên mình, không đổi được người gửi
revoke update on public.vq_friend from authenticated;
grant update (ok, b_name) on public.vq_friend to authenticated;
grant select, insert, delete on public.vq_friend to authenticated;

-- 2) Ảnh chụp vườn: mỗi người một dòng, tự cập nhật khi đi ngủ. Chỉ chủ vườn và bạn bè đã kết bạn xem được.
create table if not exists public.vq_farm (
  uid        uuid primary key default auth.uid(),
  name       text  not null default '',
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  constraint vq_farm_name check (char_length(name) <= 24),
  constraint vq_farm_size check (pg_column_size(data) < 400000)
);
alter table public.vq_farm enable row level security;
drop policy if exists vq_farm_sel on public.vq_farm;
create policy vq_farm_sel on public.vq_farm for select to authenticated using (
  uid = auth.uid() or exists (
    select 1 from public.vq_friend f
    where f.ok and ((f.a = auth.uid() and f.b = vq_farm.uid) or (f.b = auth.uid() and f.a = vq_farm.uid))
  )
);
drop policy if exists vq_farm_ins on public.vq_farm;
create policy vq_farm_ins on public.vq_farm for insert to authenticated with check (uid = auth.uid());
drop policy if exists vq_farm_upd on public.vq_farm;
create policy vq_farm_upd on public.vq_farm for update to authenticated using (uid = auth.uid()) with check (uid = auth.uid());
grant select, insert, update on public.vq_farm to authenticated;
