-- LÀNG BIỂN A2: Ví chung (Xu Làng) và kho chung giữa Vườn Quê và Deep Diver.
-- Chạy SAU sql/langbien_a1.sql. Chỉ tạo bảng mới (lb_items, lb_wallet, lb_chest) và hàm; không sửa bảng cũ.
-- Mọi thay đổi đi qua hàm security definer; người chơi không đọc/ghi thẳng bảng.
-- Tỉ giá: gửi 100 tiền game = 1 Xu; rút 1 Xu = 90 tiền game. Trần mỗi ngày (giờ VN): gửi 200 Xu, rút 200 Xu, gửi đồ 20.000 giá trị, mỗi game.

create table if not exists public.lb_items(
  id text primary key,            -- 'dd:<mã>' đồ Deep Diver, 'vq:<mã>' món ăn Vườn Quê
  src text not null check (src in ('dd','vq')),
  price int not null check (price between 1 and 100000));
alter table public.lb_items enable row level security;
revoke all on public.lb_items from anon, authenticated;

insert into public.lb_items(id,src,price) values
 ('dd:cahe','dd',40),
 ('dd:cabuom','dd',55),
 ('dd:cathia','dd',30),
 ('dd:cadUoi','dd',180),
 ('dd:cuada','dd',70),
 ('dd:tomtit','dd',140),
 ('dd:mucong','dd',210),
 ('dd:bachtuoc','dd',320),
 ('dd:ruabien','dd',900),
 ('dd:canoc','dd',160),
 ('dd:luonvan','dd',280),
 ('dd:camu','dd',260),
 ('dd:suatrang','dd',90),
 ('dd:canhong','dd',380),
 ('dd:camap','dd',2200),
 ('dd:cadia','dd',35),
 ('dd:cangua','dd',260),
 ('dd:mucnang','dd',240),
 ('dd:cachivoi','dd',150),
 ('dd:nhimbien','dd',80),
 ('dd:camaotien','dd',300),
 ('dd:caduoidien','dd',420),
 ('dd:baongu','dd',520),
 ('dd:camukl','dd',3200),
 ('dd:camuhang','dd',90),
 ('dd:tomhum','dd',700),
 ('dd:cuanhen','dd',490),
 ('dd:giunlua','dd',160),
 ('dd:mucdom','dd',220),
 ('dd:cacoc','dd',590),
 ('dd:bachtuockl','dd',4590),
 ('dd:casonda','dd',90),
 ('dd:cachimden','dd',140),
 ('dd:cabop','dd',420),
 ('dd:cabohom','dd',300),
 ('dd:camatquy','dd',520),
 ('dd:saobien','dd',110),
 ('dd:cuaanso','dd',150),
 ('dd:nhamvoi','dd',3800),
 ('dd:sualua','dd',160),
 ('dd:suahop','dd',480),
 ('dd:suadia','dd',120),
 ('dd:sualuoc','dd',220),
 ('dd:caden','dd',90),
 ('dd:camattrang','dd',1100),
 ('dd:carangnanh','dd',460),
 ('dd:suabom','dd',4200),
 ('dd:carIU','dd',120),
 ('dd:carongden','dd',540),
 ('dd:caanko','dd',640),
 ('dd:chinhnuot','dd',580),
 ('dd:bachtuoctai','dd',720),
 ('dd:giunong','dd',340),
 ('dd:cuayeti','dd',680),
 ('dd:mucthan','dd',5200),
 ('dd:chinhhang','dd',650),
 ('dd:cahekim','dd',900),
 ('dd:canguangoc','dd',2600),
 ('dd:caboploa','dd',3400),
 ('dd:mucdomtim','dd',2200),
 ('dd:ngoctrai','dd',120),
 ('dd:ngocden','dd',480),
 ('dd:xuvang','dd',90),
 ('dd:nhanbac','dd',260),
 ('dd:labandong','dd',420),
 ('dd:binhgom','dd',520),
 ('dd:hopnhac','dd',520),
 ('dd:mienbando','dd',750),
 ('dd:tuongrua','dd',1200),
 ('dd:vuongmien','dd',2400),
 ('dd:xautien','dd',140),
 ('dd:chuongdong','dd',360),
 ('dd:denbao','dd',520),
 ('dd:hophophach','dd',1400),
 ('dd:tuongcamu','dd',2600),
 ('dd:manhgom','dd',220),
 ('dd:amdong','dd',570),
 ('dd:kiemgi','dd',1050),
 ('dd:chuoiluuly','dd',2160),
 ('dd:tuongbt','dd',4050),
 ('dd:xubac','dd',180),
 ('dd:ongnhom','dd',480),
 ('dd:kinhlucphan','dd',900),
 ('dd:antrien','dd',1700),
 ('dd:hopchau','dd',3200),
 ('dd:ngocsang','dd',200),
 ('dd:labanbac','dd',950),
 ('dd:vongngoc','dd',1800),
 ('dd:tuongsua','dd',3300),
 ('dd:thienthach','dd',260),
 ('dd:dongho','dd',650),
 ('dd:matna','dd',1200),
 ('dd:ngoclam','dd',2400),
 ('dd:vuongmien2','dd',5000),
 ('vq:xoi','vq',30),
 ('vq:che','vq',25),
 ('vq:banhtrung','vq',40),
 ('vq:banhchung','vq',50),
 ('vq:rauxao','vq',81),
 ('vq:khoainuong','vq',175),
 ('vq:trungchien','vq',142),
 ('vq:canhchua','vq',175),
 ('vq:cakho','vq',231),
 ('vq:chebap','vq',406),
 ('vq:goicuon','vq',332),
 ('vq:xoinep','vq',388),
 ('vq:canhbi','vq',740),
 ('vq:lauca','vq',396),
 ('vq:suhaoxao','vq',292),
 ('vq:namkho','vq',308),
 ('vq:mattong','vq',140),
 ('vq:thonuong','vq',101),
 ('vq:ganuong','vq',152),
 ('vq:vitmang','vq',180),
 ('vq:nainuong','vq',258),
 ('vq:heoxao','vq',327),
 ('vq:lauthu','vq',582),
 ('vq:banhday','vq',260),
 ('vq:namrom','vq',42),
 ('vq:matong','vq',120),
 ('vq:mucnuong','vq',231),
 ('vq:ghehap','vq',404),
 ('vq:chaca','vq',302),
 ('vq:catrakho','vq',311),
 ('vq:lauhaisan','vq',481),
 ('vq:tomhumnuong','vq',1340),
 ('vq:mangxao','vq',84),
 ('vq:canhmang','vq',183),
 ('vq:gamang','vq',172),
 ('vq:laumang','vq',273),
 ('vq:raudonxao','vq',68),
 ('vq:goiraudon','vq',100),
 ('vq:ocluoc','vq',164),
 ('vq:ocnhoi','vq',372),
 ('vq:canhdien','vq',351),
 ('vq:diendienxao','vq',188),
 ('vq:cumaihap','vq',324),
 ('vq:canhrauma','vq',252),
 ('vq:trasen','vq',148),
 ('vq:xoibap','vq',297),
 ('vq:chekhoai','vq',356),
 ('vq:canhcai','vq',284),
 ('vq:dauquexao','vq',151),
 ('vq:catimnuong','vq',161),
 ('vq:trungcachua','vq',199),
 ('vq:banhflan','vq',380),
 ('vq:trungvitchien','vq',214),
 ('vq:cachepom','vq',348),
 ('vq:luonxao','vq',295),
 ('vq:canhcua','vq',201),
 ('vq:cakeonuong','vq',196),
 ('vq:suachuaxoi','vq',332),
 ('vq:chalalot','vq',276),
 ('vq:oclalot','vq',212),
 ('vq:trunglalot','vq',148),
 ('vq:nuocsim','vq',164),
 ('vq:mutsim','vq',236),
 ('vq:tragung','vq',116),
 ('vq:gahapgung','vq',204),
 ('vq:rausangxao','vq',156),
 ('vq:canhsang','vq',364),
 ('vq:namhuongxao','vq',300),
 ('vq:gahamnam','vq',300),
 ('vq:trahoamua','vq',148),
 ('vq:tralinhchi','vq',1060),
 ('vq:gahamlc','vq',1244),
 ('vq:gahamsam','vq',4108),
 ('vq:trasam','vq',4212),
 ('vq:n_thitho','vq',72),
 ('vq:n_thitga','vq',88),
 ('vq:n_thitvit','vq',96),
 ('vq:n_thitnai','vq',176),
 ('vq:n_thitheo','vq',208),
 ('vq:n_thitde','vq',160),
 ('vq:vecafe','vq',20),
 ('vq:nc_ocbuou','vq',64),
 ('vq:nc_cabong','vq',51),
 ('vq:nc_caro','vq',64),
 ('vq:nc_cachep','vq',96),
 ('vq:nc_caloc','vq',122),
 ('vq:nc_catre','vq',109),
 ('vq:nc_tomcang','vq',148),
 ('vq:nc_luon','vq',174),
 ('vq:nc_cavang','vq',1175),
 ('vq:nc_ghe','vq',161),
 ('vq:nc_tep','vq',31),
 ('vq:nc_cachach','vq',70),
 ('vq:nc_cakeo','vq',77),
 ('vq:nc_carophi','vq',83),
 ('vq:nc_cuadong','vq',103),
 ('vq:nc_catra','vq',187),
 ('vq:nc_cataituong','vq',213),
 ('vq:nc_calang','vq',265),
 ('vq:nc_caho','vq',2085),
 ('vq:nc_caho2','vq',116),
 ('vq:nc_casac','vq',70),
 ('vq:nc_calia','vq',96),
 ('vq:nc_cadieuhong','vq',129),
 ('vq:nc_cathatlat','vq',148),
 ('vq:nc_cachimtrang','vq',174),
 ('vq:nc_catram','vq',200),
 ('vq:nc_cakoi1','vq',343),
 ('vq:nc_cakoi2','vq',499),
 ('vq:nc_cakoi3','vq',681),
 ('vq:nc_carong','vq',1825),
 ('vq:nc_baba','vq',239),
 ('vq:nc_caduoisong','vq',395),
 ('vq:nc_canuc','vq',57),
 ('vq:nc_muc','vq',122),
 ('vq:nc_cathu','vq',200),
 ('vq:nc_caduoibien','vq',343),
 ('vq:nc_cangu','vq',551),
 ('vq:nc_tomhum','vq',915),
 ('vq:nc_camap','vq',1435),
 ('vq:nuocmia','vq',95),
 ('vq:dprang','vq',65),
 ('vq:banhbo','vq',160),
 ('vq:keolac','vq',90),
 ('vq:bonglan','vq',280),
 ('vq:caphesua','vq',460),
 ('vq:caphetrung','vq',484),
 ('vq:trada','vq',196),
 ('vq:trasua','vq',540),
 ('vq:suadauphong','vq',330),
 ('vq:xoilac','vq',287),
 ('vq:trungcutluoc','vq',212),
 ('vq:banhtrangtrung','vq',158),
 ('vq:trungngongluoc','vq',276),
 ('vq:trungngongchien','vq',318),
 ('vq:carochien','vq',508),
 ('vq:raumuongxao','vq',497),
 ('vq:chemia','vq',292)
on conflict (id) do update set src=excluded.src, price=excluded.price;

create table if not exists public.lb_wallet(
  uid uuid primary key references auth.users(id) on delete cascade,
  xu bigint not null default 0 check (xu >= 0),
  day date not null default ((now() at time zone 'Asia/Ho_Chi_Minh')::date),
  dep_vq int not null default 0, dep_dd int not null default 0,
  wd_vq int not null default 0,  wd_dd int not null default 0,
  put_vq int not null default 0, put_dd int not null default 0,
  updated_at timestamptz not null default now());
alter table public.lb_wallet enable row level security;
revoke all on public.lb_wallet from anon, authenticated;

create table if not exists public.lb_chest(
  uid uuid not null references auth.users(id) on delete cascade,
  item text not null references public.lb_items(id),
  qty int not null check (qty > 0 and qty <= 999),
  primary key (uid, item));
alter table public.lb_chest enable row level security;
revoke all on public.lb_chest from anon, authenticated;

-- lấy (tạo nếu chưa có) ví của mình, sang ngày mới thì đặt lại hạn mức
create or replace function public.lb__wallet(p_uid uuid) returns public.lb_wallet
language plpgsql security definer set search_path = public as $$
declare w public.lb_wallet; td date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
begin
  insert into lb_wallet(uid) values (p_uid) on conflict (uid) do nothing;
  select * into w from lb_wallet where uid = p_uid for update;
  if w.day <> td then
    update lb_wallet set day=td, dep_vq=0, dep_dd=0, wd_vq=0, wd_dd=0, put_vq=0, put_dd=0 where uid=p_uid returning * into w;
  end if;
  return w;
end $$;
revoke all on function public.lb__wallet(uuid) from public, anon, authenticated;

create or replace function public.lb__state(p_uid uuid, p_game text) returns jsonb
language sql security definer set search_path = public as $$
  select jsonb_build_object(
    'xu', w.xu,
    'dep_left', 200 - case when p_game='vq' then w.dep_vq else w.dep_dd end,
    'wd_left',  200 - case when p_game='vq' then w.wd_vq  else w.wd_dd  end,
    'put_left', 20000 - case when p_game='vq' then w.put_vq else w.put_dd end,
    'chest', coalesce((select jsonb_object_agg(c.item, c.qty) from lb_chest c where c.uid = p_uid), '{}'::jsonb))
  from lb_wallet w where w.uid = p_uid $$;
revoke all on function public.lb__state(uuid, text) from public, anon, authenticated;

create or replace function public.lb_bank_get(p_game text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'chưa đăng nhập'; end if;
  if p_game not in ('vq','dd') then raise exception 'game sai'; end if;
  perform lb__wallet(u);
  return lb__state(u, p_game);
end $$;

-- gửi tiền game vào ví: p_xu Xu (người chơi trả p_xu*100 tiền game ở máy mình)
create or replace function public.lb_deposit(p_game text, p_xu int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); w public.lb_wallet; used int;
begin
  if u is null then raise exception 'chưa đăng nhập'; end if;
  if p_game not in ('vq','dd') then raise exception 'game sai'; end if;
  if p_xu is null or p_xu < 1 or p_xu > 200 then raise exception 'số Xu không hợp lệ'; end if;
  w := lb__wallet(u);
  used := case when p_game='vq' then w.dep_vq else w.dep_dd end;
  if used + p_xu > 200 then raise exception 'hết hạn mức gửi hôm nay'; end if;
  update lb_wallet set xu = xu + p_xu, updated_at = now(),
    dep_vq = dep_vq + case when p_game='vq' then p_xu else 0 end,
    dep_dd = dep_dd + case when p_game='dd' then p_xu else 0 end
  where uid = u;
  return lb__state(u, p_game);
end $$;

-- rút Xu ra tiền game: máy người chơi cộng p_xu*90 sau khi hàm trả về
create or replace function public.lb_withdraw(p_game text, p_xu int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); w public.lb_wallet; used int;
begin
  if u is null then raise exception 'chưa đăng nhập'; end if;
  if p_game not in ('vq','dd') then raise exception 'game sai'; end if;
  if p_xu is null or p_xu < 1 or p_xu > 200 then raise exception 'số Xu không hợp lệ'; end if;
  w := lb__wallet(u);
  used := case when p_game='vq' then w.wd_vq else w.wd_dd end;
  if used + p_xu > 200 then raise exception 'hết hạn mức rút hôm nay'; end if;
  if w.xu < p_xu then raise exception 'không đủ Xu'; end if;
  update lb_wallet set xu = xu - p_xu, updated_at = now(),
    wd_vq = wd_vq + case when p_game='vq' then p_xu else 0 end,
    wd_dd = wd_dd + case when p_game='dd' then p_xu else 0 end
  where uid = u;
  return lb__state(u, p_game);
end $$;

-- gửi đồ của game mình vào kho chung
create or replace function public.lb_put(p_game text, p_item text, p_qty int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); w public.lb_wallet; it public.lb_items; val int; used int; have int;
begin
  if u is null then raise exception 'chưa đăng nhập'; end if;
  if p_game not in ('vq','dd') then raise exception 'game sai'; end if;
  if p_qty is null or p_qty < 1 or p_qty > 20 then raise exception 'số lượng không hợp lệ'; end if;
  select * into it from lb_items where id = p_item;
  if not found or it.src <> p_game then raise exception 'món này không gửi được'; end if;
  w := lb__wallet(u);
  val := it.price * p_qty;
  used := case when p_game='vq' then w.put_vq else w.put_dd end;
  if used + val > 20000 then raise exception 'hết hạn mức gửi đồ hôm nay'; end if;
  select coalesce(sum(qty),0) into have from lb_chest where uid = u;
  if have + p_qty > 200 then raise exception 'kho chung đầy'; end if;
  insert into lb_chest(uid,item,qty) values (u,p_item,p_qty)
    on conflict (uid,item) do update set qty = lb_chest.qty + excluded.qty;
  update lb_wallet set updated_at = now(),
    put_vq = put_vq + case when p_game='vq' then val else 0 end,
    put_dd = put_dd + case when p_game='dd' then val else 0 end
  where uid = u;
  return lb__state(u, p_game);
end $$;

-- nhận đồ của game kia từ kho chung
create or replace function public.lb_take(p_game text, p_item text, p_qty int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); it public.lb_items; q int;
begin
  if u is null then raise exception 'chưa đăng nhập'; end if;
  if p_game not in ('vq','dd') then raise exception 'game sai'; end if;
  if p_qty is null or p_qty < 1 or p_qty > 99 then raise exception 'số lượng không hợp lệ'; end if;
  select * into it from lb_items where id = p_item;
  if not found or it.src = p_game then raise exception 'món này không nhận ở đây được'; end if;
  perform lb__wallet(u);
  select qty into q from lb_chest where uid = u and item = p_item for update;
  if q is null or q < p_qty then raise exception 'kho không đủ món này'; end if;
  if q = p_qty then delete from lb_chest where uid = u and item = p_item;
  else update lb_chest set qty = qty - p_qty where uid = u and item = p_item; end if;
  return lb__state(u, p_game);
end $$;

revoke all on function public.lb_bank_get(text), public.lb_deposit(text,int), public.lb_withdraw(text,int),
  public.lb_put(text,text,int), public.lb_take(text,text,int) from public, anon;
grant execute on function public.lb_bank_get(text), public.lb_deposit(text,int), public.lb_withdraw(text,int),
  public.lb_put(text,text,int), public.lb_take(text,text,int) to authenticated;

-- máy chủ nạp lại danh sách hàm ngay, rồi in kết quả để biết đã chạy xong
notify pgrst, 'reload schema';
select 'A2 OK' as ket_qua, (select count(*) from public.lb_items) as so_mon,
  (select count(*) from pg_proc where proname in ('lb_bank_get','lb_deposit','lb_withdraw','lb_put','lb_take')) as so_ham;
