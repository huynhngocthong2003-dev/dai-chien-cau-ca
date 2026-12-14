'use strict';
// ================= CHỢ NGƯỜI CHƠI + BẢNG XẾP HẠNG (cần chạy sql/vuonque_cho.sql) =================
const CHO={list:[],mine:[],top:{},pg:0,sel:-1,busy:0,err:'',t:0,off:0};
const choMissing=e=>e&&/does not exist|PGRST20|42P01|42883|schema cache/i.test((e.message||'')+(e.code||''));
const choOK=()=>NET.sb&&NET.user;
function choErr(e){if(choMissing(e)){CHO.off=1;CHO.err='Chợ chưa mở: chủ game cần chạy file sql/vuonque_cho.sql trong Supabase.'}else CHO.err=e?'Lỗi mạng, thử lại sau.':'';if(PN==='cho'||PN==='xh')ui.draw()}
async function choLoad(){if(!choOK())return;CHO.busy=1;try{
  const a=await NET.sb.from('vq_market').select('*').is('buyer',null).neq('seller',NET.user.id).order('created_at',{ascending:false}).limit(48);if(a.error)return choErr(a.error);
  const b=await NET.sb.from('vq_market').select('*').eq('seller',NET.user.id).order('created_at',{ascending:false}).limit(16);if(b.error)return choErr(b.error);
  CHO.list=(a.data||[]).filter(r=>ITEMS[r.item]);CHO.mine=(b.data||[]).filter(r=>ITEMS[r.item]);CHO.err='';CHO.off=0;await choCollect()}catch(e){choErr(e)}finally{CHO.busy=0;if(PN==='cho')ui.draw()}}
async function choCollect(){if(!choOK()||CHO.off)return;const{data,error}=await NET.sb.rpc('vq_collect');if(error){if(choMissing(error))choErr(error);return}
 for(const r of data||[]){S.gold+=r.price;S.earn=(S.earn||0)+r.price;toast((r.buyer_name?vqName(r.buyer_name):'Ai đó')+' mua '+r.n+' '+(ITEMS[r.item]?ITEMS[r.item].n:r.item)+': +'+r.price+'đ','lv');sfx('coin')}if(data&&data.length)save()}
async function statPush(){if(!choOK()||CHO.off)return;const row={uid:NET.user.id,name:(NET.name||'').slice(0,24),earn:Math.max(0,Math.min(1e9,Math.round(S.earn||0))),hunt:Math.min(1e6,S.st.hunt||0),nhang:Math.min(4,(S.end&&S.end.nhang)||0),days:Math.min(1e5,S.days||0)};
 const{error}=await NET.sb.from('vq_stats').upsert([row]);if(error&&choMissing(error))choErr(error)}
async function topLoad(col){if(!choOK())return;await statPush();const{data,error}=await NET.sb.from('vq_stats').select('uid,name,earn,hunt,nhang,days').order(col,{ascending:false}).limit(8);if(error)return choErr(error);CHO.top[col]=data||[];CHO.err='';if(PN==='xh')ui.draw()}
// ngủ dậy / vào mạng: nhận tiền bán, cập nhật bảng xếp hạng
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);if(choOK())choCollect().then(statPush).catch(()=>{});return r}}

const choRow=(r,btn)=>`<div class="rc">${img(r.item)}<div><b>${esc(ITEMS[r.item].n)}${r.n>1?' ×'+r.n:''}</b><small>${btn==='buy'?'Của '+esc(vqName(r.seller_name)):r.buyer?'Đã bán cho '+esc(vqName(r.buyer_name))+(r.paid?'':' · chờ nhận tiền'):'Đang bày'}</small></div>${
 btn==='buy'?`<button class="sb" data-cbuy="${r.id}" ${S.gold>=r.price?'':'disabled'}>${fmt(r.price)}đ</button>`:r.buyer?`<span class="dim">${fmt(r.price)}đ</span>`:`<button class="sb alt" data-cdel="${r.id}">Dẹp · ${fmt(r.price)}đ</button>`}</div>`;
PANELS.cho=()=>{const tabs=`<div class="tabs">${['Mua','Bán','Của tôi'].map((t,i)=>`<button class="${PNtab===i?'on':''}" data-tab="${i}">${t}</button>`).join('')}</div>`;
 if(!choOK())return['Chợ làng',tabs+'<p class="dim">Đăng nhập ở nút Mạng để vào chợ.</p>'];
 if(Date.now()-CHO.t>8000&&!CHO.busy){CHO.t=Date.now();choLoad()}
 const err=CHO.err?`<p class="nmsg">${esc(CHO.err)}</p>`:'';let b='';
 if(PNtab===0){const per=6,np=Math.max(1,Math.ceil(CHO.list.length/per));CHO.pg=Math.min(CHO.pg,np-1);const L=CHO.list.slice(CHO.pg*per,CHO.pg*per+per);
  b=`<div class="cols ck">${L.map(r=>choRow(r,'buy')).join('')||'<p class="dim">'+(CHO.busy?'Đang tải...':'Chợ đang vắng, chưa ai bày hàng.')+'</p>'}</div>`+(np>1?`<div class="row c"><button class="sb alt" data-cpg="-1" ${CHO.pg?'':'disabled'}>Trước</button><span class="dim">${CHO.pg+1}/${np}</span><button class="sb alt" data-cpg="1" ${CHO.pg<np-1?'':'disabled'}>Sau</button></div>`:'')}
 else if(PNtab===1){const s=S.inv[CHO.sel],I=s&&ITEMS[s.id];const ok=I&&!['tool','weapon'].includes(I.t);
  b=`<div class="rgb">${S.inv.map((q,i)=>`<div class="sl${i===CHO.sel?' pick':''}" data-csel="${i}">${q?img(q.id)+(q.n>1?`<b>${q.n}</b>`:''):''}</div>`).join('')}</div>`+
   (ok?`<div class="row c">${img(s.id)}<b>${esc(I.n)}</b><input id="cqn" type="number" min="1" max="${s.n}" value="${s.n}" style="width:56px"><span class="dim">giá cả lô</span><input id="cpr" type="number" min="1" max="1000000" value="${Math.max(1,Math.round((I.price||1)*s.n*1.1))}" style="width:84px"><button class="sb" data-csell>Bày bán</button></div>`:`<p class="dim">Chọn món trong túi để bày bán (tối đa 8 món). Đạo cụ, vũ khí không bán được.</p>`)}
 else{b=`<div class="cols ck">${CHO.mine.slice(0,8).map(r=>choRow(r,'mine')).join('')||'<p class="dim">Bạn chưa bày món nào.</p>'}</div>`}
 return['Chợ làng',tabs+err+b,1]};
PANELS.xh=()=>{const C=[['earn','Giàu nhất','đ'],['hunt','Thợ săn',' con'],['days','Lâu năm',' ngày']],c=C[PNtab]||C[0];
 const tabs=`<div class="tabs">${C.map((t,i)=>`<button class="${PNtab===i?'on':''}" data-tab="${i}">${t[1]}</button>`).join('')}</div>`;
 if(!choOK())return['Bảng xếp hạng',tabs+'<p class="dim">Đăng nhập ở nút Mạng để xem.</p>'];
 const L=CHO.top[c[0]];if(!L&&!CHO.busy){CHO.busy=1;topLoad(c[0]).finally(()=>{CHO.busy=0})}
 const rows=(L||[]).map((r,i)=>`<div class="rc"><b class="rk">${i+1}</b><div><b>${esc(vqName(r.name))}${r.uid===NET.user.id?' (bạn)':''}</b><small>${r.nhang?r.nhang+' nén nhang · ':''}ngày thứ ${(r.days||0)+1} ở làng</small></div><b>${fmt(r[c[0]])}${c[2]}</b></div>`).join('');
 return['Bảng xếp hạng',tabs+(CHO.err?`<p class="nmsg">${esc(CHO.err)}</p>`:'')+`<div class="cols ck">${rows||'<p class="dim">'+(L?'Chưa có ai.':'Đang tải...')+'</p>'}</div>`,1]};
{const f=PANELS.net;PANELS.net=()=>{const r=f();if(NET.user)r[1]+=`<div class="row c"><button class="sb" data-open="cho">Chợ làng</button><button class="sb alt" data-open="xh">Bảng xếp hạng</button></div>`;return r}}
$('#pn').addEventListener('click',async e=>{const t=e.target.closest('button,[data-csel]');if(!t)return;const d=t.dataset;
 if(d.open){CHO.t=0;CHO.top={};ui.open(d.open);return}
 if(PN==='xh'&&d.tab!=null){setTimeout(()=>{const c=['earn','hunt','days'][PNtab];if(!CHO.top[c])topLoad(c)},0);return}
 if(PN!=='cho')return;
 if(d.cpg){CHO.pg+=+d.cpg;ui.draw();return}
 if(d.csel!=null){CHO.sel=+d.csel;ui.draw();return}
 if(d.cbuy&&!CHO.busy){const r=CHO.list.find(q=>String(q.id)===d.cbuy);if(!r||S.gold<r.price)return;if(!S.inv.some(s=>!s||s.id===r.item)){toast('Túi đầy rồi.');return}
  CHO.busy=1;t.disabled=true;try{const{error}=await NET.sb.rpc('vq_buy',{p_id:r.id,p_name:(NET.name||'').slice(0,24)});
   if(error){toast(/het_hang/.test(error.message||'')?'Món này vừa có người mua mất rồi.':'Không mua được, thử lại.');if(choMissing(error))choErr(error)}
   else{S.gold-=r.price;addItem(r.item,r.n);toast('Đã mua '+ITEMS[r.item].n+(r.n>1?' ×'+r.n:''));sfx('coin');save()}
   CHO.list=CHO.list.filter(q=>q!==r)}finally{CHO.busy=0;ui.draw()}return}
 if(d.cdel!=null&&!CHO.busy){const r=CHO.mine.find(q=>String(q.id)===d.cdel);if(!r)return;if(!S.inv.some(s=>!s||s.id===r.item)){toast('Túi đầy, dọn bớt rồi dẹp hàng.');return}
  CHO.busy=1;try{const{error}=await NET.sb.from('vq_market').delete().eq('id',r.id).is('buyer',null);if(error){toast('Không dẹp được, thử lại.');return}
   const{data}=await NET.sb.from('vq_market').select('id').eq('id',r.id);if(data&&data.length){toast('Món này vừa có người mua.');CHO.t=0;return}
   addItem(r.item,r.n);CHO.mine=CHO.mine.filter(q=>q!==r);toast('Đã dẹp hàng, đồ về túi.');save()}finally{CHO.busy=0;ui.draw()}return}
 if(d.csell!=null&&!CHO.busy){const s=S.inv[CHO.sel],I=s&&ITEMS[s.id];if(!I||['tool','weapon'].includes(I.t))return;
  const n=Math.max(1,Math.min(s.n,parseInt($('#cqn').value)||1)),price=Math.max(1,Math.min(1000000,parseInt($('#cpr').value)||1)),id=s.id;
  if(CHO.mine.filter(q=>!q.buyer).length>=8){toast('Đang bày đủ 8 món rồi.');return}
  CHO.busy=1;try{takeItem(id,n);const{error}=await NET.sb.from('vq_market').insert([{seller:NET.user.id,seller_name:(NET.name||'').slice(0,24),item:id,n,price}]);
   if(error){addItem(id,n);toast(choMissing(error)?'Chợ chưa mở.':'Không bày được (tối đa 8 món).');if(choMissing(error))choErr(error);return}
   toast('Đã bày '+I.n+' ×'+n+' giá '+fmt(price)+'đ');sfx('coin');CHO.sel=-1;CHO.t=0;save()}finally{CHO.busy=0;ui.draw()}}});
