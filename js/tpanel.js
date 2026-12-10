'use strict';
// ================= BẢNG DỊCH CHUYỂN =================
// Nói chuyện với Người Giữ Cổng → bảng các nơi bạn đã đi qua, mỗi nơi có ảnh minh hoạ. Nhiều nơi thì chia trang (nút trước/sau), không có thanh trượt.
const TP={pg:0,open:0,prev:null};
function tpSeen(){S.seen=S.seen||{};S.seen[0]=1;if(S.gate)S.seen[1]=1;for(let i=2;i<REGIONS.length;i++)if(S['gate'+i])S.seen[i]=1;if(typeof REG!=='undefined'&&REG)S.seen[REG.id]=1;return S.seen}
function tpName(R){return R.zones&&R.zones.village?R.zones.village[0]:'Làng Sương Mai'}
function tpSub(R){return R.asc?'Thượng Giới '+ASC_ROM[R.asc-1]:'Vùng '+(R.id+1)}
function tpPlaces(){const s=tpSeen();return REGIONS.filter(R=>s[R.id])}
function tpPer(){const w=innerWidth,h=innerHeight;const cols=w>=1100?4:w>=640?3:2,rows=h>=560?2:1;return [cols,rows]}
function tpThumb(cv,R){const c=cv.getContext('2d'),w=cv.width,h=cv.height;if(R.asc&&typeof ascPrepBg==='function')ascPrepBg(R);
 const z=R.bg&&R.bg[0],im=z&&IMG[z[0]];c.fillStyle=(R.band&&R.band[0])||'#2a2040';c.fillRect(0,0,w,h);
 if(im)try{const iw=im.width||960,ih=im.height||540;const sh=ih*.62;c.drawImage(im,0,ih*.12,iw,sh,0,0,w,h)}catch(e){}
 const g=c.createLinearGradient(0,h*.55,0,h);g.addColorStop(0,'rgba(10,6,18,0)');g.addColorStop(1,'rgba(10,6,18,.75)');c.fillStyle=g;c.fillRect(0,0,w,h);
 if(R.tint){c.fillStyle=R.tint;c.globalAlpha=.9;c.fillRect(0,h-4,w,4);c.globalAlpha=1}}
function tpOpen(){if(TP.open)return;TP.open=1;TP.prev=mode;mode='pause';TP.pg=Math.floor(Math.max(0,tpPlaces().findIndex(R=>R.id===REG.id))/(tpPer()[0]*tpPer()[1]));let e=$('#tpov');
 if(!e){e=document.createElement('div');e.id='tpov';e.className='ly ov';e.innerHTML='<div class="panel tpp"><h2>Cổng Dịch Chuyển</h2><p class="tps">Chọn nơi bạn đã từng đặt chân tới.</p><div class="tpg"></div><div class="tpn"><button class="gbtn tpb" data-tp="-1">‹ Trang trước</button><span class="tpi"></span><button class="gbtn tpb" data-tp="1">Trang sau ›</button></div><button class="gbtn tpc">Ở lại đây</button></div>';
  ($('#menu').parentNode).appendChild(e);
  e.addEventListener('click',ev=>{const b=ev.target.closest('[data-tp],[data-go],.tpc');if(!b)return;sfx('ui');
   if(b.classList.contains('tpc'))return tpClose();if(b.dataset.tp){TP.pg+=+b.dataset.tp;tpRender();return}
   const id=+b.dataset.go;if(id===REG.id)return;const R=REGIONS[id];tpClose();travel(id,id===0?1150:320,id===0?470:470)})}
 e.hidden=false;tpRender();sfx('ting')}
function tpClose(){const e=$('#tpov');if(e)e.hidden=true;if(TP.open){TP.open=0;mode=TP.prev==='pause'?'play':(TP.prev||'play');if(mode!=='play')mode='play'}}
function tpRender(){const e=$('#tpov');if(!e)return;const L=tpPlaces(),[cols,rows]=tpPer(),per=cols*rows,np=Math.max(1,Math.ceil(L.length/per));TP.pg=Math.max(0,Math.min(np-1,TP.pg));
 const g=e.querySelector('.tpg');g.style.gridTemplateColumns='repeat('+cols+',1fr)';g.innerHTML='';
 for(const R of L.slice(TP.pg*per,TP.pg*per+per)){const here=R.id===REG.id;const d=document.createElement('button');d.className='tpcard'+(here?' here':'');d.dataset.go=R.id;
  d.innerHTML='<canvas width="240" height="120"></canvas><b>'+esc(tpName(R))+'</b><small>'+(here?'Bạn đang ở đây':esc(tpSub(R)))+'</small>';tpThumb(d.querySelector('canvas'),R);g.appendChild(d)}
 for(let i=L.slice(TP.pg*per,TP.pg*per+per).length;i<per&&np>1;i++){const d=document.createElement('div');d.className='tpcard tpe';g.appendChild(d)}
 e.querySelector('.tpi').textContent='Trang '+(TP.pg+1)+'/'+np+' · '+L.length+' nơi';
 const [bp,bn]=e.querySelectorAll('.tpb');bp.disabled=TP.pg<=0;bn.disabled=TP.pg>=np-1;e.querySelector('.tpn').style.visibility=np>1?'visible':'hidden'}
porterTalk=function(){return{lines:['Ta giữ cổng dịch chuyển. Ngươi muốn tới đâu?'],end:()=>later(.05,tpOpen)}};
addEventListener('keydown',ev=>{if(!TP.open)return;if(ev.key==='Escape'){ev.stopImmediatePropagation();ev.preventDefault();tpClose()}else if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){ev.stopImmediatePropagation();TP.pg+=ev.key==='ArrowRight'?1:-1;tpRender()}else ev.stopImmediatePropagation()},true);
addEventListener('resize',()=>{if(TP.open)tpRender()});
const _arriveTP=arrive;arrive=function(fr,to){_arriveTP(fr,to);tpSeen()};
(()=>{const st=document.createElement('style');st.textContent=`
#tpov .tpp{width:min(calc(96*var(--u)),96vw);max-height:94vh;overflow:hidden;display:flex;flex-direction:column;gap:calc(1*var(--u))}
#tpov h2{margin:0}#tpov .tps{margin:0;opacity:.8;font-size:max(12px,calc(1.3*var(--u)))}
#tpov .tpg{display:grid;gap:calc(1.2*var(--u));min-height:0}
#tpov .tpcard{display:flex;flex-direction:column;align-items:stretch;gap:2px;padding:calc(.5*var(--u));border-radius:calc(1*var(--u));border:2px solid #6a5590;background:#1d1530;color:#f4ecff;font:700 max(13px,calc(1.45*var(--u))) 'Baloo 2';cursor:pointer;text-align:center;min-width:0}
#tpov .tpcard:hover{border-color:#ffd166;transform:translateY(-2px)}#tpov .tpcard.here{border-color:#7dff9a;opacity:.75;cursor:default}
#tpov .tpcard canvas{width:100%;aspect-ratio:2/1;height:auto;border-radius:calc(.6*var(--u));display:block}
#tpov .tpcard b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#tpov .tpcard small{opacity:.75;font-weight:600;font-size:max(11px,calc(1.15*var(--u)))}
#tpov .tpe{visibility:hidden}
#tpov .tpn{display:flex;align-items:center;justify-content:center;gap:calc(1.4*var(--u))}#tpov .tpi{font-weight:700;min-width:9em}
#tpov .tpb:disabled{opacity:.35;cursor:default}#tpov .tpc{align-self:center}
@media (max-height:520px){#tpov .tpp{padding:calc(1*var(--u)) calc(1.4*var(--u))}#tpov .tps{display:none}}`;document.head.appendChild(st)})();
