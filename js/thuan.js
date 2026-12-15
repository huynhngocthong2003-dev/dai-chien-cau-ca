'use strict';
// ================= THUẦN THÚ HOANG & THÊM LOÀI =================
// Nai: cầm rau / cỏ khô cho nai ăn 3 ngày khác nhau ở Miền Hoang, nai theo về Chuồng nai (cho nhung nai).
// Heo rừng: đánh cho mệt rồi cầm Lồng gỗ lớn bắt về Chuồng heo (mỗi sáng ủi được nấm, củ).
// Gấu con: đi cạnh gấu núi. Lúc gấu mẹ đi xa, cho ăn mật ong 3 lần thì gấu con theo bạn.
// Cáo (cho thịt 2 lần), khỉ (cho trái cây, nông sản 3 lần) cũng nuôi đi theo được. Công: Lồng tre. Dê núi: Lồng gỗ lớn về chuồng bò dê.
// Sóc, nhím: thú rừng, hạ được thì có hạt dẻ, lông nhím.
{const RB2=typeof RBDB!=='undefined'?RBDB:1;
Object.assign(BEAST,{
 soc:  {n:'Sóc',hp:6,sp:3.9,calm:1,bio:[1,RB2],minD:30,w:4,drop:[['hatde',1,2]]},
 nhim: {n:'Nhím',hp:14,sp:1.3,calm:1,bio:[0,3,5],minD:35,w:3,drop:[['longnhim',1,2]]},
 cao:  {n:'Cáo',hp:18,sp:3.5,calm:1,bio:[0,5,RB2],minD:45,w:3,drop:[['dathu',.5,1]]},
 khi:  {n:'Khỉ',hp:16,sp:3.6,calm:1,bio:[1],minD:55,w:3,drop:[['dathu',.3,1]]},
 cong: {n:'Công',hp:14,sp:2.6,calm:1,bio:[0,5],minD:90,w:1.5,drop:[['longcong',.7,1],['thitga',1,1]]},
 denui:{n:'Dê núi',hp:26,sp:3.4,calm:1,bio:[3,4],minD:80,w:3,drop:[['thitde',1,2],['dathu',.4,1]]},
 gauc: {n:'Gấu con',hp:30,sp:2.3,calm:1,bio:[],minD:0,w:0,drop:[['mattong',.5,1]]}})}
Object.assign(ITEMS,{
 nhungnai:{n:'Nhung nai',t:'animal',price:420},longcong:{n:'Lông công',t:'animal',price:260},longnhim:{n:'Lông nhím',t:'res',price:60},
 hatde:{n:'Hạt dẻ',t:'forage',price:35,e:15},thitde:{n:'Thịt dê núi',t:'meat',price:100},
 longgo:{n:'Lồng gỗ lớn',t:'special',price:0,d:'Bắt heo rừng (đánh mệt trước) về Chuồng heo, dê núi về Chuồng bò dê.'}});
NPCS.anhkhoa.like.push('longnhim','hatde');NPCS.utmay.like.push('longcong');
BP_ITEM.push({id:'longgo',n:'Lồng gỗ lớn',out:1,need:{go:30,da:10},gold:0});

// ---------- chuồng mới ----------
const HEO_FIND=['nammoi','cumai','khoailang'];
Object.assign(K2,{
 nai:{n:'Nai',bk:'chuongnai',adult:0,every:4,p:'nhungnai',cap:4,spr:'nai',names:['Sao','Mai','Lộc','Gió','Chồi','Nắng','Mơ','Hạ'],
  pd:'Cho nhung nai 4 ngày một lần',how:'Chưa có con nào. Ra Miền Hoang cầm rau hoặc cỏ khô cho nai ăn 3 ngày, nai sẽ theo về.',note:n=>'Nai cho '+n+' nhung nai.'},
 heo:{n:'Heo rừng',bk:'chuongheo',adult:0,every:1,p:()=>HEO_FIND[Math.random()*3|0],cap:4,spr:'heo',names:['Mực','Ủn','Đen','Nanh','Lì','Cốm','Bờm','Củ'],
  pd:'Mỗi sáng ủi được nấm, củ',how:'Chưa có con nào. Đánh heo rừng cho mệt rồi cầm Lồng gỗ lớn bắt về.',note:n=>'Heo ủi được '+n+' món ngon.'},
 cong:{n:'Công',bk:'chuongcong',adult:0,every:3,p:'longcong',cap:4,spr:'cong',names:['Ngọc','Lam','Xoè','Hoa','Bích','Thanh','Gấm','Lụa'],
  pd:'Rụng lông công 3 ngày một lần',how:'Chưa có con nào. Cầm Lồng tre bắt công ở đồng cỏ xa.',note:n=>'Công rụng '+n+' lông.'}});
for(const k of['nai','heo','cong'])P2[k]={out:[],in:[]};
Object.assign(BP,{
 chuongnai:{cat:1,n:'Chuồng nai',d:'Nai thuần cho nhung 4 ngày một lần (4 con)',w:4,h:2,need:{go:70,co:30},gold:1500,days:2,spot:'nai',max:1},
 chuongheo:{cat:1,n:'Chuồng heo',d:'Heo rừng mỗi sáng ủi nấm, củ (4 con)',w:3,h:2,need:{go:50,da:30},gold:1200,days:2,spot:'heo',max:1},
 chuongcong:{cat:1,n:'Chuồng công',d:'Công rụng lông quý 3 ngày một lần (4 con)',w:3,h:2,need:{go:40,da:20,longvu:5},gold:1800,days:2,spot:'cong',max:1}});
Object.assign(BLDDEF,{
 chuongnai:{w:4,h:2,roof:2,wall:'#b89060',wt:'log',roofc:'#6a8a3a',thatch:1,door:1,win:[3],doorc:'#6e4628'},
 chuongheo:{w:3,h:2,roof:2,wall:'#a08060',wt:'plank',roofc:'#7a5a3a',door:1,win:[],doorc:'#5a3a20'},
 chuongcong:{w:3,h:2,roof:2,wall:'#e0d0a8',wt:'plank',roofc:'#3a6a8a',door:1,win:[2],doorc:'#7a5030'}});
Object.assign(FROOM,{
 nai:{w:9,h:6,door:3,win:[6],fl:'h5',o:[['mangco',1,2],['mangco',2,2],['rom',6,2],['chumnuoc',7,2],['rom',1,4]]},
 heo:{w:8,h:6,door:3,win:[],fl:'h5',o:[['mangco',1,2],['chumnuoc',6,2],['rom',1,4],['rom',6,4]]},
 cong:{w:8,h:6,door:3,win:[5],fl:'h5',o:[['mangco',1,2],['chumnuoc',6,2],['rom',2,4]]}});
Object.assign(FUSE,{nai:{mangco:1,rom:1,chumnuoc:1},heo:{mangco:1,rom:1,chumnuoc:1},cong:{mangco:1,rom:1,chumnuoc:1}});
Object.assign(FRNAME,{nai:'Chuồng nai',heo:'Chuồng heo',cong:'Chuồng công'});
PANELS.nai=()=>p2Panel('nai');PANELS.heo=()=>p2Panel('heo');PANELS.cong=()=>p2Panel('cong');
setTimeout(()=>{if(typeof DOORSP!=='undefined')for(const k of['nai','heo','cong'])DOORSP.add(k)},0);
GOALS.push({k:'thuan',n:'Thuần phục một con thú hoang',t:s=>s.st&&s.st.tame>=1},{k:'nainuoi',n:'Nuôi một con nai',t:s=>s.pens&&s.pens.nai&&s.pens.nai.length>0},
 {k:'gauc',n:'Có gấu con đi theo',t:s=>s.pet&&s.pet.k==='gau'});

// ---------- thú đi theo mới ----------
Object.assign(PETK,{cao:{n:'Lửa',dmg:7},khi:{n:'Tũn',dmg:4},gau:{n:'Ụt',dmg:14}});
const PETN={cao:'Cáo Lửa',khi:'Khỉ Tũn',gau:'Gấu Ụt'};
{const f=ptGet;ptGet=function(k){if(!PETN[k])return f(k);S.pet={k,n:PETK[k].n,love:150,d:-1,fd:-1};PE.map='';toast(PETN[k]+' sẽ đi theo bạn!','lv');sfx('lv')}}

// ---------- cách thuần ----------
const isVeg=id=>id==='co'||['crop','forage'].includes((ITEMS[id]||{}).t);
const TM={
 nai:{food:isVeg,days:3},
 cao:{food:id=>(ITEMS[id]||{}).t==='meat',need:2,pet:'cao'},
 khi:{food:id=>(ITEMS[id]||{}).t==='crop'||id==='hatde',need:3,pet:'khi'},
 gauc:{food:id=>id==='matong'||id==='mattong',need:3,pet:'gau',mom:1}};
function thPenWhy(k){if(!p2B(k))return'Xây '+FRNAME[k]+' trong vườn trước đã.';if(S.pens[k].length>=K2[k].cap)return FRNAME[k]+' đầy rồi.';return null}
function thGone(q){q.hp=0;if(G.bstRole==='peer')bstSend('bh',{i:q.i,d:999,c:0,by:'tame',ax:+S.px.toFixed(2),ay:+S.py.toFixed(2)});G.bst=G.bst.filter(o=>o!==q);
 for(let i=0;i<8;i++)G.fx.push({k:'spark',x:q.x,y:q.y-.4,vx:(Math.random()-.5)*4,vy:-Math.random()*3,t:0,d:.45,c:'#ffb0c8'});S.st.tame=(S.st.tame||0)+1;gainXp('forage',10)}
function thHeart(q){G.fx.push({k:'heart',x:q.x,y:q.y-1,t:0,d:1});sfx('chick')}
function thPetDone(q,T){const go=()=>{if(q.hp<=0)return;thGone(q);ptGet(T.pet);PE.map=S.map;PE.x=q.x;PE.y=q.y};
 if(S.pet){ui.confirm('Thả '+S.pet.n+' về rừng để nuôi '+BEAST[q.k].n.toLowerCase()+'?',()=>{toast(S.pet.n+' đã về rừng.');S.pet=null;go()});return}go()}
function thFeed(q,it){const T=TM[q.k],B=BEAST[q.k];
 if(T.mom){const mom=G.bst.find(o=>o.k==='gau'&&o.hp>0&&Math.hypot(o.x-q.x,o.y-q.y)<9);if(mom){mom.mad=4;q.mad=2;toast('Gấu mẹ ở gần, nó nổi giận rồi! Đợi gấu mẹ đi xa.','bad');sfx('no');return}}
 if(T.days){const N=S.naiT=S.naiT||{n:0,d:-1};
  if(N.d===S.days){toast('Nai đã ăn của bạn hôm nay rồi, mai cho ăn tiếp.');return}
  if(N.n>=T.days-1){const why=thPenWhy('nai');if(why){toast('Nai đã quen bạn. '+why);return}}
  takeItem(it.id,1);N.n++;N.d=S.days;q.mad=0;thHeart(q);
  if(N.n>=T.days){thGone(q);S.naiT={n:0,d:-1};const nm=p2Add('nai');sfx('lv');toast('Nai "'+nm+'" đã theo bạn về Chuồng nai!','lv');return}
  toast('Nai ăn ngon lành ('+N.n+'/'+T.days+' ngày). Mai quay lại cho ăn tiếp.');return}
 if((q.fed||0)<T.need){takeItem(it.id,1);q.fed=(q.fed||0)+1;q.mad=0;thHeart(q)}
 if(q.fed>=T.need)return thPetDone(q,T);
 toast(B.n+' ăn rồi ('+q.fed+'/'+T.need+'). Cho ăn thêm.')}
// Lồng gỗ lớn: heo rừng, dê núi
function thCage(it){if(S.map!=='hoang'){toast('Ra Miền Hoang tìm heo rừng, dê núi mà bắt.');return}
 let q=null,bd=1.8;for(const o of G.bst||[]){if(o.hp<=0)continue;const d=Math.hypot(o.x-S.px,o.y-S.py);if(d<bd){bd=d;q=o}}
 if(!q){toast('Lại gần con thú hơn chút nữa.');return}
 if(q.k!=='heo'&&q.k!=='denui'){toast('Lồng gỗ lớn bắt heo rừng, dê núi thôi.');return}
 const mx=q.mx||BEAST[q.k].hp;
 if(q.k==='heo'){const why=thPenWhy('heo');if(why){toast(why);return}if(q.hp>mx*.6){toast('Heo rừng còn khoẻ lắm, đánh cho nó mệt đã.');return}}
 else{const cap=typeof barnCap==='function'?barnCap():0;if(!cap){toast('Xây Chuồng bò dê trước đã, bắt về mới có chỗ nuôi.');return}if(S.ani.length>=cap){toast('Chuồng bò dê đầy rồi.');return}}
 if(G.atk>0)return;G.atk=.5;G.swing=.28;if(!useEnergy(4))return;
 const p=Math.min(.9,.3+.6*(1-Math.max(0,q.hp)/mx));
 if(Math.random()>p){q.mad=3;sfx('no');toast('Hụt rồi! '+BEAST[q.k].n+' vùng ra được. Thử lại.');return}
 takeItem('longgo',1);thGone(q);sfx('lv');
 if(q.k==='heo'){const nm=p2Add('heo');toast('Bắt được heo rừng! "'+nm+'" đã về Chuồng heo.','lv');return}
 const T=ANI.de,used=S.ani.map(a=>a.n),nm=T.names.find(n=>!used.includes(n))||T.names[0];S.ani.push({t:'de',n:nm,age:T.adult,love:0,pet:0,prod:null,wild:1});try{initAni()}catch(e){}
 toast('Bắt được dê núi! "'+nm+'" đã về Chuồng bò dê.','lv')}
function thCong(q){const why=thPenWhy('cong');if(why){toast(why);return}if(G.atk>0)return;G.atk=.5;G.swing=.28;if(!useEnergy(3))return;
 const mx=q.mx||BEAST.cong.hp,p=Math.min(.9,.3+.55*(1-Math.max(0,q.hp)/mx));
 if(Math.random()>p){q.mad=3;sfx('no');toast('Hụt rồi! Công bay mất. Đánh nhẹ cho nó mệt thì dễ bắt hơn.');return}
 takeItem('longtre',1);thGone(q);S.st.catch=(S.st.catch||0)+1;const nm=p2Add('cong');sfx('lv');toast('Bắt được công! "'+nm+'" đã về Chuồng công.','lv')}
function thTarget(food){const[dx,dy]=DIRV[S.dir],hx=S.px+dx*.8,hy=S.py-.2+dy*.8;let b=null,bd=1.5;
 for(const q of G.bst||[]){if(q.hp<=0||!TM[q.k]||!TM[q.k].food(food))continue;const d=Math.hypot(q.x-hx,q.y-.3-hy);if(d<bd){bd=d;b=q}}return b}
// thú đi theo ăn món riêng
const PFOOD={khi:id=>(ITEMS[id]||{}).t==='crop'||id==='hatde',gau:id=>id==='matong'||id==='mattong'||id==='hatde',cao:()=>false};
function thAct(){const it=selItem();if(!it)return false;
 if(S.pet&&PFOOD[S.pet.k]&&PFOOD[S.pet.k](it.id)&&PE.map===S.map){const[dx,dy]=DIRV[S.dir],hx=S.px+dx*.8,hy=S.py-.2+dy*.8;
  if(Math.hypot(PE.x-hx,PE.y-hy)<1){const P=S.pet;G.fx.push({k:'heart',x:PE.x,y:PE.y-.8,t:0,d:1});sfx('chick');
   if(P.fd===S.days){toast(P.n+' no rồi, mai cho ăn tiếp.');return true}takeItem(it.id,1);P.fd=S.days;P.love=Math.min(1000,P.love+30);toast(P.n+' ăn ngon lành.');return true}}
 if(S.map!=='hoang')return it.id==='longgo'?(thCage(it),true):false;
 if(it.id==='longgo'){thCage(it);return true}
 if(it.id==='longtre'){let q=null,bd=1.7;for(const o of G.bst||[]){if(o.hp<=0)continue;const d=Math.hypot(o.x-S.px,o.y-S.py);if(d<bd){bd=d;q=o}}
  if(q&&q.k==='cong'){thCong(q);return true}return false}
 const q=thTarget(it.id);if(!q)return false;if(G.atk>0)return true;G.atk=.35;thFeed(q,it);return true}
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();try{if(thAct())return}catch(e){console.warn(e)}return f()}}

// thú hiền thấy người cầm đúng món ăn thì đứng lại, từ từ lại gần
// Chơi chung: máy chủ khu nhận vị trí + món trên tay của người khác (gửi qua kênh 'bh' sẵn có), nên thú cũng đi tới họ.
G.lur={};let LUT=0;
const luFood=id=>!!id&&Object.values(TM).some(T=>T.food(id));
{const f=bstNetMsg;bstNetMsg=function(ev,q){if(ev==='bh'&&q&&q.lu){if(G.bstRole!=='host'||S.map!=='hoang')return;const x=+q.x,y=+q.y;
  if(typeof q.by==='string'&&isFinite(x)&&isFinite(y)&&ITEMS[q.f]&&Math.hypot(x-S.px,y-S.py)<45)G.lur[q.by]={x,y,f:q.f,t:performance.now()};return}return f(ev,q)}}
{const f=update;update=function(dt){if(mode==='play'&&!G.pause&&S&&S.map==='hoang'){const it=selItem(),fid=it&&it.id,now=performance.now();
  if(G.bstRole==='peer'){LUT-=dt;if(LUT<=0&&luFood(fid)){LUT=.4;bstSend('bh',{lu:1,by:myId(),x:+S.px.toFixed(2),y:+S.py.toFixed(2),f:fid})}}
  const C=[];if(fid)C.push({x:S.px,y:S.py,f:fid});if(G.bstRole==='host')for(const id in G.lur){const L=G.lur[id];if(now-L.t>1200)delete G.lur[id];else C.push(L)}
  for(const q of G.bst){const T=TM[q.k];q.lure=0;if(!T||q.mad>0)continue;let bd=6;for(const c of C)if(T.food(c.f)){const d=Math.hypot(q.x-c.x,q.y-c.y);if(d<bd){bd=d;q.lure=1;q.lx=c.x;q.ly=c.y}}}}f(dt)}}
const BM0=bstMove;bstMove=function(m,q,vx,vy,dt){return q.lure?0:BM0(m,q,vx,vy,dt)};
{const f=update;update=function(dt){f(dt);if(mode!=='play'||G.pause||!S||S.map!=='hoang'||G.bstRole==='peer')return;const m=curMap();
 for(const q of G.bst){if(!q.lure||q.hp<=0||q.kb>0)continue;const dx=q.lx-q.x,dy=q.ly-.2-q.y,d=Math.hypot(dx,dy)||1;q.mv=d>1.3?BM0(m,q,dx/d*1.1,dy/d*1.1,dt):0;if(Math.abs(dx)>.05)q.f=dx<0?-1:1}}}
// gấu con đi theo gấu mẹ
{const f=bstSpawn;bstSpawn=function(m,cx,cy){const n0=G.bst.length;f(m,cx,cy);const g=G.bst.slice(n0).find(o=>o.k==='gau');
 if(g&&Math.random()<.6){const x=g.x+1.3,y=g.y+.6;if(!blocked(m,x,y))G.bst.push(bstNew('gauc',x,y,1))}}}

// ---------- sáng ra: khỉ mang quà ----------
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);try{if(S.pet&&S.pet.k==='khi'&&S.pet.love>=200&&Math.random()<.5){const L=['nammoi','cumai','mang','diendien','hatde'],id=L[Math.random()*L.length|0];
  if(addItem(id,1)&&S.summary)S.summary.notes.push(S.pet.n+' hái về '+ITEMS[id].n.toLowerCase()+'.')}}catch(e){console.warn(e)}return r}}

// ---------- vẽ: tim trên đầu thú đang thuần ----------
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!m.wild||!S)return;for(const q of G.bst){const T=TM[q.k];if(!T||q.hp<=0)continue;
 const n=T.days?(S.naiT?S.naiT.n:0):(q.fed||0),need=T.days||T.need;if(!n&&!q.lure)continue;
 D.push([q.y+.01,9,x=>{const sp=bstSprite(q.k,0),X=q.x*16-need*4,Y=q.y*16-sp.height-6+Math.sin(G.t*4)*1;for(let i=0;i<need;i++){if(i<n)drawHeart(x,X+i*8,Y,6);else{x.globalAlpha=.35;drawHeart(x,X+i*8,Y,6);x.globalAlpha=1}}}])}}}

// ---------- hình thú mới ----------
const THS={};
function thBeastSpr(k,fr){const id=k+fr;if(THS[id])return THS[id];let c,x;const p=(a,b,w,h,cl)=>P(x,a,b,w,h,cl);const L=fr?1:0;
 if(k==='soc'){[c,x]=mkCv(13,11);p(1,0,4,7,'#c8743a');p(0,1,2,5,'#d8945a');p(2,1,2,2,'#e0a46a');p(4,5,5,4,'#b8622a');p(5,7,3,2,'#e8c8a0');p(8,2,4,4,'#b8622a');p(8,1,1,1,'#8a4a1a');p(10,3,1,1,'#1a1010');p(12,4,1,1,'#3a2010');p(9,5,2,1,'#e8c8a0');
  p(5,9,1,2-L,'#8a4a1a');p(8,9,1,1+L,'#8a4a1a')}
 else if(k==='nhim'){[c,x]=mkCv(16,11);p(2,3,10,6,'#6a5440');for(let i=1;i<12;i+=2){p(i,1+(i%4===1?0:1),1,4,'#e8dcc8');p(i,1+(i%4===1?0:1),1,1,'#3a2a1e')}p(3,2,8,1,'#4a3a2a');
  p(11,5,4,3,'#c8a888');p(15,6,1,1,'#1a1010');p(12,5,1,1,'#1a1010');p(4,9,2,2-L,'#4a3a2a');p(9,9,2,1+L,'#4a3a2a')}
 else if(k==='cong'){[c,x]=mkCv(20,20);p(0,3,8,11,'#2a7a6a');p(1,2,6,1,'#2a7a6a');p(1,14,6,1,'#2a7a6a');for(const[a,b]of[[2,4],[5,6],[2,9],[5,11]]){p(a,b,2,2,'#3a5ac8');p(a,b,1,1,'#e8c040')}
  p(7,9,6,6,'#2a5ac8');p(8,13,4,1,'#1a3a8a');p(12,3,3,8,'#2a5ac8');p(12,2,4,3,'#2a5ac8');p(13,0,1,2,'#2a5ac8');p(15,0,1,2,'#2a5ac8');p(16,3,2,1,'#c8a060');p(14,3,1,1,'#ffffff');
  p(9,15,1,5-L,'#8a7a6a');p(11,15,1,4+L,'#8a7a6a')}
 else if(k==='denui'){[c,x]=mkCv(18,18);p(3,7,11,6,'#d8d4cc');p(4,6,9,1,'#e8e4dc');p(4,12,9,1,'#b8b4ac');p(12,3,4,5,'#d8d4cc');p(11,0,2,1,'#6a5a4a');p(10,1,1,3,'#6a5a4a');p(13,0,1,3,'#7a6a5a');p(14,0,1,1,'#7a6a5a');
  p(15,8,1,2,'#a8a49c');p(14,4,1,1,'#1a1010');p(16,5,2,2,'#c8c4bc');p(1,7,2,2,'#e8e4dc');p(4,13,2,5-L,'#5a5048');p(7,13,2,4+L,'#5a5048');p(10,13,2,5-L,'#5a5048');p(12,13,2,4+L,'#5a5048')}
 else{[c,x]=mkCv(18,14);thPetDraw(p,k==='gauc'?'gau':k,fr,'b')}
 return THS[id]=outline(c)}
// cáo, khỉ, gấu con: dùng chung cho thú rừng và thú đi theo (18×14). fr 0/1 đi, 2 ngồi
function thPetDraw(p,k,fr,mode){const L=fr===1?1:0,S2=fr===2;
 if(k==='cao'){const o=S2?1:0;p(0,3+o,5,3,'#d8702a');p(0,3+o,2,2,'#f4ece0');p(4,4+o,9,4-o,'#d8702a');p(5,7,7,1,'#f4ece0');p(12,2,4,4,'#d8702a');p(16,4,2,2,'#d8702a');p(17,4,1,1,'#1a1010');
  p(12,0,1,2,'#3a2010');p(15,0,1,2,'#3a2010');p(14,3,1,1,'#1a1010');p(13,5,2,1,'#f4ece0');
  if(S2){p(5,8,3,2,'#3a2010');p(11,8,2,3,'#3a2010')}else{p(5,8,1,4-L,'#3a2010');p(7,8,1,3+L,'#3a2010');p(10,8,1,4-L,'#3a2010');p(12,8,1,3+L,'#3a2010')}}
 else if(k==='khi'){const o=S2?2:0;p(2,3+o,1,6,'#6a4028');p(1,2+o,2,1,'#6a4028');p(3,9,2,1,'#6a4028');p(5,5+o,7,5-o,'#8a5a3a');p(7,0+o,7,6,'#8a5a3a');p(8,1+o,5,4,'#e8c0a0');p(9,2+o,1,1,'#1a1010');p(11,2+o,1,1,'#1a1010');
  p(10,4+o,1,1,'#b07a5a');p(6,1+o,1,2,'#e8c0a0');p(14,1+o,1,2,'#e8c0a0');p(12,6+o,1,3,'#6a4028');
  if(S2){p(5,10,3,2,'#6a4028');p(9,10,3,2,'#6a4028')}else{p(5,10,2,4-L,'#6a4028');p(9,10,2,3+L,'#6a4028')}}
 else{const o=S2?2:0;p(2,4+o,10,6-o,'#5a3e2a');p(3,3+o,8,1,'#6a4a32');p(10,1+o,6,6,'#5a3e2a');p(10,0+o,2,2,'#4a3020');p(14,0+o,2,2,'#4a3020');p(14,4+o,3,2,'#c8a07a');p(16,4+o,1,1,'#1a1010');
  p(12,3+o,1,1,'#1a1010');p(10,7,2,2,'#e8d8b0');p(1,5+o,1,2,'#6a4a32');
  if(S2){p(3,10,3,3,'#4a3020');p(9,10,3,3,'#4a3020')}else{p(3,10,2,4-L,'#4a3020');p(6,10,2,3+L,'#4a3020');p(9,10,2,4-L,'#4a3020');p(11,10,2,3+L,'#4a3020')}}}
{const f=bstSprite;bstSprite=function(k,fr){if(['soc','nhim','cong','denui','cao','khi','gauc'].includes(k))return thBeastSpr(k,fr);return f(k,fr)}}
{const f=ptSprite;ptSprite=function(k,fr){if(!PETN[k])return f(k,fr);const id='pt'+k+fr;if(THS[id])return THS[id];const[c,x]=mkCv(18,14);thPetDraw((a,b,w,h,cl)=>P(x,a,b,w,h,cl),k,fr,'p');return THS[id]=outline(c)}}
// ảnh trong bảng chuồng: P2IMG dùng bstSprite nên tự có hình công

// ---------- hình món đồ ----------
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(!['nhungnai','longcong','longnhim','hatde','thitde','longgo'].includes(k))return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);
 if(k==='nhungnai'){p(7,6,2,9,'#a8704a');p(4,2,2,6,'#c88a6a');p(10,2,2,6,'#c88a6a');p(5,7,6,1,'#a8704a');p(3,1,2,2,'#e8b0a0');p(11,1,2,2,'#e8b0a0');p(6,4,1,1,'#e8b0a0');p(9,3,1,1,'#e8b0a0')}
 else if(k==='longcong'){p(8,6,1,10,'#c8b890');for(let i=0;i<5;i++)p(5+(i%2),2+i*2,6-(i%2)*2,1,'#2a8a6a');p(5,1,6,6,'#2a7a6a');p(6,2,4,4,'#3a5ac8');p(7,3,2,2,'#e8c040');p(7,3,1,1,'#1a3a8a')}
 else if(k==='longnhim'){for(const a of[3,6,9,12]){p(a,2+(a%2),1,12,'#e8dcc8');p(a,2+(a%2),1,2,'#2a1e14');p(a,8,1,2,'#2a1e14')}}
 else if(k==='hatde'){p(4,5,8,8,'#7a3e1e');p(3,7,10,5,'#7a3e1e');p(5,4,6,1,'#8a4e2a');p(5,6,3,2,'#a8683a');p(5,12,6,2,'#e8d0a0');p(7,2,2,2,'#6a5030')}
 else if(k==='thitde'){p(3,5,9,7,'#c8504a');p(4,4,7,1,'#d8686a');p(4,6,3,2,'#f0a0a0');p(5,11,6,1,'#a83a3a');p(11,8,4,2,'#f4ece0');p(14,7,2,1,'#f4ece0');p(14,10,2,1,'#f4ece0')}
 else{p(1,2,14,2,'#6e4a28');p(1,13,14,2,'#6e4a28');p(1,4,14,1,'#a8784a');for(let i=1;i<15;i+=3)p(i,4,2,9,'#a8784a');p(1,8,14,1,'#8a5a32');p(6,9,4,3,'#4a3a2e');p(9,8,2,2,'#4a3a2e');x.fillStyle='rgba(255,255,255,.25)';x.fillRect(2,2,12,1)}
 x.restore()}}

// ---------- bảng thiết kế: mục Trang trại chia trang cho vừa màn hình ----------
G.bpPg=0;
{const f=PANELS.build;PANELS.build=()=>{if(PNtab!==1)return f();const K=Object.keys(BP).filter(k=>BP[k].cat===1),per=6,np=Math.ceil(K.length/per);G.bpPg=Math.min(G.bpPg,np-1);
 const hide=K.filter((k,i)=>(i/per|0)!==G.bpPg);for(const k of hide)BP[k].cat=-1;let r;try{r=f()}finally{for(const k of hide)BP[k].cat=1}
 if(np>1)r[1]=r[1].replace(/<p class="dim hint">[^<]*<\/p>/,`<div class="row c" style="margin:0;padding:0;gap:8px;min-height:0">${[[-1,'Trước',G.bpPg],[1,'Sau',G.bpPg<np-1]].map(([d,t,on],i)=>(i?`<span class="dim">${G.bpPg+1}/${np}</span>`:'')+`<button class="sb alt" style="padding:0 12px;min-height:0;height:18px;line-height:16px;font-size:11px" data-bppg="${d}" ${on?'':'disabled'}>${t}</button>`).join('')}</div>`);return r}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('[data-bppg]');if(!t)return;G.bpPg=Math.max(0,G.bpPg+(+t.dataset.bppg));ui.draw()});

// ---------- Anh Khoa chỉ cách thuần lần đầu gặp thú hiền nuôi được ----------
{const f=update;update=function(dt){f(dt);if(mode!=='play'||G.pause||G.dlgNext||!S||S.map!=='hoang'||!S.st.huntIntro||S.st.tmIntro)return;
 const q=G.bst.find(o=>o.hp>0&&TM[o.k]&&Math.hypot(o.x-S.px,o.y-S.py)<6);if(!q)return;S.st.tmIntro=1;
 ui.say('anhkhoa',['Thấy con '+BEAST[q.k].n.toLowerCase()+' kia không? Thú hiền vầy nuôi được đó.','Nai thích rau với cỏ khô: cầm trên tay, nó tự lại gần. Cho ăn 3 ngày là nó theo về Chuồng nai.',
  'Cáo ăn thịt, khỉ ăn trái cây. Cho ăn vài lần là nó đi theo bạn luôn.','Heo rừng, dê núi thì đánh cho mệt rồi chụp Lồng gỗ lớn. Gấu con thì đợi gấu mẹ đi xa, cho ăn mật ong.'],'',1)}}
