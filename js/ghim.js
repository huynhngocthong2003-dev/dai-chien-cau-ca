'use strict';
// ================= VỪA ĐÁNH VỪA CHẠY · TỰ GHIM MỤC TIÊU =================
// Giữ nút hành động (hoặc phím Space) khi cầm vũ khí, cung, phép: đánh liên tục, tay kia vẫn kéo cần đi lại được.
// Cung và phép tự ghim con gần nhất trong tầm (vòng ngắm đỏ), mũi tên / quả phép bay thẳng tới nó theo mọi hướng.
// Kiếm tự quay mặt về con gần trong tầm chém.
const GH_R=9,GH_MELEE=2.4;
const ghCombat=it=>!!it&&(typeof KY!=='undefined'&&!!KY[it.id]||typeof WEAP!=='undefined'&&!!WEAP[it.id]||typeof BOWS!=='undefined'&&!!BOWS[it.id]||typeof spOf==='function'&&!!spOf(it.id)||it.id==='dua_phep');
const ghRanged=it=>!!it&&(typeof KY!=='undefined'&&!!KY[it.id]||typeof BOWS!=='undefined'&&!!BOWS[it.id]||typeof spOf==='function'&&!!spOf(it.id)||it.id==='dua_phep');
function ghNear(r){let b=null,bd=r;try{for(const q of ngTargets()){if(!q||!(q.hp>0)||q.x==null)continue;const d=Math.hypot(q.x-S.px,q.y-S.py);if(d<bd){bd=d;b=q}}}catch(e){}return b}
function ghFace(q){const dx=q.x-S.px,dy=q.y-S.py;S.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0)}
// bắn/niệm có mục tiêu: hướng bay trỏ thẳng vào mục tiêu, ô trước mặt là ô của mục tiêu
let GH_T=null,GH_V=null;// GH_V: hướng kéo tay trên nút bắn (ghi đè tự ghim)
function ghAimed(fn){return function(...a){if(GH_V){const[vx,vy]=GH_V;S.dir=Math.abs(vx)>Math.abs(vy)?(vx<0?2:3):(vy<0?1:0);const d=S.dir,old=DIRV[d];DIRV[d]=[vx,vy];try{return fn.apply(this,a)}finally{DIRV[d]=old}}
 const q=ghNear(GH_R);if(!q)return fn.apply(this,a);ghFace(q);const d=S.dir,old=DIRV[d],vx=q.x-S.px,vy=(q.y-.35)-(S.py-.45),l=Math.hypot(vx,vy)||1;
 DIRV[d]=[vx/l,vy/l];GH_T=q;try{return fn.apply(this,a)}finally{DIRV[d]=old;GH_T=null}}}
ngShoot=ghAimed(ngShoot);ngCast=ghAimed(ngCast);
{const f=frontTile;frontTile=function(){if(GH_T)return[Math.floor(GH_T.x),Math.floor(GH_T.y)];return f()}}
// kiếm: quay về con gần
{const f=act;act=function(){try{if(mode==='play'&&S&&!G.pause&&!G.fish){const it=selItem();if(it&&typeof WEAP!=='undefined'&&WEAP[it.id]){const q=ghNear(GH_MELEE);if(q)ghFace(q)}}}catch(e){}return f.apply(this,arguments)}}
// giữ nút để đánh liên tục
G.ghHold=0;
{const f=buildHud;buildHud=function(){f();const b=$('#actb');if(!b)return;const on=e=>{if(!PN&&!G.dlgNext&&ghCombat(selItem()))G.ghHold=1},off=()=>{G.ghHold=0};
 b.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(k=>b.addEventListener(k,off))}}
addEventListener('keydown',e=>{if(e.code==='Space'&&mode==='play'&&e.target.tagName!=='INPUT'&&ghCombat(selItem()))G.ghHold=1});
addEventListener('keyup',e=>{if(e.code==='Space')G.ghHold=0});
addEventListener('blur',()=>{G.ghHold=0});
{const f=update;update=function(dt){f(dt);try{if(!G.ghHold)return;if(mode!=='play'||!S||PN||G.pause||G.fish||G.dlgNext||!ghCombat(selItem())){G.ghHold=0;return}if(!(G.atk>0))act()}catch(e){}}}
// vòng ngắm đỏ quanh mục tiêu đang ghim
{const f=render;render=function(){f();try{if(mode!=='play'||!S||!ghRanged(selItem())||GH_V)return;const q=ghNear(GH_R);if(!q)return;ctx.save();ctx.setTransform(K,0,0,K,-G.cam[0]*K,-G.cam[1]*K);
 const X=q.x*16,Y=(q.y-.5)*16,r=11+Math.sin(G.t*6)*1.5,a=G.t*1.5;ctx.strokeStyle='#ff3a2a';ctx.lineWidth=1.5;
 for(let i=0;i<4;i++){const b=a+i*Math.PI/2;ctx.beginPath();ctx.arc(X,Y,r,b,b+.9);ctx.stroke()}ctx.fillStyle='#ff3a2a';ctx.fillRect(X-1,Y-1,2,2);ctx.restore()}catch(e){}}}
