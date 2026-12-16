'use strict';
// ================= LƯU GAME LÊN MẠNG (cần chạy sql/vuonque_luu.sql) =================
// Mỗi tài khoản một bản lưu. Tự gửi lên mỗi sáng thức dậy; khi đăng nhập ở máy khác, nếu bản trên mạng đi xa hơn thì hỏi có tải về không.
const CL={meta:null,chk:'',busy:0,off:0,msg:'',t:0};
// sau khi ghi bản tải về thì chặn mọi lần lưu (lưu khi thoát trang từng ghi đè lại bản cũ, gây tải lại liên tục)
let CL_LOCK=0;// khóa lưu: xem sualoi.js
const clOK=()=>NET.sb&&NET.user&&!CL.off;
const clDate=r=>SEASONS[r.season]+' · Ngày '+r.day+' · Năm '+r.year;
function clErr(e){if(choMissing(e)){CL.off=1;CL.msg='Chưa mở lưu mạng: chủ game cần chạy file sql/vuonque_luu.sql trong Supabase.'}else CL.msg='Lỗi mạng, thử lại sau.';if(PN==='net')ui.draw()}
async function clMeta(){const{data,error}=await NET.sb.from('vq_save').select('name,year,season,day,days,gold,updated_at').eq('uid',NET.user.id).limit(1);if(error){clErr(error);return undefined}CL.meta=data&&data[0]||null;return CL.meta}
function clRow(){const d=JSON.parse(JSON.stringify(S));
 // không mang thế giới chung vào bản lưu riêng
 if(d.netIn){d.wild=d.wildSolo||d.wild;d.netIn=0}delete d.wildSolo;delete d.wildNet;
 return{uid:NET.user.id,data:d,name:(S.name||'').slice(0,24),year:S.year,season:S.season,day:S.day,days:S.days||0,gold:Math.max(0,Math.round(S.gold||0))}}
async function clPush(force){if(!clOK()||CL.busy)return false;CL.busy=1;try{
  if(!force){const m=await clMeta();if(m===undefined)return false;if(m&&(m.days||0)>(S.days||0))return false}// trên mạng đi xa hơn: không ghi đè khi chưa hỏi
  const r=clRow();const{error}=await NET.sb.from('vq_save').upsert([r]);if(error){clErr(error);return false}
  CL.meta={name:r.name,year:r.year,season:r.season,day:r.day,days:r.days,gold:r.gold,updated_at:new Date().toISOString()};CL.msg='';return true}
 catch(e){clErr(e);return false}finally{CL.busy=0;if(PN==='net')ui.draw()}}
async function clPull(){if(!clOK())return;CL.busy=1;try{const{data,error}=await NET.sb.from('vq_save').select('data').eq('uid',NET.user.id).limit(1);if(error)return clErr(error);
  const d=data&&data[0]&&data[0].data;if(!d||!d.v){toast('Chưa có bản lưu trên mạng.');return}
  if(NET.on)netLeave();CL_LOCK=1;localStorage.setItem(SAVE_KEY,JSON.stringify(d));sessionStorage.setItem('vq_cont','1');sessionStorage.setItem('vq_pullT',Date.now());location.reload()}
 catch(e){clErr(e)}finally{CL.busy=0}}
// khi vừa đăng nhập trong lúc chơi: so bản lưu
async function clCheck(){const id=NET.user.id;CL.chk=id;const m=await clMeta();if(m===undefined||CL.chk!==id)return;
 if(m&&(m.days||0)>(S.days||0)){if(Date.now()-(+sessionStorage.getItem('vq_pullT')||0)<60000){toast('Bản trên mạng đi xa hơn. Vào Mạng để tải về nếu muốn.');return}
  toast('Đang tải tiến trình từ mạng...','lv');setTimeout(clPull,600);return}
 clPush()}
setInterval(()=>{if(mode==='play'&&clOK()&&CL.chk!==NET.user.id&&!G.pause)clCheck().catch(()=>{})},2000);
// mỗi sáng thức dậy tự lưu lên
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);if(clOK())setTimeout(()=>clPush().catch(()=>{}),400);return r}}
// tải xong thì vào thẳng game
if(sessionStorage.getItem('vq_cont')){sessionStorage.removeItem('vq_cont');addEventListener('load',()=>setTimeout(()=>{if(mode!=='play'&&loadGame()){startPlay();toast('Đã tải bản lưu từ mạng.','lv')}},50))}

{const f=PANELS.net;PANELS.net=()=>{const r=f();if(!NET.user)return r;const m=CL.meta;
 r[1]+=`<div class="row c"><span class="dim">${CL.off?esc(CL.msg):m?'Trên mạng: '+clDate(m):CL.msg?esc(CL.msg):'Chưa lưu lên mạng'}</span>${CL.off?'':`<button class="sb alt" data-cl="up" ${CL.busy?'disabled':''}>Lưu lên mạng</button>${m?`<button class="sb alt" data-cl="down" ${CL.busy?'disabled':''}>Tải về</button>`:''}`}</div>`;return r}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('[data-cl]');if(!t||PN!=='net')return;
 if(t.dataset.cl==='up'){const m=CL.meta;const go=()=>clPush(1).then(ok=>ok&&toast('Đã lưu lên mạng.','lv'));if(m&&(m.days||0)>(S.days||0))ui.confirm(`Bản trên mạng (${clDate(m)}) đi xa hơn bản này. Vẫn ghi đè?`,go);else go()}
 else ui.confirm(`Tải bản trên mạng (${clDate(CL.meta)}) về? Bản trên máy này sẽ bị thay.`,()=>clPull())});
