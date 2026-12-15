'use strict';
// ================= ĐỘ BỀN ĐỒ NGHỀ =================
// Mỗi lần dùng tốn sức là mòn 1. Hết độ bền thì hỏng, không dùng được.
// Sửa ở Lò rèn Chú Ba (tab Sửa đồ) bằng tiền, hoặc tự mài bằng Đá mài. Rèn lên đồng/bạc/thép: được cái mới, bền hơn nhiều.
const DUR_T=['cuoc','riu','binh','cau','liem','xeng'];
const DUR_N={cuoc:'Cuốc',riu:'Rìu',binh:'Bình tưới',cau:'Cần câu',liem:'Liềm',xeng:'Xẻng'};
const DUR_MAX=[160,340,700],DUR_GIA=[1,2,3];
const DUR_MAT={cuoc:['sắt','đồng','bạc'],riu:['sắt','đồng','bạc'],binh:['thiếc','đồng','bạc'],cau:['tre','tre già','sừng']};
ITEMS.damai={n:'Đá mài',t:'res',price:12,d:'Cầm rồi bấm hành động: mài công cụ mòn nhất, thêm 80 độ bền.'};
BP_ITEM.push({id:'damai',n:'Đá mài ×2',out:2,need:{da:8},gold:0});
const durLv=id=>['cuoc','riu','binh','cau'].includes(id)?(S.tools[id]||0):0;
const durMax=id=>id==='liem'||id==='xeng'?220:DUR_MAX[durLv(id)];
function durW(id){S.wear=S.wear||{};S.wearLv=S.wearLv||{};const lv=durLv(id);if(S.wearLv[id]!==lv){S.wearLv[id]=lv;S.wear[id]=0}return S.wear[id]||0}
const durLeft=id=>Math.max(0,durMax(id)-durW(id));
const durBroken=id=>DUR_T.includes(id)&&durLeft(id)<=0;
function durWorn(){let b=null,bw=0;for(const id of DUR_T){if(countItem(id)<1)continue;const w=durW(id)/durMax(id);if(w>bw){bw=w;b=id}}return b}
function durMai(id,auto){const w=durW(id);S.wear[id]=Math.max(0,w-80);takeItem('damai',1);sfx('hoe');toast((auto?DUR_N[id]+' vừa hỏng, đã dùng Đá mài. ':'Đã mài '+DUR_N[id]+'. ')+'Độ bền '+durLeft(id)+'/'+durMax(id)+'.')}
function durTick(id){const w=durW(id)+1,mx=durMax(id);S.wear[id]=w;
 if(w===Math.floor(mx*.85))toast(DUR_N[id]+' sắp hỏng ('+(mx-w)+'/'+mx+'). Ghé lò rèn sửa hoặc dùng Đá mài.');
 if(w>=mx){if(countItem('damai')>0)durMai(id,1);else{toast(DUR_N[id]+' hỏng rồi! Mang tới lò rèn Chú Ba sửa, hoặc làm Đá mài.','bad');sfx('no')}}}
{const f=act;act=function(){const it=selItem(),id=it&&it.id;
 if(id==='damai'&&!G.fish&&!G.pause){const t=durWorn();if(!t||durW(t)===0){toast('Đồ nghề còn tốt, chưa cần mài.');return}durMai(t,0);G.swing=.2;return}
 if(!id||!DUR_T.includes(id)||G.pause)return f();
 if(G.fish&&id==='cau')return f();
 if(durBroken(id)){toast(DUR_N[id]+' đã hỏng. Sửa ở lò rèn Chú Ba hoặc dùng Đá mài.');sfx('no');return}
 const e=S.energy;f();if(S.energy<e-.001)durTick(id)}}
// ---- lò rèn: tab Sửa đồ
const DUR_MOI={cuoc:300,riu:300,binh:300,cau:400,liem:200,xeng:250};
function durCost(id){return Math.ceil(durW(id)*DUR_GIA[durLv(id)])}
{const f=PANELS.smith;PANELS.smith=()=>{if(PNtab!==2){const r=f();r[1]=r[1].replace('</div>','<button data-tab="2">Sửa đồ</button></div>');return r}
 const sv=PNtab;PNtab=0;const r=f();PNtab=sv;const bar=r[1].slice(0,r[1].indexOf('</div>')).replace(' class="on"',' class=""')+'<button class="on" data-tab="2">Sửa đồ</button></div>';
 const rows=DUR_T.map(id=>{const has=countItem(id)>0,mx=durMax(id);
  if(!has){const g=DUR_MOI[id];return`<div class="sr">${img(id)}<div><b>${DUR_N[id]}</b><small>Mất rồi? Mua cái mới</small></div><span>${img('coin','sm')}${fmt(g)}</span><button class="sb" data-dmoi="${id}" ${S.gold>=g?'':'disabled'}>Mua</button></div>`}
  const L=durLeft(id),c=durCost(id),p=L/mx;
  return`<div class="sr">${img(id)}<div><b>${DUR_N[id]}${DUR_MAT[id]?' '+DUR_MAT[id][durLv(id)]:''}</b><small class="${p<.2?'bad':''}">Độ bền ${L}/${mx}${L<=0?' · hỏng':''}</small></div><span>${img('coin','sm')}${fmt(c)}</span><button class="sb" data-dsua="${id}" ${c>0&&S.gold>=c?'':'disabled'}>Sửa</button></div>`}).join('');
 return['Lò rèn Chú Ba',bar+`<div class="cols">${rows}</div><p class="dim">Rèn lên đồng, bạc, thép (tab Công cụ) là có cái mới, bền gấp đôi.</p>`,1]}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.dsua){const id=d.dsua,c=durCost(id);if(c<=0||S.gold<c)return;S.gold-=c;S.wear[id]=0;sfx('coin');toast('Chú Ba sửa xong '+DUR_N[id]+', bền như mới.','lv');ui.draw()}
 if(d.dmoi){const id=d.dmoi,g=DUR_MOI[id];if(S.gold<g||countItem(id)>0)return;if(!addItem(id,1))return;S.gold-=g;S.wear=S.wear||{};S.wear[id]=0;sfx('coin');toast('Đã mua '+DUR_N[id]+' mới.','lv');ui.draw()}});
// ---- thanh độ bền trên ô đồ
{const f=hudU;hudU=function(){f();if(!S||!S.inv)return;const els=document.querySelectorAll('.hs');els.forEach((el,i)=>{const s=S.inv[i],id=s&&s.id;let b=el.querySelector('.du');
 if(!id||!DUR_T.includes(id)||durW(id)===0){if(b)b.remove();el.classList.remove('hong');return}
 if(!b){b=document.createElement('i');b.className='du';b.innerHTML='<i></i>';el.appendChild(b)}const p=durLeft(id)/durMax(id),k=(p*100|0)+'';
 if(b.dataset.k!==k){b.dataset.k=k;const q=b.firstChild;q.style.width=Math.max(4,p*100)+'%';q.style.background=p>.5?'#5ad85a':p>.2?'#f0c030':'#e84a3a'}el.classList.toggle('hong',p<=0)})}}
document.head.insertAdjacentHTML('beforeend','<style>.hs .du{position:absolute;left:5px;right:5px;bottom:3px;height:4px;background:#2a1a10;border-radius:1px}.hs .du i{display:block;height:100%}.hs.hong .pi{opacity:.4;filter:grayscale(1)}.sr small.bad{color:#c0301a}</style>');
// ---- bản lưu cũ: đồ mới tinh
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S&&r!==false){S.wear=S.wear||{};S.wearLv=S.wearLv||{}}return r}});
// ---- túi: ghi độ bền khi chọn công cụ
{const f=PANELS.bag;PANELS.bag=()=>{const r=f();const it=PNsel>=0&&S.inv[PNsel];if(!it||!DUR_T.includes(it.id))return r;
 const t=' · Độ bền '+durLeft(it.id)+'/'+durMax(it.id);r[1]=r[1].replace(/(<div class="inf">(?:(?!<\/small>).)*)<\/small>/,(a,b)=>b+esc(t)+'</small>');return r}}
