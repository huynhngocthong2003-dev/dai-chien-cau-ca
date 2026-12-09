-- CỔNG HỪNG ĐÔNG – CẬP NHẬT 2: LỊCH SỬ BẢN LƯU + MÃ KHÔI PHỤC (quên mật khẩu).
-- Chạy SAU hd-setup.sql. Supabase → SQL Editor → New query → dán toàn bộ → Run. Chạy lại nhiều lần cũng an toàn.
-- Chỉ tạo bảng / hàm tiền tố hd_ – không sửa bảng của game câu cá hay Đấu Trường.

create extension if not exists pgcrypto with schema extensions;

-- ============ 1. LỊCH SỬ BẢN LƯU (giữ 12 bản gần nhất mỗi ô) ============
create table if not exists public.hd_save_hist (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  slot smallint not null check (slot between 0 and 2),
  code text not null,
  name text not null default '',
  cls text not null default '',
  lv int not null default 1,
  device text not null default '',
  saved_at timestamptz not null,
  reason text not null default 'auto',
  created_at timestamptz not null default now()
);
create index if not exists hd_save_hist_user_slot on public.hd_save_hist (user_id, slot, created_at desc);

-- Trước khi bản trên mây bị thay / xoá: cất bản cũ vào lịch sử.
-- Cất khi: đã hơn 10 phút từ lần cất trước, hoặc cấp bị giảm, hoặc đổi máy, hoặc đổi nhân vật, hoặc bị xoá.
create or replace function public.hd_saves_keep_hist() returns trigger
language plpgsql security definer set search_path = public as $$
declare last_at timestamptz; why text;
begin
  if tg_op = 'DELETE' then
    if not exists (select 1 from auth.users where id = old.user_id) then return old; end if; -- đang xoá cả tài khoản
    why := 'delete';
  else
    select max(created_at) into last_at from public.hd_save_hist where user_id = old.user_id and slot = old.slot;
    if new.lv < old.lv then why := 'lv_down';
    elsif new.device <> old.device then why := 'device';
    elsif new.name <> old.name or new.cls <> old.cls then why := 'char';
    elsif last_at is null or last_at < now() - interval '10 minutes' then why := 'auto';
    else return new; end if;
  end if;
  insert into public.hd_save_hist (user_id, slot, code, name, cls, lv, device, saved_at, reason)
  values (old.user_id, old.slot, old.code, old.name, old.cls, old.lv, old.device, old.updated_at, why);
  delete from public.hd_save_hist
   where user_id = old.user_id and slot = old.slot
     and id not in (select id from public.hd_save_hist where user_id = old.user_id and slot = old.slot order by created_at desc, id desc limit 12);
  if tg_op = 'DELETE' then return old; end if;
  return new;
end $$;

drop trigger if exists hd_saves_keep_hist on public.hd_saves;
create trigger hd_saves_keep_hist before update or delete on public.hd_saves
  for each row execute function public.hd_saves_keep_hist();

alter table public.hd_save_hist enable row level security;
drop policy if exists "hd_save_hist_select_own" on public.hd_save_hist;
create policy "hd_save_hist_select_own" on public.hd_save_hist for select to authenticated using (auth.uid() = user_id);
drop policy if exists "hd_save_hist_delete_own" on public.hd_save_hist;
create policy "hd_save_hist_delete_own" on public.hd_save_hist for delete to authenticated using (auth.uid() = user_id);
revoke all on public.hd_save_hist from anon;
grant select, delete on public.hd_save_hist to authenticated;

-- ============ 2. MÃ KHÔI PHỤC (tự lấy lại mật khẩu, không cần email) ============
-- Chỉ lưu dạng mã hoá một chiều; không ai (kể cả quản trị) đọc được mã gốc.
create table if not exists public.hd_recovery (
  user_id uuid primary key references auth.users (id) on delete cascade,
  code_hash text not null,
  fails int not null default 0,
  locked_until timestamptz,
  created_at timestamptz not null default now()
);
alter table public.hd_recovery enable row level security;  -- không có policy: chỉ truy cập qua các hàm bên dưới
revoke all on public.hd_recovery from anon, authenticated;

-- Tạo mã mới (mã cũ hết hiệu lực). Trả về mã dạng XXXX-XXXX-XXXX một lần duy nhất.
create or replace function public.hd_recovery_new() returns text
language plpgsql volatile security definer set search_path = public, extensions as $$
declare
  uid uuid := auth.uid();
  abc text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  rnd bytea := gen_random_bytes(12);
  raw text := '';
begin
  if uid is null then raise exception 'Cần đăng nhập'; end if;
  for i in 0..11 loop raw := raw || substr(abc, 1 + get_byte(rnd, i) % length(abc), 1); end loop;
  insert into public.hd_recovery (user_id, code_hash) values (uid, crypt(raw, gen_salt('bf', 8)))
  on conflict (user_id) do update set code_hash = excluded.code_hash, fails = 0, locked_until = null, created_at = now();
  return substr(raw, 1, 4) || '-' || substr(raw, 5, 4) || '-' || substr(raw, 9, 4);
end $$;

create or replace function public.hd_recovery_has() returns timestamptz
language sql stable security definer set search_path = public as $$
  select created_at from public.hd_recovery where user_id = auth.uid();
$$;

-- Đặt mật khẩu mới bằng email + mã khôi phục. Trả về: 'ok' | 'bad' | 'locked' | 'weak'.
-- Sai 5 lần → khoá 15 phút. Dùng xong mã hết hiệu lực (game nhắc tạo mã mới).
create or replace function public.hd_recover(p_email text, p_code text, p_new_password text) returns text
language plpgsql volatile security definer set search_path = public, auth, extensions as $$
declare
  em text := lower(trim(coalesce(p_email, '')));
  cd text := upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g'));
  uid uuid; r public.hd_recovery;
begin
  if char_length(coalesce(p_new_password, '')) < 6 then return 'weak'; end if;
  select id into uid from auth.users where lower(email) = em limit 1;
  if uid is not null then select * into r from public.hd_recovery where user_id = uid for update; end if;
  if r.user_id is null then perform crypt(cd, gen_salt('bf', 8)); return 'bad'; end if;
  if r.locked_until is not null and r.locked_until > now() then return 'locked'; end if;
  if crypt(cd, r.code_hash) <> r.code_hash then
    update public.hd_recovery
       set fails = case when r.fails + 1 >= 5 then 0 else r.fails + 1 end,
           locked_until = case when r.fails + 1 >= 5 then now() + interval '15 minutes' else null end
     where user_id = uid;
    return 'bad';
  end if;
  update auth.users set encrypted_password = crypt(p_new_password, gen_salt('bf', 10)), updated_at = now() where id = uid;
  delete from public.hd_recovery where user_id = uid;
  return 'ok';
end $$;

revoke all on function public.hd_recovery_new() from public, anon;
revoke all on function public.hd_recovery_has() from public, anon;
revoke all on function public.hd_recover(text, text, text) from public;
grant execute on function public.hd_recovery_new() to authenticated;
grant execute on function public.hd_recovery_has() to authenticated;
grant execute on function public.hd_recover(text, text, text) to anon, authenticated;
