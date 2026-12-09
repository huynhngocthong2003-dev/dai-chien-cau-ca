-- CỔNG HỪNG ĐÔNG – CẬP NHẬT 3: BẢNG XẾP HẠNG (Tháp Vô Tận · Chu Kỳ · Cấp).
-- Chạy SAU hd-setup.sql và hd-setup-2.sql. Supabase → SQL Editor → New query → dán toàn bộ → Run. Chạy lại nhiều lần cũng an toàn.
-- Chỉ tạo bảng / hàm tiền tố hd_ – không sửa bảng của game câu cá hay Đấu Trường.

create table if not exists public.hd_rank (
  user_id uuid not null references auth.users (id) on delete cascade,
  slot smallint not null check (slot between 0 and 2),
  name text not null check (char_length(name) between 1 and 24),
  cls text not null default '' check (char_length(cls) <= 16),
  lv int not null default 1 check (lv between 1 and 999),
  tw int not null default 0 check (tw between 0 and 5000),
  cyc int not null default 0 check (cyc between 0 and 20),
  cyc_b int not null default 0 check (cyc_b between 0 and 500),
  updated_at timestamptz not null default now(),
  primary key (user_id, slot)
);
create index if not exists hd_rank_tw on public.hd_rank (tw desc, updated_at);
create index if not exists hd_rank_cyc on public.hd_rank (cyc desc, cyc_b desc, updated_at);
create index if not exists hd_rank_lv on public.hd_rank (lv desc, updated_at);

create or replace function public.hd_rank_before_write() returns trigger
language plpgsql set search_path = public as $$
begin
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists hd_rank_before_write on public.hd_rank;
create trigger hd_rank_before_write before insert or update on public.hd_rank
  for each row execute function public.hd_rank_before_write();

-- Xoá bản lưu trên mây của một ô → xoá luôn dòng xếp hạng của ô đó.
create or replace function public.hd_saves_drop_rank() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  delete from public.hd_rank where user_id = old.user_id and slot = old.slot;
  return old;
end $$;
drop trigger if exists hd_saves_drop_rank on public.hd_saves;
create trigger hd_saves_drop_rank after delete on public.hd_saves
  for each row execute function public.hd_saves_drop_rank();

alter table public.hd_rank enable row level security;
drop policy if exists "hd_rank_select_own" on public.hd_rank;
create policy "hd_rank_select_own" on public.hd_rank for select to authenticated using (auth.uid() = user_id);
drop policy if exists "hd_rank_insert_own" on public.hd_rank;
create policy "hd_rank_insert_own" on public.hd_rank for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "hd_rank_update_own" on public.hd_rank;
create policy "hd_rank_update_own" on public.hd_rank for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "hd_rank_delete_own" on public.hd_rank;
create policy "hd_rank_delete_own" on public.hd_rank for delete to authenticated using (auth.uid() = user_id);
revoke all on public.hd_rank from anon;
grant select, insert, update, delete on public.hd_rank to authenticated;

-- Đọc bảng xếp hạng (ai cũng xem được, kể cả chưa đăng nhập). Không trả về user_id / email.
-- p_kind: 'tw' | 'cyc' | 'lv'. Trả về top N + các nhân vật của chính người gọi (me = true) kèm hạng thật.
create or replace function public.hd_top(p_kind text, p_limit int default 50)
returns table (rnk bigint, name text, cls text, lv int, score int, score2 int, me boolean, slot smallint)
language sql stable security definer set search_path = public as $$
  with r as (
    select h.*,
      case p_kind when 'tw' then h.tw when 'cyc' then h.cyc else h.lv end as s1,
      case p_kind when 'cyc' then h.cyc_b else 0 end as s2
    from public.hd_rank h
    where case p_kind when 'tw' then h.tw > 0 when 'cyc' then h.cyc > 0 or h.cyc_b > 0 else true end
  ), k as (
    select r.*, rank() over (order by s1 desc, s2 desc) as rk,
           row_number() over (order by s1 desc, s2 desc, updated_at) as rn
    from r
  )
  select rk, k.name, k.cls, k.lv, k.s1, k.s2, (k.user_id = auth.uid()) as me, k.slot
  from k
  where rn <= least(greatest(coalesce(p_limit, 50), 1), 100) or k.user_id = auth.uid()
  order by rn;
$$;
revoke all on function public.hd_top(text, int) from public;
grant execute on function public.hd_top(text, int) to anon, authenticated;
