'use strict';
// ================= TRANG SỨC & BÁN NGAY =================
// Vàng, kim cương giờ hiếm hơn: dùng để làm trang sức ở Lò rèn Chú Ba. Trang sức bán giá cao, tặng ai người đó cũng thích.
// Tạp hóa Bà Tư có tab Bán: chạm món trong túi để bán ngay cả chồng.
const TS=[{id:'nhanvang',n:'Nhẫn vàng',need:{thoivang:2},gold:200,price:1100},
 {id:'bongtai',n:'Bông tai ngọc lam',need:{thoivang:1,ngoclam:2},gold:200,price:1000},
 {id:'vonghong',n:'Vòng tay hồng ngọc',need:{thoivang:2,hongngoc:1},gold:300,price:1700},
 {id:'daychuyen',n:'Dây chuyền vàng',need:{thoivang:4},gold:400,price:2200},
 {id:'nhankc',n:'Nhẫn kim cương',need:{thoivang:2,kimcuong:1},gold:500,price:3600}];
for(const T of TS)ITEMS[T.id]={n:T.n,t:'trangsuc',price:T.price,d:'Trang sức. Bán được giá cao, tặng ai người đó cũng thích.'};
for(const k in NPCS){const N=NPCS[k];if(N&&Array.isArray(N.love))for(const T of TS)if(!N.love.includes(T.id))N.love.push(T.id)}
GOALS.push({k:'trangsuc',n:'Làm một món trang sức ở lò rèn',t:s=>s.st&&s.st.ts>=1});
// ---- tab Trang sức ở lò rèn
{const f=PANELS.smith;PANELS.smith=()=>{if(PNtab!==3){const r=f();r[1]=r[1].replace('</div>','<button data-tab="3">Trang sức</button></div>');return r}
 const sv=PNtab;PNtab=0;const r=f();PNtab=sv;const bar=r[1].slice(0,r[1].indexOf('</div>')).replace(' class="on"',' class=""')+'<button class="on" data-tab="3">Trang sức</button></div>';
 const rows=TS.map(T=>{const can=S.gold>=T.gold&&Object.entries(T.need).every(([id,n])=>countItem(id)>=n);
  return`<div class="sr">${img(T.id)}<div><b>${esc(T.n)}</b><div>${needHTML(T.need)}</div></div><span>${img('coin','sm')}${fmt(T.gold)}</span><button class="sb" data-tsr="${T.id}" ${can?'':'disabled'}>Làm</button></div>`}).join('');
 return[r[0],bar+`<div class="cols smt">${rows}</div>`,1]}}
$('#pn').addEventListener('click',e=>{if(PN!=='smith')return;const t=e.target.closest('[data-tsr]');if(!t)return;const T=TS.find(q=>q.id===t.dataset.tsr);if(!T)return;
 if(S.gold<T.gold||!Object.entries(T.need).every(([id,n])=>countItem(id)>=n))return;if(!addItem(T.id,1)){toast('Túi đầy rồi.');return}
 S.gold-=T.gold;for(const[id,n]of Object.entries(T.need))takeItem(id,n);S.st.ts=(S.st.ts||0)+1;sfx('lv');toast('Chú Ba làm xong '+T.n.toLowerCase()+'!','lv');ui.draw()});
// ---- hình
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const D={
 nhanvang:p=>{p(4,7,8,2,'#c89a20');p(3,9,2,4,'#c89a20');p(11,9,2,4,'#c89a20');p(4,13,8,2,'#c89a20');p(5,7,6,1,'#ffe07a');p(6,3,4,4,'#ffcc33');p(7,4,2,2,'#fff4b0')},
 bongtai:p=>{for(const a of[3,10]){p(a+1,2,2,3,'#ffcc33');p(a,5,4,4,'#3ab8c8');p(a+1,6,1,1,'#c8f4ff');p(a+1,9,2,3,'#ffcc33');p(a+1,12,2,2,'#3ab8c8')}},
 vonghong:p=>{p(3,5,10,2,'#c89a20');p(2,7,2,4,'#c89a20');p(12,7,2,4,'#c89a20');p(3,11,10,2,'#c89a20');p(3,5,10,1,'#ffe07a');p(6,9,4,4,'#d82838');p(7,10,1,1,'#ffb0b8')},
 daychuyen:p=>{for(let i=0;i<7;i++){p(2+i,2+i,1,1,'#ffcc33');p(13-i,2+i,1,1,'#ffcc33')}p(6,9,4,5,'#e8a820');p(7,10,2,3,'#ffe07a')},
 nhankc:p=>{p(4,8,8,2,'#c8c8d4');p(3,10,2,3,'#c8c8d4');p(11,10,2,3,'#c8c8d4');p(4,13,8,2,'#c8c8d4');p(5,2,6,2,'#c8f4ff');p(4,4,8,2,'#9ad8f0');p(6,6,4,2,'#6ab8e0');p(6,2,2,1,'#ffffff')}};
 if(D[k]){x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);D[k]((a,b,w,h,c)=>P(x,a,b,w,h,c));x.restore();return}return f(x,k,X,Y,Sz)}}
// ---- tab Bán ở tạp hóa
const sellOk=s=>s&&ITEMS[s.id]&&ITEMS[s.id].price>0&&!['tool','weapon','special'].includes(ITEMS[s.id].t);
{const f=PANELS.shop;PANELS.shop=()=>{const r=f();r[1]=r[1].replace(/(<div class="tabs">[\s\S]*?)(<\/div>)/,(m,a,b)=>a+`<button class="${PNtab===4?'on':''}" data-tab="4">Bán</button>`+b);
 if(PNtab!==4)return r;const g=S.inv.map((s,i)=>`<div class="sl ${sellOk(s)?'':'off'}" data-sv="${i}">${s?img(s.id)+(s.n>1?`<b>${s.n}</b>`:''):''}</div>`).join('');
 r[1]=r[1].replace(/(<\/div>)[\s\S]*(<p class="dim">Muốn bán)[\s\S]*$/,`$1<p class="dim">Chạm món để bán ngay cả chồng.</p><div class="grid g10 svg">${g}</div>`);return r}}
$('#pn').addEventListener('click',e=>{if(PN!=='shop'||PNtab!==4)return;const c=e.target.closest('[data-sv]');if(!c)return;const i=+c.dataset.sv,s=S.inv[i];if(!sellOk(s))return;
 const v=ITEMS[s.id].price*s.n,id=s.id,n=s.n;ui.confirm(`Bán ${n>1?n+' ':''}${ITEMS[id].n} được ${fmt(v)}đ?`,()=>{const q=S.inv[i];if(!q||q.id!==id||q.n!==n)return;S.inv[i]=null;S.gold+=v;S.st.shipped=(S.st.shipped||0)+1;sfx('coin');toast('+'+fmt(v)+'đ');save();ui.open('shop',4)})});
{const st=document.createElement('style');st.textContent=`.smt .sr>div{min-width:0}.smt .sr small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.smt .sr .sb.alt{padding-left:6px;padding-right:6px}
#pn .grid.svg{grid-template-columns:repeat(15,minmax(0,1fr))}`;document.head.appendChild(st)}
