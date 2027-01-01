'use strict';
// ================= MIỀN HOANG: VÙNG ĐẤT TỰ SINH, RỘNG VÔ TẬN =================
// Đi qua cổng phía nam vườn. Đất được sinh dần theo từng khối 16×16 khi bạn bước tới (cùng một hạt giống thì luôn ra cùng địa hình).
// Chỗ nào bạn đã đụng tay vào (cuốc, trồng, xây, lát, nhặt) thì được lưu lại; chỗ chưa đụng thì sinh lại từ hạt giống.
const WO=50000;// toạ độ cổng
const BIOME=['Đồng cỏ','Rừng già','Đầm sen','Đồi đá','Núi đá vôi','Trảng cỏ lau'];
const BIOC=['#6fbf4a','#2e7a28','#3a82c8','#9a948a','#5a4a3a','#c8b45a'];
Object.assign(ITEMS,{leu:{n:'Lều trại',t:'place',price:30},cotmoc:{n:'Cột mốc',t:'place',price:40},daplat:{n:'Đá lát',t:'tile',price:1},sango:{n:'Sàn gỗ',t:'tile',price:1},tuongda:{n:'Tường đá',t:'place',price:3}});
Object.assign(PLACE_OBJ,{leu:'leu',cotmoc:'cotmoc',tuongda:'tuong'});Object.assign(SOLID_OBJ,{leu:1,cotmoc:1,cong:1,congtru:1});
BP_ITEM.push({id:'leu',n:'Lều trại',out:1,need:{go:25,co:20},gold:0},{id:'cotmoc',n:'Cột mốc',out:1,need:{da:30,quangdong:5},gold:0},
 {id:'daplat',n:'Đá lát ×10',out:10,need:{da:10},gold:0},{id:'sango',n:'Sàn gỗ ×10',out:10,need:{go:10},gold:0},{id:'tuongda',n:'Tường đá ×5',out:5,need:{da:10},gold:0});
const TILE_ITEM={daplat:'P',sango:'O'};
GOALS.push({k:'hoang',n:'Bước vào Miền Hoang (cổng nam vườn)',t:s=>s.wild&&s.wild.far>0},{k:'tantich',n:'Mở 3 rương cổ ở Miền Hoang',t:s=>s.wild&&s.wild.found>=3},
 {k:'cotmoc',n:'Dựng một cột mốc',t:s=>s.wild&&s.wild.way.length>0},{k:'xa',n:'Đi xa 300 bước khỏi cổng',t:s=>s.wild&&s.wild.far>=300});

// ---------- địa hình ----------
function vnoise(x,y,s){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);const a=hash2(xi,yi,s),b=hash2(xi+1,yi,s),c=hash2(xi,yi+1,s),d=hash2(xi+1,yi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
const fbm=(x,y,s)=>vnoise(x,y,s)*.55+vnoise(x*2.1,y*2.1,s+7)*.3+vnoise(x*4.3,y*4.3,s+13)*.15;
function wInfo(x,y){const sd=S.wild.seed,d=Math.hypot(x-WO,y-WO);let e=fbm(x/38,y/38,sd),mo=fbm(x/60,y/60,sd+50);const rv=Math.abs(fbm(x/95,y/95,sd+90)-.5);
 if(d<16){const k=Math.max(0,(d-6)/10);e=.5+(e-.5)*k;mo=.45+(mo-.45)*k}
 if(d<4.5)return['G',0];if(e<.3)return['W',2];if(e<.335)return['S',2];if(d>=16&&rv<.016&&e<.68)return['W',2];if(d>=16&&rv<.026&&e<.68)return['S',2];
 if(e>.765)return['k0',4];if(e>.7)return['R',3];
 const r=hash2(x,y,sd+1);if(mo>.6)return[r<.3?'T':'G',1];if(mo<.34)return[r<.008?'T':'G',5];return[r<.014?'T':r<.017&&d>8?'A':'G',0]}
function wTile(x,y){const[t]=wInfo(x,y);if(t==='k0'&&wInfo(x,y+1)[0]!=='k0')return'j0';return t}
// ---------- khối đất ----------
const WC=new Map();
function wDirty(C){if(!C.saved){C.saved=1;S.wild.ch[C.k]={t:C.tm,o:C.o,s:C.s}}}
function wChunk(cx,cy){const k=cx+','+cy;let C=WC.get(k);if(C)return C;C={k,cx,cy,t:new Array(256),b:new Array(256),tm:{},o:{},s:{},d:{},saved:0};
 const bc=[0,0,0,0,0,0];for(let j=0;j<16;j++)for(let i=0;i<16;i++){const x=cx*16+i,y=cy*16+j,[t,b]=wInfo(x,y);C.t[j*16+i]=t==='k0'&&wInfo(x,y+1)[0]!=='k0'?'j0':t;C.b[j*16+i]=b;bc[b]++}
 WC.set(k,C);const sv=S.wild.ch[k];
 if(sv){C.saved=1;C.tm=sv.t=sv.t||{};C.o=sv.o=sv.o||{};C.s=sv.s=sv.s||{};wPoi(C,1)}else{wPoi(C,0);wObjs(C)}
 for(const i in C.tm)C.t[i]=C.tm[i];wDeco(C);S.wild.seen[k]=bc.indexOf(Math.max(...bc));
 if(WC.size>700){let n=0;const px=S.px>>4,py=S.py>>4;for(const[q,D]of WC){if(!D.saved&&Math.abs(D.cx-px)+Math.abs(D.cy-py)>12){WC.delete(q);if(++n>200)break}}}
 return C}
function wAt(C,x,y){return C.t[(y-C.cy*16)*16+(x-C.cx*16)]}
function wObjs(C){const sd=S.wild.seed,L=FORAGE[S.season];
 for(let j=0;j<16;j++)for(let i=0;i<16;i++){const x=C.cx*16+i,y=C.cy*16+j,k=x+','+y;if(C.o[k])continue;const t=C.t[j*16+i],b=C.b[j*16+i],d=Math.hypot(x-WO,y-WO);if(d<5)continue;const r=hash2(x,y,sd+3);
  if(t==='G'){if(b===1){if(r<.05)C.o[k]={k:'branch',hp:1};else if(r<.065)C.o[k]={k:'stump',hp:3};else if(r<.1)C.o[k]={k:'weed'};else if(r<.115)C.o[k]={k:L[(r*1000|0)%L.length],f:1}}
   else if(b===5){if(r<.13)C.o[k]={k:'weed'};else if(r<.14)C.o[k]={k:L[(r*1000|0)%L.length],f:1};else if(r<.145)C.o[k]={k:'stone',hp:1}}
   else{if(r<.06)C.o[k]={k:'weed'};else if(r<.075)C.o[k]={k:'stone',hp:1};else if(r<.087)C.o[k]={k:'branch',hp:1};else if(r<.096)C.o[k]={k:L[(r*1000|0)%L.length],f:1}}}
  else if(t==='R'){const tier=d<120?0:d<320?1:2;if(r<.13)C.o[k]={k:'stone',hp:1};else if(r<.17)C.o[k]={k:'rock',v:(r*100|0)%3,hp:2};else if(r<.19)C.o[k]={k:'ore',v:tier===0?0:tier===1?(r<.18?0:1):(r<.18?1:2),hp:3};else if(r<.1912)C.o[k]={k:'gem',v:Math.min(3,tier+(r<.1908?0:1)),hp:3}}
  else if(t==='S'){if(r<.02)C.o[k]={k:'ocbuou',f:1};else if(r<.03)C.o[k]={k:'stone',hp:1}}}}
// điểm đặc biệt: tàn tích, trại bỏ hoang, vườn cổ thụ, miếu cổ
function wPoi(C,saved){const sd=S.wild.seed,cx=C.cx*16+8,cy=C.cy*16+8,d=Math.hypot(cx-WO,cy-WO);if(d<40)return;const h=hash2(C.cx,C.cy,sd+77);if(h>=.12)return;
 const ok=['G','R','S','T','A'].includes(wAt(C,cx,cy));if(!ok)return;const lv=Math.min(4,d/120|0);C.poi=h<.055?'ruin':h<.085?'camp':h<.105?'grove':'shrine';
 const setT=(x,y,t)=>{C.t[(y-C.cy*16)*16+(x-C.cx*16)]=t};const put=(x,y,o)=>{if(!saved)C.o[x+','+y]=o};
 if(C.poi==='ruin'||C.poi==='shrine'){for(let y=cy-3;y<=cy+3;y++)for(let x=cx-3;x<=cx+3;x++){setT(x,y,'P');if(!saved)delete C.o[x+','+y];const edge=Math.abs(x-cx)===3||Math.abs(y-cy)===3,gap=x===cx||y===cy;if(edge&&!gap&&hash2(x,y,sd+5)<(C.poi==='ruin'?.8:1))put(x,y,{k:'tuong',v:0})}
  put(cx,cy,{k:'ruong',v:0,lv,poi:C.poi});if(C.poi==='shrine'){C.d[(cx-2)+','+(cy-2)]={k:'den',v:0};C.d[(cx+2)+','+(cy-2)]={k:'den',v:0}}}
 else if(C.poi==='camp'){for(let y=cy-2;y<=cy+2;y++)for(let x=cx-2;x<=cx+2;x++){setT(x,y,'D');if(!saved)delete C.o[x+','+y]}put(cx,cy,{k:'ruong',v:0,lv,poi:'camp'});put(cx-2,cy-1,{k:'barrel',hp:1});put(cx+2,cy+1,{k:'barrel',hp:1});put(cx+1,cy-2,{k:'crate'})}
 else{for(let y=cy-3;y<=cy+3;y++)for(let x=cx-3;x<=cx+3;x++){setT(x,y,'G');if(!saved)delete C.o[x+','+y]}for(const[a,b]of[[-2,-2],[2,-2],[0,2]])setT(cx+a,cy+b,'A');put(cx,cy,{k:'ruong',v:0,lv,poi:'grove'});for(let i=0;i<8;i++){const a=i/8*6.283;C.d[Math.round(cx+Math.cos(a)*3)+','+Math.round(cy+Math.sin(a)*3)]={k:'hoa',v:i}}}}
function wDeco(C){const sd=S.wild.seed;for(let j=0;j<16;j++)for(let i=0;i<16;i++){const x=C.cx*16+i,y=C.cy*16+j,k=x+','+y;if(C.t[j*16+i]!=='G'||C.o[k]||C.d[k]||Math.hypot(x-WO,y-WO)<4)continue;const r=hash2(x,y,sd+9),b=C.b[j*16+i];
  if(b===1){if(r<.08)C.d[k]={k:'bush',v:x}}else if(b===5){if(r<.03)C.d[k]={k:'hoa',v:x};else if(r<.04)C.d[k]={k:'huongduong',v:0}}else{if(r<.05)C.d[k]={k:'hoa',v:x+y};else if(r<.075)C.d[k]={k:'bush',v:x}}}}
function keyC(k){const i=k.indexOf(',');if(i<0)return null;const x=+k.slice(0,i),y=+k.slice(i+1);if(!(x>=0&&y>=0))return null;return wChunk(x>>4,y>>4)}
function wProxy(f,track){return new Proxy({},{get(_,k){if(typeof k!=='string')return undefined;const C=keyC(k);return C?C[f][k]:undefined},
 set(_,k,v){const C=keyC(k);if(!C)return true;C[f][k]=v;if(track)wDirty(C);return true},deleteProperty(_,k){const C=keyC(k);if(!C)return true;if(k in C[f]){delete C[f][k];if(track)wDirty(C)}return true},
 has(_,k){if(typeof k!=='string')return false;const C=keyC(k);return!!C&&k in C[f]},ownKeys(){const L=[];for(const C of WC.values())for(const k in C[f])L.push(k);return L},
 getOwnPropertyDescriptor(_,k){const C=keyC(k);if(!C||!(k in C[f]))return undefined;return{value:C[f][k],enumerable:true,configurable:true,writable:true}}})}
function mkWild(){const m={id:'hoang',w:WO*2,h:WO*2,bld:[],spots:[],places:{},solidB:new Set(),exits:[],wild:1};
 m.get=(x,y)=>{if(x<0||y<0)return'T';const C=wChunk(x>>4,y>>4);return C.t[(y&15)*16+(x&15)]};
 m.set=(x,y,c)=>{const C=wChunk(x>>4,y>>4),i=(y&15)*16+(x&15);C.t[i]=c;C.tm[i]=c;wDirty(C)};
 m.obj=wProxy('o',1);m.soil=wProxy('s',1);m.deco=wProxy('d',0);m.farmable=()=>true;
 m.spots.push({x:WO,y:WO+1,k:'wgate'});
 const put=(x,y,o)=>{wChunk(x>>4,y>>4).o[x+','+y]=o};put(WO-1,WO,{k:'congtru'});put(WO+1,WO,{k:'congtru'});put(WO,WO,{k:'cong'});for(let y=WO;y<WO+4;y++){const C=wChunk(WO>>4,y>>4);C.t[(y&15)*16+(WO&15)]='D';delete C.o[WO+','+y]}
 return m}

// ---------- lưu, mở game ----------
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S&&r!==false){S.wild=S.wild||{seed:(Math.random()*1e6|0)+1,ch:{},seen:{},way:[],found:0,far:0,tents:[]};S.tmod=S.tmod||{};
 WC.clear();G.maps.hoang=mkWild();rebuildFarm();if(S.map==='hoang'&&!G.maps.hoang)S.map='farm'}return r}});
// cổng phía nam vườn + ô lát của người chơi trên vườn
const wGateY=()=>28+((S&&S.datM)||0)*8;
{const f=rebuildFarm;rebuildFarm=function(){f();const m=G.maps.farm;for(let y=26;y<wGateY()+2;y++)for(let x=18;x<20;x++){m.set(x,y,'D');delete m.obj[key(x,y)];delete m.deco[key(x,y)]}
 if(S.tmod)for(const k in S.tmod){const[x,y]=k.split(',').map(Number);m.set(x,y,S.tmod[k][0])}}}
// đi ra cổng nam → Miền Hoang
{const f=update;update=function(dt){f(dt);if(mode!=='play'||G.pause)return;
 if(S.map==='farm'&&S.py>wGateY()+1.45&&S.px>=18&&S.px<20)wGo(WO+.5,WO+2.3,0);
 if(S.map==='hoang'){const d=Math.round(Math.hypot(S.px-WO,S.py-WO));if(d>S.wild.far)S.wild.far=d;const b=wInfo(Math.floor(S.px),Math.floor(S.py))[1];if(b!==G.wb){if(G.wbT>1.2&&G.wb!=null)toast(BIOME[b]);G.wb=b;G.wbT=0}else G.wbT=(G.wbT||0)+dt;
  if(!S.wild.intro&&!G.dlgNext){S.wild.intro=1;ui.say('anhkhoa',['Ủa, bạn cũng ra Miền Hoang hả? Đất này rộng lắm, đi hoài không hết đâu.','Có rừng già, đầm sen, đồi đá có quặng. Nghe đồn còn tàn tích với rương cổ của người xưa.','Đi xa thì nhớ mang lều trại với cột mốc. Ở Bảng thiết kế, mục Đồ đặt đó.','Bản đồ ở nút trên góc, bấm vô xem mình đã đi tới đâu.'],'happy')}}}}
function wGo(x,y,dir){goMap('hoang',x,y);S.dir=dir||0;G.wb=null}

// ---------- tương tác ----------
const WLOOT=[[['quangdong',5],['than',3],['thachanh',1],['thuoc',2]],[['quangsat',4],['than',4],['ngoclam',1],['thuoc',3]],[['quangvang',3],['hongngoc',1],['thoisat',2],['banhchung',2]],[['thoivang',3],['kimcuong',1],['hongngoc',2],['suong',1]]];
function openWChest(m,k,o){const lv=Math.min(3,o.lv||0),r=Math.random,L=[];const gold=Math.round((80+r()*120)*(1+lv));S.gold+=gold;
 const pool=WLOOT[lv];L.push(pool[r()*pool.length|0]);const seeds=Object.keys(CROPS).filter(c=>CROPS[c].s.includes(S.season)&&!CROPS[c].fest);L.push(['h_'+seeds[r()*seeds.length|0],5]);if(o.poi==='shrine'&&r()<.5)L.push(['suong',1]);if(o.poi==='grove')L.push(['h_dautay',3]);
 m.obj[k]={...o,v:1};S.wild.found++;sfx('lv');toast('Mở rương cổ: +'+fmt(gold)+'đ','lv');for(const[id,n]of L){addItem(id,n);toast('Nhận '+ITEMS[id].n+(n>1?' ×'+n:''),'lv')}
 const nm={ruin:'Tàn tích cổ',shrine:'Miếu hoang',camp:'Trại bỏ hoang',grove:'Vườn cổ thụ'}[o.poi]||'Rương cổ';toast('Khám phá: '+nm+' ('+S.wild.found+')')}
function wBreak(m,tx,ty,o){const k=key(tx,ty);if(G.atk>0)return;G.atk=.22;G.swing=.28;if(!useEnergy(2))return;sfx('rock');o.hp=(o.hp||2)-1-S.tools.cuoc;pop(tx,ty,'#a8a49a');if(o.hp>0)return;delete m.obj[k];const L=[];
 if(o.k==='rock'){L.push(['da',2]);if(Math.random()<.1)L.push(['than',1]);gainXp('mine',3)}else if(o.k==='ore'){L.push([rareCut(['quangdong','quangsat','quangvang'][o.v]),o.v===2?1:1+(Math.random()<.3?1:0)]);gainXp('mine',6+o.v*4)}else{L.push([rareCut(['thachanh','ngoclam','hongngoc','kimcuong'][o.v]),1]);gainXp('mine',12)}
 for(const[id,n]of L)if(addItem(id,n))G.fx.push({k:'item',id,x:tx+.5,y:ty+.4,t:0,d:.8})}
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const m=curMap(),[tx,ty]=frontTile(),k=key(tx,ty),o=m.obj[k],it=selItem();
 const gRiu=it&&it.id==='riu'&&o&&o.pl;
 if(o&&o.k==='leu'&&!gRiu){return ui.confirm('Ngủ lại trong lều? Sáng mai thức dậy ngay tại đây.',()=>{G.tent={map:S.map,x:tx+.5,y:ty+1.85};sleep(0)})}
 if(o&&o.k==='cotmoc'&&!gRiu){G.wfrom=k;return ui.open('wtravel')}
 if(!m.wild)return f();
 if(o&&(o.k==='cong'||o.k==='congtru'))return ui.open('wtravel');
 if(o&&o.k==='ruong'&&!o.v)return openWChest(m,k,o);
 if(o&&o.k==='barrel'){delete m.obj[k];sfx('chop');const q=Math.random();if(q<.4)addItem('than',2);else if(q<.7)addItem('thuoc',1);else S.gold+=40;pop(tx,ty,'#a06c40');return}
 if(o&&(o.k==='rock'||o.k==='ore'||o.k==='gem')){if(it&&it.id==='cuoc')return wBreak(m,tx,ty,o);toast('Cầm cuốc để đập đá.');return}
 return f()}}
{const f=useSpot;useSpot=function(sp){if(sp.k==='wgate')return ui.open('wtravel');return f(sp)}}
// đặt đồ, lát nền ở Miền Hoang (và lát nền ở vườn)
function wPlaceOk(m,tx,ty){const k=key(tx,ty),t=m.get(tx,ty);return['G','D','R','S','P','O'].includes(t)&&!m.obj[k]&&!m.deco[k]&&!m.soil[k]&&!m.solidB.has(k)&&!m.spots.some(s=>s.x===tx&&s.y===ty)&&!(Math.floor(S.px)===tx&&Math.floor(S.py-.2)===ty)}
{const f=useItem;useItem=function(it,m,tx,ty,o){const I=ITEMS[it.id]||{},k=key(tx,ty);
 if(TILE_ITEM[it.id]){if(m.id!=='farm'&&!m.wild){toast('Chỉ lát được ở vườn nhà hoặc Miền Hoang.');return}const t=m.get(tx,ty);if(o||!['G','D','R','S','P','O'].includes(t)||t===TILE_ITEM[it.id]||m.soil[k]||m.solidB.has(k)){toast('Không lát được ở đây.');return}
  takeItem(it.id,1);if(m.id==='farm'){S.tmod[k]=[TILE_ITEM[it.id],S.tmod[k]?S.tmod[k][1]:t]}m.set(tx,ty,TILE_ITEM[it.id]);delete m.deco[k];sfx('plant');G.swing=.2;return}
 if(it.id==='cuoc'&&!o){const t=m.get(tx,ty);if(m.wild&&(t==='P'||t==='O')){const C=wChunk(tx>>4,ty>>4),i=(ty&15)*16+(tx&15);if(C.tm[i]){const base=wTile(tx,ty);m.set(tx,ty,base);addItem(t==='P'?'daplat':'sango',1);sfx('hoe');G.swing=.28;return}}
  if(m.id==='farm'&&S.tmod[k]){m.set(tx,ty,S.tmod[k][1]);addItem(S.tmod[k][0]==='P'?'daplat':'sango',1);delete S.tmod[k];sfx('hoe');G.swing=.28;return}}
 if(it.id==='cotmoc'&&!m.wild){toast('Cột mốc chỉ dựng được ở Miền Hoang.');return}
 if(m.wild&&(PLACE_OBJ[it.id]||I.t==='place')){if(!wPlaceOk(m,tx,ty)){toast('Không đặt được ở đây.');return}takeItem(it.id,1);m.obj[k]=PLACE_OBJ[it.id]?{k:PLACE_OBJ[it.id],pl:1,v:Math.random()*5|0}:{k:it.id};
  if(it.id==='cotmoc'){S.wild.way.push({x:tx,y:ty,n:'Cột mốc '+(S.wild.way.length+1)});toast('Đã dựng cột mốc. Có thể dịch chuyển tới đây từ cổng hoặc cột mốc khác.','lv')}sfx('plant');G.swing=.28;return}
 if(it.id==='riu'&&o&&o.pl&&['leu','cotmoc','tuong'].includes(o.k)){delete m.obj[k];addItem(o.k==='tuong'?'tuongda':o.k,1);if(o.k==='cotmoc')S.wild.way=S.wild.way.filter(w=>!(w.x===tx&&w.y===ty));sfx('chop');G.swing=.28;return}
 return f(it,m,tx,ty,o)}}
// ngủ lều: thức dậy tại lều; cây trồng ở Miền Hoang lớn mỗi đêm
{const f=sleep;sleep=function(...a){const tent=G.tent;G.tent=null;const r=f.apply(this,a);
 const ch=S.wild.ch;for(const ck in ch){const C=ch[ck];for(const k in C.o){const o=C.o[k];if(o.k!=='crop')continue;const s=C.s[k],Cr=CROPS[o.c.k];
   if(S.day===1&&!Cr.s.includes(S.season)){delete C.o[k];continue}if(s&&s.wet&&!o.c.ripe){o.c.d+=1+(s.fert&&Math.random()<.35?1:0);if(o.c.d>=Cr.days){o.c.d=Cr.days;o.c.ripe=1}}}
  for(const k in C.s)C.s[k].wet=S.weather!=='nang'?1:0;for(const k in C.o)if(C.o[k].k==='voi'){const[x,y]=k.split(',').map(Number);for(const[p,q]of[[1,0],[-1,0],[0,1],[0,-1]]){const s=C.s[(x+p)+','+(y+q)];if(s)s.wet=1}}}
 if(tent&&!a[0]){S.map=tent.map;S.px=tent.x;S.py=tent.y;S.dir=0;G.wb=null;save()}return r}}

// ---------- vẽ ----------
{const f=buildTiles;buildTiles=function(season){const had=TILES.R;f(season);if(had)return;TILES.R=[];for(let v=0;v<3;v++){const[c,x]=mkCv(16,16);const r=rng(v*91+7);P(x,0,0,16,16,'#a49a88');for(let i=0;i<40;i++)px(x,r()*16|0,r()*16|0,['#8e8474','#b8ae9a','#968c7a'][r()*3|0]);for(let i=0;i<3;i++){const a=r()*13|0,b=r()*13|0;P(x,a,b,3,2,'#7a7062');P(x,a,b,3,1,'#c8bea8')}TILES.R.push(c)}}}
{const f=objSprite;objSprite=function(k,v=0){if(!['leu','cotmoc','cong','congtru'].includes(k))return f(k,v);const id=k+'|'+v;if(OBJC[id])return OBJC[id];let c,x,H=16;
 if(k==='cong'){[c,x]=mkCv(16,16);return OBJC[id]={c,ox:0,oy:0}}
 if(k==='congtru'){H=34;[c,x]=mkCv(16,H);P(x,5,0,6,34,'#6e4628');P(x,5,0,2,34,'#a06c40');P(x,10,0,1,34,'#4a2c18');P(x,4,30,8,4,'#5e5c58')}
 else if(k==='leu'){H=22;[c,x]=mkCv(16,H);for(let y=2;y<20;y++){const w=(y-2)*.45;P(x,8-w|0,y,Math.max(1,w*2|0),1,y<6?'#d8a050':'#c88a3a');P(x,8-w|0,y,1,1,'#f0c070')}P(x,6,12,4,8,'#3a2414');P(x,7,13,2,7,'#1a0c04');P(x,7,0,2,3,'#6e4628');P(x,0,20,16,2,'#8a6a3a')}
 else{H=28;[c,x]=mkCv(16,H);const st=['#4a4a52','#6e6e78','#9a9aa4','#c8c8d0'];P(x,4,6,8,20,st[1]);P(x,4,6,2,20,st[2]);P(x,11,6,1,20,st[0]);P(x,3,24,10,4,st[0]);P(x,5,2,6,5,st[2]);P(x,6,1,4,1,st[3]);
  const g=.6+Math.sin((v||0)+1)*.2;x.fillStyle='#5ae0ff';x.globalAlpha=g;P(x,7,10,2,9,'#5ae0ff');P(x,6,13,4,1,'#5ae0ff');P(x,6,17,4,1,'#5ae0ff');x.globalAlpha=1;P(x,7,11,1,2,'#e0ffff')}
 return OBJC[id]={c:outline(c),ox:-1,oy:-(H-16)-1}}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const D={daplat:p=>{p(1,1,14,14,'#8a867c');for(const[a,b]of[[1,1],[8,1],[1,8],[8,8]]){p(a,b,7,7,'#b4b0a6');p(a,b,7,1,'#d4d0c8');p(a+6,b,1,7,'#6e6a62')}},
  sango:p=>{for(let i=0;i<4;i++){const c=['#b88a58','#a87a48','#c49464','#b08050'][i];p(1,1+i*3.5|0,14,4,c);p(1,1+i*3.5|0,14,1,'#d8b080');p(1,4+i*3.5|0,14,1,'#6e4a28')}}};
 if(D[k]){x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);D[k]((a,b,w,h,c)=>P(x,a,b,w,h,c));x.restore();return}return f(x,k,X,Y,Sz)}}
UIICON.map=x=>{P(x,4,6,24,20,'#6e4628');P(x,5,7,22,18,'#f0dca8');P(x,6,9,8,6,'#7fcf52');P(x,15,14,9,5,'#4a9ae8');P(x,10,17,5,5,'#9a948a');x.strokeStyle='#c8202a';x.lineWidth=1.5;x.beginPath();x.moveTo(7,22);x.lineTo(12,16);x.lineTo(18,12);x.lineTo(23,10);x.stroke();P(x,22,8,3,3,'#c8202a')};
{const f=extraDraw;extraDraw=function(D,m){f(D,m);
 if(m.id==='farm')D.push([wGateY()+1.2,9,x=>{const X=18*16,Y=wGateY()*16;for(const a of[-2,30]){P(x,X+a,Y-30,4,34,'#6e4628');P(x,X+a,Y-30,1,34,'#a06c40')}P(x,X-4,Y-34,40,6,'#8a5a32');P(x,X-4,Y-34,40,2,'#b07a46');P(x,X+4,Y-26,24,8,'#e8d8b0');x.font='bold 5px sans-serif';x.textAlign='center';x.fillStyle='#5a2a14';x.fillText('MIỀN HOANG',X+16,Y-20)}]);
 if(m.wild){D.push([WO+.95,9,x=>{const X=WO*16,Y=WO*16;P(x,X-18,Y-30,52,6,'#8a5a32');P(x,X-18,Y-30,52,2,'#b07a46');P(x,X-4,Y-22,24,9,'#e8d8b0');x.font='bold 5px sans-serif';x.textAlign='center';x.fillStyle='#5a2a14';x.fillText('VỀ NHÀ',X+8,Y-15)}]);
  for(const w of S.wild.way)if(Math.abs(w.x-S.px)<24&&Math.abs(w.y-S.py)<16)D.push([w.y+1,9,x=>{x.globalAlpha=.25+Math.sin(G.t*3)*.1;x.fillStyle='#5ae0ff';x.beginPath();x.ellipse(w.x*16+8,w.y*16+14,9,3,0,0,7);x.fill();x.globalAlpha=1}])}}}
{const f=render;render=function(){f();const m=curMap();if(!m.wild)return;const dx=Math.round(S.px-WO),dy=Math.round(S.py-WO);const b=wInfo(Math.floor(S.px),Math.floor(S.py))[1];
 const t=BIOME[b]+' · '+(dy<=0?'Bắc ':'Nam ')+Math.abs(dy)+' · '+(dx<0?'Tây ':'Đông ')+Math.abs(dx);ctx.setTransform(1,0,0,1,0,0);ctx.font=`800 ${13*DPR}px 'Be Vietnam Pro',sans-serif`;ctx.textAlign='left';const w=ctx.measureText(t).width,X=10*DPR,Y=(VH>500?76:60)*DPR;
 ctx.fillStyle='rgba(42,26,14,.85)';ctx.fillRect(X,Y,w+16*DPR,24*DPR);ctx.fillStyle='#ffe8b0';ctx.fillText(t,X+8*DPR,Y+17*DPR)}}

// ---------- bản đồ, dịch chuyển ----------
{const f=buildHud;buildHud=function(){f();$('#hbtn').insertAdjacentHTML('beforeend',`<button class="wb" data-o="bando" title="Bản đồ Miền Hoang (M)">${img('map')}</button>`)}}
addEventListener('keydown',e=>{if(mode!=='play'||e.target.tagName==='INPUT')return;if(e.key.toLowerCase()==='m'){PN==='bando'?ui.close():(!PN&&ui.open('bando'))}});
PANELS.bando=()=>{setTimeout(drawWMap,0);return['Bản đồ Miền Hoang',`<canvas id="wmap" width="400" height="220" class="fcv"></canvas><div class="row c"><span class="dim">Xa nhất ${S.wild.far} bước · ${S.wild.found} rương cổ · ${S.wild.way.length} cột mốc</span>${S.map==='hoang'?'':'<span class="dim">· Cổng nam vườn dẫn ra Miền Hoang</span>'}</div>`,1]};
function drawWMap(){const c=document.getElementById('wmap');if(!c)return;const x=c.getContext('2d'),W=c.width,H=c.height,s=6;x.fillStyle='#2a1e14';x.fillRect(0,0,W,H);
 const ctr=S.map==='hoang'?[S.px,S.py]:[WO,WO];const ccx=ctr[0]/16,ccy=ctr[1]/16;
 for(const k in S.wild.seen){const[a,b]=k.split(',').map(Number);const X=W/2+(a-ccx)*s,Y=H/2+(b-ccy)*s;if(X<-s||Y<-s||X>W||Y>H)continue;x.fillStyle=BIOC[S.wild.seen[k]];x.fillRect(X,Y,s,s)}
 const dot=(wx,wy,col,r)=>{const X=W/2+(wx/16-ccx)*s,Y=H/2+(wy/16-ccy)*s;x.fillStyle='#1a0c04';x.fillRect(X-r-1,Y-r-1,r*2+2,r*2+2);x.fillStyle=col;x.fillRect(X-r,Y-r,r*2,r*2)};
 dot(WO,WO,'#e8384a',3);for(const w of S.wild.way)dot(w.x,w.y,'#5ae0ff',3);if(S.map==='hoang')dot(S.px,S.py,'#ffffff',3);
 x.fillStyle='#ffe8b0';x.font='bold 11px sans-serif';x.textAlign='left';x.fillText('Đỏ: cổng về nhà · Xanh: cột mốc · Trắng: bạn',8,H-8);x.textAlign='right';x.fillText('B',W-10,16);P(x,W-13,19,1,10,'#ffe8b0')}
PANELS.wtravel=()=>{const here=S.map==='hoang'?[S.px,S.py]:null;const L=[];if(S.map==='hoang')L.push(`<button class="sb" data-wt="home">Về vườn nhà</button>`);L.push(`<button class="sb alt" data-wt="gate">Cổng Miền Hoang</button>`);
 S.wild.way.forEach((w,i)=>L.push(`<button class="sb alt" data-wt="${i}">${esc(w.n)} · ${w.y<=WO?'B':'N'}${Math.abs(w.y-WO)} ${w.x<WO?'T':'Đ'}${Math.abs(w.x-WO)}</button>`));
 return['Dịch chuyển',`<p class="dim">Chạm để đi tới. Dựng thêm cột mốc (Bảng thiết kế · Đồ đặt) để mở điểm dịch chuyển mới.</p><div class="flr">${L.join('')}</div>`,1]};
$('#pn').addEventListener('click',e=>{const t=e.target.closest('button');if(!t||t.dataset.wt==null)return;const v=t.dataset.wt;ui.close();
 if(v==='home'){goMap('farm',19,wGateY()+.4);S.dir=1;return}if(v==='gate')return wGo(WO+.5,WO+2.3,0);const w=S.wild.way[+v];if(w){wGo(w.x+.5,w.y+1.85,0);sfx('down')}});
