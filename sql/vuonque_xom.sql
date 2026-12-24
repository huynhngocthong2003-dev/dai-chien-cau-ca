-- =====================================================================
-- VƯỜN QUÊ · XÓM MỚI (nhà người chơi trong làng, ghé thăm, tưới cây, bắt sâu giúp)
-- Chạy MỘT LẦN trong Supabase: Dashboard → SQL Editor → New query → dán → Run.
-- Chỉ TẠO MỚI 2 bảng có tiền tố vq_ (vq_nha, vq_giup); không sửa/xóa bảng nào đang có.
-- Game chỉ dùng khóa công khai (publishable/anon); quyền được kiểm bằng RLS bên dưới.
-- Mua cây ở nhà người khác dùng lại bảng chợ vq_market (sql/vuonque_cho.sql).
-- =====================================================================

-- 1) Nhà: mỗi người một dòng, ảnh chụp nhỏ vườn nhà (tối đa 8 luống, có cầu cá tra không, ngoại hình).
create table if not exists public.vq_nha (
  uid        uuid primary key default auth.uid(),
  name       text  not null default '',
  d          jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint vq_nha_name check (char_length(name) <= 24),
  constraint vq_nha_size check (pg_column_size(d) <= 4000)
);
create index if not exists vq_nha_upd_idx on public.vq_nha(updated_at desc);
alter table public.vq_nha enable row level security;
drop policy if exists vq_nha_read on public.vq_nha;
create policy vq_nha_read on public.vq_nha for select to authenticated using (true);
drop policy if exists vq_nha_ins on public.vq_nha;
create policy vq_nha_ins on public.vq_nha for insert to authenticated with check (uid = auth.uid());
drop policy if exists vq_nha_upd on public.vq_nha;
create policy vq_nha_upd on public.vq_nha for update to authenticated using (uid = auth.uid()) with check (uid = auth.uid());
drop policy if exists vq_nha_del on public.vq_nha;
create policy vq_nha_del on public.vq_nha for delete to authenticated using (uid = auth.uid());

-- 2) Giúp đỡ: khách ghé tưới cây / bắt sâu cho chủ nhà. Chủ nhà đọc rồi xóa khi vào game.
create table if not exists public.vq_giup (
  id         bigint generated always as identity primary key,
  owner      uuid not null,
  by         uuid not null default auth.uid(),
  by_name    text not null default '',
  kind       text not null,
  k          text not null default '',
  day        date not null default current_date,
  created_at timestamptz not null default now(),
  constraint vq_giup_kind check (kind in ('tuoi','bo')),
  constraint vq_giup_k check (k = '' or k ~ '^[0-9]{1,3},[0-9]{1,3}$'),
  constraint vq_giup_name check (char_length(by_name) <= 24),
  constraint vq_giup_once unique (owner, by, kind, k, day)
);
create index if not exists vq_giup_owner_idx on public.vq_giup(owner);
create index if not exists vq_giup_by_idx on public.vq_giup(by, day);
alter table public.vq_giup enable row level security;
drop policy if exists vq_giup_read on public.vq_giup;
create policy vq_giup_read on public.vq_giup for select to authenticated using (owner = auth.uid() or by = auth.uid());
-- Ghi: chỉ tên mình, không tự giúp mình, mỗi ngày tối đa 60 lần giúp.
drop policy if exists vq_giup_ins on public.vq_giup;
create policy vq_giup_ins on public.vq_giup for insert to authenticated
  with check (by = auth.uid() and owner <> auth.uid() and day = current_date
    and (select count(*) from public.vq_giup g where g.by = auth.uid() and g.day = current_date) < 60);
drop policy if exists vq_giup_del on public.vq_giup;
create policy vq_giup_del on public.vq_giup for delete to authenticated using (owner = auth.uid());

-- 3) Cấp quyền cho người ĐÃ ĐĂNG NHẬP (dự án này không tự cấp quyền bảng mới cho Data API).
--    Không cấp gì cho anon. Ai sửa được dòng nào vẫn do RLS ở trên quyết định. Chạy nhiều lần không sao.
grant select, insert, update, delete on public.vq_nha to authenticated;
grant select, insert, delete on public.vq_giup to authenticated;
revoke all on public.vq_nha from anon;
revoke all on public.vq_giup from anon;
grant usage, select on sequence public.vq_giup_id_seq to authenticated;
notify pgrst, 'reload schema';
