-- VƯỜN QUÊ: CHẠY MỘT LẦN (gộp vuonque_lau.sql + vuonque_quyen.sql). Dán toàn bộ vào SQL Editor rồi bấm Run.

-- =====================================================================
-- VƯỜN QUÊ · LẦU NHÀ TRONG THẾ GIỚI CHUNG
-- Chạy MỘT LẦN trong Supabase: Dashboard → SQL Editor → New query → dán → Run.
-- Cần chạy vuonque_online.sql trước (dùng bảng vq_claims và hàm vq_touch).
-- Chỉ TẠO MỚI bảng vq_lau, không sửa/xóa bảng nào đang có.
-- Mỗi dòng là một tầng lầu: id = 'lau|hoang|X,Y' (cầu thang tầng trệt) thêm '/x,y' cho mỗi tầng cao hơn.
-- =====================================================================

create table if not exists public.vq_lau (
  id         text primary key,
  ck         text not null,                            -- khối đất của cầu thang tầng trệt
  d          jsonb not null,                           -- {fp: khuôn nhà, o: đồ đạc trên tầng}
  by         uuid not null default auth.uid(),
  updated_at timestamptz not null default now(),
  constraint vq_lau_id_fmt check (id ~ '^lau\|hoang\|[0-9]{1,5},[0-9]{1,5}(/[0-9]{1,2},[0-9]{1,2}){0,3}$'),
  -- khối đất phải đúng với toạ độ cầu thang trong id, để luật "đất có chủ" áp đúng chỗ
  constraint vq_lau_ck check (ck = (split_part(split_part(split_part(id,'|',3),'/',1),',',1)::int / 16)::text || ','
                                 || (split_part(split_part(split_part(id,'|',3),'/',1),',',2)::int / 16)::text),
  constraint vq_lau_size check (pg_column_size(d) < 32768)
);
create index if not exists vq_lau_ck_idx on public.vq_lau(ck);

alter table public.vq_lau enable row level security;

-- Đọc: ai đã đăng nhập cũng xem được.
drop policy if exists vq_lau_read on public.vq_lau;
create policy vq_lau_read on public.vq_lau for select to authenticated using (true);

-- Thêm / sửa / xoá: chỉ ở đất trống hoặc đất của mình (giống vq_edits). Mỗi người tạo tối đa 60 tầng.
drop policy if exists vq_lau_ins on public.vq_lau;
create policy vq_lau_ins on public.vq_lau for insert to authenticated
  with check (by = auth.uid()
    and not exists (select 1 from public.vq_claims c where c.ck = vq_lau.ck and c.owner <> auth.uid())
    and (select count(*) from public.vq_lau l where l.by = auth.uid()) < 60);
drop policy if exists vq_lau_upd on public.vq_lau;
create policy vq_lau_upd on public.vq_lau for update to authenticated
  using (not exists (select 1 from public.vq_claims c where c.ck = vq_lau.ck and c.owner <> auth.uid()))
  with check (by = auth.uid() and not exists (select 1 from public.vq_claims c where c.ck = vq_lau.ck and c.owner <> auth.uid()));
drop policy if exists vq_lau_del on public.vq_lau;
create policy vq_lau_del on public.vq_lau for delete to authenticated
  using (not exists (select 1 from public.vq_claims c where c.ck = vq_lau.ck and c.owner <> auth.uid()));

drop trigger if exists vq_lau_touch on public.vq_lau;
create trigger vq_lau_touch before insert or update on public.vq_lau for each row execute function public.vq_touch();

-- Phát thay đổi theo thời gian thực.
do $$ begin
  begin alter publication supabase_realtime add table public.vq_lau; exception when duplicate_object then null; end;
end $$;

-- quyền cho người đã đăng nhập (dự án không tự cấp quyền bảng mới); RLS ở trên vẫn quyết định ai sửa được gì
grant select, insert, update, delete on public.vq_lau to authenticated;
revoke all on public.vq_lau from anon;
notify pgrst, 'reload schema';

-- ================= VƯỜN QUÊ: CẤP QUYỀN ĐỌC/GHI CHO NGƯỜI ĐÃ ĐĂNG NHẬP =================
-- Vì sao cần: dự án Supabase này không tự cấp quyền bảng mới cho Data API,
-- nên máy chủ trả "permission denied" và game kẹt ở "Đang tải vùng đất này...".
-- File này CHỈ cấp quyền cho vai trò authenticated (người đã đăng nhập). Không cấp gì cho anon.
-- Ai được sửa dòng nào vẫn do các chính sách RLS trong các file sql kia quyết định.
-- Chạy được nhiều lần. Chạy sau vuonque_online.sql, vuonque_luu.sql, vuonque_cho.sql (và vuonque_lau.sql nếu đã chạy).

do $$
declare t text;
begin
  foreach t in array array['vq_claims','vq_edits','vq_save','vq_stats','vq_market','vq_lau'] loop
    if to_regclass('public.'||t) is not null then
      execute format('grant select, insert, update, delete on public.%I to authenticated', t);
      execute format('revoke all on public.%I from anon', t);
    end if;
  end loop;
end $$;

-- cột id tự tăng của chợ và lầu (nếu có)
do $$
declare s text;
begin
  for s in select pg_get_serial_sequence('public.'||c.relname, a.attname)
           from pg_class c join pg_attribute a on a.attrelid = c.oid
           where c.relnamespace = 'public'::regnamespace and c.relname in ('vq_market','vq_lau')
             and a.attnum > 0 and pg_get_serial_sequence('public.'||c.relname, a.attname) is not null loop
    execute format('grant usage, select on sequence %s to authenticated', s);
  end loop;
end $$;

grant usage on schema public to authenticated;
-- báo cho Data API đọc lại quyền mới
notify pgrst, 'reload schema';
