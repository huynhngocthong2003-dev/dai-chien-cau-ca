'use strict';
// ================= ĐỘ BỀN VŨ KHÍ =================
// Mỗi nhát chém, mỗi phát tên, mỗi lần dùng phép trừ 1 độ bền. Hỏng: kiếm/cung chỉ gây 1 sát thương, đũa không dùng phép được.
// Sửa ở Lò rèn Chú Ba (thẻ Sửa vũ khí). Mỗi cấp nâng cấp +20% độ bền tối đa.
const DU_BASE={rua:120,kiemdong:220,kiemsat:350,kiemngoc:520,kiembk:750,cung_go:150,cung_sung:260,cung_thep:420,cung_trang:650,dua_phep:300};
const DU_RATE={rua:.4,kiemdong:.8,kiemsat:1.3,kiemngoc:2.2,kiembk:3.5,cung_go:.5,cung_sung:1,cung_thep:1.8,cung_trang:3,dua_phep:2};
const duMax=id=>DU_BASE[id]?Math.round(DU_BASE[id]*(1+.2*(typeof wLv==='function'?wLv(id):0))):0;
const duGet=id=>{const M=duMax(id);if(!M)return 0;S.du=S.du||{};return S.du[id]==null?M:Math.min(M,S.du[id])};
const duBroken=id=>DU_BASE[id]&&duGet(id)<=0;
function duWear(id,n){if(!DU_BASE[id])return;const M=duMax(id),v=duGet(id),nv=Math.max(0,v-(n||1));S.du[id]=nv;
 if(v>0&&nv<=0){toast(ITEMS[id].n+' đã hỏng! Mang tới Lò rèn Chú Ba để sửa.','lv');sfx('no')}
 else if(v>M*.2&&nv<=M*.2)toast(ITEMS[id].n+' sắp hỏng, nhớ đi sửa.')}
// hỏng thì sát thương còn 1
for(const T of[WEAP,typeof BOWS!=='undefined'?BOWS:{}])for(const k in T){const d=Object.getOwnPropertyDescriptor(T[k],'dmg');if(!d)continue;const base=d.get?d.get:()=>d.value;
 Object.defineProperty(T[k],'dmg',{get(){return duBroken(k)?1:base.call(this)},configurable:true,enumerable:true})}
// mòn khi chém (mọi đường đánh cận chiến đều phát tiếng 'cut' khi vung vũ khí)
{const f=sfx;sfx=function(n,...a){try{if(n==='cut'&&S&&mode==='play'){const it=selItem();if(it&&WEAP[it.id]){if(duBroken(it.id)&&!(G.duTip>G.t)){G.duTip=G.t+3;toast(ITEMS[it.id].n+' đã hỏng, đánh không đau.')}duWear(it.id,1)}}}catch(e){}return f.call(this,n,...a)}}
if(typeof ngShoot==='function'){const f=ngShoot;ngShoot=function(id,...a){const t0=G.atk;const r=f.call(this,id,...a);if(G.atk>0&&t0<=0){if(duBroken(id)&&!(G.duTip>G.t)){G.duTip=G.t+3;toast(ITEMS[id].n+' đã hỏng, bắn không đau.')}duWear(id,1)}return r}}
if(typeof ngCast==='function'){const f=ngCast;ngCast=function(...a){if(G.atk<=0&&countItem('dua_phep')&&duBroken('dua_phep')){toast('Đũa phép đã hỏng. Mang tới Lò rèn sửa.');sfx('no');return}const t0=G.atk,r=f.apply(this,a);if(G.atk>0&&t0<=0)duWear('dua_phep',1);return r}}
// ---- thẻ Sửa ở lò rèn
const duCost=id=>Math.max(0,Math.ceil((duMax(id)-duGet(id))*(DU_RATE[id]||1)));
const duOwn=()=>Object.keys(DU_BASE).filter(k=>countItem(k)>0);
{const f=PANELS.smith;PANELS.smith=()=>{const tb=t=>`<div class="tabs">${['Công cụ','Vũ khí','Sửa đồ','Nâng cấp','Sửa vũ khí'].map((x,i)=>`<button class="${i===t?'on':''}" data-tab="${i}">${x}</button>`).join('')}</div>`;
 if(PNtab!==4){const r=f();r[1]=r[1].replace(/<div class="tabs">[\s\S]*?<\/div>/,tb(PNtab));return r}
 const L=duOwn(),all=L.reduce((s,k)=>s+duCost(k),0);
 const rows=L.map(k=>{const M=duMax(k),v=duGet(k),c=duCost(k),p=v/M;return`<div class="sr">${img(k)}<div><b>${esc(ITEMS[k].n)}</b><small><span class="dub"><i style="width:${Math.round(p*100)}%;background:${p>.5?'#5aa83c':p>.2?'#e8a030':'#d8302a'}"></i></span> ${v}/${M}${v<=0?' · hỏng':''}</small></div><button class="sb" data-dufix="${k}" ${c&&S.gold>=c?'':'disabled'}>${c?'Sửa '+fmt(c)+'đ':'Còn tốt'}</button></div>`}).join('')||'<p class="dim">Mang kiếm, cung hoặc đũa phép trong túi tới đây để sửa.</p>';
 return['Lò rèn Chú Ba',tb(4)+rows+(L.length>1&&all?`<div class="row c"><button class="sb alt" data-dufix="*" ${S.gold>=all?'':'disabled'}>Sửa hết ${fmt(all)}đ</button></div>`:''),1]}}
$('#pn').addEventListener('click',e=>{if(PN!=='smith')return;const t=e.target.closest('[data-dufix]');if(!t||t.disabled)return;const L=t.dataset.dufix==='*'?duOwn():[t.dataset.dufix];
 const c=L.reduce((s,k)=>s+duCost(k),0);if(!c||S.gold<c)return;S.gold-=c;for(const k of L)S.du[k]=duMax(k);sfx('coin');toast('Chú Ba sửa xong, bền như mới.');save();ui.draw()});
// ---- thanh độ bền trên ô công cụ và trong tên vật phẩm
let duSig='';{const f=hudU;hudU=function(){f();try{if(mode!=='play'||!S)return;const sig=S.inv.slice(0,10).map(s=>s&&DU_BASE[s.id]?s.id+duGet(s.id):'').join('|');if(sig===duSig)return;duSig=sig;
 document.querySelectorAll('#hot .hs').forEach((el,i)=>{const s=S.inv[i];let b=el.querySelector('.dut');if(!s||!DU_BASE[s.id]){if(b)b.remove();return}
  if(!b){b=document.createElement('span');b.className='dut';b.innerHTML='<i></i>';el.appendChild(b)}const p=duGet(s.id)/duMax(s.id);const x=b.firstChild;x.style.width=Math.round(p*100)+'%';x.style.background=p>.5?'#5aa83c':p>.2?'#e8a030':'#d8302a';b.classList.toggle('hong',p<=0)})}catch(e){}}}
if(typeof HNM!=='undefined'){const f=hudU;hudU=function(){const k0=HNM.k;f();try{if(HNM.k!==k0&&HNM.el&&HNM.el.classList.contains('on')){const s=S.inv[S.sel];if(s&&DU_BASE[s.id])HNM.el.textContent+=' · bền '+duGet(s.id)+'/'+duMax(s.id)}}catch(e){}}}
document.head.insertAdjacentHTML('beforeend',`<style>
.hs .dut{position:absolute;left:4px;right:4px;bottom:3px;height:4px;background:#2a1a10;border:1px solid #1a0c04;pointer-events:none}
.hs .dut i{display:block;height:100%}
.hs .dut.hong{background:#d8302a;animation:dub 1s infinite}
@keyframes dub{50%{opacity:.4}}
#pn .dub{display:inline-block;width:60px;height:6px;background:#2a1a10;vertical-align:0;border:1px solid #1a0c04}
#pn .dub i{display:block;height:100%}
</style>`);
// túi: ghi độ bền khi chọn vũ khí
{const f=PANELS.bag;PANELS.bag=()=>{const r=f();const it=PNsel>=0&&S.inv[PNsel];if(!it||!DU_BASE[it.id])return r;
 const t=' · Độ bền '+duGet(it.id)+'/'+duMax(it.id);r[1]=r[1].replace(/(<div class="inf">(?:(?!<\/small>).)*)<\/small>/,(a,b)=>b+esc(t)+'</small>');return r}}
