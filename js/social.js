'use strict';
// ================= DÂN LÀNG: SINH NHẬT, TIM 8–10, CƯỚI HỎI, BẢNG TIN, THƯ =================
const BDAY={batu:[0,9],chuba:[1,20],utmay:[2,6],anhkhoa:[1,3],cudo:[3,18]};
const ROMANCE=['utmay','anhkhoa'];
Object.assign(ITEMS,{trau:{n:'Mâm trầu cau',t:'special',price:0}});
// sự kiện tim 8 và 10
Object.assign(NPCS.batu.ev,{8:['Bà Tư kéo bạn vào sau quầy, chỉ cái nồi đất đen bóng.','"Nồi này nấu su hào xào ngon nhất làng. Bà chỉ con cách làm, đừng nói ai."','(Học món Su hào xào)'],
 10:['Bà Tư đeo cho bạn một sợi chỉ đỏ ở cổ tay.','"Hồi xưa bà ngoại con đeo cho bà sợi y vậy, ngày bà mở tiệm."','"Giờ con là cháu của bà luôn. Ai ăn hiếp con, nói bà."']});
Object.assign(NPCS.chuba.ev,{8:['Chú Ba đưa bạn ba thỏi sắt còn ấm.','"Chú để dành cho con đó. Đào mỏ thì phải có đồ tốt."'],
 10:['Chú Ba trao cho bạn một thanh kiếm sáng loáng.','"Chú rèn cả tháng trời. Lưỡi này chém đá cũng không mẻ."','"Cầm lấy. Đồ chú rèn, chú chỉ trao cho người chú quý."']});
Object.assign(NPCS.cudo.ev,{8:['Cụ Đồ mở một cuốn sổ chép tay ố vàng.','"Công thức canh bí đỏ nấu tôm, món cúng Đình ngày rằm. Lão chép lại cho cháu."','(Học món Canh bí đỏ tôm)'],
 10:['Cụ Đồ đưa bạn một vỏ ốc đựng giọt nước trong vắt.','"Sương đêm trên mái Đình. Lão hứng mấy chục năm mới được một giọt."','"Lão già rồi, cháu còn trẻ. Cháu giữ thì hơn."']});
Object.assign(NPCS.utmay.ev,{8:['Út Mây rủ bạn ra bờ sông ngồi lúc chiều tà.','Cô ấy lật cuốn sổ vẽ: trang nào cũng có bạn. Đang cuốc đất, đang câu cá, đang ngủ gật dưới gốc xoài.','"Ờm... tại bạn đứng yên lâu nên dễ vẽ thôi. Vậy thôi đó."'],
 10:['Út Mây đứng chờ bạn dưới gốc cây, tay cầm một bức tranh nhỏ: hai người đứng trong khu vườn đầy hoa.','"Tui vẽ cái này lâu rồi mà không dám đưa."','"Tui thích bạn. Thích thiệt đó."','(Nếu muốn cưới, hãy mang Mâm trầu cau đến tặng Út Mây. Bà Tư có bán.)']});
Object.assign(NPCS.anhkhoa.ev,{8:['Anh Khoa rủ bạn đi câu đêm. Trăng sáng, mặt sông im như gương.','"Ba má tui mất sớm, tui ở với chiếc ghe này từ năm mười bốn tuổi."','"Lâu lắm rồi mới có người ngồi câu chung. Vui ghê."'],
 10:['Anh Khoa đưa bạn một con cá vàng nhỏ khắc bằng gỗ.','"Tui khắc mấy đêm liền. Tay tui vụng, đừng cười."','"Tui muốn được ngồi câu với bạn hoài, mỗi ngày luôn."','(Nếu muốn cưới, hãy mang Mâm trầu cau đến tặng Anh Khoa. Bà Tư có bán.)']});
Object.assign(NPCS.batu.evr,{10:['trunglon',10]});NPCS.chuba.evr=NPCS.chuba.evr||{};Object.assign(NPCS.chuba.evr,{8:['thoisat',3],10:['kiemsat',1]});
NPCS.cudo.evr=NPCS.cudo.evr||{};Object.assign(NPCS.cudo.evr,{10:['suong',1]});NPCS.anhkhoa.evr=NPCS.anhkhoa.evr||{};Object.assign(NPCS.anhkhoa.evr,{10:['moi',30]});
function heartEv(k,th){if(k==='batu'&&th===8)learnDish('suhaoxao');if(k==='cudo'&&th===8)learnDish('canhbi')}
// lời của bạn đời
const SPL={utmay:['Sáng nay tui vẽ cái giếng nhà mình. Nhìn quen mà vẫn thấy đẹp.','Bạn đi làm nhớ đội nón nghe, nắng lắm.','Tối nay ăn gì? Tui nấu cho.','Có bạn rồi, tui hết sợ người ta chê tranh quê.','Hồi trước tui vẽ khu vườn này hoang lắm. Giờ nhìn coi.'],
 anhkhoa:['Sáng nay tui ra ao coi cá, mập lắm rồi.','Đi đâu nhớ về sớm, tui chờ cơm.','Trời này mà đi câu là trúng mánh.','Hồi đó tui đâu nghĩ có ngày được ở trong khu vườn của bà ngoại bạn.','Tui tưới giùm mấy luống gần nhà rồi đó.']};
// thư gửi công thức nấu ăn theo mức thân
const MAIL=[['batu',3,'chebap','"Con ghé tiệm mua sữa nghen. Bà gửi con cách nấu chè bắp, ăn mát ruột lắm."'],
 ['chuba',3,'cakho','"Cá lóc kho với ớt, ăn với cơm nóng là hết sẩy. Chú gửi cách làm."'],
 ['utmay',3,'goicuon','"Tui tập cuốn gỏi, xấu mà ngon. Gửi bạn cách làm nè."'],
 ['anhkhoa',3,'canhchua','"Nấu canh chua cá thì để cà chua vô trước, cá vô sau. Nhớ nha."'],
 ['cudo',3,'xoinep','"Xôi nếp than lão hay nấu ngày giỗ. Cháu thử làm xem."'],
 ['anhkhoa',5,'lauca','"Bí kíp lẩu cá đồng của dân chài. Ăn xong câu cả ngày không mệt."'],
 ['chuba',5,'namkho','"Nấm mối kho tiêu. Ăn vô xuống mỏ đào hăng lắm."']];

function socInit(){S.soc=S.soc||{mail:[],req:null,reqDone:0,spouse:null,wed:null,bdg:{}}}
for(const fn of['newGame','loadGame']){const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S){socInit();spouseSet()}return r}}
const isBday=k=>BDAY[k]&&BDAY[k][0]===S.season&&BDAY[k][1]===S.day;
function giftMul(k,id,d){socInit();if(!isBday(k))return[d];const K=S.year+'_'+k;if(S.soc.bdg[K])return[d];S.soc.bdg[K]=1;
 return[d>0?d*8:d*2,d>0?'Ủa, bạn nhớ sinh nhật tui hả? Trời ơi, cảm động quá. Cảm ơn nhiều lắm!':'Hôm nay sinh nhật tui mà... thôi, không sao.']}

// ---- trao trầu cau / nói chuyện với bạn đời
{const f=talkNpc;talkNpc=function(n){socInit();const it=selItem(),R=S.rel[n.k];
 if(it&&it.id==='trau'){if(S.soc.spouse)return ui.say(n.k,['Bạn có gia đình rồi mà, giỡn hoài.']);
  if(!ROMANCE.includes(n.k))return ui.say(n.k,['Trầu cau hả? Con cầm đi cưới người thương của con đi chớ!'],'happy');
  if(hearts(n.k)<10)return ui.say(n.k,['Ơ... tụi mình chưa thân tới mức đó đâu...'],'sad');
  takeItem('trau',1);S.soc.wed={k:n.k,d:S.days+1};sfx('lv');
  return ui.say(n.k,['...','(Đỏ mặt nhận lấy mâm trầu cau)','"Tui đồng ý. Mai mình làm đám cưới nha. Tui sẽ báo cả làng."'],'happy',1)}
 if(S.soc.spouse===n.k){n.dir=Math.abs(S.px-n.x)>Math.abs(S.py-n.y)?(S.px<n.x?2:3):(S.py<n.y?1:0);
  if(it&&ITEMS[it.id]&&!['tool','place','special','chick','weapon'].includes(ITEMS[it.id].t))return f(n);
  if(R.talk!==S.days){R.talk=S.days;R.pts=Math.min(2500,R.pts+20)}const L=SPL[n.k];return ui.say(n.k,[isBday(n.k)?'Hôm nay sinh nhật tui đó, nhớ không?':L[(S.days+3)%L.length]],'happy')}
 return f(n)}}
// cửa hàng Bà Tư bán trầu cau khi đã có người thương
{const f=PANELS.shop;PANELS.shop=()=>{const r=f();socInit();if(PNtab===0&&!S.soc.spouse&&ROMANCE.some(k=>hearts(k)>=10)&&!countItem('trau')&&!S.soc.wed)
 r[1]=r[1].replace('<div class="cols','<div class="rc">'+img('trau')+'<div><b>Mâm trầu cau</b><small>Lễ vật để ngỏ lời cưới</small></div><button class="sb" data-buy="trau" data-p="5000" data-n="1">5.000đ</button></div><div class="cols');return r}}

// ---- bạn đời sống ở vườn
function spouseSet(){socInit();const k=S.soc.spouse;if(!k||!G.npc[k])return;const n=G.npc[k];n.map='farm';n.x=9.5;n.y=9.8;n.hid=false;n.path=null;n.wt=0}
{const f=initNpcs;initNpcs=function(){f();if(S&&S.soc)spouseSet()}}
{const f=npcU;npcU=function(dt){f(dt);const k=S.soc&&S.soc.spouse;if(!k)return;const n=G.npc[k];if(!n||!n.map)return;const h=hour();const inn=(h>=18||h<6.5)&&G.maps.nhatrong;const mp=inn?'nhatrong':'farm';
 if(n.map!==mp){n.map=mp;if(inn){n.x=8.5;n.y=7.8}else{n.x=9.5;n.y=9.8}n.goal=null;n.wt=0}n.hid=inn?(h>=22||h<6.5):false;
 if(n.talking||G.pause)return;n.wt=(n.wt||0)-dt;if(n.wt<=0){n.goal=inn?[2+Math.random()*9,3.8+Math.random()*4]:[7+Math.random()*8,8.6+Math.random()*3.5];n.wt=3+Math.random()*4}if(!n.goal){n.walk=0;return}
 const m=G.maps[mp],dx=n.goal[0]-n.x,dy=n.goal[1]-n.y,l=Math.hypot(dx,dy),sp=1.3*dt;if(l<.05){n.walk=0;return}
 const nx=n.x+dx/l*Math.min(sp,l),ny=n.y+dy/l*Math.min(sp,l);if(blocked(m,nx,ny)){n.goal=null;n.wt=1;n.walk=0;return}n.x=nx;n.y=ny;n.walk+=dt;n.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0)}}

// ---- bảng tin làng
const BOARD=LP([29,12]);
{const f=genLang;genLang=function(){const m=f();m.solidB.add(key(BOARD[0],BOARD[1]));return m}}
function reqPool(){const L=[];for(const k in CROPS)if(CROPS[k].s.includes(S.season)&&!CROPS[k].fest)L.push(k);
 for(const k in FISH)if(FISH[k].s.includes(S.season)&&!FISH[k].rare&&!FISH[k].rain)L.push(k);L.push('trung','go','da');if(S.season!==3)L.push('rauma','mang');return L}
function newReq(){const who=Object.keys(NPCS).filter(k=>S.rel[k].met);if(!who.length)return null;const k=who[Math.random()*who.length|0],P=reqPool(),id=P[Math.random()*P.length|0];
 const pr=ITEMS[id].price,n=pr<10?20:pr<60?3+(Math.random()*3|0):1+(Math.random()*2|0);return{k,id,n,due:S.days+3,gold:Math.round(pr*n*2.5+120)}}
const REQ_TXT={batu:'Bà cần gấp để bán cho khách quen.',chuba:'Chú cần cho mấy anh thợ ăn trưa.',utmay:'Tui cần để vẽ tranh tĩnh vật.',anhkhoa:'Tui cần làm mồi với đem ra ghe.',cudo:'Lão cần để cúng rằm ở Đình.'};
PANELS.board=()=>{socInit();const q=S.soc.req;let b='';
 if(q){const N=NPCS[q.k],have=countItem(q.id),left=q.due-S.days;b+=`<div class="nr bq"><canvas width="48" height="48" data-por="${q.k}"></canvas><div><b>${esc(N.n)} cần ${q.n} ${esc(ITEMS[q.id].n)}</b><small>${esc(REQ_TXT[q.k])}</small><div><span class="nd${have>=q.n?'':' no'}">${img(q.id,'sm')}${have}/${q.n}</span><span class="nd">${img('coin','sm')}${fmt(q.gold)}</span><span class="nd">${img('heart','sm')}+</span> · còn ${left} ngày</div></div><button class="sb" data-req ${have>=q.n?'':'disabled'}>Giao</button></div>`}
 else b+='<p class="dim">Hôm nay chưa ai nhờ việc. Mai ghé lại nhé.</p>';
 const bd=Object.keys(BDAY).filter(k=>BDAY[k][0]===S.season).sort((a,c)=>BDAY[a][1]-BDAY[c][1]).map(k=>`<span class="nd">${S.rel[k].met?esc(NPCS[k].n):'???'}: ngày ${BDAY[k][1]}</span>`).join('');
 b+=`<h4>Sinh nhật mùa ${SEASONS[S.season]}</h4><div>${bd||'<span class="dim">Không có</span>'}</div><p class="dim hint">Quà sinh nhật được quý gấp 8 lần. Đã giúp ${S.soc.reqDone} việc.</p>`;
 return['Bảng tin làng',b]};
$('#pn').addEventListener('click',e=>{const t=e.target.closest('button');if(!t||!('req' in t.dataset))return;const q=S.soc.req;if(!q||countItem(q.id)<q.n)return;
 takeItem(q.id,q.n);S.gold+=q.gold;S.rel[q.k].pts=Math.min(2500,S.rel[q.k].pts+150);S.soc.reqDone++;S.soc.req=null;sfx('coin');toast('Giúp '+NPCS[q.k].n+' xong! +'+fmt(q.gold)+'đ','lv');ui.draw()});
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();if(S.map==='lang'){const[tx,ty]=frontTile();if(tx===BOARD[0]&&ty===BOARD[1])return ui.open('board')}return f()}}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(m.id!=='lang')return;const X=BOARD[0]*16,Y=BOARD[1]*16;D.push([BOARD[1]+.9,9,x=>{
 P(x,X+1,Y-10,2,25,'#5a3a22');P(x,X+13,Y-10,2,25,'#5a3a22');P(x,X-1,Y-14,18,14,'#3a2414');P(x,X,Y-13,16,12,'#a8784a');P(x,X,Y-13,16,1,'#c8986a');
 P(x,X+2,Y-11,5,6,'#f4ecd8');P(x,X+8,Y-10,6,4,'#fff8e8');P(x,X+3,Y-9,3,1,'#8a7a6a');P(x,X+3,Y-7,2,1,'#8a7a6a');P(x,X+9,Y-9,4,1,'#8a7a6a');P(x,X+4,Y-12,1,1,'#c8202a');P(x,X+10,Y-11,1,1,'#3a82c8');
 P(x,X-2,Y-16,20,3,'#6a3a1a');P(x,X-2,Y-16,20,1,'#8a5a32');if(S.soc&&S.soc.req){const b=Math.abs(Math.sin(G.t*3))*2;P(x,X+6,Y-26-b,4,6,'#ffd23f');P(x,X+6,Y-18-b,4,2,'#ffd23f')}}])}}

// ---- mỗi sáng: việc mới, thư, cưới, bạn đời giúp việc
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);socInit();const sum=S.summary;const note=s=>sum&&sum.notes.push(s);
 if(S.soc.req&&S.soc.req.due<S.days){S.soc.req=null}if(!S.soc.req&&Math.random()<.7)S.soc.req=newReq();if(S.soc.req&&S.soc.req.due===S.days+3)note('Bảng tin làng có việc mới: '+NPCS[S.soc.req.k].n+' cần '+S.soc.req.n+' '+ITEMS[S.soc.req.id].n+'.');
 for(const[k,h,dish,txt]of MAIL){const id=k+dish;if(!S.soc.mail.includes(id)&&S.rel[k].met&&hearts(k)>=h&&!S.rec.includes(dish)){S.soc.mail.push(id);learnDish(dish);note('Thư của '+NPCS[k].n+': '+txt+' (Học món '+DISH[dish].n+')');break}}
 for(const k in BDAY){if(isBday(k)&&S.rel[k].met)note('Hôm nay là sinh nhật '+NPCS[k].n+'!');else if(BDAY[k][0]===S.season&&BDAY[k][1]===S.day+1&&S.rel[k].met)note('Mai là sinh nhật '+NPCS[k].n+'.')}
 if(S.soc.wed&&S.soc.wed.d<=S.days){const k=S.soc.wed.k;S.soc.spouse=k;S.soc.wed=null;S.rel[k].pts=2500;spouseSet();for(const j in S.rel)if(j!==k)S.rel[j].pts=Math.min(2500,S.rel[j].pts+100);
  note('Đám cưới! Cả làng kéo tới vườn chung vui. '+NPCS[k].n+' về sống cùng bạn từ hôm nay.')}
 const sp=S.soc.spouse;if(sp){const q=Math.random(),F=G.maps.farm;
  if(q<.35&&S.weather==='nang'){let n=0;for(const k in F.soil){const s=F.soil[k];if(!s.wet&&F.obj[k]&&F.obj[k].k==='crop'){s.wet=1;n++}}if(n)note(NPCS[sp].n+' đã tưới '+n+' gốc cây giùm bạn.')}
  else if(q<.7){const L=S.rec.filter(k=>DISH[k]);const d=L[Math.random()*L.length|0];if(d&&addItem(d,1))note(NPCS[sp].n+' nấu '+DISH[d].n+' để phần bạn.')}
  else if(q<.85&&S.coop.ok){S.coop.hay+=10;note(NPCS[sp].n+' đã bỏ thêm cỏ vào máng gà.')}}
 return r}}
