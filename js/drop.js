'use strict';
// ================= THẢ ĐỒ XUỐNG ĐẤT =================
// Bấm "Bỏ" trong túi: món đồ rơi xuống đất ngay chỗ đứng, không mất. Đi ngang qua là tự nhặt lại.
// Đồ nằm đất được lưu cùng ván chơi (mỗi bản đồ một chỗ; trong hang theo từng tầng).
const gndKey=()=>S.map==='hang'?'hang:'+((S.mine&&S.mine.cur)||1):S.map;
function gndList(k){S.gnd=S.gnd||{};return S.gnd[k||gndKey()]||(S.gnd[k||gndKey()]=[])}
function bagRoom(id){const tool=ITEMS[id]&&ITEMS[id].t==='tool';let n=0;for(const s of S.inv){if(!s)n+=tool?1:99;else if(!tool&&s.id===id)n+=99-s.n}return n}
function dropItem(id,n){if(!ITEMS[id]||n<=0)return;const m=curMap(),[dx,dy]=DIRV[S.dir];let x=S.px+dx*.7,y=S.py+dy*.5;
 if(!m||blocked(m,x,y)){x=S.px;y=S.py}const L=gndList();const same=L.find(g=>g.id===id&&Math.hypot(g.x-x,g.y-y)<.5&&g.n+n<=999);
 if(same){same.n+=n;same.lock=1}else L.push({id,n,x:+x.toFixed(2),y:+y.toFixed(2),lock:1,t:Math.random()*6});
 G.fx.push({k:'item',id,x,y:y-.6,t:0,d:.35});sfx('pick')}
// nút Bỏ trong túi → thả xuống đất (công cụ vẫn không bỏ được)
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#pn [data-trash]');if(!t)return;e.stopImmediatePropagation();e.preventDefault();
 const s=S&&S.inv[PNsel];if(PNsel<0||!s)return;if(ITEMS[s.id].t==='tool'){toast('Công cụ thì giữ lại nha.');return}
 S.inv[PNsel]=null;PNsel=-1;dropItem(s.id,s.n);toast('Đã thả '+ITEMS[s.id].n.toLowerCase()+(s.n>1?' ×'+s.n:'')+' xuống đất. Đi ngang qua là nhặt lại.');ui.draw()},true);
// tự nhặt khi đi ngang qua (đồ vừa thả phải bước ra xa rồi quay lại mới nhặt)
{const f=update;update=function(dt){f(dt);if(mode!=='play'||G.pause||!S||!S.gnd)return;const L=S.gnd[gndKey()];if(!L||!L.length)return;
 for(let i=L.length-1;i>=0;i--){const g=L[i];g.t=(g.t||0)+dt;const d=Math.hypot(g.x-S.px,g.y-S.py);if(g.lock){if(d>1.1)g.lock=0;continue}if(d>.6)continue;
  if(!ITEMS[g.id]){L.splice(i,1);continue}const n=Math.min(g.n,bagRoom(g.id));if(!n){if(!G.gndFull||G.t-G.gndFull>4){G.gndFull=G.t;toast('Túi đầy, chưa nhặt được.')}continue}
  addItem(g.id,n);g.n-=n;G.fx.push({k:'item',id:g.id,x:g.x,y:g.y-.6,t:0,d:.6});sfx('pick');if(!g.n)L.splice(i,1)}}}
// vẽ: món đồ nhấp nhô với cái bóng
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!S.gnd||m!==curMap())return;const L=S.gnd[gndKey()];if(!L)return;
 for(const g of L){if(m.id==='hang'&&solidAt(m,Math.floor(g.x),Math.floor(g.y))&&m.start){g.x=m.start[0]+.5;g.y=m.start[1]+1.2}
  D.push([g.y,9,x=>{const b=Math.sin((g.t||0)*3)*1.5;x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(g.x*16,g.y*16,5,1.8,0,0,7);x.fill();drawIcon(x,g.id,g.x*16-7,g.y*16-15+b,14);
   if(g.n>1){x.fillStyle='#2a1a10';x.font='bold 6px monospace';x.fillText(g.n,g.x*16+3,g.y*16-1+b);x.fillStyle='#fff';x.fillText(g.n,g.x*16+2.5,g.y*16-1.5+b)}}])}}}
// bản lưu cũ chưa có đất: dọn món lạ
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S&&r!==false){S.gnd=S.gnd&&typeof S.gnd==='object'?S.gnd:{};
 for(const k in S.gnd){if(!Array.isArray(S.gnd[k])){delete S.gnd[k];continue}S.gnd[k]=S.gnd[k].filter(g=>g&&ITEMS[g.id]&&g.n>0&&isFinite(g.x)&&isFinite(g.y))}}return r}});
