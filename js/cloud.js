// Tài khoản + lưu nhân vật lên mây (Supabase, bảng hd_saves – dùng chung tài khoản với các game khác cùng máy chủ).
// Bản lưu được nén bằng bkEncode (backup.js) rồi đẩy lên; mỗi ô có số phiên bản (rev) do máy chủ tăng để phát hiện xung đột giữa hai máy.
const CL_CFG=window.HD_ONLINE&&/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(String(window.HD_ONLINE.url||'').replace(/\/$/,''))&&window.HD_ONLINE.key?{url:window.HD_ONLINE.url.replace(/\/$/,''),key:window.HD_ONLINE.key}:null;
const CL_META='hd_cl_',CL_AUTH='hd_auth';
let sb=null,clUser=null,clRows={},clBusy=0,clMsg='',clTab='in',clOver={},clLoading=null,clConflict={},clLast=0,clView='main',clHS=0,clHist=[],clRcAt,clNewCode='';
const clMeta=i=>{try{return JSON.parse(localStorage.getItem(CL_META+i))||{}}catch(e){return{}}};
const clSetMeta=(i,m)=>{try{localStorage.setItem(CL_META+i,JSON.stringify(m))}catch(e){}};
const clDev=()=>{let d=localStorage.getItem('hd_dev');if(!d){d=(/Mobi|Android|iPhone/i.test(navigator.userAgent)?'Điện thoại ':'Máy tính ')+Math.random().toString(36).slice(2,6).toUpperCase();try{localStorage.setItem('hd_dev',d)}catch(e){}}return d};
function clLoad(){if(!CL_CFG)return Promise.resolve(null);if(sb)return Promise.resolve(sb);
 return clLoading||(clLoading=new Promise(res=>{const go=()=>{try{sb=window.supabase.createClient(CL_CFG.url,CL_CFG.key,{auth:{persistSession:true,autoRefreshToken:true,storageKey:CL_AUTH}});
  sb.auth.onAuthStateChange((ev,ses)=>{const u=ses&&ses.user||null;const was=clUser&&clUser.id;clUser=u;if(u&&u.id!==was)clSyncAll();if(!u){clRows={};clConflict={};clView='main'}clRefresh()});res(sb)}catch(e){res(null)}};
  if(window.supabase&&window.supabase.createClient)return go();const s=document.createElement('script');s.src='js/vendor-supabase.js?v=1';s.onload=go;s.onerror=()=>{clLoading=null;res(null)};document.head.appendChild(s)}))}
function clErr(e){const m=String(e&&(e.message||e.error_description)||e||'');
 if(/Could not find the function|hd_save_hist|hd_recover/i.test(m))return'Máy chủ chưa cập nhật bản 2 (cần chạy hd-setup-2.sql).';
 if(/Invalid login/i.test(m))return'Sai email hoặc mật khẩu.';if(/already registered|already been registered/i.test(m))return'Email này đã có tài khoản – hãy Đăng nhập.';
 if(/Email not confirmed/i.test(m))return'Email chưa được xác nhận. Mở hộp thư và bấm liên kết xác nhận.';if(/Password should be/i.test(m))return'Mật khẩu cần ít nhất 6 ký tự.';
 if(/hd_saves|relation|does not exist|schema cache/i.test(m))return'Máy chủ chưa có bảng lưu của Cổng Hừng Đông (cần chạy hd-setup.sql).';
 if(/Failed to fetch|NetworkError|network/i.test(m))return'Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.';if(/rate limit/i.test(m))return'Thao tác quá nhanh, đợi một lát rồi thử lại.';
 return m||'Có lỗi, thử lại sau.'}
async function clFetch(){const{data,error}=await sb.from('hd_saves').select('slot,name,cls,lv,rev,device,updated_at');if(error)throw error;clRows={};for(const r of data||[])clRows[r.slot]=r;return clRows}
async function clPush(i,force,dev){const raw=slotRaw(i);if(!raw||!clUser)return false;const m=clMeta(i),h=bkHash(raw);const row=clRows[i];
 if(!force&&row&&m.rev!==row.rev){clConflict[i]=1;return false}
 const s=JSON.parse(raw),code=await bkEncode(raw);
 const{data,error}=await sb.from('hd_saves').upsert({user_id:clUser.id,slot:i,code,name:String(s.name||'').slice(0,24),cls:String(s.cls||'').slice(0,16),lv:Math.max(1,Math.min(999,s.lv|0||1)),device:dev||clDev()},{onConflict:'user_id,slot'}).select('slot,name,cls,lv,rev,device,updated_at').single();
 if(error)throw error;clRows[i]=data;clSetMeta(i,{rev:data.rev,h});delete clConflict[i];clLast=Date.now();clRankPut(i,s);return true}
// gửi điểm xếp hạng cùng lúc lưu mây (lỗi thì bỏ qua – máy chủ chưa chạy hd-setup-3.sql)
function clRankPut(i,s){const cb=s.cycB||{};let n=0;for(const k in cb)n+=Object.keys(cb[k]||{}).length;
 sb.from('hd_rank').upsert({user_id:clUser.id,slot:i,name:String(s.name||'?').slice(0,24)||'?',cls:String(s.cls||'').slice(0,16),lv:Math.max(1,Math.min(999,s.lv|0||1)),tw:Math.max(0,Math.min(5000,(s.tw&&s.tw.best)|0)),cyc:Math.max(0,Math.min(20,s.cycMax|0)),cyc_b:Math.min(500,n)},{onConflict:'user_id,slot'}).then(()=>{},()=>{})}
async function clPull(i){const{data,error}=await sb.from('hd_saves').select('code,rev,slot,name,cls,lv,device,updated_at').eq('slot',i).single();if(error)throw error;
 const json=await bkDecode(data.code);localStorage.setItem(slotKey(i),json);clSetMeta(i,{rev:data.rev,h:bkHash(json)});const{code,...row}=data;clRows[i]=row;delete clConflict[i];return JSON.parse(json)}
async function clDel(i){const{error}=await sb.from('hd_saves').delete().eq('slot',i);if(error)throw error;delete clRows[i];clSetMeta(i,{});delete clConflict[i]}
// Đồng bộ khi đăng nhập: ô trống → tải về; mây trống → đẩy lên; cùng phiên bản → đẩy nếu máy này có thay đổi; khác phiên bản → để người chơi chọn.
async function clSyncAll(){if(!clUser||clBusy)return;clBusy=1;clRefresh();let pulled=0;
 try{await clFetch();for(let i=0;i<SLOTS_N;i++){const raw=slotRaw(i),row=clRows[i],m=clMeta(i);
   if(!raw&&row){if(!(typeof mode!=='undefined'&&mode!=='title'&&i===SLOT)){await clPull(i);pulled++}}
   else if(raw&&!row)await clPush(i,1);
   else if(raw&&row){if(m.rev===row.rev){if(m.h!==bkHash(raw))await clPush(i);else try{clRankPut(i,JSON.parse(raw))}catch(e){}}else if(m.h===bkHash(raw)&&m.rev!=null&&!(typeof mode!=='undefined'&&mode!=='title'&&i===SLOT)){await clPull(i);pulled++}else clConflict[i]=1}}
  clMsg=Object.keys(clConflict).length?'<span class="warn">Có ô khác nhau giữa máy này và mây – chọn bản muốn giữ.</span>':'✓ Đã đồng bộ'+(pulled?' · tải về '+pulled+' nhân vật':'')+'.';
  if(pulled&&mode==='title'){try{showTitle()}catch(e){}}
  await clRcCheck()}
 catch(e){clMsg='<span class="warn">'+esc(clErr(e))+'</span>'}clBusy=0;clRefresh()}
async function clRcCheck(){try{const{data,error}=await sb.rpc('hd_recovery_has');clRcAt=error?undefined:(data||null)}catch(e){clRcAt=undefined}}
async function clHistLoad(i){const{data,error}=await sb.from('hd_save_hist').select('id,name,cls,lv,device,saved_at,reason').eq('slot',i).order('created_at',{ascending:false}).limit(12);if(error)throw error;clHist=data||[]}
// tự đẩy ô đang chơi lên mây khi có thay đổi (tối đa mỗi 60 giây, và khi rời trang)
async function clAuto(now){if(!clUser||clBusy||!SET.cloudAuto&&SET.cloudAuto!==undefined)return;const i=SLOT,raw=slotRaw(i);if(!raw||clConflict[i])return;const m=clMeta(i);if(m.h===bkHash(raw))return;if(!now&&Date.now()-clLast<60000)return;
 clBusy=1;try{if(typeof mode!=='undefined'&&mode!=='title'&&typeof save==='function'&&S)save();await clPush(i)}catch(e){}clBusy=0;clRefresh()}
setInterval(()=>clAuto(0),15000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)clAuto(1)});

// ----- Bảng tài khoản -----
const accw=document.createElement('div');accw.id='accw';accw.className='ly ov';accw.hidden=true;document.querySelector('#title').parentNode.appendChild(accw);
const clAgo=t=>{const d=(Date.now()-new Date(t))/1000;return d<60?'vừa xong':d<3600?Math.floor(d/60)+' phút trước':d<86400?Math.floor(d/3600)+' giờ trước':new Date(t).toLocaleDateString('vi-VN')};
function clName(){const u=clUser;return u&&(u.user_metadata&&u.user_metadata.display_name||u.email&&u.email.split('@')[0])||''}
function renderAcc(){const inGame=typeof mode!=='undefined'&&mode!=='title'&&mode!=='create';let body;
 if(!CL_CFG)body=`<div class="acc-off"><b>☁ Máy chủ chưa được kết nối</b><p>Bản game này chưa gắn máy chủ lưu trữ nên chưa đăng nhập được.<br>Trong lúc chờ, hãy dùng <b>💾 Sao lưu</b> (mã / file) để giữ nhân vật.</p><button class="sbtn" data-c="bk">Mở Sao lưu</button></div>`;
 else if(!clUser)body=`<div class="acc-tabs"><button class="${clTab==='in'?'on':''}" data-c="tin">Đăng nhập</button><button class="${clTab==='up'?'on':''}" data-c="tup">Đăng ký</button><button class="${clTab==='rc'?'on':''}" data-c="trc">Quên mật khẩu</button></div>
  <form class="acc-f" autocomplete="on">${clTab==='up'?'<input id="acn" maxlength="16" placeholder="Tên hiển thị (2–16 ký tự)" autocomplete="nickname">':''}
  <input id="ace" type="email" placeholder="Email" autocomplete="email">${clTab==='rc'?'<input id="acr" placeholder="Mã khôi phục (dạng XXXX-XXXX-XXXX)" autocomplete="off" autocapitalize="characters" spellcheck="false">':''}<input id="acp" type="password" placeholder="${clTab==='rc'?'Mật khẩu MỚI (ít nhất 6 ký tự)':'Mật khẩu (ít nhất 6 ký tự)'}" autocomplete="${clTab==='in'?'current-password':'new-password'}">
  <button class="gbtn" data-c="${clTab==='up'?'signup':clTab==='rc'?'recover':'signin'}" ${clBusy?'disabled':''}>${clBusy?'Đang xử lý…':clTab==='up'?'Tạo tài khoản':clTab==='rc'?'Đặt mật khẩu mới':'Đăng nhập'}</button></form>
  <p class="acc-note">${clTab==='rc'?'Nhập email và <b>mã khôi phục</b> bạn đã cất khi tạo tài khoản (trong bảng Tài khoản → ⚙ Tài khoản). Mỗi mã dùng được 1 lần; sai 5 lần sẽ bị khóa 15 phút.<br>Không có mã? Nhắn quản trị viên cấp mật khẩu tạm theo email.':'Đã có tài khoản của game câu cá / Đấu Trường Quả Cầu Anime? Đăng nhập luôn bằng tài khoản đó.<br>Sau khi đăng nhập, 3 nhân vật sẽ tự lưu lên mây – đổi máy chỉ cần đăng nhập lại.'}</p>`;
 else if(clView==='code')body=`<div class="acc-code"><small>MÃ KHÔI PHỤC CỦA BẠN</small><b class="cv">${esc(clNewCode)}</b>
  <p>Đây là chìa khóa dự phòng khi <b>quên mật khẩu</b>. Mã chỉ hiện <b>một lần</b> – hãy chụp màn hình hoặc chép vào Ghi chú / Zalo gửi chính mình.<br>Không đưa mã cho ai: có email + mã là đổi được mật khẩu.</p>
  <div class="acc-foot c"><button class="sbtn" data-c="cpcode">Sao chép mã</button><button class="gbtn" data-c="back">Tôi đã cất mã</button></div></div>`;
 else if(clView==='hist'){const i=clHS,RS={auto:'tự lưu',lv_down:'trước khi giảm cấp',device:'trước khi đổi máy',char:'trước khi đổi nhân vật',delete:'trước khi xóa'};
  body=`<div class="acc-sub"><button class="sbtn alt" data-c="back">← Quay lại</button><b>Lịch sử Ô ${i+1}</b><small>Máy chủ giữ 12 bản gần nhất (tối đa 1 bản / 10 phút, và luôn giữ bản trước khi giảm cấp, đổi máy hoặc bị xóa).</small></div>
  <div class="acc-hist rail-y">${clBusy&&!clHist.length?'<p class="dim">Đang tải…</p>':clHist.length?clHist.map(h=>`<div class="acc-h"><div><span>${esc(h.name)} · Cấp ${h.lv}</span><em>${new Date(h.saved_at).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'})} · ${esc(h.device||'')} · ${RS[h.reason]||h.reason}</em></div><button class="sbtn alt" data-hr="${h.id}" ${inGame&&i===SLOT?'disabled title="Về sảnh để khôi phục ô đang chơi"':''}>${clOver['h'+h.id]?'Bấm lần nữa':'Khôi phục'}</button></div>`).join(''):'<p class="dim">Chưa có bản cũ nào. Lịch sử bắt đầu ghi từ lần lưu mây tiếp theo.</p>'}</div>`}
 else if(clView==='acct')body=`<div class="acc-sub"><button class="sbtn alt" data-c="back">← Quay lại</button><b>⚙ Tài khoản</b><small>${esc(clUser.email||'')}</small></div>
  <div class="acc-grid"><div class="acc-box"><h4>Đổi mật khẩu</h4><input id="acp1" type="password" placeholder="Mật khẩu mới (ít nhất 6 ký tự)" autocomplete="new-password"><input id="acp2" type="password" placeholder="Nhập lại mật khẩu mới" autocomplete="new-password"><button class="sbtn" data-c="chpw" ${clBusy?'disabled':''}>Đổi mật khẩu</button></div>
  <div class="acc-box"><h4>Mã khôi phục</h4><p>${clRcAt?'Đã tạo ngày '+new Date(clRcAt).toLocaleDateString('vi-VN')+'. Tạo mã mới thì mã cũ hết hiệu lực.':clRcAt===null?'<span class="warn">Chưa có mã. Quên mật khẩu sẽ không tự lấy lại được.</span>':'Máy chủ chưa hỗ trợ (cần chạy hd-setup-2.sql).'}</p><button class="sbtn ${clRcAt?'alt':''}" data-c="rcnew" ${clBusy||clRcAt===undefined?'disabled':''}>${clOver.rc?'Bấm lần nữa':clRcAt?'Tạo mã mới':'Tạo mã khôi phục'}</button>
  <h4>Dữ liệu trên mây</h4><p class="lg">Xóa mọi nhân vật Cổng Hừng Đông trên mây (kể cả lịch sử). Nhân vật trên máy này và dữ liệu game khác dùng chung tài khoản <b>không</b> bị ảnh hưởng.</p><button class="sbtn alt dng" data-c="wipe" ${clBusy?'disabled':''}>${clOver.wipe===2?'Bấm lần cuối để xóa':clOver.wipe?'Chắc chắn? Bấm lần nữa':'Xóa dữ liệu trên mây'}</button></div></div>`;
 else body=`<div class="acc-me"><span>👤 <b>${esc(clName())}</b> <small>${esc(clUser.email||'')}</small></span><span class="acc-st">${clBusy?'⟳ Đang đồng bộ…':clLast?'Lưu mây '+clAgo(clLast):''}</span></div>
  ${clRcAt===null?'<div class="acc-warn">⚠ Chưa có <b>mã khôi phục</b><span class="lg"> – nếu quên mật khẩu sẽ không tự lấy lại được</span>. <button class="sbtn" data-c="rcnew">Tạo mã</button></div>':''}
  <div class="acc-rows">${[...Array(SLOTS_N)].map((_,i)=>{const s=slotData(i),r=clRows[i],cf=clConflict[i],m=clMeta(i),raw=slotRaw(i),same=raw&&r&&m.rev===r.rev&&m.h===bkHash(raw),busyIn=inGame&&i===SLOT;
   const cn=r?(CLASSES[r.cls]?CLASSES[r.cls].n:r.cls):'';
   return`<div class="acc-row ${cf?'cf':''}"><b>Ô ${i+1}</b>
   <div class="acc-side"><small>MÁY NÀY</small>${s?`<span>${esc(s.name)} · Cấp ${s.lv}</span>`:'<span class="dim">Trống</span>'}</div>
   <div class="acc-mid">${same?'<i class="ok">✓</i>':cf?'<i class="bad">≠</i>':'<i>⇄</i>'}</div>
   <div class="acc-side"><small>TRÊN MÂY</small>${r?`<span>${esc(r.name)} · Cấp ${r.lv}</span><em>${esc(cn)} · ${clAgo(r.updated_at)}${r.device&&r.device!==clDev()?' · '+esc(r.device):''}</em>`:'<span class="dim">Chưa có</span>'}</div>
   <div class="acc-bt">${s?`<button class="sbtn" data-up="${i}">${clOver['u'+i]?'Bấm lần nữa':'Đẩy lên'}</button>`:''}${r?`<button class="sbtn alt" data-dn="${i}" ${busyIn?'disabled title="Về sảnh để tải về ô đang chơi"':''}>${clOver['d'+i]?'Bấm lần nữa':'Tải về'}</button>`:''}${r&&!s?`<button class="sbtn alt" data-rm="${i}">${clOver['r'+i]?'Chắc chưa?':'Xóa mây'}</button>`:''}<button class="sbtn alt ic" data-hs="${i}" title="Lịch sử bản lưu trên mây">🕘</button></div></div>`}).join('')}</div>
  <div class="acc-foot"><label class="acc-auto"><input type="checkbox" id="acauto" ${SET.cloudAuto!==false?'checked':''}> Tự lưu lên mây khi chơi</label><button class="sbtn alt" data-c="sync" ${clBusy?'disabled':''}>Đồng bộ lại</button><button class="sbtn alt" data-c="acct">⚙ Tài khoản</button><button class="sbtn alt" data-c="out">Đăng xuất</button></div>`;
 const keep={};accw.querySelectorAll('input[id]').forEach(x=>keep[x.id]=x.value);
 accw.innerHTML=`<div class="panel accp"><div class="bkh"><h2>Tài khoản</h2><small>Lưu nhân vật lên mây</small></div>${body}<p class="bkmsg">${clMsg}</p><button data-a="close" hidden></button></div>`;
 for(const k in keep){const x=accw.querySelector('#'+k);if(x&&x.type!=='checkbox')x.value=keep[k]}}
function clRefresh(){if(!accw.hidden)renderAcc();clBadge()}
function clBadge(){const b=document.querySelector('#lobby [data-l=acc]');if(!b)return;b.classList.toggle('on',!!clUser);b.classList.toggle('cf',!!Object.keys(clConflict).length);const sp=b.querySelector('span');if(sp)sp.textContent=clUser?clName().slice(0,12):'Tài khoản'}
async function openAcc(){clMsg='';clOver={};if(clView!=='code')clView='main';renderAcc();accw.hidden=false;if(CL_CFG&&!sb){clBusy=1;renderAcc();await clLoad();clBusy=0;if(!sb)clMsg='<span class="warn">Không tải được thư viện kết nối. Kiểm tra mạng.</span>';else{const{data}=await sb.auth.getSession();clUser=data&&data.session&&data.session.user||null}renderAcc()}
 else if(clUser&&!clBusy)clSyncAll()}
accw.addEventListener('submit',e=>e.preventDefault());
accw.addEventListener('change',e=>{if(e.target.id==='acauto'){SET.cloudAuto=e.target.checked;saveSet()}});
accw.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||b.disabled)return;e.preventDefault();sfx('ui');
 if(b.dataset.a==='close'){accw.hidden=true;return}
 const c=b.dataset.c,v=id=>(accw.querySelector('#'+id)||{}).value||'';
 if(c==='bk'){accw.hidden=true;openBk();return}
 if(c==='tin'||c==='tup'||c==='trc'){clTab=c.slice(1);clMsg='';renderAcc();return}
 if(c==='signin'||c==='signup'){const em=v('ace').trim(),pw=v('acp'),nm=v('acn').trim();
  if(!/^\S+@\S+\.\S+$/.test(em)){clMsg='<span class="warn">Email chưa đúng.</span>';renderAcc();return}
  if(pw.length<6){clMsg='<span class="warn">Mật khẩu cần ít nhất 6 ký tự.</span>';renderAcc();return}
  if(c==='signup'&&(nm.length<2||nm.length>16)){clMsg='<span class="warn">Tên hiển thị cần 2–16 ký tự.</span>';renderAcc();return}
  clBusy=1;clMsg='';renderAcc();try{await clLoad();if(!sb)throw new Error('Failed to fetch');
   const r=c==='signin'?await sb.auth.signInWithPassword({email:em,password:pw}):await sb.auth.signUp({email:em,password:pw,options:{data:{display_name:nm}}});
   if(r.error)throw r.error;clBusy=0;
   if(!r.data.session){clMsg='✓ Đã tạo tài khoản. Mở email <b>'+esc(em)+'</b> và bấm liên kết xác nhận, rồi quay lại Đăng nhập.';clTab='in'}
   else{clUser=r.data.session.user;clMsg='✓ Xin chào '+esc(clName())+'!';sfx('ting');await clSyncAll();
    if(c==='signup'){try{const q=await sb.rpc('hd_recovery_new');if(!q.error&&q.data){clNewCode=q.data;clRcAt=new Date().toISOString();clView='code';clMsg='✓ Đã tạo tài khoản. Cất mã khôi phục này trước khi chơi tiếp.';renderAcc()}}catch(err){}}return}}
  catch(err){clBusy=0;clMsg='<span class="warn">'+esc(clErr(err))+'</span>'}renderAcc();return}
 if(c==='out'){try{await sb.auth.signOut()}catch(err){}clUser=null;clRows={};clConflict={};clView='main';clRcAt=undefined;clMsg='Đã đăng xuất. Nhân vật vẫn còn trên máy này.';renderAcc();clBadge();return}
 if(c==='sync'){clSyncAll();return}
 const W=m=>'<span class="warn">'+m+'</span>';
 if(c==='back'){clView='main';clOver={};clMsg='';renderAcc();return}
 if(c==='acct'){clView='acct';clOver={};clMsg='';renderAcc();if(clRcAt===undefined){await clRcCheck();renderAcc()}return}
 if(c==='cpcode'){let ok=false;try{await navigator.clipboard.writeText(clNewCode);ok=true}catch(err){}clMsg=ok?'✓ Đã sao chép mã. Dán vào Ghi chú hoặc gửi cho chính mình.':'Máy không cho tự sao chép – hãy chụp màn hình hoặc chép tay mã ở trên.';renderAcc();return}
 if(c==='rcnew'){if(clRcAt&&!clOver.rc){clOver={rc:1};clMsg=W('Mã cũ sẽ hết hiệu lực. Bấm lần nữa để tạo mã mới.');renderAcc();return}
  clOver={};clBusy=1;renderAcc();try{const{data,error}=await sb.rpc('hd_recovery_new');if(error)throw error;clNewCode=data;clRcAt=new Date().toISOString();clView='code';clMsg='';sfx('ting')}catch(err){clMsg=W(esc(clErr(err)))}clBusy=0;renderAcc();return}
 if(c==='chpw'){const a=v('acp1'),a2=v('acp2');if(a.length<6){clMsg=W('Mật khẩu mới cần ít nhất 6 ký tự.');renderAcc();return}if(a!==a2){clMsg=W('Hai lần nhập mật khẩu không khớp.');renderAcc();return}
  clBusy=1;renderAcc();try{const{error}=await sb.auth.updateUser({password:a});if(error)throw error;clMsg='✓ Đã đổi mật khẩu. Mật khẩu mới dùng chung cho game câu cá / Đấu Trường.';sfx('ting');accw.querySelectorAll('#acp1,#acp2').forEach(x=>x.value='')}
  catch(err){clMsg=W(esc(/different from the old/i.test(err&&err.message)?'Mật khẩu mới phải khác mật khẩu cũ.':clErr(err)))}clBusy=0;renderAcc();accw.querySelectorAll('#acp1,#acp2').forEach(x=>{if(/^✓/.test(clMsg))x.value=''});return}
 if(c==='wipe'){const n=(clOver.wipe||0)+1;if(n<3){clOver={wipe:n};clMsg=W(n===1?'Mọi nhân vật Cổng Hừng Đông trên mây sẽ bị xóa vĩnh viễn.':'Lần cuối: không thể hoàn tác.');renderAcc();return}
  clOver={};clBusy=1;renderAcc();try{const r1=await sb.from('hd_saves').delete().eq('user_id',clUser.id);if(r1.error)throw r1.error;await sb.from('hd_rank').delete().eq('user_id',clUser.id).then(()=>{},()=>{});const r2=await sb.from('hd_save_hist').delete().eq('user_id',clUser.id);if(r2.error)throw r2.error;
   clRows={};clConflict={};for(let i=0;i<SLOTS_N;i++)clSetMeta(i,{});SET.cloudAuto=false;saveSet();clMsg='Đã xóa dữ liệu Cổng Hừng Đông trên mây. Đã tắt "Tự lưu lên mây" để không đẩy lên lại.'}catch(err){clMsg=W(esc(clErr(err)))}clBusy=0;renderAcc();return}
 if(c==='recover'){const em=v('ace').trim(),cd=v('acr').trim(),pw=v('acp');
  if(!/^\S+@\S+\.\S+$/.test(em)){clMsg=W('Email chưa đúng.');renderAcc();return}
  if(cd.replace(/[^A-Za-z0-9]/g,'').length!==12){clMsg=W('Mã khôi phục gồm 12 ký tự (dạng XXXX-XXXX-XXXX).');renderAcc();return}
  if(pw.length<6){clMsg=W('Mật khẩu mới cần ít nhất 6 ký tự.');renderAcc();return}
  clBusy=1;clMsg='';renderAcc();try{await clLoad();if(!sb)throw new Error('Failed to fetch');const{data,error}=await sb.rpc('hd_recover',{p_email:em,p_code:cd,p_new_password:pw});if(error)throw error;
   if(data==='ok'){const r=await sb.auth.signInWithPassword({email:em,password:pw});if(r.error)throw r.error;clUser=r.data.session.user;clRcAt=null;clTab='in';clBusy=0;clMsg='✓ Đã đặt mật khẩu mới và đăng nhập. Mã cũ đã dùng xong – hãy <b>tạo mã khôi phục mới</b>.';sfx('ting');await clSyncAll();clMsg='✓ Đã đặt mật khẩu mới. Mã cũ đã dùng xong – hãy <b>tạo mã khôi phục mới</b>.';renderAcc();return}
   clMsg=W(data==='locked'?'Nhập sai quá nhiều lần. Đợi 15 phút rồi thử lại.':data==='weak'?'Mật khẩu mới cần ít nhất 6 ký tự.':'Email hoặc mã khôi phục không đúng.')}
  catch(err){clMsg=W(esc(clErr(err)))}clBusy=0;renderAcc();return}
 if(b.dataset.hs!=null){const i=+b.dataset.hs;clView='hist';clHS=i;clHist=[];clOver={};clMsg='';clBusy=1;renderAcc();try{await clHistLoad(i)}catch(err){clMsg=W(esc(clErr(err)))}clBusy=0;renderAcc();return}
 if(b.dataset.hr!=null){const id=+b.dataset.hr,i=clHS;if(!clOver['h'+id]){clOver={['h'+id]:1};clMsg=W((slotRaw(i)?'Nhân vật hiện tại ở Ô '+(i+1)+' sẽ bị thay bằng bản cũ này (bản hiện tại vẫn được cất vào lịch sử)':'Khôi phục bản này về Ô '+(i+1))+'. Bấm lần nữa để xác nhận.');renderAcc();return}
  clOver={};clBusy=1;renderAcc();try{const{data,error}=await sb.from('hd_save_hist').select('code').eq('id',id).single();if(error)throw error;const json=await bkDecode(data.code);
   if(slotRaw(i)&&!clRows[i])await clPush(i,1);localStorage.setItem(slotKey(i),json);await clFetch();await clPush(i,1,'Khôi phục');const s=JSON.parse(json);await clHistLoad(i);clMsg='✓ Đã khôi phục <b>'+esc(s.name)+'</b> (cấp '+s.lv+') về Ô '+(i+1)+' và lưu lên mây.';sfx('ting')}
  catch(err){clMsg=W(esc(clErr(err)))}clBusy=0;renderAcc();clBadge();try{if(mode==='title')showTitle()}catch(err){}return}
 const run=async(key,i,fn,ok)=>{if(!clOver[key]&&key[0]!=='u'||!clOver[key]&&key[0]==='u'&&clRows[i]&&(clConflict[i]||clMeta(i).rev!==clRows[i].rev)){clOver={[key]:1};clMsg='<span class="warn">'+(key[0]==='u'?'Bản trên mây sẽ bị thay bằng bản máy này':key[0]==='d'?(slotRaw(i)?'Nhân vật trên máy này ở Ô '+(i+1)+' sẽ bị thay bằng bản trên mây':'Tải bản trên mây về Ô '+(i+1)):'Xóa bản trên mây của Ô '+(i+1))+'. Bấm lần nữa để xác nhận.</span>';renderAcc();return}
  clOver={};clBusy=1;renderAcc();try{const r=await fn();clMsg=ok(r)}catch(err){clMsg='<span class="warn">'+esc(clErr(err))+'</span>'}clBusy=0;renderAcc();clBadge();try{if(mode==='title')showTitle()}catch(err){}};
 if(b.dataset.up!=null){const i=+b.dataset.up;run('u'+i,i,()=>{if(i===SLOT&&mode!=='title'&&S)save();return clPush(i,1)},()=>'✓ Đã đẩy Ô '+(i+1)+' lên mây.');return}
 if(b.dataset.dn!=null){const i=+b.dataset.dn;if(!slotRaw(i))clOver['d'+i]=1;run('d'+i,i,()=>clPull(i),s=>'✓ Đã tải <b>'+esc(s.name)+'</b> (cấp '+s.lv+') về Ô '+(i+1)+'.');return}
 if(b.dataset.rm!=null){const i=+b.dataset.rm;run('r'+i,i,()=>clDel(i),()=>'Đã xóa bản trên mây của Ô '+(i+1)+'.');return}});
if(typeof XMAP!=='undefined')XMAP.accw='[data-a=close]';

// nút ☁ trên sảnh + trong bảng Sao lưu
const _lbRenderC=lbRender;
function clBtn(){const t=document.querySelector('#lobby .lb-tools');if(t&&!t.querySelector('[data-l=acc]'))t.insertAdjacentHTML('afterbegin','<button data-l="acc" title="Tài khoản · lưu mây"><i>☁</i><span>Tài khoản</span></button>');clBadge()}
lbRender=function(){_lbRenderC();clBtn()};clBtn();
document.querySelector('#lobby')&&document.querySelector('#lobby').addEventListener('click',e=>{const b=e.target.closest('[data-l=acc]');if(b){e.stopImmediatePropagation();sfx('ui');openAcc()}},true);
// đã từng đăng nhập trên máy này → nạp sẵn để tự đồng bộ
if(CL_CFG&&(()=>{try{return!!localStorage.getItem(CL_AUTH)}catch(e){return false}})())clLoad().then(c=>c&&c.auth.getSession().then(({data})=>{const u=data&&data.session&&data.session.user;if(u&&!clUser){clUser=u;clSyncAll()}}));
{const st=document.createElement('style');st.textContent=`#accw{z-index:92}
.accp{width:min(760px,calc(100cqw - 20px));max-height:calc(100cqh - 16px);overflow:hidden!important;padding:12px 16px 10px;text-align:left;display:flex;flex-direction:column;gap:8px}
.acc-off{text-align:center;padding:10px}.acc-off b{font-size:17px;color:#ffd27a}.acc-off p{font-size:13px!important;color:#cfe0f0!important;margin:8px 0 12px!important}
.acc-tabs{display:flex;gap:6px}.acc-tabs button{flex:1;height:34px;border-radius:10px;border:1px solid #33405e;background:#141b2c;color:#9fb3c9;font:700 14px 'Be Vietnam Pro';cursor:pointer}.acc-tabs button.on{border-color:#ffb13d;color:#fff;background:#2a2230}
.acc-f{display:flex;flex-direction:column;gap:6px}.acc-f input{height:36px;border-radius:10px;border:1px solid #5a6b8a;background:#0b1222;color:#fff;font:14px 'Be Vietnam Pro';padding:0 10px;box-sizing:border-box}.acc-f input:focus{outline:none;border-color:#ffb13d}.acc-f .gbtn{margin-top:2px}
.acc-note{font-size:12px!important;color:#9fb3c9!important;margin:0!important}
.acc-me{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:14px;color:#fff}.acc-me small{color:#9fb3c9;font-size:12px}.acc-st{font-size:12px;color:#8fe3a8}
.acc-rows{display:flex;flex-direction:column;gap:6px;min-height:0;flex-shrink:0}
.acc-row{display:grid;grid-template-columns:40px 1fr 26px 1fr auto;align-items:center;gap:8px;padding:6px 10px;border-radius:12px;background:#141b2c;border:1px solid #33405e}.acc-row.cf{border-color:#ff9a8a}
.acc-row>b{color:#ffd27a;font-size:14px}.acc-side{display:flex;flex-direction:column;min-width:0}.acc-side small{font-size:10px;letter-spacing:.12em;color:#7f93ad}.acc-side span{font-size:13px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.acc-side em{font-style:normal;font-size:11px;color:#9fb3c9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.acc-side .dim{color:#5a6b8a}
.acc-mid i{font-style:normal;font-size:16px;color:#7f93ad}.acc-mid .ok{color:#8fe3a8}.acc-mid .bad{color:#ff9a8a}
.acc-bt{display:flex;gap:6px}.acc-bt .sbtn{min-height:30px;padding:3px 10px;font-size:13px;white-space:nowrap}
.acc-foot{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.acc-foot .sbtn{min-height:30px;padding:3px 12px;font-size:13px}.acc-auto{flex:1;font-size:13px;color:#cfe0f0;display:flex;align-items:center;gap:6px}
.acc-tabs button{font-size:13px}
.acc-warn{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:10px;background:#3a2410;border:1px solid #ffb13d88;font-size:13px;color:#ffe3b0}.acc-warn .sbtn{margin-left:auto;min-height:28px;padding:2px 12px;font-size:13px}
.acc-bt .ic{padding:3px 8px!important}
.acc-sub{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.acc-sub b{font-size:16px;color:#ffd27a}.acc-sub small{flex-basis:100%;font-size:12px;color:#9fb3c9}.acc-sub .sbtn{min-height:30px;padding:3px 12px;font-size:13px}
.acc-hist{display:grid;grid-template-columns:1fr 1fr;gap:6px;max-height:min(260px,calc(100cqh - 190px));overflow-y:auto;padding-right:4px;scrollbar-width:thin;scrollbar-color:#ffb13d55 transparent}
.acc-h{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:10px;background:#141b2c;border:1px solid #33405e}.acc-h div{flex:1;min-width:0;display:flex;flex-direction:column}.acc-h span{font-size:13px;color:#fff}.acc-h em{font-style:normal;font-size:11px;color:#9fb3c9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.acc-h .sbtn{min-height:28px;padding:2px 10px;font-size:12px}
.acc-hist .dim,.acc-box .dim{grid-column:1/-1;font-size:13px!important;color:#7f93ad!important;margin:6px 0!important}
.acc-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}.acc-box{display:flex;flex-direction:column;gap:6px;padding:8px 10px;border-radius:12px;background:#141b2c;border:1px solid #33405e}
.acc-box h4{margin:0!important;font-size:13px!important;color:#ffd27a!important;letter-spacing:.06em}.acc-box p{margin:0!important;font-size:12px!important;color:#cfe0f0!important}.acc-box input{height:32px;border-radius:9px;border:1px solid #5a6b8a;background:#0b1222;color:#fff;font:13px 'Be Vietnam Pro';padding:0 10px}
.acc-box .sbtn{min-height:30px;padding:3px 12px;font-size:13px;align-self:flex-start}.acc-box .dng{border-color:#ff9a8a!important;color:#ffb8ab!important}
.acc-code{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:4px 0}.acc-code small{font-size:11px;letter-spacing:.2em;color:#9fb3c9}
.acc-code .cv{font:800 clamp(24px,4.4cqw,40px)/1.1 ui-monospace,Menlo,monospace;letter-spacing:.08em;color:#ffe08a;padding:8px 18px;border-radius:12px;background:#0b1222;border:1px dashed #ffb13d;user-select:all;-webkit-user-select:all}
.acc-code p{font-size:13px!important;color:#cfe0f0!important;margin:2px 0!important;max-width:560px}.acc-foot.c{justify-content:center}
@container (max-width:600px){.acc-hist,.acc-grid{grid-template-columns:1fr}}
.lb-tools button.on{border-color:#8fe3a8;color:#d9ffe5}.lb-tools button.cf{border-color:#ff9a8a}
@container (max-width:600px){.acc-row{grid-template-columns:34px 1fr 1fr;row-gap:4px}.acc-mid{display:none}.acc-bt{grid-column:1/-1;justify-content:flex-end}}
@container (max-height:420px){.accp{gap:5px;padding:8px 12px 6px}.accp .bkh small,.acc-me small,.acc-sub small,.acc-side small,.lg{display:none}.acc-note{display:none}.acc-side em{display:none}
 .acc-row{padding:2px 8px}.acc-bt .sbtn,.acc-foot .sbtn,.acc-warn .sbtn,.acc-sub .sbtn,.acc-box .sbtn{min-height:26px;padding:1px 10px;font-size:12px}.acc-warn{padding:3px 8px;font-size:12px}
 .acc-box{padding:6px 8px;gap:4px}.acc-box input{height:28px}.acc-f input{height:32px}.acc-code p{font-size:12px!important}.acc-hist{max-height:calc(100cqh - 130px)}}`;document.head.appendChild(st)}

// ----- Bảng xếp hạng -----
const rkw=document.createElement('div');rkw.id='rkw';rkw.className='ly ov';rkw.hidden=true;document.querySelector('#title').parentNode.appendChild(rkw);
const RK={tw:{n:'Tháp Vô Tận',u:v=>'Tầng '+v.score,ic:'♜'},cyc:{n:'Chu Kỳ',u:v=>'Chu Kỳ '+(typeof ROMAN!=='undefined'&&ROMAN[v.score]||v.score)+' · '+v.score2+' trùm',ic:'∞'},lv:{n:'Cấp',u:v=>'Cấp '+v.score,ic:'★'}};
let rkKind='tw',rkData={},rkMsg='',rkBusy=0;
function renderRk(){const L=rkData[rkKind];const me=L&&L.filter((r,j)=>r.me&&j>=50),anyMe=L&&L.some(r=>r.me);const top=L&&L.filter((r,j)=>j<50);
 const row=r=>`<div class="rk-r ${r.me?'me':''} ${r.rnk<=3?'t'+r.rnk:''}"><b>${r.rnk<=3?['','🥇','🥈','🥉'][r.rnk]:r.rnk}</b><span>${esc(r.name)}</span><em>${esc(CLASSES[r.cls]?CLASSES[r.cls].n:r.cls)} · Cấp ${r.lv}</em><i>${RK[rkKind].u(r)}</i></div>`;
 rkw.innerHTML=`<div class="panel rkp"><div class="bkh"><h2>🏆 Bảng xếp hạng</h2><small>${clUser?'Điểm được cập nhật mỗi lần lưu mây':'Đăng nhập (☁ Tài khoản) để có tên trên bảng'}</small></div>
 <div class="acc-tabs">${Object.keys(RK).map(k=>`<button class="${rkKind===k?'on':''}" data-rk="${k}">${RK[k].ic} ${RK[k].n}</button>`).join('')}</div>
 <div class="rk-l rail-y">${!CL_CFG?'<p class="dim">Bản game này chưa gắn máy chủ.</p>':rkBusy&&!L?'<p class="dim">Đang tải…</p>':!L?'':top.length?top.map(row).join(''):'<p class="dim">Chưa có ai trên bảng này. Hãy là người đầu tiên!</p>'}</div>
 ${me&&me.length?`<div class="rk-me">${me.map(row).join('')}</div>`:clUser&&L&&!anyMe?'<div class="rk-me"><p class="dim">Nhân vật của bạn chưa có điểm ở bảng này.</p></div>':''}
 <p class="bkmsg">${rkMsg}</p><button data-a="close" hidden></button></div>`}
async function rkLoad(k){rkBusy=1;rkMsg='';renderRk();try{await clLoad();if(!sb)throw new Error('Failed to fetch');if(clUser&&!clBusy)await clAuto(1);
 const{data,error}=await sb.rpc('hd_top',{p_kind:k,p_limit:50});if(error)throw error;rkData[k]=data||[]}catch(e){rkMsg='<span class="warn">'+esc(/hd_top|Could not find/i.test(e&&e.message)?'Máy chủ chưa có bảng xếp hạng (cần chạy hd-setup-3.sql).':clErr(e))+'</span>'}rkBusy=0;if(!rkw.hidden)renderRk()}
async function openRank(){rkw.hidden=false;sfx('ui');rkData={};renderRk();if(CL_CFG){if(!sb){await clLoad();if(sb){const{data}=await sb.auth.getSession();clUser=data&&data.session&&data.session.user||null}}rkLoad(rkKind)}}
rkw.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.a==='close'){rkw.hidden=true;return}if(b.dataset.rk){sfx('ui');rkKind=b.dataset.rk;renderRk();if(!rkData[rkKind])rkLoad(rkKind)}});
if(typeof XMAP!=='undefined')XMAP.rkw='[data-a=close]';
// nút 🏆: sảnh + bảng Thử Thách
function rkBtn(){const t=document.querySelector('#lobby .lb-tools');if(t&&!t.querySelector('[data-l=rank]')){const a=t.querySelector('[data-l=acc]');(a||t.firstChild).insertAdjacentHTML(a?'afterend':'beforebegin','<button data-l="rank" title="Bảng xếp hạng"><i>🏆</i><span>Xếp hạng</span></button>')}}
{const _lr=lbRender;lbRender=function(){_lr();rkBtn()};rkBtn()}
document.querySelector('#lobby')&&document.querySelector('#lobby').addEventListener('click',e=>{if(e.target.closest('[data-l=rank]')){e.stopImmediatePropagation();openRank()}},true);
if(typeof pgPanel==='function'){const _pp=pgPanel;pgPanel=function(){return'<div class="pgb" style="justify-content:flex-end;margin-bottom:6px"><button class="sbtn" data-rank="1">🏆 Bảng xếp hạng</button></div>'+_pp()};if(typeof EXTRA_P!=='undefined'&&EXTRA_P.pg)EXTRA_P.pg=pgPanel}
document.addEventListener('click',e=>{if(e.target.closest('[data-rank]')){e.stopPropagation();openRank()}},true);
{const st=document.createElement('style');st.textContent=`#rkw{z-index:93}
.rkp{width:min(640px,calc(100cqw - 20px));max-height:calc(100cqh - 16px);overflow:hidden!important;padding:12px 16px 10px;text-align:left;display:flex;flex-direction:column;gap:8px}
.rk-l{display:flex;flex-direction:column;gap:4px;min-height:0;flex:1;overflow-y:auto;padding-right:4px;scrollbar-width:thin;scrollbar-color:#ffb13d55 transparent}
.rk-r{display:grid;grid-template-columns:38px minmax(0,1fr) auto;grid-template-rows:auto auto;column-gap:10px;align-items:center;padding:5px 10px;border-radius:10px;background:#141b2c;border:1px solid #2a3550}
.rk-r b{grid-row:1/3;font:800 16px 'Baloo 2';color:#9fb3c9;text-align:center}.rk-r span{font-size:14px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rk-r em{grid-column:2;font-style:normal;font-size:11px;color:#8ea0b8}
.rk-r i{grid-row:1/3;grid-column:3;font-style:normal;font:700 13px 'Be Vietnam Pro';color:#ffd27a;white-space:nowrap}
.rk-r.t1{border-color:#ffd16699;background:linear-gradient(90deg,#3a2c10,#141b2c)}.rk-r.t2{border-color:#cfd8e688}.rk-r.t3{border-color:#d08a5a88}.rk-r b:is(.t1 *,.t2 *,.t3 *){font-size:20px}
.rk-r.me{border-color:#8fe3a8;box-shadow:0 0 0 1px #8fe3a855 inset}.rk-me{display:flex;flex-direction:column;gap:4px;border-top:1px dashed #33405e;padding-top:6px}
.rkp .dim{font-size:13px!important;color:#7f93ad!important;margin:8px 0!important;text-align:center}
@container (max-height:420px){.rkp{gap:5px;padding:8px 12px 6px}.rkp .bkh small{display:none}.rk-r{padding:3px 8px}.rk-r em{display:none}}`;document.head.appendChild(st)}
