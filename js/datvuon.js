'use strict';
// ================= MUA THÊM ĐẤT VƯỜN =================
// Vườn chia 5 lô. Lô trước nhà có sẵn; 4 lô còn lại có biển "Bán đất", chạm vào biển để mua.
// Lô chưa mua: vẫn dọn cỏ đá được, nhưng không cuốc đất, không đặt đồ được. Sân chuồng gà luôn dùng được.
// Bản lưu cũ: lô nào đã có luống đất, cây trồng hay đồ đặt sẵn thì tính là đã mua.
const DAT=[
 {n:'Lô trước nhà',r:[[2,8,15,19]],gia:0,bien:null},
 {n:'Lô giữa vườn',r:[[16,8,23,19]],gia:1500,bien:[19,13]},
 {n:'Lô phía nam',r:[[2,20,15,27]],gia:3500,bien:[8,23]},
 {n:'Lô góc nam',r:[[16,20,23,27]],gia:6000,bien:[19,23]},
 {n:'Lô bờ ao',r:[[24,12,37,27],[36,8,37,11]],gia:10000,bien:[27,17]}];
const DAT_JUNK={weed:1,stone:1,branch:1,stump:1,fence:1,crate:1,well:1};
const datOf=(x,y)=>DAT.findIndex(L=>L.r.some(([a,b,c,d])=>x>=a&&x<=c&&y>=b&&y<=d));
const datHas=i=>i===0||!!(S&&S.dat&&S.dat.includes(i));
function datInit(){if(!S)return;const F=G.maps&&G.maps.farm;if(!F)return;
 if(!Array.isArray(S.dat)){const own=new Set([0]);for(const k in F.soil||{}){const[x,y]=k.split(',').map(Number);const i=datOf(x,y);if(i>0)own.add(i)}
  for(const k in F.obj||{}){const o=F.obj[k];if(!o||DAT_JUNK[o.k]||!(o.k==='crop'||o.c||ITEMS[o.k]&&ITEMS[o.k].t==='place'))continue;const[x,y]=k.split(',').map(Number);const i=datOf(x,y);if(i>0)own.add(i)}S.dat=[...own].sort()}
 if(!F.datWrap){F.datWrap=1;const f=F.farmable;F.farmable=(x,y)=>{if(!f(x,y))return false;const i=datOf(x,y);return i<0||datHas(i)}}
 F.spots=F.spots.filter(s=>s.k!=='bandat');DAT.forEach((L,i)=>{if(L.bien&&!datHas(i))F.spots.push({x:L.bien[0],y:L.bien[1],k:'bandat',lot:i})})}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);try{if(S&&r!==false)datInit()}catch(e){}return r}});
{const f=update;update=function(dt){f(dt);try{if(S&&G.maps&&G.maps.farm&&!G.maps.farm.datWrap)datInit()}catch(e){}}}
// ---- biển bán đất: chạm vào hoặc bấm hành động trước biển
{const f=useSpot;useSpot=function(sp){if(sp&&sp.k==='bandat'){G.datSel=sp.lot;ui.open('datvuon');return}return f.apply(this,arguments)}}
{const f=act;act=function(){try{if(mode==='play'&&S&&S.map==='farm'&&!G.pause&&!G.fish&&!G.place){const[tx,ty]=frontTile();const L=DAT.findIndex((L,i)=>L.bien&&!datHas(i)&&Math.abs(L.bien[0]-tx)<=0&&Math.abs(L.bien[1]-ty)<=0);
 if(L>0){G.datSel=L;ui.open('datvuon');return}
 const it=selItem(),i=datOf(tx,ty);if(i>0&&!datHas(i)&&it&&(it.id==='cuoc'||ITEMS[it.id]&&ITEMS[it.id].t==='place')&&!(G.maps.farm.obj[key(tx,ty)])){toast(DAT[i].n+' chưa mua. Chạm biển "Bán đất" giữa lô để mua ('+fmt(DAT[i].gia)+'đ).');return}}}catch(e){}return f()}}
// ---- bảng mua đất
PANELS.datvuon=()=>{const rows=DAT.map((L,i)=>{const own=datHas(i),c=L.r.reduce((a,[x0,y0,x1,y1])=>a+(x1-x0+1)*(y1-y0+1),0);
 return`<div class="sr${G.datSel===i?' on':''}"><div><b>${L.n}</b><small>Khoảng ${c} ô${own?' · đã là đất nhà':''}</small></div>${own?'<span class="dim">Của mình</span>':`<button class="sb" data-datb="${i}" ${S.gold<L.gia?'disabled':''}>Mua ${fmt(L.gia)}đ</button>`}</div>`}).join('');
 return['Đất vườn',`<canvas id="datmap" width="200" height="112"></canvas><div class="datl">${rows}</div>`,1]};
function datMap(){const c=document.getElementById('datmap');if(!c)return;const x=c.getContext('2d'),F=G.maps.farm,s=5;x.fillStyle='#3a6a2a';x.fillRect(0,0,200,150);
 for(let y=0;y<F.h;y++)for(let X=0;X<F.w;X++){const t=F.get(X,y);x.fillStyle=t==='W'?'#3a8ad8':t==='D'?'#a8844a':t==='T'?'#1f4a20':'#5a9a3a';x.fillRect(X*s,y*s-28,s,s)}
 DAT.forEach((L,i)=>{const own=datHas(i);for(const[a,b,cc,d]of L.r){x.fillStyle=own?'rgba(255,230,120,.25)':'rgba(20,10,0,.45)';x.fillRect(a*s,b*s-28,(cc-a+1)*s,(d-b+1)*s);x.strokeStyle=G.datSel===i?'#ffd23f':own?'#f0e0a0':'#c8a070';x.lineWidth=G.datSel===i?2:1;x.strokeRect(a*s+.5,b*s-27.5,(cc-a+1)*s-1,(d-b+1)*s-1)}
  const[a,b,cc,d]=L.r[0];x.fillStyle='#fff';x.font='bold 9px sans-serif';x.textAlign='center';x.fillText(String(i+1),(a+cc+1)/2*s,(b+d+1)/2*s-25)});
 x.fillStyle='#c8402a';x.fillRect(4*s,4*s-28,5*s,3*s)}
{const f=ui.draw;ui.draw=function(...a){const r=f.apply(this,a);if(PN==='datvuon')datMap();return r}}
$('#pn').addEventListener('click',e=>{if(PN!=='datvuon')return;const b=e.target.closest('[data-datb]');const row=e.target.closest('.sr');
 if(b&&!b.disabled){const i=+b.dataset.datb,L=DAT[i];if(datHas(i)||S.gold<L.gia)return;ui.confirm('Mua '+L.n+' với giá '+fmt(L.gia)+'đ?',()=>{if(S.gold<L.gia)return;S.gold-=L.gia;S.dat=S.dat||[0];S.dat.push(i);datInit();sfx('lv');toast('Đã mua '+L.n+'! Giờ cuốc đất trồng cây ở lô này được rồi.','lv');save();G.datSel=i;ui.open('datvuon')});return}
 if(row&&!b){const i=[...row.parentNode.children].indexOf(row);if(i>=0){G.datSel=i;ui.draw()}}});
document.head.insertAdjacentHTML('beforeend','<style>#pn #datmap{display:block;margin:0 auto 4px;image-rendering:pixelated;border:2px solid #3a1e0c;width:200px;height:112px}#pn .datl{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}#pn .datl .sr.on b{color:#b8501a}@media (max-height:430px){#pn #datmap{float:left;margin:0 10px 0 0}#pn .datl{grid-template-columns:1fr}}</style>');
// ---- vẽ trên vườn: lô chưa mua tối lại, viền cọc, biển bán đất
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(m.id!=='farm'||!S||!S.dat)return;
 DAT.forEach((L,i)=>{if(datHas(i))return;const y0=Math.min(...L.r.map(r=>r[1]));
  D.push([y0-.95,9,x=>{x.save();for(const[a,b,c,d]of L.r){x.fillStyle='rgba(30,15,0,.22)';x.fillRect(a*16,b*16,(c-a+1)*16,(d-b+1)*16);x.strokeStyle='rgba(255,230,160,.55)';x.setLineDash([4,4]);x.lineWidth=1;x.strokeRect(a*16+.5,b*16+.5,(c-a+1)*16-1,(d-b+1)*16-1)}x.restore()}]);
  if(L.bien){const[bx,by]=L.bien;D.push([by+.8,9,x=>{const X=bx*16,Y=by*16;P(x,X+7,Y-2,2,16,'#5a3a1e');P(x,X-4,Y-14,24,13,'#3a1e0c');P(x,X-3,Y-13,22,11,'#e8c88a');
   x.fillStyle='#6a2a0a';x.font='bold 5px sans-serif';x.textAlign='center';x.fillText('BÁN ĐẤT',X+8,Y-8);x.fillText(fmt(L.gia)+'đ',X+8,Y-3)}])}})}}
