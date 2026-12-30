'use strict';
// ================= LÀNG BIỂN B4b: Việc làng trong tuần + bảng nghề chung (cần sql/langbien_b4b.sql) =================
// Cùng một tệp cho hai game. Mục Làng có ba thẻ con: Công trình (langxay.js), Việc tuần, Bảng nghề.
const VQ_DD=LBX.game==='dd';
const VQ_PART=[['sea','Lặn biển'],['fish','Thủy sản'],['meat','Săn bắn'],['cook','Nấu ăn']];
const VQ_THEME=[['Mâm cỗ đình','Làng làm cỗ cúng đình, cần đủ món từ biển, sông, rừng và bếp.'],['Thuyền ra khơi','Đoàn thuyền lớn sắp ra khơi, làng góp lương thực cho bạn thuyền.'],
 ['Chợ phiên','Chợ phiên cuối tuần, làng bày hàng đủ bốn nghề cho khách xa.'],['Đón khách phương xa','Có đoàn khách ghé làng, cả làng góp đồ đãi khách.']];
const VQW={st:null,at:-1e9,busy:0,err:'',sel:null,sub:'xay'};
const vqPart=k=>k.startsWith('dd:')?'sea':k.startsWith('vq:nc_')?'fish':k.startsWith('vq:n_')?'meat':k.startsWith('vq:ghe')?null:k.startsWith('vq:')?'cook':null;
const vqErr=e=>{const s=String(e&&e.message||e);return /does not exist|schema cache|Could not find/i.test(s)?'Máy chủ chưa bật việc làng (cần chạy sql/langbien_b4b.sql).':(s.charAt(0).toUpperCase()+s.slice(1,90)).replace(/[^.!]$/,'$&.')};
const vqReady=()=>typeof LBV==='undefined'||LBV.v>=8;
async function vqLoad(){const sb=LBX.sb();if(!sb||VQW.busy)return;VQW.busy=1;VQW.at=Date.now();
 try{const r=await sb.rpc('lb_vq_get',{p_game:LBX.game});if(r.error)throw r.error;VQW.st=r.data;VQW.err=''}catch(e){VQW.err=vqErr(e)}VQW.busy=0;try{ui.draw()}catch(e){}}
setInterval(()=>{if(LBX.sb()&&vqReady()&&LBB.v===VLV&&VQW.sub!=='xay'&&Date.now()-VQW.at>120000)vqLoad()},5000);
async function vqCall(fn,args,ok){if(VQW.busy)return;const sb=LBX.sb();if(!sb||!LBX.user())return;VQW.busy=1;try{ui.draw()}catch(e){}
 try{const r=await sb.rpc(fn,Object.assign({p_game:LBX.game},args));if(r.error)throw r.error;const was=VQW.st&&VQW.st.done;
  VQW.st=r.data.vq;LBB.st=r.data.bank;VQW.err='';VQW.at=Date.now();toast(ok(r.data,!was&&VQW.st.done),'lv');sfx('coin')}
 catch(e){VQW.err=vqErr(e);toast(VQW.err,'bad');sfx('no')}VQW.busy=0;try{ui.draw()}catch(e){}}
const vqBtn=(a,t,dis,x='')=>`<button class="${VQ_DD?'b':'sb'} vlb" data-vq="${a}" ${x} ${dis||VQW.busy?'disabled':''}>${t}</button>`;
function vqSubRow(){return`<div class="row vqsub">${[['xay','Công trình'],['viec','Việc tuần'],['nghe','Bảng nghề']].map(([k,t])=>`<button class="${VQ_DD?'b':'sb'}${VQW.sub===k?' on':''}" data-vq="sub" data-a="${k}">${t}</button>`).join('')}</div>`}
function vqViec(){const dim=t=>`<p class="dim">${t}</p>`,st=VQW.st,th=VQ_THEME[(st.n|0)%4],me=st.me||{};
 const bars=VQ_PART.map(([k,t])=>vlBar(t,st.got[k]|0,st.need[k])).join('');
 let give='';
 if(!LBX.user())give=dim('Đăng nhập để góp.');
 else if(st.done)give=st.claim>0?`<div class="row vlg"><b class="vln">Việc làng đã xong!</b>${vqBtn('claim','Nhận '+st.claim+' Xu')}</div>`:dim(Object.keys(me).length?'Việc làng đã xong. Bạn đã nhận thưởng.':'Việc làng tuần này đã xong. Tuần sau góp sớm nhé.');
 else if(!LBB.st){if(!LBB.busy)setTimeout(lbBankLoad,0);give=dim('Đang mở kho chung...')}
 else{const ok=k=>{const p=vqPart(k);return p&&(st.got[p]|0)<st.need[p]};
  const ch=Object.entries(LBB.st.chest||{}).filter(([k,n])=>n>0&&ok(k));if(VQW.sel&&!ch.some(([k])=>k===VQW.sel))VQW.sel=null;
  const mk=typeof mkIcon==='function'?mkIcon:()=>'',nm=typeof mkName==='function'?mkName:k=>k;
  const cells=ch.slice(0,8).map(([k,n])=>`<div class="sl vlc${VQW.sel===k?' on':''}" data-vq="pick" data-a="${k}" title="${esc(nm(k))}">${mk(k)}${VQ_DD?`<i>${n}</i>`:`<b>${n}</b>`}</div>`).join('');
  const sn=VQW.sel?(LBB.st.chest||{})[VQW.sel]|0:0;
  give=`<div class="${VQ_DD?'slots lbs':'grid g10'} vlgr">${cells||'<div class="sl"></div>'}</div>
  ${VQW.sel?`<div class="row vlg"><b class="vln">${esc(nm(VQW.sel))}</b>${vqBtn('give','Góp 1',0,'data-a="1"')}${vqBtn('give','Góp '+Math.min(sn,50),sn<2,`data-a="${Math.min(sn,50)}"`)}</div>`:dim(ch.length?'Chọn món trong kho chung để góp.':VQ_DD?'Gửi cá, kho báu về kho chung ở mục Kho rồi góp ở đây.':'Gửi món ăn, cá, thịt ra khơi ở mục Kho rồi góp ở đây.')}`}
 const mine=VQ_PART.map(([k,t])=>`<div class="vlt"><span>${t}</span><b>${fmt(me[k]|0)}</b></div>`).join('');
 return`<div class="vlw"><div class="vlm"><div class="vqh"><b>${th[0]}</b><small>${th[1]} ${st.people|0} người đã góp.</small></div><div class="vqb">${bars}</div>${give}</div>
 <div class="vls"><b class="vlh">Bạn góp tuần này</b>${mine}<p class="dim vqr">Xong việc: góp từ 100 điểm nhận 10 Xu, thêm 10 Xu mỗi nghề đã góp.</p></div></div>`}
function vqNghe(){const st=VQW.st,top=st.top||{};
 const col=([k,t])=>{const L=top[k]||[];return`<div class="vqc"><b class="vlh">${t}</b>${L.length?L.map((r,i)=>`<div class="vlt${i===0?' vq1':''}"><span>${i+1}. ${esc(r.name)}</span><b>${fmt(r.pts)}</b></div>`).join(''):'<p class="dim">Chưa có ai.</p>'}</div>`};
 return`<div class="vqg">${VQ_PART.map(col).join('')}</div><p class="dim vqr">Tính theo điểm góp việc làng trong tuần, đặt lại mỗi thứ Hai.</p>`}
{const f=vilRows;vilRows=function(){const sub=vqSubRow();if(VQW.sub==='xay')return sub+f();
 const dim=t=>`<p class="dim">${t}</p>`;
 if(typeof LBV!=='undefined'&&LBV.v!=null&&LBV.v<8)return sub+dim('Máy chủ chưa bật việc làng. Chủ game cần chạy sql/langbien_b4b.sql.');
 if(!VQW.st){if(!VQW.busy&&Date.now()-VQW.at>5000)setTimeout(vqLoad,0);return sub+dim(VQW.err?esc(VQW.err):'Đang mở việc làng...')}
 return sub+(VQW.sub==='viec'?vqViec():vqNghe())}}
document.addEventListener('click',e=>{const b=e.target.closest('#pn [data-vq]');if(!b||b.disabled)return;e.stopPropagation();const k=b.dataset.vq,a=b.dataset.a;sfx('ui');
 if(k==='sub'){VQW.sub=a;if(a!=='xay'&&Date.now()-VQW.at>30000)vqLoad();return ui.draw()}
 if(k==='pick'){VQW.sel=a;return ui.draw()}
 if(k==='give'&&VQW.sel){const nm=typeof mkName==='function'?mkName:x=>x;return vqCall('lb_vq_give',{p_item:VQW.sel,p_qty:+a},(d,fin)=>fin?'Việc làng tuần này đã xong! Vào nhận thưởng Xu.':'Đã góp '+fmt(d.pts)+' điểm '+VQ_PART.find(p=>p[0]===d.part)[1].toLowerCase()+'.')}
 if(k==='claim')return vqCall('lb_vq_claim',{},d=>'Nhận '+d.xu+' Xu thưởng việc làng.')},true);
