'use strict';
// ================= VÀO NHÀ =================
// 1) Nhà ở vườn có bên trong: giường, bếp, rương, bàn thờ bà, đặt thêm đồ nội thất.
// 2) Nhà tự xây ở Miền Hoang (cả Thế giới chung): tường khép kín + có cửa → tự lợp mái; bước vào thì mái mờ đi.
const HOME_W=14,HOME_H=10,HOME_SOLID={h1:1,h2:1,h4:1,hl:1,hr:1,hb:1};
const HOME_OK=['ban','ghe','giuong','ruonggo','den','longden','chaumai','luonghoa','lonung','bepcui','humuoi','noimut'];

function genHome(){const m=mkMap('nhatrong',HOME_W,HOME_H);m.indoor=1;m.home=1;m.inner=1;m.farmable=()=>false;m.exits=[];m.places={};
 m.t.fill('h5');for(let x=0;x<HOME_W;x++){m.set(x,0,x===3||x===10?'h4':'h1');m.set(x,1,'h2');m.set(x,HOME_H-1,'hb')}
 for(let y=0;y<HOME_H;y++){m.set(0,y,y<2?'h1':'hl');m.set(HOME_W-1,y,y<2?'h1':'hr')}
 m.set(6,HOME_H-1,'h7');m.set(7,HOME_H-1,'h7');rect(m,4,4,9,6,'h6');return m}
function homeMap(){if(!G.maps.nhatrong){const m=genHome();S.md.nha=S.md.nha||{obj:{}};const O=S.md.nha.obj;
  if(!S.md.nha.v){S.md.nha.v=1;O[key(1,2)]={k:'giuong',fx:1};O[key(7,2)]={k:'banthoba',fx:1};O[key(11,2)]={k:'bepcui',fx:1};O[key(12,2)]={k:'rg',fx:1,it:new Array(9).fill(null)};
   O[key(11,6)]={k:'ban',fx:1};O[key(12,6)]={k:'ghe',fx:1};O[key(2,7)]={k:'chumnuoc',fx:1}}
  m.obj=O;G.maps.nhatrong=m}return G.maps.nhatrong}
function homeDoor(){const f=G.maps.farm;return f&&f.spots.find(s=>s.k==='bed')}
function goHome(){homeMap();goMap('nhatrong',7,HOME_H-1.35);S.dir=1;sfx('pick')}
function leaveHome(){const d=homeDoor();if(!d)return;goMap('farm',d.x+.5,d.y+.75);S.dir=0}
Object.assign(SOLID_OBJ,{banthoba:1,chumnuoc:1});

{const f=solidAt;solidAt=function(m,x,y){if(m.inner&&HOME_SOLID[m.get(x,y)])return true;return f(m,x,y)}}
// cửa nhà ở vườn: bấm hoặc đi thẳng vào là vào nhà (giường giờ ở trong nhà)
{const f=useSpot;useSpot=function(sp){if(sp.k==='bed'&&S.map==='farm')return goHome();return f(sp)}}
{const f=update;update=function(dt){f(dt);if(mode!=='play'||G.pause||!S)return;
 if(S.map==='farm'&&G.moving&&S.dir===1){const d=homeDoor();if(d&&Math.floor(S.px)===d.x&&S.py<d.y+.42)goHome()}
 else if(S.map==='nhatrong'&&S.py>HOME_H-.62)leaveHome()}}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){delete G.maps.nhatrong;const r=f.apply(this,a);if(S&&r!==false){S.md=S.md||{};homeMap()}return r}});

// bàn thờ bà + đồ cố định không gỡ được
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const m=curMap();if(m&&m.home){const[tx,ty]=frontTile(),o=m.obj[key(tx,ty)];
  if(o&&o.k==='banthoba'){toast(S.end&&S.end.nhang?'Bà ơi, vườn giờ xanh lắm rồi.':'Bà ơi, cháu về rồi. Cháu sẽ chăm vườn thật tốt.');sfx('pick');return}
  if(o&&o.k==='chumnuoc'){const it=selItem();if(it&&it.id==='binh'){S.water=WATER_CAP[S.tools.binh];toast('Đã đổ đầy bình ('+S.water+')');sfx('water');return}toast('Chum nước mưa. Cầm bình tưới để múc.');return}}
 return f()}}
{const f=useItem;useItem=function(it,m,tx,ty,o){if(!m.home)return f(it,m,tx,ty,o);const k=key(tx,ty);
 if(o&&o.fx&&it.id==='riu'){toast('Đồ của nhà, để nguyên chỗ cũ.');return}
 if(HOME_OK.includes(it.id)){const t=m.get(tx,ty);if(o||!(t==='h5'||t==='h6')||(Math.floor(S.px)===tx&&Math.floor(S.py-.2)===ty)||(ty===HOME_H-2&&(tx===6||tx===7))){toast('Không đặt được ở đây.');return}
  takeItem(it.id,1);const ok=PLACE_OBJ[it.id]||it.id;m.obj[k]={k:ok,pl:1,v:Math.random()*5|0};if(ok==='rg')m.obj[k].it=new Array(9).fill(null);sfx('plant');G.swing=.28;return}
 if(it.id==='riu'&&o&&!o.fx){const back=BLKO[o.k]?BLKO[o.k].id:Object.keys(PLACE_OBJ).find(i=>PLACE_OBJ[i]===o.k)||o.k;if(o.k==='rg'&&o.it&&o.it.some(Boolean)){toast('Rương còn đồ, lấy ra hết đã.');return}
  if(o.m){toast('Đang chế biến, chờ xong đã.');return}delete m.obj[k];addItem(back,1);sfx('chop');G.swing=.28;return}
 if(['cuoc','binh','liem'].includes(it.id)||ITEMS[it.id].t==='seed'){toast('Trong nhà mà.');return}
 return f(it,m,tx,ty,o)}}

// ---------- hình vẽ: nền, tường, đồ trong nhà ----------
{const f=buildTiles;buildTiles=function(season){const was=ART_SEASON;f(season);if(was===season&&TILES.h1)return;
 const mk=(k,fn,n=1)=>{TILES[k]=[];for(let v=0;v<n;v++){const[c,x]=mkCv(16,16);fn(x,rng(v*53+k.charCodeAt(1)*7),v);TILES[k].push(c)}};
 const wall=(x)=>{P(x,0,0,16,16,'#e8d8b4');for(let i=0;i<10;i++)P(x,(i*7)%15,(i*5)%13+1,1,1,'#d8c49c');P(x,0,0,16,2,'#6e4628');P(x,0,2,16,1,'#4a2c18')};
 mk('h1',x=>{wall(x);P(x,0,14,16,2,'#8a5a32');P(x,0,14,16,1,'#a87240');P(x,15,2,1,12,'#d8c49c')});
 mk('h2',x=>{P(x,0,0,16,16,'#e8d8b4');P(x,0,0,16,3,'#8a5a32');P(x,0,0,16,1,'#a87240');P(x,0,3,16,10,'#7a4a24');for(let i=0;i<16;i+=4)P(x,i,3,1,10,'#5a3418');P(x,0,13,16,1,'#4a2c18');P(x,0,14,16,2,'#3a2214')});
 mk('h4',x=>{wall(x);P(x,2,4,12,10,'#5a3418');P(x,3,5,10,8,'#9ad8f0');P(x,3,5,10,3,'#c8ecff');P(x,7,5,2,8,'#5a3418');P(x,3,8,10,1,'#5a3418');P(x,1,13,14,2,'#a87240');P(x,4,6,2,1,'#ffffff')});
 const beam=(x,v)=>{P(x,0,0,16,16,'#4a2c18');P(x,0,0,16,16,'#5a3418');for(let i=0;i<4;i++)P(x,(i*5+v*3)%16,i*4+1,3,1,'#6e4628')};
 mk('hl',x=>{beam(x,0);P(x,14,0,2,16,'#2a1810')});mk('hr',x=>{beam(x,1);P(x,0,0,2,16,'#2a1810')});mk('hb',x=>{beam(x,2);P(x,0,0,16,2,'#2a1810');P(x,0,2,16,1,'#8a5a32')});
 mk('h5',(x,r,v)=>{for(let i=0;i<4;i++){const c=['#c49a64','#b88c58','#c8a06c','#bc9060'][(i+v)%4];P(x,0,i*4,16,4,c);P(x,0,i*4,16,1,shade(c,.15));P(x,0,i*4+3,16,1,shade(c,-.25));P(x,(i*9+v*5+3)%16,i*4,1,4,shade(c,-.3));if(r()<.5)P(x,r()*14|0,i*4+1+(r()*2|0),2,1,shade(c,-.12))}},3);
 mk('h6',(x,r,v)=>{P(x,0,0,16,16,'#d8c070');for(let y=0;y<16;y+=2)P(x,0,y,16,1,'#c8ac58');P(x,0,0,16,16,'rgba(0,0,0,0)');for(let i=0;i<16;i+=8)P(x,(i+v*4)%16,0,1,16,'#b89848');P(x,0,7,16,2,'#b8402a');P(x,0,7,16,1,'#d8604a')},2);
 mk('h7',x=>{P(x,0,0,16,16,'#6e4628');P(x,0,0,16,3,'#a87240');P(x,0,3,16,1,'#4a2c18');P(x,1,6,14,8,'#8a5a32');P(x,1,6,14,1,'#a87240')})}}
{const f=objSprite;objSprite=function(k,v=0){if(k!=='banthoba'&&k!=='chumnuoc')return f(k,v);const id='hm|'+k;if(OBJC[id])return OBJC[id];
 const H=k==='banthoba'?28:20;const[c,x]=mkCv(16,H);const p=(a,b,w,h,cl)=>P(x,a,b,w,h,cl);
 if(k==='banthoba'){p(0,14,16,4,'#8a2a1a');p(0,14,16,1,'#b8402a');p(1,18,2,10,'#6a1e12');p(13,18,2,10,'#6a1e12');p(3,19,10,2,'#8a2a1a');p(1,18,14,1,'#4a140c');
  p(5,2,6,8,'#c89a3a');p(6,3,4,6,'#e8e0d0');p(7,4,2,2,'#8a6a5a');p(6,6,4,3,'#6a5a6a');p(5,10,6,1,'#8a6a2a');
  p(6,11,4,3,'#a87a3a');p(6,11,4,1,'#c89a5a');p(7,7,1,4,'#c8202a');p(8,6,1,5,'#c8202a');p(7,6,1,1,'#ffb040');p(8,5,1,1,'#ffb040');
  p(1,11,4,3,'#e8e0d0');p(1,10,2,2,'#f0c020');p(3,10,2,2,'#e85a2a');p(11,11,4,3,'#e8e0d0');p(12,9,2,3,'#4aa83a');p(13,8,1,2,'#6ac04a')}
 else{p(2,4,12,15,'#8a5a3a');p(1,6,14,10,'#a06a42');p(3,4,10,2,'#6a3a22');p(4,3,8,2,'#2a4a6a');p(5,3,5,1,'#5a8ac0');p(2,8,12,1,'#c08a5a');p(2,13,12,1,'#6a3a22');p(3,6,2,8,'#b87a52')}
 return OBJC[id]={c:outline(c),ox:-1,oy:-(H-16)-1}}}
// khói nhang trên bàn thờ + ánh lửa bếp
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!m.home)return;const o=m.obj[key(7,2)];if(o&&o.k==='banthoba')D.push([2.95,9,x=>{for(let i=0;i<3;i++){const t=(G.t*.6+i/3)%1;x.globalAlpha=(1-t)*.55;x.fillStyle='#e8e8f0';x.fillRect(7*16+8+Math.sin(t*6+i)*2,2*16-15-t*14,1,2)}x.globalAlpha=1}])}}

// ---------- mái nhà tự lợp cho nhà tự xây ----------
const WALLK={tgo:1,tgach:1,tuong:1,kinh:1,cua:1};
const ROOF={list:[],t:0,key:'',fade:{}};
function roofScan(m){const v=G.cam||[0,0],vw=cv.width/K,vh=cv.height/K,x0=Math.floor(v[0]/16)-10,y0=Math.floor(v[1]/16)-8,x1=Math.ceil((v[0]+vw)/16)+10,y1=Math.ceil((v[1]+vh)/16)+9;
 const seen=new Set(),out=[];const wall=(x,y)=>{const o=m.obj[key(x,y)];return o&&WALLK[o.k]?o.k:null};
 for(let y=y0+1;y<y1;y++)for(let x=x0+1;x<x1;x++){const k=key(x,y);if(seen.has(k)||wall(x,y))continue;
  // loang từ ô này; ra ngoài khung nhìn hoặc quá 160 ô là không kín
  const st=[[x,y]],reg=[],ws=new Set();let ok=true,door=0,nw=0;seen.add(k);
  while(st.length){const[a,b]=st.pop();reg.push([a,b]);if(reg.length>420||a<=x0||b<=y0||a>=x1||b>=y1){ok=false;continue}
   for(const[p,q]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=a+p,Y=b+q,kk=key(X,Y);const w=wall(X,Y);if(w){if(!ws.has(kk)){ws.add(kk);nw++;if(w==='cua')door++}continue}
    const t=m.get(X,Y);if(t==='W'||t==='T'||t==='k0'||t==='j0'){ok=false;continue}if(!seen.has(kk)){seen.add(kk);st.push([X,Y])}}}
  if(!ok||!door||nw<6||reg.length<2)continue;
  const cells=new Set(reg.map(([a,b])=>key(a,b)));for(const w of ws)cells.add(w);for(const[a,b]of reg)for(const p of[-1,1])for(const q of[-1,1]){const kk=key(a+p,b+q);if(wall(a+p,b+q))cells.add(kk)}let mx=1e9,Mx=-1e9,my=1e9,My=-1e9;for(const c of cells){const[a,b]=c.split(',').map(Number);mx=Math.min(mx,a);Mx=Math.max(Mx,a);my=Math.min(my,b);My=Math.max(My,b)}
  out.push({cells,inner:new Set(reg.map(([a,b])=>key(a,b))),mx,Mx,my,My,id:mx+','+my})}
 return out}
function roofTile(x,X,Y,c,R,shade2){const top=!R.cells.has(key(c[0],c[1]-1)),bot=!R.cells.has(key(c[0],c[1]+1)),lf=!R.cells.has(key(c[0]-1,c[1])),rt=!R.cells.has(key(c[0]+1,c[1]));
 const mid=Math.floor((R.my+R.My)/2),ridge=c[1]===mid;const base=c[1]<mid?'#b4502e':'#a4442a',dk='#7a2e1a',lt='#d0704a';
 x.fillStyle=base;x.fillRect(X,Y,16,16);x.fillStyle=dk;for(let i=3;i<16;i+=4)x.fillRect(X,Y+i,16,1);x.fillStyle=lt;for(let i=0;i<16;i+=4)for(let j=((i/4+c[0])%2)*4;j<16;j+=8)x.fillRect(X+j,Y+i,3,1);
 if(ridge){x.fillStyle='#5e2414';x.fillRect(X,Y+5,16,6);x.fillStyle='#8a3a22';x.fillRect(X,Y+5,16,2);for(let j=2;j<16;j+=5){x.fillStyle='#c86040';x.fillRect(X+j,Y+6,2,1)}}
 if(top){x.fillStyle='#5e2414';x.fillRect(X,Y,16,2)}if(bot){x.fillStyle='#5e2414';x.fillRect(X,Y+13,16,3);x.fillStyle='#3a160c';x.fillRect(X,Y+15,16,1)}
 if(lf){x.fillStyle='#5e2414';x.fillRect(X,Y,2,16)}if(rt){x.fillStyle='#5e2414';x.fillRect(X+14,Y,2,16)}
 if(shade2){x.fillStyle='rgba(0,0,0,.12)';x.fillRect(X,Y,16,16)}}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!m.wild)return;ROOF.t-=1/60;const pk=Math.floor(S.px)+','+Math.floor(S.py-.2);
 const sig=pk+'|'+(G.cam?Math.floor(G.cam[0]/32)+','+Math.floor(G.cam[1]/32):'');if(ROOF.t<=0||sig!==ROOF.key){ROOF.t=.5;ROOF.key=sig;ROOF.list=roofScan(m)}
 for(const R of ROOF.list){const inside=R.inner.has(pk)||R.inner.has(Math.floor(S.px)+','+Math.floor(S.py-.6));const a0=ROOF.fade[R.id]==null?(inside?0:1):ROOF.fade[R.id];const a=Math.max(0,Math.min(1,a0+(inside?-.08:.08)));ROOF.fade[R.id]=a;if(a<=0.02)continue;
  D.push([R.My+1.05,9,x=>{x.save();x.globalAlpha=a;for(const c0 of R.cells){const c=c0.split(',').map(Number);roofTile(x,c[0]*16,c[1]*16-10,c,R,0)}x.restore()}])}}}
