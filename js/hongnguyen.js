'use strict';
// ================= HỖN NGUYÊN GIỚI: VÙNG 21–30 =================
// Sau Ngai Vàng Ánh Sáng (Thượng Giới X), Cổng Khởi Nguyên mở ra 10 vùng hoàn toàn mới.
// Trùm mỗi vùng mạnh gấp 10 lần trùm vùng trước (máu & sát thương thật), tiếp nối Thượng Giới.
// Hình ảnh riêng: ảnh nền Canva mới, nhà cửa, cây đánh gãy được, tường rừng, nền đất, tiền cảnh và cổng vẽ mới.
const HN=[
 {k:11,mb:6,v:['Trúc Ngọc Trấn','Mái ngói ngọc giữa rừng trúc'],f:'Rừng Trúc Ngọc Bích',a:'Điện Rồng Ngọc',g:'Cổng Trúc Ngọc',
  m:[['Hầu Trúc Ngọc','goblin'],['Hổ Văn Ngọc','wolf'],['Bướm Lục Bảo','moth'],['Thụ Tinh Trúc Ngàn Năm','treant']],
  boss:['Ngọc Long Trúc Vương','rootlord','Vạn Trúc Xuyên Tâm'],gd:['Ông Đồ Trúc','sage'],bg:['bg_jadetown','bg_jadewood','bg_jadetemple'],tint:'#3affa8',
  t:['Ngươi đã đi qua Cổng Khởi Nguyên. Đây không còn là thế giới cũ được nung lại nữa: đây là Hỗn Nguyên Giới, nơi mọi thứ đang được tạo ra lần đầu.','Rừng trúc này mọc từ những mảnh ngọc rơi khi trời đất mới tách. Ngọc Long Trúc Vương ngủ trong điện, và giấc mơ của nó làm cả rừng hoá đá.','Ở đây mọi thứ mạnh gấp mười lần Thượng Giới. Thiên Ấn của ngươi sẽ còn sâu thêm.']},
 {k:12,mb:5,v:['Bạch Diêm Thôn','Làng trắng bên hồ gương'],f:'Hồ Gương Muối',a:'Tháp Muối Kết Tinh',g:'Cổng Gương Trời',
  m:[['Sứa Muối Trong','jelly'],['Cua Tinh Thể Muối','crab'],['Ca Nữ Mặt Gương','siren'],['Người Muối Khổng Lồ','golem']],
  boss:['Thủy Mẫu Gương Ngàn Mặt','abyss','Gương Vỡ Vạn Mảnh'],gd:['Bà Phơi Muối','pearl'],bg:['bg_salttown','bg_saltflat','bg_saltspire'],tint:'#ffc8e8',
  t:['Hồ này phẳng tới mức bầu trời soi xuống thấy chính nó. Người ở đây không dám nhìn lâu vào mặt nước.','Thủy Mẫu Gương Ngàn Mặt sống trong tháp muối, mỗi chiếc gương là một linh hồn nó đã nuốt.','Đừng nhìn vào mắt nó quá lâu. Đánh nhanh, rồi bước qua Cổng Gương Trời.']},
 {k:13,mb:3,v:['Thạch Lâm Trại','Nhà sàn treo trên núi đá'],f:'Kỳ Thạch Cốc',a:'Hang Ba Mặt Đá',g:'Cổng Thạch Nhũ',
  m:[['Điểu Nhân Vách Đá','harpy'],['Lính Giáo Núi Đá','spear'],['Thạch Linh Đá Vôi','golem'],['Tượng Đá Biết Đi','sphinx']],
  boss:['Cự Thần Ba Mặt Đá','warden','Núi Đá Sụp Đổ'],gd:['Già Leo Núi','chief'],bg:['bg_karsttown','bg_karstwild','bg_karstcave'],tint:'#8affe0',
  t:['Những cột đá vôi này mọc lên từ đáy biển cổ. Mỗi cột là một ngón tay của gã khổng lồ đang ngủ dưới thung lũng.','Trong hang có Cự Thần Ba Mặt: một mặt khóc, một mặt cười, một mặt chưa ai thấy mở mắt.','Khi mặt thứ ba mở mắt, hãy lướt né thật nhanh.']},
 {k:14,mb:8,v:['Hổ Phách Thành','Thành phố đúc trong nhựa vàng'],f:'Hoang Mạc Hổ Phách',a:'Cung Côn Trùng Vàng',g:'Cổng Nhựa Cổ',
  m:[['Bọ Hổ Phách','scarab'],['Nhện Nhựa Vàng','spider'],['Hồn Nhựa Cổ','sandwraith'],['Ve Sầu Hóa Thạch','gearling']],
  boss:['Hoàng Trùng Hổ Phách','salam','Nhựa Vàng Phong Ấn'],gd:['Thợ Kim Hoàn','alch'],bg:['bg_ambertown','bg_amberwild','bg_amberhall'],tint:'#ffb03a',
  t:['Cả thành phố này từng bị nhựa cây cổ thụ nuốt chửng, và giờ người ta sống bên trong lớp hổ phách đó.','Hoàng Trùng ngủ suốt mười nghìn năm trong khối nhựa lớn nhất. Hôm qua, nó cựa mình.','Nó muốn đúc cả thế giới vào hổ phách. Đừng để mình bị kẹt lại.']},
 {k:15,mb:5,v:['Hoa Đăng Thủy Trấn','Làng nổi giữa trăm ngọn đèn'],f:'Hồ Liên Hoa Vạn Đăng',a:'Đài Sen Trăng',g:'Cổng Đèn Trời',
  m:[['Đèn Trời Lạc','wisp'],['Ngư Nhân Lá Sen','merman'],['Tinh Linh Hoa Đăng','starling'],['Tiên Nữ Đèn Lồng','siren']],
  boss:['Liên Hoa Thiên Nữ','seraph','Vạn Đăng Thăng Thiên'],gd:['Cô Thả Đèn','dawn'],bg:['bg_lotustown','bg_lotuslake','bg_lotusaltar'],tint:'#ff8ad8',
  t:['Mỗi đêm dân làng thả một ngọn đèn cho người đã khuất. Đèn bay lên, nhưng chưa ngọn nào tới được trời.','Liên Hoa Thiên Nữ giữ lại tất cả trên Đài Sen Trăng. Bà ta nói đó là để bảo vệ chúng.','Hãy thả chúng đi. Dù có phải đánh bại một vị thần.']},
 {k:16,mb:1,v:['Trại Cốt Long','Lều dựng dưới bộ xương rồng'],f:'Hẻm Núi Xương Rồng',a:'Miệng Hố Long Cốt',g:'Cổng Xương Sống',
  m:[['Lính Xương Rồng','skel'],['Thợ Săn Xương','raider'],['Pháp Sư Đất Đỏ','cult'],['Thằn Lằn Mesa','riftbeast']],
  boss:['Vua Xương Rồng Đỏ','nightking','Long Cốt Trỗi Dậy'],gd:['Bà Đọc Xương','oracle'],bg:['bg_bonetown','bg_bonecanyon','bg_bonecrater'],tint:'#ff6a3a',
  t:['Những bộ xương khổng lồ quanh đây là của rồng thời trời đất mới mở. Chúng không chết hẳn.','Vua Xương Rồng Đỏ đang gọi chúng dậy từ miệng hố dung nham.','Nếu cả đàn rồng xương đứng dậy, sẽ không còn ai đứng nổi nữa.']},
 {k:17,mb:2,v:['Cực Quang Sơn Thôn','Nhà gỗ dưới màn trời xanh'],f:'Rừng Bạch Dương Cực Quang',a:'Vòng Băng Xoáy Trời',g:'Cổng Bắc Cực',
  m:[['Sói Cực Quang','swolf'],['Pháp Sư Lam Quang','frostm'],['Nữ Kỵ Sĩ Bắc Cực','valkyr'],['Linh Hồn Cực Quang','storm']],
  boss:['Băng Thần Cực Quang','yeti','Màn Trời Cực Quang'],gd:['Thợ Săn Tuyết','huntress'],bg:['bg_auroratown','bg_aurorawood','bg_auroraring'],tint:'#7affd8',
  t:['Cực quang ở đây không phải ánh sáng. Đó là tấm màn che lối lên trời, và có kẻ đang kéo nó xuống.','Băng Thần Cực Quang đứng giữa vòng băng xoáy, nơi trời và đất xoắn vào nhau.','Gió lạnh tới mức đông cứng cả ý nghĩ. Hãy đánh khi còn nóng.']},
 {k:18,mb:6,v:['Đước Thụ Thôn','Nhà trên cây giữa đầm sáng'],f:'Đầm Lầy Đom Đóm',a:'Tim Cây Đước Mẹ',g:'Cổng Rễ Đước',
  m:[['Nấm Đom Đóm','shroom'],['Đom Đóm Khổng Lồ','moth'],['Cóc Giáp Đầm','beetle'],['Bùn Đầm Phát Quang','slime']],
  boss:['Thủy Trư Đầm Đước','boar','Đầm Lầy Nuốt Chửng'],gd:['Bà Đầm Lầy','druid'],bg:['bg_mangrovetown','bg_mangroveswamp','bg_mangroveheart'],tint:'#9aff5a',
  t:['Đầm lầy này thở. Mỗi đêm nó nuốt một ít đất liền, và đom đóm là những gì nó nhả ra.','Ở tim Cây Đước Mẹ có một con thú già hơn cả đầm. Nó đang lớn lên rất nhanh.','Đi trên rễ, đừng đi trên bùn. Và đừng đi một mình.']},
 {k:19,mb:7,v:['Thiên Cung Pha Lê','Thành vàng trên biển mây'],f:'Bình Nguyên Lăng Kính',a:'Ngai Cầu Vồng',g:'Cổng Bảy Sắc',
  m:[['Mây Lăng Kính','cloudling'],['Kẻ Gác Cầu Vồng','astral'],['Hiền Giả Pha Lê','seer'],['Nhật Hoa Bảy Sắc','eclipse']],
  boss:['Lăng Kính Thiên Đế','chronos','Bảy Sắc Phán Xét'],gd:['Sứ Giả Ánh Sáng','astro'],bg:['bg_prismtown','bg_prismplain','bg_prismthrone'],tint:'#c8b0ff',
  t:['Thiên Cung đẹp tới mức không ai muốn rời đi. Đó chính là cái bẫy.','Lăng Kính Thiên Đế bẻ mọi ánh sáng thành bảy sắc, và giữ lại sắc thứ tám cho riêng mình.','Sắc thứ tám là màu của Hừng Đông. Hãy lấy nó lại.']},
 {k:20,mb:9,v:['Trại Rìa Hỗn Độn','Lều cuối cùng trước khoảng không'],f:'Hoang Địa Tinh Vân',a:'Lõi Hỗn Độn',g:'Cổng Nguyên Sơ',
  m:[['Hỗn Linh','voidling'],['Bóng Chưa Sinh','echo'],['Mắt Nguyên Sơ','voideye'],['Thú Hỗn Độn','riftbeast']],
  boss:['Hỗn Độn Nguyên Sơ','devourer','Thế Giới Chưa Thành Hình'],gd:['Hừng Đông','dawn'],bg:['bg_chaoscamp','bg_chaoswild','bg_chaoscore'],tint:'#ff5af0',
  t:['Đây là rìa của mọi thứ. Phía trước không còn đất, không còn trời, chỉ còn thứ có trước cả hai.','Hỗn Độn Nguyên Sơ không phải quái vật. Nó là những gì còn lại khi thế giới chưa được đặt tên.','Ngươi đã đi xa hơn cả ánh sáng. Hãy đặt tên cho nó, bằng lưỡi kiếm của ngươi.']}];
// bảng màu từng vùng
const HNP=[
 {band:['#2a5a3a','#1e4a2e','#0e3a2a','#06140e'],g:'#3e7a4a',p:'#8a9a7e',gc:['#5aa85a','#3e8a4a','#2e6a3a','#9fe8b0'],fl:['#9fe8b0','#ffd86a','#ff9a6a','#ffffff'],patch:['rgba(10,40,20,.25)','rgba(160,255,180,.1)'],dot:'#ffd86a',leaf:['#7ad87a','#a8e8a0','#ffd86a'],tcol:[['#1e5a2e','#3e8a4a','#7ad87a'],['#1e4a3a','#2e7a5a','#8affc8']],bcol:'#2e6a3a',a:'#2ea86a',b:'#c8302a',c:'#ffd24a',d:'#14321e',l:'#bfffd8'},
 {band:['#e8d8e8','#d8c8e0','#b8a8d8','#3a3060'],g:'#e8e0ec',p:'#f8f4f8',gc:['#ffffff','#e0d0e8','#c8b8d8','#ffc8e8'],fl:['#ffc8e8','#c8e8ff','#ffffff','#e8d0ff'],patch:['rgba(120,90,150,.12)','rgba(255,255,255,.35)'],dot:'#ffb8d8',leaf:['#ffffff','#ffd8ec','#d8e8ff'],tcol:[['#c8b8d8','#e8e0f0','#ffffff'],['#d8b8d0','#f0e0ec','#ffffff']],bcol:'#d8c8e0',a:'#f4f0f8',b:'#ff9ac8',c:'#8ac8ff',d:'#6a5a8a',l:'#ffffff'},
 {band:['#3a5a4a','#2e4e3e','#1e3a3a','#0a1a1a'],g:'#4a7a52',p:'#a8a89a',gc:['#6aa85a','#4a8a4a','#3a6a3a','#d8f0c8'],fl:['#ffffff','#ffd8a8','#a8d8ff','#ffe88a'],patch:['rgba(20,40,30,.25)','rgba(220,230,200,.12)'],dot:'#e8f0ff',leaf:['#8ac87a','#bfe8a8','#e8f0d8'],tcol:[['#2e5a3a','#4a7a4a','#8ac87a'],['#3a5a4a','#5a8a6a','#a8d8b8']],bcol:'#3a6a4a',a:'#b8b8a8',b:'#6a8a5a',c:'#ffd8a8',d:'#2a3a32',l:'#e8e8d8'},
 {band:['#8a4a1a','#7a3e14','#5a2a0a','#200a02'],g:'#c88a3a',p:'#e8b85a',gc:['#ffb84a','#d8902a','#a8661a','#fff0a8'],fl:['#ffd24a','#ff8a2a','#fff0c8','#ffb0a0'],patch:['rgba(80,30,0,.22)','rgba(255,220,120,.15)'],dot:'#ffe07a',leaf:['#ffd24a','#ffb03a','#fff0a8'],tcol:[['#8a4a1a','#c87a2a','#ffd24a'],['#7a3a1a','#b86a2a','#ffb84a']],bcol:'#a8661a',a:'#ffb03a',b:'#8a4a1a',c:'#fff0a8',d:'#4a2008',l:'#ffe8b0'},
 {band:['#1a2a5a','#14204a','#2a1a4a','#06081a'],g:'#2a4a5a',p:'#8a6a4a',gc:['#3a7a6a','#2a5a5a','#1e4a4a','#ff9ad8'],fl:['#ff9ad8','#ffd86a','#ffffff','#9ad8ff'],patch:['rgba(5,10,30,.3)','rgba(255,160,220,.1)'],dot:'#ffd86a',leaf:['#ff9ad8','#ffd86a','#ffffff'],tcol:[['#1e4a3a','#2e6a4a','#5aa86a'],['#1e3a4a','#2e5a6a','#ff9ad8']],bcol:'#2a5a4a',a:'#ff8ac8',b:'#ffd24a',c:'#5ad8a8',d:'#101a3a',l:'#ffe8f4'},
 {band:['#8a3a1e','#7a2e14','#5a1a0a','#1e0602'],g:'#a8582e',p:'#d8a878',gc:['#c8683a','#a84e2a','#7a361a','#ffd8a8'],fl:['#f4ead8','#ffb84a','#ff6a3a','#d8c8a8'],patch:['rgba(60,15,5,.25)','rgba(255,210,160,.12)'],dot:'#f4ead8',leaf:['#d8a878','#f4ead8','#ff8a4a'],tcol:[['#6a2e14','#a8582e','#d8a878'],['#5a2a14','#8a4a2a','#f4ead8']],bcol:'#8a4a2a',a:'#f4ead8',b:'#c8502a',c:'#ffb84a',d:'#3a1206',l:'#fff4e0'},
 {band:['#3a4a8a','#2a3a7a','#1a2a5a','#060a1e'],g:'#e8f0ff',p:'#c8d8f0',gc:['#ffffff','#d8e8ff','#b8c8e8','#8affd8'],fl:['#8affd8','#c8a8ff','#ffffff','#9adcff'],patch:['rgba(60,80,140,.14)','rgba(140,255,220,.12)'],dot:'#8affd8',leaf:['#ffffff','#e8f0ff','#8affd8'],tcol:[['#2a4a5a','#4a7a8a','#d8f0ff'],['#2a3a5a','#4a5a8a','#8affd8']],bcol:'#a8b8d8',a:'#f4f8ff',b:'#3a5a9a',c:'#8affd8',d:'#1a2a4a',l:'#ffffff'},
 {band:['#1e3a2a','#14301e','#0a2414','#020a04'],g:'#2a4a2a',p:'#6a5034',gc:['#3a6a3a','#2a5a2a','#1e4a1e','#c8ff5a'],fl:['#c8ff5a','#5affd8','#ffe14a','#ffffff'],patch:['rgba(5,20,5,.35)','rgba(180,255,90,.1)'],dot:'#c8ff5a',leaf:['#c8ff5a','#5affd8','#ffe14a'],tcol:[['#14301e','#2a4a2a','#5a8a3a'],['#1a2e24','#2e4a3a','#5affd8']],bcol:'#2a4a2a',a:'#5a4030',b:'#2e5a2e',c:'#c8ff5a',d:'#0a160a',l:'#e8ffb0'},
 {band:['#d8d0f0','#c8c0e8','#b8a8e0','#4a3a7a'],g:'#f4f0fa',p:'#ffffff',gc:['#ffffff','#e8e0ff','#d0c8f0','#ffd86a'],fl:['#ff9ab8','#9ad8ff','#ffe86a','#b8ff9a'],patch:['rgba(120,100,180,.1)','rgba(255,240,200,.25)'],dot:'#ffe86a',leaf:['#ffffff','#ffe8a8','#d8c8ff'],tcol:[['#c8c0e8','#e8e0ff','#ffffff'],['#d8c8f0','#f0e8ff','#ffe86a']],bcol:'#d8d0f0',a:'#ffffff',b:'#ffd24a',c:'#9ad8ff',d:'#6a5a9a',l:'#ffffff'},
 {band:['#2a1a4a','#1e0e3a','#14062a','#04000a'],g:'#2a2040',p:'#4a3a5a',gc:['#3a2a5a','#2a1e4a','#1e1438','#ff5af0'],fl:['#ff5af0','#5ae8ff','#ffb84a','#ffffff'],patch:['rgba(0,0,10,.35)','rgba(255,90,240,.08)'],dot:'#5ae8ff',leaf:['#ff5af0','#5ae8ff','#ffb84a'],tcol:[['#14082a','#2a1a4a','#ff5af0'],['#0a0a2a','#1e1e4a','#5ae8ff']],bcol:'#2a1a4a',a:'#1a1428',b:'#ff4a2a',c:'#ff5af0',d:'#06020e',l:'#5ae8ff'}];
const hnS=()=>REG&&REG.hn?REG.hs:-1;
const hnT=s=>HNP[s];
ASC_ROM.push('XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX');
// ---- dựng 10 vùng ----
function hnBuild(A,i){const k=A.k,r=9+k,s=i,PL=HNP[s],B=REGIONS[2];
 ASC.push({b:A.mb,tint:A.tint,v:A.v,f:A.f,a:A.a,g:A.g,m:A.m,boss:A.boss,gd:A.gd,t:A.t});
 const ids=A.m.map((m,j)=>ascMk('a'+r+'_'+j,m[1],k,m[0],A.tint));
 const bt=A.boss[1],BF=FOES[bt],bid='a'+r+'_boss',hp=ASC_BHP0*Math.pow(10,k),bg=Math.pow(1.4,k);
 FOES[bid]={...BF,n:A.boss[0],hp:Math.round(hp),dmg:Math.round(ASC_BDM0*Math.pow(10,k)),stag:Math.round(hp*.056),xp:Math.round(60000*bg),gold:[Math.round(10000*bg),Math.round(13000*bg)],lv:70+k*5,boss:1,base:bt,asc:k,tint:A.tint,sig:A.boss[2]};
 const bmap={};[...new Set(B.spawns.flatMap(q=>q.t))].forEach((t,j)=>bmap[t]=ids[j%ids.length]);
 const npos=id=>{const n=B.npcs.find(n=>n.id===id);return n?{x:n.x,y:n.y,face:n.face}:{x:820,y:350,face:1}};
 const gid='asc'+r,lv0=66+k*5,R9=ASC_ROM[k-11];
 NPCV[gid]=NPCV[A.gd[1]]||'merchant';
 const R={id:r,asc:k,hn:1,hs:s,base:A.mb,tint:A.tint,vend:B.vend,arena:B.arena.slice(),gate:B.gate,bossX:B.bossX,boss:bid,bk:'boss'+(r+1),
  spawns:B.spawns.map(q=>({...q,t:q.t.map(t=>bmap[t]||ids[0])})),
  npcs:[{id:gid,n:A.gd[0],look:A.gd[1],...npos(B.npcs[0].id)},{id:'merchant',n:'Bà Lam',look:'alch',...npos('merchant')},{id:'smith',n:'Thợ rèn Sao Băng',look:'smith',...npos('smith')},{id:'porter',n:'Người Giữ Cổng',look:'porter',...npos('porter')}],
  chests:B.chests.map(c=>({...c,id:'h'+r+c.id})),well:{x:-9e4,y:0},stone:{x:-9e4,y:0},
  bg:[[A.bg[0],-196,.12],[A.bg[1],-240,.1],[A.bg[2],-222,.08]],
  zones:{village:[A.v[0],ascTier(k)+' · '+A.v[1]],field:[A.f,'Cấp gợi ý '+lv0+'–'+(lv0+4)],arena:[A.a,'Trùm '+ascTier(k)+' · Cấp gợi ý '+(lv0+4)+'+']},
  mini:[A.v[0].split(' ').slice(-2).join(' '),A.f.split(' ').slice(-2).join(' '),A.a.split(' ').slice(-2).join(' ')],
  band:PL.band,gateN:A.g,gc:PL.gc,fl:PL.fl,patch:PL.patch,dot:PL.dot,tw:'hn'+s,leaf:PL.leaf,tcol:PL.tcol,bcol:PL.bcol,
  front:(c,x,y,sc,v)=>hnFront(c,x,y,sc,v,s),mkPat:()=>hnPat(s)};
 REGIONS.push(R);
 const sx=t=>{const q=R.spawns.find(q=>q.t.includes(t));return q?q.x:3000};
 MAINQ.push({id:gid,reg:r,n:ascTier(k)+': '+A.v[0],o:'Nói chuyện với '+A.gd[0]+' ở '+A.v[0]+' (E)',need:1,xp:Math.round(20000*bg),gold:Math.round(3000*bg)},
  ...ids.map((t,j)=>({id:t,reg:r,n:FOES[t].n,o:'Hạ '+FOES[t].n+' ở '+A.f,need:[8,10,8,5][j],xp:Math.round(22000*bg*(1+j*.15)),gold:Math.round(3200*bg)})),
  {id:'boss'+(r+1),reg:r,n:A.boss[0],o:'Hạ '+A.boss[0]+' ở '+A.a,need:1,xp:Math.round(80000*bg),gold:Math.round(20000*bg)},
  {id:'gate'+(r+1),reg:r,n:k<ASC_LAST?'Bước qua '+A.g:'Đỉnh Vô Cực Giới',o:k<ASC_LAST?'Bước qua '+A.g+' sau đấu trường':'Bước vào lõi sáng ở '+A.a,need:1,xp:0});
 QX[gid]=npos(B.npcs[0].id).x;ids.forEach(t=>QX[t]=sx(t));QX['boss'+(r+1)]=B.bossX;QX['gate'+(r+1)]=B.gate;
 PORTALS[r]={x:190,y:500,to:1,tx:320,ty:470,n:'Thành Thiên Môn',ok:()=>1};
}
HN.forEach(hnBuild);
// Thượng Giới X giờ không còn là đích cuối: nhiệm vụ cổng của nó dẫn sang Hỗn Nguyên
{const q=MAINQ.find(q=>q.id==='gate20');if(q){q.n='Bước qua Cổng Khởi Nguyên';q.o='Bước qua Cổng Khởi Nguyên sau Ngai Vàng Ánh Sáng'}}

// ---- ảnh nền: tải khi cần ----
const HN_LOAD={};
function hnLoad(R){if(!R||!R.hn)return;for(const z of R.bg){const k=z[0];if(IMG[k]||HN_LOAD[k])continue;HN_LOAD[k]=1;const im=new Image();im.onload=()=>{IMG[k]=im};im.onerror=()=>{HN_LOAD[k]=0};im.src='assets/'+k+'.jpg'}}
const _ascPrepHN=ascPrepBg;ascPrepBg=function(R){if(R&&R.hn)return hnLoad(R);return _ascPrepHN(R)};
const _setRegionHN=setRegion;setRegion=function(i){const R=REGIONS[i];if(R&&R.hn){hnLoad(R);hnLoad(REGIONS[i+1])}else if(i===19)hnLoad(REGIONS[20]);return _setRegionHN(i)};
if(typeof tpSub==='function'){const _tpHN=tpSub;tpSub=function(R){return R.asc?ascTier(R.asc):_tpHN(R)}}

// ---- hoa văn nền đất ----
function hnPat(s){const T=HNP[s];const pat=(w,h,fn)=>{const o=document.createElement('canvas');o.width=w;o.height=h;fn(o.getContext('2d'),w,h);return ctx.createPattern(o,'repeat')};
 const H=(i)=>hash(i*7.13+s*31.7);
 const grass=pat(256,256,(c,w,h)=>{c.fillStyle=T.g;c.fillRect(0,0,w,h);
  for(let i=0;i<46;i++){c.fillStyle=H(i)>.5?shade(T.g,-.12):shade(T.g,.12);c.globalAlpha=.45;c.beginPath();c.ellipse(H(i+1)*w,H(i+2)*h,8+H(i+3)*26,4+H(i+4)*7,0,0,7);c.fill();c.globalAlpha=1}
  c.lineWidth=2;c.lineCap='round';
  for(let i=0;i<26;i++){const x=H(i+40)*w,y=H(i+41)*h,q=H(i+42);
   if(s%10===0){c.strokeStyle=q>.5?'#2e6a3a':'#6ac87a';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+6,y-4,x+12,y-2);c.stroke()}
   else if(s%10===1){c.strokeStyle='rgba(180,160,200,.55)';c.lineWidth=1.4;c.beginPath();for(let k=0;k<6;k++){const a=k/6*6.283;c.lineTo(x+Math.cos(a)*14,y+Math.sin(a)*9)}c.closePath();c.stroke()}
   else if(s%10===2){c.fillStyle=q>.5?'#c8c8b8':'#7a8a6a';c.beginPath();c.ellipse(x,y,3+q*4,2+q*2,0,0,7);c.fill()}
   else if(s%10===3){c.fillStyle='rgba(255,240,160,.7)';c.fillRect(x,y,2,2);c.strokeStyle='rgba(120,60,10,.35)';c.beginPath();c.moveTo(x-10,y+4);c.quadraticCurveTo(x,y,x+10,y+4);c.stroke()}
   else if(s%10===4){if(q>.6){c.fillStyle='#3a8a5a';c.beginPath();c.arc(x,y,9,.3,6);c.lineTo(x,y);c.fill()}else{c.fillStyle='rgba(255,200,240,.5)';c.fillRect(x,y,2,2)}}
   else if(s%10===5){c.strokeStyle='rgba(60,15,5,.45)';c.lineWidth=1.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+(q-.5)*30,y+10);c.lineTo(x+(q-.5)*40+8,y+16);c.stroke()}
   else if(s%10===6){c.fillStyle=q>.5?'rgba(140,255,220,.7)':'rgba(150,180,230,.6)';c.fillRect(x,y,2,2);c.strokeStyle='rgba(150,170,220,.35)';c.beginPath();c.moveTo(x,y+6);c.lineTo(x+16,y+4);c.stroke()}
   else if(s%10===7){c.fillStyle=q>.7?'#c8ff5a':'rgba(10,30,10,.5)';c.beginPath();c.arc(x,y,q>.7?1.6:5,0,7);c.fill()}
   else if(s%10===8){c.fillStyle=['#ffb8d8','#b8e8ff','#fff0a8','#c8ffb8'][i%4];c.globalAlpha=.6;c.fillRect(x,y,3,3);c.globalAlpha=1}
   else{c.strokeStyle=q>.5?'rgba(255,90,40,.55)':'rgba(255,90,240,.35)';c.lineWidth=1.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+10,y+(q-.5)*12);c.lineTo(x+20,y+6);c.stroke()}}});
 const dirt=pat(256,256,(c,w,h)=>{c.fillStyle=T.p;c.fillRect(0,0,w,h);const ln=shade(T.p,-.3);c.strokeStyle=ln;c.lineWidth=2;
  if(s%10===4||s%10===7){for(let y=0;y<h;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();for(let x=(y/32%2)*64;x<w;x+=128){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+32);c.stroke()}
    c.fillStyle=shade(T.p,.12);for(let x=0;x<w;x+=37)c.fillRect(x+H(x+y)*20,y+8,14,2)}}
  else if(s%10===1||s%10===8){for(let x=0;x<w;x+=64)for(let y=0;y<h;y+=64){c.strokeRect(x+2,y+2,60,60);if(s%10===8){c.strokeStyle='rgba(220,180,60,.6)';c.strokeRect(x+8,y+8,48,48);c.strokeStyle=ln}}}
  else if(s%10===9){for(let y=0;y<h+40;y+=36)for(let x=((y/36)%2)*32;x<w+40;x+=64){c.beginPath();for(let k=0;k<6;k++){const a=k/6*6.283;c.lineTo(x+Math.cos(a)*30,y+Math.sin(a)*18)}c.closePath();c.stroke();c.fillStyle='rgba(255,90,240,.12)';c.fill()}}
  else{for(let i=0;i<22;i++){const x=H(i+90)*w,y=H(i+91)*h,r=16+H(i+92)*22;c.fillStyle=shade(T.p,(H(i+93)-.5)*.16);c.beginPath();c.ellipse(x,y,r,r*.6,0,0,7);c.fill();c.stroke()}}
  for(let i=0;i<30;i++){c.fillStyle=shade(T.p,-.2);c.fillRect(H(i+200)*w,H(i+201)*h,2,2)}});
 const stone=pat(256,256,(c,w,h)=>{const base=s%10===9?'#3a3050':s%10===7?'#6a5a44':T.p;c.fillStyle=shade(base,-.42);c.fillRect(0,0,w,h);c.strokeStyle=shade(base,-.62);c.lineWidth=2;
  let i=0;for(let y=-10;y<h+20;y+=26)for(let x=-10+(Math.round(y/26)%2)*18;x<w+20;x+=0){const q=hash(i*1.37+s),q2=hash(i*2.11+s+5),rw=14+q*12,rh=9+q2*5;i++;const cx=x+rw,cy=y+(q2-.5)*6;
   for(const ox of [0,-w,w])for(const oy of [0,-h,h]){c.fillStyle=shade(base,(q-.55)*.32);c.beginPath();c.ellipse(cx+ox,cy+oy,rw,rh,(q-.5)*.4,0,7);c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.16)';c.beginPath();c.ellipse(cx+ox-rw*.3,cy+oy-rh*.35,rw*.4,rh*.25,0,0,7);c.fill()}
   if(q>.9){c.fillStyle=T.c;c.globalAlpha=.55;c.beginPath();c.arc(cx,cy,2.5,0,7);c.fill();c.globalAlpha=1}x+=rw*2+3}});
 return{grass,dirt,stone}}

// ---- tường rừng phía sau sân (trong suốt phía trên để thấy ảnh nền) ----
const _buildTWHN=buildTreeWall;
buildTreeWall=function(dk){if(typeof dk==='string'&&dk.startsWith('hn')){const w=1920,h=260;const o=document.createElement('canvas');o.width=w;o.height=h;hnWall(o.getContext('2d'),w,h,+dk.slice(2));TWALLS[dk]=o;return}return _buildTWHN(dk)};
function hnWall(c,w,h,s){const T=HNP[s];const H=i=>hash(i*3.71+s*17.3);c.lineJoin='round';c.lineCap='round';
 const wrap=(x,fn)=>{for(const ox of [-w,0,w]){const X=x+ox;if(X>-260&&X<w+260)fn(X)}};
 for(const pass of [0,1]){const n=pass?22:30;c.globalAlpha=pass?1:.55;
  for(let i=0;i<n;i++){const x=H(i+pass*100)*w,hh=(pass?90:120)+H(i+pass*100+1)*(pass?110:110),sc=pass?1:.8;
   wrap(x,X=>{c.save();c.translate(X,236);c.scale(sc,sc);hnWallPiece(c,s,hh,i+pass*50,T);c.restore()})}}
 c.globalAlpha=1;const g=c.createLinearGradient(0,220,0,h);g.addColorStop(0,shade(T.g,-.25));g.addColorStop(1,T.g);c.fillStyle=g;c.strokeStyle=OL;c.lineWidth=3;
 c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=24)c.lineTo(x,234+Math.sin(x*.04+s)*5+H(x)*6);c.lineTo(w,h);c.closePath();c.fill();c.stroke()}
function hnWallPiece(c,s,hh,v,T){const H=i=>hash(i*5.3+v*1.7+s);c.strokeStyle=OL;c.lineWidth=2.5;
 switch(s%10){
 case 0:{for(let j=0;j<3;j++){const x=(j-1)*14,hj=hh*(.7+H(j)*.4);c.fillStyle=j%2?'#4a9a4a':'#5ab85a';c.beginPath();c.rect(x-5,-hj,10,hj);c.fill();c.stroke();for(let y=-24;y>-hj;y-=26){c.beginPath();c.moveTo(x-5,y);c.lineTo(x+5,y);c.stroke()}
   for(let l=0;l<3;l++){c.fillStyle=l%2?'#7ad87a':'#3e8a4a';c.save();c.translate(x,-hj+10+l*18);c.rotate((l%2?1:-1)*.9);c.beginPath();c.ellipse(14,0,16,4,0,0,7);c.fill();c.stroke();c.restore()}}break}
 case 1:{for(let j=0;j<3;j++){const x=(j-1)*16,hj=hh*(.5+H(j)*.6),wj=10+H(j+3)*8;c.fillStyle=j===1?'#ffffff':j?'#f0e0f0':'#e0d8f0';c.beginPath();c.moveTo(x-wj,0);c.lineTo(x-wj*.8,-hj*.8);c.lineTo(x,-hj);c.lineTo(x+wj*.8,-hj*.8);c.lineTo(x+wj,0);c.closePath();c.fill();c.stroke();
   c.fillStyle='rgba(255,180,220,.35)';c.beginPath();c.moveTo(x,-hj);c.lineTo(x+wj*.8,-hj*.8);c.lineTo(x+wj,0);c.lineTo(x,0);c.closePath();c.fill()}break}
 case 2:{const wj=34+H(1)*24;c.fillStyle='#9a9a8a';c.beginPath();c.moveTo(-wj,0);c.quadraticCurveTo(-wj*1.1,-hh*.6,-wj*.6,-hh);c.quadraticCurveTo(0,-hh*1.12,wj*.6,-hh*.96);c.quadraticCurveTo(wj*1.1,-hh*.5,wj,0);c.closePath();c.fill();c.stroke();
   c.strokeStyle='rgba(40,40,30,.4)';c.lineWidth=2;for(let l=1;l<4;l++){c.beginPath();c.moveTo(-wj*.5+l*8,-hh*.9);c.lineTo(-wj*.4+l*10,-hh*.2);c.stroke()}
   c.fillStyle='#4a8a4a';c.strokeStyle=OL;c.lineWidth=2.5;c.beginPath();c.ellipse(0,-hh,wj*.7,12,0,Math.PI,0);c.fill();c.stroke();c.beginPath();c.arc(-wj*.2,-hh-12,10,0,7);c.arc(wj*.2,-hh-10,12,0,7);c.fill();c.stroke();break}
 case 3:{c.save();c.globalCompositeOperation='lighter';glow(c,0,-hh*.5,60,'rgba(255,170,60,1)',.18);c.restore();c.fillStyle='#e89a3a';c.beginPath();c.moveTo(-16,0);c.lineTo(-12,-hh*.85);c.lineTo(0,-hh);c.lineTo(14,-hh*.8);c.lineTo(18,0);c.closePath();c.fill();c.stroke();
   c.fillStyle='rgba(255,230,150,.55)';c.beginPath();c.moveTo(-8,-6);c.lineTo(-6,-hh*.8);c.lineTo(0,-hh*.9);c.lineTo(-2,-6);c.closePath();c.fill();c.fillStyle='rgba(80,30,0,.5)';c.beginPath();c.ellipse(4,-hh*.45,5,8,.4,0,7);c.fill();break}
 case 4:{for(let j=0;j<5;j++){const x=(j-2)*8,hj=hh*(.4+H(j)*.4);c.strokeStyle='#2e5a3a';c.lineWidth=3;c.beginPath();c.moveTo(x,0);c.quadraticCurveTo(x+(H(j+2)-.5)*20,-hj*.5,x+(H(j+4)-.5)*14,-hj);c.stroke()}
   c.fillStyle='#3a8a5a';c.strokeStyle=OL;c.lineWidth=2;c.beginPath();c.ellipse(-14,-hh*.38,20,7,-.2,0,7);c.fill();c.stroke();
   c.fillStyle='#ff9ad8';c.beginPath();c.ellipse(10,-hh*.62,7,10,0,0,7);c.fill();c.stroke();
   if(v%2){const ly=-hh-30-H(9)*40;c.save();c.globalCompositeOperation='lighter';glow(c,0,ly,22,'rgba(255,200,120,1)',.5);c.restore();c.fillStyle='#ffcf6a';c.fillRect(-5,ly-7,10,14);c.strokeRect(-5,ly-7,10,14)}break}
 case 5:{if(v%3===0){c.strokeStyle='#f4ead8';c.lineWidth=7;for(let j=0;j<4;j++){c.beginPath();c.moveTo(-30+j*20,0);c.quadraticCurveTo(-40+j*20,-hh*.9,10+j*12,-hh*.8);c.stroke()}c.strokeStyle=OL;c.lineWidth=1.5;for(let j=0;j<4;j++){c.beginPath();c.moveTo(-30+j*20,0);c.quadraticCurveTo(-40+j*20,-hh*.9,10+j*12,-hh*.8);c.stroke()}}
   else{const wj=40+H(1)*30;c.fillStyle='#a8502a';c.beginPath();c.moveTo(-wj,0);c.lineTo(-wj*.8,-hh*.8);c.lineTo(-wj*.5,-hh);c.lineTo(wj*.6,-hh);c.lineTo(wj*.8,-hh*.75);c.lineTo(wj,0);c.closePath();c.fill();c.stroke();
    c.strokeStyle='rgba(60,15,5,.45)';c.lineWidth=2;for(let l=1;l<4;l++){c.beginPath();c.moveTo(-wj*.8,-hh*l/4);c.lineTo(wj*.8,-hh*l/4+3);c.stroke()}}break}
 case 6:{if(v%2){c.fillStyle='#f4f4f0';c.beginPath();c.rect(-6,-hh,12,hh);c.fill();c.stroke();c.fillStyle='#2a2a2a';for(let y=-20;y>-hh;y-=22)c.fillRect(-6,y,7,3);
    c.fillStyle='rgba(140,255,220,.55)';c.beginPath();c.arc(0,-hh,24,0,7);c.fill();c.stroke()}
   else{c.fillStyle='#2a4a5a';for(let l=0;l<4;l++){const y=-hh+l*hh*.22,ww=12+l*9;c.beginPath();c.moveTo(0,y-14);c.lineTo(ww,y+hh*.2);c.lineTo(-ww,y+hh*.2);c.closePath();c.fill();c.stroke();c.fillStyle='#ffffff';c.beginPath();c.moveTo(0,y-14);c.lineTo(ww*.6,y+4);c.lineTo(-ww*.6,y+4);c.closePath();c.fill();c.fillStyle='#2a4a5a'}
    c.fillStyle='#4a3a2a';c.fillRect(-4,-hh*.15,8,hh*.15)}break}
 case 7:{c.fillStyle='#3a2a1e';for(let j=0;j<4;j++){c.beginPath();c.moveTo(-6,-hh*.4);c.quadraticCurveTo(-30+j*20,-hh*.2,-36+j*24,0);c.lineTo(-30+j*24,0);c.quadraticCurveTo(-20+j*18,-hh*.18,4,-hh*.36);c.closePath();c.fill();c.stroke()}
   c.beginPath();c.rect(-7,-hh,14,hh*.62);c.fill();c.stroke();c.fillStyle='#1e3a24';c.beginPath();c.ellipse(0,-hh,46,24,0,0,7);c.fill();c.stroke();c.fillStyle='#2e5a2e';c.beginPath();c.ellipse(-10,-hh-8,26,14,0,0,7);c.fill();
   c.save();c.globalCompositeOperation='lighter';for(let j=0;j<4;j++){c.fillStyle=j%2?'#c8ff5a':'#5affd8';c.globalAlpha=.8;c.beginPath();c.arc((H(j+20)-.5)*80,-hh*H(j+21),2,0,7);c.fill()}c.restore();break}
 case 8:{const cols=['#ffd8e8','#d8f0ff','#fff4c8','#e8d8ff'];for(let j=0;j<2;j++){const x=(j-.5)*20,hj=hh*(.6+H(j)*.5);c.fillStyle=cols[(v+j)%4];c.beginPath();c.moveTo(x-10,0);c.lineTo(x-8,-hj*.85);c.lineTo(x,-hj);c.lineTo(x+8,-hj*.85);c.lineTo(x+10,0);c.closePath();c.fill();c.stroke();
   c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.moveTo(x-4,-6);c.lineTo(x-3,-hj*.8);c.lineTo(x,-hj*.9);c.closePath();c.fill()}
   if(v%3===0){c.fillStyle='#ffd24a';c.beginPath();c.arc(0,-hh-12,8,0,7);c.fill();c.stroke()}break}
 case 9:{c.fillStyle='#14102a';c.beginPath();c.moveTo(-22,0);c.lineTo(-10,-hh*.7);c.lineTo(-2,-hh);c.lineTo(8,-hh*.6);c.lineTo(22,0);c.closePath();c.fill();c.stroke();
   c.strokeStyle=v%2?'rgba(255,90,40,.9)':'rgba(255,90,240,.9)';c.lineWidth=2;c.beginPath();c.moveTo(-4,-hh*.9);c.lineTo(2,-hh*.6);c.lineTo(-3,-hh*.35);c.lineTo(4,-6);c.stroke();
   if(v%3===0){c.fillStyle='#2a2040';c.strokeStyle=OL;c.lineWidth=2;c.beginPath();c.ellipse(30,-hh-30,16,7,0,0,7);c.fill();c.stroke()}break}}}

// ---- tiền cảnh ----
function hnFront(c,x,y,sc,v,s){c.save();c.translate(x,y);c.scale(sc,sc);c.strokeStyle=OL;c.lineWidth=2.5;c.lineJoin='round';const T=HNP[s];const H=i=>hash(v*.37+i);
 switch(s%10){
 case 0:for(let j=0;j<5;j++){c.save();c.rotate((j-2)*.32);c.fillStyle=j%2?'#2e6a3a':'#4a9a4a';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(12,-40,0,-84);c.quadraticCurveTo(-12,-40,0,0);c.fill();c.stroke();c.restore()}break;
 case 1:case 8:for(let j=0;j<3;j++){const h=40+H(j)*50,x0=(j-1)*22;c.fillStyle=s%10===1?['#ffffff','#f4e0f0','#e8e0ff'][j]:['#ffd8e8','#d8f0ff','#fff4c8'][j];c.beginPath();c.moveTo(x0-12,0);c.lineTo(x0-6,-h);c.lineTo(x0+6,-h*.9);c.lineTo(x0+12,0);c.closePath();c.fill();c.stroke()}break;
 case 2:c.fillStyle='#7a7a6a';c.beginPath();c.moveTo(-50,0);c.quadraticCurveTo(-40,-50,0,-56);c.quadraticCurveTo(44,-48,52,0);c.closePath();c.fill();c.stroke();c.fillStyle='#4a8a4a';c.beginPath();c.ellipse(-6,-50,30,10,0,Math.PI,0);c.fill();c.stroke();break;
 case 3:c.fillStyle='#c87a2a';c.beginPath();c.moveTo(-40,0);c.lineTo(-30,-60);c.lineTo(-6,-80);c.lineTo(20,-50);c.lineTo(40,0);c.closePath();c.fill();c.stroke();c.fillStyle='rgba(255,230,150,.45)';c.beginPath();c.moveTo(-20,-6);c.lineTo(-14,-56);c.lineTo(-4,-66);c.lineTo(-6,-6);c.closePath();c.fill();break;
 case 4:c.fillStyle='#2e6a4a';for(let j=0;j<3;j++){c.beginPath();c.ellipse((j-1)*40,-10-j%2*12,30,10,(j-1)*.2,0,7);c.fill();c.stroke()}c.fillStyle='#ff9ad8';c.beginPath();c.ellipse(10,-36,10,14,0,0,7);c.fill();c.stroke();break;
 case 5:c.strokeStyle='#f4ead8';c.lineWidth=9;c.beginPath();c.moveTo(-50,0);c.quadraticCurveTo(-30,-90,30,-70);c.stroke();c.strokeStyle=OL;c.lineWidth=2;c.stroke();c.fillStyle='#8a3a1a';c.beginPath();c.ellipse(20,-4,40,14,0,Math.PI,0);c.fill();c.stroke();break;
 case 6:c.fillStyle='#ffffff';c.beginPath();c.ellipse(0,0,60,18,0,Math.PI,0);c.fill();c.stroke();c.fillStyle='#2a4a5a';c.beginPath();c.moveTo(-10,-10);c.lineTo(10,-90);c.lineTo(30,-10);c.closePath();c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.moveTo(10,-90);c.lineTo(20,-50);c.lineTo(0,-50);c.closePath();c.fill();break;
 case 7:c.strokeStyle='#3a2a1e';c.lineWidth=8;for(let j=0;j<3;j++){c.beginPath();c.moveTo(-40+j*30,0);c.quadraticCurveTo(-30+j*30,-70,10+j*10,-110);c.stroke()}c.strokeStyle=OL;c.lineWidth=2;c.fillStyle='#1e3a24';c.beginPath();c.ellipse(0,-110,50,18,0,0,7);c.fill();c.stroke();
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='#c8ff5a';c.beginPath();c.arc(20,-60+Math.sin(G.t*2+v)*8,2.5,0,7);c.fill();c.restore();break;
 default:c.fillStyle='#0e0a1e';c.beginPath();c.moveTo(-40,0);c.lineTo(-20,-70);c.lineTo(0,-30);c.lineTo(16,-90);c.lineTo(40,0);c.closePath();c.fill();c.stroke();c.strokeStyle='rgba(255,90,240,.8)';c.lineWidth=2;c.beginPath();c.moveTo(14,-80);c.lineTo(8,-40);c.lineTo(16,-10);c.stroke()}
 c.restore()}

// ---- đạo cụ ----
const _buildPropsHN=buildProps;
buildProps=function(){if(!REG||!REG.hn)return _buildPropsHN();PROPS.length=0;const s=REG.hs,A=(t,x,y,o={})=>PROPS.push({t,x,y,...o});const T=HNP[s];
 A('hn_shrine',980,480,{mid:1,s:1});A('hn_house',330,196,{s:1,v:0});A('hn_house',1480,192,{s:.82,v:1});
 for(const x of [560,760,1200,1420])A('hn_lamp',x,200);A('board',640,200);A('stall',1180,196);
 A('banner',150,198,{col:T.c});A('banner',1560,198,{col:T.c});A('portal',190,500,{mid:0});A('arch',1600,198,{label:REG.zones.field[0]});
 for(let i=0;i<28;i++){const x=1750+hash(i+300+s)*(ARENA[0]-1850);const y=TOP+50+hash(i+310+s)*(BOT-TOP-60);if(y>pathTop(x)-30&&y<pathBot(x)+40)continue;A('btree',x,y,{mid:1,hn:1,hs:s,s:.85+hash(i+320)*.4,v:i,hp:3,max:3,shake:0,fell:0,fallT:0,dir:1,regrow:0})}
 for(let i=0;i<16;i++)A('hn_deco',1750+hash(i+80+s)*4200,TOP+30+hash(i+90+s)*(BOT-TOP-40),{s:.6+hash(i+s)*.5,mid:1,v:i});
 for(let i=0;i<12;i++)A('rock',1750+hash(i+180+s)*4300,TOP+30+hash(i+190)*(BOT-TOP-40),{s:.5+hash(i+7)*.4,mid:1,col:shade(T.a===T.l?T.d:T.a,-.2)});
 A('sign',ARENA[0]-140,198,{txt:'Nguy hiểm!'});for(let i=0;i<6;i++)A('hn_deco',ARENA[0]+40+i*120,TOP+20+hash(i+5)*(BOT-TOP-40),{s:.9+hash(i)*.4,mid:1,v:i+40});
 A('hn_gate',GATE_X,200);
 for(let x=-40;x<WORLD+400;x+=95+hash(x)*90)A('fbush',x,BOT+120+hash(x+2)*10,{s:.8+hash(x+3)*.6,front:1});
 PROPS.sort((a,b)=>a.y-b.y)};
const _drawPropHN=drawProp;
drawProp=function(c,p,t,night){const s=hnS();if(s<0)return _drawPropHN(c,p,t,night);
 switch(p.t){case 'hn_house':return hnHouse(c,p.x,p.y,p.s,t,s,p.v,night);case 'hn_shrine':return hnShrine(c,p.x,p.y,p.s,t,s);case 'hn_lamp':return hnLamp(c,p.x,p.y,t,s,night);
  case 'hn_deco':return hnDeco(c,p.x,p.y,p.s,t,s,p.v);case 'hn_gate':return hnGate(c,p.x,p.y,t,s,!!S['boss'+(REG.id+1)])}return _drawPropHN(c,p,t,night)};
const _drawBTreeHN=drawBTree;drawBTree=function(c,p,t){if(p.hn)return hnTree(c,p,t);return _drawBTreeHN(c,p,t)};

function hnHouse(c,x,y,sc,t,s,v,night){const T=HNP[s];c.save();c.translate(x,y);c.scale(sc,sc);c.strokeStyle=OL;c.lineWidth=2.5;c.lineJoin='round';
 c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(0,4,120,16,0,0,7);c.fill();
 const win=(wx,wy,ww,wh)=>{c.fillStyle=night>.35?'#ffd86a':shade(T.d,.2);c.beginPath();c.rect(wx,wy,ww,wh);c.fill();c.stroke();if(night>.35){c.save();c.globalCompositeOperation='lighter';glow(c,wx+ww/2,wy+wh/2,30,'rgba(255,200,100,1)',.4);c.restore()}};
 const door=(dx,dw,dh)=>{c.fillStyle=shade(T.d,.1);c.beginPath();c.moveTo(dx-dw/2,0);c.lineTo(dx-dw/2,-dh+dw/2);c.arc(dx,-dh+dw/2,dw/2,Math.PI,0);c.lineTo(dx+dw/2,0);c.closePath();c.fill();c.stroke()};
 if(s%10===0){c.fillStyle='#e8dcc0';c.fillRect(-80,-90,160,90);c.strokeRect(-80,-90,160,90);c.fillStyle='#8a2a1e';for(const x0 of [-80,74])c.fillRect(x0,-90,6,90);win(-60,-66,30,24);win(30,-66,30,24);door(0,30,56);
  for(const [yy,ww] of [[-90,110],[-150,80]]){c.fillStyle='#2ea86a';c.beginPath();c.moveTo(-ww,yy+6);c.quadraticCurveTo(-ww*.5,yy-6,-ww*.55,yy-26);c.lineTo(ww*.55,yy-26);c.quadraticCurveTo(ww*.5,yy-6,ww,yy+6);c.quadraticCurveTo(ww+8,yy-4,ww+4,yy-10);c.lineTo(-ww-4,yy-10);c.quadraticCurveTo(-ww-8,yy-4,-ww,yy+6);c.closePath();c.fill();c.stroke();
   c.strokeStyle='rgba(10,60,30,.5)';c.lineWidth=1.5;for(let q=-ww*.5;q<ww*.5;q+=12){c.beginPath();c.moveTo(q,yy-24);c.lineTo(q*1.4,yy+2);c.stroke()}c.strokeStyle=OL;c.lineWidth=2.5}
  c.fillStyle='#e8dcc0';c.fillRect(-46,-140,92,24);c.strokeRect(-46,-140,92,24);c.fillStyle='#ffd24a';c.beginPath();c.arc(0,-182,6,0,7);c.fill();c.stroke();
  c.fillStyle='#c8302a';for(const lx of [-96,96]){c.beginPath();c.ellipse(lx,-74,8,11,0,0,7);c.fill();c.stroke()}}
 else if(s%10===1||s%10===8){const gold=s%10===8;c.fillStyle=gold?'#fffaf0':'#ffffff';c.beginPath();c.rect(-70,-80,140,80);c.fill();c.stroke();c.beginPath();c.moveTo(-60,-80);c.quadraticCurveTo(-60,-150,0,-152);c.quadraticCurveTo(60,-150,60,-80);c.closePath();c.fillStyle=gold?'#ffd24a':'#8ac8ff';c.fill();c.stroke();
  if(gold){c.beginPath();c.moveTo(0,-152);c.lineTo(0,-190);c.stroke();c.fillStyle='#ffd24a';c.beginPath();c.arc(0,-194,6,0,7);c.fill();c.stroke();for(const sx of [-90,90]){c.fillStyle='#fffaf0';c.fillRect(sx-10,-120,20,120);c.strokeRect(sx-10,-120,20,120);c.fillStyle='#ffd24a';c.beginPath();c.moveTo(sx-14,-120);c.lineTo(sx,-150);c.lineTo(sx+14,-120);c.closePath();c.fill();c.stroke()}}
  else{c.fillStyle='#ffffff';c.fillRect(70,-50,46,50);c.strokeRect(70,-50,46,50);c.beginPath();c.moveTo(70,-50);c.quadraticCurveTo(93,-80,116,-50);c.fillStyle='#ff9ac8';c.fill();c.stroke()}
  win(-50,-60,22,26);win(28,-60,22,26);door(0,28,52)}
 else if(s%10===2||s%10===4||s%10===7){const wood=s%10===7?'#5a4030':s%10===4?'#8a5a3a':'#9a7a5a';c.strokeStyle=OL;c.fillStyle=shade(wood,-.2);for(const px of [-64,-20,20,64]){c.fillRect(px-4,-40,8,40);c.strokeRect(px-4,-40,8,40)}
  if(s%10===4){c.fillStyle='rgba(60,120,200,.35)';c.beginPath();c.ellipse(0,2,110,12,0,0,7);c.fill()}if(s%10===7){c.strokeStyle='#3a2a1e';c.lineWidth=6;for(const px of [-80,80]){c.beginPath();c.moveTo(px,0);c.quadraticCurveTo(px*.8,-30,px*.6,-44);c.stroke()}c.strokeStyle=OL;c.lineWidth=2.5}
  c.fillStyle=wood;c.fillRect(-78,-44,156,8);c.strokeRect(-78,-44,156,8);c.fillStyle=shade(wood,.15);c.fillRect(-64,-110,128,66);c.strokeRect(-64,-110,128,66);
  c.strokeStyle='rgba(40,20,10,.4)';c.lineWidth=1.5;for(let yy=-100;yy<-44;yy+=12){c.beginPath();c.moveTo(-64,yy);c.lineTo(64,yy);c.stroke()}c.strokeStyle=OL;c.lineWidth=2.5;
  c.fillStyle=s%10===2?'#6a8a5a':s%10===4?'#c8a05a':'#2e4a2a';c.beginPath();c.moveTo(-90,-104);c.lineTo(0,-168);c.lineTo(90,-104);c.closePath();c.fill();c.stroke();win(-46,-94,24,22);win(22,-94,24,22);
  if(s!==2){c.fillStyle=s%10===4?'#ff8ac8':'#c8ff5a';for(const lx of [-84,84]){c.save();c.globalCompositeOperation='lighter';glow(c,lx,-96,22,s%10===4?'rgba(255,140,200,1)':'rgba(200,255,90,1)',.5);c.restore();c.beginPath();c.ellipse(lx,-96,7,9,0,0,7);c.fill();c.stroke()}}}
 else if(s%10===3){c.fillStyle='#e8a84a';c.beginPath();c.rect(-56,-120,112,120);c.fill();c.stroke();c.fillStyle='rgba(255,240,180,.35)';c.fillRect(-46,-110,20,104);
  c.fillStyle='#ffb03a';c.beginPath();c.moveTo(-66,-120);c.quadraticCurveTo(-60,-190,0,-200);c.quadraticCurveTo(60,-190,66,-120);c.closePath();c.fill();c.stroke();c.fillStyle='rgba(80,30,0,.4)';c.beginPath();c.ellipse(14,-160,8,12,.4,0,7);c.fill();
  win(-34,-96,22,28);win(12,-96,22,28);door(0,30,54)}
 else if(s%10===5||s%10===9){const dark=s%10===9;c.fillStyle=dark?(v%2?'#2a1e4a':'#3a1a3a'):'#c8a078';c.beginPath();c.moveTo(-110,0);c.lineTo(0,-150);c.lineTo(110,0);c.closePath();c.fill();c.stroke();
  c.fillStyle=dark?'#14082a':'#5a2a14';c.beginPath();c.moveTo(-24,0);c.lineTo(0,-60);c.lineTo(24,0);c.closePath();c.fill();c.stroke();
  if(dark){c.save();c.globalCompositeOperation='lighter';glow(c,0,-30,40,'rgba(255,90,240,1)',.5);c.restore();c.strokeStyle='#ff5af0';c.lineWidth=2;for(let q=0;q<3;q++){c.beginPath();c.arc(-50+q*50,-50,6,0,7);c.stroke()}}
  else{c.strokeStyle='#f4ead8';c.lineWidth=7;for(const sx of [-1,1]){c.beginPath();c.moveTo(sx*90,0);c.quadraticCurveTo(sx*40,-150,sx*-10,-170);c.stroke()}c.strokeStyle=OL;c.lineWidth=1.6;for(const sx of [-1,1]){c.beginPath();c.moveTo(sx*90,0);c.quadraticCurveTo(sx*40,-150,sx*-10,-170);c.stroke()}}}
 else{c.fillStyle='#6a4a2e';c.beginPath();c.rect(-80,-86,160,86);c.fill();c.stroke();c.strokeStyle='rgba(30,15,5,.5)';c.lineWidth=2;for(let yy=-78;yy<0;yy+=12){c.beginPath();c.moveTo(-80,yy);c.lineTo(80,yy);c.stroke()}c.strokeStyle=OL;c.lineWidth=2.5;
  c.fillStyle='#3a5a9a';c.beginPath();c.moveTo(-100,-80);c.lineTo(0,-150);c.lineTo(100,-80);c.closePath();c.fill();c.stroke();c.fillStyle='#ffffff';c.beginPath();c.moveTo(-100,-80);c.lineTo(0,-150);c.lineTo(100,-80);c.lineTo(80,-78);c.lineTo(0,-136);c.lineTo(-80,-78);c.closePath();c.fill();c.stroke();
  c.fillStyle='#5a4a40';c.fillRect(40,-170,16,40);c.strokeRect(40,-170,16,40);win(-56,-64,26,24);win(30,-64,26,24);door(0,28,56)}
 c.restore()}
function hnLamp(c,x,y,t,s,night){const T=HNP[s];c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=2.2;c.fillStyle=shade(T.d,.15);c.fillRect(-3,-70,6,70);c.strokeRect(-3,-70,6,70);
 const col=[ '#c8302a','#8ac8ff','#ffd8a8','#ffb03a','#ff8ac8','#ffb84a','#8affd8','#c8ff5a','#ffe86a','#ff5af0'][s]||HN[s].tint;
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-80,night>.35?44:26,col,night>.35?.6:.3);c.restore();
 c.fillStyle=col;if(s%10===0||s%10===4){c.beginPath();c.ellipse(0,-80,10,13,0,0,7);c.fill();c.stroke();c.fillStyle=OL;c.fillRect(-4,-95,8,3);c.fillRect(-4,-67,8,3)}
 else if(s%10===1||s%10===6||s%10===8){c.beginPath();c.moveTo(0,-98);c.lineTo(9,-80);c.lineTo(0,-64);c.lineTo(-9,-80);c.closePath();c.fill();c.stroke()}
 else{c.beginPath();c.rect(-8,-92,16,22);c.fill();c.stroke();c.fillStyle=shade(T.d,.15);c.beginPath();c.moveTo(-11,-92);c.lineTo(0,-102);c.lineTo(11,-92);c.closePath();c.fill();c.stroke()}c.restore()}
function hnShrine(c,x,y,sc,t,s){const T=HNP[s];c.save();c.translate(x,y);c.scale(sc,sc);c.strokeStyle=OL;c.lineWidth=2.5;c.lineJoin='round';
 c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(0,4,70,16,0,0,7);c.fill();
 c.fillStyle=shade(T.p,-.15);c.beginPath();c.ellipse(0,0,64,16,0,0,7);c.fill();c.stroke();c.fillStyle=T.p;c.beginPath();c.ellipse(0,-6,54,12,0,0,7);c.fill();c.stroke();
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-80,80,A2rgb(HN[s].tint),.35+.1*Math.sin(t*2));c.restore();
 c.translate(0,-10+Math.sin(t*1.5)*3);hnDecoShape(c,s,1.7,t,0);c.restore()}
const A2rgb=h=>{const n=parseInt(h.slice(1),16);return`rgba(${n>>16&255},${n>>8&255},${n&255},1)`};
function hnDeco(c,x,y,sc,t,s,v){c.save();c.translate(x,y);c.scale(sc,sc);c.strokeStyle=OL;c.lineWidth=2.4;c.lineJoin='round';c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(0,2,30,8,0,0,7);c.fill();hnDecoShape(c,s,1,t,v);c.restore()}
function hnDecoShape(c,s,k,t,v){c.scale(k,k);switch(s%10){
 case 0:c.fillStyle='#9aa8a0';c.fillRect(-12,-16,24,16);c.strokeRect(-12,-16,24,16);c.fillStyle='#b8c8c0';c.fillRect(-8,-36,16,20);c.strokeRect(-8,-36,16,20);c.save();c.globalCompositeOperation='lighter';glow(c,0,-28,18,'rgba(120,255,170,1)',.6);c.restore();
  c.fillStyle='#2ea86a';c.beginPath();c.moveTo(-18,-36);c.lineTo(0,-50);c.lineTo(18,-36);c.closePath();c.fill();c.stroke();break;
 case 1:for(let j=0;j<3;j++){const h=18+j*8;c.fillStyle=j===1?'#ffffff':'#f4e0f0';c.beginPath();c.moveTo(-14+j*9,0);c.lineTo(-10+j*9,-h);c.lineTo(-4+j*9,-h-6);c.lineTo(0+j*9,0);c.closePath();c.fill();c.stroke()}break;
 case 2:c.fillStyle='#8a8a7a';c.beginPath();c.moveTo(-24,0);c.quadraticCurveTo(-24,-30,0,-32);c.quadraticCurveTo(24,-30,24,0);c.closePath();c.fill();c.stroke();c.fillStyle='#4a8a4a';c.beginPath();c.ellipse(-4,-28,16,6,0,Math.PI,0);c.fill();c.stroke();c.fillStyle='#ffd8a8';c.beginPath();c.arc(10,-30,3,0,7);c.fill();break;
 case 3:c.save();c.globalCompositeOperation='lighter';glow(c,0,-16,30,'rgba(255,170,60,1)',.45);c.restore();c.fillStyle='#ffb03a';c.beginPath();c.moveTo(-16,0);c.lineTo(-12,-24);c.lineTo(2,-34);c.lineTo(16,-18);c.lineTo(14,0);c.closePath();c.fill();c.stroke();c.fillStyle='rgba(80,30,0,.55)';c.beginPath();c.ellipse(0,-16,5,3,.5,0,7);c.fill();break;
 case 4:{const b=Math.sin(t*2+v)*3;c.fillStyle='#2e6a4a';c.beginPath();c.ellipse(0,b,22,7,0,0,7);c.fill();c.stroke();for(let j=0;j<6;j++){c.save();c.translate(0,-6+b);c.rotate((j-2.5)*.4);c.fillStyle=j%2?'#ff9ad8':'#ffc8e8';c.beginPath();c.ellipse(0,-10,5,12,0,0,7);c.fill();c.stroke();c.restore()}
  c.save();c.globalCompositeOperation='lighter';glow(c,0,-14+b,20,'rgba(255,210,120,1)',.6);c.restore();break}
 case 5:c.fillStyle='#f4ead8';c.beginPath();c.ellipse(0,-14,18,14,0,0,7);c.fill();c.stroke();c.fillStyle='#3a1206';c.beginPath();c.ellipse(-7,-16,4,5,0,0,7);c.ellipse(7,-16,4,5,0,0,7);c.fill();c.fillStyle='#f4ead8';c.beginPath();c.rect(-10,-4,20,6);c.fill();c.stroke();
  c.strokeStyle='#f4ead8';c.lineWidth=4;c.beginPath();c.moveTo(14,-22);c.quadraticCurveTo(30,-34,26,-44);c.stroke();break;
 case 6:c.save();c.globalCompositeOperation='lighter';glow(c,0,-16,26,'rgba(140,255,220,1)',.45);c.restore();for(let j=0;j<3;j++){c.fillStyle=j===1?'#d8fff4':'#9adcff';c.beginPath();c.moveTo(-12+j*10,0);c.lineTo(-8+j*10,-20-j%2*10);c.lineTo(-2+j*10,0);c.closePath();c.fill();c.stroke()}break;
 case 7:c.save();c.globalCompositeOperation='lighter';glow(c,0,-16,26,'rgba(200,255,90,1)',.45);c.restore();for(let j=0;j<3;j++){const x=(j-1)*12,h=12+j%2*12;c.fillStyle='#e8e0c8';c.fillRect(x-2,-h,4,h);c.strokeRect(x-2,-h,4,h);c.fillStyle=j%2?'#5affd8':'#c8ff5a';c.beginPath();c.ellipse(x,-h,8,5,0,Math.PI,0);c.fill();c.stroke()}break;
 case 8:{const b=Math.sin(t*1.6+v)*4;c.save();c.globalCompositeOperation='lighter';glow(c,0,-26+b,26,'rgba(255,230,160,1)',.4);c.restore();c.fillStyle=['#ffd8e8','#d8f0ff','#fff4c8'][v%3];c.beginPath();c.moveTo(0,-46+b);c.lineTo(10,-26+b);c.lineTo(0,-8+b);c.lineTo(-10,-26+b);c.closePath();c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.moveTo(0,-44+b);c.lineTo(-8,-26+b);c.lineTo(0,-26+b);c.closePath();c.fill();break}
 default:c.fillStyle='#14102a';c.beginPath();c.moveTo(-20,0);c.lineTo(-14,-18);c.lineTo(0,-26);c.lineTo(16,-16);c.lineTo(20,0);c.closePath();c.fill();c.stroke();c.strokeStyle=v%2?'#ff5a2a':'#ff5af0';c.lineWidth=2;c.beginPath();c.moveTo(-10,-14);c.lineTo(0,-8);c.lineTo(8,-18);c.stroke();
  c.save();c.globalCompositeOperation='lighter';glow(c,0,-12,22,v%2?'rgba(255,90,40,1)':'rgba(255,90,240,1)',.35+.2*Math.sin(t*3+v));c.restore()}}
// cây/khối đánh gãy được, mỗi vùng một kiểu
function hnTree(c,p,t){if(p.dead&&!p.fell)return;const s=p.hs,T=HNP[s],sc=p.s,sh=p.shake>0?Math.sin(t*70)*p.shake*14:0;c.save();c.translate(p.x,p.y);c.strokeStyle=OL;c.lineWidth=2.5;c.lineJoin='round';
 c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(6*sc,2,38*sc,11*sc,0,0,7);c.fill();
 if(!p.fell){const behind=P&&!P.hidden&&P.y<p.y-4&&P.y>p.y-150*sc&&Math.abs(P.x-p.x)<56*sc;c.translate(sh,0);c.globalAlpha=behind?.45:1;c.scale(sc,sc);hnTreeShape(c,s,t,p.v)}
 else{const k=Math.min(1,p.fallT/.8),fa=p.fallT<2?1:Math.max(0,1-(p.fallT-2));if(fa>0){c.globalAlpha*=fa;c.lineWidth=2;const cols=[T.a,T.c,T.l,T.gc[0]];
  for(let i=0;i<8;i++){const a=hash(p.v*3+i)*6.28,d=k*(30+hash(i)*50)*sc;c.save();c.translate(Math.cos(a)*d,-50*sc-Math.sin(a)*d*.5+k*40*sc);c.rotate(a+k*3);c.fillStyle=cols[i%4];c.beginPath();c.moveTo(-7*sc,0);c.lineTo(0,-9*sc);c.lineTo(7*sc,0);c.lineTo(0,9*sc);c.closePath();c.fill();c.stroke();c.restore()}}}
 c.restore()}
function hnTreeShape(c,s,t,v){const H=i=>hash(v*1.3+i);const sw=Math.sin(t*1.3+v)*3;
 switch(s%10){
 case 0:for(let j=0;j<4;j++){const x=(j-1.5)*12,h=110+H(j)*60;c.fillStyle=j%2?'#4a9a4a':'#62bc5e';c.beginPath();c.moveTo(x-5,0);c.lineTo(x-4+sw*.3,-h);c.lineTo(x+4+sw*.3,-h);c.lineTo(x+5,0);c.closePath();c.fill();c.stroke();
   for(let y=-26;y>-h;y-=28){c.beginPath();c.moveTo(x-5,y);c.lineTo(x+5,y);c.stroke()}for(let l=0;l<3;l++){c.save();c.translate(x+sw*.3,-h+12+l*16);c.rotate((l+j)%2?.8:-.9);c.fillStyle=l%2?'#8ae08a':'#3e8a4a';c.beginPath();c.ellipse(15,0,17,4.5,0,0,7);c.fill();c.stroke();c.restore()}}break;
 case 1:case 8:{const cols=s%10===1?['#ffffff','#f4e0f0','#e8e0ff']:['#ffd8e8','#d8f0ff','#fff4c8','#e8d8ff'];c.save();c.globalCompositeOperation='lighter';glow(c,0,-60,60,s%10===1?'rgba(255,200,230,1)':'rgba(220,200,255,1)',.25);c.restore();
  for(let j=0;j<4;j++){const x=(j-1.5)*16,h=60+H(j)*80,w=10+H(j+4)*6,lean=(j-1.5)*.08;c.save();c.rotate(lean);c.fillStyle=cols[j%cols.length];c.beginPath();c.moveTo(x-w,0);c.lineTo(x-w*.8,-h*.82);c.lineTo(x,-h);c.lineTo(x+w*.8,-h*.82);c.lineTo(x+w,0);c.closePath();c.fill();c.stroke();
   c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.moveTo(x-w*.5,-4);c.lineTo(x-w*.4,-h*.8);c.lineTo(x,-h*.95);c.closePath();c.fill();c.restore()}break}
 case 2:{const h=120+H(1)*40;c.fillStyle='#9a9a8a';c.beginPath();c.moveTo(-26,0);c.quadraticCurveTo(-30,-h*.6,-18,-h);c.quadraticCurveTo(0,-h-10,18,-h*.95);c.quadraticCurveTo(30,-h*.5,26,0);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(40,40,30,.35)';c.lineWidth=2;for(let l=1;l<4;l++){c.beginPath();c.moveTo(-14+l*7,-h*.9);c.lineTo(-12+l*8,-10);c.stroke()}c.strokeStyle=OL;c.lineWidth=2.5;
  c.fillStyle='#4a8a4a';c.beginPath();c.arc(-8,-h-6,13,0,7);c.arc(10,-h-2,15,0,7);c.fill();c.stroke();c.fillStyle='#6a4a2e';c.fillRect(-2,-h-30+sw,4,24);c.fillStyle='#5aa85a';c.beginPath();c.arc(0,-h-34+sw,12,0,7);c.fill();c.stroke();break}
 case 3:{const h=110+H(1)*50;c.save();c.globalCompositeOperation='lighter';glow(c,0,-h*.5,60,'rgba(255,170,60,1)',.3);c.restore();c.fillStyle='rgba(232,154,58,.92)';c.beginPath();c.moveTo(-22,0);c.lineTo(-18,-h*.8);c.lineTo(0,-h);c.lineTo(18,-h*.82);c.lineTo(22,0);c.closePath();c.fill();c.stroke();
  c.fillStyle='rgba(255,240,180,.5)';c.beginPath();c.moveTo(-12,-6);c.lineTo(-10,-h*.78);c.lineTo(-2,-h*.9);c.lineTo(-4,-6);c.closePath();c.fill();
  c.fillStyle='rgba(60,20,0,.6)';c.save();c.translate(4,-h*.45);c.rotate(.4);c.beginPath();c.ellipse(0,0,6,10,0,0,7);c.fill();c.strokeStyle='rgba(60,20,0,.6)';c.lineWidth=1.4;for(let l=-1;l<=1;l++){c.beginPath();c.moveTo(-6,l*5);c.lineTo(-13,l*7);c.moveTo(6,l*5);c.lineTo(13,l*7);c.stroke()}c.restore();break}
 case 4:{const h=100+H(1)*50;c.fillStyle='#2e6a4a';c.beginPath();c.ellipse(0,-2,30,8,0,0,7);c.fill();c.stroke();c.strokeStyle='#2e5a3a';c.lineWidth=5;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(10+sw,-h*.5,sw,-h);c.stroke();c.strokeStyle=OL;c.lineWidth=2.5;
  c.save();c.globalCompositeOperation='lighter';glow(c,sw,-h-14,44,'rgba(255,150,220,1)',.5+.15*Math.sin(t*2+v));c.restore();c.save();c.translate(sw,-h);for(let j=0;j<5;j++){c.save();c.rotate((j-2)*.35);c.fillStyle=j%2?'#ff9ad8':'#ffc8e8';c.beginPath();c.ellipse(0,-16,8,18,0,0,7);c.fill();c.stroke();c.restore()}c.fillStyle='#ffe86a';c.beginPath();c.arc(0,-8,5,0,7);c.fill();c.stroke();c.restore();
  c.fillStyle='#3a8a5a';c.beginPath();c.ellipse(-16,-h*.45,16,6,-.4,0,7);c.fill();c.stroke();break}
 case 5:{const h=110+H(1)*40;c.lineCap='round';for(let j=0;j<3;j++){const x=(j-1)*20;c.strokeStyle=OL;c.lineWidth=11;c.beginPath();c.moveTo(x-14,0);c.quadraticCurveTo(x-24,-h*.8,x+18,-h*(.8+j*.08));c.stroke();c.strokeStyle='#f4ead8';c.lineWidth=7;c.stroke()}
  c.fillStyle='#a8502a';c.strokeStyle=OL;c.lineWidth=2.5;c.beginPath();c.ellipse(0,-2,34,10,0,Math.PI,0);c.fill();c.stroke();break}
 case 6:{const h=130+H(1)*40;c.fillStyle='#f4f4f0';c.beginPath();c.moveTo(-7,0);c.lineTo(-5+sw*.2,-h);c.lineTo(5+sw*.2,-h);c.lineTo(7,0);c.closePath();c.fill();c.stroke();c.fillStyle='#2a2a2a';for(let y=-16;y>-h;y-=20)c.fillRect(-6+(y/20%2)*4,y,6,3);
  c.save();c.globalCompositeOperation='lighter';glow(c,sw,-h,50,'rgba(140,255,220,1)',.3);c.restore();for(let j=0;j<6;j++){const a=j/6*6.283,r=22;c.fillStyle=j%2?'#9adcff':'#d8fff4';c.beginPath();c.moveTo(sw+Math.cos(a)*r*.3,-h-10+Math.sin(a)*r*.3);c.lineTo(sw+Math.cos(a)*r,-h-10+Math.sin(a)*r*.7);c.lineTo(sw+Math.cos(a+.5)*r*.5,-h-10+Math.sin(a+.5)*r*.4);c.closePath();c.fill();c.stroke()}break}
 case 7:{const h=120+H(1)*40;c.fillStyle='#4a3424';for(let j=0;j<4;j++){c.beginPath();c.moveTo(-5,-h*.42);c.quadraticCurveTo(-26+j*16,-h*.2,-32+j*21,0);c.lineTo(-26+j*21,0);c.quadraticCurveTo(-18+j*13,-h*.16,4,-h*.38);c.closePath();c.fill();c.stroke()}
  c.beginPath();c.rect(-7,-h,14,h*.62);c.fill();c.stroke();c.fillStyle='#1e3a24';c.beginPath();c.ellipse(sw,-h,42,22,0,0,7);c.fill();c.stroke();c.fillStyle='#2e5a2e';c.beginPath();c.ellipse(sw-10,-h-8,22,12,0,0,7);c.fill();
  c.strokeStyle='#3a5a2a';c.lineWidth=2;for(let j=0;j<4;j++){c.beginPath();c.moveTo(-30+j*18+sw,-h+12);c.lineTo(-30+j*18+sw,-h+30+H(j)*20);c.stroke()}
  c.save();c.globalCompositeOperation='lighter';for(let j=0;j<5;j++){c.fillStyle=j%2?'#c8ff5a':'#5affd8';c.globalAlpha=.6+.4*Math.sin(t*3+j+v);c.beginPath();c.arc((H(j+20)-.5)*90,-h*(.3+H(j+21)*.7),2.2,0,7);c.fill()}c.restore();break}
 default:{const h=100+H(1)*50,b=Math.sin(t*1.2+v)*5;c.save();c.globalCompositeOperation='lighter';glow(c,0,-h*.5+b,60,v%2?'rgba(255,90,40,1)':'rgba(255,90,240,1)',.3);c.restore();
  c.fillStyle='#14102a';c.beginPath();c.moveTo(-18,-20+b);c.lineTo(-24,-h*.6+b);c.lineTo(-4,-h+b);c.lineTo(20,-h*.7+b);c.lineTo(16,-24+b);c.lineTo(0,-6+b);c.closePath();c.fill();c.stroke();
  c.strokeStyle=v%2?'#ff5a2a':'#ff5af0';c.lineWidth=2.4;c.beginPath();c.moveTo(-4,-h*.9+b);c.lineTo(4,-h*.6+b);c.lineTo(-6,-h*.38+b);c.lineTo(2,-14+b);c.stroke()}}}
// cổng cuối vùng
function hnGate(c,x,y,t,s,open){const T=HNP[s],col=HN[s].tint;c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=3;c.lineJoin='round';
 c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,6,120,18,0,0,7);c.fill();
 const pil=[T.a,T.l,T.a,T.c,T.l,T.a,T.l,T.a,T.l,T.a][s%10],dk=shade(pil,-.25);
 for(const sx of [-1,1]){c.fillStyle=dk;c.fillRect(sx*86-18,-10,36,10);c.strokeRect(sx*86-18,-10,36,10);c.fillStyle=pil;c.beginPath();c.rect(sx*86-13,-230,26,220);c.fill();c.stroke();
  c.fillStyle=shade(pil,.15);c.fillRect(sx*86-9,-220,6,200)}
 c.fillStyle=pil;c.beginPath();if(s%10===0||s%10===4){c.moveTo(-130,-226);c.quadraticCurveTo(0,-250,130,-226);c.lineTo(120,-246);c.quadraticCurveTo(0,-276,-120,-246);c.closePath()}
 else if(s%10===1||s%10===8||s%10===3){c.moveTo(-100,-224);c.quadraticCurveTo(0,-330,100,-224);c.lineTo(80,-224);c.quadraticCurveTo(0,-300,-80,-224);c.closePath()}
 else if(s%10===5){c.lineWidth=14;c.strokeStyle=OL;c.moveTo(-90,-220);c.quadraticCurveTo(0,-320,90,-220);c.stroke();c.strokeStyle='#f4ead8';c.lineWidth=9;c.beginPath();c.moveTo(-90,-220);c.quadraticCurveTo(0,-320,90,-220);c.stroke();c.lineWidth=3;c.strokeStyle=OL;c.beginPath()}
 else{c.moveTo(-110,-224);c.lineTo(-60,-270);c.lineTo(0,-300);c.lineTo(60,-270);c.lineTo(110,-224);c.lineTo(90,-224);c.lineTo(0,-276);c.lineTo(-90,-224);c.closePath()}
 c.fill();c.stroke();
 c.fillStyle=col;c.beginPath();c.arc(0,-250,10,0,7);c.fill();c.stroke();
 c.save();c.beginPath();c.rect(-73,-224,146,224);c.clip();
 if(open){c.globalCompositeOperation='lighter';const g=c.createRadialGradient(0,-110,10,0,-110,120);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.4,A2rgb(col).replace(',1)',',.6)'));g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(-73,-224,146,224);
  for(let i=0;i<14;i++){const a=t*1.4+i*.45,r=20+i*6;c.strokeStyle=A2rgb(col).replace(',1)',','+(.5-i*.03)+')');c.lineWidth=3;c.beginPath();c.arc(0,-110,r,a,a+1.4);c.stroke()}}
 else{c.fillStyle='rgba(10,5,20,.7)';c.fillRect(-73,-224,146,224);c.strokeStyle=A2rgb(col).replace(',1)',',.55)');c.lineWidth=2;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-73,-200+i*44);c.lineTo(73,-180+i*44-Math.sin(t+i)*6);c.stroke()}
  c.fillStyle=col;c.globalAlpha=.6+.3*Math.sin(t*2);c.beginPath();c.arc(0,-110,14,0,7);c.fill()}
 c.restore();c.restore()}
