'use strict';
// ================= VẬT NUÔI VỀ CHUỒNG =================
// 7:00 gà, bò, dê ra sân. Chiều 18:00 (hoặc trời mưa, tuyết) tự đi về cửa chuồng rồi vào trong.
// Vào chuồng thấy chúng đi lại, vuốt ve, vắt sữa được như ngoài sân.
G.chkIn=[];let GAin=[];
const penTime=()=>{const h=hour();return h>=18||h<7||S.weather==='mua'||S.weather==='tuyet'};
function penDoor(k){const m=G.maps.farm;if(!m)return null;const sp=m.spots.find(s=>s.k===k);return sp?[sp.x+.5,sp.y+.25]:null}
function penSpot(k){const R=FROOM[k],m=G.maps[penRoomId(k)]||null;for(let t=0;t<40;t++){const x=1.5+Math.random()*(R.w-3),y=2.8+Math.random()*(R.h-4.2);
 if(!m||!blocked(m,x,y))return[x,y]}return[R.door+1,R.h-2]}
function penRoomId(k){const m=G.maps.farm,sp=m&&m.spots.find(s=>s.k===k);return sp?frId(sp):'fr_'+k}
function goIn(a,list,inList,k){const i=list.indexOf(a);if(i>=0)list.splice(i,1);const[x,y]=penSpot(k);a.x=x;a.y=y;a.tx=null;a.home=0;a.w=0;inList.push(a)}
function goOut(a,inList,list,k){const i=inList.indexOf(a);if(i>=0)inList.splice(i,1);const d=penDoor(k);if(d){a.x=d[0];a.y=d[1]+.5}a.tx=null;a.tt=.5+Math.random()*2;list.push(a)}
// sau khi dựng lại đàn: giờ này phải ở trong chuồng thì cho vào luôn
{const f=initChk;initChk=function(){G.chkIn=[];f();if(S&&G.maps.farm&&penTime())for(const c of[...G.chk])goIn(c,G.chk,G.chkIn,'coop')}}
{const f=initAni;initAni=function(){GAin=[];f();if(S&&G.maps.farm&&penTime()&&barnB())for(const g of[...GA])goIn(g,GA,GAin,'barn')}}
function penU(dt){if(!S||!G.maps.farm)return;const night=penTime(),onFarm=S.map==='farm';
 for(const[list,inList,k,sp]of[[G.chk,G.chkIn,'coop',1.6],[GA,GAin,'barn',1.2]]){if(k==='barn'&&!barnB())continue;const d=penDoor(k);if(!d)continue;
  if(night){for(const a of[...list]){if(!onFarm){goIn(a,list,inList,k);continue}a.home=1;a.tt=99;const dx=d[0]-a.x,dy=d[1]-a.y,l=Math.hypot(dx,dy);
    if(l<.3){goIn(a,list,inList,k);continue}const s=Math.min(l,sp*dt);a.x+=dx/l*s;a.y+=dy/l*s;a.w+=dt;a.f=dx<0?-1:1;a.tx=null}}
  else{for(const a of list)if(a.home){a.home=0;a.tt=.5+Math.random()*2}}
  if(!night&&inList.length&&S.map!==penRoomId(k)){if(!onFarm){for(const a of[...inList])goOut(a,inList,list,k)}else if(Math.random()<dt*3)goOut(inList[0],inList,list,k)}
  // đi lại trong chuồng
  if(S.map===penRoomId(k)){const m=curMap();for(const a of inList){a.tt-=dt;if(a.tt<=0){a.tt=2+Math.random()*4;if(Math.random()<.5)a.tx=null;else[a.tx,a.ty]=penSpot(k)}
   if(a.tx!=null){const dx=a.tx-a.x,dy=a.ty-a.y,l=Math.hypot(dx,dy);if(l<.05){a.tx=null;a.w=0;continue}const s=Math.min(l,(k==='coop'?1:.7)*dt),nx=a.x+dx/l*s,ny=a.y+dy/l*s;
    if(blocked(m,nx,ny)||Math.hypot(nx-S.px,ny-S.py)<.6){a.tx=null;a.w=0;continue}a.x=nx;a.y=ny;a.w+=dt;a.f=dx<0?-1:1}else a.w=0}}}}
// chạy trước cập nhật gốc để con đang về chuồng không bị đi lung tung
{const f=update;update=function(dt){if(mode==='play'&&!G.pause&&S)try{penU(dt)}catch(e){console.warn(e)}f(dt)}}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!m.froom)return;
 if(m.froom==='coop'&&m.id===penRoomId('coop'))for(const c of G.chkIn)D.push([c.y,9,x=>drawChicken(x,c.x*16,c.y*16,c.f,c.w,c.c.age>=3)]);
 if(m.froom==='barn'&&m.id===penRoomId('barn'))for(const g of GAin)D.push([g.y,9,x=>drawAni(x,g)])}}
// chạm thú trong chuồng: gà thì vuốt ve; bò dê thì vuốt ve hoặc vắt sữa (cầm xô)
{const f=act;act=function(){const m=curMap();if(G.place||G.fish||G.pause||!m||!m.froom)return f();const[tx,ty]=frontTile();
 if(m.froom==='coop'){const c=G.chkIn.find(c=>Math.hypot(c.x-(tx+.5),c.y-(ty+.6))<.9);if(c)return petChicken(c)}
 if(m.froom==='barn'){const g=GAin.find(g=>Math.hypot(g.x-(tx+.5),g.y-(ty+.5))<1.1);if(g){const a=g.a,it=selItem();g.f=S.px<g.x?-1:1;g.tx=null;g.tt=2;
  if(it&&it.id==='xo'){if(!a.prod){toast(a.n+' chưa có sữa.');return}if(!useEnergy(2))return;if(addItem(a.prod)){G.fx.push({k:'item',id:a.prod,x:g.x,y:g.y-1.2,t:0,d:1});a.prod=null;gainXp('farm',6);sfx('pick');G.swing=.28}return}
  if(a.pet){toast(a.n+' đang vui.');return}a.pet=1;a.love=Math.min(1000,a.love+15);sfx('chick');G.fx.push({k:'heart',x:g.x,y:g.y-1.3,t:0,d:1});return}}
 return f()}}
// nút tay hiện bàn tay khi đứng trước con vật trong chuồng
setTimeout(()=>{if(typeof abKey!=='function')return;const f=abKey;abKey=function(){const m=S&&curMap();if(m&&m.froom&&mode==='play'){const[tx,ty]=frontTile();
 if((m.froom==='coop'&&G.chkIn.some(c=>Math.hypot(c.x-(tx+.5),c.y-(ty+.6))<.9))||(m.froom==='barn'&&GAin.some(g=>Math.hypot(g.x-(tx+.5),g.y-(ty+.5))<1.1))){const it=selItem();return it&&it.id==='xo'&&m.froom==='barn'?'xo':'hand'}}return f()}},0);
// điện thoại: đứng trước con vật thì không bị kéo quay sang đồ đạc bên cạnh
function penFront(){const m=S&&curMap();if(!m||!m.froom)return null;const[tx,ty]=frontTile();
 if(m.froom==='coop')return G.chkIn.find(c=>Math.hypot(c.x-(tx+.5),c.y-(ty+.6))<.9)||null;if(m.froom==='barn')return GAin.find(g=>Math.hypot(g.x-(tx+.5),g.y-(ty+.5))<1.1)||null;return null}
setTimeout(()=>{if(typeof nearObj!=='function')return;const f=nearObj;nearObj=function(){if(penFront())return null;return f()}},0);
