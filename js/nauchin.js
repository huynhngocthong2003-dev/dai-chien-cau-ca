'use strict';
// ================= THỦY SẢN PHẢI NẤU CHÍN =================
// Cá, tôm, cua, ốc, lươn... không ăn sống được. Mang tới Bếp củi, mục "Nướng, luộc" để nấu chín.
// Món chín hồi sức gấp đôi đồ sống, bán giá cao hơn, và không gây đau bụng.
const NC_LUOC=['tomcang','tep','cuadong','ghe','tomhum','ocbuou','muc','baba'];
const ncRaw=id=>{const I=ITEMS[id];return !!I&&(I.t==='fish'||id==='ocbuou')&&(I.e||0)>0&&!id.startsWith('nc_')};
const NC_SRC=Object.keys(ITEMS).filter(ncRaw);
for(const k of NC_SRC){const I=ITEMS[k],lu=NC_LUOC.includes(k);
 ITEMS['nc_'+k]={n:I.n+(lu?' luộc':' nướng'),t:'food',price:Math.round(I.price*1.3)+5,e:Math.round(I.e*2)+10,src:k}}
// ăn sống: chặn lại
{const f=useItem;useItem=function(it,...a){if(it&&ncRaw(it.id)){G.swing=.2;toast(ITEMS[it.id].n+' còn sống, phải nấu chín. Ra Bếp củi, mục Nướng, luộc.');sfx('no');return}return f(it,...a)}}
if(typeof dauRisk==='function'){const f=dauRisk;dauRisk=function(id){if(id&&id.startsWith('nc_'))return .02;return f(id)}}
// biểu tượng: hình con gốc, phủ màu chín vàng nâu và vệt nướng
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(!k||!k.startsWith('nc_')||!ITEMS[k])return f(x,k,X,Y,Sz);const src=ITEMS[k].src;f(x,src,X,Y,Sz);
 x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);x.globalCompositeOperation='source-atop';x.fillStyle=NC_LUOC.includes(src)?'rgba(240,90,40,.55)':'rgba(170,90,20,.55)';x.fillRect(0,0,16,16);
 if(!NC_LUOC.includes(src)){x.fillStyle='rgba(50,20,5,.7)';for(let i=3;i<14;i+=3)x.fillRect(i,4,1,9)}x.restore()}}
// bếp củi: mục thứ ba
G.ncPg=0;
function ncTabs(){return`<div class="tabs"><button class="${PNtab===0||PNtab==null?'on':''}" data-tab="0">Rau cá</button><button class="${PNtab===1?'on':''}" data-tab="1">Món thịt</button><button class="${PNtab===2?'on':''}" data-tab="2">Nướng, luộc</button></div>`}
{const f=PANELS.bep;PANELS.bep=()=>{if(PNtab!==2){const r=f();r[1]=r[1].replace(/<div class="tabs">[\s\S]*?<\/div>/,ncTabs());return r}
 const have=NC_SRC.filter(k=>countItem(k)>0),L=have.length?have:NC_SRC.slice(0,0),per=innerHeight<420?6:9,np=Math.max(1,Math.ceil(L.length/per));G.ncPg=Math.min(G.ncPg,np-1);
 const rows=L.slice(G.ncPg*per,G.ncPg*per+per).map(k=>{const c='nc_'+k,n=countItem(k);return`<div class="rc">${img(c)}<div><b>${esc(ITEMS[c].n)}</b><small>+${ITEMS[c].e} sức · còn ${n} con sống</small></div><button class="sb" data-ncn="${k}">Nấu</button></div>`}).join('');
 const tot=have.reduce((a,k)=>a+countItem(k),0);
 const foot=`<div class="row c" style="margin-top:4px">${np>1?`<button class="sb alt" data-ncp="-1" ${G.ncPg?'':'disabled'}>&lt;</button><span class="dim">${G.ncPg+1}/${np}</span><button class="sb alt" data-ncp="1" ${G.ncPg<np-1?'':'disabled'}>&gt;</button>`:''}${tot?`<button class="sb" data-ncn="*">Nấu hết (${tot})</button>`:''}</div>`;
 return['Bếp củi',ncTabs()+(rows?`<div class="cols c3 ck">${rows}</div>`:`<p class="dim" style="text-align:center;margin:18px 0">Trong túi chưa có cá, tôm, cua, ốc sống.</p>`)+foot,1]}}
function ncCook(k){const n=countItem(k);if(!n)return 0;let done=0;for(let i=0;i<n;i++){if(!addItem('nc_'+k,1))break;takeItem(k,1);done++}if(done){S.cooked=S.cooked||{};S.cooked['nc_'+k]=(S.cooked['nc_'+k]||0)+done}return done}
$('#pn').addEventListener('click',e=>{if(PN!=='bep')return;const p=e.target.closest('[data-ncp]');if(p&&!p.disabled){G.ncPg+=+p.dataset.ncp;sfx('ui');ui.draw();return}
 const b=e.target.closest('[data-ncn]');if(!b)return;const k=b.dataset.ncn;let n=0;
 if(k==='*'){for(const s of NC_SRC)n+=ncCook(s)}else n=ncCook(k);
 if(n){toast(k==='*'?'Nấu chín '+n+' món.':'Nấu xong '+n+' '+ITEMS['nc_'+k].n.toLowerCase()+'.');sfx('coin');if(typeof gainXp==='function')gainXp('fish',Math.min(20,n*2))}else toast('Túi đầy, không còn chỗ.');ui.draw()});
