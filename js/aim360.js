'use strict';
// ================= NGẮM CHIÊU 360° =================
// Trước đây kéo ngắm chỉ đổi trái/phải + nghiêng nhẹ; các chiêu đánh "trước mặt" nên kéo lên/xuống không có tác dụng.
// Cách làm (đúng cho mọi chiêu, kể cả chiêu tự quét quái bằng vòng lặp riêng):
//  · Lúc thả tay ghi lại hướng thật (360°) và vị trí đứng.
//  · Mỗi lần mã của chiêu chạy (lúc tung, lúc nổ chậm qua pose/later/tele), tạm XOAY quái + người chơi quanh chỗ đứng sao cho
//    hướng đã kéo trở thành "phía trước"; chiêu tính như đánh ngang; xong thì xoay trả về vị trí thật.
//  · Hiệu ứng hình ảnh, số sát thương, đạn bay, cú lướt tạo ra trong lúc đó được xoay ngược về đúng hướng đã kéo.
// Khoảng cách trong game tính trục dọc ×1.8 (mặt đất nhìn nghiêng), phép xoay dùng đúng thước đo đó nên tầm chiêu giữ nguyên.
const A3K=1/1.8,A3WIN=1.8;
let A3C=0,A3A=null,A3R=null;
const a3fresh=()=>P&&P.aimV&&P.aimO&&G&&G.t-P.aimO.t<A3WIN&&mode==='play'?{V:P.aimV,O:P.aimO}:null;
function a3on(){return A3C>0&&!!A3A&&!!A3R}
// thế giới thật → khung "đánh ngang", và ngược lại
function a3to(A,x,y){const V=A.V,O=A.O,f=O.f,ex=x-O.x,em=(y-O.y)*1.8,u=ex*V.x+em*V.y,w=-ex*V.y+em*V.x;return[O.x+f*u,O.y+f*w/1.8]}
function a3back(A,x,y){const V=A.V,O=A.O,f=O.f,u=f*(x-O.x),w=f*(y-O.y)*1.8;return[O.x+u*V.x-w*V.y,O.y+(u*V.y+w*V.x)/1.8]}
function a3rotOn(A){const L=[];for(const e of [P,...G.foes]){if(!e||e.dead&&e!==P)continue;const q=a3to(A,e.x,e.y);e.x=q[0];e.y=q[1];e._a3=1;L.push(e)}A3R={A,L,had:new Set(G.foes)}}
function a3rotOff(){const R=A3R;A3R=null;if(!R)return;for(const e of R.L){if(!e._a3)continue;e._a3=0;const q=a3back(R.A,e.x,e.y);e.x=q[0];e.y=clamp(q[1],TOP+2,BOT-2)}
 // quái được gọi ra trong lúc chiêu chạy (triệu hồi...) cũng đưa về đúng hướng
 for(const f of G.foes)if(!R.had.has(f)&&!f._a3x){f._a3x=1;const q=a3back(R.A,f.x,f.y);f.x=q[0];f.y=clamp(q[1],TOP+2,BOT-2)}}
function a3ctx(fn,th,args,cap){const outer=A3C===0,prev=A3A,A=outer?(cap!==undefined?cap:a3fresh()):A3A;
 const rot=outer&&A&&mode==='play'&&G&&!(Math.abs(A.V.x-A.O.f)<.03&&Math.abs(A.V.y)<.03);
 A3C++;A3A=A;const dg=P&&P.dodge;if(rot)a3rotOn(A);
 try{return fn.apply(th,args)}
 finally{if(rot)a3rotOff();A3C--;A3A=prev;
  if(A&&P&&P.dodge&&P.dodge!==dg){const s=Math.hypot(P.dodge.vx,P.dodge.vy||0);if(s>0){P.dodge.vx=A.V.x*s;P.dodge.vy=A.V.y*s*A3K}}}}
const a3wrap=fn=>{if(typeof fn!=='function'||A3C===0||!A3A)return fn;const cap=A3A;return function(){return a3ctx(fn,this,arguments,cap)}};
// bọc mọi chiêu (kể cả chiêu được gắn thêm lúc chạy: nhánh nghề, tối thượng)
function a3wrapSK(){for(const k in SK){const f=SK[k];if(typeof f==='function'&&!f.a3){const g=function(){return a3ctx(f,this,arguments)};g.a3=1;SK[k]=g}}}
a3wrapSK();{const _c=cast;cast=function(){a3wrapSK();return _c.apply(this,arguments)}}
{const _po=pose;pose=function(type,dur,at,ev){return _po.call(this,type,dur,at,a3wrap(ev))}}
{const _la=later;later=function(t,fn){return _la.call(this,t,a3wrap(fn))}}
// điểm hình ảnh: nếu nằm ngay trên đầu một nhân vật/quái (độ cao) thì giữ độ cao, chỉ xoay chân
function a3vis(x,y){if(!a3on()||typeof x!=='number'||typeof y!=='number')return null;const A=A3R.A;
 for(const e of A3R.L)if(Math.abs(x-e.x)<14&&y<=e.y+3&&y>=e.y-170){const q=a3back(A,e.x,e.y);return[q[0]+(x-e.x),q[1]+(y-e.y)]}
 return a3back(A,x,y)}
for(const nm of ['tele','fx','ring','dustRing','sparkRise','sparks','burst','dust','num']){const f=window[nm];if(typeof f!=='function')continue;
 const xi=nm==='fx'?1:0;window[nm]=function(...a){if(nm==='tele')a[4]=a3wrap(a[4]);const q=a3vis(a[xi],a[xi+1]);if(q){a[xi]=q[0];a[xi+1]=q[1]}return f.apply(this,a)}}
{const _cl=callout;callout=function(t,c,x,y,b){if(x!=null){const q=a3vis(x,y);if(q){x=q[0];y=q[1]}}return _cl.call(this,t,c,x,y,b)}}
{const _pt=part;part=function(o){if(o&&a3on()){const q=a3vis(o.x,o.y);if(q){o.x=q[0];o.y=q[1];if(o.vx||o.vy){const A=A3R.A,s=o.vx*A.O.f;o.vx=A.V.x*s-A.V.y*(o.vy||0)*1.8*A.O.f;o.vy=(A.V.y*s+A.V.x*(o.vy||0)*1.8*A.O.f)*A3K}}}return _pt.apply(this,arguments)}}
if(typeof myBeam==='function'){const _mb=myBeam;myBeam=function(x0,y0,x1,y1,...r){if(a3on()){let h=0;for(const e of A3R.L)if(Math.abs(x0-e.x)<14&&y0<=e.y+3&&y0>=e.y-170){h=y0-e.y;break}
 const a=a3back(A3R.A,x0,y0-h),b=a3back(A3R.A,x1,y1-h);x0=a[0];y0=a[1]+h;x1=b[0];y1=b[1]+h}return _mb.call(this,x0,y0,x1,y1,...r)}}
// quái chết giữa chừng: trả về vị trí thật trước khi rơi đồ
{const _k=killFoe;killFoe=function(f){if(A3R&&f&&f._a3){f._a3=0;const q=a3back(A3R.A,f.x,f.y);f.x=q[0];f.y=clamp(q[1],TOP+2,BOT-2)}return _k.apply(this,arguments)}}
// đạn: bay theo hướng đã kéo (giữ độ toả của chiêu bắn nhiều mũi)
{const _sh=shoot;shoot=function(o){const n=G.proj.length;const r=_sh.apply(this,arguments);const A=A3C>0?A3A:null;if(A){const V=A.V;
 for(let i=n;i<G.proj.length;i++){const p=G.proj[i];if(A3R){const q=a3vis(p.x,p.y);if(q){p.x=q[0];p.y=q[1]}}const spd=(o&&o.spd)||Math.abs(p.vx)||700,sp=(o&&o.vy)||0;p.vx=V.x*spd-V.y*sp;p.vy=(V.y*spd+V.x*sp*(V.x<0?-1:1))*A3K}}return r}}
// thả tay ngắm: aimEnd gọi aimDir(A) sau khi đã xoá ui.aim → lúc đó ghi lại hướng 360°
{const _ad=aimDir;aimDir=function(A){const r=_ad(A);if(A&&A!==ui.aim&&P){if(r){const l=Math.hypot(r.x,r.y)||1;P.aimV={x:r.x/l,y:r.y/l};P.aimO={x:P.x,y:P.y,f:Math.abs(r.x)>.15?Math.sign(r.x):P.face,t:G.t}}else{P.aimV=null}}return r}}
// lăn né hoặc đánh thường: bỏ hướng ngắm cũ
{const _sd=startDodge;startDodge=function(){if(P)P.aimV=null;return _sd.apply(this,arguments)}}
{const _sa=startAtk;startAtk=function(){if(P&&P.aimO&&G.t-P.aimO.t>.3)P.aimV=null;return _sa.apply(this,arguments)}}
// mũi tên ngắm trên màn hình: chỉ đúng hướng 360°
function _a3dir(A){if(!A||!A.drag)return null;const l=Math.hypot(A.dx,A.dy)||1;return{x:A.dx/l,y:A.dy/l}}
drawAim=function(c){const A=ui.aim;if(!A||!P||P.dead||mode!=='play')return;const d=_a3dir(A);const L=300,sx=P.x-G.cam,sy=P.y-(G.camY||0);
 const ex=sx+(d?d.x:P.face)*L,ey=sy+(d?d.y:0)*L*A3K;const col=A.cancel?'255,80,80':'125,255,154';
 c.save();c.lineCap='round';c.strokeStyle=`rgba(${col},.25)`;c.lineWidth=34;c.beginPath();c.moveTo(sx,sy-30);c.lineTo(ex,ey-30);c.stroke();
 c.strokeStyle=`rgba(${col},.9)`;c.lineWidth=4;c.setLineDash([14,10]);c.lineDashOffset=-G.t*60;c.beginPath();c.moveTo(sx,sy-30);c.lineTo(ex,ey-30);c.stroke();c.setLineDash([]);
 const an=Math.atan2(ey-sy,ex-sx);c.translate(ex,ey-30);c.rotate(an);c.fillStyle=`rgba(${col},.95)`;c.strokeStyle='#0d2a14';c.lineWidth=3;c.beginPath();c.moveTo(18,0);c.lineTo(-12,-16);c.lineTo(-6,0);c.lineTo(-12,16);c.closePath();c.stroke();c.fill();c.restore()};
