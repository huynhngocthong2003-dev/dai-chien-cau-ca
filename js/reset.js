'use strict';
// ================= LÀM MỚI MÁY CHỦ (RESET NHÂN VẬT) =================
// Mọi nhân vật tạo TRƯỚC đợt làm mới (bản lưu không có dấu RS_ID) đều bị xoá: trên máy (3 ô) và bản trên mây của chính tài khoản đó.
// Khôi phục từ lịch sử/sao lưu cũ cũng không đưa nhân vật cũ trở lại (bị xoá ngay khi đọc).
// Ai từng có nhân vật cũ được đánh dấu nhận quà đền bù: tặng cho nhân vật ĐẦU TIÊN tạo sau làm mới, theo đúng nghề đã chọn (mỗi máy/tài khoản một lần).
const RS_ID='R1',RS_K='hd_rs_gift';
const rsOk=raw=>typeof raw==='string'&&raw.indexOf('"rs":"'+RS_ID+'"')>=0;
const rsFlag=()=>{try{return localStorage.getItem(RS_K)||''}catch(e){return''}};
const rsMark=()=>{try{if(rsFlag()!=='2')localStorage.setItem(RS_K,'1')}catch(e){}};
// bản lưu mới có dấu (newSave cũng là khuôn mặc định khi nạp bản cũ, nhưng bản cũ đã bị chặn trước khi tới đó)
{const _n=newSave;newSave=function(){const s=_n.apply(this,arguments);s.rs=RS_ID;return s}}
function rsWipeSlot(i){try{const k=slotKey(i),raw=localStorage.getItem(k);if(raw&&!rsOk(raw)){localStorage.removeItem(k);try{localStorage.removeItem(CL_META+i)}catch(e){}rsMark();return 1}}catch(e){}return 0}
function rsWipeAll(){let n=0;for(let i=0;i<SLOTS_N;i++)n+=rsWipeSlot(i);try{const raw=localStorage.getItem('chd-save-v1');if(raw&&!rsOk(raw)){localStorage.removeItem('chd-save-v1');rsMark();n++}}catch(e){}return n}
// mọi chỗ đọc bản lưu đều đi qua đây
{const _r=slotRaw;slotRaw=function(i){rsWipeSlot(i);return _r.apply(this,arguments)}}
{const _l=loadSave;loadSave=function(){try{const raw=localStorage.getItem(SAVEK());if(raw&&!rsOk(raw)){localStorage.removeItem(SAVEK());rsMark();return null}}catch(e){}return _l.apply(this,arguments)}}
// bản trên mây: tải về mà là nhân vật cũ → xoá cả trên mây lẫn bảng xếp hạng của ô đó
if(typeof clPull==='function'){const _p=clPull;clPull=async function(i){const s=await _p.apply(this,arguments);if(s&&s.rs!==RS_ID){try{localStorage.removeItem(slotKey(i))}catch(e){}rsMark();
 try{await clDel(i)}catch(e){}try{if(sb&&clUser)await sb.from('hd_rank').delete().eq('slot',i)}catch(e){}return null}return s}}
if(typeof clSyncAll==='function'){const _s=clSyncAll;clSyncAll=async function(){const r=await _s.apply(this,arguments);
 // còn ô cũ trên mây mà máy này đã có nhân vật mới cùng ô → xoá ô cũ trên mây cho sạch
 try{if(sb&&clUser&&!clBusy){const{data}=await sb.from('hd_saves').select('slot,code');for(const row of data||[]){const json=await bkDecode(row.code);if(!rsOk(json)){rsMark();if(!slotRaw(row.slot))await clDel(row.slot);await sb.from('hd_rank').delete().eq('slot',row.slot);delete clConflict[row.slot]}}}}catch(e){}
 try{if(mode==='title'){showTitle();if(typeof lbRender==='function')lbRender()}}catch(e){}return r}}
// ---- quà đền bù cho nhân vật đầu tiên ----
const RS_GOLD=5000,RS_POT=10;
function rsGift(){if(rsFlag()!=='1'||!S||S.rsGift)return;try{localStorage.setItem(RS_K,'2')}catch(e){}S.rsGift=1;
 S.gold=(S.gold||0)+RS_GOLD;S.pot=(S.pot||0)+RS_POT;
 // trọn bộ đồ Hiếm (bậc 2) hợp với nghề vừa chọn, mặc sẵn
 const v=(typeof CLSL!=='undefined'&&CLSL[S.cls])||'a';S.rsGot=[];
 for(const sl of SLOTS){const id=[sl+'2'+v,sl+'2a',sl+'2b'].find(k=>CATM[k]&&canWear(S.cls,k));if(!id)continue;if(!S.bag.includes(id))S.bag.push(id);S.eq[sl]=id;S.rsGot.push(id)}
 S.rsMsg=1;save()}
function rsShow(){if(!S||!S.rsMsg||mode!=='play')return;S.rsMsg=0;save();
 const names=(S.rsGot||[]).map(id=>{try{return itemName(id)}catch(e){return id}}).join(', ');
 later(1.2,()=>{ui.sys('<b>Quà đền bù làm mới máy chủ</b>',`Cảm ơn bạn đã chơi từ trước! ${CLASSES[S.cls].n} của bạn nhận: ${RS_GOLD} vàng, ${RS_POT} bình máu và trọn bộ đồ Hiếm hợp nghề (${esc(names)}) đã mặc sẵn.`,'quest');sfx('ult')});try{refresh()}catch(e){}}
{const b=$('#cgo');if(b&&b.onclick){const _c=b.onclick;b.onclick=function(){const r=_c.apply(this,arguments);try{if(S&&S.rs===RS_ID&&S.lv<=1)rsGift()}catch(e){}return r}}}
{const _u=secretsU;secretsU=function(dt){_u.apply(this,arguments);try{if(S&&S.rsMsg&&mode==='play'&&!G.cut)rsShow()}catch(e){}}}
// chạy ngay khi mở game
if(rsWipeAll()){try{if(mode==='title'){showTitle();if(typeof lbRender==='function')lbRender()}}catch(e){}}
