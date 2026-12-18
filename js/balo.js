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
// ---- bán thẳng từ balo: Thùng gỗ + Gánh hàng Cô Bảy (thẻ Bán)
let BV=0,BSEL=-1;
{const f=ui.open;ui.open=function(k,t){BV=0;BSEL=-1;return f.call(this,k,t)}}
const baloSellOk=s=>s&&ITEMS[s.id]&&ITEMS[s.id].price>0&&ITEMS[s.id].t!=='tool';
const bvTabs=()=>`<div class="tabs"><button class="${BV?'':'on'}" data-bv="0">Túi</button><button class="${BV?'on':''}" data-bv="1">Balo ${baloUsed()}/${baloCap()}</button></div>`;
const bvGrid=(attr,sel)=>`<div class="grid g10">${S.balo.map((s,i)=>`<div class="sl${baloSellOk(s)?'':' off'}${i===sel?' pick':''}" data-${attr}="${i}">${s?img(s.id)+(s.n>1?`<b>${s.n}</b>`:''):''}</div>`).join('')}</div>`;
const SHIP_T=['crop','fish','forage','animal','junk','artisan'];
{const f=PANELS.crate;PANELS.crate=()=>{const r=f();r[1]=r[1].replace('<span class="dim">Chưa có gì.</span>','<span class="dim" style="grid-column:1/-1">Chưa có gì.</span>');if(!baloCap())return r;baloFix();const h=r[1],a='<div class="two"><div>',s0=h.indexOf(a)+a.length,s1=h.indexOf('</div><div><h4>Trong thùng');if(s0<a.length||s1<0)return r;
 const left=BV?bvGrid('bs',-1):h.slice(s0,s1).replace(/<p class="dim">[^<]*<\/p>/,'');
 r[1]=h.slice(0,s0)+bvTabs()+left+h.slice(s1);r[1]=r[1].replace('Bỏ hết nông sản, cá, trứng, đồ hái','Bỏ hết nông sản, cá, trứng (cả balo)');return r}}
{const f=PANELS.laibuon;PANELS.laibuon=()=>{const r=f();if(PNtab!==1||!baloCap())return r;baloFix();const h=r[1],a='<div class="two"><div>',s0=h.indexOf(a)+a.length,s1=h.indexOf('</div></div><div>',s0);if(s0<a.length||s1<0)return r;
 if(!BV){r[1]=h.slice(0,s0)+bvTabs()+h.slice(s0);return r}
 const s=S.balo[BSEL],ok=baloSellOk(s),p=ok?lbSellP(s.id):0;
 const info=ok?`<h4>${esc(ITEMS[s.id].n)}</h4><p>Giá ${fmt(p)}đ một món</p><div class="row"><button class="sb" data-lbsb="1">Bán 1</button>${s.n>1?`<button class="sb" data-lbsb="${s.n}">Bán hết · ${fmt(p*s.n)}đ</button>`:''}</div>`:`<p class="dim">Chạm món trong balo muốn bán.</p>`;
 r[1]=h.slice(0,s0)+bvTabs()+bvGrid('lbbi',BSEL)+`</div><div>${info}</div></div>`;return r}}
$('#pn').addEventListener('click',e=>{if(!baloCap())return;
 const v=e.target.closest('[data-bv]');if(v){BV=+v.dataset.bv;BSEL=-1;PNsel=-1;ui.draw();return}
 const c=e.target.closest('[data-bs]');if(c&&PN==='crate'){const i=+c.dataset.bs,s=S.balo[i];if(!baloSellOk(s))return;const q=S.crate.find(q=>q.id===s.id);if(q)q.n+=s.n;else S.crate.push({id:s.id,n:s.n});S.balo[i]=null;sfx('coin');ui.draw();return}
 const l=e.target.closest('[data-lbbi]');if(l&&PN==='laibuon'){const i=+l.dataset.lbbi;BSEL=BSEL===i?-1:i;ui.draw();return}
 const sb=e.target.closest('[data-lbsb]');if(sb&&PN==='laibuon'){const s=S.balo[BSEL];if(!baloSellOk(s))return;const n=Math.min(+sb.dataset.lbsb||1,s.n),g=lbSellP(s.id)*n;
  s.n-=n;if(!s.n){S.balo[BSEL]=null;BSEL=-1}S.gold+=g;S.earn=(S.earn||0)+g;S.st.lbban=(S.st.lbban||0)+n;sfx('coin');toast('Bán '+n+' '+ITEMS[s.id].n.toLowerCase()+', được '+fmt(g)+'đ.');save();ui.draw();return}
 const t=e.target.closest('button');if(t&&'shipall' in t.dataset&&PN==='crate'){for(let i=0;i<S.balo.length;i++){const s=S.balo[i];if(s&&ITEMS[s.id]&&SHIP_T.includes(ITEMS[s.id].t)){const q=S.crate.find(q=>q.id===s.id);if(q)q.n+=s.n;else S.crate.push({id:s.id,n:s.n});S.balo[i]=null}}ui.draw()}});
// ---- chợ người chơi: thẻ Bán có Túi/Balo
{const f=PANELS.cho;PANELS.cho=()=>{const r=f();if(PNtab!==1||!baloCap()||typeof r[1]!=='string')return r;baloFix();const h=r[1],k=h.indexOf('<div class="rgb">');if(k<0)return r;
 if(!BV){r[1]=h.slice(0,k)+bvTabs()+h.slice(k);return r}
 const s=S.balo[BSEL],I=s&&ITEMS[s.id],ok=I&&!['tool','weapon'].includes(I.t);
 const g=`<div class="rgb">${S.balo.map((q,i)=>`<div class="sl${i===BSEL?' pick':''}${q&&['tool','weapon'].includes(ITEMS[q.id].t)?' off':''}" data-cbs="${i}">${q?img(q.id)+(q.n>1?`<b>${q.n}</b>`:''):''}</div>`).join('')}</div>`;
 const row=ok?`<div class="row c">${img(s.id)}<b>${esc(I.n)}</b><input id="cqn" type="number" min="1" max="${s.n}" value="${s.n}" style="width:56px"><span class="dim">giá cả lô</span><input id="cpr" type="number" min="1" max="1000000" value="${Math.max(1,Math.round((I.price||1)*s.n*1.1))}" style="width:84px"><button class="sb" data-cbsell>Bày bán</button></div>`:'<p class="dim">Chọn món trong balo để bày bán (tối đa 8 món).</p>';
 r[1]=h.slice(0,k)+bvTabs()+g+row;return r}}
$('#pn').addEventListener('click',async e=>{if(PN!=='cho'||PNtab!==1||!baloCap())return;
 const c=e.target.closest('[data-cbs]');if(c){const i=+c.dataset.cbs;BSEL=BSEL===i?-1:i;ui.draw();return}
 const t=e.target.closest('[data-cbsell]');if(!t||CHO.busy||!choOK())return;const s=S.balo[BSEL],I=s&&ITEMS[s.id];if(!I||['tool','weapon'].includes(I.t))return;
 const n=Math.max(1,Math.min(s.n,parseInt($('#cqn').value)||1)),price=Math.max(1,Math.min(1000000,parseInt($('#cpr').value)||1)),id=s.id,at=BSEL;
 if(CHO.mine.filter(q=>!q.buyer).length>=8){toast('Đang bày đủ 8 món rồi.');return}
 CHO.busy=1;t.disabled=true;s.n-=n;if(!s.n)S.balo[at]=null;
 try{const{error}=await NET.sb.from('vq_market').insert([{seller:NET.user.id,seller_name:(NET.name||'').slice(0,24),item:id,n,price}]);
  if(error){const q=S.balo[at];if(q&&q.id===id)q.n+=n;else if(!q)S.balo[at]={id,n};else addItem(id,n);toast(choMissing(error)?'Chợ chưa mở.':'Không bày được (tối đa 8 món).');if(choMissing(error))choErr(error);return}
  toast('Đã bày '+I.n+' ×'+n+' giá '+fmt(price)+'đ');sfx('coin');BSEL=-1;CHO.t=0;save()}finally{CHO.busy=0;ui.draw()}});
