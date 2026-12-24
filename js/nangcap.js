'use strict';
// ================= NÂNG CẤP VŨ KHÍ: ĐÁ QUÝ + KHOÁNG SẢN + GỖ LIM =================
// Kiếm, cung nâng ở Lò rèn Chú Ba (thẻ Nâng cấp); đũa phép nâng ở Bà Lam. Mỗi cấp +15% sát thương, tối đa +5.
// Gỗ lim: chặt cây lớn có lúc rơi ra (trong Miền Hoang dễ hơn).
ITEMS.golim={n:'Gỗ lim',t:'res',price:90,d:'Gỗ quý, cứng như sắt. Chặt cây lớn thỉnh thoảng có. Dùng nâng cấp vũ khí.'};
const WUPC=[{need:{thachanh:2,thoidong:3,golim:1},gold:300},{need:{ngoclam:2,thoisat:3,golim:2},gold:800},{need:{hongngoc:2,thoivang:3,golim:3},gold:1800},
 {need:{hongngoc:2,kimcuong:1,thoibac:3,golim:4},gold:4000},{need:{kimcuong:2,thoibk:3,golim:5},gold:8000}].map(u=>({...u,need:Object.fromEntries(Object.entries(u.need).filter(([i])=>ITEMS[i]))}));
const wupNeed=l=>{const U=WUPC[l];return Object.entries(U.need).map(([i,n])=>`<span class="wn ${countItem(i)>=n?'g':'r'}">${img(i,'xs')}${Math.min(n,countItem(i))}/${n} ${esc(ITEMS[i].n)}</span>`).join(' · ')+` · ${fmt(U.gold)}đ`};
const wupCan=l=>{const U=WUPC[l];return U&&S.gold>=U.gold&&Object.entries(U.need).every(([i,n])=>countItem(i)>=n)};
function wupDo(id){S.wup=S.wup||{};const l=wLv(id);if(!wupCan(l))return;const U=WUPC[l];S.gold-=U.gold;for(const[i,n]of Object.entries(U.need))takeItem(i,n);S.wup[id]=l+1;sfx('lv');toast(ITEMS[id].n+' (sát thương +'+(15*(l+1))+'%)','lv');save();ui.draw()}
// sát thương và tên đổi theo cấp
for(const T of[WEAP,BOWS])for(const k in T){const b=T[k].dmg;Object.defineProperty(T[k],'dmg',{get(){return Math.round(b*wMul(k))},configurable:true})}
for(const k of[...Object.keys(WEAP),...Object.keys(BOWS),'dua_phep']){const I=ITEMS[k];if(!I)continue;const n=I.n;Object.defineProperty(I,'n',{get(){const l=S&&S.wup&&S.wup[k];return l?n+' +'+l:n},configurable:true})}
// gỗ lim khi chặt cây lớn
{const f=ccWood;ccWood=function(tx,ty,n){f(tx,ty,n);const m=curMap(),p=m&&m.wild?.14:.05;if(Math.random()<p&&addItem('golim',1)){G.fx.push({k:'item',id:'golim',x:tx+.5,y:ty-.4,t:0,d:1.2});toast('Được 1 Gỗ lim!','lv')}}}
// thẻ Nâng cấp ở lò rèn
{const f=PANELS.smith;PANELS.smith=()=>{const tb=t=>`<div class="tabs">${['Công cụ','Vũ khí','Sửa đồ','Nâng cấp'].map((x,i)=>`<button class="${i===t?'on':''}" data-tab="${i}">${x}</button>`).join('')}</div>`;
 if(PNtab!==3){const r=f();r[1]=r[1].replace(/<div class="tabs">[\s\S]*?<\/div>/,tb(PNtab));return r}
 const own=[...Object.keys(WEAP),...Object.keys(BOWS)].filter(k=>countItem(k)>0);
 const rows=own.map(k=>{const l=wLv(k),U=WUPC[l];return`<div class="sr">${img(k)}<div><b>${esc(ITEMS[k].n)}</b><small>Sát thương ${(WEAP[k]||BOWS[k]).dmg}${U?' · lên +'+(l+1)+': '+wupNeed(l):' · tối đa'}</small></div><button class="sb" data-wup="${k}" ${U&&wupCan(l)?'':'disabled'}>${U?'Nâng':'Tối đa'}</button></div>`}).join('')||'<p class="dim">Mang kiếm hoặc cung trong túi tới đây để nâng cấp.</p>';
 return['Lò rèn Chú Ba',tb(3)+rows,1]}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('[data-wup]');if(!t||t.disabled)return;wupDo(t.dataset.wup)});
{const st=document.createElement('style');st.textContent='#pn small .g{color:#2e8a2a;font-weight:700}#pn small .r{color:#b8301a}#pn .wn{white-space:nowrap}#pn .wn img,#pn .wn canvas{vertical-align:-3px;margin-right:2px}';document.head.appendChild(st)}
// biểu tượng: gỗ lim, đũa phép
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(k!=='golim'&&k!=='dua_phep')return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);
 if(k==='golim'){P(x,2,5,12,7,'#5a2a14');P(x,2,5,12,1,'#7a3a1c');P(x,12,5,2,7,'#a8643a');P(x,13,7,1,3,'#6a341a');P(x,4,8,6,1,'#3a1a0a')}
 else{x.strokeStyle='#5a3a1c';x.lineWidth=2;x.beginPath();x.moveTo(3,14);x.lineTo(12,4);x.stroke();x.strokeStyle='#8a5a2c';x.lineWidth=.8;x.beginPath();x.moveTo(3,13);x.lineTo(11,4);x.stroke();
  const E=S&&S.ng&&S.ng.el&&ELS[S.ng.el]||{c:'#b48aff',c2:'#fff'};x.fillStyle=E.c;x.beginPath();x.arc(12.5,3.5,2.4,0,7);x.fill();x.fillStyle=E.c2;x.fillRect(12,3,1,1)}
 x.restore()}}
// trang sức có đá quý: giá theo giá đá mới
{const D={thachanh:250,ngoclam:670,hongngoc:1340,kimcuong:3750};if(typeof TS!=='undefined')for(const t of TS){const add=Object.entries(t.need).reduce((a,[i,n])=>a+(D[i]||0)*n,0);if(add){t.price+=Math.round(add*1.2);if(ITEMS[t.id])ITEMS[t.id].price=t.price}}}
