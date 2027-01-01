'use strict';
// ================= ĐIỆN THOẠI: nút tay đổi hình theo việc sắp làm =================
// nói chuyện (bong bóng), vào cửa/đi tiếp (cửa), dùng đồ đang cầm (hình món đó), còn lại bàn tay.
UIICON.talk=x=>{P(x,4,5,24,17,'#3a2414');P(x,5,6,22,15,'#fff6e0');P(x,8,21,6,6,'#3a2414');P(x,9,21,4,4,'#fff6e0');for(let i=0;i<3;i++)P(x,9+i*5,12,3,3,'#7a5a3a')};
UIICON.door=x=>{P(x,8,3,16,26,'#3a2414');P(x,9,4,14,25,'#a8703c');P(x,10,5,12,11,'#8a5a2a');P(x,10,17,12,11,'#8a5a2a');P(x,19,16,2,3,'#ffcc33');P(x,6,28,20,2,'#3a2414')};
const DOORSP=new Set(['bed','home','shop','smith','dinh','hang','wgate','coop','barn','kinh','say','kho','nghi','ao','fshop']);
const AB={k:'hand',t:0};
function abKey(){if(G.dlgNext)return 'talk';if(G.fish)return 'cau';if(PN||mode!=='play'||!S)return 'hand';
 const m=curMap(),[tx,ty]=frontTile();
 if(npcNear(tx+.5,ty+.6))return 'talk';
 if(typeof NET!=='undefined'&&NET.on)for(const id in NET.peers){const P2=NET.peers[id];if(P2.map===S.map&&Math.hypot(P2.x-(tx+.5),P2.y-(ty+.6))<.9)return 'talk'}
 const sp=m.spots.find(s=>(s.x===tx&&s.y===ty)||(s.x===Math.floor(S.px)&&s.y===Math.floor(S.py-.2)&&S.dir===1));
 const it=selItem();
 if(sp&&!(sp.k==='well'&&it&&it.id==='binh'))return DOORSP.has(sp.k)?'door':'hand';
 const o=m.obj[key(tx,ty)];
 if(o&&(o.k==='egg'||o.k==='eggbig'||o.f&&!o.f.push||o.k==='crop'&&o.c&&o.c.ripe))return 'hand';
 if(o&&o.pl&&it&&it.id==='riu'&&(o.k==='leu'||o.k==='cotmoc'))return 'riu';
 if(o&&['rg','giuong','leu','ban','bep','bepcui','humuoi','banthoba','chumnuoc','quaygo','kehang','deban','lorenlua','banthodinh','trongdinh','baogao','giadc','bay','cotmoc'].includes(o.k))return 'hand';
 if(it&&ITEMS[it.id])return it.id;return 'hand'}
setInterval(()=>{const b=document.getElementById('actb');if(!b||b.offsetParent===null)return;let k='hand';try{k=abKey()}catch(e){}
 if(k!==AB.k){AB.k=k;b.innerHTML=img(k);b.classList.toggle('ctx',k!=='hand')}},150);
// ---- trong nhà: đứng sát bên giường/rương/bếp/quầy là bấm được, không cần quay đúng hướng
const NEARK=new Set(['rg','giuong','ban','bepcui','humuoi','banthoba','chumnuoc','quaygo','kehang','deban','lorenlua','banthodinh','trongdinh','giadc','noimut','lonung']);
function nearObj(){const m=curMap();if(!m||!m.inner)return null;const[fx,fy]=frontTile();const fo=m.obj[key(fx,fy)];if(fo&&NEARK.has(fo.k))return null;
 const px=Math.floor(S.px),py=Math.floor(S.py-.2);let best=null,bd=9;
 for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const o=m.obj[key(px+dx,py+dy)];if(!o||!NEARK.has(o.k))continue;const d=Math.hypot(px+dx+.5-S.px,py+dy+.5-(S.py-.2));if(d<bd){bd=d;best=[dx,dy]}}
 return best&&bd<1.5?best:null}
{const f=act;act=function(...a){if(!G.fish&&!G.pause&&!G.dlgNext&&!PN&&mode==='play'){const n=nearObj();if(n){const[dx,dy]=n;const fx=Math.floor(S.px)+dx,fy=Math.floor(S.py-.2)+dy;
   // quay mặt về phía đồ vật; nếu chéo thì đứng nhích vào cho thẳng hàng
   if(dx&&dy){const m=curMap();if(!blocked(m,S.px,fy+.55)){S.py=fy+.55}else if(!blocked(m,fx+.5,S.py)){S.px=fx+.5}}
   const ddx=fx+.5-S.px,ddy=fy+.5-(S.py-.2);S.dir=Math.abs(ddx)>Math.abs(ddy)?(ddx<0?2:3):(ddy<0?1:0)}}
 return f.apply(this,a)}}
{const f=abKey;abKey=function(){const k=f();if(k==='hand'||k==='talk'||k==='door'||G.dlgNext||PN)return k;try{if(nearObj())return 'hand'}catch(e){}return k}}
// ngắm tự động: cầm vũ khí, bấm nút tay → quay về phía con quái/thú gần nhất (trong ~2 ô)
function aimNear(){if(G.fish||G.pause||G.place||G.atk>0)return;const it=selItem();if(!it||!WEAP[it.id])return;
 const L=S.map==='hang'?G.mon:S.map==='hoang'?G.bst:null;if(!L||!L.length)return;let b=null,bd=2.1;
 for(const q of L){if(!q||q.hp<=0)continue;const d=Math.hypot(q.x-S.px,q.y-S.py);if(d<bd){bd=d;b=q}}if(!b)return;
 const dx=b.x-S.px,dy=b.y-.3-(S.py-.4);S.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0)}
{const f=act;act=function(){try{aimNear()}catch(e){}return f()}}
