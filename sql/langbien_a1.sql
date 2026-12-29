-- =====================================================================
-- LÀNG BIỂN · A1: HỒ SƠ CHUNG CHO VƯỜN QUÊ VÀ DEEP DIVER
-- Chạy MỘT LẦN trong Supabase (dự án iqkooicoswwxcdooxzty): SQL Editor → New query → dán → Run.
-- Chỉ TẠO MỚI 1 bảng lb_profile và 2 hàm lb_profile_get, lb_profile_set. Không sửa bảng vq_/dd_ nào. Chạy lại không sao.
-- Mỗi người chỉ đọc/ghi hồ sơ của chính mình. Mỗi game ghi nghề của game đó; máy chủ gộp, không xóa nghề của game kia.
-- =====================================================================
create table if not exists public.lb_profile (
  uid        uuid primary key default auth.uid(),
  name       text  not null default '' check (char_length(name) <= 24),
  look       int   not null default 0 check (look between 0 and 3),
  jobs       jsonb not null default '{}'::jsonb check (jsonb_typeof(jobs) = 'object' and pg_column_size(jobs) <= 4000),
  look_from  text  not null default '' check (look_from in ('', 'vq', 'dd')),
  updated_at timestamptz not null default now()
);
alter table public.lb_profile enable row level security;
revoke all on public.lb_profile from anon, authenticated;   -- chỉ đi qua 2 hàm dưới

create or replace function public.lb_profile_get()
returns table(name text, look int, jobs jsonb, look_from text, updated_at timestamptz)
language sql stable security definer set search_path = public as $$
  select p.name, p.look, p.jobs, p.look_from, p.updated_at from public.lb_profile p where p.uid = auth.uid() $$;

-- p_jobs: {"farm":{"lv":3,"xp":120}, ...}; mỗi game chỉ ghi nghề của mình (vq: vườn, câu, hái, mỏ, bếp, chế tạo, kim hoàn; dd: lặn, đóng thuyền), cấp 0..200
create or replace function public.lb_profile_set(p_game text, p_name text, p_look int, p_jobs jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); k text; v jsonb; clean jsonb := '{}'::jsonb;
begin
  if me is null then raise exception 'cần đăng nhập'; end if;
  if p_game not in ('vq','dd') then raise exception 'game không hợp lệ'; end if;
  if p_jobs is not null and jsonb_typeof(p_jobs) = 'object' then
    for k, v in select * from jsonb_each(p_jobs) loop
      if k = any(case p_game when 'vq' then array['farm','fish','forage','mine','cook','craft','jewel'] else array['dive','boat'] end) and jsonb_typeof(v) = 'object' then
        clean := clean || jsonb_build_object(k, jsonb_build_object(
          'lv', least(greatest(coalesce((v->>'lv')::int,0),0),200),
          'xp', least(greatest(coalesce((v->>'xp')::bigint,0),0),100000000),
          'g',  p_game));
      end if;
    end loop;
  end if;
  insert into public.lb_profile(uid, name, look, jobs, look_from)
  values (me, left(coalesce(p_name,''),24), least(greatest(coalesce(p_look,0),0),3), clean, case when p_look is null then '' else p_game end)
  on conflict (uid) do update set
    name = case when excluded.name <> '' then excluded.name else lb_profile.name end,
    look = case when p_look is null then lb_profile.look else excluded.look end,
    look_from = case when p_look is null then lb_profile.look_from else p_game end,
    jobs = lb_profile.jobs || clean,
    updated_at = now();
end $$;

revoke all on function public.lb_profile_get() from public, anon;
revoke all on function public.lb_profile_set(text,text,int,jsonb) from public, anon;
grant execute on function public.lb_profile_get() to authenticated;
grant execute on function public.lb_profile_set(text,text,int,jsonb) to authenticated;
