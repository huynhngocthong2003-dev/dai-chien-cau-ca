'use strict';
// ================= HỆ THỐNG SHOP =================
// Một bảng Cửa Hàng chung (mục Giao Thương · phím M, hoặc nói chuyện với thương nhân / thợ rèn):
//   trái: danh sách cửa hàng · giữa: hàng hoá · phải: chi tiết · dưới: túi tiêu hao và hiệu ứng đang chạy.
// Cửa hàng NPC (Tạp Hoá, Thợ Rèn, Giả Kim, Ma Pháp, Thời Trang) chỉ mua bán khi đứng trong làng/thành.
// Thương Nhân Lưu Động hiện ngẫu nhiên ngoài bãi săn, hàng giới hạn; ban đêm có món riêng, đôi khi là Người Bán Bóng Đêm (mở Shop Bí Ẩn).
// Shop đặc biệt: Danh Vọng (danh vọng vùng), Phụ Bản (Huy Hiệu), Bí Ẩn, Bang Hội (chưa có bang hội → khoá).
// 5 tiền tệ: Vàng, Bạc, Tinh Thạch, Xu Khoá (không giao dịch), Xu Sự Kiện; thêm Huy Hiệu phụ bản.
// Nguyên tắc: NPC không bán trang bị Sử thi trở lên. Đồ mạnh đến từ trùm, chế tạo, nhiệm vụ và chợ người chơi.

const SH_CUR={gold:['Vàng','#ffd166','●'],bac:['Bạc','#dfe6ee','●'],tt:['Tinh Thạch','#7ae8ff','◆'],xk:['Xu Khoá','#ff9ad8','⬢'],ev:['Xu Sự Kiện','#9dff7a','✦'],hh:['Huy Hiệu','#ffb13d','✪']};
const SH={cur:'th',tab:'buy',pg:0,sel:null,ask:null,wt:null,wtT:120,trX:0};
const shDay=()=>{const t=new Date();return t.getFullYear()+'-'+(t.getMonth()+1)+'-'+t.getDate()};
const shWeek=()=>{const t=new Date(),j=new Date(t.getFullYear(),0,1);return t.getFullYear()+'w'+Math.floor(((t-j)/864e5+j.getDay())/7)};
function shS(){if(!S.sh)S.sh={};const s=S.sh;s.c=s.c||{};for(const k of ['bac','tt','xk','ev','hh'])s.c[k]=s.c[k]||0;s.inv=s.inv||{};s.lim=s.lim||{d:'',w:'',m:{}};s.sold=s.sold||{};s.rep=s.rep||{};s.trails=s.trails||{};s.buf=s.buf||{};
 const d=shDay(),w=shWeek();if(s.lim.d!==d){s.lim.d=d;for(const k in s.lim.m)if(k[0]==='d')delete s.lim.m[k];for(const k in s.sold)s.sold[k]=Math.floor(s.sold[k]/2)}
 if(s.lim.w!==w){s.lim.w=w;for(const k in s.lim.m)if(k[0]==='w')delete s.lim.m[k]}return s}
const shU=()=>typeof npU==='function'?npU():2;
// giá theo khu vực: mỗi vùng chênh nhau tối đa ±10%
const shReg=()=>Math.round((1+.1*Math.sin(((typeof REG!=='undefined'&&REG&&REG.id)||0)*1.7+.5))*100)/100;
const shG=u=>Math.max(1,Math.round(shU()*u*shReg()));
const shNight=()=>!!(G.sky&&G.sky.d>.38);
const shTown=()=>G.zone==='village'&&!G.inst&&!G.bt;
const shRepV=()=>shS().rep[(REG&&REG.id)||0]||0;
function shRep(n){const s=shS(),r=(REG&&REG.id)||0;s.rep[r]=(s.rep[r]||0)+n}
const shHas=k=>k==='gold'?S.gold:shS().c[k]||0;
function shPay(p,q){const s=shS();for(const k in p)if(k==='gold')S.gold-=p[k]*q;else s.c[k]-=p[k]*q}
const shPTxt=(p,q=1)=>Object.keys(p).map(k=>`<i style="color:${SH_CUR[k][1]}">${SH_CUR[k][2]} ${fmt(p[k]*q)}</i>`).join(' ');
const shDaySeed=(n)=>{let h=0;for(const ch of shDay()+n)h=(h*31+ch.charCodeAt(0))>>>0;return h};

// ----- hiệu ứng tạm thời (rune, thuốc kháng, đá nguyên tố) -----
const SH_BUF={ru:{n:'Rune'},res:{n:'Kháng Nguyên Tố'},el:{n:'Đá Nguyên Tố'}};
function shBuf(k,n,b,sec){shS().buf[k]={n,b,left:sec};refresh()}
const _deriveSH=derive;derive=function(){const d=_deriveSH();if(!S||!S.sh)return d;const B=S.sh.buf;let a=0,h=0,c=0;
 for(const k in B){const x=B[k];if(!x||x.left<=0||!x.b)continue;a+=x.b.atk||0;h+=x.b.hp||0;c+=x.b.cdr||0}
 if(a)d.atk=Math.round(d.atk*(1+a));if(h)d.hp=Math.round(d.hp*(1+h));if(c)d.cdr=Math.min(.6,(d.cdr||0)+c);return d};
const _hurtPSH=hurtP;hurtP=function(dmg,src){const B=S&&S.sh&&S.sh.buf;if(B&&B.res&&B.res.left>0)dmg*=.85;return _hurtPSH.call(this,dmg,src)};
function shFood(n,b,sec){const N=npS();N.food={n,b,left:sec};refresh()}
function shEli(n,b,sec){const N=npS();N.eli={n,b,left:sec};refresh()}
function shAdd(k,n){const s=shS();s.inv[k]=(s.inv[k]||0)+n}
function shSecretHint(){const L=(typeof SECRETS!=='undefined'?SECRETS:[]).filter(x=>!(S.ev&&S.ev[x.k]));if(!L.length)return'Ngươi đã biết hết mọi bí mật ta có.';const x=L[Math.floor(Math.random()*L.length)];return'Manh mối · '+x.n+': '+x.h+'.'}

// ----- danh sách hàng -----
// p: giá (hàm) · lim ['d'|'w', số lần] · lv cấp tối thiểu · rep danh vọng · night chỉ ban đêm · ok() còn mua được · st cho mua ×5
const SKIN_P=k=>({gold:shG(260)}),AURA_P=k=>({ev:25});
const SH_TRAIL={star:{n:'Vệt Sao',col:['#fff6c0','#c8a0ff']},fire:{n:'Vệt Lửa',col:['#ff8a3a','#ffd27a']},leaf:{n:'Vệt Lá',col:['#9fe8b0','#5ad07a']},ice:{n:'Vệt Băng',col:['#ffffff','#9fe0ff']}};
function shCos(){const c=cxS(),L=[];
 for(const k in SKINS)if(k!=='def'&&!c.skins[k]&&!['jade','shadow','ghost'].includes(k))L.push({k:'sk_'+k,n:'Sắc phục '+SKINS[k].n,ic:'◐',col:'#ffb3d0',d:'Đổi tông màu nhân vật. Chỉ để trang trí.',p:()=>SKIN_P(k),fn:()=>{c.skins[k]=1;c.skin=k}});
 for(const k in AURAS)if(k!=='none'&&!c.auras[k]&&!['firefly','void','star'].includes(k))L.push({k:'au_'+k,n:'Hào quang '+AURAS[k].n,ic:'✧',col:(AURAS[k].col||['#fff'])[0],d:'Hạt sáng quanh người. Chỉ để trang trí.',p:()=>AURA_P(k),fn:()=>{c.auras[k]=1;c.aura=k}});
 for(const k in SH_TRAIL)if(k!=='leaf')L.push({k:'tr_'+k,n:SH_TRAIL[k].n,ic:'〰',col:SH_TRAIL[k].col[0],d:'Hiệu ứng khi di chuyển. Bấm Dùng/Bỏ trong túi bên dưới.',p:()=>({xk:120}),ok:()=>!shS().trails[k],no:'Đã có',fn:()=>{const s=shS();s.trails[k]=1;s.trail=k}});
 return L}
const SH_ITEMS={
 th:()=>[
  {k:'pot',n:'Bình Máu',ic:'✚',col:'#ff6b7a',d:'Hồi ngay 40% máu (phím H).',p:()=>({gold:typeof potPrice==='function'?potPrice():shG(10)}),st:1,fn:()=>{S.pot++}},
  {k:'mp',n:'Bình Năng Lượng',ic:'✚',col:'#6fb6ff',d:'Tự uống khi năng lượng dưới 20%: hồi 50%.',p:()=>({bac:12}),st:1,fn:()=>shAdd('mp',1)},
  {k:'gd',n:'Thuốc Giải',ic:'✚',col:'#9dff7a',d:'Tự dùng khi trúng độc, bị trói hay bị làm chậm.',p:()=>({bac:10}),st:1,fn:()=>shAdd('gd',1)},
  {k:'bm',n:'Bánh Mì Nướng',ic:'◒',col:'#e8b070',d:'+6% máu tối đa · 10 phút (thay món đang ăn).',p:()=>({bac:6}),fn:()=>shFood('Bánh Mì Nướng',{hp:.06},600)},
  {k:'cv',n:'Cuộn Về Làng',ic:'⌂',col:'#ffe08a',d:'Đưa bạn về làng của vùng đang đứng. Dùng trong túi bên dưới.',p:()=>({gold:shG(8)}),st:1,fn:()=>shAdd('cv',1)},
  {k:'gio',n:'Nâng Giỏ Hái Dược',ic:'⚒',col:'#9fe8b0',d:'+1 cấp công cụ thu thập.',p:()=>({gold:npToolCost('gio')}),ok:()=>(npS().tool.gio||0)<10,no:'Tối đa',fn:()=>{const n=npS();n.tool.gio=(n.tool.gio||0)+1}},
  {k:'can',n:'Nâng Cần Câu',ic:'⚒',col:'#6fd0ff',d:'+1 cấp cần câu.',p:()=>({gold:npToolCost('can')}),ok:()=>(npS().tool.can||0)<10,no:'Tối đa',fn:()=>{const n=npS();n.tool.can=(n.tool.can||0)+1}},
  (()=>{const id=missingOf(1)[0];return{k:'eq1',n:id?itemName(id):'Trang bị Thường',ic:'⚔',col:RAR[1].c,d:'Trang bị Thường đúng nghề cho người mới.',p:()=>({gold:id?EQ_PRICE[id[0]]:0}),ok:()=>!!id,no:'Đã đủ bộ',fn:()=>grantItem(id,'Mua ở Tạp Hoá')}})()],
 rr:()=>[
  {k:'cry',n:'Tinh thể Cổng',ic:'◆',col:'#c8a0ff',d:'Đá cường hoá: dùng để nâng cấp và tôi luyện trang bị.',p:()=>({gold:shG(60)}),lim:['d',5],st:1,fn:()=>{S.mat.cry=(S.mat.cry||0)+1}},
  {k:'hon',n:'Tinh Hồn ×10',ic:'❖',col:'#c9a8ff',d:'Nguyên liệu nâng cấp trang bị +4 trở lên.',p:()=>({gold:shG(40)}),lim:['d',5],fn:()=>{S.mat.hon=(S.mat.hon||0)+10}},
  {k:'charm',n:'Bùa Hộ Ấn',ic:'✪',col:'#ffe27a',d:'Giữ nguyên cấp khi nâng cấp thất bại.',p:()=>({tt:12}),lim:['d',1],lv:30,fn:()=>{g3S().charm++}},
  (()=>{const id=missingOf(2)[0];return{k:'eq2',n:id?itemName(id):'Trang bị Hiếm',ic:'⚔',col:RAR[2].c,d:'Trang bị Hiếm đúng nghề. Đồ mạnh hơn phải săn trùm hoặc rèn.',p:()=>({gold:shG(150),tt:4}),lim:['d',1],lv:15,ok:()=>!!id,no:'Đã đủ bộ',fn:()=>grantItem(id,'Mua ở Thợ Rèn')}})(),
  {k:'fg',n:'Tôi luyện trang bị',ic:'⚒',col:'#ffb13d',d:'Dịch vụ: mở lò tôi luyện của thợ rèn.',svc:1,fn:()=>{const sm=G.npcs.find(n=>n.id==='smith');if(!sm){callout('Không có thợ rèn ở đây','#ff9a9a');return}closeSys();ui.openDialog(sm);if(typeof fgMenu==='function')later(.05,fgMenu)}},
  {k:'up',n:'Nâng cấp +15',ic:'⬆',col:'#7ae8ff',d:'Dịch vụ: mở bảng nâng cấp trong Túi Đồ.',svc:1,fn:()=>{closeSys();openSys('gear')}}],
 gk:()=>{const hi=Math.min(HERB.length-1,typeof npHi==='function'?npHi():0),a=shDaySeed('gk')%(hi+1),b=(a+1+shDaySeed('gk2')%Math.max(1,hi))%(hi+1);
  return[
  {k:'xp',n:'Thuốc Kinh Nghiệm',ic:'⚗',col:'#ffd86a',d:'+50% kinh nghiệm · 15 phút (thay cao đang dùng).',p:()=>({tt:3}),lim:['d',2],lv:10,fn:()=>shEli('Thuốc Kinh Nghiệm',{xp:.5},900)},
  {k:'res',n:'Thuốc Kháng Nguyên Tố',ic:'⚗',col:'#7ae8ff',d:'Giảm 15% sát thương nhận vào · 10 phút.',p:()=>({gold:shG(30)}),fn:()=>shBuf('res','Kháng Nguyên Tố',null,600)},
  {k:'pot3',n:'Bình Máu ×3',ic:'✚',col:'#ff6b7a',d:'Bình hồi phục, trả bằng Bạc.',p:()=>({bac:45}),lim:['d',3],fn:()=>{S.pot+=3}},
  ...[...new Set([a,b])].map(i=>({k:'h'+i,n:HERB[i]+' ×3',ic:'❀',col:HERB_C[i],d:'Dược thảo để luyện cao (Nghề Phụ). Hàng hôm nay.',p:()=>({gold:shG(5*(i+1))}),lim:['d',5],fn:()=>{const n=npS();n.h[i]=(n.h[i]||0)+3}}))]},
 mp:()=>{const R=[{k:'ru1',n:'Rune Cuồng Lực',b:{atk:.1},t:'+10% sát thương'},{k:'ru2',n:'Rune Tĩnh Tâm',b:{cdr:.05},t:'−5% hồi chiêu'},{k:'ru3',n:'Rune Kiên Cố',b:{hp:.12},t:'+12% máu'}],sale=R[shDaySeed('mp')%3].k;
  return[...R.map(r=>({k:r.k,n:r.n,ic:'ᚱ',col:'#c8a0ff',sale:r.k===sale,d:r.t+' · 10 phút. Mỗi lúc một rune.',p:()=>({gold:Math.round(shG(40)*(r.k===sale?.8:1))}),fn:()=>shBuf('ru',r.n,r.b,600)})),
  {k:'el',n:'Đá Nguyên Tố',ic:'◈',col:'#ff9a4a',d:'+8% sát thương · 10 phút.',p:()=>({tt:2}),lim:['d',3],fn:()=>shBuf('el','Đá Nguyên Tố',{atk:.08},600)},
  {k:'book',n:'Sách Tu Luyện',ic:'▤',col:'#9fefff',d:'+1 điểm chỉ số.',p:()=>({xk:150}),lim:['w',1],lv:20,ok:()=>S.lv<=200,no:'Sau Lv.200 không dùng được',fn:()=>{S.pts++}},
  {k:'seal',n:'Mảnh Ấn Hừng Đông',ic:'✹',col:'#ffb13d',d:'Nguyên liệu thức tỉnh.',p:()=>({tt:30}),lim:['w',1],lv:60,fn:()=>{S.mat.seal=(S.mat.seal||0)+1}}]},
 tt:()=>shCos(),
 ld:()=>{const w=SH.wt;if(!w)return[];return w.stock.map(x=>{const B=SH_WT[x.k];return{...B,k:x.k,left:x.q,night:B.night}})},
 dv:()=>{const c=cxS();return[
  {k:'dvtt',n:'Tinh Thạch ×5',ic:'◆',col:'#7ae8ff',d:'Đổi bằng vàng nhờ danh vọng.',p:()=>({gold:shG(250)}),rep:150,lim:['w',2],fn:()=>{shS().c.tt+=5}},
  {k:'dvjade',n:'Sắc phục Ngọc Linh',ic:'◐',col:'#7affb0',d:'Chỉ bán cho người có danh vọng.',p:()=>({gold:shG(200)}),rep:300,ok:()=>!c.skins.jade,no:'Đã có',fn:()=>{c.skins.jade=1;c.skin='jade'}},
  {k:'dvfire',n:'Hào quang Đom Đóm',ic:'✧',col:'#e8ff7a',d:'Chỉ bán cho người có danh vọng.',p:()=>({gold:shG(300)}),rep:600,ok:()=>!c.auras.firefly,no:'Đã có',fn:()=>{c.auras.firefly=1;c.aura='firefly'}},
  {k:'dvhon',n:'Tinh Hồn ×30',ic:'❖',col:'#c9a8ff',d:'Nguyên liệu nâng cấp.',p:()=>({gold:shG(400)}),rep:1000,lim:['w',1],fn:()=>{S.mat.hon=(S.mat.hon||0)+30}},
  {k:'dvleaf',n:'Vệt Lá',ic:'〰',col:'#9fe8b0',d:'Hiệu ứng di chuyển riêng của danh vọng.',p:()=>({gold:shG(500)}),rep:1500,ok:()=>!shS().trails.leaf,no:'Đã có',fn:()=>{const s=shS();s.trails.leaf=1;s.trail='leaf'}}]},
 pb:()=>{const c=cxS();return[
  {k:'pbcharm',n:'Bùa Hộ Ấn',ic:'✪',col:'#ffe27a',d:'Giữ nguyên cấp khi nâng cấp thất bại.',p:()=>({hh:8}),lim:['w',2],fn:()=>{g3S().charm++}},
  {k:'pbhon',n:'Tinh Hồn ×30',ic:'❖',col:'#c9a8ff',d:'Nguyên liệu nâng cấp.',p:()=>({hh:3}),fn:()=>{S.mat.hon=(S.mat.hon||0)+30}},
  {k:'pbxp',n:'Thuốc Kinh Nghiệm',ic:'⚗',col:'#ffd86a',d:'+50% kinh nghiệm · 15 phút.',p:()=>({hh:4}),lim:['d',1],fn:()=>shEli('Thuốc Kinh Nghiệm',{xp:.5},900)},
  {k:'pbseal',n:'Mảnh Ấn Hừng Đông',ic:'✹',col:'#ffb13d',d:'Nguyên liệu thức tỉnh.',p:()=>({hh:20}),lim:['w',1],fn:()=>{S.mat.seal=(S.mat.seal||0)+1}},
  {k:'pbstar',n:'Hào quang Sao Băng',ic:'✧',col:'#fff6c0',d:'Phần thưởng của người đi phụ bản.',p:()=>({hh:40}),ok:()=>!c.auras.star,no:'Đã có',fn:()=>{c.auras.star=1;c.aura='star'}}]},
 bi:()=>{const c=cxS();return[
  {k:'bihint',n:'Manh Mối Bí Mật',ic:'?',col:'#c8a0ff',d:'Một lời gợi ý về bí mật bạn chưa tìm ra.',p:()=>({gold:shG(60)}),lim:['d',1],fn:()=>ui.sys('<b>Người Bán Bóng Đêm thì thầm</b>',esc(shSecretHint()),'quest')},
  {k:'bijob',n:'Manh Mối Nghề Ẩn',ic:'?',col:'#ff9ad8',d:'Gợi ý về con đường tới một nghề ẩn.',p:()=>({tt:6}),lim:['w',1],fn:()=>ui.sys('<b>Người Bán Bóng Đêm thì thầm</b>',esc(SH_JOBH[Math.floor(Math.random()*SH_JOBH.length)]),'quest')},
  {k:'biseal',n:'Mảnh Ấn Hừng Đông',ic:'✹',col:'#ffb13d',d:'Hàng hiếm.',p:()=>({gold:shG(700)}),lim:['w',1],fn:()=>{S.mat.seal=(S.mat.seal||0)+1}},
  {k:'bishadow',n:'Sắc phục Bóng Đêm',ic:'◐',col:'#8a7aa0',d:'Chỉ có ở Shop Bí Ẩn.',p:()=>({tt:20}),ok:()=>!c.skins.shadow,no:'Đã có',fn:()=>{c.skins.shadow=1;c.skin='shadow'}},
  {k:'bighost',n:'Sắc phục Hồn Ma',ic:'◐',col:'#e0e8f0',d:'Chỉ có ở Shop Bí Ẩn.',p:()=>({tt:30}),ok:()=>!c.skins.ghost,no:'Đã có',fn:()=>{c.skins.ghost=1;c.skin='ghost'}}]}};
const SH_JOBH=['Có kẻ nói: người cầm kiếm mà không bao giờ dùng bình máu sẽ nghe tiếng gọi của Kiếm Thánh.','Gió chỉ dạy cho cung thủ nào đã đứng thật yên giữa bão.','Người chết không nói, nhưng kẻ hạ đủ nhiều bóng ma sẽ học được tiếng của chúng.','Rồng chỉ cúi đầu trước người cưỡi thú đã thuần phục những con thú hoang khó nhất.'];
// hàng của Thương Nhân Lưu Động
const SH_WT={
 w_cry:{n:'Tinh thể Cổng ×3',ic:'◆',col:'#c8a0ff',d:'Giá tốt hơn thợ rèn.',p:()=>({gold:shG(140)}),fn:()=>{S.mat.cry=(S.mat.cry||0)+3}},
 w_xp:{n:'Thuốc Kinh Nghiệm',ic:'⚗',col:'#ffd86a',d:'+50% kinh nghiệm · 15 phút.',p:()=>({gold:shG(120)}),fn:()=>shEli('Thuốc Kinh Nghiệm',{xp:.5},900)},
 w_tt:{n:'Tinh Thạch ×5',ic:'◆',col:'#7ae8ff',d:'Hiếm khi bán bằng vàng.',p:()=>({gold:shG(300)}),fn:()=>{shS().c.tt+=5}},
 w_charm:{n:'Bùa Hộ Ấn',ic:'✪',col:'#ffe27a',d:'Giữ cấp khi nâng cấp thất bại.',p:()=>({gold:shG(600)}),fn:()=>{g3S().charm++}},
 w_hint:{n:'Manh Mối Bí Mật',ic:'?',col:'#c8a0ff',d:'Gợi ý về một bí mật chưa tìm ra.',p:()=>({gold:shG(80)}),fn:()=>ui.sys('<b>Thương nhân kể</b>',esc(shSecretHint()),'quest')},
 w_seal:{n:'Mảnh Ấn Hừng Đông',ic:'✹',col:'#ffb13d',d:'Chỉ bán ban đêm.',night:1,p:()=>({gold:shG(900)}),fn:()=>{S.mat.seal=(S.mat.seal||0)+1}},
 w_ember:{n:'Hào quang Tàn Lửa',ic:'✧',col:'#ff8a3a',d:'Chỉ bán ban đêm.',night:1,p:()=>({gold:shG(500)}),ok:()=>!cxS().auras.ember,no:'Đã có',fn:()=>{const c=cxS();c.auras.ember=1;c.aura='ember'}}};
const SH_SHOPS=[
 {k:'th',n:'Tạp Hoá',ic:'⚖',town:1},{k:'rr',n:'Thợ Rèn',ic:'⚒',town:1},{k:'gk',n:'Giả Kim',ic:'⚗',town:1},{k:'mp',n:'Ma Pháp',ic:'ᚱ',town:1},{k:'tt',n:'Thời Trang',ic:'◐',town:1},
 {k:'ld',n:'Lưu Động',ic:'⛺',lock:()=>SH.wt&&shWtNear()?'':'Tìm thương nhân ngoài bãi săn'},
 {k:'dv',n:'Danh Vọng',ic:'❖',lock:()=>shRepV()>=100?'':'Danh vọng vùng này: '+fmt(shRepV())+'/100'},
 {k:'pb',n:'Phụ Bản',ic:'✪',lock:()=>shS().hhT?'':'Hoàn thành phụ bản hoặc Tháp'},
 {k:'bi',n:'Bí Ẩn',ic:'☾',lock:()=>shS().myst?'':'Tìm Người Bán Bóng Đêm'},
 {k:'gu',n:'Bang Hội',ic:'⚑',lock:()=>'Cần gia nhập bang hội'},
 {k:'ch',n:'Chợ',ic:'⇄',go:'tr'}];

// ----- mua -----
function shWhy(sh,it,q){const s=shS();
 if(sh.town&&!shTown())return'Về làng để mua';if(sh.k==='ld'&&!shWtNear())return'Thương nhân đã đi xa';
 if(it.svc)return'';if(it.lv&&S.lv<it.lv)return'Cần Lv.'+it.lv;if(it.rep&&shRepV()<it.rep)return'Cần danh vọng '+fmt(it.rep);
 if(it.night&&!shNight())return'Chỉ bán ban đêm';if(it.ok&&!it.ok())return it.no||'Hết hàng';
 if(it.left!=null&&q>it.left)return'Hết hàng';
 if(it.lim){const u=s.lim.m[it.lim[0]+':'+it.k]||0;if(u+q>it.lim[1])return it.lim[0]==='d'?'Hết lượt hôm nay':'Hết lượt tuần này'}
 const p=it.p();for(const k in p)if(shHas(k)<p[k]*q)return'Thiếu '+SH_CUR[k][0];return''}
function shBuy(it,q){const sh=SH_SHOPS.find(x=>x.k===SH.cur);const why=shWhy(sh,it,q);if(why){callout(why,'#ff9a9a',P.x,P.y-140);sfx('nope');return}
 if(it.svc){it.fn();return}
 const s=shS(),p=it.p();shPay(p,q);for(let i=0;i<q;i++)it.fn();if(it.lim){const k=it.lim[0]+':'+it.k;s.lim.m[k]=(s.lim.m[k]||0)+q}
 if(sh.k==='ld'&&SH.wt){const x=SH.wt.stock.find(o=>o.k===it.k);if(x)x.q-=q}
 sfx('coin');callout(it.n+(q>1?' ×'+q:''),it.col||'#ffd166',P.x,P.y-150);refresh();save()}

// ----- bán -----
const SH_SELL_R=[2,5,10,20,40,80,150,300,600,1200];
const shDyn=k=>Math.max(.4,1-.05*(shS().sold[k]||0));
function shSellList(){const L=[],eqS=new Set(Object.values(S.eq||{})),lk=new Set(Object.values(S.look||{}));
 for(const id of S.bag||[]){if(eqS.has(id)||lk.has(id))continue;const it=itemInfo(S.cls,id);if(!it||it.r==null)continue;L.push({key:'eq:'+id,n:it.n,col:(RAR[it.r]||RAR[1]).c,r:it.r,cat:'eq',v:Math.round(shU()*SH_SELL_R[it.r]*.5),fn:()=>{S.bag=S.bag.filter(x=>x!==id)}})}
 if(typeof g3S==='function'){const g=g3S(),eqU=new Set(Object.values(g.eq));for(const it of g.bag){if(eqU.has(it.u)||it.lk)continue;const T=G3T[it.t];L.push({key:'g3:'+it.u,n:it.n+(it.e?' +'+it.e:''),col:T.c,r:it.t,cat:'g3',v:Math.round(shU()*(G3_SALV[it.t]||1)*1.5),fn:()=>{g.bag=g.bag.filter(x=>x!==it)}})}}
 if(typeof tdBox==='function')for(const x of tdBox()){if(x.p)continue;const it=itemInfo(x.c,x.id);L.push({key:'td:'+x.k,n:it.n+' ('+CLASSES[x.c].n+')',col:RAR[it.r].c,r:it.r,cat:'td',v:tdNpc(x),fn:()=>{S.tbox=tdBox().filter(o=>o!==x)}})}
 for(const o of L)o.v=Math.max(1,Math.round(o.v*shDyn(o.cat)*shReg()));return L.sort((a,b)=>b.r-a.r)}
function shSell(key){if(!shTown()){callout('Về làng để bán','#ff9a9a',P.x,P.y-140);sfx('nope');return}const o=shSellList().find(x=>x.key===key);if(!o)return;
 if(o.r>=3&&SH.ask!==key){SH.ask=key;sfx('ui');renderSys();return}SH.ask=null;
 o.fn();S.gold+=o.v;const s=shS();s.sold[o.cat]=(s.sold[o.cat]||0)+1;SH.sel=null;sfx('coin');callout('+'+fmt(o.v)+' vàng','#ffd166',P.x,P.y-150);refresh();save()}

// ----- Thương Nhân Lưu Động -----
const shWtNear=()=>!!(SH.wt&&SH.wt.npc&&G.npcs.includes(SH.wt.npc)&&Math.abs(SH.wt.npc.x-P.x)<260);
function shWtSpawn(){const night=shNight(),myst=night&&Math.random()<.3;
 const pool=Object.keys(SH_WT).filter(k=>night||!SH_WT[k].night);const st=[];
 while(st.length<4&&pool.length){const k=pool.splice(Math.floor(Math.random()*pool.length),1)[0];st.push({k,q:k==='w_cry'||k==='w_xp'?2:1})}
 if(night)for(const k of ['w_seal','w_ember'])if(!st.some(x=>x.k===k)&&Math.random()<.5)st.push({k,q:1});
 const x=clamp(P.x+(Math.random()<.5?-1:1)*rand(320,520),VEND+220,ARENA[0]-220),y=clamp(P.y+rand(-80,80),TOP+40,BOT-60);
 const npc={id:'wtrader',n:myst?'Người Bán Bóng Đêm':'Thương Nhân Lưu Động',look:'merchant',x,y,face:-1,walk:0,mv:0,tx:x,wt:0,myst};
 G.npcs.push(npc);SH.wt={npc,stock:st.slice(0,6),until:G.t+120,myst};
 callout(myst?'Một bóng người lặng lẽ bày hàng...':'Thương nhân lưu động bày hàng gần đây!',myst?'#c8a0ff':'#ffd166',x,y-110,1);sfx('ting')}
function shWtGone(){if(SH.wt&&SH.wt.npc){const i=G.npcs.indexOf(SH.wt.npc);if(i>=0){G.npcs.splice(i,1);callout('Thương nhân đã rời đi','#ccc',SH.wt.npc.x,SH.wt.npc.y-100)}}SH.wt=null;SH.wtT=rand(150,300)}

// ----- nhịp mỗi khung -----
let shAcc=0;
const _secretsUSH=secretsU;secretsU=function(dt){_secretsUSH(dt);if(!S||!P)return;const s=shS();
 // hiệu ứng tạm
 let ch=0;for(const k in s.buf){const b=s.buf[k];if(b&&b.left>0){b.left-=dt;if(b.left<=0){delete s.buf[k];ch=1;ui.sys('<b>Hết tác dụng</b>',esc(b.n)+' đã tan.')}}}if(ch)refresh();
 // tự dùng thuốc
 if(!P.dead&&mode==='play'){SH.cdM=(SH.cdM||0)-dt;SH.cdG=(SH.cdG||0)-dt;
  if((s.inv.mp||0)>0&&SH.cdM<=0&&P.mp<D.mp*.2){s.inv.mp--;P.mp=Math.min(D.mp,P.mp+D.mp*.5);SH.cdM=10;callout('Bình Năng Lượng','#6fb6ff',P.x,P.y-120)}
  if((s.inv.gd||0)>0&&SH.cdG<=0&&(P.poison||P.rootT>0||P.chillT>0)){s.inv.gd--;P.poison=0;P.rootT=0;P.chillT=0;SH.cdG=8;callout('Thuốc Giải','#9dff7a',P.x,P.y-120)}}
 // vệt di chuyển
 const T=s.trail&&s.trails[s.trail]&&SH_TRAIL[s.trail];if(T&&!P.dead&&!P.hidden&&Math.abs(P.x-SH.trX)>2&&Math.random()<(typeof MOB!=='undefined'&&MOB?.35:.7))part({x:P.x+rand(-10,10),y:P.y+rand(-4,4),z:-rand(2,14),vx:rand(-20,20),vz:-rand(10,30),d:.5,s:rand(2,4),col:T.col[Math.random()*2|0],add:1});SH.trX=P.x;
 // thương nhân lưu động
 if(SH.wt){if(G.t>SH.wt.until||!G.npcs.includes(SH.wt.npc))shWtGone()}
 else if(G.zone==='field'&&!G.inst&&!G.bt&&!G.raid){SH.wtT-=dt;if(SH.wtT<=0)shWtSpawn()}
 // nguồn tiền tệ theo mốc (đăng nhập hằng ngày, lên cấp, đột phá, phụ bản)
 shAcc+=dt;if(shAcc<1)return;shAcc=0;const d=shDay();
 if(s.daily!==d){s.daily=d;s.c.xk+=20;s.c.ev+=3;ui.sys('<b>Quà mỗi ngày</b>','+20 Xu Khoá · +3 Xu Sự Kiện','title')}
 if(s.lvS==null)s.lvS=S.lv;if(S.lv>s.lvS){s.c.xk+=2*(S.lv-s.lvS);s.lvS=S.lv}
 const gb=Object.keys(S.lvB||{}).length;if(s.gbS==null)s.gbS=gb;if(gb>s.gbS){s.c.tt+=10*(gb-s.gbS);s.gbS=gb}
 const dg=(S.dg&&S.dg.total)||0,tw=(S.tw&&S.tw.best)||0;if(s.dgS==null){s.dgS=dg;s.twS=tw;if(dg||tw)s.hhT=1}
 const hh=3*Math.max(0,dg-s.dgS)+Math.max(0,tw-s.twS);if(hh){s.c.hh+=hh;s.hhT=1;s.dgS=dg;s.twS=tw;callout('+'+hh+' Huy Hiệu','#ffb13d',P.x,P.y-150)}};

// Bạc, Tinh Thạch, Xu Sự Kiện và danh vọng khi hạ quái
const _killSH=killFoe;killFoe=function(f){const r=_killSH.apply(this,arguments);try{if(S&&f&&f.type!=='dummy'&&!f.mir&&!['btm','btb'].includes(f.type)){const s=shS(),F=FOES[f.type]||{};
 if(F.boss){s.c.tt+=3;s.c.ev+=1;shRep(50)}else{s.c.bac+=1+(f.elite?3:Math.random()<.4?1:0);if(f.elite&&Math.random()<.25)s.c.tt++;shRep(1)}}}catch(e){console.error(e)}return r};

// ----- NPC -----
const _npcTalkSH=npcTalk;npcTalk=function(n){
 if(n.id==='wtrader'){const s=shS();let first=0;if(n.myst&&!s.myst){s.myst=1;first=1;save()}
  return{lines:[n.myst?(first?'Ngươi nhìn thấy ta... Từ giờ cửa hàng Bí Ẩn của ta mở cho ngươi, ở bất cứ đâu.':'Lại là ngươi. Xem hàng đi.'):'Hàng hiếm, ít thôi. Ta không đứng đây lâu đâu.'],choices:[{t:'Xem hàng',fn:()=>{closeDialog();shOpen('ld')}},...(n.myst?[{t:'Shop Bí Ẩn',fn:()=>{closeDialog();shOpen('bi')}}]:[]),{t:'Tạm biệt',fn:()=>closeDialog()}]}}
 const r=_npcTalkSH(n);
 if(r&&r.choices&&(n.id==='merchant'||n.id==='smith'))r.choices.unshift({t:n.id==='smith'?'Cửa hàng rèn':'Cửa hàng',fn:()=>{closeDialog();shOpen(n.id==='smith'?'rr':'th')}});
 return r};
function shOpen(k){SH.cur=k||SH.cur;SH.tab='buy';SH.pg=0;SH.sel=null;if(mode==='sys'){sysTab='shop';renderSys()}else openSys('shop')}

// ----- bảng Cửa Hàng -----
function shPer(){const b=innerWidth<720||innerHeight<430?6:8,k=innerWidth+'x'+innerHeight;if(SH.fitK!==k){SH.fitK=k;SH.perFit=0}return SH.perFit?Math.min(b,SH.perFit):b}
// đo khung thật: lưới hàng tràn xuống dưới (bị thanh lật trang đè) thì bớt mỗi trang 2 món rồi vẽ lại
{const _r=renderSys;let busy=0;const chk=()=>{if(busy||typeof sysTab==='undefined'||sysTab!=='shop'||mode!=='sys')return;busy=1;
 try{for(let i=0;i<3;i++){const g=document.querySelector('#sysc .shg'),last=g&&g.lastElementChild,pg=document.querySelector('#sysc .shpg'),m=g&&g.closest('.shm');if(!last)break;const lb=last.getBoundingClientRect().bottom,lim=pg?pg.getBoundingClientRect().top-2:(m?m.getBoundingClientRect().bottom+1:1e9);if(lb<=lim&&g.scrollHeight<=g.clientHeight+2)break;const per=shPer();if(per<=2)break;SH.perFit=per-2;_r()}}catch(e){}finally{busy=0}};
 renderSys=function(){const r=_r.apply(this,arguments);if(!busy&&typeof sysTab!=='undefined'&&sysTab==='shop'){chk();requestAnimationFrame(()=>requestAnimationFrame(chk))}return r}}
function shPanel(){const s=shS(),sh=SH_SHOPS.find(x=>x.k===SH.cur)||SH_SHOPS[0];SH.cur=sh.k;
 const L=`<div class="shl">${SH_SHOPS.map(x=>{const lk=x.lock&&x.lock();return`<button data-shs="${x.k}" class="${x.k===sh.k?'on':''}${lk?' lk':''}"${lk?` title="${esc(lk)}"`:''}><i>${x.ic}</i>${x.n}</button>`}).join('')}</div>`;
 const cur=`<div class="shc">${['gold','bac','tt','xk','ev','hh'].map(k=>`<span title="${SH_CUR[k][0]}" style="color:${SH_CUR[k][1]}">${SH_CUR[k][2]} ${fmt(shHas(k))}</span>`).join('')}</div>`;
 const tabs=`<div class="sht"><button data-sht="buy" class="${SH.tab==='buy'?'on':''}">Mua</button><button data-sht="sell" class="${SH.tab==='sell'?'on':''}">Bán</button>${cur}</div>`;
 const lk=sh.lock&&sh.lock();let mid='',det='';const per=shPer();
 if(SH.tab==='buy'){
  if(lk){mid=`<div class="shx">🔒 ${esc(lk)}</div>`}
  else{const items=SH_ITEMS[sh.k]();const n=Math.max(1,Math.ceil(items.length/per));SH.pg=Math.min(SH.pg,n-1);const pageI=items.slice(SH.pg*per,SH.pg*per+per);
   if(!items.length)mid='<div class="shx">Hết hàng</div>';
   else{mid=`<div class="shg">${pageI.map(it=>{const w=shWhy(sh,it,1);return`<button data-shi="${it.k}" class="${SH.sel===it.k?'on':''}${w?' no':''}" style="--c:${it.col}"><i>${it.ic}</i><b>${esc(it.n)}</b><small>${it.svc?'Dịch vụ':shPTxt(it.p())}${it.sale?' <em>−20%</em>':''}${it.left!=null?' · còn '+it.left:''}</small></button>`}).join('')}</div>${n>1?`<div class="shpg"><button data-shp="-1" ${SH.pg?'':'disabled'}>‹</button><span>${SH.pg+1}/${n}</span><button data-shp="1" ${SH.pg<n-1?'':'disabled'}>›</button></div>`:''}`;
    const it=items.find(x=>x.k===SH.sel)||pageI[0];SH.sel=it.k;const w1=shWhy(sh,it,1),w5=it.st?shWhy(sh,it,5):'x';
    const lim=it.lim?`<small>${it.lim[0]==='d'?'Hôm nay':'Tuần này'}: ${s.lim.m[it.lim[0]+':'+it.k]||0}/${it.lim[1]}</small>`:'';
    det=`<div class="shd" style="--c:${it.col}"><i class="ic">${it.ic}</i><h5>${esc(it.n)}</h5><p>${esc(it.d)}</p>${it.svc?'':`<div class="pr">${shPTxt(it.p())}</div>`}${lim}${it.lv?`<small>Lv.${it.lv}+</small>`:''}${it.rep?`<small>Danh vọng ${fmt(shRepV())}/${fmt(it.rep)}</small>`:''}
     <div class="bb"><button class="sbtn" data-shb="1" ${w1?'disabled':''}>${it.svc?'Mở':'Mua'}</button>${it.st?`<button class="sbtn alt" data-shb="5" ${w5?'disabled':''}>×5</button>`:''}</div>${w1?`<em class="why">${esc(w1)}</em>`:''}</div>`}}}
 else{const items=shSellList();const n=Math.max(1,Math.ceil(items.length/per));SH.pg=Math.min(SH.pg,n-1);const pageI=items.slice(SH.pg*per,SH.pg*per+per);
  mid=items.length?`<div class="shg">${pageI.map(o=>`<button data-shsl="${o.key}" class="${SH.sel===o.key?'on':''}" style="--c:${o.col}"><i>⚔</i><b>${esc(o.n)}</b><small>${shPTxt({gold:o.v})}</small></button>`).join('')}</div>${n>1?`<div class="shpg"><button data-shp="-1" ${SH.pg?'':'disabled'}>‹</button><span>${SH.pg+1}/${n}</span><button data-shp="1" ${SH.pg<n-1?'':'disabled'}>›</button></div>`:''}`:'<div class="shx">Không có món nào để bán</div>';
  const o=items.find(x=>x.key===SH.sel)||pageI[0];
  if(o){SH.sel=o.key;const dy=shDyn(o.cat);det=`<div class="shd" style="--c:${o.col}"><i class="ic">⚔</i><h5>${esc(o.n)}</h5><p>${esc((RAR[o.r]||G3T[o.r]||{n:''}).n||'')}</p><div class="pr">${shPTxt({gold:o.v})}</div>${dy<1?`<small>Giá thị trường −${Math.round((1-dy)*100)}% (bán nhiều)</small>`:''}
   <div class="bb"><button class="sbtn${SH.ask===o.key?' warn':''}" data-shsell="${o.key}" ${shTown()?'':'disabled'}>${SH.ask===o.key?'Bấm lần nữa':'Bán'}</button></div>${shTown()?'':'<em class="why">Về làng để bán</em>'}</div>`}}
 if(!det)det='<div class="shd"></div>';
 const bf=Object.values(s.buf).filter(b=>b&&b.left>0).map(b=>`<span class="bf">${esc(b.n)} ${Math.ceil(b.left/60)}′</span>`).join('');
 const tr=Object.keys(s.trails).filter(k=>s.trails[k]).map(k=>`<button data-shtr="${k}" class="${s.trail===k?'on':''}">${SH_TRAIL[k].n}</button>`).join('');
 const bag=`<div class="shb"><span>✚ ${S.pot}</span><span style="color:#6fb6ff">✚ ${s.inv.mp||0}</span><span style="color:#9dff7a">✚ ${s.inv.gd||0}</span><button data-shuse="cv" ${(s.inv.cv||0)>0?'':'disabled'}>⌂ Về Làng ×${s.inv.cv||0}</button>${tr}${bf}</div>`;
 return`<div class="shw">${L}<div class="shm">${tabs}${mid}</div>${det}${bag}</div>`}
function shUseCv(){const s=shS();if(!(s.inv.cv>0))return;if(G.inst||G.bt||G.raid||G.arena||G.fade){callout('Không dùng được ở đây','#ff9a9a',P.x,P.y-140);sfx('nope');return}
 s.inv.cv--;closeSys();travel(REG.id,REG.id===0?1150:320,470);save()}
if(typeof EXTRA_P!=='undefined'){EXTRA_P.shop=shPanel;const _xtSH=extraTabs;extraTabs=function(){return[..._xtSH(),['shop','Cửa Hàng']]}}
if(typeof SG!=='undefined'){const g=SG.find(x=>x.k==='tr');if(g&&!g.tabs.includes('shop'))g.tabs.unshift('shop')}
$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-shs],[data-sht],[data-shi],[data-shb],[data-shp],[data-shsl],[data-shsell],[data-shuse],[data-shtr]');if(!b||b.disabled)return;e.stopPropagation();const D0=b.dataset;
 if(D0.shs){const x=SH_SHOPS.find(o=>o.k===D0.shs);if(x.go){sysTab=x.go;renderSys();sfx('ui');return}SH.cur=D0.shs;SH.pg=0;SH.sel=null;SH.tab='buy';sfx('ui')}
 else if(D0.sht){SH.tab=D0.sht;SH.pg=0;SH.sel=null;SH.ask=null;sfx('ui')}
 else if(D0.shi){SH.sel=D0.shi;sfx('ui')}
 else if(D0.shsl){SH.sel=D0.shsl;SH.ask=null;sfx('ui')}
 else if(D0.shp){SH.pg=Math.max(0,SH.pg+ +D0.shp);SH.sel=null;sfx('ui')}
 else if(D0.shb){const it=SH_ITEMS[SH.cur]().find(x=>x.k===SH.sel);if(it)shBuy(it,+D0.shb);if(mode!=='sys')return}
 else if(D0.shsell){shSell(D0.shsell)}
 else if(D0.shuse){shUseCv();return}
 else if(D0.shtr){const s=shS();s.trail=s.trail===D0.shtr?'':D0.shtr;save();sfx('ui')}
 renderSys()});
{const st=document.createElement('style');st.textContent=`
.shw{display:grid;grid-template-columns:minmax(0,auto) minmax(0,1fr) minmax(150px,28%);grid-template-rows:minmax(0,1fr) auto;gap:8px;height:100%;text-align:left;font-size:13px}
.shl{display:grid;grid-auto-rows:minmax(0,1fr);gap:3px;min-height:0}
.shl button{display:flex;align-items:center;gap:5px;padding:2px 8px;border-radius:8px;border:1px solid #5fe3ff22;background:#0e1a2c;color:#cfe6f5;font:700 12px 'Be Vietnam Pro',sans-serif;cursor:pointer;white-space:nowrap;min-height:0}
.shl button i{font-style:normal;width:16px;text-align:center;color:#ffd166}
.shl button.on{background:linear-gradient(#2a4a6a,#16304a);border-color:#5fe3ff;color:#fff}.shl button.lk{opacity:.45}
.shm{display:flex;flex-direction:column;gap:6px;min-width:0;min-height:0}
.sht{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.sht>button{padding:3px 14px;border-radius:8px;border:1px solid #ffd16655;background:#1a1626;color:#ffe08a;font:800 13px 'Baloo 2';cursor:pointer}.sht>button.on{background:linear-gradient(#ffe7a3,#ffb703);color:#2a1505}
.shc{display:flex;gap:8px;margin-left:auto;flex-wrap:wrap;font:800 12px 'Be Vietnam Pro',sans-serif}
.shg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:46px;align-content:start;gap:5px;flex:1;min-height:0}
.shg button{display:grid;grid-template-columns:28px 1fr;grid-template-rows:auto auto;align-items:center;column-gap:6px;padding:3px 7px;border-radius:9px;border:1px solid #ffffff14;border-left:3px solid var(--c);background:#0d1626;color:#e8f0fa;text-align:left;cursor:pointer;min-width:0}
.shg button i{grid-row:1/3;font-style:normal;font-size:20px;color:var(--c);text-align:center}
.shg button b{font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.shg button small{font-size:11px;white-space:nowrap;overflow:hidden}
.shg button small,.shg button small i{font:700 11.5px/1.2 'Be Vietnam Pro',sans-serif!important;font-style:normal}.shg button em{color:#7dff9a;font-style:normal;font-weight:800}
.shg button.on{background:#1b2c46;box-shadow:0 0 0 1px var(--c)}.shg button.no{opacity:.6}
.shpg{display:flex;justify-content:center;align-items:center;gap:10px;font:800 12px sans-serif;color:#ffe08a}.shpg button{width:30px;height:22px;border-radius:7px;border:1px solid #ffd16688;background:#16213a;color:#ffe08a;cursor:pointer}.shpg button:disabled{opacity:.3}
.shx{flex:1;display:grid;place-items:center;color:#9fb8c9;font-weight:700;text-align:center}
.shd{display:flex;flex-direction:column;gap:4px;padding:8px 10px;border-radius:12px;background:linear-gradient(#142238,#0c1524);border:1px solid #ffffff14;border-top:3px solid var(--c,#5fe3ff);min-height:0;overflow:hidden}
.shd .ic{font-style:normal;font-size:30px;color:var(--c);line-height:1}.shd h5{margin:0;font-size:15px;color:var(--c)}.shd p{margin:0;color:#b8cadb;font-size:12.5px;line-height:1.35}
.shd .pr{font:800 14px 'Be Vietnam Pro',sans-serif}.shd .pr i{font-style:normal}.shd small{color:#9fb8c9}
.shd .bb{display:flex;gap:6px;margin-top:auto}.shd .why{color:#ff9a9a;font-style:normal;font-size:12px;font-weight:700}
.shb{grid-column:1/-1;display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:4px 8px;border-radius:10px;background:#0a1220;font:800 12px 'Be Vietnam Pro',sans-serif;color:#ff8a9a}
.shb button{padding:2px 9px;border-radius:7px;border:1px solid #ffd16655;background:#16213a;color:#ffe08a;font:700 12px sans-serif;cursor:pointer}.shb button.on{background:#ffd16633;border-color:#ffd166}.shb button:disabled{opacity:.4}
.shb .bf{color:#c8a0ff;font-weight:700;white-space:nowrap}.shb>span{white-space:nowrap}
@media (max-height:360px){.shd .ic{display:none}.shd{padding:5px 8px;gap:2px}.shd h5{font-size:13px}.shd p{font-size:11px;line-height:1.25}.shd .pr{font-size:12px}}`;document.head.appendChild(st)}
