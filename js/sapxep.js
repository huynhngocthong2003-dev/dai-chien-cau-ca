'use strict';
// ================= SẮP XẾP ĐỒ TRONG NHÀ =================
// Trong nhà mình, bấm nút Sắp xếp: chạm một món đồ để nhấc lên, chạm chỗ trống để đặt xuống. Bấm nút lần nữa để xong.
const SX_NO={thang:1,thangx:1,banthoba:1};
function sxMap(){const m=curMap();if(!m)return null;if(m.home)return m;if(m.lau){if(typeof NET!=='undefined'&&NET.on){const L=LAU()[m.id],c=L&&netOwner(L.bx,L.by);if(c&&c.owner!==NET.user.id)return null}return m}return null}
function sxMovable(m,o){if(!o||SX_NO[o.k]||WALLK[o.k]||o.ex)return false;if(m.lau)return!o.fx;return true}
function sxFree(m,x,y){const o=m.obj[key(x,y)];if(o)return false;const t=m.get(x,y);if(m.home){if(!(t==='h5'||t==='h6'))return false;if(y===HOME_H-2&&(x===6||x===7))return false}else if(t!=='h5')return false;
 const up=m.obj[key(x,y-1)];if(up&&(up.k==='thang'||up.k==='thangx'||up.ex))return false;const dn=m.obj[key(x,y+1)];if(dn&&dn.ex)return false;
 if(Math.floor(S.px)===x&&Math.floor(S.py-.2)===y)return false;return true}
function sxToggle(){if(G.sx){G.sx=null;toast('Đã xếp xong.');hudU();return}if(!sxMap()){toast('Vào trong nhà mình mới sắp xếp được.');return}G.sx={pick:null};toast('Chạm đồ để nhấc, chạm chỗ trống để đặt.');hudU()}
function sxTap(cx,cy){const m=sxMap();if(!m){G.sx=null;return}const wx=(cx*DPR)/K+G.cam[0],wy=(cy*DPR)/K+G.cam[1];const tx=Math.floor(wx/16);let ty=Math.floor(wy/16);
 const P=G.sx.pick;
 if(!P){// đồ cao: chạm phần trên cũng trúng
  for(const yy of[ty,ty+1]){const o=m.obj[key(tx,yy)];if(sxMovable(m,o)){G.sx.pick={x:tx,y:yy};sfx('pick');return}}return}
 if(P.x===tx&&(P.y===ty||P.y===ty+1)){G.sx.pick=null;sfx('ui');return}
 const o2=m.obj[key(tx,ty)];if(sxMovable(m,o2)){G.sx.pick={x:tx,y:ty};sfx('pick');return}
 if(!sxFree(m,tx,ty)){toast('Chỗ này không đặt được.');return}
 const ob=m.obj[key(P.x,P.y)];if(!ob){G.sx.pick=null;return}delete m.obj[key(P.x,P.y)];m.obj[key(tx,ty)]=ob;G.sx.pick=null;sfx('plant');save()}
cv.addEventListener('pointerdown',e=>{if(!G.sx||mode!=='play'||PN)return;e.stopImmediatePropagation();e.preventDefault();sxTap(e.clientX,e.clientY)},{capture:true});
// tự tắt khi ra khỏi nhà
{const f=update;update=function(dt){f(dt);if(G.sx&&!sxMap()){G.sx=null;hudU()}}}
// nút trên thanh trên cùng, chỉ hiện khi ở trong nhà mình
UIICON.sx=x=>{P(x,5,16,22,3,'#8a5a32');P(x,7,19,3,8,'#6e4628');P(x,22,19,3,8,'#6e4628');P(x,5,15,22,2,'#c89058');P(x,10,4,12,9,'#3a82c8');P(x,11,5,10,7,'#8ac8f0');
 P(x,2,8,6,2,'#ffd23f');P(x,2,6,2,6,'#ffd23f');P(x,24,8,6,2,'#ffd23f');P(x,28,6,2,6,'#ffd23f')};
{const f=buildHud;buildHud=function(){f();$('#hbtn').insertAdjacentHTML('beforeend',`<button class="wb" id="sxb" title="Sắp xếp đồ (X)">${img('sx')}</button>`);
 $('#sxb').addEventListener('click',e=>{e.stopPropagation();sfx('ui');sxToggle()})}}
{const f=hudU;hudU=function(){f();const b=document.getElementById('sxb');if(b){b.hidden=!sxMap();b.classList.toggle('on',!!G.sx)}}}
addEventListener('keydown',e=>{if(mode!=='play'||e.target.tagName==='INPUT'||PN)return;if(e.key.toLowerCase()==='x'){e.preventDefault();sxToggle()}});
{const css=document.createElement('style');css.textContent='#sxb.on{outline:3px solid #ffd23f;outline-offset:-3px}';document.head.appendChild(css)}
// vẽ: khung vàng quanh đồ xếp được, ô xanh chỗ đặt được, đồ đang nhấc nhấp nháy
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!G.sx||m!==sxMap())return;const P=G.sx.pick;
 D.push([1e6,9,x=>{x.save();x.lineWidth=1;
  for(const c in m.obj){const o=m.obj[c];if(!sxMovable(m,o))continue;const[a,b]=c.split(',').map(Number);const on=P&&P.x===a&&P.y===b;
   x.strokeStyle=on?'rgba(255,255,255,'+(.6+.4*Math.sin(G.t*10))+')':'rgba(255,210,63,.75)';x.strokeRect(a*16+.5,b*16+.5,15,15);if(on){x.fillStyle='rgba(255,210,63,.25)';x.fillRect(a*16,b*16,16,16)}}
  if(P){x.fillStyle='rgba(120,230,120,.18)';for(let b=0;b<m.h;b++)for(let a=0;a<m.w;a++)if(sxFree(m,a,b))x.fillRect(a*16+2,b*16+2,12,12)}
  x.restore()}])}}
