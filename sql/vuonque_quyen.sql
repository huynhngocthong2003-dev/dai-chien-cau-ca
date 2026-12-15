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
