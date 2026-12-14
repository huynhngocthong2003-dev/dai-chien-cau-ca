'use strict';
// ================= ĐÁNH NHAU GIỮA NGƯỜI CHƠI (Thế giới chung) =================
// Ai cũng tự bật/tắt "Đánh nhau". Chỉ đánh được người cũng đang bật. Quanh cổng và trên đất mình cắm cờ là vùng an toàn.
// Bị hạ gục: về nhà nằm nghỉ, không mất đồ.
const PVP_SAFE=30;
const pvpSafe=(x,y,uid)=>{if(Math.hypot(x-WO,y-WO)<PVP_SAFE)return true;const c=NET.claims[(Math.floor(x)>>4)+','+(Math.floor(y)>>4)];return!!(c&&c.owner===uid)};
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S&&S.pvp==null)S.pvp=false;return r}});
// chém trúng người chơi khác
{const f=act;act=function(){const it=selItem(),W=it&&WEAP[it.id],ready=G.atk<=0;const r=f();
 if(W&&ready&&G.atk>0&&S.map==='hoang'&&NET.on&&NET.ch&&S.pvp){const[dx,dy]=DIRV[S.dir],hx=S.px+dx*.85,hy=S.py-.4+dy*.75;
  if(pvpSafe(S.px,S.py,'-')){if(!G.pvpSafeT){toast('Vùng an toàn quanh cổng, không đánh nhau được.');G.pvpSafeT=4}return r}
  for(const id in NET.peers){const P=NET.peers[id];if(P.map!=='hoang'||!P.v||Math.hypot(P.x-hx,P.y-.3-hy)>1.15)continue;const d=Math.max(1,Math.round(W.dmg*.6*(.85+Math.random()*.3)));
   NET.ch.send({type:'broadcast',event:'h',payload:{id:NET.user.id,n:NET.name,to:id,d,x:+S.px.toFixed(2),y:+S.py.toFixed(2)}});P.fl=.2;MFX.push({k:'num',x:P.x,y:P.y-1.6,n:d,c:'#ffb0b0',t:0,d:.7});sfx('hit')}}
 return r}}
function pvpGot(q){if(!q||!NET.user||q.to!==NET.user.id||!S.pvp||S.map!=='hoang'||S.hp<=0)return;if(pvpSafe(S.px,S.py,NET.user.id))return;
 const d=Math.max(1,Math.min(60,+q.d||1));G.pvpBy=String(q.n||'?').slice(0,24);G.pvpId=q.id;G.inv=0;hurt(d,{x:+q.x||S.px,y:+q.y||S.py});if(S.hp>0)G.pvpBy=null}
function pvpKo(q){if(!q)return;const me=NET.user&&q.by===NET.user.id;toast(me?'Bạn đã hạ gục '+String(q.n||'?').slice(0,24)+'!':String(q.bn||'?').slice(0,24)+' hạ gục '+String(q.n||'?').slice(0,24),me?'lv':'')}
{const f=faint;faint=function(){if(!G.pvpBy)return f();const by=G.pvpBy;G.pvpBy=null;S.hp=0;G.pause=1;
 if(NET.ch)NET.ch.send({type:'broadcast',event:'k',payload:{id:NET.user.id,n:NET.name,by:G.pvpId,bn:by}});
 setTimeout(()=>{G.pause=0;toast('Bạn bị '+by+' hạ gục... về nhà nằm nghỉ.');sleep(1,0)},700)}}
{const f=update;update=function(dt){f(dt);if(G.pvpSafeT>0)G.pvpSafeT=Math.max(0,G.pvpSafeT-dt);for(const id in NET.peers){const P=NET.peers[id];if(P.fl>0)P.fl-=dt}}}
// bảng mạng: nút bật/tắt đánh nhau
{const f=PANELS.net;PANELS.net=()=>{const r=f();if(NET.user&&NET.on)r[1]+=`<div class="row c"><span class="dim">Đánh nhau với người chơi khác (cả hai cùng bật):</span><button class="sb${S.pvp?'':' alt'}" data-pvp>${S.pvp?'Đang bật':'Đang tắt'}</button></div>`;return r}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('[data-pvp]');if(!t)return;S.pvp=!S.pvp;netPos(1);toast(S.pvp?'Bật đánh nhau. Người cũng bật sẽ đánh được bạn.':'Tắt đánh nhau.');ui.draw()});
// vòng đỏ dưới chân người đang bật đánh nhau
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!m.wild||!NET.on)return;const ring=(x,X,Y)=>{x.strokeStyle='rgba(232,56,74,.85)';x.lineWidth=1;x.beginPath();x.ellipse(X,Y+1,6,2.4,0,0,7);x.stroke()};
 if(S.pvp)D.push([S.py-.01,9,x=>ring(x,S.px*16,S.py*16)]);for(const id in NET.peers){const P=NET.peers[id];if(P.map==='hoang'&&P.v)D.push([P.y-.01,9,x=>{ring(x,P.x*16,P.y*16);if(P.fl>0){x.fillStyle='rgba(255,80,80,.35)';x.fillRect(P.x*16-6,P.y*16-26,12,26)}}])}}}
