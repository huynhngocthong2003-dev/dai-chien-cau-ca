'use strict';
// bộ nhớ an toàn: nếu trình duyệt chặn localStorage thì dùng bộ nhớ tạm
(function(){let ok=1;try{localStorage.setItem('_t','1');localStorage.removeItem('_t')}catch(e){ok=0}if(!ok){window.VQ_MEM=1;const M={};try{Object.defineProperty(window,'localStorage',{value:{getItem:k=>k in M?M[k]:null,setItem:(k,v)=>{M[k]=String(v)},removeItem:k=>{delete M[k]},clear:()=>{for(const k in M)delete M[k]}}})}catch(e){}}})();
// ================= DỮ LIỆU GAME: VƯỜN QUÊ =================
// Tách dữ liệu khỏi logic: thêm cây/cá/dân làng mới chỉ cần sửa file này.
const SEASONS=['Xuân','Hạ','Thu','Đông'];
const DAYS_PER_SEASON=28;
const TILE=16;

// ---- cây trồng: s = mùa trồng được, days = số ngày lớn, regrow = số ngày ra trái lại (0 = hái một lần)
const CROPS={
 hanhla:  {n:'Hành lá',   s:[0,2], days:3,  seed:10, price:26, fruit:'#7fd36a',shape:'leaf'},
 raumuong:{n:'Rau muống', s:[0],   days:4,  seed:15, price:38, fruit:'#56c25a',shape:'leaf'},
 caingot: {n:'Cải ngọt',  s:[0],   days:5,  seed:20, price:55, fruit:'#9be07a',shape:'leaf'},
 dauque:  {n:'Đậu que',   s:[0],   days:8,  regrow:3, seed:45, price:32, fruit:'#7ed957',shape:'long'},
 ot:      {n:'Ớt',        s:[1],   days:5,  regrow:3, seed:40, price:42, fruit:'#e3342f',shape:'long'},
 cachua:  {n:'Cà chua',   s:[1],   days:10, regrow:4, seed:50, price:62, fruit:'#e74c3c',shape:'round'},
 bap:     {n:'Bắp',       s:[1,2], days:12, regrow:4, seed:70, price:58, fruit:'#f2c94c',shape:'cob'},
 duahau:  {n:'Dưa hấu',   s:[1],   days:12, seed:80,  price:330,fruit:'#2f8f3a',shape:'big',c2:'#e84545'},
 khoailang:{n:'Khoai lang',s:[2],  days:6,  seed:30,  price:95, fruit:'#b5527a',shape:'root'},
 catim:   {n:'Cà tím',    s:[2],   days:5,  regrow:5, seed:25, price:62, fruit:'#7b3fa0',shape:'long'},
 luanep:  {n:'Lúa nếp',   s:[2],   days:8,  seed:40,  price:115,fruit:'#e6c35c',shape:'grain'},
 bido:    {n:'Bí đỏ',     s:[2],   days:13, seed:100, price:340,fruit:'#f08c2e',shape:'big'},
 suhao:   {n:'Su hào',    s:[3],   days:7,  seed:35,  price:120,fruit:'#a5d68a',shape:'round'}};

// ---- cá: s = mùa, h = khung giờ [từ, đến) (26 = 2 giờ sáng), w = nơi (ao/sông), d = độ khó 0..1
const FISH={
 cabong: {n:'Cá bống',  price:35, s:[0,1,2,3],h:[6,26], w:['song'],      d:.2, col:'#b59a6a'},
 caro:   {n:'Cá rô',    price:45, s:[0,1,2],  h:[6,26], w:['ao','song'], d:.25,col:'#7a8f4a'},
 cachep: {n:'Cá chép',  price:70, s:[0,2,3],  h:[6,26], w:['ao'],        d:.4, col:'#e0a03c'},
 caloc:  {n:'Cá lóc',   price:90, s:[0,1,2,3],h:[6,19], w:['song'],      d:.45,col:'#5a5f4a'},
 catre:  {n:'Cá trê',   price:80, s:[0,1,2,3],h:[18,26],w:['ao','song'], d:.5, col:'#4a4038'},
 tomcang:{n:'Tôm càng', price:110,s:[1,2],    h:[6,26], w:['song'],      d:.55,col:'#e07a5a'},
 luon:   {n:'Lươn',     price:130,s:[0,1,2,3],h:[6,26], w:['ao'],        d:.6, col:'#7a5a2a',rain:1},
 cavang: {n:'Cá Vàng Trăng',price:900,s:[2],  h:[20,26],w:['song'],      d:.85,col:'#ffd94a',rare:1}};

// ---- đồ hái lượm theo mùa
const FORAGE=[['mang','raudon'],['hoasen','ocbuou'],['nammoi','diendien'],['cumai','rauma']];

const ITEMS={
 cuoc:{n:'Cuốc',t:'tool'}, binh:{n:'Bình tưới',t:'tool'}, riu:{n:'Rìu',t:'tool'}, liem:{n:'Liềm',t:'tool'}, cau:{n:'Cần câu',t:'tool'},
 go:{n:'Gỗ',t:'res',price:2}, da:{n:'Đá',t:'res',price:2}, co:{n:'Cỏ khô',t:'res',price:1},
 mang:{n:'Măng',t:'forage',price:40,e:18}, raudon:{n:'Rau dớn',t:'forage',price:30,e:14},
 hoasen:{n:'Hoa sen',t:'forage',price:80,e:0}, ocbuou:{n:'Ốc bươu',t:'forage',price:45,e:20},
 nammoi:{n:'Nấm mối',t:'forage',price:90,e:30}, diendien:{n:'Bông điên điển',t:'forage',price:55,e:16},
 cumai:{n:'Củ mài',t:'forage',price:70,e:28}, rauma:{n:'Rau má',t:'forage',price:35,e:16},
 trung:{n:'Trứng gà',t:'animal',price:50,e:25}, trunglon:{n:'Trứng gà to',t:'animal',price:95,e:40},
 dep:{n:'Dép tổ ong cũ',t:'junk',price:1},
 voi:{n:'Vòi tưới',t:'place',price:60}, bunhin:{n:'Bù nhìn',t:'place',price:30}, phan:{n:'Phân bón',t:'use',price:5}, moi:{n:'Mồi câu',t:'bait',price:3},
 suong:{n:'Giọt Sương Trăng',t:'special',price:0},
 gacon:{n:'Gà con',t:'chick',price:0}};
for(const k in CROPS){const c=CROPS[k];ITEMS['h_'+k]={n:'Hạt '+c.n.toLowerCase(),t:'seed',crop:k,price:Math.round(c.seed/2)};ITEMS[k]={n:c.n,t:'crop',price:c.price,e:Math.min(60,Math.round(c.price*.3)+6)}}
for(const k in FISH)ITEMS[k]={n:FISH[k].n,t:'fish',price:FISH[k].price,e:Math.min(60,Math.round(FISH[k].price*.3))};

// ---- chế tạo (cần cấp kỹ năng)
const RECIPES=[
 {id:'phan',n:'Phân bón ×5',out:['phan',5],need:{co:10},lv:['farm',1],d:'Bón vào đất đã cuốc: cây lớn nhanh hơn.'},
 {id:'moi',n:'Mồi câu ×5',out:['moi',5],need:{co:5,ocbuou:1},lv:['fish',1],d:'Cá cắn câu nhanh gấp đôi.'},
 {id:'bunhin',n:'Bù nhìn',out:['bunhin',1],need:{go:20,co:15},lv:['farm',1],d:'Đuổi quạ trong 6 ô quanh nó.'},
 {id:'voi',n:'Vòi tưới',out:['voi',1],need:{da:15,go:10},lv:['farm',3],d:'Mỗi sáng tự tưới 4 ô kề bên.'}];

// ---- nâng cấp công cụ ở lò rèn
const UPG={
 binh:[{n:'Bình tưới đồng',cost:600,need:{da:25},d:'Chứa 40 nước, tưới 3 ô một lượt'},{n:'Bình tưới bạc',cost:2000,need:{da:50,go:20},d:'Chứa 70 nước, tưới 9 ô một lượt'}],
 cuoc:[{n:'Cuốc đồng',cost:500,need:{da:20},d:'Cuốc 3 ô một lượt'},{n:'Cuốc bạc',cost:1800,need:{da:45},d:'Cuốc 9 ô một lượt'}],
 riu:[{n:'Rìu đồng',cost:400,need:{go:30},d:'Gốc cây chỉ cần 2 nhát'},{n:'Rìu bạc',cost:1500,need:{go:60,da:20},d:'Gốc cây 1 nhát, tốn ít sức'}],
 cau:[{n:'Cần câu tre già',cost:700,need:{go:25},d:'Vùng bắt cá rộng hơn'},{n:'Cần câu sừng',cost:2200,need:{go:40,da:30},d:'Vùng bắt rộng hơn nữa, cá cắn nhanh'}]};
const WATER_CAP=[20,40,70];

// ---- kỹ năng
const SKILLS={farm:'Trồng trọt',fish:'Câu cá',forage:'Hái lượm'};
const SK_XP=[0,100,250,500,900,1500,2400,3600,5200,7200,10000];

// ---- Đình làng: 4 mâm lễ cần dâng, mỗi mâm có phần thưởng
const BUNDLES=[
 {k:'xuan',n:'Mâm Xuân',need:['raumuong','caingot','dauque','mang'],rew:['voi',5],rn:'5 Vòi tưới'},
 {k:'ha',n:'Mâm Hạ',need:['duahau','bap','cachua','hoasen'],rew:['gold',1500],rn:'1.500đ'},
 {k:'thu',n:'Mâm Thu',need:['bido','khoailang','luanep','nammoi'],rew:['suong',1],rn:'Giọt Sương Trăng'},
 {k:'song',n:'Mâm Sông',need:['caro','caloc','catre','tomcang'],rew:['rod',1],rn:'Cần câu sừng'}];

// ---- dân làng: lịch trình theo giờ (địa điểm đặt tên trong world.js), quà, lời thoại, sự kiện trái tim
const NPCS={
 batu:{n:'Bà Tư',role:'Chủ tạp hóa',look:{skin:'#e8b896',hair:'#d8d4cc',shirt:'#8e5aa8',pants:'#4a3b5c',bun:1},
  sched:[[6,'nhaBaTu'],[8,'quay'],[12,'quay'],[17,'nhaBaTu']],
  love:['cachua','hoasen','trunglon'],like:['raumuong','caingot','trung','nammoi','hanhla'],hate:['co','dep','da'],
  lines:['Hạt giống mùa nào thì gieo mùa đó con ơi, trái mùa là phí công.','Hồi bà ngoại con còn khỏe, ngày nào bả cũng ghé đây mua mắm.','Mưa thì khỏi tưới, nhưng nhớ coi chừng quạ nghe.','Con làm vườn mấy bữa mà da rám rồi kìa, giống bà con ghê.','Ai bán đồ ngon, bà mua đồ ngon. Chợ làng mình sống nhờ vậy.'],
  ev:{2:['Bà Tư lục trong quầy ra một cuốn sổ cũ.','"Sổ ghi nợ của bà ngoại con nè. Trang cuối bả ghi: Trả đủ. Gửi lời cảm ơn cả làng."','"Bả chưa bao giờ nợ ai cái gì. Con giống bả lắm."'],
   4:['"Bà dạy con cách ủ phân nè, phân tốt thì đất mới tốt."','(Mở công thức Phân bón, tặng 10 Phân bón)']},evr:{4:['phan',10]}},
 chuba:{n:'Chú Ba Rèn',role:'Thợ rèn',look:{skin:'#c98e62',hair:'#2a2420',shirt:'#5a6470',pants:'#3a3430',beard:1},
  sched:[[6,'nhaChuBa'],[9,'loRen'],[16,'quan'],[20,'nhaChuBa']],
  love:['bap','cumai','catre'],like:['da','go','caloc','khoailang'],hate:['hoasen','raudon'],
  lines:['Sắt tốt thì cuốc nhẹ tay. Mang đá tới chú rèn cho.','Lửa lò hôm nay đượm, rèn gì cũng ngọt.','Bình tưới lớn hơn thì đỡ chạy ra giếng, tin chú đi.','Hồi nhỏ chú hay trộm khoai bên vườn bà ngoại con. Bả biết mà không la.'],
  ev:{2:['Chú Ba gác búa, lau mồ hôi.','"Cái cuốc con đang xài là chú rèn cho bà ngoại con hai mươi năm trước."','"Vẫn còn bén. Đồ làm bằng tâm thì bền."'],
   4:['"Từ nay chú bớt cho con một phần mười tiền công. Đừng nói ai nghe."']}},
 utmay:{n:'Út Mây',role:'Cô thợ vẽ',look:{skin:'#f0c8a8',hair:'#3a2a3a',shirt:'#e8a0b0',pants:'#5a7a9a',long:1},
  sched:[[6,'nhaUtMay'],[9,'bauSong'],[13,'sanDinh'],[18,'bauSong'],[21,'nhaUtMay']],
  love:['hoasen','duahau','cavang'],like:['caingot','diendien','rauma','trung'],hate:['dep','co','catim'],
  lines:['Màu nước sông lúc sáu giờ sáng đẹp nhất, mà chẳng ai dậy kịp để thấy.','Tui đang vẽ cánh đồng nhà bạn đó. Có thêm vài luống xanh thì đẹp hơn nữa.','Bạn bỏ thành phố về đây, có tiếc không?','Đêm trăng tròn mùa thu, người ta nói có con cá vàng sáng như đèn dưới sông.'],
  ev:{2:['Út Mây đưa bạn xem bức tranh: khu vườn của bà ngoại, cỏ mọc cao tới gối.','"Tui vẽ hồi bạn chưa về. Giờ phải vẽ lại rồi, khác quá."'],
   4:['"Tui hay sợ người ta chê tranh tui quê. Rồi tui nghĩ: quê thì có gì xấu đâu."','"Cảm ơn bạn đã nghe tui nói nhảm."'],
   6:['Út Mây dúi vào tay bạn một giọt nước sáng long lanh trong vỏ ốc.','"Tui hứng được dưới trăng đêm rằm. Người ta nói uống vào thì sức khỏe dồi dào."','"Tui muốn bạn giữ nó."']},evr:{6:['suong',1]}},
 anhkhoa:{n:'Anh Khoa',role:'Ngư dân',look:{skin:'#b8845a',hair:'#1a1a1a',shirt:'#3a7a8a',pants:'#2a3a4a',hat:1},
  sched:[[5,'benSong'],[11,'quay'],[13,'nhaAnhKhoa'],[16,'benSong'],[20,'quan'],[23,'nhaAnhKhoa']],
  love:['caloc','tomcang','ot'],like:['caro','cabong','bap','moi'],hate:['hoasen','dep'],
  lines:['Cá lóc ăn mồi ban ngày, cá trê thì đợi trời tối.','Mưa xuống là lươn ra ao, nhớ đó.','Kéo cần đúng lúc là được, đừng nôn.','Sông này nuôi làng mình mấy đời rồi. Đừng xả rác xuống nghe.'],
  ev:{2:['"Lần đầu tui câu được cá lóc là nhờ ông ngoại bạn chỉ đó."','"Ổng nói: cá không cắn thì ngồi chơi, cá cắn thì đừng sợ."'],
   4:['Anh Khoa đưa bạn một túi mồi tự làm.','"Mồi gia truyền. Đừng hỏi làm bằng gì."']},evr:{4:['moi',20]}},
 cudo:{n:'Cụ Đồ Lành',role:'Người giữ Đình',look:{skin:'#e0b490',hair:'#f0f0ee',shirt:'#e8e0c8',pants:'#6a5a4a',beard:1,khan:1},
  sched:[[6,'sanDinh'],[11,'trongDinh'],[15,'sanDinh'],[19,'trongDinh']],
  love:['luanep','trunglon','nammoi'],like:['bido','khoailang','mang','rauma'],hate:['dep','ot'],
  lines:['Đình làng mình xây từ thời ông cố. Giờ mái dột, cột mọt cả rồi.','Bốn mâm lễ đủ đầy thì Đình lại sáng đèn. Cháu giúp lão được không?','Mỗi mùa một sản vật. Đất cho gì thì mình dâng nấy.','Người đi xa về, làng nhớ hết.'],
  ev:{2:['"Bà ngoại cháu là người cuối cùng dâng đủ Mâm Thu, năm lão còn trai trẻ."','"Từ đó tới nay, Đình chưa đủ lễ lần nào."'],
   4:['Cụ Đồ viết tặng bạn chữ "Nhẫn" trên giấy dó.','"Làm vườn cũng như sống: gieo hôm nay, gặt mai sau."']}}};

// ---- việc nên làm (Sổ tay): giúp người mới không bị ngợp, không bắt buộc
const GOALS=[
 {k:'till',n:'Cuốc 6 ô đất',t:s=>s.st.till>=6},
 {k:'plant',n:'Gieo 6 hạt giống',t:s=>s.st.plant>=6},
 {k:'water',n:'Tưới nước (giếng cạnh nhà)',t:s=>s.st.water>=6},
 {k:'sleep',n:'Đi ngủ để sang ngày mới',t:s=>s.day>1||s.season>0||s.year>1},
 {k:'harvest',n:'Thu hoạch 10 nông sản',t:s=>s.st.harvest>=10},
 {k:'ship',n:'Bán hàng qua thùng gỗ',t:s=>s.st.shipped>=1},
 {k:'meet',n:'Chào hết mọi người trong làng',t:s=>Object.keys(NPCS).every(k=>s.rel[k]&&s.rel[k].met)},
 {k:'fish',n:'Câu được con cá đầu tiên',t:s=>s.st.fish>=1},
 {k:'gold1',n:'Có 2.000đ',t:s=>s.gold>=2000},
 {k:'coop',n:'Sửa chuồng gà',t:s=>s.coop.ok},
 {k:'upg',n:'Nâng cấp một công cụ',t:s=>Object.values(s.tools).some(v=>v>0)},
 {k:'b1',n:'Dâng một mâm lễ ở Đình',t:s=>s.bund.done.length>=1},
 {k:'h4',n:'Thân 4 tim với một người',t:s=>Object.values(s.rel).some(r=>r.pts>=1000)},
 {k:'fish5',n:'Câu được 5 loài cá',t:s=>Object.keys(s.fishSeen).length>=5},
 {k:'gold2',n:'Có 20.000đ',t:s=>s.gold>=20000},
 {k:'ball',n:'Dâng đủ 4 mâm lễ',t:s=>s.bund.done.length>=4}];
