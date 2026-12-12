-- CỔNG HỪNG ĐÔNG – CẬP NHẬT 4: BANG HỘI.
-- Chạy SAU hd-setup.sql, hd-setup-2.sql, hd-setup-3.sql. Supabase → SQL Editor → New query → dán toàn bộ → Run.
-- Chạy lại nhiều lần cũng an toàn. Chỉ tạo bảng / hàm tiền tố hd_guild / hd_g_ – không đụng bảng của game khác.
--
-- Nguyên tắc an toàn:
--  · Người chơi KHÔNG được ghi thẳng vào bảng nào. Mọi thao tác đi qua hàm hd_g_* (security definer),
--    hàm tự lấy auth.uid() và kiểm tra chức vụ / quyền ngay trên máy chủ, không tin quyền gửi từ máy người chơi.
--  · Nhật ký (hd_guild_logs) chỉ thêm, không sửa, không xoá – kể cả Bang chủ.
--  · Rút vàng có hạn mức theo ngày; rút vật phẩm quý cần người thứ hai duyệt.
--  · Điểm cống hiến có trần mỗi ngày để vài người cày không lấn hết phần của người khác.

-- ===================== BẢNG =====================
create table if not exists public.hd_guilds (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 3 and 16),
  emblem smallint not null default 0 check (emblem between 0 and 11),
  color text not null default '#ffb13d' check (color ~ '^#[0-9a-fA-F]{6}$'),
  lv int not null default 1 check (lv between 1 and 10),
  exp bigint not null default 0 check (exp >= 0),
  gold bigint not null default 0 check (gold >= 0),
  notice text not null default '' check (char_length(notice) <= 200),
  notice_by text not null default '',
  notice_at timestamptz,
  style text not null default 'mix' check (style in ('pve','pvp','mix')),
  hours text not null default '' check (char_length(hours) <= 24),
  recruit text not null default '' check (char_length(recruit) <= 120),
  min_lv int not null default 1 check (min_lv between 1 and 999),
  open boolean not null default true,
  boss_kills int not null default 0,
  quests_done int not null default 0,
  wars_won int not null default 0,
  renamed_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
create unique index if not exists hd_guilds_name_ci on public.hd_guilds (lower(name));

create table if not exists public.hd_guild_members (
  user_id uuid primary key references auth.users (id) on delete cascade,
  guild_id bigint not null references public.hd_guilds (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 24),
  cls text not null default '' check (char_length(cls) <= 16),
  lv int not null default 1 check (lv between 1 and 9999),
  role smallint not null default 5 check (role between 0 and 5),   -- 0 Bang chủ · 1 Phó · 2 Trưởng lão · 3 Đội trưởng · 4 Thành viên · 5 Tân binh
  contrib bigint not null default 0,          -- tổng cống hiến (để xếp hạng)
  cp bigint not null default 0 check (cp >= 0), -- điểm cống hiến tiêu được ở Shop bang
  day date not null default current_date,
  day_cp int not null default 0,              -- cống hiến đã nhận hôm nay (có trần)
  day_gold bigint not null default 0,         -- vàng đã rút khỏi ngân khố hôm nay
  day_item int not null default 0,            -- số vật phẩm đã rút hôm nay
  checkin date,
  status text not null default '' check (char_length(status) <= 24),
  mentor uuid,
  mentor_ms int not null default 0,
  joined_at timestamptz not null default now(),
  last_seen timestamptz not null default now()
);
create index if not exists hd_guild_members_g on public.hd_guild_members (guild_id);

create table if not exists public.hd_guild_roles (
  guild_id bigint not null references public.hd_guilds (id) on delete cascade,
  role smallint not null check (role between 1 and 5),
  perms int not null default 0,
  primary key (guild_id, role)
);

create table if not exists public.hd_guild_reqs (
  guild_id bigint not null references public.hd_guilds (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null, cls text not null default '', lv int not null default 1,
  msg text not null default '' check (char_length(msg) <= 80),
  at timestamptz not null default now(),
  primary key (guild_id, user_id)
);

create table if not exists public.hd_guild_logs (
  id bigint generated always as identity primary key,
  guild_id bigint not null references public.hd_guilds (id) on delete cascade,
  at timestamptz not null default now(),
  actor text not null default '',
  kind text not null default '',
  msg text not null default ''
);
create index if not exists hd_guild_logs_g on public.hd_guild_logs (guild_id, id desc);

create table if not exists public.hd_guild_items (
  guild_id bigint not null references public.hd_guilds (id) on delete cascade,
  item text not null check (item ~ '^[a-z0-9_]{1,16}$'),
  qty bigint not null default 0 check (qty >= 0),
  primary key (guild_id, item)
);

create table if not exists public.hd_guild_wreq (
  id bigint generated always as identity primary key,
  guild_id bigint not null references public.hd_guilds (id) on delete cascade,
  user_id uuid not null,
  name text not null,
  item text not null,
  qty int not null check (qty between 1 and 99),
  at timestamptz not null default now(),
  state text not null default 'wait' check (state in ('wait','ok','no','taken'))
);

create table if not exists public.hd_guild_buildings (
  guild_id bigint not null references public.hd_guilds (id) on delete cascade,
  bk text not null,
  lv int not null default 0 check (lv between 0 and 10),
  done_at timestamptz,
  primary key (guild_id, bk)
);

create table if not exists public.hd_guild_quests (
  guild_id bigint not null references public.hd_guilds (id) on delete cascade,
  period text not null,
  qk text not null,
  prog int not null default 0,
  goal int not null,
  done boolean not null default false,
  primary key (guild_id, period, qk)
);
create table if not exists public.hd_guild_qmine (
  user_id uuid not null references auth.users (id) on delete cascade,
  period text not null, qk text not null, n int not null default 0,
  primary key (user_id, period, qk)
);

create table if not exists public.hd_guild_raids (
  id bigint generated always as identity primary key,
  guild_id bigint not null references public.hd_guilds (id) on delete cascade,
  tier int not null check (tier between 1 and 10),
  max_hp bigint not null, hp bigint not null,
  started timestamptz not null default now(),
  ends timestamptz not null,
  state text not null default 'live' check (state in ('live','win','lose')),
  by_name text not null default ''
);
create index if not exists hd_guild_raids_g on public.hd_guild_raids (guild_id, id desc);
create table if not exists public.hd_guild_raid_p (
  raid_id bigint not null references public.hd_guild_raids (id) on delete cascade,
  user_id uuid not null, name text not null,
  dmg bigint not null default 0, hits int not null default 0,
  last_hit timestamptz not null default now(),
  primary key (raid_id, user_id)
);

create table if not exists public.hd_guild_events (
  id bigint generated always as identity primary key,
  guild_id bigint not null references public.hd_guilds (id) on delete cascade,
  at timestamptz not null,
  kind text not null check (kind in ('boss','dungeon','war','meet')),
  title text not null check (char_length(title) between 1 and 40),
  by_name text not null default ''
);
create table if not exists public.hd_guild_signup (
  event_id bigint not null references public.hd_guild_events (id) on delete cascade,
  user_id uuid not null, name text not null,
  team smallint not null default 1 check (team between 1 and 8),
  role text not null default 'dps' check (role in ('tank','dps','heal','mech')),
  primary key (event_id, user_id)
);

create table if not exists public.hd_guild_outpost (
  week text not null, region int not null check (region between 0 and 60),
  guild_id bigint not null references public.hd_guilds (id) on delete cascade,
  pts int not null default 0,
  primary key (week, region, guild_id)
);
create table if not exists public.hd_guild_outpost_hold (
  week text not null, region int not null,
  guild_id bigint not null references public.hd_guilds (id) on delete cascade,
  primary key (week, region)
);
create table if not exists public.hd_guild_wpts (
  user_id uuid not null, day date not null, n int not null default 0,
  primary key (user_id, day)
);
create table if not exists public.hd_guild_buys (
  user_id uuid not null, day date not null, item text not null, n int not null default 0,
  primary key (user_id, day, item)
);

-- ===================== QUYỀN TRUY CẬP BẢNG =====================
-- Chỉ đọc được dữ liệu của bang mình. Không ai ghi thẳng: mọi thao tác qua hàm.
do $$ declare t text; begin
  foreach t in array array['hd_guilds','hd_guild_members','hd_guild_roles','hd_guild_reqs','hd_guild_logs','hd_guild_items','hd_guild_wreq',
    'hd_guild_buildings','hd_guild_quests','hd_guild_qmine','hd_guild_raids','hd_guild_raid_p','hd_guild_events','hd_guild_signup',
    'hd_guild_outpost','hd_guild_outpost_hold','hd_guild_wpts','hd_guild_buys'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
  end loop; end $$;

create or replace function public.hd_g_mine() returns bigint
language sql stable security definer set search_path = public as $$
  select guild_id from public.hd_guild_members where user_id = auth.uid()
$$;
revoke all on function public.hd_g_mine() from public;
grant execute on function public.hd_g_mine() to authenticated;

drop policy if exists "hd_g_sel" on public.hd_guilds;
create policy "hd_g_sel" on public.hd_guilds for select to authenticated using (true);
grant select on public.hd_guilds to authenticated;
do $$ declare t text; begin
  foreach t in array array['hd_guild_members','hd_guild_roles','hd_guild_reqs','hd_guild_logs','hd_guild_items','hd_guild_wreq',
    'hd_guild_buildings','hd_guild_quests','hd_guild_raids','hd_guild_events'] loop
    execute format('drop policy if exists "hd_g_sel" on public.%I', t);
    execute format('create policy "hd_g_sel" on public.%I for select to authenticated using (guild_id = public.hd_g_mine())', t);
    execute format('grant select on public.%I to authenticated', t);
  end loop; end $$;

-- ===================== HẰNG SỐ =====================
-- Cấp bang: tổng EXP cần · số thành viên tối đa
create or replace function public.hd_g_need(l int) returns bigint language sql immutable as $$
  select (array[0,5000,15000,35000,70000,120000,200000,320000,500000,800000])[least(greatest(l,1),10)]::bigint $$;
create or replace function public.hd_g_cap(l int) returns int language sql immutable as $$
  select (array[30,35,40,45,50,55,60,65,70,80])[least(greatest(l,1),10)] $$;
-- Quyền (bit): 1 duyệt · 2 đuổi · 4 đổi chức · 8 thông báo · 16 rút vật phẩm · 32 rút vàng · 64 xây dựng · 128 triệu hồi Boss · 256 chiến tranh · 512 lịch · 1024 cài đặt bang
create or replace function public.hd_g_defperm(r int) returns int language sql immutable as $$
  select case r when 1 then 1|2|4|8|16|32|64|128|256|512 when 2 then 1|8|512 when 3 then 128|256|512 else 0 end $$;
create or replace function public.hd_g_day() returns date language sql stable as $$ select (now() at time zone 'Asia/Ho_Chi_Minh')::date $$;
create or replace function public.hd_g_week() returns text language sql stable as $$ select to_char(now() at time zone 'Asia/Ho_Chi_Minh','IYYY"w"IW') $$;

-- ===================== HÀM NỘI BỘ =====================
create or replace function public.hd_g_me() returns public.hd_guild_members
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members;
begin
  if auth.uid() is null then raise exception 'Cần đăng nhập'; end if;
  select * into m from public.hd_guild_members where user_id = auth.uid() for update;
  if not found then raise exception 'Bạn chưa vào bang hội nào'; end if;
  if m.day <> public.hd_g_day() then
    update public.hd_guild_members set day = public.hd_g_day(), day_cp = 0, day_gold = 0, day_item = 0 where user_id = m.user_id returning * into m;
  end if;
  return m;
end $$;

create or replace function public.hd_g_can(m public.hd_guild_members, p_bit int) returns boolean
language sql stable security definer set search_path = public as $$
  select m.role = 0 or coalesce((select perms from public.hd_guild_roles where guild_id = m.guild_id and role = m.role), public.hd_g_defperm(m.role)) & p_bit <> 0
$$;

create or replace function public.hd_g_log(g bigint, actor text, kind text, msg text) returns void
language sql security definer set search_path = public as $$
  insert into public.hd_guild_logs (guild_id, actor, kind, msg) values (g, coalesce(actor,''), kind, left(msg, 200)) $$;

-- cộng EXP bang, tự lên cấp
create or replace function public.hd_g_exp(p_gid bigint, n bigint) returns void
language plpgsql security definer set search_path = public as $$
declare G public.hd_guilds;
begin
  if n <= 0 then return; end if;
  update public.hd_guilds set exp = exp + n where id = p_gid returning * into G;
  while G.lv < 10 and G.exp >= public.hd_g_need(G.lv + 1) loop
    update public.hd_guilds set lv = lv + 1 where id = p_gid returning * into G;
    perform public.hd_g_log(p_gid, '', 'lv', 'Bang hội lên cấp ' || G.lv);
  end loop;
end $$;

-- cộng điểm cống hiến có trần 300 mỗi ngày; trả về số thực nhận. Cống hiến cũng là EXP bang.
create or replace function public.hd_g_addcp(uid uuid, n int) returns int
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members; k int;
begin
  select * into m from public.hd_guild_members where user_id = uid for update;
  if not found or n <= 0 then return 0; end if;
  if m.day <> public.hd_g_day() then m.day_cp := 0; end if;
  k := least(n, greatest(0, 300 - m.day_cp));
  if k <= 0 then return 0; end if;
  update public.hd_guild_members set day = public.hd_g_day(), day_cp = m.day_cp + k, cp = cp + k, contrib = contrib + k where user_id = uid;
  perform public.hd_g_exp(m.guild_id, k);
  return k;
end $$;

-- thành viên hoạt động trong 7 ngày (dùng để co giãn mục tiêu nhiệm vụ)
create or replace function public.hd_g_active(g bigint) returns int language sql stable security definer set search_path = public as $$
  select count(*)::int from public.hd_guild_members where guild_id = g and last_seen > now() - interval '7 days' $$;

-- lv cao nhất của tài khoản theo bản lưu mây / bảng xếp hạng (máy chủ tự kiểm tra, không tin số gửi lên)
create or replace function public.hd_g_acclv() returns int language sql stable security definer set search_path = public as $$
  select greatest(coalesce((select max(lv) from public.hd_saves where user_id = auth.uid()),0), coalesce((select max(lv) from public.hd_rank where user_id = auth.uid()),0)) $$;

create or replace function public.hd_g_clean(t text, mx int) returns text language sql immutable as $$
  select left(regexp_replace(btrim(coalesce(t,'')), '[\x00-\x1f<>]', '', 'g'), mx) $$;

-- ===================== THÀNH LẬP · GIA NHẬP · RỜI BANG =====================
create or replace function public.hd_g_create(p_name text, p_emblem int, p_color text, p_pname text, p_cls text)
returns bigint language plpgsql security definer set search_path = public as $$
declare v_g bigint; nm text := public.hd_g_clean(p_name, 16); v_lv int := public.hd_g_acclv();
begin
  if auth.uid() is null then raise exception 'Cần đăng nhập'; end if;
  if exists (select 1 from public.hd_guild_members where user_id = auth.uid()) then raise exception 'Bạn đã ở trong một bang hội'; end if;
  if v_lv < 30 then raise exception 'Cần nhân vật cấp 30 trở lên (theo bản lưu mây)'; end if;
  if char_length(nm) < 3 then raise exception 'Tên bang 3–16 ký tự'; end if;
  if exists (select 1 from public.hd_guilds where lower(name) = lower(nm)) then raise exception 'Tên bang đã có người dùng'; end if;
  insert into public.hd_guilds (name, emblem, color) values (nm, least(greatest(coalesce(p_emblem,0),0),11), case when p_color ~ '^#[0-9a-fA-F]{6}$' then p_color else '#ffb13d' end) returning id into v_g;
  insert into public.hd_guild_members (user_id, guild_id, name, cls, lv, role) values (auth.uid(), v_g, public.hd_g_clean(p_pname,24), public.hd_g_clean(p_cls,16), v_lv, 0);
  insert into public.hd_guild_buildings (guild_id, bk, lv) select v_g, b, case when b = 'hall' then 1 else 0 end from unnest(array['hall','kho','lo','thap','huan','dien','tram','dau']) b;
  perform public.hd_g_log(v_g, public.hd_g_clean(p_pname,24), 'new', 'Thành lập bang hội ' || nm);
  return v_g;
end $$;

create or replace function public.hd_g_apply(p_gid bigint, p_pname text, p_cls text, p_lv int, p_msg text)
returns text language plpgsql security definer set search_path = public as $$
declare G public.hd_guilds; n int; v_lv int := least(greatest(coalesce(p_lv,1),1), greatest(public.hd_g_acclv(),1));
begin
  if auth.uid() is null then raise exception 'Cần đăng nhập'; end if;
  if exists (select 1 from public.hd_guild_members where user_id = auth.uid()) then raise exception 'Bạn đã ở trong một bang hội'; end if;
  select * into G from public.hd_guilds where id = p_gid for update;
  if not found then raise exception 'Không tìm thấy bang'; end if;
  if v_lv < G.min_lv then raise exception 'Bang yêu cầu cấp %', G.min_lv; end if;
  select count(*) into n from public.hd_guild_members where guild_id = G.id;
  if n >= public.hd_g_cap(G.lv) then raise exception 'Bang đã đủ người'; end if;
  if G.open then
    insert into public.hd_guild_members (user_id, guild_id, name, cls, lv, role) values (auth.uid(), G.id, public.hd_g_clean(p_pname,24), public.hd_g_clean(p_cls,16), v_lv, 5);
    delete from public.hd_guild_reqs where user_id = auth.uid();
    perform public.hd_g_log(G.id, public.hd_g_clean(p_pname,24), 'join', 'Gia nhập bang');
    return 'joined';
  end if;
  insert into public.hd_guild_reqs (guild_id, user_id, name, cls, lv, msg) values (G.id, auth.uid(), public.hd_g_clean(p_pname,24), public.hd_g_clean(p_cls,16), v_lv, public.hd_g_clean(p_msg,80))
    on conflict (guild_id, user_id) do update set msg = excluded.msg, lv = excluded.lv, at = now();
  return 'requested';
end $$;

create or replace function public.hd_g_decide(p_uid uuid, p_ok boolean) returns void
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); r public.hd_guild_reqs; G public.hd_guilds; n int;
begin
  if not public.hd_g_can(m, 1) then raise exception 'Bạn không có quyền duyệt thành viên'; end if;
  select * into r from public.hd_guild_reqs where guild_id = m.guild_id and user_id = p_uid for update;
  if not found then raise exception 'Đơn không còn'; end if;
  delete from public.hd_guild_reqs where guild_id = m.guild_id and user_id = p_uid;
  if not p_ok then perform public.hd_g_log(m.guild_id, m.name, 'req', 'Từ chối ' || r.name); return; end if;
  if exists (select 1 from public.hd_guild_members where user_id = p_uid) then raise exception 'Người này đã vào bang khác'; end if;
  select * into G from public.hd_guilds where id = m.guild_id for update;
  select count(*) into n from public.hd_guild_members where guild_id = G.id;
  if n >= public.hd_g_cap(G.lv) then raise exception 'Bang đã đủ người'; end if;
  insert into public.hd_guild_members (user_id, guild_id, name, cls, lv, role) values (p_uid, G.id, r.name, r.cls, r.lv, 5);
  perform public.hd_g_log(G.id, m.name, 'join', 'Duyệt ' || r.name || ' vào bang');
end $$;

create or replace function public.hd_g_leave() returns void
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); n int;
begin
  select count(*) into n from public.hd_guild_members where guild_id = m.guild_id;
  if m.role = 0 and n > 1 then raise exception 'Bang chủ phải chuyển quyền trước khi rời bang'; end if;
  delete from public.hd_guild_members where user_id = m.user_id;
  if n <= 1 then delete from public.hd_guilds where id = m.guild_id; return; end if;
  perform public.hd_g_log(m.guild_id, m.name, 'leave', 'Rời bang');
end $$;

create or replace function public.hd_g_kick(p_uid uuid) returns void
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); t public.hd_guild_members;
begin
  select * into t from public.hd_guild_members where user_id = p_uid and guild_id = m.guild_id for update;
  if not found then raise exception 'Không có người này trong bang'; end if;
  if not public.hd_g_can(m, 2) or t.role <= m.role then raise exception 'Bạn không có quyền mời người này ra khỏi bang'; end if;
  delete from public.hd_guild_members where user_id = p_uid;
  perform public.hd_g_log(m.guild_id, m.name, 'kick', 'Mời ' || t.name || ' rời bang');
end $$;

create or replace function public.hd_g_setrole(p_uid uuid, p_role int) returns void
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); t public.hd_guild_members;
begin
  select * into t from public.hd_guild_members where user_id = p_uid and guild_id = m.guild_id for update;
  if not found then raise exception 'Không có người này trong bang'; end if;
  if p_role = 0 then
    if m.role <> 0 then raise exception 'Chỉ Bang chủ chuyển quyền được'; end if;
    update public.hd_guild_members set role = 1 where user_id = m.user_id;
    update public.hd_guild_members set role = 0 where user_id = p_uid;
    perform public.hd_g_log(m.guild_id, m.name, 'role', 'Chuyển chức Bang chủ cho ' || t.name);
    return;
  end if;
  if p_role < 1 or p_role > 5 then raise exception 'Chức vụ không hợp lệ'; end if;
  if not public.hd_g_can(m, 4) or t.role <= m.role or p_role <= m.role then raise exception 'Bạn không có quyền đổi chức này'; end if;
  update public.hd_guild_members set role = p_role where user_id = p_uid;
  perform public.hd_g_log(m.guild_id, m.name, 'role', 'Đổi chức ' || t.name || ' → ' || (array['Phó bang chủ','Trưởng lão','Đội trưởng','Thành viên','Tân binh'])[p_role]);
end $$;

-- Bang chủ không hoạt động 14 ngày: Phó bang chủ / Trưởng lão hoạt động có cống hiến cao nhất nhận quyền
create or replace function public.hd_g_claim() returns void
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); L public.hd_guild_members; best uuid;
begin
  select * into L from public.hd_guild_members where guild_id = m.guild_id and role = 0 for update;
  if found and L.last_seen > now() - interval '14 days' then raise exception 'Bang chủ vẫn còn hoạt động'; end if;
  select user_id into best from public.hd_guild_members where guild_id = m.guild_id and role in (1,2) and last_seen > now() - interval '3 days' order by role, contrib desc, joined_at limit 1;
  if best is distinct from m.user_id then raise exception 'Quyền thuộc về Phó bang chủ / Trưởng lão hoạt động có cống hiến cao nhất'; end if;
  if L.user_id is not null then update public.hd_guild_members set role = 4 where user_id = L.user_id; end if;
  update public.hd_guild_members set role = 0 where user_id = m.user_id;
  perform public.hd_g_log(m.guild_id, m.name, 'role', 'Nhận chức Bang chủ (Bang chủ cũ vắng mặt 14 ngày)');
end $$;

-- ===================== CÀI ĐẶT · THÔNG BÁO · PHÂN QUYỀN =====================
create or replace function public.hd_g_notice(p_text text) returns void
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me();
begin
  if not public.hd_g_can(m, 8) then raise exception 'Bạn không có quyền đăng thông báo'; end if;
  update public.hd_guilds set notice = public.hd_g_clean(p_text,200), notice_by = m.name, notice_at = now() where id = m.guild_id;
  perform public.hd_g_log(m.guild_id, m.name, 'notice', 'Đăng thông báo');
end $$;

create or replace function public.hd_g_settings(p_name text, p_emblem int, p_color text, p_style text, p_hours text, p_recruit text, p_minlv int, p_open boolean)
returns void language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); G public.hd_guilds; nm text := public.hd_g_clean(p_name,16);
begin
  if not public.hd_g_can(m, 1024) then raise exception 'Bạn không có quyền đổi cài đặt bang'; end if;
  select * into G from public.hd_guilds where id = m.guild_id for update;
  if nm <> '' and lower(nm) <> lower(G.name) then
    if m.role <> 0 then raise exception 'Chỉ Bang chủ đổi tên bang'; end if;
    if G.renamed_at > now() - interval '30 days' then raise exception 'Mỗi 30 ngày chỉ đổi tên một lần'; end if;
    if char_length(nm) < 3 then raise exception 'Tên bang 3–16 ký tự'; end if;
    if exists (select 1 from public.hd_guilds where lower(name) = lower(nm)) then raise exception 'Tên bang đã có người dùng'; end if;
    update public.hd_guilds set name = nm, renamed_at = now() where id = G.id;
    perform public.hd_g_log(G.id, m.name, 'set', 'Đổi tên bang thành ' || nm);
  end if;
  update public.hd_guilds set
    emblem = least(greatest(coalesce(p_emblem, G.emblem),0),11),
    color = case when p_color ~ '^#[0-9a-fA-F]{6}$' then p_color else G.color end,
    style = case when p_style in ('pve','pvp','mix') then p_style else G.style end,
    hours = public.hd_g_clean(coalesce(p_hours, G.hours),24), recruit = public.hd_g_clean(coalesce(p_recruit, G.recruit),120),
    min_lv = least(greatest(coalesce(p_minlv, G.min_lv),1),999), open = coalesce(p_open, G.open)
  where id = G.id;
end $$;

create or replace function public.hd_g_perm(p_role int, p_perms int) returns void
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me();
begin
  if m.role <> 0 then raise exception 'Chỉ Bang chủ phân quyền'; end if;
  if p_role < 1 or p_role > 5 then raise exception 'Chức vụ không hợp lệ'; end if;
  insert into public.hd_guild_roles (guild_id, role, perms) values (m.guild_id, p_role, p_perms & 2047)
    on conflict (guild_id, role) do update set perms = excluded.perms;
  perform public.hd_g_log(m.guild_id, m.name, 'perm', 'Đổi quyền của ' || (array['Phó bang chủ','Trưởng lão','Đội trưởng','Thành viên','Tân binh'])[p_role]);
end $$;

-- ===================== ĐỒNG BỘ · ĐIỂM DANH · NGƯỜI HƯỚNG DẪN =====================
create or replace function public.hd_g_sync(p_pname text, p_cls text, p_lv int, p_status text) returns json
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); got int := 0; v_lv int := least(greatest(coalesce(p_lv,1),1), greatest(public.hd_g_acclv(), m.lv)); ms int; mt public.hd_guild_members;
begin
  if m.checkin is distinct from public.hd_g_day() then got := public.hd_g_addcp(m.user_id, 10); update public.hd_guild_members set checkin = public.hd_g_day() where user_id = m.user_id; end if;
  update public.hd_guild_members set name = public.hd_g_clean(p_pname,24), cls = public.hd_g_clean(p_cls,16), lv = v_lv, status = public.hd_g_clean(p_status,24), last_seen = now() where user_id = m.user_id;
  -- người hướng dẫn: học trò đạt 10 / 20 / 30 → cả hai +50 cống hiến (mỗi mốc một lần)
  if m.mentor is not null then
    ms := case when v_lv >= 30 then 3 when v_lv >= 20 then 2 when v_lv >= 10 then 1 else 0 end;
    if ms > m.mentor_ms then
      update public.hd_guild_members set mentor_ms = ms where user_id = m.user_id;
      perform public.hd_g_addcp(m.user_id, 50 * (ms - m.mentor_ms));
      select * into mt from public.hd_guild_members where user_id = m.mentor and guild_id = m.guild_id;
      if found then perform public.hd_g_addcp(mt.user_id, 50 * (ms - m.mentor_ms)); end if;
    end if;
  end if;
  return json_build_object('checkin', got);
end $$;

create or replace function public.hd_g_mentor(p_uid uuid) returns void
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); t public.hd_guild_members;
begin
  if m.lv < 60 then raise exception 'Cần cấp 60 để hướng dẫn người mới'; end if;
  select * into t from public.hd_guild_members where user_id = p_uid and guild_id = m.guild_id for update;
  if not found or t.lv >= 30 then raise exception 'Chỉ hướng dẫn thành viên dưới cấp 30'; end if;
  if t.mentor is not null then raise exception 'Người này đã có người hướng dẫn'; end if;
  if (select count(*) from public.hd_guild_members where mentor = m.user_id) >= 3 then raise exception 'Mỗi người hướng dẫn tối đa 3 học trò'; end if;
  update public.hd_guild_members set mentor = m.user_id, mentor_ms = case when t.lv >= 20 then 2 when t.lv >= 10 then 1 else 0 end where user_id = p_uid;
  perform public.hd_g_log(m.guild_id, m.name, 'mentor', 'Nhận hướng dẫn ' || t.name);
end $$;

-- ===================== NGÂN KHỐ & KHO =====================
-- Cống hiến: 1 điểm mỗi 200 vàng góp (vẫn chịu trần ngày)
create or replace function public.hd_g_give_gold(p_n bigint) returns int
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); k int;
begin
  if p_n < 100 or p_n > 10000000 then raise exception 'Mỗi lần góp từ 100 đến 10.000.000 vàng'; end if;
  update public.hd_guilds set gold = gold + p_n where id = m.guild_id;
  k := public.hd_g_addcp(m.user_id, (p_n / 200)::int);
  perform public.hd_g_log(m.guild_id, m.name, 'gold+', 'Góp ' || p_n || ' vàng');
  return k;
end $$;

-- Rút vàng: cần quyền 32, hạn mức mỗi người mỗi ngày = 20.000 × cấp bang
create or replace function public.hd_g_take_gold(p_n bigint) returns void
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); G public.hd_guilds;
begin
  if not public.hd_g_can(m, 32) then raise exception 'Bạn không có quyền rút vàng'; end if;
  select * into G from public.hd_guilds where id = m.guild_id for update;
  if p_n <= 0 or p_n > G.gold then raise exception 'Ngân khố không đủ'; end if;
  if m.day_gold + p_n > 20000 * G.lv then raise exception 'Vượt hạn mức rút hôm nay (% vàng)', 20000 * G.lv; end if;
  update public.hd_guilds set gold = gold - p_n where id = G.id;
  update public.hd_guild_members set day_gold = day_gold + p_n where user_id = m.user_id;
  perform public.hd_g_log(G.id, m.name, 'gold-', 'Rút ' || p_n || ' vàng');
end $$;

-- vật phẩm được gửi vào kho và giá trị cống hiến của mỗi đơn vị
create or replace function public.hd_g_itemv(it text) returns int language sql immutable as $$
  select case when it = 'cry' then 4 when it = 'hon' then 1 when it = 'seal' then 30 when it = 'core' then 80 when it ~ '^h[0-7]$' then 1 when it = 'wood' then 1 when it = 'ore' then 1 else 0 end $$;
create or replace function public.hd_g_precious(it text) returns boolean language sql immutable as $$ select it in ('seal','core') $$;

create or replace function public.hd_g_give_item(p_item text, p_n int) returns int
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); k int; kl int;
begin
  if public.hd_g_itemv(p_item) = 0 then raise exception 'Kho bang không nhận vật phẩm này'; end if;
  if p_n < 1 or p_n > 999 then raise exception 'Số lượng 1–999'; end if;
  select lv into kl from public.hd_guild_buildings where guild_id = m.guild_id and bk = 'kho';
  if coalesce(kl,0) < 1 then raise exception 'Bang chưa xây Kho tài nguyên'; end if;
  insert into public.hd_guild_items (guild_id, item, qty) values (m.guild_id, p_item, p_n) on conflict (guild_id, item) do update set qty = public.hd_guild_items.qty + p_n;
  k := public.hd_g_addcp(m.user_id, p_n * public.hd_g_itemv(p_item));
  perform public.hd_g_log(m.guild_id, m.name, 'item+', 'Gửi ' || p_n || ' ' || p_item);
  return k;
end $$;

-- Rút vật phẩm thường: quyền 16, tối đa 50 món mỗi ngày. Vật phẩm quý: tạo đơn, người thứ hai có quyền 16 duyệt.
create or replace function public.hd_g_take_item(p_item text, p_n int) returns text
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); q bigint;
begin
  if not public.hd_g_can(m, 16) then raise exception 'Bạn không có quyền rút vật phẩm'; end if;
  if p_n < 1 or p_n > 99 then raise exception 'Số lượng 1–99'; end if;
  select qty into q from public.hd_guild_items where guild_id = m.guild_id and item = p_item for update;
  if coalesce(q,0) < p_n then raise exception 'Kho không đủ'; end if;
  if public.hd_g_precious(p_item) then
    insert into public.hd_guild_wreq (guild_id, user_id, name, item, qty) values (m.guild_id, m.user_id, m.name, p_item, p_n);
    perform public.hd_g_log(m.guild_id, m.name, 'wreq', 'Xin rút ' || p_n || ' ' || p_item || ' (chờ duyệt)');
    return 'wait';
  end if;
  if m.day_item + p_n > 50 then raise exception 'Vượt hạn mức 50 món mỗi ngày'; end if;
  update public.hd_guild_items set qty = qty - p_n where guild_id = m.guild_id and item = p_item;
  update public.hd_guild_members set day_item = day_item + p_n where user_id = m.user_id;
  perform public.hd_g_log(m.guild_id, m.name, 'item-', 'Rút ' || p_n || ' ' || p_item);
  return 'ok';
end $$;

create or replace function public.hd_g_wdecide(p_id bigint, p_ok boolean) returns void
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); r public.hd_guild_wreq;
begin
  select * into r from public.hd_guild_wreq where id = p_id and guild_id = m.guild_id and state = 'wait' for update;
  if not found then raise exception 'Đơn không còn'; end if;
  if r.user_id = m.user_id then raise exception 'Cần người thứ hai duyệt'; end if;
  if not public.hd_g_can(m, 16) then raise exception 'Bạn không có quyền duyệt'; end if;
  update public.hd_guild_wreq set state = case when p_ok then 'ok' else 'no' end where id = p_id;
  perform public.hd_g_log(m.guild_id, m.name, 'wreq', (case when p_ok then 'Duyệt' else 'Từ chối' end) || ' đơn rút ' || r.qty || ' ' || r.item || ' của ' || r.name);
end $$;

-- người xin nhận món đã được duyệt (trừ kho lúc nhận)
create or replace function public.hd_g_wtake(p_id bigint) returns json
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); r public.hd_guild_wreq; q bigint;
begin
  select * into r from public.hd_guild_wreq where id = p_id and user_id = m.user_id and state = 'ok' for update;
  if not found then raise exception 'Đơn chưa được duyệt'; end if;
  select qty into q from public.hd_guild_items where guild_id = m.guild_id and item = r.item for update;
  if coalesce(q,0) < r.qty then raise exception 'Kho không còn đủ'; end if;
  update public.hd_guild_items set qty = qty - r.qty where guild_id = m.guild_id and item = r.item;
  update public.hd_guild_wreq set state = 'taken' where id = p_id;
  perform public.hd_g_log(m.guild_id, m.name, 'item-', 'Nhận ' || r.qty || ' ' || r.item || ' (đã duyệt)');
  return json_build_object('item', r.item, 'qty', r.qty);
end $$;

-- ===================== CÔNG TRÌNH =====================
-- mở khoá theo cấp bang: kho 2 · huấn luyện 4 · điện triệu hồi 5 · lò rèn 6 · trạm dịch chuyển 7 · tháp ma pháp & nhà đấu giá 9. Cấp công trình ≤ cấp bang.
create or replace function public.hd_g_bunlock(b text) returns int language sql immutable as $$
  select case b when 'hall' then 1 when 'kho' then 2 when 'huan' then 4 when 'dien' then 5 when 'lo' then 6 when 'tram' then 7 when 'thap' then 9 when 'dau' then 9 else 99 end $$;

create or replace function public.hd_g_build(p_bk text) returns void
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); G public.hd_guilds; B public.hd_guild_buildings; cost bigint; mats int; q bigint;
begin
  if not public.hd_g_can(m, 64) then raise exception 'Bạn không có quyền xây dựng'; end if;
  select * into G from public.hd_guilds where id = m.guild_id for update;
  select * into B from public.hd_guild_buildings where guild_id = G.id and bk = p_bk for update;
  if not found then raise exception 'Công trình không hợp lệ'; end if;
  if G.lv < public.hd_g_bunlock(p_bk) then raise exception 'Cần bang cấp %', public.hd_g_bunlock(p_bk); end if;
  if B.done_at is not null and B.done_at > now() then raise exception 'Công trình đang xây'; end if;
  if B.lv >= G.lv then raise exception 'Cấp công trình không vượt quá cấp bang'; end if;
  cost := 20000 * (B.lv + 1) * (B.lv + 1); mats := 10 * (B.lv + 1);
  if G.gold < cost then raise exception 'Ngân khố cần % vàng', cost; end if;
  select qty into q from public.hd_guild_items where guild_id = G.id and item = 'cry' for update;
  if B.lv >= 1 and coalesce(q,0) < mats then raise exception 'Kho cần % Tinh thể Cổng', mats; end if;
  update public.hd_guilds set gold = gold - cost where id = G.id;
  if B.lv >= 1 then update public.hd_guild_items set qty = qty - mats where guild_id = G.id and item = 'cry'; end if;
  update public.hd_guild_buildings set lv = lv + 1, done_at = now() + make_interval(hours => B.lv + 1) where guild_id = G.id and bk = p_bk;
  perform public.hd_g_log(G.id, m.name, 'build', 'Xây ' || p_bk || ' lên cấp ' || (B.lv + 1) || ' (' || cost || ' vàng)');
end $$;

-- ===================== NHIỆM VỤ BANG =====================
-- qk: kill · elite · herb (ngày) · boss · craft · dng · secret (tuần). Mục tiêu co giãn theo số người hoạt động 7 ngày.
create or replace function public.hd_g_qbase(qk text) returns int language sql immutable as $$
  select case qk when 'kill' then 500 when 'elite' then 30 when 'herb' then 100 when 'boss' then 10 when 'craft' then 20 when 'dng' then 10 when 'secret' then 1 else 0 end $$;
create or replace function public.hd_g_qcap(qk text) returns int language sql immutable as $$
  select case qk when 'kill' then 150 when 'elite' then 10 when 'herb' then 40 when 'boss' then 3 when 'craft' then 6 when 'dng' then 3 when 'secret' then 1 else 0 end $$;
create or replace function public.hd_g_qper(qk text) returns text language sql stable as $$
  select case when qk in ('kill','elite','herb') then 'd' || public.hd_g_day()::text else 'w' || public.hd_g_week() end $$;

create or replace function public.hd_g_quest(p_qk text, p_n int) returns json
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); G public.hd_guilds; per text := public.hd_g_qper(p_qk); mine int; k int; Q public.hd_guild_quests; v_goal int; v_cp int := 0;
begin
  if public.hd_g_qbase(p_qk) = 0 then raise exception 'Nhiệm vụ không hợp lệ'; end if;
  select * into G from public.hd_guilds where id = m.guild_id;
  if G.lv < 3 then return json_build_object('locked', true); end if;
  insert into public.hd_guild_qmine (user_id, period, qk, n) values (m.user_id, per, p_qk, 0) on conflict do nothing;
  select n into mine from public.hd_guild_qmine where user_id = m.user_id and period = per and qk = p_qk for update;
  k := least(greatest(p_n,0), public.hd_g_qcap(p_qk) - mine);
  if k <= 0 then return json_build_object('capped', true); end if;
  update public.hd_guild_qmine set n = n + k where user_id = m.user_id and period = per and qk = p_qk;
  v_goal := greatest(1, ceil(public.hd_g_qbase(p_qk) * greatest(4, public.hd_g_active(G.id)) / 20.0)::int);
  insert into public.hd_guild_quests (guild_id, period, qk, goal) values (G.id, per, p_qk, v_goal) on conflict do nothing;
  update public.hd_guild_quests set prog = least(goal, prog + k) where guild_id = G.id and period = per and qk = p_qk returning * into Q;
  v_cp := public.hd_g_addcp(m.user_id, greatest(1, (k * 30) / greatest(1, public.hd_g_qcap(p_qk))));
  if Q.prog >= Q.goal and not Q.done then
    update public.hd_guild_quests set done = true where guild_id = G.id and period = per and qk = p_qk;
    update public.hd_guilds set quests_done = quests_done + 1 where id = G.id;
    perform public.hd_g_exp(G.id, case when per like 'w%' then 3000 else 800 end);
    perform public.hd_g_log(G.id, m.name, 'quest', 'Hoàn thành nhiệm vụ bang: ' || p_qk);
  end if;
  return json_build_object('prog', Q.prog, 'goal', Q.goal, 'cp', v_cp);
end $$;

-- ===================== BOSS BANG (RAID NHIỀU ĐỘI) =====================
-- Triệu hồi: bang cấp 5, Điện triệu hồi cấp ≥ 1, số lượt mỗi ngày = cấp Điện. Trận kéo dài 30 phút; mọi thành viên cùng
-- đánh chung một thanh máu (mỗi người trong trận của riêng mình hoặc theo tổ 4 người). Sát thương báo về có giới hạn tốc độ.
create or replace function public.hd_g_summon(p_tier int) returns bigint
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); G public.hd_guilds; dl int; used int; rid bigint; hp bigint; t int := least(greatest(coalesce(p_tier,1),1),10);
begin
  if not public.hd_g_can(m, 128) then raise exception 'Bạn không có quyền triệu hồi Boss'; end if;
  select * into G from public.hd_guilds where id = m.guild_id for update;
  if G.lv < 5 then raise exception 'Cần bang cấp 5'; end if;
  select lv into dl from public.hd_guild_buildings where guild_id = G.id and bk = 'dien';
  if coalesce(dl,0) < 1 then raise exception 'Bang chưa xây Điện triệu hồi'; end if;
  if t > dl then raise exception 'Điện triệu hồi cấp % chỉ gọi được Boss bậc %', dl, dl; end if;
  if exists (select 1 from public.hd_guild_raids where guild_id = G.id and state = 'live' and ends > now()) then raise exception 'Đang có Boss bang'; end if;
  select count(*) into used from public.hd_guild_raids where guild_id = G.id and started >= (public.hd_g_day()::timestamp at time zone 'Asia/Ho_Chi_Minh');
  if used >= dl then raise exception 'Hết lượt triệu hồi hôm nay'; end if;
  hp := 400000::bigint * t * t * greatest(4, public.hd_g_active(G.id));
  insert into public.hd_guild_raids (guild_id, tier, max_hp, hp, ends, by_name) values (G.id, t, hp, hp, now() + interval '30 minutes', m.name) returning id into rid;
  perform public.hd_g_log(G.id, m.name, 'boss', 'Triệu hồi Boss bang bậc ' || t);
  return rid;
end $$;

create or replace function public.hd_g_hit(p_rid bigint, p_dmg bigint) returns json
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); R public.hd_guild_raids; Pp public.hd_guild_raid_p; d bigint; won boolean := false;
begin
  select * into R from public.hd_guild_raids where id = p_rid and guild_id = m.guild_id for update;
  if not found then raise exception 'Không có trận này'; end if;
  if R.state <> 'live' then return json_build_object('state', R.state, 'hp', R.hp, 'max', R.max_hp); end if;
  if R.ends < now() then update public.hd_guild_raids set state = 'lose' where id = R.id; return json_build_object('state','lose','hp',R.hp,'max',R.max_hp); end if;
  insert into public.hd_guild_raid_p (raid_id, user_id, name, last_hit) values (R.id, m.user_id, m.name, now() - interval '10 seconds') on conflict do nothing;
  select * into Pp from public.hd_guild_raid_p where raid_id = R.id and user_id = m.user_id for update;
  -- giới hạn: mỗi giây báo về tối đa 0,6% máu tối đa của Boss
  d := least(greatest(coalesce(p_dmg,0),0), (R.max_hp * 0.006 * least(30, greatest(1, extract(epoch from now() - Pp.last_hit))))::bigint, R.hp);
  update public.hd_guild_raid_p set dmg = dmg + d, hits = hits + 1, last_hit = now() where raid_id = R.id and user_id = m.user_id;
  update public.hd_guild_raids set hp = hp - d where id = R.id returning * into R;
  if R.hp <= 0 then
    won := true;
    update public.hd_guild_raids set state = 'win' where id = R.id;
    update public.hd_guilds set boss_kills = boss_kills + 1 where id = R.guild_id;
    perform public.hd_g_exp(R.guild_id, 2000 * R.tier);
    perform public.hd_g_addcp(p.user_id, 40 + 10 * R.tier) from public.hd_guild_raid_p p where p.raid_id = R.id;
    perform public.hd_g_log(R.guild_id, m.name, 'boss', 'Hạ Boss bang bậc ' || R.tier || ' (đòn cuối)');
  end if;
  return json_build_object('state', case when won then 'win' else R.state end, 'hp', R.hp, 'max', R.max_hp, 'got', d);
end $$;

-- ===================== LỊCH BANG HỘI & ĐĂNG KÝ ĐỘI HÌNH =====================
create or replace function public.hd_g_event(p_at timestamptz, p_kind text, p_title text) returns bigint
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); v_id bigint;
begin
  if not public.hd_g_can(m, 512) then raise exception 'Bạn không có quyền xếp lịch'; end if;
  if p_at < now() or p_at > now() + interval '30 days' then raise exception 'Thời gian trong 30 ngày tới'; end if;
  delete from public.hd_guild_events where guild_id = m.guild_id and at < now() - interval '1 day';
  if (select count(*) from public.hd_guild_events where guild_id = m.guild_id) >= 20 then raise exception 'Tối đa 20 sự kiện'; end if;
  insert into public.hd_guild_events (guild_id, at, kind, title, by_name) values (m.guild_id, p_at, p_kind, public.hd_g_clean(p_title,40), m.name) returning hd_guild_events.id into v_id;
  perform public.hd_g_log(m.guild_id, m.name, 'cal', 'Xếp lịch: ' || public.hd_g_clean(p_title,40));
  return v_id;
end $$;

create or replace function public.hd_g_signup(p_eid bigint, p_team int, p_role text) returns void
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); n int;
begin
  if not exists (select 1 from public.hd_guild_events where id = p_eid and guild_id = m.guild_id) then raise exception 'Không có sự kiện này'; end if;
  if p_team is null or p_team = 0 then delete from public.hd_guild_signup where event_id = p_eid and user_id = m.user_id; return; end if;
  select count(*) into n from public.hd_guild_signup where event_id = p_eid and team = p_team and user_id <> m.user_id;
  if n >= 4 then raise exception 'Tổ % đã đủ 4 người', p_team; end if;
  insert into public.hd_guild_signup (event_id, user_id, name, team, role) values (p_eid, m.user_id, m.name, p_team, p_role)
    on conflict (event_id, user_id) do update set team = excluded.team, role = excluded.role, name = excluded.name;
end $$;

create or replace function public.hd_g_signups(p_eid bigint) returns setof public.hd_guild_signup
language sql stable security definer set search_path = public as $$
  select s.* from public.hd_guild_signup s join public.hd_guild_events e on e.id = s.event_id where s.event_id = p_eid and e.guild_id = public.hd_g_mine() order by s.team, s.role $$;

-- ===================== CHIẾN TRANH: CHIẾM CỨ ĐIỂM =====================
-- Mỗi vùng là một cứ điểm. Trong tuần, thành viên hạ trùm / tinh anh / quái ở vùng đó để ghi điểm cho bang (mỗi người tối đa 60 điểm/ngày).
-- Hết tuần, bang nhiều điểm nhất giữ cứ điểm suốt tuần sau. Một bang giữ tối đa 2 cứ điểm (các vùng còn lại về bang đứng sau).
create or replace function public.hd_g_wpts(p_region int, p_n int) returns int
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); G public.hd_guilds; used int; k int;
begin
  select * into G from public.hd_guilds where id = m.guild_id;
  if G.lv < 8 then return 0; end if;
  if p_region < 0 or p_region > 60 then raise exception 'Vùng không hợp lệ'; end if;
  insert into public.hd_guild_wpts (user_id, day, n) values (m.user_id, public.hd_g_day(), 0) on conflict do nothing;
  select n into used from public.hd_guild_wpts where user_id = m.user_id and day = public.hd_g_day() for update;
  k := least(greatest(p_n,0), 60 - used);
  if k <= 0 then return 0; end if;
  update public.hd_guild_wpts set n = n + k where user_id = m.user_id and day = public.hd_g_day();
  insert into public.hd_guild_outpost (week, region, guild_id, pts) values (public.hd_g_week(), p_region, G.id, k)
    on conflict (week, region, guild_id) do update set pts = public.hd_guild_outpost.pts + k;
  return k;
end $$;

-- chốt tuần trước (chạy lười: lần đầu có người xem bảng cứ điểm trong tuần mới)
create or replace function public.hd_g_settle() returns void
language plpgsql security definer set search_path = public as $$
declare wk text := to_char((now() at time zone 'Asia/Ho_Chi_Minh') - interval '7 days','IYYY"w"IW'); r record; held int;
begin
  if exists (select 1 from public.hd_guild_outpost_hold where week = wk) or not exists (select 1 from public.hd_guild_outpost where week = wk) then return; end if;
  for r in select region, guild_id, pts from public.hd_guild_outpost where week = wk order by pts desc, guild_id loop
    if exists (select 1 from public.hd_guild_outpost_hold where week = wk and region = r.region) then continue; end if;
    select count(*) into held from public.hd_guild_outpost_hold where week = wk and guild_id = r.guild_id;
    if held >= 2 then continue; end if;
    insert into public.hd_guild_outpost_hold (week, region, guild_id) values (wk, r.region, r.guild_id) on conflict do nothing;
    update public.hd_guilds set wars_won = wars_won + 1 where id = r.guild_id;
    perform public.hd_g_log(r.guild_id, '', 'war', 'Chiếm cứ điểm vùng ' || (r.region + 1));
  end loop;
end $$;

create or replace function public.hd_g_outposts() returns json
language plpgsql security definer set search_path = public as $$
declare wk text := to_char((now() at time zone 'Asia/Ho_Chi_Minh') - interval '7 days','IYYY"w"IW');
begin
  perform public.hd_g_settle();
  return json_build_object(
    'held', (select coalesce(json_agg(json_build_object('region', h.region, 'gid', h.guild_id, 'name', g.name, 'color', g.color) order by h.region), '[]'::json)
             from public.hd_guild_outpost_hold h join public.hd_guilds g on g.id = h.guild_id where h.week = wk),
    'now', (select coalesce(json_agg(json_build_object('region', x.region, 'gid', x.guild_id, 'name', x.name, 'pts', x.pts) order by x.region, x.pts desc), '[]'::json)
             from (select o.region, o.guild_id, g.name, o.pts, row_number() over (partition by o.region order by o.pts desc) rn
                   from public.hd_guild_outpost o join public.hd_guilds g on g.id = o.guild_id where o.week = public.hd_g_week()) x where x.rn <= 3));
end $$;

-- ===================== SHOP BANG (ĐỔI ĐIỂM CỐNG HIẾN) =====================
-- Máy chủ giữ bảng giá và giới hạn; trừ điểm xong mới trả "ok" để game phát vật phẩm. Không bán trang bị mạnh.
create or replace function public.hd_g_price(it text) returns int[] language sql immutable as $$
  -- {giá, giới hạn mỗi ngày, cấp bang cần}
  select case it when 'tele' then array[30,5,1] when 'stone' then array[40,5,1] when 'shard' then array[60,3,2] when 'hon' then array[50,3,3]
    when 'recipe' then array[200,1,6] when 'cape' then array[500,1,4] when 'mskin' then array[400,1,7] when 'aura' then array[800,1,9] else null end $$;

create or replace function public.hd_g_buy(p_item text) returns text
language plpgsql security definer set search_path = public as $$
declare m public.hd_guild_members := public.hd_g_me(); pr int[] := public.hd_g_price(p_item); used int; gl int;
begin
  if pr is null then raise exception 'Không có món này'; end if;
  select lv into gl from public.hd_guilds where id = m.guild_id;
  if gl < pr[3] then raise exception 'Cần bang cấp %', pr[3]; end if;
  if m.cp < pr[1] then raise exception 'Thiếu điểm cống hiến'; end if;
  insert into public.hd_guild_buys (user_id, day, item, n) values (m.user_id, public.hd_g_day(), p_item, 0) on conflict do nothing;
  select n into used from public.hd_guild_buys where user_id = m.user_id and day = public.hd_g_day() and item = p_item for update;
  if used >= pr[2] then raise exception 'Hết lượt đổi hôm nay'; end if;
  update public.hd_guild_buys set n = n + 1 where user_id = m.user_id and day = public.hd_g_day() and item = p_item;
  update public.hd_guild_members set cp = cp - pr[1] where user_id = m.user_id;
  return 'ok';
end $$;

-- ===================== TÌM BANG · ĐỌC TỔNG QUAN =====================
create or replace function public.hd_g_find(p_style text default null) returns table (id bigint, name text, emblem smallint, color text, lv int, members int, cap int, style text, hours text, recruit text, min_lv int, open boolean, active int)
language sql stable security definer set search_path = public as $$
  select g.id, g.name, g.emblem, g.color, g.lv, (select count(*)::int from public.hd_guild_members x where x.guild_id = g.id), public.hd_g_cap(g.lv),
         g.style, g.hours, g.recruit, g.min_lv, g.open, public.hd_g_active(g.id)
  from public.hd_guilds g where p_style is null or p_style = '' or g.style = p_style
  order by public.hd_g_active(g.id) desc, g.lv desc limit 40 $$;

-- toàn bộ dữ liệu cho Đại Sảnh trong một lần gọi
create or replace function public.hd_g_hall() returns json
language plpgsql security definer set search_path = public as $$
declare gid bigint := public.hd_g_mine(); me public.hd_guild_members;
begin
  if gid is null then
    return json_build_object('none', true, 'acclv', public.hd_g_acclv(),
      'reqs', (select coalesce(json_agg(json_build_object('gid', r.guild_id, 'name', g.name)), '[]'::json) from public.hd_guild_reqs r join public.hd_guilds g on g.id = r.guild_id where r.user_id = auth.uid()));
  end if;
  me := public.hd_g_me();
  return json_build_object(
    'g', (select row_to_json(g) from public.hd_guilds g where g.id = gid),
    'rank', (select count(*) + 1 from public.hd_guilds x, public.hd_guilds g where g.id = gid and (x.lv > g.lv or (x.lv = g.lv and x.exp > g.exp))),
    'need', public.hd_g_need((select lv from public.hd_guilds where id = gid) + 1),
    'cap', public.hd_g_cap((select lv from public.hd_guilds where id = gid)),
    'me', row_to_json(me),
    'perm', case when me.role = 0 then 2047 else coalesce((select perms from public.hd_guild_roles where guild_id = gid and role = me.role), public.hd_g_defperm(me.role)) end,
    'perms', (select json_agg(json_build_object('role', r, 'perms', coalesce((select perms from public.hd_guild_roles where guild_id = gid and role = r), public.hd_g_defperm(r)))) from generate_series(1,5) r),
    'members', (select json_agg(json_build_object('uid', user_id, 'name', name, 'cls', cls, 'lv', lv, 'role', role, 'contrib', contrib, 'seen', last_seen, 'status', status, 'mentor', mentor) order by role, contrib desc) from public.hd_guild_members where guild_id = gid),
    'reqs', (select coalesce(json_agg(json_build_object('uid', user_id, 'name', name, 'cls', cls, 'lv', lv, 'msg', msg)), '[]'::json) from public.hd_guild_reqs where guild_id = gid),
    'items', (select coalesce(json_object_agg(item, qty), '{}'::json) from public.hd_guild_items where guild_id = gid and qty > 0),
    'wreq', (select coalesce(json_agg(json_build_object('id', id, 'uid', user_id, 'name', name, 'item', item, 'qty', qty, 'state', state) order by id desc), '[]'::json) from public.hd_guild_wreq where guild_id = gid and state in ('wait','ok')),
    'blds', (select json_object_agg(bk, json_build_object('lv', lv, 'done', done_at)) from public.hd_guild_buildings where guild_id = gid),
    'quests', (select coalesce(json_agg(json_build_object('qk', qk, 'prog', prog, 'goal', goal, 'done', done)), '[]'::json) from public.hd_guild_quests where guild_id = gid and period in ('d' || public.hd_g_day()::text, 'w' || public.hd_g_week())),
    'active', public.hd_g_active(gid),
    'raid', (select row_to_json(r) from public.hd_guild_raids r where r.guild_id = gid order by id desc limit 1),
    'raidp', (select coalesce(json_agg(json_build_object('name', p.name, 'dmg', p.dmg) order by p.dmg desc), '[]'::json) from public.hd_guild_raid_p p where p.raid_id = (select id from public.hd_guild_raids where guild_id = gid order by id desc limit 1)),
    'raids_today', (select count(*) from public.hd_guild_raids where guild_id = gid and started >= (public.hd_g_day()::timestamp at time zone 'Asia/Ho_Chi_Minh')),
    'events', (select coalesce(json_agg(json_build_object('id', id, 'at', at, 'kind', kind, 'title', title, 'by', by_name, 'n', (select count(*) from public.hd_guild_signup s where s.event_id = e.id)) order by at), '[]'::json) from public.hd_guild_events e where guild_id = gid and at > now() - interval '2 hours'),
    'logs', (select coalesce(json_agg(json_build_object('at', at, 'actor', actor, 'kind', kind, 'msg', msg) order by id desc), '[]'::json) from (select * from public.hd_guild_logs where guild_id = gid order by id desc limit 40) l)
  );
end $$;

-- ===================== CẤP QUYỀN GỌI HÀM =====================
do $$ declare f text; begin
  foreach f in array array['hd_g_me()','hd_g_can(public.hd_guild_members,int)','hd_g_log(bigint,text,text,text)','hd_g_exp(bigint,bigint)','hd_g_addcp(uuid,int)',
    'hd_g_active(bigint)','hd_g_acclv()','hd_g_settle()'] loop
    execute 'revoke all on function public.' || f || ' from public, anon, authenticated';
  end loop;
  foreach f in array array['hd_g_create(text,int,text,text,text)','hd_g_apply(bigint,text,text,int,text)','hd_g_decide(uuid,boolean)','hd_g_leave()','hd_g_kick(uuid)',
    'hd_g_setrole(uuid,int)','hd_g_claim()','hd_g_notice(text)','hd_g_settings(text,int,text,text,text,text,int,boolean)','hd_g_perm(int,int)',
    'hd_g_sync(text,text,int,text)','hd_g_mentor(uuid)','hd_g_give_gold(bigint)','hd_g_take_gold(bigint)','hd_g_give_item(text,int)','hd_g_take_item(text,int)',
    'hd_g_wdecide(bigint,boolean)','hd_g_wtake(bigint)','hd_g_build(text)','hd_g_quest(text,int)','hd_g_summon(int)','hd_g_hit(bigint,bigint)',
    'hd_g_event(timestamptz,text,text)','hd_g_signup(bigint,int,text)','hd_g_signups(bigint)','hd_g_wpts(int,int)','hd_g_outposts()','hd_g_buy(text)',
    'hd_g_find(text)','hd_g_hall()'] loop
    execute 'revoke all on function public.' || f || ' from public, anon';
    execute 'grant execute on function public.' || f || ' to authenticated';
  end loop; end $$;
