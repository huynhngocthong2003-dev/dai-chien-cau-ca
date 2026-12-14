'use strict';
// ================= PHÁT HÀNH: số phiên bản, quên mật khẩu =================
const VQ_VER='1.0';
const VQ_REC=/type=recovery/.test(location.hash);
{const f=showTitle;showTitle=function(...a){const r=f.apply(this,a);const T=$('#title');if(!T.querySelector('.ver'))T.insertAdjacentHTML('beforeend',`<div class="ver">Bản ${VQ_VER}</div>`);return r}}
if(mode==='title')showTitle();
// quên mật khẩu: gửi thư đặt lại; bấm link trong thư sẽ mở lại game và hỏi mật khẩu mới
{const f=PANELS.net;PANELS.net=()=>{const r=f();if(!NET.sb)return r;
 if(NET.recover&&NET.user){return['Đặt mật khẩu mới',`${NET.msg?`<p class="nmsg">${esc(NET.msg)}</p>`:''}<div class="nf"><input id="npw2" type="password" placeholder="Mật khẩu mới (từ 6 ký tự)" autocomplete="new-password"></div><div class="row c"><button class="sb" data-newpw ${NET.busy?'disabled':''}>Lưu mật khẩu</button></div>`]}
 if(!NET.user)r[1]=r[1].replace('id="nem"',`id="nem" value="${esc(NET.em||'')}"`)+`<div class="row c"><button class="sb alt" data-forgot ${NET.busy?'disabled':''}>Quên mật khẩu?</button></div>`;return r}}
$('#pn').addEventListener('click',async e=>{if(PN!=='net')return;
 if(e.target.closest('[data-forgot]')){const em=(($('#nem')||{}).value||'').trim();if(!/^\S+@\S+\.\S+$/.test(em)){NET.msg='Nhập email ở ô trên rồi bấm Quên mật khẩu.';ui.draw();return}
  NET.busy=1;ui.draw();try{const{error}=await NET.sb.auth.resetPasswordForEmail(em,{redirectTo:location.origin+location.pathname});NET.msg=error?'Chưa gửi được: '+error.message:'Đã gửi thư đặt lại mật khẩu. Mở email và bấm vào link.'}catch(x){NET.msg='Lỗi mạng, thử lại.'}NET.busy=0;ui.draw();return}
 if(e.target.closest('[data-newpw]')){const pw=($('#npw2').value||'');if(pw.length<6){NET.msg='Mật khẩu từ 6 ký tự.';ui.draw();return}
  NET.busy=1;ui.draw();try{const{error}=await NET.sb.auth.updateUser({password:pw});if(error)NET.msg='Chưa đổi được: '+error.message;else{NET.recover=0;NET.msg='Đã đổi mật khẩu.'}}catch(x){NET.msg='Lỗi mạng, thử lại.'}NET.busy=0;ui.draw()}});
if(VQ_REC){NET.recover=1;netLoad().then(sb=>{if(!sb)return;sb.auth.onAuthStateChange(ev=>{if(ev==='PASSWORD_RECOVERY')NET.recover=1});
 const go=()=>{if(mode!=='play'){if(hasSave()&&loadGame())startPlay();else return setTimeout(go,500)}ui.open('net')};setTimeout(go,800)})}
$('#pn').addEventListener('input',e=>{if(e.target.id==='nem')NET.em=e.target.value});
// chơi khi mất mạng (chỉ khi game được mở trực tiếp trên https, không phải khung nhúng)
try{if('serviceWorker' in navigator&&location.protocol==='https:'&&window.top===window)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}catch(e){}
