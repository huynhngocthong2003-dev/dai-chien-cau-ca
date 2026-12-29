'use strict';
// ================= LÀNG BIỂN B3: Chợ chung (cần sql/langbien_b3.sql) =================
// Cùng một tệp cho Vườn Quê và Deep Diver. Đồ bày bán lấy từ kho chung, giá bằng Xu Làng, người bán nhận 95%.
const MK_DD=LBX.game==='dd';
const MKV=MK_DD?3:4; // vị trí nút Chợ trong hàng Hồ sơ | Ví | Kho | (Xưởng) | Chợ
const MK={sub:0,list:null,mine:[],px:{},pg:0,sel:null,q:1,p:0,priv:0,code:'',found:null,busy:0,err:'',at:-1e9,last:''};
// tên và hình một món theo mã kho chung (dd:..., vq:...)
function mkName(id){const g=id.slice(0,2),k=id.slice(3);
 if(MK_DD){if(g==='dd')return(itemInfo(k)||{}).n||'Món lạ';const m=/^ghe([123])$/.exec(k);if(m)return BOATS[+m[1]].n;return(LB_VQFOOD[k]||[])[0]||'Món lạ'}
 if(g==='dd')return(LB_DDITEM[k]||[])[0]||'Món lạ';return(ITEMS[k]||{}).n||'Món lạ'}
function mkIcon(id){const g=id.slice(0,2),k=id.slice(3);
 try{if(MK_DD){if(g==='dd')return ic(k);const m=/^ghe([123])$/.exec(k);return`<img class="ic" src="${m?boatURL(+m[1]):foodURL(k)}" alt="">`}
  return img(g==='dd'?'hs_'+k:k)}catch(e){return''}}
const mkBtn=(a,t,dis,x='')=>`<button class="${MK_DD?'b':'sb'} mkb" data-mk="${a}" ${x} ${dis||MK.busy||LBB.busy?'disabled':''}>${t}</button>`;
const mkVal=(id,q)=>Math.max(1,Math.round((MK.px[id]||0)*q/100));
const mkLo=v=>Math.max(1,Math.floor(v/2)),mkHi=v=>Math.max(3,v*3);
const mkErr=e=>{const s=String(e&&e.message||e);return /does not exist|schema cache|Could not find/i.test(s)?'Máy chủ chưa bật chợ (cần chạy sql/langbien_b3.sql).':(s.charAt(0).toUpperCase()+s.slice(1,90)).replace(/[^.!]$/,'$&.')};
async function mkRpc(fn,args){const sb=LBX.sb();if(!sb||!LBX.user())throw new Error('Chưa đăng nhập.');const r=await sb.rpc(fn,Object.assign({p_game:LBX.game},args||{}));if(r.error)throw r.error;return r.data}
async function mkLoad(){if(MK.busy||!LBX.user())return;MK.busy=1;MK.at=Date.now();
 try{const d=await mkRpc('lb_mk_list');MK.list=d.list||[];MK.mine=d.mine||[];MK.px=d.px||{};MK.err='';if(!LBB.st)await lbBankLoad()}catch(e){MK.err=mkErr(e)}
 MK.busy=0;mkRedraw()}
const mkRedraw=()=>{try{ui.draw()}catch(e){}};
async function mkDo(fn,args,ok){if(MK.busy)return;MK.busy=1;mkRedraw();
 try{const d=await mkRpc(fn,args);if(d&&d.xu!=null)LBB.st=d;MK.err='';ok&&ok(d);sfx(MK_DD?'coin':'coin')}
 catch(e){MK.err=mkErr(e);toast(MK.err,'bad');sfx('no')}
 MK.busy=0;MK.at=0;await mkLoad()}
function mkRow(m,act){return`<div class="mkr">${mkIcon(m.item)}<span class="mkn"><b>${esc(mkName(m.item))}${m.qty>1?' x'+m.qty:''}</b><small>${act==='cancel'?(m.code?'Mã '+m.code+' · ':'')+'còn '+m.left+' giờ':esc(m.name)}</small></span><span class="mkp">${fmt(m.price)} Xu</span>${act==='cancel'?mkBtn('cancel','Thu về',0,`data-id="${m.id}"`):m.mine?'<span class="dim">Của bạn</span>':mkBtn('buy','Mua',LBB.st&&LBB.st.xu<m.price,`data-id="${m.id}"`)}</div>`}
function mkRows(){const dim=t=>`<p class="dim">${t}</p>`;
 if(!LBX.user())return dim('Đăng nhập (cùng tài khoản ở hai game) để vào chợ.');
 if(typeof LBV!=='undefined'&&LBV.v!=null&&LBV.v<6)return dim('Máy chủ chưa bật chợ. Chủ game cần chạy sql/langbien_b3.sql.');
 if(!MK.list){if(!MK.busy&&Date.now()-MK.at>5000)setTimeout(mkLoad,0);return dim(MK.err?esc(MK.err):'Đang mở chợ...')}
 const xu=LBB.st?LBB.st.xu:0,sub=['Mua','Bán','Của tôi '+MK.mine.length+'/10'].map((t,i)=>mkBtn('sub',t,0,`data-a="${i}"`).replace('mkb"',`mkb${MK.sub===i?' on':''}"`)).join('');
 let h=`<div class="row mkh">${sub}<span class="mkx">Ví <b>${fmt(xu)} Xu</b></span></div>`;
 if(MK.sub===0){const L=MK.found?[MK.found]:MK.list,P=Math.max(1,Math.ceil(L.length/6));MK.pg=Math.min(MK.pg,P-1);
  h+=`<div class="row mkc"><input id="mkcode" maxlength="6" placeholder="Mã bán riêng" value="${esc(MK.code)}" autocomplete="off">${mkBtn('find','Tìm')}${MK.found?mkBtn('clr','Bỏ mã'):''}${P>1?`<span class="mkpg">${mkBtn('pg','&lt;',MK.pg<1,'data-a="-1"')}<span>${MK.pg+1}/${P}</span>${mkBtn('pg','&gt;',MK.pg>=P-1,'data-a="1"')}</span>`:''}</div>`;
  h+=L.length?`<div class="mkl">${L.slice(MK.pg*6,MK.pg*6+6).map(m=>mkRow(m,'buy')).join('')}</div>`:dim('Chợ đang vắng. Bày món của bạn ở mục Bán.');
  return h+`<p class="dim mkt">Mua bằng Xu trong ví, món vào kho chung. Người bán nhận ${100-Math.round((typeof mkFee==='function'?mkFee():.05)*100)}%.</p>`}
 if(MK.sub===2)return h+(MK.mine.length?`<div class="mkl">${MK.mine.slice(0,6).map(m=>mkRow(m,'cancel')).join('')}</div>`:dim('Chưa bày món nào.'))+`<p class="dim mkt">Quá 3 ngày chưa bán, món tự về kho. Món bán riêng: đưa mã cho bạn để họ tìm.</p>`;
 const ch=Object.entries((LBB.st&&LBB.st.chest)||{}).filter(([k,n])=>n>0&&MK.px[k]);
 if(MK.sel&&!ch.some(([k])=>k===MK.sel))MK.sel=null;
 const cells=ch.slice(0,10).map(([k,n])=>`<div class="sl mks${MK.sel===k?' on':''}" data-mk="pick" data-a="${k}" title="${esc(mkName(k))}">${mkIcon(k)}${MK_DD?`<i>${n}</i>`:`<b>${n}</b>`}</div>`).join('');
 h+=`<div class="${MK_DD?'slots lbs':'grid g10'} mkg">${cells||`<div class="sl"></div>`}</div>`;
 if(!ch.length)return h+dim(MK_DD?'Kho chung trống. Gửi cá, kho báu về làng ở mục Kho rồi bày bán.':'Kho chung trống. Gửi món ăn ra khơi ở mục Kho rồi bày bán.');
 if(!MK.sel)return h+dim('Chọn một món trong kho chung để bày bán.');
 const n=(LBB.st.chest||{})[MK.sel]|0;MK.q=Math.max(1,Math.min(MK.q,n,20));const v=mkVal(MK.sel,MK.q),lo=mkLo(v),hi=mkHi(v);if(!MK.p||MK.last!==MK.sel+'|'+MK.q){MK.p=v;MK.last=MK.sel+'|'+MK.q}MK.p=Math.max(lo,Math.min(hi,MK.p));
 const st=Math.max(1,Math.round(v*.1));
 h+=`<div class="row mkf"><b class="mkn1">${esc(mkName(MK.sel))}</b><span class="lbl">SL</span>${mkBtn('q','-',MK.q<=1,'data-a="-1"')}<b>${MK.q}</b>${mkBtn('q','+',MK.q>=Math.min(n,20),'data-a="1"')}<span class="lbl">Giá</span>${mkBtn('p','-',MK.p<=lo,`data-a="${-st}"`)}<b>${fmt(MK.p)} Xu</b>${mkBtn('p','+',MK.p>=hi,`data-a="${st}"`)}</div>
 <div class="row mkf">${mkBtn('priv',MK.priv?'Bán riêng: bật':'Bán riêng: tắt')}${mkBtn('sell','Bày bán',MK.mine.length>=10)}<span class="dim">Nhận ${fmt(MK.p-Math.round(MK.p*(typeof mkFee==='function'?mkFee():.05)))} Xu khi bán · giá ${lo}–${hi}</span></div>`;
 return h}
document.addEventListener('input',e=>{if(e.target.id==='mkcode')MK.code=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,'')},true);
document.addEventListener('click',e=>{const b=e.target.closest('#pn [data-mk]');if(!b||b.disabled)return;e.stopPropagation();const k=b.dataset.mk,a=b.dataset.a;sfx('ui');
 if(k==='sub'){MK.sub=+a;MK.pg=0;if(Date.now()-MK.at>8000)mkLoad();return mkRedraw()}
 if(k==='pg'){MK.pg+=+a;return mkRedraw()}
 if(k==='pick'){MK.sel=a;MK.q=1;MK.p=0;return mkRedraw()}
 if(k==='q'){MK.q+=+a;MK.p=0;return mkRedraw()}
 if(k==='p'){MK.p+=+a;return mkRedraw()}
 if(k==='priv'){MK.priv^=1;return mkRedraw()}
 if(k==='clr'){MK.found=null;MK.code='';return mkRedraw()}
 if(k==='find'){if(MK.code.length!==6){toast('Mã có 6 ký tự.','bad');return}if(MK.busy)return;MK.busy=1;mkRedraw();
  mkRpc('lb_mk_code',{p_code:MK.code}).then(d=>{MK.found=d||null;MK.pg=0;if(!d)toast('Không thấy món nào với mã này.','bad')}).catch(x=>toast(mkErr(x),'bad')).finally(()=>{MK.busy=0;mkRedraw()});return}
 if(k==='buy'){const id=+b.dataset.id,m=(MK.found&&MK.found.id===id?MK.found:MK.list.find(x=>x.id===id));
  mkDo('lb_mk_buy',{p_id:id,p_code:m&&MK.found&&MK.found.id===id?MK.code:null},()=>{if(MK.found&&MK.found.id===id){MK.found=null;MK.code=''}toast('Đã mua '+(m?mkName(m.item):'món')+'. Món đã vào kho chung.','lv')});return}
 if(k==='cancel'){mkDo('lb_mk_cancel',{p_id:+b.dataset.id},()=>toast('Đã thu về kho chung.','lv'));return}
 if(k==='sell'){const it=MK.sel,q=MK.q,p=MK.p,pv=!!MK.priv;mkDo('lb_mk_sell',{p_item:it,p_qty:q,p_price:p,p_private:pv},d=>{MK.sel=null;MK.p=0;
  toast(d&&d.code?'Đã bày bán riêng. Mã: '+d.code+' (xem ở mục Của tôi).':'Đã bày '+mkName(it)+' lên chợ.','lv')});return}
},true);
