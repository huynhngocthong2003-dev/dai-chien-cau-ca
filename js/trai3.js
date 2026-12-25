'use strict';
// ================= TRANG TRẠI MỚI: cây, vật nuôi, xưởng, món ăn, thức uống =================
// Cây mới: Mía, Cà phê, Đậu phộng, Chè (trồng được mùa đông).
// Vật nuôi mới (Bảng thiết kế > Trang trại): Chuồng ngỗng, Chuồng cừu, Lồng chim cút. Con giống mua ở tạp hóa Bà Tư.
// Xưởng mới (Bảng thiết kế > Xưởng): Xưởng ép, Lò rang, Nhà dệt, Lò bánh.
// Món mới nấu ở bếp củi: có nguyên liệu chính trong túi là Bà Tư chỉ cách nấu. Thức uống đỡ khát.

// ---------- cây trồng ----------
const T3C={
 mia:     {n:'Mía',      s:[1,2], days:11, seed:60,  price:78, fruit:'#7a3a7a',shape:'grain'},
 cafe:    {n:'Cà phê',   s:[2],   days:12, regrow:4, seed:100, price:88, fruit:'#c8302a',shape:'round'},
 dauphong:{n:'Đậu phộng',s:[0,1], days:7,  seed:36,  price:52, fruit:'#d8b070',shape:'root'},
 lache:   {n:'Chè',      s:[0,3], days:6,  regrow:3, seed:50,  price:40, fruit:'#3f8a3a',shape:'leaf'}};
for(const k in T3C){const c=T3C[k];CROPS[k]=c;ITEMS['h_'+k]={n:'Hạt '+c.n.toLowerCase(),t:'seed',crop:k,price:Math.round(c.seed/2)};
 ITEMS[k]={n:c.n,t:'crop',price:c.price,e:Math.min(60,Math.round(c.price*.3)+6)};
 ITEMS['say_'+k]={n:c.n+' sấy',t:'artisan',price:Math.round(c.price*2.2+15),e:18,src:k}}
ITEMS.h_lache.n='Hạt chè';ITEMS.h_cafe.n='Hạt cà phê giống';

// ---------- sản phẩm ----------
const T3D=(n,d,o)=>Object.assign({n,d},o);
Object.assign(ITEMS,{
 trungngong:T3D('Trứng ngỗng','Trứng to, béo.',{t:'animal',price:160,e:45}),
 lencuu:T3D('Lông cừu','Đem dệt ra vải len.',{t:'animal',price:340}),
 trungcut:T3D('Trứng cút','Nhỏ mà bổ.',{t:'animal',price:30,e:10}),
 ngongcon:{n:'Ngỗng con',t:'chick',price:0},cuucon:{n:'Cừu con',t:'chick',price:0},cutcon:{n:'Chim cút con',t:'chick',price:0},
 nuocmia:T3D('Nước mía','Đỡ khát 80, thêm 30 sức.',{t:'food',price:95,e:30,kh:80}),
 duong:T3D('Đường mía','Dùng làm bánh, pha nước.',{t:'res',price:90}),
 daulac:T3D('Dầu đậu phộng','Dầu thơm để chiên xào.',{t:'res',price:260}),
 cafebot:T3D('Cà phê bột','Pha cà phê ở bếp củi.',{t:'res',price:150}),
 dprang:T3D('Đậu phộng rang','Bùi, giòn.',{t:'food',price:65,e:25}),
 trakho:T3D('Trà khô','Pha trà ở bếp củi.',{t:'res',price:110}),
 vailen:T3D('Vải len','Hàng dệt, bán được giá.',{t:'artisan',price:900}),
 chanlong:T3D('Chăn lông thỏ','Ấm và mềm, bán rất được giá.',{t:'artisan',price:1100}),
 khanlong:T3D('Khăn lông công','Khăn choàng quý.',{t:'artisan',price:1500}),
 banhbo:T3D('Bánh bò','Bánh xốp, ngọt dịu.',{t:'food',price:160,e:60}),
 keolac:T3D('Kẹo đậu phộng','Giòn tan.',{t:'food',price:90,e:30}),
 bonglan:T3D('Bánh bông lan','Bánh mềm từ trứng ngỗng.',{t:'food',price:280,e:90})});

// ---------- vật nuôi ----------
Object.assign(K2,{
 ngong:{n:'Ngỗng',bk:'chuongngong',adult:4,every:2,p:'trungngong',buy:700,cap:6,baby:'ngongcon',spr:'ngong',names:['Cổ','Trắng','Kiêu','Bạch','Mỏ','Lúa','Ngần','Tuyết'],
  pd:'Đẻ trứng ngỗng 2 ngày một lần',how:'Chưa có con nào. Mua ngỗng con ở tạp hóa Bà Tư.',note:n=>'Ngỗng đẻ '+n+' trứng.'},
 cuu:{n:'Cừu',bk:'chuongcuu',adult:5,every:3,p:'lencuu',buy:1800,cap:4,baby:'cuucon',spr:'cuu',names:['Bông','Mây','Gòn','Xù','Kem','Sữa','Bơ','Len'],
  pd:'Cho lông cừu 3 ngày một lần',how:'Chưa có con nào. Mua cừu con ở tạp hóa Bà Tư.',note:n=>'Cừu cho '+n+' túm lông.'},
 cut:{n:'Chim cút',bk:'chuongcut',adult:2,every:1,p:'trungcut',buy:180,cap:10,baby:'cutcon',spr:'cut',names:['Hạt','Tiêu','Mè','Đốm','Bi','Nút','Chấm','Lém','Sóc','Tròn'],
  pd:'Đẻ trứng cút mỗi sáng',how:'Chưa có con nào. Mua chim cút con ở tạp hóa Bà Tư.',note:n=>'Chim cút đẻ '+n+' trứng.'}});
for(const k of['ngong','cuu','cut'])P2[k]={out:[],in:[]};
Object.assign(BP,{
 chuongngong:{cat:1,n:'Chuồng ngỗng',d:'Nuôi ngỗng: trứng ngỗng 2 ngày một lần (6 con)',w:3,h:2,need:{go:50,da:20},gold:1000,days:2,spot:'ngong',max:1},
 chuongcuu:{cat:1,n:'Chuồng cừu',d:'Nuôi cừu: lông cừu 3 ngày một lần (4 con)',w:4,h:2,need:{go:80,co:30},gold:2000,days:2,spot:'cuu',max:1},
 chuongcut:{cat:1,n:'Lồng chim cút',d:'Nuôi chim cút: trứng cút mỗi sáng (10 con)',w:2,h:2,need:{go:30,co:10},gold:500,days:1,spot:'cut',max:1}});
Object.assign(BLDDEF,{
 chuongngong:{w:3,h:2,roof:2,wall:'#e8e0c8',wt:'plank',roofc:'#5a8a9a',door:1,win:[2],doorc:'#7a5030'},
 chuongcuu:{w:4,h:2,roof:2,wall:'#d8c8a8',wt:'log',roofc:'#9a4a3a',thatch:1,door:1,win:[3],doorc:'#6e4628'},
 chuongcut:{w:2,h:2,roof:1,wall:'#c8a070',wt:'plank',roofc:'#c8a048',thatch:1,door:1,win:[],doorc:'#6e4628'}});
Object.assign(FROOM,{
 ngong:{w:8,h:6,door:3,win:[5],fl:'h5',o:[['oga',1,2],['oga',2,2],['mangco',5,2],['chumnuoc',6,2],['rom',1,4]]},
 cuu:{w:9,h:6,door:3,win:[6],fl:'h5',o:[['mangco',1,2],['mangco',2,2],['rom',6,2],['chumnuoc',7,2],['rom',1,4],['rom',7,4]]},
 cut:{w:7,h:6,door:2,win:[],fl:'h5',o:[['oga',1,2],['oga',2,2],['oga',4,2],['mangco',5,2]]}});
Object.assign(FUSE,{ngong:{oga:1,mangco:1,chumnuoc:1,rom:1},cuu:{mangco:1,rom:1,chumnuoc:1},cut:{oga:1,mangco:1}});
Object.assign(FRNAME,{ngong:'Chuồng ngỗng',cuu:'Chuồng cừu',cut:'Lồng chim cút'});
PANELS.ngong=()=>p2Panel('ngong');PANELS.cuu=()=>p2Panel('cuu');PANELS.cut=()=>p2Panel('cut');
setTimeout(()=>{if(typeof DOORSP!=='undefined')for(const k of['ngong','cuu','cut'])DOORSP.add(k)},0);
// hình con vật
{const f=bstSprite;bstSprite=function(k,fr){if(!['ngong','cuu','cut'].includes(k))return f(k,fr);const id=k+fr;if(BSC[id])return BSC[id];let c,x;const p=(a,b,w,h,cl)=>P(x,a,b,w,h,cl);const L=fr?1:0;
 if(k==='ngong'){[c,x]=mkCv(16,18);p(3,9,9,5,'#f4f2ec');p(2,10,2,3,'#e0dcd2');p(4,13,7,1,'#d0ccc2');p(10,3,3,8,'#f4f2ec');p(10,1,4,3,'#f4f2ec');p(14,2,2,2,'#e8901e');p(12,2,1,1,'#1a1010');p(13,4,1,1,'#e8901e');
  p(5,10,4,2,'#e0dcd2');p(6,14,1,3-L,'#e8901e');p(9,14,1,2+L,'#e8901e')}
 else if(k==='cuu'){[c,x]=mkCv(20,16);for(const[a,b]of[[3,4],[7,3],[11,4],[4,7],[9,7],[13,6]]){p(a,b,5,4,'#f4f0e4');p(a+1,b,2,1,'#ffffff')}p(2,6,14,5,'#ece6d6');p(3,10,12,1,'#d8d0bc');
  p(15,4,4,4,'#3a3430');p(14,4,2,2,'#ece6d6');p(17,5,1,1,'#f4f0e4');p(18,7,1,1,'#6a5a50');p(4,11,2,4-L,'#3a3430');p(8,11,2,3+L,'#3a3430');p(11,11,2,4-L,'#3a3430');p(14,11,2,3+L,'#3a3430')}
 else{[c,x]=mkCv(12,10);p(2,3,7,5,'#8a6a48');p(3,2,5,1,'#9a7a58');p(7,1,3,3,'#8a6a48');p(10,2,1,1,'#3a2a1a');p(8,2,1,1,'#1a1010');p(1,4,2,2,'#6a4a30');
  for(const[a,b]of[[3,4],[5,5],[4,6],[6,4]])p(a,b,1,1,'#f0e0c0');p(3,8,1,2-L,'#c8904a');p(6,8,1,1+L,'#c8904a')}
 return BSC[id]=outline(c)}}

// ---------- xưởng mới ----------
Object.assign(MX,{
 xuongep:{n:'Xưởng ép',spot:'ep',verb:'ép',R:[{out:['nuocmia',3],need:{mia:2},min:60},{out:['duong',3],need:{mia:4},min:240},{out:['daulac',1],need:{dauphong:4},min:180}]},
 lorang:{n:'Lò rang',spot:'rang',verb:'rang',R:[{out:['cafebot',2],need:{cafe:3},min:180},{out:['dprang',3],need:{dauphong:3},min:90},{out:['trakho',2],need:{lache:4},min:240}]},
 nhadet:{n:'Nhà dệt',spot:'det',verb:'dệt',R:[{out:['vailen',1],need:{lencuu:2},min:480},{out:['chanlong',1],need:{longtho:4},min:720},{out:['khanlong',1],need:{longcong:1,vailen:1},min:600}]},
 lobanh:{n:'Lò bánh',spot:'banh',verb:'nướng',R:[{out:['banhbo',3],need:{botnep:1,duong:1,sua:1},min:120},{out:['keolac',4],need:{dprang:2,duong:1},min:90},{out:['bonglan',2],need:{trungngong:1,botbap:1,duong:1},min:150}]}});
Object.assign(BP,{
 xuongep:{cat:5,n:'Xưởng ép',d:'Ép mía ra nước mía, đường; ép đậu phộng ra dầu',w:3,h:2,need:{go:50,da:40},gold:1200,days:2,spot:'ep',max:1},
 lorang:{cat:5,n:'Lò rang',d:'Rang cà phê, đậu phộng; sao trà khô',w:2,h:2,need:{da:60,go:20},gold:1000,days:1,spot:'rang',max:1},
 nhadet:{cat:5,n:'Nhà dệt',d:'Dệt lông cừu, lông thỏ ra vải, chăn, khăn',w:4,h:2,need:{go:90,co:20},gold:1600,days:2,spot:'det',max:1},
 lobanh:{cat:5,n:'Lò bánh',d:'Nướng bánh bò, kẹo đậu phộng, bánh bông lan',w:3,h:2,need:{da:40,go:40},gold:1500,days:2,spot:'banh',max:1}});
Object.assign(BLDDEF,{
 xuongep:{w:3,h:2,roof:2,wall:'#c8b080',wt:'plank',roofc:'#6a8a3a',door:1,win:[2],doorc:'#6e4628'},
 lorang:{w:2,h:2,roof:1,wall:'#a8684a',wt:'brick',roofc:'#4a3a2a',door:0,win:[],chim:1,doorc:'#3a2418'},
 nhadet:{w:4,h:2,roof:2,wall:'#e8d8b8',wt:'plank',roofc:'#8a4a6a',door:1,win:[0,3],doorc:'#7a5030'},
 lobanh:{w:3,h:2,roof:2,wall:'#e8c890',wt:'brick',roofc:'#a8502a',door:1,win:[2],chim:1,doorc:'#7a5030'}});
Object.assign(FROOM,{
 ep:{w:8,h:6,door:3,win:[5],fl:'h5',o:[['coida',2,2],['coida',5,2],['baogao',1,4],['thungkho',6,4]]},
 rang:{w:7,h:6,door:2,win:[],fl:'h9',o:[['lorenlua',1,2],['lorenlua',4,2],['baogao',5,4]]},
 det:{w:10,h:6,door:4,win:[2,7],fl:'h5',o:[['deban',1,2],['deban',3,2],['ban',6,2],['giadc',8,2],['thungkho',1,4]]},
 banh:{w:8,h:6,door:3,win:[5],fl:'h9',o:[['lorenlua',1,2],['lorenlua',2,2],['ban',5,2],['baogao',6,4]]}});
Object.assign(FUSE,{ep:{coida:1},rang:{lorenlua:1},det:{deban:1,ban:1,giadc:1},banh:{lorenlua:1,ban:1}});
Object.assign(FRNAME,{ep:'Xưởng ép',rang:'Lò rang',det:'Nhà dệt',banh:'Lò bánh'});
for(const k of['xuongep','lorang','nhadet','lobanh'])MXSP[MX[k].spot]=k;
setTimeout(()=>{if(typeof DOORSP!=='undefined')for(const s of['ep','rang','det','banh'])DOORSP.add(s)},0);

// ---------- món ăn, thức uống ----------
const T3M={
 caphesua:  {n:'Cà phê sữa đá',need:{cafebot:1,sua:1},e:60,buff:'sp',hoc:'cafebot',sh:'ly',c:['#a8703a','#f4e8d0'],kh:40,cach:['Pha phin cà phê thật đậm.','Rót sữa vào, khuấy đều, thêm đá.']},
 caphetrung:{n:'Cà phê trứng',need:{cafebot:1,trung:1,duong:1},e:95,buff:'sp',hoc:'cafebot',sh:'ly',c:['#f0d890','#6a3a1a'],kh:30,cach:['Đánh lòng đỏ với đường cho bông.','Pha cà phê nóng.','Đổ lớp kem trứng lên trên.']},
 trada:     {n:'Trà đá',need:{trakho:1},e:20,hoc:'trakho',sh:'ly',c:['#c8902a','#f0d070'],kh:90,cach:['Pha trà với nước sôi.','Để nguội, thêm thật nhiều đá.']},
 trasua:    {n:'Trà sữa',need:{trakho:1,sua:1,duong:1},e:80,buff:'sp',hoc:'trakho',sh:'ly',c:['#d8b088','#4a2a1a'],kh:65,cach:['Nấu trà thật đậm.','Thêm sữa, đường.','Lắc với đá.']},
 suadauphong:{n:'Sữa đậu phộng',need:{dauphong:2,duong:1},e:70,hoc:'dauphong',sh:'ly',c:['#f0e0c0','#c8a070'],kh:65,cach:['Ngâm đậu phộng, bóc vỏ lụa.','Xay với nước, lọc lấy sữa.','Nấu sôi, thêm đường.']},
 xoilac:    {n:'Xôi đậu phộng',need:{luanep:1,dauphong:1},e:110,hoc:'dauphong',sh:'dia',c:['#f4f0e8','#c8905a'],cach:['Ngâm nếp và đậu phộng qua đêm.','Đồ xôi chung tới khi dẻo.','Rắc muối mè lên trên.']},
 trungcutluoc:{n:'Trứng cút luộc muối tiêu',need:{trungcut:4},e:70,hoc:'trungcut',sh:'dia',c:['#f4ece0','#8a7a6a'],cach:['Luộc trứng cút chừng năm phút.','Ngâm nước lạnh rồi bóc vỏ.','Chấm muối tiêu chanh.']},
 banhtrangtrung:{n:'Bánh tráng nướng trứng cút',need:{trungcut:2,hanhla:1},e:85,hoc:'trungcut',sh:'banh',c:['#f0c860','#7fd36a'],cach:['Đặt bánh tráng lên than.','Đập trứng cút, rắc hành lá.','Nướng tới khi giòn rồi gập đôi.']},
 trungngongluoc:{n:'Trứng ngỗng luộc',need:{trungngong:1},e:80,hoc:'trungngong',sh:'dia',c:['#f8f4ec','#f0c040'],cach:['Luộc trứng ngỗng lửa vừa chừng mười lăm phút.','Bóc vỏ, chấm muối tiêu.']},
 trungngongchien:{n:'Trứng ngỗng chiên hành',need:{trungngong:1,hanhla:1},e:115,buff:'mine',hoc:'trungngong',sh:'dia',c:['#f8d860','#7fd36a'],cach:['Đánh trứng ngỗng với hành lá.','Chiên vàng hai mặt.']},
 carochien: {n:'Cá rô chiên giòn',need:{caro:1,daulac:1},e:130,buff:'fish',hoc:'daulac',sh:'dia',c:['#c8902a','#7a8f4a'],cach:['Cá rô làm sạch, khứa mình.','Chiên ngập dầu đậu phộng tới khi giòn.','Chấm nước mắm gừng.']},
 raumuongxao:{n:'Rau muống xào dầu phộng',need:{raumuong:1,daulac:1},e:75,hoc:'daulac',sh:'dia',c:['#3f8a3a','#d8b070'],cach:['Nhặt rau muống, rửa sạch.','Phi tỏi trong dầu đậu phộng.','Xào lửa lớn cho giòn.']},
 chemia:    {n:'Chè mía hạt sen',need:{duong:1,hoasen:1},e:90,buff:'sp',hoc:'duong',sh:'to',c:['#e8d0a0','#f0f0e0'],cach:['Nấu nước đường mía.','Thả hạt sen hầm tới khi bở.','Ăn nóng hay lạnh đều ngon.']}};
for(const k in T3M){const M=T3M[k];if(!Object.keys(M.need).every(i=>ITEMS[i]))continue;MONQ[k]=M;DISH[k]={n:M.n,need:M.need,e:M.e,buff:M.buff,c:M.c};
 ITEMS[k]={n:M.n,t:'food',price:Math.round(Object.entries(M.need).reduce((a,[i,n])=>a+(ITEMS[i]?ITEMS[i].price:5)*n,0)*1.6+20),e:M.e,buff:M.buff};
 if(M.kh){ITEMS[k].kh=M.kh;ITEMS[k].d='Đỡ khát '+M.kh+', thêm '+M.e+' sức.'}
 (MONQ_BY[M.hoc]=MONQ_BY[M.hoc]||[]).push(k)}
// uống xong được chai không chỉ với đồ đóng chai; ly thì không trả chai
{const f=addItem;addItem=function(id,n){if(id==='chainhua'&&G.t3Ly){G.t3Ly=0;return true}return f(id,n)}}
{const f=useItem;useItem=function(it,...a){const I=it&&ITEMS[it.id],ly=I&&I.kh&&(T3M[it.id]||it.id==='nuocmia'),n0=ly?countItem(it.id):0;if(ly)G.t3Ly=1;let r;try{r=f(it,...a)}finally{G.t3Ly=0}
 if(ly&&I.buff&&countItem(it.id)<n0){S.buff={k:I.buff,d:S.days};setTimeout(()=>toast(BUFFN[I.buff]+' cả ngày','lv'),700)}return r}}

// ---------- dân làng thích ----------
try{NPCS.batu.like.push('banhbo','trungngong');NPCS.cudo.like.push('trada','trakho');NPCS.anhkhoa.like.push('caphesua','dprang');NPCS.utmay.love.push('bonglan');NPCS.utmay.like.push('trasua','nuocmia');NPCS.chuba.like.push('caphetrung','keolac')}catch(e){}
GOALS.push({k:'cuu',n:'Nuôi một con cừu',t:s=>s.pens&&s.pens.cuu&&s.pens.cuu.length>0},{k:'ngong',n:'Nuôi một con ngỗng',t:s=>s.pens&&s.pens.ngong&&s.pens.ngong.length>0},
 {k:'xuongmoi',n:'Có Xưởng ép và Lò rang',t:s=>['xuongep','lorang'].every(k=>(s.bld||[]).some(b=>b.k===k&&b.st==='done'))});
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S&&r!==false&&S.pens){for(const k of['ngong','cuu','cut'])S.pens[k]=S.pens[k]||[];try{p2Init()}catch(e){}}return r}});

// ---------- hình vật phẩm ----------
const T3I=new Set(['trungngong','lencuu','trungcut','ngongcon','cuucon','cutcon','nuocmia','duong','daulac','cafebot','dprang','trakho','vailen','chanlong','khanlong','banhbo','keolac','bonglan']);
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(!T3I.has(k))return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);
 if(k==='trungngong'){p(4,2,8,12,'#f8f4ec');p(3,4,10,8,'#f8f4ec');p(5,3,3,3,'#ffffff');p(5,14,6,1,'#c8c4bc')}
 else if(k==='trungcut'){for(const[a,b]of[[2,6],[8,5]]){p(a,b,5,7,'#e8dcc4');p(a+1,b+1,1,1,'#6a5040');p(a+3,b+3,1,2,'#6a5040');p(a+2,b+5,1,1,'#6a5040')}}
 else if(k==='lencuu'){for(const[a,b]of[[2,6],[6,4],[10,6],[4,9],[9,9]]){p(a,b,5,4,'#f4f0e4');p(a+1,b,2,1,'#fff')}p(3,12,10,1,'#d8d0bc')}
 else if(k==='ngongcon'){p(4,7,8,6,'#f0e890');p(9,3,4,5,'#f0e890');p(13,5,2,1,'#e8901e');p(11,4,1,1,'#1a1010');p(6,13,1,2,'#e8901e');p(9,13,1,2,'#e8901e')}
 else if(k==='cuucon'){p(3,6,9,6,'#f4f0e4');p(4,5,3,1,'#fff');p(11,4,4,4,'#3a3430');p(13,5,1,1,'#fff');p(4,12,2,3,'#3a3430');p(9,12,2,3,'#3a3430')}
 else if(k==='cutcon'){p(4,7,7,6,'#c8a070');p(9,5,4,4,'#c8a070');p(11,6,1,1,'#1a1010');p(13,7,1,1,'#c8904a');p(5,9,1,1,'#f0e0c0');p(7,10,1,1,'#f0e0c0')}
 else if(k==='nuocmia'){p(5,3,6,12,'#d8eef4');p(6,5,4,9,'#c8d870');p(6,5,4,1,'#f0f0c0');p(5,14,6,1,'#a8c8d0');p(10,1,1,5,'#6a3a6a')}
 else if(k==='duong'){p(3,5,10,9,'#d8c8a0');p(4,4,8,2,'#b8a880');p(5,7,6,5,'#c8884a');p(6,7,2,2,'#e8b070')}
 else if(k==='daulac'){p(6,1,4,3,'#c8a048');p(5,4,6,2,'#e8e0c8');p(4,6,8,9,'#f0c040');p(5,7,2,6,'#f8e080');p(4,14,8,1,'#a8802a')}
 else if(k==='cafebot'){p(3,4,10,10,'#a87240');p(3,4,10,2,'#8a5a32');p(5,8,6,4,'#3a2014');p(6,8,2,1,'#6a4a2a')}
 else if(k==='dprang'){for(const[a,b]of[[3,4],[8,3],[5,8],[10,8],[3,11],[8,11]]){p(a,b,4,3,'#c8904a');p(a+1,b,1,1,'#e8b070')}}
 else if(k==='trakho'){p(3,4,10,10,'#b8c890');p(3,4,10,2,'#8a9a60');for(const[a,b]of[[5,8],[8,9],[6,11],[9,7]])p(a,b,2,1,'#3a5a2a')}
 else if(k==='vailen'){p(2,4,12,9,'#d8a0a0');p(2,4,12,2,'#e8b8b8');for(let y=7;y<13;y+=2)p(2,y,12,1,'#c88888');p(12,4,2,9,'#b87878')}
 else if(k==='chanlong'){p(1,5,14,8,'#f0ece4');p(1,5,14,2,'#ffffff');p(1,12,14,1,'#d8d0c4');p(4,8,8,2,'#e8b0a0')}
 else if(k==='khanlong'){p(2,4,12,4,'#3a6a8a');p(10,4,4,10,'#3a6a8a');p(3,5,2,2,'#4ab0a0');p(7,5,2,2,'#e8c040');p(11,9,2,2,'#4ab0a0');p(11,12,2,2,'#e8c040')}
 else if(k==='banhbo'){p(2,11,12,2,'#e8e4dc');for(const a of[3,8]){p(a,6,5,5,'#f8f4e8');p(a,6,5,1,'#fff');p(a+1,8,1,1,'#e8dcc8');p(a+3,9,1,1,'#e8dcc8')}}
 else if(k==='keolac'){p(2,5,12,7,'#e8b040');p(2,5,12,1,'#f8d070');for(const[a,b]of[[3,7],[7,8],[10,7],[5,10],[9,10]])p(a,b,2,1,'#a8702a')}
 else{p(2,11,12,2,'#e8e4dc');p(3,5,10,6,'#f8d880');p(3,5,10,2,'#c88a3a');p(5,8,2,1,'#fff6')}
 x.restore()}}
// ---------- Bảng thiết kế: tab Xưởng chia trang (6 mục) ----------
G.bxPg=0;
{const f=PANELS.build;PANELS.build=()=>{if(PNtab!==5)return f();const K=Object.keys(BP).filter(k=>BP[k].cat===5),per=6,np=Math.ceil(K.length/per);G.bxPg=Math.max(0,Math.min(G.bxPg,np-1));
 const hide=K.filter((k,i)=>(i/per|0)!==G.bxPg);for(const k of hide)BP[k].cat=-1;let r;try{r=f()}finally{for(const k of hide)BP[k].cat=5}
 if(np>1){const pg=`<div class="row c" style="margin:0;padding:0;gap:8px;min-height:0"><button class="sb alt" style="padding:0 14px" data-bxpg="-1" ${G.bxPg?'':'disabled'}>Trước</button><span class="dim">${G.bxPg+1}/${np}</span><button class="sb alt" style="padding:0 14px" data-bxpg="1" ${G.bxPg<np-1?'':'disabled'}>Sau</button></div>`;
  r[1]=/<p class="dim hint">[^<]*<\/p>/.test(r[1])?r[1].replace(/<p class="dim hint">[^<]*<\/p>/,pg):r[1]+pg}return r}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('[data-bxpg]');if(!t||t.disabled)return;G.bxPg=Math.max(0,G.bxPg+(+t.dataset.bxpg));ui.draw()});
