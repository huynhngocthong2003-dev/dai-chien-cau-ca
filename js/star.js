'use strict';
// ================= TRANG BỊ TRÙNG · NÂNG SAO · BÁN LẤY VÀNG =================
// Nhận lại món đã có: không còn tự đổi ra vàng nữa, mà thành "bản trùng" cất trong túi.
// Dùng bản trùng để nâng sao chính món đó (tối đa 5 sao), hoặc bán lấy vàng.
// Nâng từ k sao lên k+1 sao cần k+1 bản trùng (tổng 15 bản cho 5 sao).
// Mỗi sao: +15% chỉ số gốc của món khi đang mặc.
const STAR_MAX=5,STAR_PER=.15;
const stDup=()=>S.dup||(S.dup={});
const stLv=id=>(S.star&&S.star[id])||0;
const stNeed=id=>stLv(id)+1;
// giá bán một bản trùng: bằng giá đổi vàng cũ (đồ thường) hoặc theo vùng (đồ cấp cao)
function stPrice(id){const r=+id[1];if(r>=6)return Math.round((typeof npU==='function'?npU():2)*[0,0,0,0,0,0,400,800,1600,3200][r]);return[0,40,120,300,700,1500][r]||40}
const stStars=(n,max=STAR_MAX)=>Array.from({length:max},(_,i)=>i<n?'★':'☆').join('');

// ---- nhận đồ trùng ----
const _grantST=grantItem;
grantItem=function(id,src){if(!S||!id||id==='B'||!S.bag.includes(id))return _grantST(id,src);
 const D2=stDup();D2[id]=(D2[id]||0)+1;const it=itemInfo(S.cls,id),R0=RAR[it.r];
 callout('+1 bản trùng · '+it.n,R0.c,P.x,P.y-130);sfx('ting');sparkRise(P.x,P.y,R0.c,10+it.r*2);
 const can=stLv(id)<STAR_MAX&&D2[id]>=stNeed(id);
 ui.sys(`<b style="color:${R0.c}">BẢN TRÙNG · ${esc(it.n)}</b>`,(src?src+'. ':'')+`Đang có ${D2[id]} bản trùng (${stStars(stLv(id))}). `+(can?'<b>Đủ để nâng sao!</b> ':'')+'Mở Túi Đồ để nâng sao hoặc bán lấy vàng.',it.r>=3?'secret':'title');ui.gearDot=1;save()};

// ---- chỉ số sao ----
const _eqStatsST=eqStats;
eqStats=function(){const Q=_eqStatsST();if(!S||!S.eq||!S.star)return Q;
 for(const sl of SLOTS){const id=S.eq[sl],n=stLv(id);if(!n)continue;const st=itemInfo(S.cls,id).st;for(const k in st)Q[k]=(Q[k]||0)+st[k]*STAR_PER*n}
 return Q};
// điểm so sánh đồ cũng tính sao, để mũi tên ▲ gợi ý đúng
if(typeof itemScore==='function'){const _isST=itemScore;itemScore=function(id){const v=_isST(id);return id&&S&&S.star?v*(1+STAR_PER*stLv(id)):v}}

// ---- hành động ----
function stUp(id){const n=stLv(id),need=stNeed(id),D2=stDup();if(n>=STAR_MAX||(D2[id]||0)<need){sfx('nope');return 0}
 D2[id]-=need;if(!D2[id])delete D2[id];S.star=S.star||{};S.star[id]=n+1;refresh();save();
 const it=itemInfo(S.cls,id),c=RAR[it.r].c;sfx(n+1>=STAR_MAX?'ult':'lvl');ring(P.x,P.y,100,c);sparkRise(P.x,P.y,'#ffe27a',18+n*4);
 callout(stStars(n+1)+' '+it.n,'#ffe27a',P.x,P.y-140);if(n+1>=STAR_MAX){G.shake=Math.max(G.shake,8);fx('pillar',P.x,P.y,{col:'rgba(255,226,122,1)',d:1,r:52})}return 1}
function stSell(id,all){const D2=stDup(),have=D2[id]||0;if(!have)return 0;const q=all?have:1,g=stPrice(id)*q;
 D2[id]=have-q;if(!D2[id])delete D2[id];S.gold+=g;sfx('coin');callout('+'+fmt(g)+' vàng','#ffd166');save();return 1}
function stSellAll(){const D2=stDup();let g=0,c=0;for(const id in D2){g+=stPrice(id)*D2[id];c+=D2[id]}if(!c)return;S.dup={};S.gold+=g;sfx('coin');callout('+'+fmt(g)+' vàng','#ffd166');
 ui.sys('<b>Đã bán '+c+' bản trùng</b>','Nhận '+fmt(g)+' vàng.','title');save()}

// ---- giao diện túi đồ ----
const _cellST=cellH;
cellH=function(id,o={}){let h=_cellST(id,o);if(!S.bag.includes(id))return h;const n=stLv(id),d=(S.dup&&S.dup[id])||0;
 const can=n<STAR_MAX&&d>=stNeed(id);
 const add=(n?`<i class="stb">${'★'.repeat(n)}</i>`:'')+(d?`<i class="dpc${can?' up2':''}">×${d}</i>`:'');
 return add?h.replace(/<\/button>$/,add+'</button>'):h};
const _popST=invPop;
invPop=function(){const h=_popST();const P2=ui.inv&&ui.inv.pop;if(!h||!P2)return h;
 const id=P2.item||(P2.slot&&S.eq[P2.slot]);if(!id||!S.bag.includes(id)||(EMPTY[id[0]]&&id[1]==='0'))return h;
 const n=stLv(id),d=(S.dup&&S.dup[id])||0,need=stNeed(id),mx=n>=STAR_MAX,pr=stPrice(id);
 const st=itemInfo(S.cls,id).st,nx={};for(const k in st)nx[k]=st[k]*STAR_PER;
 const blk=`<div class="stbox"><div class="strow"><span class="sts">${stStars(n)}</span><span class="std">Bản trùng: <b>${d}</b></span></div>
  <p class="st2">${mx?'Đã đạt 5 sao: +'+Math.round(STAR_PER*STAR_MAX*100)+'% chỉ số gốc (tổng trang bị càng cao càng giảm dần hiệu lực)':`Mỗi sao: ${statText(nx)} · lên ${n+1} sao cần ${need} bản trùng`}</p>
  <div class="pb">${mx?'':`<button class="ibtn gold" data-star="${id}" ${d>=need?'':'disabled'}>Nâng ${n+1} sao (${Math.min(d,need)}/${need})</button>`}
  ${d?`<button class="ibtn" data-dsell="${id}">Bán 1 · ${fmt(pr)}</button>${d>1?`<button class="ibtn" data-dsall="${id}">Bán ${d} · ${fmt(pr*d)}</button>`:''}`:''}</div></div>`;
 return h.replace(/<\/div>$/,blk+'</div>')};
// nút bán toàn bộ bản trùng ở thanh dưới túi
const _invST=renderInv;
renderInv=function(){_invST();const D2=S.dup||{};let c=0,g=0;for(const id in D2){c+=D2[id];g+=stPrice(id)*D2[id]}
 const bar=$('#sysc .sbar');if(bar&&c){const b=document.createElement('button');b.className='ibtn';b.id='idsell';b.textContent='Bán '+c+' bản trùng · '+fmt(g);bar.appendChild(b)}};
$('#sysc').addEventListener('click',e=>{if(typeof sysTab==='undefined'||sysTab!=='gear')return;const t=e.target;
 const a=t.closest('[data-star]');if(a){e.stopPropagation();stUp(a.dataset.star);renderInv();return}
 const b=t.closest('[data-dsell]');if(b){e.stopPropagation();stSell(b.dataset.dsell,0);renderInv();return}
 const c=t.closest('[data-dsall]');if(c){e.stopPropagation();stSell(c.dataset.dsall,1);renderInv();return}
 if(t.id==='idsell'){e.stopPropagation();if(ui.inv&&ui.inv.sellAsk){ui.inv.sellAsk=0;stSellAll()}else{ui.inv.sellAsk=1;t.textContent='Bấm lần nữa để bán hết';return}renderInv()}},true);
{const st=document.createElement('style');st.textContent=`
.cell .stb{position:absolute;left:0;right:0;bottom:calc(.15*var(--u));text-align:center;font:800 max(9px,calc(.8*var(--u)))/1 'Baloo 2';font-style:normal;color:#ffe27a;text-shadow:0 1px 0 #000,0 0 4px #000;letter-spacing:-1px;pointer-events:none}
.cell .dpc{position:absolute;right:calc(.25*var(--u));top:calc(.2*var(--u));font:800 max(10px,calc(.85*var(--u)))/1 'Baloo 2';font-style:normal;color:#fff;background:#3b4766;border-radius:calc(.4*var(--u));padding:1px 4px;pointer-events:none}
.cell .dpc.up2{background:#ffb13d;color:#2a1600;animation:dpcb 1.2s ease-in-out infinite}@keyframes dpcb{50%{transform:scale(1.15)}}
.stbox{margin-top:calc(.8*var(--u));padding-top:calc(.7*var(--u));border-top:1px solid #ffffff1a}
.strow{display:flex;justify-content:space-between;align-items:center;gap:8px}.sts{font-size:calc(1.6*var(--u));color:#ffe27a;letter-spacing:2px;text-shadow:0 0 8px #ffb13d88}.std{color:#aab4d8;font-size:calc(1.05*var(--u))}.std b{color:#fff}`;document.head.appendChild(st)}
