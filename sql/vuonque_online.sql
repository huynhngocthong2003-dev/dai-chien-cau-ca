-- =====================================================================
-- VƯỜN QUÊ · THẾ GIỚI CHUNG (Miền Hoang nhiều người chơi)
-- Chạy MỘT LẦN trong Supabase: Dashboard → SQL Editor → New query → dán → Run.
-- Chỉ TẠO MỚI 2 bảng có tiền tố vq_, không sửa/xóa bảng nào đang có.
-- Game chỉ dùng khóa công khai (publishable/anon); mọi quyền được kiểm bằng RLS bên dưới.
-- =====================================================================

-- 1) Đất có chủ: mỗi ô 16×16 (một "khối đất") chỉ một người giữ.
create table if not exists public.vq_claims (
  ck         text primary key,                         -- 'cx,cy' của khối đất
  owner      uuid not null default auth.uid(),
  name       text not null default '',                 -- tên hiển thị của chủ đất
  created_at timestamptz not null default now(),
  constraint vq_claims_ck_fmt check (ck ~ '^[0-9]{1,5},[0-9]{1,5}$'),
  constraint vq_claims_name_len check (char_length(name) <= 24)
);
create index if not exists vq_claims_owner_idx on public.vq_claims(owner);

-- 2) Những ô đã bị người chơi thay đổi (đào, xây, trồng, lát...). Ô chưa ai đụng thì sinh lại từ hạt giống chung.
create table if not exists public.vq_edits (
  x          int  not null,
  y          int  not null,
  ck         text not null,                            -- khối đất chứa ô này: 'floor(x/16),floor(y/16)'
  d          jsonb not null,                           -- {t: nền, o: vật thể, s: đất cuốc} (null = trả về như cũ)
  by         uuid not null default auth.uid(),
  updated_at timestamptz not null default now(),
  primary key (x, y),
  constraint vq_edits_xy check (x between 0 and 99999 and y between 0 and 99999),
  constraint vq_edits_ck check (ck = (x / 16)::text || ',' || (y / 16)::text),
  constraint vq_edits_size check (pg_column_size(d) < 2048)
);
create index if not exists vq_edits_ck_idx on public.vq_edits(ck);

alter table public.vq_claims enable row level security;
alter table public.vq_edits  enable row level security;

-- Đọc: ai đã đăng nhập cũng xem được thế giới.
drop policy if exists vq_claims_read on public.vq_claims;
create policy vq_claims_read on public.vq_claims for select to authenticated using (true);
drop policy if exists vq_edits_read on public.vq_edits;
create policy vq_edits_read on public.vq_edits for select to authenticated using (true);

-- Cắm cờ: chỉ cho chính mình, tối đa 16 khối đất mỗi người.
drop policy if exists vq_claims_ins on public.vq_claims;
create policy vq_claims_ins on public.vq_claims for insert to authenticated
  with check (owner = auth.uid() and (select count(*) from public.vq_claims c where c.owner = auth.uid()) < 16);
drop policy if exists vq_claims_del on public.vq_claims;
create policy vq_claims_del on public.vq_claims for delete to authenticated using (owner = auth.uid());

-- Sửa đất: được sửa ở đất trống hoặc đất của mình; đất người khác thì không.
drop policy if exists vq_edits_ins on public.vq_edits;
create policy vq_edits_ins on public.vq_edits for insert to authenticated
  with check (by = auth.uid() and not exists (select 1 from public.vq_claims c where c.ck = vq_edits.ck and c.owner <> auth.uid()));
drop policy if exists vq_edits_upd on public.vq_edits;
create policy vq_edits_upd on public.vq_edits for update to authenticated
  using (not exists (select 1 from public.vq_claims c where c.ck = vq_edits.ck and c.owner <> auth.uid()))
  with check (by = auth.uid() and not exists (select 1 from public.vq_claims c where c.ck = vq_edits.ck and c.owner <> auth.uid()));

-- Tự đóng dấu thời gian sửa.
create or replace function public.vq_touch() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;
drop trigger if exists vq_edits_touch on public.vq_edits;
create trigger vq_edits_touch before insert or update on public.vq_edits for each row execute function public.vq_touch();

-- Phát thay đổi theo thời gian thực cho mọi người đang chơi.
do $$ begin
  begin alter publication supabase_realtime add table public.vq_edits;  exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.vq_claims; exception when duplicate_object then null; end;
end $$;
