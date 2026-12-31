'use strict';
// ================= KÉO NÚT BẮN ĐỂ NGẮM =================
// Cầm cung / đũa phép / phép: chạm nhanh nút tay = bắn một phát (tự ghim con gần nhất).
// Giữ nút rồi kéo về một hướng = ngắm theo hướng kéo, bắn liên tục; thả tay là dừng.
// Giữ yên không kéo = bắn liên tục vào con gần nhất như trước.
const KN={st:null};
function knIcon(dx,dy){const b=$('#actb');if(!b)return;const i=b.firstElementChild;if(i)i.style.transform=dx||dy?`translate(${dx}px,${dy}px)`:''}
function knEnd(e){const st=KN.st;if(!st||e&&e.pointerId!==st.id)return;KN.st=null;G.ghHold=0;const tap=!st.hold;GH_V=null;knIcon(0,0);
 const b=$('#actb');if(b)b.classList.remove('kn');if(tap&&e&&e.type==='pointerup'&&!PN&&mode==='play')act()}
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('#actb');if(!b||PN||G.dlgNext||mode!=='play'||!S||G.fish||!ghRanged(selItem()))return;
 e.preventDefault();e.stopImmediatePropagation();KN.st={id:e.pointerId,ox:e.clientX,oy:e.clientY,t:performance.now(),hold:0};b.classList.add('kn');
 try{b.setPointerCapture(e.pointerId)}catch(_){}},true);
addEventListener('pointermove',e=>{const st=KN.st;if(!st||e.pointerId!==st.id)return;const dx=e.clientX-st.ox,dy=e.clientY-st.oy,l=Math.hypot(dx,dy);
 if(l>16){GH_V=[dx/l,dy/l];if(!st.hold){st.hold=1;G.ghHold=1}}const m=Math.min(l,22)/(l||1);knIcon(dx*m,dy*m)});
addEventListener('pointerup',knEnd);addEventListener('pointercancel',knEnd);addEventListener('blur',()=>knEnd());
{const f=update;update=function(dt){f(dt);try{const st=KN.st;if(!st)return;if(PN||mode!=='play'||!ghRanged(selItem())){knEnd();return}
 if(!st.hold&&performance.now()-st.t>260){st.hold=1;G.ghHold=1}if(st.hold)G.ghHold=1}catch(e){}}}
// vệt ngắm: chấm sáng từ người chơi theo hướng kéo
{const f=render;render=function(){f();try{if(!GH_V||mode!=='play'||!S)return;ctx.save();ctx.setTransform(K,0,0,K,-G.cam[0]*K,-G.cam[1]*K);
 const[vx,vy]=GH_V,X=S.px*16,Y=(S.py-.45)*16,ph=(G.t*24)%8;ctx.fillStyle='rgba(255,236,150,.9)';
 for(let d=14+ph;d<GH_R*16;d+=8){const a=1-d/(GH_R*16);ctx.globalAlpha=.35+.6*a;ctx.fillRect(X+vx*d-1.5,Y+vy*d-1.5,3,3)}
 const L=GH_R*16,ex=X+vx*L,ey=Y+vy*L;ctx.globalAlpha=.85;ctx.strokeStyle='#ffe896';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ex-vx*6-vy*4,ey-vy*6+vx*4);ctx.lineTo(ex,ey);ctx.lineTo(ex-vx*6+vy*4,ey-vy*6-vx*4);ctx.stroke();ctx.restore()}catch(e){}}}
{const st=document.createElement('style');st.textContent='#actb.kn{box-shadow:inset 0 -6px 0 #6a4618,0 0 0 4px rgba(255,232,150,.55)}#actb .pi{transition:transform .05s}';document.head.appendChild(st)}
