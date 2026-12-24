'use strict';
// ================= HANG ĐÁ: ĐÀO QUẶNG · ĐÁNH QUÁI · LÒ NUNG · RÈN VŨ KHÍ =================
// Lối vào: đi hết đường làng về phía đông → Chân núi → Hang Đá. 40 tầng, mỗi 5 tầng có thang dây để xuống thẳng.

// ---------- dữ liệu ----------
SKILLS.mine='Khai mỏ';
Object.assign(SOLID_OBJ,{rock:1,ore:1,gem:1,barrel:1,ruong:1,nhu:1,lonung:1});
const WEAP={rua:{dmg:6,cd:.36},kiemdong:{dmg:13,cd:.32},kiemsat:{dmg:22,cd:.3},kiemngoc:{dmg:36,cd:.26},kiembk:{dmg:50,cd:.24}};
Object.assign(ITEMS,{
 rua:{n:'Dao rựa cũ',t:'weapon'},kiemdong:{n:'Kiếm đồng',t:'weapon'},kiemsat:{n:'Kiếm thép',t:'weapon'},kiemngoc:{n:'Kiếm ngọc bích',t:'weapon'},kiembk:{n:'Kiếm bạch kim',t:'weapon'},
 quangdong:{n:'Quặng đồng',t:'res',price:5},quangsat:{n:'Quặng sắt',t:'res',price:10},quangvang:{n:'Quặng vàng',t:'res',price:25},than:{n:'Than đá',t:'res',price:15},
 quangbac:{n:'Quặng bạc',t:'res',price:16},quangbk:{n:'Quặng bạch kim',t:'res',price:45},thoibac:{n:'Thỏi bạc',t:'res',price:150},thoibk:{n:'Thỏi bạch kim',t:'res',price:450},
 thoidong:{n:'Thỏi đồng',t:'res',price:60},thoisat:{n:'Thỏi sắt',t:'res',price:120},thoivang:{n:'Thỏi vàng',t:'res',price:250},
 thachanh:{n:'Thạch anh',t:'gem',price:300},ngoclam:{n:'Ngọc lam',t:'gem',price:800},hongngoc:{n:'Hồng ngọc',t:'gem',price:1600},kimcuong:{n:'Kim cương',t:'gem',price:4500},
 nhot:{n:'Nhựa nhớt',t:'loot',price:5},canhdoi:{n:'Cánh dơi',t:'loot',price:15},vobo:{n:'Vỏ bọ giáp',t:'loot',price:30},lantinh:{n:'Lân tinh',t:'loot',price:60},
 thuoc:{n:'Cao lá hồi máu',t:'heal',price:40,hp:60},lonung:{n:'Lò nung',t:'place',price:50},ngocsen:{n:'Ngọc Sen Hạ',t:'special',price:0}});
PLACE_OBJ.lonung='lonung';
BP_ITEM.push({id:'lonung',n:'Lò nung quặng',out:1,need:{da:25,quangdong:20},gold:0});
RECIPES.push({id:'thuoc',n:'Cao lá hồi máu ×2',out:['thuoc',2],need:{nhot:4,rauma:1},lv:['mine',1],d:'Hồi 60 máu khi ăn.'});
// nâng cấp công cụ bây giờ cần thỏi kim loại
UPG.binh[0].need={thoidong:5};UPG.binh[1].need={thoisat:5};UPG.cuoc[0].need={thoidong:5};UPG.cuoc[1].need={thoisat:5};
UPG.riu[0].need={thoidong:5};UPG.riu[1].need={thoisat:5};UPG.cau[1].need={go:40,thoisat:3};
const FORGE=[{id:'kiemdong',need:{thoidong:8,thachanh:1},gold:1500},{id:'kiemsat',need:{thoisat:8,thachanh:2},gold:4000},{id:'kiemngoc',need:{thoivang:8,ngoclam:3},gold:9000},{id:'kiembk',need:{thoibk:6,kimcuong:2},gold:15000}];
const SMELT={quangdong:'thoidong',quangsat:'thoisat',quangvang:'thoivang',quangbac:'thoibac',quangbk:'thoibk'};
// quặng theo thứ tự cục quặng trong hang (o.v): đồng, sắt, vàng, bạc, bạch kim
const ORE_ID=['quangdong','quangsat','quangvang','quangbac','quangbk'];
const SMELT_MIN={quangdong:180,quangsat:300,quangvang:420,quangbac:360,quangbk:540};
// càng xuống sâu càng ra kim loại quý: trọng số mỗi loại quặng theo tầng
// vàng, kim cương hiếm: phần lớn lần đào ra quặng sắt / hồng ngọc thay vào
const rareCut=id=>id==='quangvang'&&Math.random()<.6?'quangsat':id==='kimcuong'&&Math.random()<.8?'hongngoc':id;
function oreW(fl){return[Math.max(0,1-fl/32)*10,fl<5?0:8*Math.max(.1,1-Math.abs(fl-18)/20),fl<24?0:2*Math.min(1,(fl-23)/14),fl<15?0:6*Math.max(.25,1-Math.abs(fl-32)/24),fl<35?0:1.2+(fl-35)*.2]}
function pickOre(fl,r){const w=oreW(fl);let q=(r||Math.random)()*w.reduce((a,b)=>a+b,0);for(let i=0;i<w.length;i++){if((q-=w[i])<0)return i}return 0}
const MON={nhot:{n:'Nhớt Bùn',hp:14,dmg:5,sp:1.5,xp:4,drop:[['nhot',.6],['than',.12]]},
 doi:{n:'Dơi Hang',hp:10,dmg:6,sp:2.3,fly:1,xp:5,drop:[['canhdoi',.45],['than',.05]]},
 bo:{n:'Bọ Giáp Đá',hp:34,dmg:9,sp:1.1,def:3,xp:9,drop:[['vobo',.5],['than',.3]]},
 ma:{n:'Ma Trơi',hp:42,dmg:13,sp:1.4,ghost:1,xp:14,drop:[['lantinh',.55]]}};
const MINE_MAX=60;
const CHEST={5:[['thoidong',5]],10:[['kiemdong',1]],15:[['thoisat',5]],20:[['kiemsat',1]],25:[['thoivang',5]],30:[['kiemngoc',1]],35:[['kimcuong',1]],40:[['ngocsen',1],['thoivang',10]],45:[['thoibac',5]],50:[['thoibk',3]],55:[['kimcuong',2]],60:[['kiembk',1],['thoibk',5]]};
GOALS.push({k:'hang',n:'Xuống tầng 5 Hang Đá',t:s=>s.mine&&s.mine.max>=5},{k:'nung',n:'Nung một thỏi đồng',t:s=>s.st.smelt>0},{k:'hang20',n:'Xuống tầng 20 Hang Đá',t:s=>s.mine&&s.mine.max>=20});
NPCS.chuba.love.push('thoivang','thoibk');NPCS.batu.love=NPCS.batu.love||[];NPCS.batu.love.push('thoibac');NPCS.chuba.like.push('thoidong','quangsat');NPCS.utmay.love.push('ngoclam');NPCS.batu.like.push('thachanh');NPCS.cudo.love.push('hongngoc');NPCS.anhkhoa.like.push('than');
const absMin=()=>S.days*1440+S.min;
// cộng thêm: Ngọc Sen dâng Đình +20, lần đầu hạ Thần Giữ Mỏ +20 (trước đây cộng thẳng nên mất khi lên cấp/tải lại)
const hmaxCalc=()=>100+5*skLv('mine')+(S&&S.mine&&S.mine.sen?20:0)+(S&&S.mine&&S.mine.bossK?20:0);
{const f=emaxCalc;emaxCalc=function(){return f()+3*skLv('mine')}}
{const f=gainXp;gainXp=function(k,n){const l=skLv(k);f(k,n);if(k==='mine'&&skLv(k)>l){S.hmax=hmaxCalc();S.hp=S.hmax}}}

// ---------- âm thanh thêm ----------
{const f=sfx;const X={hit:[320,110,'square',.06],hurt:[240,80,'sawtooth',.16],rock:[150,60,'square',.07],down:[520,180,'triangle',.3],die:[600,90,'square',.18]};
 sfx=function(k){if(!X[k])return f(k);if(MUTE)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime,s=X[k];o.connect(g);g.connect(AC.destination);o.type=s[2];o.frequency.setValueAtTime(s[0],t);o.frequency.exponentialRampToValueAtTime(s[1],t+s[3]);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+s[3]+.05);o.start(t);o.stop(t+s[3]+.06)}catch(e){}}}

// ---------- ô nền hang ----------
const CAVEP=[{f:['#6e5e4c','#7c6a56','#5e5042','#8a7660'],k:['#2e2620','#3c322a','#4a3e34'],j:['#5a4a3a','#76624c','#3e3228','#94806a']},
 {f:['#7a4c3a','#8a5a46','#683e30','#9a6a52'],k:['#2e1a18','#3e2420','#4e2e28'],j:['#6a3a2e','#8a4e3a','#4a2a22','#a8664c']},
 {f:['#3e4a68','#4a5878','#343e5a','#5a6a8c'],k:['#181c30','#222842','#2c3454'],j:['#38487a','#5a70a8','#28345a','#7a90c8']}];
{const f=buildTiles;buildTiles=function(season){const had=TILES.c0;f(season);if(had&&TILES.c0)return;
 const mk=(k,fn,n=1)=>{TILES[k]=[];for(let v=0;v<n;v++){const[c,x]=mkCv(16,16);fn(x,rng(v*53+k.charCodeAt(0)*7+k.charCodeAt(1)));TILES[k].push(c)}};
 for(let t=0;t<3;t++){const C=CAVEP[t];
  mk('c'+t,(x,r)=>{P(x,0,0,16,16,C.f[0]);for(let i=0;i<40;i++)px(x,r()*16|0,r()*16|0,C.f[1+(r()*3|0)]);for(let i=0;i<2;i++){const a=r()*13|0,b=r()*13|0;P(x,a,b,3,2,C.f[2]);P(x,a,b,3,1,C.f[3])}if(t===2&&r()<.5){px(x,r()*16|0,r()*16|0,'#bfe8ff')}},4);
  mk('k'+t,(x,r)=>{P(x,0,0,16,16,C.k[0]);for(let i=0;i<5;i++){const a=r()*12|0,b=r()*12|0;P(x,a,b,5,4,C.k[1]);P(x,a+1,b,3,1,C.k[2])}},3);
  mk('j'+t,(x,r)=>{P(x,0,0,16,16,C.j[0]);P(x,0,0,16,3,C.j[3]);P(x,0,3,16,1,C.j[2]);for(let i=0;i<6;i++){const a=r()*15|0,b=4+r()*9|0;P(x,a,b,1,3+(r()*3|0),C.j[2]);px(x,a+1,b,C.j[1])}P(x,0,13,16,3,C.j[2]);P(x,0,15,16,1,'#140e0a');
   if(t===2)for(let i=0;i<2;i++){const a=2+r()*11|0,b=5+r()*6|0;P(x,a,b,2,4,'#9ae0ff');px(x,a,b,'#fff')}},3)}}}
const isWall=t=>t&&(t[0]==='k'||t[0]==='j')&&t.length===2;
{const f=solidAt;solidAt=function(m,x,y){if(isWall(m.get(x,y)))return true;return f(m,x,y)}}
// bản đồ ngoài trời mặc định trả về 'T' ngoài biên; trong hang thì là vách
{const f=mkMap;mkMap=function(id,w,h){const m=f(id,w,h);if(id==='hang'){const g=m.get;m.get=(x,y)=>x<0||y<0||x>=w||y>=h?'k0':g(x,y)}return m}}

// ---------- vật thể trong hang ----------
const ROCKC=[['#4e4640','#6e645a','#948a7e','#bab0a2'],['#5a3428','#7a4a38','#9a6650','#c08a70'],['#2e3654','#46507a','#6070a0','#8a9ac8']];
const OREC=[['#e07a3a','#ffb070'],['#c8ccd8','#ffffff'],['#ffcc33','#fff4a0'],['#eef4ff','#9ab8e8'],['#9ff0e0','#ffffff']];
const GEMC=[['#f0e8f0','#ffffff'],['#3ac8e0','#bff4ff'],['#e8384a','#ffb0b8'],['#c8f4ff','#ffffff']];
{const f=objSprite;objSprite=function(k,v=0){const own={rock:1,ore:1,gem:1,barrel:1,ladder:1,ladup:1,ruong:1,nhu:1,namphat:1,lonung:1};if(!own[k])return f(k,v);
 const id=k+'|'+v;if(OBJC[id])return OBJC[id];let H=16;const[c0,x0]=mkCv(16,32);let c=c0,x=x0;const mk=h=>{H=h;[c,x]=mkCv(16,h)};const r=rng(v*31+k.length*7);
 switch(k){
  case'rock':{mk(16);const t=v/10|0,s=v%10;const C=ROCKC[t];ball(x,8,10,s===1?6:7,s===2?5:4,C,r);if(s!==1)ball(x,5,11,3,3,C,r);px(x,9,9,C[3]);px(x,10,9,C[3]);px(x,7,13,C[0]);break}
  case'ore':{mk(16);const C=ROCKC[0],O=OREC[v];ball(x,8,10,7,5,C,r);for(const[a,b]of[[5,8],[9,7],[11,11],[6,12],[8,10]]){P(x,a,b,2,2,O[0]);px(x,a,b,O[1])}break}
  case'gem':{mk(16);const C=ROCKC[1],O=GEMC[v];ball(x,8,11,7,4,C,r);for(const[a,b,h]of[[5,5,6],[8,3,8],[11,6,5]]){P(x,a,b,2,h,O[0]);px(x,a,b,O[1]);px(x,a,b+1,O[1])}break}
  case'barrel':{mk(18);const w=['#5e3a20','#7e5230','#a06c40','#c08a54'];P(x,3,4,10,13,w[1]);P(x,2,6,12,9,w[1]);P(x,4,4,3,13,w[2]);P(x,11,5,2,12,w[0]);for(const y of[6,12])P(x,2,y,12,1,'#3a3a40');P(x,3,3,10,2,w[3]);P(x,4,3,8,1,'#e0b070');break}
  case'ladder':{mk(16);P(x,2,3,12,11,'#140c08');P(x,3,4,10,9,'#0a0604');P(x,2,2,12,1,'#5a4a3a');for(const a of[4,10])P(x,a,2,2,10,'#a06c40');for(let y=4;y<12;y+=3)P(x,4,y,8,1,'#c08a54');break}
  case'ladup':{mk(30);for(const a of[3,11])P(x,a,0,2,30,'#8a5a32');for(let y=3;y<30;y+=4){P(x,3,y,10,2,'#b07a46');P(x,3,y,10,1,'#d8a468')}P(x,1,28,14,2,'#3a2a1a');break}
  case'ruong':{mk(16);const w=['#5e3a20','#8a5a32','#b07a46','#d8a468'];if(v){P(x,1,6,14,9,w[1]);P(x,2,7,12,4,'#140c08');P(x,1,1,14,5,w[2]);P(x,1,1,14,1,w[3]);P(x,3,8,10,2,'#ffd23f')}else{P(x,1,5,14,10,w[1]);P(x,1,5,14,4,w[2]);P(x,1,5,14,1,w[3]);P(x,1,9,14,1,w[0])}
   P(x,1,v?6:9,1,6,'#c8a040');P(x,14,v?6:9,1,6,'#c8a040');P(x,7,v?11:8,2,3,'#ffd23f');break}
  case'nhu':{mk(24);const C=ROCKC[v];for(let i=0;i<3;i++){const X=3+i*4,h=10+((i*7+v*3)%3)*4;for(let y=0;y<h;y++){const w=Math.max(1,Math.round(3*(y/h))+1);P(x,X+2-(w>>1),24-h+y,w,1,C[y<h*.3?2:1]);px(x,X+2-(w>>1),24-h+y,C[0])}}P(x,1,22,14,2,C[0]);break}
  case'namphat':{mk(16);for(const[a,b,s]of[[4,12,2],[9,10,3],[12,13,2]]){P(x,a,b,1,15-b,'#d8d0c0');ball(x,a,b,s,s-1,['#1a5a6a','#2a9aaa','#5ae0e0','#c8ffff'])}break}
  case'lonung':{mk(26);const st=['#4a4440','#6e6660','#948a82','#bab0a6'];P(x,2,8,12,17,st[1]);for(let y=8;y<25;y+=4)for(let i=0;i<3;i++){const X=2+i*4+(y%8?2:0);P(x,X,y,4,4,st[1+((i+y)%2)]);P(x,X,y,4,1,st[3]);P(x,X+3,y,1,4,st[0])}
   P(x,4,1,8,8,st[2]);P(x,4,1,8,1,st[3]);P(x,6,0,4,2,st[0]);P(x,5,15,6,6,'#1a1008');if(v){P(x,6,17,4,4,'#ff8a2a');P(x,7,18,2,2,'#ffe066')}P(x,1,24,14,2,st[0]);break}}
 const o=outline(c);return OBJC[id]={c:o,ox:-1,oy:-(H-16)-1}}}

// ---------- chân núi ----------
function genNui(){const m=mkMap('nui',30,20);const r=rng(911);
 rect(m,0,0,29,4,'k0');rect(m,0,5,29,5,'j0');rect(m,29,0,29,19,'T');rect(m,0,19,29,19,'T');rect(m,0,6,0,19,'T');
 for(let x=0;x<30;x++)if(r()<.5)m.set(x,6,'T');for(let i=0;i<10;i++){const x=1+r()*27|0;m.set(x,18,'T')}
 rect(m,0,14,15,15,'D');rect(m,14,6,15,15,'D');rect(m,12,6,17,7,'D');
 for(let x=12;x<=17;x++)m.set(x,6,'D');
 m.mouth=[13,3];// miệng hang rộng 4 ô, ở hàng 3-5
 for(let x=13;x<=16;x++)m.spots.push({x,y:6,k:'hang'});
 m.places={};m.exits=[{x0:0,y0:14,y1:15,to:'lang',tx:LX(42),ty:null}];m.farmable=()=>false;
 for(let i=0;i<14;i++){const x=2+r()*26|0,y=8+r()*10|0;if(m.get(x,y)==='G'&&!(x>=12&&x<=17))m.obj[key(x,y)]={k:'stone',hp:1}}
 for(let i=0;i<20;i++){const x=1+r()*28|0,y=7+r()*12|0;deco(m,x,y,r()<.55?'bush':'hoa',i)}
 for(let i=0;i<6;i++){const x=2+r()*26|0;if(Math.abs(x-14.5)>3)deco(m,x,6,'nhu',0)}
 return m}
{const f=genLang;genLang=function(){const m=f();m.exits.push({x0:LX(43),y0:14,y1:15,to:'nui',tx:1,ty:null});return m}}
function ensureNui(){if(!G.maps.nui)G.maps.nui=genNui();if(!G.maps.lang.exits.some(e=>e.to==='nui'))G.maps.lang.exits.push({x0:LX(43),y0:14,y1:15,to:'nui',tx:1,ty:null})}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S&&r!==false){S.mine=S.mine||{max:0,chest:[],intro:0};S.skills.mine=S.skills.mine||0;S.st.smelt=S.st.smelt||0;
 S.hmax=hmaxCalc();if(S.hp==null)S.hp=S.hmax;S.emax=emaxCalc();ensureNui();if(S.map==='hang'){S.map='nui';S.px=14.5;S.py=7.2}}return r}});
{const f=sleep;sleep=function(passed,lost){S.hp=passed?Math.max(S.hp||0,Math.round(S.hmax*.5)):S.hmax;G.mon=[];delete G.maps.hang;return f(passed,lost)}}

// ---------- tạo tầng hang ----------
function mineTier(f){return f>26?2:f>13?1:0}
function genHang(fl){const t=mineTier(fl),rest=fl%5===0,W=rest?16:28,H=rest?12:20;const m=mkMap('hang',W,H);m.cave=1;m.indoor=1;m.tier=t;m.floor=fl;m.farmable=()=>false;m.exits=[];m.places={};
 const r=rng(fl*7919+S.days*131+(Math.random()*1e6|0));const F='c'+t;m.t.fill('k'+t);let sx,sy;
 if(rest){rect(m,2,2,W-3,H-3,F);sx=W>>1;sy=2}
 else{sx=4+r()*(W-8)|0;sy=2;let x=sx,y=sy+1,n=0;m.set(sx,sy,F);
  for(let walker=0;walker<5;walker++){x=walker?2+r()*(W-4)|0:sx;y=walker?3+r()*(H-6)|0:sy+1;if(walker&&m.get(x,y)!==F){// nối về hang chính
    let cx=x,cy=y;while(m.get(cx,cy)!==F&&Math.abs(cx-sx)+Math.abs(cy-sy)>0){m.set(cx,cy,F);if(r()<.5)cx+=Math.sign(sx-cx);else cy+=Math.sign(sy+1-cy)}}
   for(let i=0;i<520;i++){m.set(x,y,F);if(r()<.35)m.set(Math.min(W-3,x+1),y,F);if(r()<.35)m.set(x,Math.min(H-3,y+1),F);const d=r()*4|0;x=Math.max(2,Math.min(W-3,x+DIRV[d][0]));y=Math.max(3,Math.min(H-3,y+DIRV[d][1]))}}}
 m.set(sx,sy+1,F);m.set(sx,sy+2,F);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(m.get(x,y)[0]==='k'&&m.get(x,y+1)===F&&y<H-1)m.set(x,y,'j'+t);
 m.set(sx,sy,F);m.obj[key(sx,sy)]={k:'ladup'};m.start=[sx,sy+1];
 const far=(x,y)=>Math.abs(x-sx)+Math.abs(y-sy)>3;
 if(rest){const cx=W>>1,cy=H>>1;if(!S.mine.chest.includes(fl))m.obj[key(cx,cy)]={k:'ruong',v:0};if(fl<MINE_MAX)m.obj[key(cx,H-4)]={k:'ladder'};m.ladder=1;
  for(const[a,b]of[[3,3],[W-4,3],[3,H-4],[W-4,H-4]])m.deco[key(a,b)]={k:t===2?"namphat":"nhu",v:t};m.mon=[];return m}
 let rocks=0;
 for(let y=2;y<H-1;y++)for(let x=1;x<W-1;x++){if(m.get(x,y)!==F||!far(x,y))continue;const v=r();
  if(v<.36){let o;const q=r();
   const oc=Math.min(.25,.11+fl*.003);if(q<oc){const ore=pickOre(fl,r);o={k:'ore',v:ore,hp:2+t+(ore>=3?1:0)}}
   else if(q<oc+Math.min(.018,.007+fl*.0002)){const g=t===0?(r()<.8?0:1):t===1?(r()<.5?1:2):(r()<.04+Math.max(0,fl-40)*.003?3:r()<.5?2:1);o={k:'gem',v:g,hp:2+t}}
   else if(q<oc+Math.min(.05,.025+fl*.0006)+.025)o={k:'barrel',hp:1};
   else o={k:'rock',v:t*10+(r()*3|0),hp:1+t};
   m.obj[key(x,y)]=o;if(o.k!=='barrel')rocks++}
  else if(v<.39&&isWall(m.get(x,y-1)))m.deco[key(x,y)]={k:'nhu',v:t};
  else if(v<.41&&(t===2||r()<.3))m.deco[key(x,y)]={k:'namphat',v:0}}
 m.rocks=rocks;m.rocks0=rocks;
 // quái
 const kinds=t===0?(fl<4?['nhot']:['nhot','nhot','doi']):t===1?['nhot','doi','bo','bo']:['bo','ma','doi','ma','nhot'];const n=3+t*2+(r()*3|0)+Math.floor(fl/10);const L=[];
 for(let i=0;i<n*20&&L.length<n;i++){const x=1+r()*(W-2)|0,y=2+r()*(H-3)|0;if(m.get(x,y)!==F||m.obj[key(x,y)]||m.deco[key(x,y)]||Math.abs(x-sx)+Math.abs(y-sy)<7)continue;const k=kinds[r()*kinds.length|0],M=MON[k],sc=1+t*.85+(fl%13)*.04+fl*.015+Math.max(0,fl-40)*.06;
  L.push({k,x:x+.5,y:y+.6,hp:Math.round(M.hp*sc),hp0:Math.round(M.hp*sc),dmg:Math.round(M.dmg*(1+t*.6+fl*.008+Math.max(0,fl-40)*.03)),t:r()*2,kb:0,kx:0,ky:0,fl:0,f:1,hop:0,tier:t})}
 m.mon=L;return m}
let MFX=[];G.mon=[];G.inv=0;G.atk=0;
function enterFloor(fl){const m=genHang(fl);G.maps.hang=m;G.mon=m.mon;MFX=[];S.mine.cur=fl;if(fl>S.mine.max)S.mine.max=fl;goMap('hang',m.start[0]+.5,m.start[1]+.85);S.dir=0;sfx('down');
 toast('Hang Đá · Tầng '+fl+(fl%5===0?' · Chỗ nghỉ chân':''),fl%5===0?'lv':'');if(fl===40)toast('Có gì đó sáng lấp lánh... Dưới nữa còn Hầm Sâu.','lv');if(fl===41)toast('Hầm Sâu: quặng bạch kim, quái dữ hơn hẳn.','lv');if(fl===MINE_MAX)toast('Đáy Hầm Sâu!','lv')}

// ---------- tương tác trong hang ----------
function frontObj(m){const[tx,ty]=frontTile();const k=key(tx,ty);if(m.obj[k])return[tx,ty,m.obj[k]];const hx=Math.floor(S.px),hy=Math.floor(S.py-.2);const o=m.obj[key(hx,hy)];return o?[hx,hy,o]:[tx,ty,null]}
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const m=curMap();
 if(m.id==='farm'){const[tx,ty]=frontTile(),o=m.obj[key(tx,ty)];if(o&&o.k==='lonung')return furnace(o,tx,ty)}
 const it=selItem(),W=it&&WEAP[it.id];
 if(m.id!=='hang')return f();
 const[tx,ty,o]=frontObj(m);
 if(o&&o.k==='ladder'){if(m.floor>=MINE_MAX)return;return enterFloor(m.floor+1)}
 if(o&&o.k==='ladup'){goMap('nui',14.5,7.3);S.dir=0;G.mon=[];return}
 if(o&&o.k==='ruong'&&!o.v)return openChest(m,o);
 if(W)return attack();
 if(o&&(o.k==='rock'||o.k==='ore'||o.k==='gem'||o.k==='barrel')){if(o.k==='barrel')return breakObj(m,tx,ty,o,9);if(it&&it.id==='cuoc')return mineHit(m,tx,ty,o);toast('Cầm cuốc để đập đá, cầm dao để chém quái.');return}
 return f()}}
function mineHit(m,tx,ty,o){if(G.atk>0)return;G.atk=.22;G.swing=.28;if(!useEnergy(skLv('mine')>=5?1:2))return;sfx('rock');G.shake=.08;
 o.hp-=1+S.tools.cuoc;pop(tx,ty,ROCKC[m.tier][2]);if(o.hp<=0)breakObj(m,tx,ty,o)}
function breakObj(m,tx,ty,o){const k=key(tx,ty);delete m.obj[k];const t=m.tier,L=[];
 if(o.k==='rock'){L.push(['da',1+(Math.random()<.25?1:0)]);if(Math.random()<.06+t*.02)L.push(['than',1]);if(Math.random()<.004)L.push([['thachanh','ngoclam','hongngoc'][t],1]);gainXp('mine',2+t)}
 else if(o.k==='ore'){const id=ORE_ID[o.v]||'quangdong',fl=m.floor||1;L.push([id,id==='quangvang'?1:1+(Math.random()<.25+skLv('mine')*.04+fl*.006?1:0)+(fl>40&&Math.random()<(fl-40)*.02?1:0)]);if(Math.random()<.1)L.push(['than',1]);gainXp('mine',6+o.v*4)}
 else if(o.k==='gem'){L.push([['thachanh','ngoclam','hongngoc','kimcuong'][o.v],1]);gainXp('mine',10+o.v*5)}
 else if(o.k==='barrel'){const q=Math.random();if(q<.3)L.push(['than',1+(Math.random()*2|0)]);else if(q<.5)L.push(['thuoc',1]);else if(q<.7)L.push([rareCut(ORE_ID[pickOre(m.floor||1)]),2]);else if(q<.8)S.gold+=10+t*15;sfx('chop')}
 for(const[id,n]of L)if(addItem(id,n))G.fx.push({k:'item',id,x:tx+.5,y:ty+.4,t:0,d:.8});
 if(o.k!=='barrel'){m.rocks--;const p=.025+(m.rocks<m.rocks0*.35?.2:0)+(G.mon.every(q=>q.hp<=0)?.05:0);if(!m.ladder&&(Math.random()<p||m.rocks<=2)){m.obj[k]={k:'ladder'};m.ladder=1;sfx('down');toast('Lộ ra một cái thang xuống!')}}}
function openChest(m,o){o.v=1;const fl=m.floor;S.mine.chest.push(fl);sfx('lv');for(const[id,n]of CHEST[fl]||[['thachanh',3]]){addItem(id,n);G.fx.push({k:'item',id,x:S.px,y:S.py-1.4,t:0,d:1.3});toast('Mở rương: '+ITEMS[id].n+(n>1?' ×'+n:''),'lv')}
 if(fl===40)setTimeout(()=>ui.say('cudo',['(Tiếng Cụ Đồ văng vẳng trong trí nhớ)','"Người xưa kể: dưới chân núi có viên ngọc hình hoa sen, ai tìm được thì mùa màng tươi tốt."','"Nếu cháu tìm thấy, đem dâng lên Đình nghe."'],'',1),400)}
function attack(){if(G.atk>0)return;const it=selItem(),W=WEAP[it.id];G.atk=W.cd;G.swing=.28;sfx('cut');const[dx,dy]=DIRV[S.dir],hx=S.px+dx*.85,hy=S.py-.4+dy*.75;
 MFX.push({k:'slash',x:hx,y:hy,dir:S.dir,t:0,d:.16});if(S.map!=='hang')return;const m=curMap();
 for(const q of G.mon)if(q.hp>0&&Math.hypot(q.x-hx,q.y-.3-hy)<1.05)hitMon(q,W.dmg);
 const[tx,ty]=frontTile(),o=m.obj[key(tx,ty)];if(o&&o.k==='barrel')breakObj(m,tx,ty,o)}
function hitMon(q,dmg){const M=MON[q.k];let d=Math.max(1,Math.round((dmg+skLv('mine')*.6-(M.def||0))*(.85+Math.random()*.3)));const crit=Math.random()<.08;if(crit)d*=2;q.hp-=d;q.fl=.18;sfx('hit');
 const a=Math.atan2(q.y-S.py,q.x-S.px);q.kb=.18;q.kx=Math.cos(a)*7;q.ky=Math.sin(a)*7;MFX.push({k:'num',x:q.x,y:q.y-1,n:d,c:crit?'#ffd23f':'#fff',t:0,d:.7});
 if(q.hp<=0){sfx('die');gainXp('mine',M.xp+q.tier*4);for(let i=0;i<10;i++)G.fx.push({k:'spark',x:q.x,y:q.y-.4,vx:(Math.random()-.5)*4,vy:-Math.random()*3,t:0,d:.5,c:monCol(q)[2]});
  for(const[id,p]of M.drop)if(Math.random()<p&&addItem(id,1))G.fx.push({k:'item',id,x:q.x,y:q.y-.5,t:0,d:.8});
  const m=curMap(),X=Math.floor(q.x),Y=Math.floor(q.y),k=key(X,Y);if(!m.ladder&&!m.obj[k]&&!solidAt(m,X,Y)&&(Math.random()<.12||G.mon.every(o=>o.hp<=0)&&Math.random()<.5)){m.obj[k]={k:'ladder'};m.ladder=1;toast('Lộ ra một cái thang xuống!')}}}
function hurt(n,from){if(G.inv>0||S.hp<=0)return;S.hp-=n;G.inv=1;G.shake=.2;sfx('hurt');MFX.push({k:'num',x:S.px,y:S.py-2,n,c:'#ff6a6a',t:0,d:.8});
 if(from){const a=Math.atan2(S.py-from.y,S.px-from.x),m=curMap();for(let i=0;i<6;i++){const nx=S.px+Math.cos(a)*.1,ny=S.py+Math.sin(a)*.1;if(!blocked(m,nx,S.py))S.px=nx;if(!blocked(m,S.px,ny))S.py=ny}}
 if(S.hp<=0)faint()}
function faint(){S.hp=0;G.pause=1;let lost=0;if(S.pace!=='thong'){lost=Math.min(1000,Math.floor(S.gold*.1));S.gold-=lost}const ore=['quangdong','quangsat','quangvang','quangbac','quangbk','than'];let gone=0;
 for(const id of ore){const n=Math.floor(countItem(id)/2);if(n){takeItem(id,n);gone+=n}}
 setTimeout(()=>{G.pause=0;toast('Bạn ngất trong hang... Anh Khoa đi ngang cõng bạn về.');sleep(1,lost);if(S.summary&&gone){S.summary.notes.push('Rơi mất '+gone+' quặng trong hang.');if(PN==='summary')ui.draw()}},700)}

// ---------- quái: di chuyển ----------
function monFree(m,x,y,M){const r=.22;for(const[a,b]of[[-r,-r],[r,-r],[-r,r],[r,r]]){const X=Math.floor(x+a),Y=Math.floor(y+b);if(M.ghost){if(X<1||Y<1||X>=m.w-1||Y>=m.h-1)return false;continue}const t=m.get(X,Y);if(isWall(t))return false;if(!M.fly){const o=m.obj[key(X,Y)];if(o&&SOLID_OBJ[o.k])return false;const d=m.deco[key(X,Y)];if(d&&SOLID_OBJ[d.k])return false}}return true}
function monU(dt){const m=curMap();if(!m||m.id!=='hang')return;
 for(const q of G.mon){if(q.hp<=0)continue;const M=MON[q.k];q.t+=dt;if(q.fl>0)q.fl-=dt;let vx=0,vy=0;
  if(q.kb>0){q.kb-=dt;vx=q.kx;vy=q.ky}
  else{const dx=S.px-q.x,dy=S.py-.35-q.y,d=Math.hypot(dx,dy)||1,ag=d<7.5;
   if(q.k==='nhot'){q.hop-=dt;if(q.hop<=0){q.hop=ag?.9:1.8;q.jx=ag?dx/d:(Math.random()-.5);q.jy=ag?dy/d:(Math.random()-.5)}if(q.hop>(ag?.55:1.45)){vx=q.jx*M.sp*2.2;vy=q.jy*M.sp*2.2}}
   else if(q.k==='doi'){if(ag){vx=dx/d*M.sp+Math.sin(q.t*7)*1.6;vy=dy/d*M.sp+Math.cos(q.t*5)*1.6}else{vx=Math.sin(q.t*1.3)*.8;vy=Math.cos(q.t*1.7)*.8}}
   else if(q.k==='bo'){if(ag){vx=dx/d*M.sp;vy=dy/d*M.sp}else if((q.t|0)%4<2){vx=Math.cos(q.t)*.5;vy=Math.sin(q.t*.7)*.5}}
   else if(q.k==='ma'){if(d<9){vx=dx/d*M.sp;vy=dy/d*M.sp+Math.sin(q.t*3)*.4}}
   if(d<.62&&G.inv<=0)hurt(q.dmg,q)}
  const nx=q.x+vx*dt,ny=q.y+vy*dt;if(monFree(m,nx,q.y,M))q.x=nx;else if(q.kb>0)q.kb=0;if(monFree(m,q.x,ny,M))q.y=ny;if(vx)q.f=vx<0?-1:1}
 for(const f of MFX)f.t+=dt;MFX=MFX.filter(f=>f.t<f.d)}
{const f=update;update=function(dt){f(dt);if(G.inv>0)G.inv-=dt;if(G.atk>0)G.atk-=dt;if(mode==='play'&&!G.pause){monU(dt);if(S.map!=='hang'){for(const q of MFX)q.t+=dt;MFX=MFX.filter(q=>q.t<q.d)}}
 if(S.map==='nui'&&mode==='play'&&!G.pause&&!S.mine.intro&&!G.dlgNext){S.mine.intro=1;if(!countItem('rua'))addItem('rua',1);
  ui.say('chuba',['Ê, tính vô Hang Đá hả? Chú lên đây kiếm đá rèn nè.','Trong đó có quặng đồng, quặng sắt, mà cũng có mấy con quái lạ lắm. Cầm cây dao rựa này phòng thân.','Cầm cuốc đập đá, cầm dao chém quái. Quặng đem về lò nung thành thỏi, chú rèn đồ xịn cho.','Mệt thì ăn chút gì cho lại sức. Đừng ham xuống sâu quá nghe!'],'',1)}}}

// ---------- vẽ ----------
const MONC={};
function monCol(q){return q.k==='nhot'?[['#2a5a20','#3c8a2e','#6cc048','#b8f080'],['#6a1a1a','#a83a2a','#e0583a','#ffb090'],['#1a2a6a','#2a4aa8','#4a7ae0','#a8c8ff']][q.tier]:q.k==='doi'?['#1e1428','#3a2448','#5a3a6a','#8a6a9a']:q.k==='bo'?['#141a1a','#2a3434','#46585a','#8aa0a0']:['#0a3a6a','#2a7ad0','#6ac8ff','#e0f8ff']}
function monSprite(q,fr){const id=q.k+q.tier+fr;if(MONC[id])return MONC[id];const C=monCol(q);let c,x;
 if(q.k==='nhot'){[c,x]=mkCv(16,14);const sq=fr?1:0;ball(x,8,9+sq,6+sq,4-sq,C);P(x,4,6+sq*2,8,1,C[3]);px(x,6,8+sq,'#fff');px(x,10,8+sq,'#fff');px(x,6,9+sq,'#101010');px(x,10,9+sq,'#101010')}
 else if(q.k==='doi'){[c,x]=mkCv(20,12);ball(x,10,6,3,3,C);const w=fr?-2:2;for(const s of[-1,1]){x.fillStyle=C[1];x.beginPath();x.moveTo(10+s*2,6);x.lineTo(10+s*9,6-w-2);x.lineTo(10+s*7,8);x.lineTo(10+s*5,6+w*.5);x.fill()}px(x,9,5,'#ff4040');px(x,11,5,'#ff4040');P(x,9,1,1,2,C[0]);P(x,11,1,1,2,C[0])}
 else if(q.k==='bo'){[c,x]=mkCv(16,12);for(let i=0;i<3;i++){P(x,3+i*4,fr?9:10,1,2,C[0]);P(x,4+i*4,fr?10:9,1,2,C[0])}ball(x,8,6,6,4,C);P(x,8,2,1,8,C[0]);P(x,5,3,2,1,C[3]);P(x,13,5,2,3,C[0]);px(x,14,5,'#ffd23f')}
 else{[c,x]=mkCv(14,18);const g=x.createRadialGradient(7,10,1,7,10,7);g.addColorStop(0,C[3]);g.addColorStop(.5,C[2]);g.addColorStop(1,'rgba(40,120,220,0)');x.fillStyle=g;x.beginPath();x.arc(7,10,7,0,7);x.fill();
  x.fillStyle=C[2];x.beginPath();x.moveTo(3,10);x.quadraticCurveTo(7,fr?-1:2,11,10);x.fill();P(x,5,9,1,2,'#0a1a3a');P(x,8,9,1,2,'#0a1a3a');return MONC[id]=c}
 return MONC[id]=outline(c)}
function drawMon(x,q){const sp=monSprite(q,((q.t*(q.k==='doi'?9:4))|0)%2),fly=q.k==='doi'||q.k==='ma';x.save();x.translate(q.x*16|0,q.y*16|0);
 x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,1,5,1.8,0,0,7);x.fill();if(q.k==='ma')x.globalAlpha=.85;x.scale(q.f,1);const lift=fly?10+Math.sin(q.t*4)*2:0;
 if(q.fl>0&&((q.fl*30|0)%2)){x.filter='brightness(3)'}x.drawImage(sp,-sp.width/2,-sp.height-lift+2);x.filter='none';x.restore();
 if(q.hp<q.hp0){const w=14;x.fillStyle='#1a0c08';x.fillRect(q.x*16-w/2-1,q.y*16-sp.height-lift-5,w+2,3);x.fillStyle='#e84a3a';x.fillRect(q.x*16-w/2,q.y*16-sp.height-lift-4,w*q.hp/q.hp0,1)}}
function drawMFX(x){for(const f of MFX){const a=1-f.t/f.d;if(f.k==='num'){x.globalAlpha=Math.min(1,a*2);x.font='bold 8px sans-serif';x.textAlign='center';x.fillStyle='#1a0c08';x.fillText(f.n,f.x*16+1,f.y*16-f.t*14+1);x.fillStyle=f.c;x.fillText(f.n,f.x*16,f.y*16-f.t*14)}
 else if(f.k==='slash'){x.globalAlpha=a;x.strokeStyle='#fff';x.lineWidth=2;const ang=[Math.PI/2,-Math.PI/2,Math.PI,0][f.dir],p=f.t/f.d;x.beginPath();x.arc(S.px*16,(S.py-.5)*16,13,ang-1.1+p*.6,ang+1.1*p-.2+.6);x.stroke();x.lineWidth=1;x.strokeStyle='#bfe8ff';x.beginPath();x.arc(S.px*16,(S.py-.5)*16,10,ang-.9,ang+.9*p);x.stroke()}}x.globalAlpha=1}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);
 if(m.id==='farm'){for(const k in m.obj){const o=m.obj[k];if(o.k!=='lonung'||!o.m)continue;const[X,Y]=k.split(',').map(Number);D.push([Y+.95,9,x=>{if(o.m.done<=absMin())bubble(x,X*16+8,Y*16-18,o.m.id);else{x.fillStyle='rgba(200,200,200,.5)';for(let i=0;i<3;i++){const t=(G.t*.7+i/3)%1;x.globalAlpha=.6*(1-t);x.beginPath();x.arc(X*16+8+Math.sin(t*6+i)*2,Y*16-12-t*14,1.5+t*3,0,7);x.fill()}x.globalAlpha=1}}])}}
 if(m.id==='nui'){const[mx,my]=m.mouth;D.push([my+2.9,9,x=>{const X=mx*16,Y=my*16;x.fillStyle='#4a3e34';x.beginPath();x.moveTo(X-4,Y+48);x.quadraticCurveTo(X+32,Y-14,X+68,Y+48);x.fill();x.fillStyle='#0c0806';x.beginPath();x.moveTo(X+2,Y+48);x.quadraticCurveTo(X+32,Y-4,X+62,Y+48);x.fill();
  for(const a of[6,52]){P(x,X+a,Y+14,5,34,'#6e4628');P(x,X+a,Y+14,2,34,'#a06c40')}P(x,X+4,Y+12,56,5,'#6e4628');P(x,X+4,Y+12,56,2,'#a06c40');
  x.fillStyle='#e8d8b0';x.fillRect(X+18,Y+2,28,9);x.fillStyle='#5a3a20';x.fillRect(X+18,Y+10,28,1);x.font='bold 6px sans-serif';x.textAlign='center';x.fillStyle='#5a2a14';x.fillText('HANG ĐÁ',X+32,Y+9)}])}
 if(m.id==='hang'){for(const q of G.mon)if(q.hp>0)D.push([q.y+((q.k==='doi'||q.k==='ma')?.6:0),9,x=>drawMon(x,q)])}
 D.push([999,9,drawMFX])}}
// người chơi nhấp nháy khi vừa bị thương
{const f=drawPlayer;drawPlayer=function(){if(G.inv>0&&((G.inv*14|0)%2))return;f()}}
// bóng tối trong hang + số tầng
let DARK=null;
{const f=render;render=function(){f();const m=curMap();if(!m.cave)return;if(!DARK||DARK.width!==cv.width||DARK.height!==cv.height){DARK=document.createElement('canvas');DARK.width=cv.width;DARK.height=cv.height}
 const d=DARK.getContext('2d');d.globalCompositeOperation='source-over';d.clearRect(0,0,DARK.width,DARK.height);d.fillStyle=['rgba(8,6,4,.72)','rgba(14,4,2,.76)','rgba(2,4,16,.8)'][m.tier];d.fillRect(0,0,DARK.width,DARK.height);d.globalCompositeOperation='destination-out';
 const hole=(wx,wy,r,a)=>{const X=(wx*16-G.cam[0])*K,Y=(wy*16-G.cam[1])*K,R=r*K;if(X<-R||Y<-R||X>DARK.width+R||Y>DARK.height+R)return;const g=d.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(.6,`rgba(0,0,0,${a*.7})`);g.addColorStop(1,'rgba(0,0,0,0)');d.fillStyle=g;d.fillRect(X-R,Y-R,R*2,R*2)};
 hole(S.px,S.py-.5,Math.max(48,80-m.floor*.55)+skLv('mine')*3,1);for(const k in m.deco)if(m.deco[k].k==='namphat'){const[a,b]=k.split(',').map(Number);hole(a+.5,b+.6,30,.8)}for(const k in m.obj){const o=m.obj[k];if(o.k==='ore'||o.k==='gem'||o.k==='ladder'||o.k==='ladup'){const[a,b]=k.split(',').map(Number);hole(a+.5,b+.5,o.k==='gem'?20:14,.55)}}for(const q of G.mon)if(q.k==='ma'&&q.hp>0)hole(q.x,q.y-.8,26,.7);
 ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(DARK,0,0);
 const t='Tầng '+m.floor;ctx.font=`800 ${14*DPR}px 'Be Vietnam Pro',sans-serif`;ctx.textAlign='left';const w=ctx.measureText(t).width;const X=10*DPR,Y=(VH>500?76:60)*DPR;ctx.fillStyle='rgba(42,26,14,.85)';ctx.fillRect(X,Y,w+16*DPR,24*DPR);ctx.fillStyle='#ffe8b0';ctx.fillText(t,X+8*DPR,Y+17*DPR)}}

// ---------- lò nung ----------
function furnace(o,tx,ty){const it=selItem();
 if(o.m){if(o.m.done<=absMin()){if(addItem(o.m.id,o.m.n||1)){toast('Nhận '+(o.m.n||1)+' '+ITEMS[o.m.id].n);G.fx.push({k:'item',id:o.m.id,x:tx+.5,y:ty-.5,t:0,d:1});o.m=null;o.v=0;sfx('coin')}return}
  const left=o.m.done-absMin();toast('Đang nung '+ITEMS[o.m.id].n.toLowerCase()+', còn khoảng '+Math.ceil(left/60)+' giờ.');return}
 if(!it||!SMELT[it.id]){toast('Cầm 5 quặng rồi chạm lò (cần thêm 1 than đá).');return}
 if(countItem(it.id)<5){toast('Cần 5 '+ITEMS[it.id].n.toLowerCase()+' cho một thỏi.');sfx('no');return}
 if(!countItem('than')){toast('Thiếu than đá để đốt lò. Than có trong đá hang và thùng gỗ.');sfx('no');return}
 takeItem(it.id,5);takeItem('than',1);o.m={id:SMELT[it.id],n:1,done:absMin()+(SMELT_MIN[it.id]||420)};o.v=1;S.st.smelt++;sfx('plant');toast('Đã cho quặng vào lò. Chờ vài giờ là có thỏi.')}
{const f=useItem;useItem=function(it,m,tx,ty,o){const I=ITEMS[it.id];
 if(it.id==='riu'&&o&&o.k==='lonung'){if(o.m){toast('Lò đang nung, chờ xong đã.');return}delete m.obj[key(tx,ty)];addItem('lonung',1);sfx('chop');G.swing=.28;return}
 if(I&&I.t==='heal'){if(S.hp>=S.hmax){toast('Máu đang đầy.');return}takeItem(it.id,1);S.hp=Math.min(S.hmax,S.hp+I.hp);toast('+'+I.hp+' máu');sfx('eat');return}
 if(I&&I.t==='weapon')return attack();
 if(it.id==='ngocsen'){toast('Viên ngọc ấm và sáng dịu. Đem tới Đình làng dâng lên.');return}
 const e0=S.energy,n0=countItem(it.id);const r=f(it,m,tx,ty,o);if(I&&I.e&&countItem(it.id)<n0&&S.energy>=e0)S.hp=Math.min(S.hmax,S.hp+Math.round(I.e*.8));return r}}
// tặng ngọc sen cho Đình: Cụ Đồ ban phước
{const f=useSpot;useSpot=function(sp){if(sp.k==='hang')return ui.open('hang');if(sp.k==='dinh'&&countItem('ngocsen')&&!S.mine.sen){takeItem('ngocsen',1);S.mine.sen=1;S.suong++;S.emax=emaxCalc();S.hmax=hmaxCalc();S.hp=S.hmax;
  return ui.say('cudo',['Trời đất... Ngọc Sen Hạ! Lão tưởng chỉ là chuyện kể.','Viên ngọc này sẽ nằm trên bàn thờ Đình, giữ phước cho cả làng.','Cháu nhận lấy lời chúc của lão: sức khỏe dồi dào, mùa nào cũng được mùa.','(Sức lực tối đa +25, máu tối đa +20)'],'happy',1)}return f(sp)}}
// ---------- bảng ----------
// chỉ hiện kiếm mạnh hơn kiếm tốt nhất đang có (đủ chỗ trên màn hình nhỏ)
function forgeList(){let best=-1;FORGE.forEach((F,i)=>{if(countItem(F.id)>0)best=i});return FORGE.filter((F,i)=>i>best||(best===FORGE.length-1&&i===best)).slice(0,4)}
PANELS.hang=()=>{const L=[1];for(let f=5;f<=Math.min(MINE_MAX,S.mine.max);f+=5)L.push(f);
 return['Hang Đá',`<p class="dim">Chọn tầng để xuống bằng thang dây. Mỗi 5 tầng có chỗ nghỉ, tới đó lần sau có thể xuống thẳng. Sâu nhất: tầng ${S.mine.max}.</p><div class="flr">${L.map(f=>`<button class="sb${f===1?' alt':''}" data-floor="${f}">${f===1?'Tầng 1':'Tầng '+f}</button>`).join('')}</div><p class="dim">Máu ${Math.round(S.hp)}/${S.hmax} · ăn đồ ăn để hồi máu và sức.</p>`]};
{const f=PANELS.smith;PANELS.smith=()=>{const tabs=['Công cụ','Vũ khí'];const tb=`<div class="tabs">${tabs.map((t,i)=>`<button class="${i===PNtab?'on':''}" data-tab="${i}">${t}</button>`).join('')}</div>`;
 if(PNtab===0){const r=f();r[1]=tb+r[1];return r}
 const rows=forgeList().map(F=>{const has=countItem(F.id)>0,can=!has&&S.gold>=F.gold&&Object.entries(F.need).every(([i,n])=>countItem(i)>=n);return`<div class="sr">${img(F.id)}<div><b>${esc(ITEMS[F.id].n)}</b><small>Sát thương ${WEAP[F.id].dmg}</small><div>${needHTML(F.need)}</div></div><span>${img('coin','sm')}${fmt(F.gold)}</span><button class="sb" data-forge="${F.id}" ${can?'':'disabled'}>${has?'Đã có':'Rèn'}</button></div>`}).join('');
 return['Lò rèn Chú Ba',tb+`<div class="cols">${rows}</div><p class="dim">Quặng đem về lò nung (làm ở Bảng thiết kế · Đồ đặt) để ra thỏi.</p>`,1]}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.floor){const f=+d.floor;ui.close();enterFloor(f);return}
 if(d.forge){const F=FORGE.find(q=>q.id===d.forge);S.gold-=F.gold;for(const[i,n]of Object.entries(F.need))takeItem(i,n);addItem(F.id,1);toast('Chú Ba rèn xong '+ITEMS[F.id].n+'!','lv');sfx('lv');ui.draw()}});

// ---------- biểu tượng ----------
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const D={
  rua:p=>{p(3,11,2,4,'#6e4628');p(2,10,4,1,'#3a2a1a');x.fillStyle='#b8bcc4';x.beginPath();x.moveTo(4,10);x.lineTo(12,2);x.quadraticCurveTo(15,4,13,7);x.lineTo(6,12);x.fill();p(9,4,2,2,'#e8ecf0')},
  kiemdong:p=>{p(2,12,3,3,'#6e4628');p(3,10,5,1,'#c8a040');x.strokeStyle='#e08a4a';x.lineWidth=2.4;x.beginPath();x.moveTo(5,10);x.lineTo(14,1);x.stroke();x.strokeStyle='#ffc890';x.lineWidth=.8;x.beginPath();x.moveTo(6,9);x.lineTo(13,2);x.stroke()},
  kiemsat:p=>{p(2,12,3,3,'#3a2a1a');p(2,10,6,1,'#8a8a96');x.strokeStyle='#b8c0cc';x.lineWidth=2.6;x.beginPath();x.moveTo(5,10);x.lineTo(14,1);x.stroke();x.strokeStyle='#ffffff';x.lineWidth=.8;x.beginPath();x.moveTo(6,9);x.lineTo(13,2);x.stroke()},
  kiemngoc:p=>{p(2,12,3,3,'#5a2a6a');p(2,10,6,1,'#ffd23f');x.strokeStyle='#3ac8a0';x.lineWidth=2.8;x.beginPath();x.moveTo(5,10);x.lineTo(14,1);x.stroke();x.strokeStyle='#c8fff0';x.lineWidth=.8;x.beginPath();x.moveTo(6,9);x.lineTo(13,2);x.stroke();p(3,10,2,2,'#e8384a')},
  quangdong:p=>{p(3,5,10,9,'#6e645a');p(4,5,6,3,'#948a7e');for(const[a,b]of[[5,8],[9,6],[10,10],[6,11]])p(a,b,2,2,'#e07a3a')},
  quangsat:p=>{p(3,5,10,9,'#6e645a');p(4,5,6,3,'#948a7e');for(const[a,b]of[[5,8],[9,6],[10,10],[6,11]])p(a,b,2,2,'#e8ecf4')},
  quangvang:p=>{p(3,5,10,9,'#6e645a');p(4,5,6,3,'#948a7e');for(const[a,b]of[[5,8],[9,6],[10,10],[6,11]])p(a,b,2,2,'#ffcc33')},
  quangbac:p=>{p(3,5,10,9,'#5e5866');p(4,5,6,3,'#8a8494');for(const[a,b]of[[5,8],[9,6],[10,10],[6,11]]){p(a,b,2,2,'#eef4ff');p(a,b,1,1,'#9ab8e8')}},
  quangbk:p=>{p(3,5,10,9,'#3e3a4a');p(4,5,6,3,'#66607a');for(const[a,b]of[[5,8],[9,6],[10,10],[6,11]])p(a,b,2,2,'#9ff0e0');p(9,6,1,1,'#fff');p(6,11,1,1,'#fff')},
  thoibac:p=>{p(2,7,12,6,'#8e9ab0');p(3,6,10,2,'#eef4ff');p(4,6,5,1,'#fff');p(11,8,2,1,'#c8d8f8')},
  thoibk:p=>{p(2,7,12,6,'#5aa89a');p(3,6,10,2,'#bff8ec');p(4,6,5,1,'#fff');p(12,3,1,3,'#fff');p(11,4,3,1,'#fff')},
  kiembk:p=>{p(2,12,3,3,'#2a3a5a');p(2,10,6,1,'#c8f4ff');x.strokeStyle='#7ad8c8';x.lineWidth=2.8;x.beginPath();x.moveTo(5,10);x.lineTo(14,1);x.stroke();x.strokeStyle='#f0fffc';x.lineWidth=.8;x.beginPath();x.moveTo(6,9);x.lineTo(13,2);x.stroke();p(3,10,2,2,'#c8f4ff');p(13,1,1,1,'#fff')},
  than:p=>{p(3,5,10,9,'#1e1e22');p(4,5,6,3,'#3a3a42');p(9,9,2,2,'#5a5a64')},
  thoidong:p=>{p(2,7,12,6,'#a8502a');p(3,6,10,2,'#e08a4a');p(4,6,5,1,'#ffc890')},thoisat:p=>{p(2,7,12,6,'#7a7e8a');p(3,6,10,2,'#c8ccd8');p(4,6,5,1,'#fff')},thoivang:p=>{p(2,7,12,6,'#c8901a');p(3,6,10,2,'#ffd23f');p(4,6,5,1,'#fff4b0')},
  thachanh:p=>{p(6,2,4,12,'#e8e0f0');p(3,6,3,8,'#d8c8e8');p(10,5,3,9,'#d8c8e8');p(7,3,1,8,'#fff')},ngoclam:p=>{p(4,3,8,10,'#2aa8c8');p(6,2,4,1,'#2aa8c8');p(5,4,3,3,'#bff4ff')},
  hongngoc:p=>{x.fillStyle='#d82838';x.beginPath();x.moveTo(8,2);x.lineTo(14,7);x.lineTo(8,14);x.lineTo(2,7);x.fill();p(6,5,2,3,'#ffb0b8')},kimcuong:p=>{x.fillStyle='#c8f4ff';x.beginPath();x.moveTo(3,6);x.lineTo(6,3);x.lineTo(10,3);x.lineTo(13,6);x.lineTo(8,14);x.fill();p(5,5,6,1,'#fff');p(7,6,2,4,'#fff')},
  nhot:p=>{x.fillStyle='#6cc048';x.beginPath();x.ellipse(8,10,6,4,0,0,7);x.fill();p(5,7,3,2,'#b8f080')},canhdoi:p=>{x.fillStyle='#3a2448';x.beginPath();x.moveTo(2,5);x.lineTo(14,4);x.lineTo(11,8);x.lineTo(13,12);x.lineTo(8,9);x.lineTo(3,12);x.fill()},
  vobo:p=>{x.fillStyle='#2a3434';x.beginPath();x.ellipse(8,8,6,5,0,0,7);x.fill();p(8,3,1,10,'#141a1a');p(5,5,2,2,'#8aa0a0')},lantinh:p=>{x.fillStyle='#6ac8ff';x.beginPath();x.arc(8,8,4,0,7);x.fill();x.globalAlpha=.4;x.beginPath();x.arc(8,8,7,0,7);x.fill();x.globalAlpha=1;p(7,6,2,2,'#fff')},
  thuoc:p=>{p(3,6,10,8,'#5a8a3a');p(3,6,10,2,'#86c060');p(5,3,6,3,'#c8a070');p(6,9,4,3,'#e8f4d0')},
  ngocsen:p=>{x.fillStyle='rgba(255,220,240,.5)';x.beginPath();x.arc(8,8,7,0,7);x.fill();for(let i=0;i<6;i++){const a=i/6*6.283;x.fillStyle=i%2?'#ff9ac0':'#ffc0d8';x.beginPath();x.ellipse(8+Math.cos(a)*3,8+Math.sin(a)*3,3,1.6,a,0,7);x.fill()}p(7,7,2,2,'#ffe066')}};
 if(D[k]){x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);D[k]((a,b,w,h,c)=>P(x,a,b,w,h,c));x.restore();return}return f(x,k,X,Y,Sz)}}

// ---------- thanh máu ----------
{const f=buildHud;buildHud=function(){f();$('#clock').insertAdjacentHTML('beforeend',`<div class="hr" id="hprow">${img('heart','sm')}<div class="hpb"><i id="hpf"></i></div></div>`)}}
{const f=hudU;hudU=function(){f();const row=$('#hprow');if(!row)return;const show=S.map==='hang'||S.map==='nui'||S.hp<S.hmax;row.style.display=show?'':'none';if(show){const p=Math.max(0,S.hp)/S.hmax;const el=$('#hpf');el.style.width=(p*100)+'%';el.style.background=p>.5?'#e84a5a':p>.25?'#f08a3a':'#ff2a2a'}}}
