'use strict';
// ================= AN TOÀN TRÒ CHUYỆN: lọc từ tục, chặn người chơi =================
// Lọc ở cả phía gửi và phía nhận (người dùng bản sửa đổi cũng không lọt được chữ bậy tới người khác).
const BADW=['địt','đụ','đù má','lồn','cặc','buồi','đĩ','đéo','đ[eé]o','đm','đmm','dm','dmm','đcm','dcm','đkm','dkm','vcl','vkl','vcc','clm','cmm','cmn','đjt','djt','dit me','dit con','du ma','loz','cac','buoi',
 'fuck\\w*','shit\\w*','bitch\\w*','dick','pussy','cunt'];
// chỉ so khớp nguyên từ; 'cac','buoi' không dấu chỉ khi đứng riêng sau chữ "con"/"thằng"... dễ nhầm nên giữ dạng có dấu là chính
const BADRE=new RegExp('(^|[^\\p{L}\\p{N}])('+BADW.filter(w=>!['cac','buoi'].includes(w)).join('|')+')(?=$|[^\\p{L}\\p{N}])','giu');
function vqClean(t){t=String(t||'').replace(/[\u0000-\u001f​-‏‪-‮]/g,'');return t.normalize('NFC').replace(BADRE,(m,a,w)=>a+'*'.repeat([...w].length))}
const VQN={};function vqName(n){n=String(n||'?').slice(0,24);return VQN[n]||(VQN[n]=vqClean(n)||'?')}
const vqMuted=id=>!!(id&&S&&S.mute&&S.mute.includes(id));
$('#pn').addEventListener('click',e=>{if(PN!=='chat')return;const m=e.target.closest('[data-chmute]');
 if(m){const id=m.dataset.chmute;if(NET.user&&id===NET.user.id)return;const n=m.textContent.replace(/:$/,'');
  ui.confirm('Chặn tin nhắn của '+n+'? Bạn sẽ không thấy lời họ nói nữa.',()=>{S.mute=S.mute||[];if(!S.mute.includes(id))S.mute.push(id);NET.chat=NET.chat.filter(c=>c[2]!==id);const P=NET.peers[id];if(P)P.sayT=0;save();toast('Đã chặn '+n+'.');ui.open('chat')});return}
 if(e.target.closest('[data-unmute]')){S.mute=[];save();toast('Đã bỏ chặn mọi người.');ui.draw()}});
