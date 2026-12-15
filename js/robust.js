'use strict';
// ================= CHỐNG SẬP: lỗi không làm đứng game, bản lưu dự phòng, dọn món lạ =================
const BAK_KEY=SAVE_KEY+'_bak',ERR_KEY='vq_err';
const RB={n:0,toastT:-1e9};
function rbLog(msg){RB.n++;try{const a=JSON.parse(localStorage.getItem(ERR_KEY)||'[]');a.push([Date.now(),String(msg).slice(0,300)]);localStorage.setItem(ERR_KEY,JSON.stringify(a.slice(-20)))}catch(e){}
 if(mode==='play'&&performance.now()-RB.toastT>60000){RB.toastT=performance.now();try{toast('Có trục trặc nhỏ, game vẫn chạy tiếp.')}catch(e){}}}
addEventListener('error',e=>rbLog((e.message||'lỗi')+' '+(e.filename||'').split('/').pop()+':'+(e.lineno||'')));
addEventListener('unhandledrejection',e=>{const r=e.reason;if(r&&/fetch|network|Failed to/i.test(r.message||''))return;rbLog('promise: '+(r&&r.message||r))});
// vòng lặp: một khung hình lỗi không được làm đứng cả game
{const f=loop;loop=function(now){try{f(now)}catch(e){rbLog(e.message+' '+((e.stack||'').split('\n')[1]||'').trim());last=now;requestAnimationFrame(loop)}}}

// dọn những món không còn trong game (bản lưu cũ / dữ liệu hỏng)
function rbClean(o,depth){if(!o||typeof o!=='object'||depth>7)return;
 if(Array.isArray(o)){for(let i=0;i<o.length;i++){const s=o[i];if(s&&typeof s==='object'&&typeof s.id==='string'&&typeof s.n==='number'&&Object.keys(s).every(k=>k==='id'||k==='n'||k==='q')){if(!ITEMS[s.id]||!(s.n>0))o[i]=null}else rbClean(s,depth+1)}return}
 for(const k in o){const v=o[k];if(v&&typeof v==='object')rbClean(v,depth+1)}}
function rbFix(){if(!S)return;if(!Array.isArray(S.inv))S.inv=new Array(30).fill(null);while(S.inv.length<30)S.inv.push(null);
 rbClean(S.inv,0);S.crate=(S.crate||[]).filter(s=>s&&ITEMS[s.id]&&s.n>0);if(S.md)rbClean(S.md,0);if(S.wild&&S.wild.tents)rbClean(S.wild.tents,0);
 for(const k of['gold','energy','emax','min','day','season','year'])if(typeof S[k]!=='number'||!isFinite(S[k]))S[k]={gold:0,energy:60,emax:120,min:360,day:1,season:0,year:1}[k];
 if(S.sel<0||S.sel>=S.inv.length)S.sel=0}
// nạp: bản chính hỏng thì lấy bản dự phòng
{const f=loadGame;loadGame=window.loadGame=function(...a){let r=false;try{r=f.apply(this,a)}catch(e){r=false}
 if(!r){const b=localStorage.getItem(BAK_KEY);if(b){try{JSON.parse(b);localStorage.setItem(SAVE_KEY,b);r=f.apply(this,a);if(r)setTimeout(()=>toast('Bản lưu bị hỏng, đã mở bản dự phòng hôm trước.','lv'),800)}catch(e){r=false}}}
 if(r)rbFix();return r}}
// mỗi sáng: giữ bản hôm trước làm dự phòng
{const f=sleep;sleep=function(...a){try{const cur=localStorage.getItem(SAVE_KEY);if(cur)localStorage.setItem(BAK_KEY,cur)}catch(e){}return f.apply(this,a)}}
// lưu: báo khi bộ nhớ đầy thay vì mất âm thầm
{const f=save;save=function(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(S))}catch(e){if(mode==='play'&&performance.now()-RB.toastT>30000){RB.toastT=performance.now();toast('Bộ nhớ máy đầy, chưa lưu được!')}f()}}}
// màn tiêu đề: "Ván mới" khi đã có ván cũ phải bấm hai lần
{const f=showTitle;showTitle=function(...a){const r=f.apply(this,a);const T=$('#title');const h=T.onclick;
 T.onclick=e=>{const b=e.target.closest('[data-new]');if(b&&hasSave()&&!b.dataset.sure){b.dataset.sure=1;try{localStorage.setItem(BAK_KEY,localStorage.getItem(SAVE_KEY))}catch(x){}b.textContent='Bấm lần nữa: xoá ván cũ';b.classList.remove('alt');return}
  return h.call(T,e)};return r}}
if(mode==='title')showTitle();
// ---- TỰ LƯU: không chỉ lúc đi ngủ. Lưu mỗi 30 giây, khi thoát/ẩn app, khi đổi bản đồ.
const AS={t:0,cl:0};
function autoSave(why){if(mode!=='play'||!S)return;try{save();AS.t=performance.now()}catch(e){}
 // có đăng nhập: gửi lên mạng khi thoát/ẩn app (tối đa 2 phút một lần)
 if(why==='hide'&&typeof clOK==='function'&&clOK()&&performance.now()-AS.cl>120000){AS.cl=performance.now();clPush().catch(()=>{})}}
setInterval(()=>{if(!document.hidden)autoSave('time')},30000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)autoSave('hide')});
addEventListener('pagehide',()=>autoSave('hide'));addEventListener('beforeunload',()=>autoSave('hide'));
{const f=goMap;goMap=function(...a){const r=f.apply(this,a);setTimeout(()=>autoSave('map'),0);return r}}
// trình duyệt chặn bộ nhớ (ví dụ mở trong khung nhúng): báo để người chơi biết
if(window.VQ_MEM){const f=showTitle;showTitle=function(...a){const r=f.apply(this,a);const T=$('#title');if(!T.querySelector('.memw'))T.insertAdjacentHTML('beforeend','<div class="memw">Trình duyệt này không cho lưu ván trên máy. Hãy mở game bằng trình duyệt (Safari/Chrome), hoặc đăng nhập ở nút Mạng để lưu lên mạng.</div>');return r};if(mode==='title')showTitle()}
