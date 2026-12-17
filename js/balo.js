// ---------- balo: mua ở Tạp hóa Bà Tư, thêm ô chứa đồ ----------
const BALO=[{n:'Balo vải',o:10,p:1500},{n:'Balo da',o:20,p:6000},{n:'Balo mây lớn',o:30,p:18000}];
const baloCap=()=>S&&S.baloLv?BALO[S.baloLv-1].o:0;
function baloFix(){if(!S)return;const c=baloCap();if(!c){if(S.balo&&!S.balo.some(Boolean))delete S.balo;return}if(!Array.isArray(S.balo))S.balo=[];while(S.balo.length<c)S.balo.push(null)}
const baloUsed=()=>(S.balo||[]).filter(Boolean).length;
UIICON.balo=x=>{const P=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};P(9,4,14,4,'#4a2e14');P(11,6,10,2,'#2a1a0a');P(7,8,18,20,'#4a2e14');P(8,9,16,18,'#3f7a4a');P(8,9,16,3,'#5c9c62');P(11,16,10,8,'#2f5e38');P(11,16,10,2,'#4a8452');P(15,18,2,2,'#ffcc33');P(6,12,2,12,'#2a1a0a');P(24,12,2,12,'#2a1a0a')};
// chuyển cả chồng giữa túi và balo (gộp chồng cùng loại trước)
function baloMove(from,to,i){const s=from[i];if(!s)return false;if(to===S.balo&&ITEMS[s.id]&&ITEMS[s.id].t==='tool'){toast('Dụng cụ để trong túi.');sfx('no');return false}
 if(!(ITEMS[s.id]&&ITEMS[s.id].t==='tool'))for(const q of to)if(q&&q.id===s.id&&q.n<99){const a=Math.min(s.n,99-q.n);q.n+=a;s.n-=a;if(!s.n)break}
 if(s.n){const j=to.indexOf(null);if(j<0){toast(to===S.balo?'Balo đầy!':'Túi đầy!');sfx('no');from[i]=s.n?s:null;return false}to[j]=s}from[i]=null;sfx('ui');return true}
PANELS.balo=()=>{baloFix();const sl=(L,i,a)=>{const s=L[i];return`<div class="sl" data-${a}="${i}">${s?img(s.id)+(s.n>1?`<b>${s.n}</b>`:''):''}</div>`};
 const T=S.inv.map((s,i)=>sl(S.inv,i,'bti')).join(''),B=(S.balo||[]).map((s,i)=>sl(S.balo,i,'bli')).join('');
 return['Balo '+baloUsed()+'/'+baloCap(),`<div class="two"><div><h4>Túi</h4><div class="grid g10">${T}</div></div><div><h4>${esc(BALO[S.baloLv-1].n)}</h4><div class="grid g10">${B}</div></div></div><p class="dim">Chạm ô để chuyển sang bên kia. Túi đầy thì đồ nhặt được tự vào balo.</p>`,1]};
$('#pn').addEventListener('click',e=>{if(PN==='balo'){const a=e.target.closest('[data-bti],[data-bli]');if(a){const d=a.dataset;if(d.bti!=null)baloMove(S.inv,S.balo,+d.bti);else baloMove(S.balo,S.inv,+d.bli);ui.draw();return}}
 const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if('baloopen' in d){ui.open('balo');return}
 if('tobl' in d&&PN==='bag'){baloFix();if(PNsel>=0&&baloMove(S.inv,S.balo,PNsel)){PNsel=-1;toast('Đã cất vào balo.')}ui.draw();return}
 if(d.balobuy&&PN==='shop'){const k=+d.balobuy,B=BALO[k];if(k!==(S.baloLv||0))return;if(S.gold<B.p){toast('Không đủ tiền.');sfx('no');return}
  S.gold-=B.p;S.baloLv=k+1;baloFix();sfx('coin');toast((k?'Đã đổi sang ':'Đã mua ')+B.n+': '+B.o+' ô. Mở Túi đồ để dùng.','lv');save();ui.draw()}});
// Tạp hóa: thêm thẻ Balo
{const f=PANELS.shop;PANELS.shop=()=>{const r=f();r[1]=r[1].replace(/(<div class="tabs">[\s\S]*?)(<\/div>)/,(m,a,b)=>a+`<button class="${PNtab===3?'on':''}" data-tab="3">Balo</button>`+b);
 if(PNtab!==3)return r;const lv=S.baloLv||0;
 const rows=BALO.map((B,i)=>`<div class="sr"><img src="${iconURL('balo')}" class="pi" alt=""><div><b>${esc(B.n)}</b><small>${B.o} ô chứa thêm${i?' · thay '+esc(BALO[i-1].n):''}</small></div>${i<lv?'<span class="dim">Đã có</span>':`<span>${img('coin','sm')}${fmt(B.p)}</span><button class="sb" data-balobuy="${i}" ${i===lv?'':'disabled'}>Mua</button>`}</div>`).join('');
 r[1]=r[1].replace(/(<\/div>)[\s\S]*(<p class="dim">Muốn bán)/,`$1<div class="cols">${rows}</div>$2`);return r}}
// Túi đồ: nút mở balo / cất món đang chọn
{const f=PANELS.bag;PANELS.bag=()=>{const r=f();if(!baloCap())return r;baloFix();const it=PNsel>=0&&S.inv[PNsel];
 if(it&&!(ITEMS[it.id]&&ITEMS[it.id].t==='tool'))r[1]=r[1].replace('<button class="sb alt" data-trash>','<button class="sb" data-tobl>Cất balo</button><button class="sb alt" data-trash>');
 r[1]=r[1].replace(/<div class="inf dim">[^<]*<\/div>/,`<div class="inf dim"><button class="sb" data-baloopen>Balo ${baloUsed()}/${baloCap()}</button><span>Chạm ô để xem, chạm ô khác để đổi chỗ.</span></div>`);return r}}
