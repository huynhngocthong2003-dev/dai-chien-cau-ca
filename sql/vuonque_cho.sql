-- =====================================================================
-- VƯỜN QUÊ · CHỢ NGƯỜI CHƠI + BẢNG XẾP HẠNG
-- Chạy MỘT LẦN trong Supabase: Dashboard → SQL Editor → New query → dán → Run.
-- Chỉ TẠO MỚI 2 bảng có tiền tố vq_ và 2 hàm vq_buy, vq_collect; không sửa/xóa bảng nào đang có.
-- Game chỉ dùng khóa công khai (publishable/anon); quyền được kiểm bằng RLS và hàm bên dưới.
-- =====================================================================

-- 1) Bảng xếp hạng: mỗi người một dòng, tự cập nhật của mình.
create table if not exists public.vq_stats (
  uid        uuid primary key default auth.uid(),
  name       text   not null default '',
  earn       bigint not null default 0,   -- tổng tiền đã bán được
  hunt       int    not null default 0,   -- số thú đã săn
  nhang      int    not null default 0,   -- số nén nhang Cụ Đồ thắp (0–4)
  days       int    not null default 0,   -- số ngày đã sống ở làng
  updated_at timestamptz not null default now(),
  constraint vq_stats_name check (char_length(name) <= 24),
  constraint vq_stats_vals check (earn between 0 and 1000000000 and hunt between 0 and 1000000 and nhang between 0 and 4 and days between 0 and 100000)
);
alter table public.vq_stats enable row level security;
drop policy if exists vq_stats_read on public.vq_stats;
create policy vq_stats_read on public.vq_stats for select to authenticated using (true);
drop policy if exists vq_stats_ins on public.vq_stats;
create policy vq_stats_ins on public.vq_stats for insert to authenticated with check (uid = auth.uid());
drop policy if exists vq_stats_upd on public.vq_stats;
create policy vq_stats_upd on public.vq_stats for update to authenticated using (uid = auth.uid()) with check (uid = auth.uid());

-- 2) Chợ: người bán bày hàng; người mua mua qua hàm vq_buy (chỉ một người mua được); người bán nhận tiền qua vq_collect.
create table if not exists public.vq_market (
  id          bigint generated always as identity primary key,
  seller      uuid not null default auth.uid(),
  seller_name text not null default '',
  item        text not null,
  n           int  not null,
  price       int  not null,                -- giá cả lô
  buyer       uuid,
  buyer_name  text,
  sold_at     timestamptz,
  paid        boolean not null default false,
  created_at  timestamptz not null default now(),
  constraint vq_market_item check (item ~ '^[a-z0-9_]{1,24}$'),
  constraint vq_market_n check (n between 1 and 999),
  constraint vq_market_price check (price between 1 and 1000000),
  constraint vq_market_names check (char_length(seller_name) <= 24 and char_length(coalesce(buyer_name,'')) <= 24)
);
create index if not exists vq_market_open_idx on public.vq_market(created_at desc) where buyer is null;
create index if not exists vq_market_seller_idx on public.vq_market(seller);
alter table public.vq_market enable row level security;
drop policy if exists vq_market_read on public.vq_market;
create policy vq_market_read on public.vq_market for select to authenticated using (true);
-- Bày hàng: chỉ cho chính mình, tối đa 8 món đang bày.
drop policy if exists vq_market_ins on public.vq_market;
create policy vq_market_ins on public.vq_market for insert to authenticated
  with check (seller = auth.uid() and buyer is null and paid = false and sold_at is null
    and (select count(*) from public.vq_market m where m.seller = auth.uid() and m.buyer is null) < 8);
-- Dẹp hàng: chỉ món của mình, chưa ai mua.
drop policy if exists vq_market_del on public.vq_market;
create policy vq_market_del on public.vq_market for delete to authenticated using (seller = auth.uid() and buyer is null);
-- Không có quyền UPDATE trực tiếp: mua và nhận tiền chỉ qua hai hàm dưới.

create or replace function public.vq_buy(p_id bigint, p_name text)
returns public.vq_market language plpgsql security definer set search_path = public as $$
declare r public.vq_market;
begin
  if auth.uid() is null then raise exception 'chua_dang_nhap'; end if;
  update public.vq_market set buyer = auth.uid(), buyer_name = left(coalesce(p_name,''), 24), sold_at = now()
   where id = p_id and buyer is null and seller <> auth.uid()
  returning * into r;
  if not found then raise exception 'het_hang'; end if;
  return r;
end $$;

create or replace function public.vq_collect()
returns table(item text, n int, price int, buyer_name text) language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return; end if;
  delete from public.vq_market m where m.seller = auth.uid() and m.paid and m.sold_at < now() - interval '7 days';
  return query update public.vq_market m set paid = true
    where m.seller = auth.uid() and m.buyer is not null and not m.paid
    returning m.item, m.n, m.price, m.buyer_name;
end $$;

revoke all on function public.vq_buy(bigint, text) from public, anon;
revoke all on function public.vq_collect() from public, anon;
grant execute on function public.vq_buy(bigint, text) to authenticated;
grant execute on function public.vq_collect() to authenticated;
