-- LÀNG BIỂN B1: món của Quán Hải Sản Làng gửi ra khơi được. Chạy SAU A2 và B0.
insert into public.lb_items(id,src,price) values
 ('vq:qh_canucnuong','vq',215), ('vq:qh_mucnuong','vq',423), ('vq:qh_ghehap','vq',254), ('vq:qh_canhchua','vq',359), ('vq:qh_tomtit','vq',286),
 ('vq:qh_laucamu','vq',852), ('vq:qh_baongu','vq',894), ('vq:qh_bachtuoc','vq',599), ('vq:qh_tomhum','vq',1340), ('vq:qh_chaonhim','vq',460)
on conflict (id) do update set src=excluded.src, price=excluded.price;

-- phiên bản 4 = có món quán
create or replace function public.lb_version() returns int
language plpgsql stable security definer set search_path = public as $$
begin
  if to_regprocedure('public.lb_profile_get()') is null then return 0; end if;
  if to_regprocedure('public.lb_bank_get(text)') is null then return 1; end if;
  if to_regprocedure('public.lb_stat_add(text,integer,integer,integer)') is null then return 2; end if;
  if not exists(select 1 from lb_items where id='vq:qh_chaonhim') then return 3; end if;
  if not exists(select 1 from lb_items where id='vq:ghe3') then return 4; end if;
  if to_regprocedure('public.lb_mk_buy(text,bigint,text)') is null then return 5; end if;
  if to_regprocedure('public.lb_vil_give(text,text,integer,integer)') is null then return 6; end if;
  if to_regprocedure('public.lb_vq_claim(text)') is null then return 7; end if;
  return 8;
end $$;
revoke all on function public.lb_version() from public;
grant execute on function public.lb_version() to anon, authenticated;

notify pgrst, 'reload schema';
select case when not exists(select 1 from pg_stat_user_tables where schemaname='public' and relname='dd_save' and n_live_tup>0)
  then 'SAI CO SO DU LIEU: chuyen sang du an cua game'
  else 'B1 OK' end as ket_qua, public.lb_version() as phien_ban_may_chu;
