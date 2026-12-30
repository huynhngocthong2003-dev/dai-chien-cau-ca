'use strict';
// ================= GIAI ĐOẠN 3: tài khoản, lưu đám mây, bảng xếp hạng, nhiệm vụ nhóm theo tuần =================
// Cần chạy sql/deepdiver_online.sql một lần trong Supabase. Chỉ dùng khóa công khai (publishable) có sẵn trong net.js.
const CL={sb:null,user:null,msg:'',busy:0,dirty:0,lastPush:-999,pushAt:null,conflict:null,top:{},topK:'best',topT:{},wk:null,wkT:-999,ready:null};
function clSb(){if(CL.sb)return CL.sb;
 // chạy trong Vườn Quê: dùng chung phiên đăng nhập của Vườn Quê (cùng trang), khỏi đăng nhập lại
 let P=null;try{if(window.parent!==window&&typeof window.parent.vqVeLang==='function'&&typeof window.parent.vqNet==='function'){const N=window.parent.vqNet();if(N&&N.sb)P=N}}catch(e){}
 if(P){CL.sb=P.sb;CL.emb=1;if(P.user){CL.user=P.user;setTimeout(clPull,0)}const{data}=CL.sb.auth.onAuthStateChange((ev,ses)=>{try{const u=ses&&ses.user||null,was=CL.user&&CL.user.id;CL.user=u;if(u&&u.id!==was)clPull();if(ui.k==='room')ui.draw()}catch(e){}});CL.unsub=data&&data.subscription;return CL.sb}
 if(!window.supabase)return null;
 CL.sb=window.supabase.createClient(NET_CFG.url,NET_CFG.key,{auth:{persistSession:true,storageKey:'dd_auth',autoRefreshToken:true}});
 CL.sb.auth.onAuthStateChange((ev,ses)=>{const u=ses&&ses.user||null,was=CL.user&&CL.user.id;CL.user=u;if(u&&u.id!==was)clPull();if(ui.k==='room')ui.draw()});return CL.sb}
const weekKey=()=>'W'+Math.floor((Date.now()/864e5+3)/7),WK_GOAL=3000,WK_TIER=[[.25,600],[.5,1500],[1,4000]];
const clErr=e=>{const s=String(e&&e.message||e);return /does not exist|schema cache|Could not find/i.test(s)?'Máy chủ chưa bật tính năng này (cần chạy sql/deepdiver_online.sql).':/Invalid login/i.test(s)?'Sai email hoặc mật khẩu.':/registered/i.test(s)?'Email này đã có tài khoản, hãy đăng nhập.':/Email not confirmed/i.test(s)?'Email chưa xác nhận. Mở thư để xác nhận rồi đăng nhập.':'Lỗi: '+s.slice(0,80)};
const isEmpty=d=>!d||!((d.xp|0)>0||(d.sold||0)>0||(d.best|0)>0),research=()=>Object.values(S.codex).reduce((a,c)=>a+Math.min(3,c.scan||0),0);
const sumOf=d=>d?{lv:typeof lvOf==='function'?lvOf(d.xp||0):0,xp:d.xp||0,money:d.money||0,best:d.best||0,logs:(d.logs||[]).length}:null;
// ---- đăng nhập ----
async function clAuth(a){const sb=clSb();if(!sb){CL.msg='Không tải được thư viện mạng.';return ui.draw()}
 if(a==='out'){await sb.auth.signOut().catch(()=>{});CL.user=null;CL.conflict=null;CL.msg='Đã đăng xuất.';return ui.draw()}
 const em=($('#cem').value||'').trim(),pw=$('#cpw').value||'';
 if(!/^\S+@\S+\.\S+$/.test(em)||pw.length<6){CL.msg='Nhập email hợp lệ và mật khẩu từ 6 ký tự.';return ui.draw()}
 CL.busy=1;CL.msg='';ui.draw();
 try{const r=a==='in'?await sb.auth.signInWithPassword({email:em,password:pw}):await sb.auth.signUp({email:em,password:pw,options:{data:{display_name:S.name}}});if(r.error)throw r.error;
  if(a==='up'&&!r.data.session)CL.msg='Đã tạo tài khoản. Mở email để xác nhận rồi đăng nhập.';else{CL.user=r.data.user;CL.msg='Đăng nhập thành công.'}}
 catch(e){CL.msg=clErr(e)}CL.busy=0;ui.draw()}
// ---- lưu đám mây: so bản trên mạng với bản trên máy khi đăng nhập ----
async function clPull(){const sb=clSb();if(!sb||!CL.user)return;try{const{data,error}=await sb.from('dd_save').select('data,updated_at').eq('uid',CL.user.id).maybeSingle();if(error)throw error;
  const c=data&&data.data,same=c&&c.xp===S.xp&&c.money===S.money&&c.best===S.best;
  if(!c||same||isEmpty(c)){CL.ready=1;if(!same&&!isEmpty(S))clPush(1);return}
  if(isEmpty(S)){clUse('cloud',c);return}
  CL.conflict={cloud:c,at:data.updated_at};toast('Có bản lưu trên mạng khác máy này. Mở Phòng > Tài khoản để chọn.');if(ui.k==='room')ui.draw()}catch(e){CL.msg=clErr(e);CL.ready=0;if(ui.k==='room')ui.draw()}}
function clUse(which,c){if(which==='cloud'){c=c||CL.conflict.cloud;CL.noSave=1;localStorage.setItem(SAVE_KEY,JSON.stringify(c));CL.conflict=null;if(CL.emb){try{history.replaceState(null,'',location.pathname+location.search+'#ra-khoi')}catch(e){}}location.reload()}else{CL.conflict=null;CL.ready=1;clPush(1)}}
async function clPush(force){const sb=clSb();if(!sb||!CL.user||CL.conflict||!CL.ready)return;if(!force&&G.t-CL.lastPush<20)return;CL.lastPush=G.t;CL.dirty=0;
 try{S.bag=D?D.bag:S.bag;const nm=(S.name||'Thợ lặn').slice(0,24);
  const r1=await sb.from('dd_save').upsert({uid:CL.user.id,data:S,name:nm,money:Math.round(S.money),xp:S.xp|0,best:S.best|0});if(r1.error)throw r1.error;
  const r2=await sb.from('dd_stats').upsert({uid:CL.user.id,name:nm,best:Math.min(160,S.best|0),research:Math.min(400,research()),sold:Math.min(2e9,Math.round(S.sold||0)),logs:Math.min(8,(S.logs||[]).length),ending:!!S.ending});if(r2.error)throw r2.error;
  CL.pushAt=new Date();if(ui.k==='room'&&ui.tab===1)ui.draw()}catch(e){CL.msg=clErr(e);if(ui.k==='room')ui.draw()}}
// ---- nhiệm vụ nhóm: đếm sinh vật bắt được, gửi khi về căn cứ ----
async function clWeek(send){const sb=clSb();if(!sb)return;const w=weekKey();if(!S.wk||S.wk.w!==w)S.wk={w,mine:0,got:[]};
 try{if(send&&CL.user&&S.wkPend>0){const k=Math.min(60,S.wkPend);const{data,error}=await sb.rpc('dd_week_add',{w,k});if(error)throw error;S.wkPend-=k;S.wk.mine+=k;save();return clWeek(0)}
  else{const{data,error}=await sb.rpc('dd_week_total',{w});if(error)throw error;const r=Array.isArray(data)?data[0]:data;CL.wk={total:+(r&&r.total||0),people:r&&r.people||0}}
  CL.wkT=G.t;if(ui.k==='room'&&ui.tab===3)ui.draw()}catch(e){CL.wk={err:clErr(e)};if(ui.k==='room'&&ui.tab===3)ui.draw()}}
function wkClaim(i){const t=WK_TIER[i];if(!t||!CL.wk||!(CL.wk.total>=t[0]*WK_GOAL)||!S.wk||!(S.wk.mine>0)||S.wk.got.includes(i))return;S.wk.got.push(i);S.money+=t[1];toast('Nhiệm vụ nhóm: nhận '+fmt(t[1])+' vàng.','lv');sfx('coin');save();ui.draw()}
async function clTop(k){const sb=clSb();if(!sb)return;CL.topK=k;try{const{data,error}=await sb.rpc('dd_top',{kind:k});if(error)throw error;CL.top[k]=data||[]}catch(e){CL.top[k]={err:clErr(e)}}CL.topT[k]=G.t;if(ui.k==='room'&&ui.tab===2)ui.draw()}
// móc vào lưu và nhiệm vụ có sẵn
{const _save=save;save=function(){if(CL.noSave)return;_save();CL.dirty=1}}
{const _ma=missAdd;missAdd=function(t,k,n=1){_ma(t,k,n);if(t==='catch'){S.wkPend=(S.wkPend||0)+n}}}
let _clAt=0;
function clTick(){if(!CL.user||G.title)return;const ab=atBase()||!!G.hall;
 if(CL.dirty&&(G.t-CL.lastPush>60||ab&&G.t-CL.lastPush>20))clPush();
 if(ab&&S.wkPend>0&&G.t-CL.wkT>21&&G.t-_clAt>21){_clAt=G.t;clWeek(1)}}
// khôi phục phiên đã đăng nhập (nếu có)
try{if(localStorage.getItem('dd_auth'))setTimeout(()=>{const sb=clSb();sb&&sb.auth.getSession().then(({data})=>{CL.user=data&&data.session&&data.session.user||null;if(CL.user)clPull()})},500)}catch(e){}
// ---- giao diện: các tab trong bảng Phòng ----
function acctRows(){if(!CL.user)return`<div class="row"><input id="cem" type="email" placeholder="Email" autocomplete="username" style="flex:1"><input id="cpw" type="password" placeholder="Mật khẩu" autocomplete="current-password" style="flex:1"></div>
 <div class="row"><button class="b" data-auth="in" ${CL.busy?'disabled':''}>Đăng nhập</button><button class="b alt" data-auth="up" ${CL.busy?'disabled':''}>Tạo tài khoản</button></div>
 <p class="dim">${CL.busy?'Đang kết nối...':CL.msg?esc(CL.msg):'Lưu tiến trình lên mạng để chơi tiếp trên máy khác và có tên trên bảng xếp hạng. Dùng chung tài khoản với Vườn Quê.'}</p>`;
 const nm=esc((CL.user.user_metadata&&CL.user.user_metadata.display_name)||S.name);
 if(CL.conflict){const a=sumOf(S),b=sumOf(CL.conflict.cloud),card=(t,s,k)=>`<div class="ms"><div class="mt"><b>${t}</b><span class="dim">${fmt(s.money)} vàng · sâu nhất ${s.best} m · ${s.logs}/8 nhật ký</span></div><button class="b" data-cuse="${k}">Dùng bản này</button></div>`;
  return`<p>Bản lưu trên mạng khác bản trên máy này. Chọn bản muốn giữ:</p><div class="grid g1">${card('Trên máy này',a,'local')}${card('Trên mạng',b,'cloud')}</div><p class="dim">Bản không chọn sẽ bị thay thế.</p>`}
 return`<div class="row"><span>Đã đăng nhập: <b>${nm}</b></span><button class="b alt" data-auth="out">Đăng xuất</button></div>
 <div class="row"><span>${CL.pushAt?'Đã lưu lên mạng lúc '+CL.pushAt.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'}):'Chưa lưu lên mạng'}</span><button class="b" data-cpush>Lưu ngay</button></div>
 <p class="dim">${CL.msg?esc(CL.msg):'Tự lưu khi về căn cứ và mỗi phút. Tên trên bảng xếp hạng là tên thợ lặn trong Cài đặt.'}</p>`}
function topRows(){const k=CL.topK,L=CL.top[k];if(!L||G.t-(CL.topT[k]||-99)>30)setTimeout(()=>clTop(k),0);
 const tb=[['best','Lặn sâu'],['research','Nghiên cứu'],['sold','Bán hàng']].map(([q,t])=>`<button class="b sm ${q===k?'':'alt'}" data-top="${q}">${t}</button>`).join('');
 let body;if(!L)body='<p class="dim">Đang tải...</p>';else if(L.err)body=`<p class="dim">${esc(L.err)}</p>`;else if(!L.length)body='<p class="dim">Chưa có ai. Đăng nhập và lặn để có tên đầu tiên.</p>';
 else body=`<div class="grid g2 lb">${L.slice(0,10).map((r,i)=>`<div class="ms ${r.me?'me':''}"><b class="rk">${i+1}</b><div class="mt"><span>${esc(r.name)}${r.ending?` <img class="hi" src="${uiIconURL('star')}" alt="">`:''}</span></div><em>${k==='best'?r.val+' m':fmt(r.val)}</em></div>`).join('')}</div>`;
 return`<div class="row zt">${tb}</div>${body}${CL.user?'':'<p class="dim">Đăng nhập ở tab Tài khoản để có tên trên bảng.</p>'}`}
function weekRows(){if(!CL.wk||G.t-CL.wkT>30)setTimeout(()=>clWeek(0),0);const w=CL.wk;
 if(!w)return'<p class="dim">Đang tải...</p>';if(w.err)return`<p class="dim">${esc(w.err)}</p>`;
 const f=Math.min(1,w.total/WK_GOAL),mine=S.wk&&S.wk.w===weekKey()?S.wk:{mine:0,got:[]};
 const tiers=WK_TIER.map(([p,r],i)=>{const ok=w.total>=p*WK_GOAL,got=mine.got.includes(i);return`<div class="ms ${got?'dn':''}"><div class="mt"><span>${Math.round(p*100)}%</span></div><em><img class="hi" src="${uiIconURL('coin')}" alt="">${fmt(r)}</em>${got?'<b class="stamp">XONG</b>':`<button class="b" data-wk="${i}" ${ok&&mine.mine>0?'':'disabled'}>Nhận</button>`}</div>`}).join('');
 return`<p>Cả cộng đồng cùng bắt <b>${fmt(WK_GOAL)}</b> sinh vật trong tuần này.</p><div class="pg big"><div style="width:${f*100}%"></div></div>
 <p class="dim">${fmt(w.total)}/${fmt(WK_GOAL)} · ${w.people} người góp · bạn góp ${fmt(mine.mine)}${S.wkPend?' (+'+S.wkPend+' chờ gửi khi về căn cứ)':''}</p><div class="grid g3">${tiers}</div>
 <p class="dim">${CL.user?'Góp ít nhất 1 con để nhận thưởng các mốc. Làm mới mỗi thứ Hai.':'Đăng nhập để góp sức và nhận thưởng.'}</p>`}
{const base=PANELS.room;PANELS.room=t=>{const tabs=['Phòng','Tài khoản','Xếp hạng','Nhóm'];if(t===0){const r=base();return[r[0],r[1],tabs]}
 return[['','Tài khoản','Bảng xếp hạng','Nhiệm vụ nhóm'][t],[0,acctRows,topRows,weekRows][t](),tabs]}}
// nút bấm trong bảng (bắt riêng để không phải sửa bộ xử lý chung)
document.addEventListener('click',e=>{const b=e.target.closest('#pn [data-auth],#pn [data-cuse],#pn [data-cpush],#pn [data-top],#pn [data-wk]');if(!b)return;const d=b.dataset;e.stopPropagation();sfx('ui');
 if(d.auth)clAuth(d.auth);else if(d.cuse)clUse(d.cuse);else if('cpush' in d){clPush(1)}else if(d.top){CL.topK=d.top;ui.draw()}else if(d.wk)wkClaim(+d.wk)},true);
// chạy trong Vườn Quê: nhận ngay phiên đăng nhập của Vườn Quê
try{if(window.parent!==window&&typeof window.parent.vqVeLang==='function')setTimeout(()=>{try{clSb()}catch(e){}},300)}catch(e){}
