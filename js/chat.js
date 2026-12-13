'use strict';
// ================= CHAT TỰ DO =================
// Gõ câu bất kỳ (tối đa 80 ký tự) trong bảng 👥 Chơi chung → hiện bong bóng trên đầu bạn ở máy những người cùng vùng,
// và gửi cho cả tổ đội nếu họ đang ở vùng khác. Có lọc từ tục, chống gửi dồn (1 câu / 1,5 giây), nhật ký 4 câu gần nhất.
const CH_MAX=80,CH_GAP=1500,CH_LOG=[];let chLast=0;
const CH_BAD=['địt','đụ','lồn','buồi','cặc','đéo','đĩ','đmm','đm','dmm','đcm','dcm','vcl','vkl','clm','cmm','fuck','shit','bitch'];
const chEscRe=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const CH_RE=new RegExp('(^|[^\\p{L}])('+CH_BAD.map(chEscRe).join('|')+')(?=$|[^\\p{L}])','giu');
function chClean(t){t=String(t==null?'':t).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e]/g,' ').replace(/\s+/g,' ').trim().slice(0,CH_MAX);
 return t.replace(CH_RE,(m,a,w)=>a+'*'.repeat([...w].length))}
const chShort=t=>[...t].length>42?[...t].slice(0,40).join('')+'…':t;
function chLog(n,t,k){const now=Date.now();if(CH_LOG.some(e=>e.n===n&&e.t===t&&now-e.at<4000))return;CH_LOG.push({n,t,k:k||'',at:now});if(CH_LOG.length>30)CH_LOG.shift();chLogR()}
function chLogR(){const el=mpw&&mpw.querySelector('.mpc-log');if(el)el.innerHTML=chLogH()}
const chLogH=()=>CH_LOG.slice(-4).map(e=>`<div class="${e.k}"><b>${esc(e.n)}:</b> ${esc(e.t)}</div>`).join('')||'<div class="dim">Chưa có tin nhắn. Chào mọi người một câu đi!</div>';
// nhận
function mpGotMsg(q,party){if(!q||typeof q.id!=='string'||q.id===MP.pid)return;const t=chClean(q.t);if(!t)return;
 if(party){const m=MP.party&&MP.party.mem[q.id];if(!m||m.r===REG.id)return;ui.sys('<b>Tổ · '+esc(m.n)+'</b>',esc(t));chLog(m.n,t,'pt');return}
 const o=MP.others.get(q.id);if(!o)return;o.chat=chShort(t);o.chatT=performance.now();chLog(o.n||'?',t)}
// gửi
function chSend(raw){const t=chClean(raw);if(!t)return false;const now=Date.now();if(now-chLast<CH_GAP){callout('Gửi chậm lại chút nhé','#ffb0a0');return false}chLast=now;
 const pl={id:MP.pid,t};try{if(MP.ch&&MP.ok)MP.ch.send({type:'broadcast',event:'m',payload:pl}).catch(()=>{})}catch(e){}try{if(MP.pch)MP.pch.send({type:'broadcast',event:'m',payload:pl}).catch(()=>{})}catch(e){}
 if(P&&mode!=='title')callout(chShort(t),'#ffffff');chLog(S?S.name:'Bạn',t,'me');chReact(t);return true}
// những người đang đứng gần (nhóm 10 tài khoản kia) có thể đáp lại
const CH_RX=[[/\b(ch[aà]o|hi|hello|h[eê]? ?l[oô]|alo|xin ch[aà]o)\b/iu,['Chào bồ!','Hế lô 👋','Chào nha!','Hi bồ!']],
 [/\b(team|t[oổ] ?đ[oộ]i|pt|party|đi chung|r[uủ])\b/iu,['Mời tui đi, tui vô liền!','Bấm mời tổ đội đi bồ.','Còn slot hông?']],
 [/\b(tr[uù]m|boss)\b/iu,['Trùm nào? Tui theo!','Đánh trùm thì réo tui nha!','Trùm khu này dễ mà.']],
 [/\b(c[aả]m [oơ]n|thank|tks|thanks)\b/iu,['Có gì đâu 😄','Ok bồ!','Hông có chi!']],
 [/\b(bye|t[aạ]m bi[eệ]t|pp|off)\b/iu,['Bye bồ!','Mai gặp nha!','pp 👋']],
 [/\?\s*$/u,['Hả?','Tui cũng không biết nữa 😅','Hỏi khó dữ…','Chắc vậy á.']]];
const CH_ANY=['haha','Ok bồ','👍','Chuẩn luôn','Lol','Thiệt hả?','😂'];
function chReact(t){if(!G||!G.av||!P||mode==='title')return;const near=G.av.filter(o=>o.st!=='off'&&(avParty.includes(o.id)||Dd(o,P)<650));if(!near.length)return;
 const hit=CH_RX.find(([re])=>re.test(t));if(!hit&&Math.random()>.35)return;
 const o=near[Math.floor(Math.random()*near.length)];setTimeout(()=>{if(!G.av.includes(o))return;avSay(o,avPick(hit?hit[1]:CH_ANY),1)},rand(1400,4200))}
// lời của 10 tài khoản kia đứng gần cũng vào nhật ký như tin nhắn
{const _s=avSay;avSay=function(o,t,f){const c0=o&&o.chatT;_s.apply(this,arguments);try{if(o&&o.chatT!==c0&&o.chat&&P&&Dd(o,P)<700&&(typeof mpOnline!=='function'||mpOnline()))chLog(AVM[o.id].n,o.chat)}catch(e){}}}
// ô nhập trong bảng 👥 (giữ nguyên chữ đang gõ khi bảng tự làm mới)
{const st=document.createElement('style');st.textContent=`.mpc{display:grid;gap:5px;margin-top:6px}.mpc-log{font-size:12px;line-height:1.35;max-height:72px;overflow:hidden;background:#0d0820aa;border-radius:8px;padding:4px 8px}
.mpc-log b{color:#cfc4ff}.mpc-log .me b{color:#8fe3a8}.mpc-log .pt b{color:#ffd27a}.mpc-row{display:flex;gap:6px}.mpc-row input{flex:1;min-width:0;font:inherit;font-size:14px;padding:6px 10px;border-radius:9px;border:1px solid #ffffff33;background:#140d26;color:#fff}`;document.head.appendChild(st)}
if(typeof mpPanel==='function'){const _p=mpPanel;mpPanel=function(){const old=mpw.querySelector('#mpcin'),v=old?old.value:'',fo=old&&document.activeElement===old,ss=old?old.selectionStart:0;
 _p.apply(this,arguments);try{const qc=mpw.querySelector('.mp-chat');if(!qc)return;
  qc.insertAdjacentHTML('afterend',`<div class="mpc"><div class="mpc-log">${chLogH()}</div><div class="mpc-row"><input id="mpcin" maxlength="${CH_MAX}" placeholder="Nhập tin nhắn…" autocomplete="off" enterkeyhint="send"><button class="sbtn" data-mpc="1">Gửi</button></div></div>`);
  const i=mpw.querySelector('#mpcin');i.value=v;if(fo){i.focus();try{i.setSelectionRange(ss,ss)}catch(e){}}}catch(e){}}}
// phím trong ô chat không lọt ra điều khiển game (Enter ở ô nhập vốn bấm nút tạo nhân vật)
mpw.addEventListener('keydown',e=>{if(e.target&&e.target.id==='mpcin'){e.stopPropagation();if(e.key==='Enter'){e.preventDefault();if(chSend(e.target.value))e.target.value=''}}});
mpw.addEventListener('keyup',e=>{if(e.target&&e.target.id==='mpcin')e.stopPropagation()});
mpw.addEventListener('click',e=>{const b=e.target.closest('[data-mpc]');if(!b)return;e.stopImmediatePropagation();const i=mpw.querySelector('#mpcin');if(i&&chSend(i.value)){i.value='';i.focus()}},true);
