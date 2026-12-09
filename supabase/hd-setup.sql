-- CỔNG HỪNG ĐÔNG – LƯU NHÂN VẬT LÊN MÂY.
-- Chạy 1 lần trong Supabase → SQL Editor (New query → dán toàn bộ → Run). Chạy lại nhiều lần cũng an toàn.
-- Dùng CHUNG tài khoản (auth.users) với game câu cá và Đấu Trường Quả Cầu Anime.
-- Chỉ tạo bảng riêng tiền tố hd_ – KHÔNG sửa / xoá bảng, hàm hay trigger nào của các game khác.

create table if not exists public.hd_saves (
  user_id uuid not null references auth.users (id) on delete cascade,
  slot smallint not null check (slot between 0 and 2),
  code text not null check (code ~ '^HD[12]\.' and char_length(code) < 400000),
  name text not null default '' check (char_length(name) <= 24),
  cls text not null default '' check (char_length(cls) <= 16),
  lv int not null default 1 check (lv between 1 and 999),
  rev int not null default 1,
  device text not null default '' check (char_length(device) <= 40),
  updated_at timestamptz not null default now(),
  primary key (user_id, slot)
);

-- Máy chủ tự đặt giờ cập nhật và tăng số phiên bản (rev) để phát hiện hai máy ghi đè lên nhau.
create or replace function public.hd_saves_before_write() returns trigger
language plpgsql set search_path = public as $$
begin
  new.updated_at := now();
  if tg_op = 'UPDATE' then
    if new.user_id <> old.user_id or new.slot <> old.slot then
      raise exception 'Không được đổi chủ / ô của bản lưu';
    end if;
    new.rev := old.rev + 1;
  else
    new.rev := 1;
  end if;
  return new;
end $$;

drop trigger if exists hd_saves_before_write on public.hd_saves;
create trigger hd_saves_before_write before insert or update on public.hd_saves
  for each row execute function public.hd_saves_before_write();

-- Row Level Security: mỗi người chỉ đọc / ghi / xoá bản lưu của chính mình.
alter table public.hd_saves enable row level security;
drop policy if exists "hd_saves_select_own" on public.hd_saves;
create policy "hd_saves_select_own" on public.hd_saves for select to authenticated using (auth.uid() = user_id);
drop policy if exists "hd_saves_insert_own" on public.hd_saves;
create policy "hd_saves_insert_own" on public.hd_saves for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "hd_saves_update_own" on public.hd_saves;
create policy "hd_saves_update_own" on public.hd_saves for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "hd_saves_delete_own" on public.hd_saves;
create policy "hd_saves_delete_own" on public.hd_saves for delete to authenticated using (auth.uid() = user_id);

revoke all on public.hd_saves from anon;
grant select, insert, update, delete on public.hd_saves to authenticated;
