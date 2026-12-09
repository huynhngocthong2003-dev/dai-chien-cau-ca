// Tài khoản + lưu nhân vật lên mây (Supabase, bảng hd_saves – dùng chung tài khoản với các game khác cùng máy chủ).
// Bản lưu được nén bằng bkEncode (backup.js) rồi đẩy lên; mỗi ô có số phiên bản (rev) do máy chủ tăng để phát hiện xung đột giữa hai máy.
const CL_CFG=window.HD_ONLINE&&/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(String(window.HD_ONLINE.url||'').replace(/\/$/,''))&&window.HD_ONLINE.key?{url:window.HD_ONLINE.url.replace(/\/$/,''),key:window.HD_ONLINE.key}:null;
const CL_META='hd_cl_',CL_AUTH='hd_auth';
let sb=null,clUser=null,clRows={},clBusy=0,clMsg='',clTab='in',clOver={},clLoading=null,clConflict={},clLast=0;
const clMeta=i=>{try{return JSON.parse(localStorage.getItem(CL_META+i))||{}}catch(e){return{}}};
const clSetMeta=(i,m)=>{try{localStorage.setItem(CL_META+i,JSON.stringify(m))}catch(e){}};
const clDev=()=>{let d=localStorage.getItem('hd_dev');if(!d){d=(/Mobi|Android|iPhone/i.test(navigator.userAgent)?'Điện thoại ':'Máy tính ')+Math.random().toString(36).slice(2,6).toUpperCase();try{localStorage.setItem('hd_dev',d)}catch(e){}}return d};
function clLoad(){if(!CL_CFG)return Promise.resolve(null);if(sb)return Promise.resolve(sb);
 return clLoading||(clLoading=new Promise(res=>{const go=()=>{try{sb=window.supabase.createClient(CL_CFG.url,CL_CFG.key,{auth:{persistSession:true,autoRefreshToken:true,storageKey:CL_AUTH}});
  sb.auth.onAuthStateChange((ev,ses)=>{const u=ses&&ses.user||null;const was=clUser&&clUser.id;clUser=u;if(u&&u.id!==was)clSyncAll();if(!u){clRows={};clConflict={}}clRefresh()});res(sb)}catch(e){res(null)}};
  if(window.supabase&&window.supabase.createClient)return go();const s=document.createElement('script');s.src='js/vendor-supabase.js?v=1';s.onload=go;s.onerror=()=>{clLoading=null;res(null)};document.head.appendChild(s)}))}
function clErr(e){const m=String(e&&(e.message||e.error_description)||e||'');
 if(/Invalid login/i.test(m))return'Sai email hoặc mật khẩu.';if(/already registered|already been registered/i.test(m))return'Email này đã có tài khoản – hãy Đăng nhập.';
 if(/Email not confirmed/i.test(m))return'Email chưa được xác nhận. Mở hộp thư và bấm liên kết xác nhận.';if(/Password should be/i.test(m))return'Mật khẩu cần ít nhất 6 ký tự.';
 if(/hd_saves|relation|does not exist|schema cache/i.test(m))return'Máy chủ chưa có bảng lưu của Cổng Hừng Đông (cần chạy hd-setup.sql).';
 if(/Failed to fetch|NetworkError|network/i.test(m))return'Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.';if(/rate limit/i.test(m))return'Thao tác quá nhanh, đợi một lát rồi thử lại.';
 return m||'Có lỗi, thử lại sau.'}
async function clFetch(){const{data,error}=await sb.from('hd_saves').select('slot,name,cls,lv,rev,device,updated_at');if(error)throw error;clRows={};for(const r of data||[])clRows[r.slot]=r;return clRows}
async function clPush(i,force){const raw=slotRaw(i);if(!raw||!clUser)return false;const m=clMeta(i),h=bkHash(raw);const row=clRows[i];
 if(!force&&row&&m.rev!==row.rev){clConflict[i]=1;return false}
 const s=JSON.parse(raw),code=await bkEncode(raw);
 const{data,error}=await sb.from('hd_saves').upsert({user_id:clUser.id,slot:i,code,name:String(s.name||'').slice(0,24),cls:String(s.cls||'').slice(0,16),lv:Math.max(1,Math.min(999,s.lv|0||1)),device:clDev()},{onConflict:'user_id,slot'}).select('slot,name,cls,lv,rev,device,updated_at').single();
 if(error)throw error;clRows[i]=data;clSetMeta(i,{rev:data.rev,h});delete clConflict[i];clLast=Date.now();return true}
async function clPull(i){const{data,error}=await sb.from('hd_saves').select('code,rev,slot,name,cls,lv,device,updated_at').eq('slot',i).single();if(error)throw error;
 const json=await bkDecode(data.code);localStorage.setItem(slotKey(i),json);clSetMeta(i,{rev:data.rev,h:bkHash(json)});const{code,...row}=data;clRows[i]=row;delete clConflict[i];return JSON.parse(json)}
async function clDel(i){const{error}=await sb.from('hd_saves').delete().eq('slot',i);if(error)throw error;delete clRows[i];clSetMeta(i,{});delete clConflict[i]}
// Đồng bộ khi đăng nhập: ô trống → tải về; mây trống → đẩy lên; cùng phiên bản → đẩy nếu máy này có thay đổi; khác phiên bản → để người chơi chọn.
async function clSyncAll(){if(!clUser||clBusy)return;clBusy=1;clRefresh();let pulled=0;
 try{await clFetch();for(let i=0;i<SLOTS_N;i++){const raw=slotRaw(i),row=clRows[i],m=clMeta(i);
   if(!raw&&row){if(!(typeof mode!=='undefined'&&mode!=='title'&&i===SLOT)){await clPull(i);pulled++}}
   else if(raw&&!row)await clPush(i,1);
   else if(raw&&row){if(m.rev===row.rev){if(m.h!==bkHash(raw))await clPush(i)}else if(m.h===bkHash(raw)&&m.rev!=null&&!(typeof mode!=='undefined'&&mode!=='title'&&i===SLOT)){await clPull(i);pulled++}else clConflict[i]=1}}
  clMsg=Object.keys(clConflict).length?'<span class="warn">Có ô khác nhau giữa máy này và mây – chọn bản muốn giữ.</span>':'✓ Đã đồng bộ'+(pulled?' · tải về '+pulled+' nhân vật':'')+'.';
  if(pulled&&mode==='title'){try{showTitle()}catch(e){}}}
 catch(e){clMsg='<span class="warn">'+esc(clErr(e))+'</span>'}clBusy=0;clRefresh()}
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
 else if(!clUser)body=`<div class="acc-tabs"><button class="${clTab==='in'?'on':''}" data-c="tin">Đăng nhập</button><button class="${clTab==='up'?'on':''}" data-c="tup">Đăng ký</button></div>
  <form class="acc-f" autocomplete="on">${clTab==='up'?'<input id="acn" maxlength="16" placeholder="Tên hiển thị (2–16 ký tự)" autocomplete="nickname">':''}
  <input id="ace" type="email" placeholder="Email" autocomplete="email"><input id="acp" type="password" placeholder="Mật khẩu (ít nhất 6 ký tự)" autocomplete="${clTab==='up'?'new-password':'current-password'}">
  <button class="gbtn" data-c="${clTab==='up'?'signup':'signin'}" ${clBusy?'disabled':''}>${clBusy?'Đang xử lý…':clTab==='up'?'Tạo tài khoản':'Đăng nhập'}</button></form>
  <p class="acc-note">Đã có tài khoản của game câu cá / Đấu Trường Quả Cầu Anime? Đăng nhập luôn bằng tài khoản đó.<br>Sau khi đăng nhập, 3 nhân vật sẽ tự lưu lên mây – đổi máy chỉ cần đăng nhập lại.</p>`;
 else body=`<div class="acc-me"><span>👤 <b>${esc(clName())}</b> <small>${esc(clUser.email||'')}</small></span><span class="acc-st">${clBusy?'⟳ Đang đồng bộ…':clLast?'Lưu mây '+clAgo(clLast):''}</span></div>
  <div class="acc-rows">${[...Array(SLOTS_N)].map((_,i)=>{const s=slotData(i),r=clRows[i],cf=clConflict[i],m=clMeta(i),raw=slotRaw(i),same=raw&&r&&m.rev===r.rev&&m.h===bkHash(raw),busyIn=inGame&&i===SLOT;
   const cn=r?(CLASSES[r.cls]?CLASSES[r.cls].n:r.cls):'';
   return`<div class="acc-row ${cf?'cf':''}"><b>Ô ${i+1}</b>
   <div class="acc-side"><small>MÁY NÀY</small>${s?`<span>${esc(s.name)} · Cấp ${s.lv}</span>`:'<span class="dim">Trống</span>'}</div>
   <div class="acc-mid">${same?'<i class="ok">✓</i>':cf?'<i class="bad">≠</i>':'<i>⇄</i>'}</div>
   <div class="acc-side"><small>TRÊN MÂY</small>${r?`<span>${esc(r.name)} · Cấp ${r.lv}</span><em>${esc(cn)} · ${clAgo(r.updated_at)}${r.device&&r.device!==clDev()?' · '+esc(r.device):''}</em>`:'<span class="dim">Chưa có</span>'}</div>
   <div class="acc-bt">${s?`<button class="sbtn" data-up="${i}">${clOver['u'+i]?'Bấm lần nữa':'Đẩy lên'}</button>`:''}${r?`<button class="sbtn alt" data-dn="${i}" ${busyIn?'disabled title="Về sảnh để tải về ô đang chơi"':''}>${clOver['d'+i]?'Bấm lần nữa':'Tải về'}</button>`:''}${r&&!s?`<button class="sbtn alt" data-rm="${i}">${clOver['r'+i]?'Chắc chưa?':'Xóa mây'}</button>`:''}</div></div>`}).join('')}</div>
  <div class="acc-foot"><label class="acc-auto"><input type="checkbox" id="acauto" ${SET.cloudAuto!==false?'checked':''}> Tự lưu lên mây khi chơi</label><button class="sbtn alt" data-c="sync" ${clBusy?'disabled':''}>Đồng bộ lại</button><button class="sbtn alt" data-c="out">Đăng xuất</button></div>`;
 const keep={};accw.querySelectorAll('input[id]').forEach(x=>keep[x.id]=x.value);
 accw.innerHTML=`<div class="panel accp"><div class="bkh"><h2>Tài khoản</h2><small>Lưu nhân vật lên mây</small></div>${body}<p class="bkmsg">${clMsg}</p><button data-a="close" hidden></button></div>`;
 for(const k in keep){const x=accw.querySelector('#'+k);if(x&&x.type!=='checkbox')x.value=keep[k]}}
function clRefresh(){if(!accw.hidden)renderAcc();clBadge()}
function clBadge(){const b=document.querySelector('#lobby [data-l=acc]');if(!b)return;b.classList.toggle('on',!!clUser);b.classList.toggle('cf',!!Object.keys(clConflict).length);const sp=b.querySelector('span');if(sp)sp.textContent=clUser?clName().slice(0,12):'Tài khoản'}
async function openAcc(){clMsg='';clOver={};renderAcc();accw.hidden=false;if(CL_CFG&&!sb){clBusy=1;renderAcc();await clLoad();clBusy=0;if(!sb)clMsg='<span class="warn">Không tải được thư viện kết nối. Kiểm tra mạng.</span>';else{const{data}=await sb.auth.getSession();clUser=data&&data.session&&data.session.user||null}renderAcc()}
 else if(clUser&&!clBusy)clSyncAll()}
accw.addEventListener('submit',e=>e.preventDefault());
accw.addEventListener('change',e=>{if(e.target.id==='acauto'){SET.cloudAuto=e.target.checked;saveSet()}});
accw.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||b.disabled)return;e.preventDefault();sfx('ui');
 if(b.dataset.a==='close'){accw.hidden=true;return}
 const c=b.dataset.c,v=id=>(accw.querySelector('#'+id)||{}).value||'';
 if(c==='bk'){accw.hidden=true;openBk();return}
 if(c==='tin'||c==='tup'){clTab=c==='tin'?'in':'up';clMsg='';renderAcc();return}
 if(c==='signin'||c==='signup'){const em=v('ace').trim(),pw=v('acp'),nm=v('acn').trim();
  if(!/^\S+@\S+\.\S+$/.test(em)){clMsg='<span class="warn">Email chưa đúng.</span>';renderAcc();return}
  if(pw.length<6){clMsg='<span class="warn">Mật khẩu cần ít nhất 6 ký tự.</span>';renderAcc();return}
  if(c==='signup'&&(nm.length<2||nm.length>16)){clMsg='<span class="warn">Tên hiển thị cần 2–16 ký tự.</span>';renderAcc();return}
  clBusy=1;clMsg='';renderAcc();try{await clLoad();if(!sb)throw new Error('Failed to fetch');
   const r=c==='signin'?await sb.auth.signInWithPassword({email:em,password:pw}):await sb.auth.signUp({email:em,password:pw,options:{data:{display_name:nm}}});
   if(r.error)throw r.error;clBusy=0;
   if(!r.data.session){clMsg='✓ Đã tạo tài khoản. Mở email <b>'+esc(em)+'</b> và bấm liên kết xác nhận, rồi quay lại Đăng nhập.';clTab='in'}
   else{clUser=r.data.session.user;clMsg='✓ Xin chào '+esc(clName())+'!';sfx('ting');await clSyncAll();return}}
  catch(err){clBusy=0;clMsg='<span class="warn">'+esc(clErr(err))+'</span>'}renderAcc();return}
 if(c==='out'){try{await sb.auth.signOut()}catch(err){}clUser=null;clRows={};clConflict={};clMsg='Đã đăng xuất. Nhân vật vẫn còn trên máy này.';renderAcc();clBadge();return}
 if(c==='sync'){clSyncAll();return}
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
.acc-rows{display:flex;flex-direction:column;gap:6px;min-height:0}
.acc-row{display:grid;grid-template-columns:40px 1fr 26px 1fr auto;align-items:center;gap:8px;padding:6px 10px;border-radius:12px;background:#141b2c;border:1px solid #33405e}.acc-row.cf{border-color:#ff9a8a}
.acc-row>b{color:#ffd27a;font-size:14px}.acc-side{display:flex;flex-direction:column;min-width:0}.acc-side small{font-size:10px;letter-spacing:.12em;color:#7f93ad}.acc-side span{font-size:13px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.acc-side em{font-style:normal;font-size:11px;color:#9fb3c9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.acc-side .dim{color:#5a6b8a}
.acc-mid i{font-style:normal;font-size:16px;color:#7f93ad}.acc-mid .ok{color:#8fe3a8}.acc-mid .bad{color:#ff9a8a}
.acc-bt{display:flex;gap:6px}.acc-bt .sbtn{min-height:30px;padding:3px 10px;font-size:13px;white-space:nowrap}
.acc-foot{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.acc-foot .sbtn{min-height:30px;padding:3px 12px;font-size:13px}.acc-auto{flex:1;font-size:13px;color:#cfe0f0;display:flex;align-items:center;gap:6px}
.lb-tools button.on{border-color:#8fe3a8;color:#d9ffe5}.lb-tools button.cf{border-color:#ff9a8a}
@container (max-width:600px){.acc-row{grid-template-columns:34px 1fr 1fr;row-gap:4px}.acc-mid{display:none}.acc-bt{grid-column:1/-1;justify-content:flex-end}}
@container (max-height:360px){.acc-note{display:none}.acc-side em{display:none}.acc-row{padding:4px 8px}}`;document.head.appendChild(st)}
