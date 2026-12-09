'use strict';
// ================= SAO LƯU: xuất/nhập mã nhân vật, tải/mở file =================
// Mã: "HD2." + base64(gzip(JSON)) + "." + kiểm tra · máy không có nén thì "HD1." + base64(JSON)
const BK_LAST='hd_bk';
function bkHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)}
function b64(u8){let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)}
function unb64(t){const s=atob(t);const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u}
async function pipe(u8,stream){const r=new Blob([u8]).stream().pipeThrough(stream);return new Uint8Array(await new Response(r).arrayBuffer())}
async function bkEncode(json){const u=new TextEncoder().encode(json),h=bkHash(json);
 if(typeof CompressionStream!=='undefined'){try{return'HD2.'+b64(await pipe(u,new CompressionStream('gzip')))+'.'+h}catch(e){}}
 return'HD1.'+b64(u)+'.'+h}
async function bkDecode(code){const m=String(code||'').replace(/\s+/g,'').match(/^HD([12])\.([A-Za-z0-9+/=]+)\.([a-z0-9]+)$/);if(!m)throw new Error('Mã không đúng định dạng (phải bắt đầu bằng HD1. hoặc HD2.)');
 if(m[1]==='2'&&typeof DecompressionStream==='undefined')throw new Error('Trình duyệt này quá cũ để giải nén mã. Hãy cập nhật trình duyệt.');
 let json;try{let u=unb64(m[2]);if(m[1]==='2')u=await pipe(u,new DecompressionStream('gzip'));json=new TextDecoder().decode(u)}catch(e){throw new Error('Mã bị hỏng hoặc thiếu ký tự. Hãy sao chép lại toàn bộ mã.')}if(bkHash(json)!==m[3])throw new Error('Mã bị thiếu hoặc sai ký tự. Hãy sao chép lại toàn bộ mã.');
 let s;try{s=JSON.parse(json)}catch(e){throw new Error('Mã bị hỏng.')}if(!s||!s.cls||!CLASSES[s.cls])throw new Error('Mã không chứa nhân vật hợp lệ.');return json}
const slotKey=i=>i?'chd-save-v1-s'+i:'chd-save-v1';
function slotRaw(i){try{return localStorage.getItem(slotKey(i))}catch(e){return null}}

// ----- Bảng sao lưu -----
const bkw=document.createElement('div');bkw.id='bkw';bkw.className='ly ov';bkw.hidden=true;document.querySelector('#title').parentNode.appendChild(bkw);
let bkMsg='',bkOver=-1,bkCode='',bkSel=-1;
function renderBk(){const inGame=typeof mode!=='undefined'&&mode!=='title'&&mode!=='create';const last=+localStorage.getItem(BK_LAST)||0;
 bkw.innerHTML=`<div class="panel setp bkp"><h2>Sao lưu dữ liệu</h2>
 <p>Dữ liệu chỉ nằm trong trình duyệt của máy này. Hãy <b>xuất mã</b> và cất ở nơi an toàn (Ghi chú, Zalo gửi chính mình, Drive...). Đổi máy chỉ cần nhập lại mã.${last?`<br><small>Lần sao lưu gần nhất: ${new Date(last).toLocaleString('vi-VN')}</small>`:'<br><small class="warn">Bạn chưa sao lưu lần nào.</small>'}</p>${bkMsg?`<p class="bkmsg">${bkMsg}</p>`:''}
 <h4>XUẤT MÃ</h4><div class="bks">${[...Array(SLOTS_N)].map((_,i)=>{const s=slotData(i);return`<div class="bkr ${bkSel===i?'on':''}"><div><b>Ô ${i+1}${s?' · '+esc(s.name):''}</b><small>${s?esc((s.job&&typeof JOBS!=='undefined'&&JOBS[s.job]?JOBS[s.job].n:CLASSES[s.cls].n))+' · Cấp '+s.lv:'Trống'}</small></div>
  ${s?`<button class="sbtn" data-x="${i}">Lấy mã</button><button class="sbtn alt" data-f="${i}">Tải file</button>`:''}</div>`}).join('')}</div>
 ${bkCode?`<textarea class="bkt" readonly id="bkout">${esc(bkCode)}</textarea><div class="pgb2"><button class="sbtn" data-a="copy">Sao chép mã</button><small>${fmt(bkCode.length)} ký tự</small></div>`:''}
 <h4>NHẬP MÃ</h4>${inGame?'<p class="warn">Hãy "Lưu và về màn hình chính" trước khi nhập mã.</p>':`
 <textarea class="bkt" id="bkin" placeholder="Dán mã bắt đầu bằng HD2. hoặc HD1. vào đây"></textarea>
 <div class="pgb2"><label class="sbtn alt bkfile">Mở file sao lưu<input type="file" accept=".hdsave,.txt,text/plain" id="bkfile" hidden></label></div>
 <div class="bks">${[...Array(SLOTS_N)].map((_,i)=>{const s=slotData(i);return`<button class="sbtn ${s?'alt':''}" data-i="${i}">${bkOver===i?'Bấm lần nữa để ghi đè Ô '+(i+1):'Nhập vào Ô '+(i+1)+(s?' (đang có '+esc(s.name)+')':' (trống)')}</button>`}).join('')}</div>`}

 <div class="col" style="margin-top:10px"><button class="gbtn alt" data-a="close">Xong</button></div></div>`}
function openBk(){bkMsg='';bkOver=-1;bkCode='';bkSel=-1;try{if(typeof save==='function'&&typeof S!=='undefined'&&S&&mode!=='title')save()}catch(e){}renderBk();bkw.hidden=false;sfx('ui')}
function markBk(){try{localStorage.setItem(BK_LAST,String(Date.now()))}catch(e){}}
async function copyText(t){try{await navigator.clipboard.writeText(t);return true}catch(e){}
 const a=document.getElementById('bkout');if(a){a.focus();a.select();try{if(document.execCommand('copy'))return true}catch(e){}}return false}
bkw.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;sfx('ui');
 if(b.dataset.a==='close'){bkw.hidden=true;return}
 if(b.dataset.x!=null||b.dataset.f!=null){const i=+(b.dataset.x??b.dataset.f),raw=slotRaw(i);if(!raw)return;bkSel=i;
  bkCode=await bkEncode(raw);const s=JSON.parse(raw);
  if(b.dataset.f!=null){const name=('cong-hung-dong-o'+(i+1)+'-'+(s.name||'nv')+'-cap'+s.lv).replace(/[^\w\-]+/g,'_')+'.hdsave';
   try{const url=URL.createObjectURL(new Blob([bkCode],{type:'text/plain'}));const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);markBk();bkMsg='✓ Đã tải file <b>'+esc(name)+'</b>. Nếu máy không tải được, hãy bấm "Sao chép mã".'}catch(err){bkMsg='Không tải được file trên máy này. Hãy dùng "Sao chép mã".'}}
  else bkMsg='Mã của Ô '+(i+1)+' đã sẵn sàng bên dưới. Bấm "Sao chép mã" rồi cất ở nơi an toàn.';
  renderBk();return}
 if(b.dataset.a==='copy'){const ok=await copyText(bkCode);if(ok){markBk();bkMsg='✓ Đã sao chép mã. Hãy dán vào Ghi chú hoặc gửi cho chính mình.'}else bkMsg='Máy không cho tự sao chép. Hãy nhấn giữ vào ô mã → Chọn tất cả → Sao chép.';renderBk();
  if(!ok){const a=document.getElementById('bkout');a&&a.select()}return}
 if(b.dataset.i!=null){const i=+b.dataset.i,code=(document.getElementById('bkin')||{}).value||'';
  if(!code.trim()){bkMsg='<span class="warn">Hãy dán mã hoặc mở file sao lưu trước.</span>';renderBk();return}
  if(slotRaw(i)&&bkOver!==i){bkOver=i;const keep=code;renderBk();document.getElementById('bkin').value=keep;return}
  try{const json=await bkDecode(code);localStorage.setItem(slotKey(i),json);const s=JSON.parse(json);bkOver=-1;
   bkMsg='✓ Đã khôi phục <b>'+esc(s.name)+'</b> (cấp '+s.lv+') vào Ô '+(i+1)+'. Vào "Chọn ô lưu" để chơi.';useSlot(i);try{showTitle()}catch(e){}sfx('ting')}
  catch(err){bkMsg='<span class="warn">'+esc(err.message||'Mã không hợp lệ.')+'</span>';const keep=code;renderBk();document.getElementById('bkin').value=keep;return}
  renderBk();return}});
bkw.addEventListener('change',e=>{if(e.target.id!=='bkfile')return;const f=e.target.files&&e.target.files[0];if(!f)return;
 const r=new FileReader();r.onload=()=>{const t=document.getElementById('bkin');if(t)t.value=String(r.result).trim();bkMsg='Đã mở file <b>'+esc(f.name)+'</b>. Chọn ô để nhập vào.';const v=t&&t.value;renderBk();const t2=document.getElementById('bkin');if(t2)t2.value=v};r.readAsText(f)});

// nút vào bảng: màn hình chọn ô lưu + cài đặt
const _renderSlotsB=renderSlots;
renderSlots=function(){_renderSlotsB();const c=slw.querySelector('.col');if(c&&!c.querySelector('[data-a=bk]'))c.insertAdjacentHTML('afterbegin','<button class="gbtn alt" data-a="bk">Sao lưu / Khôi phục</button>')};
slw.addEventListener('click',e=>{const b=e.target.closest('[data-a=bk]');if(b){e.stopImmediatePropagation();openBk()}},true);
const _renderSetB=renderSet;
renderSet=function(){_renderSetB();const h=setw.querySelector('h4');const pnl=setw.querySelector('.setp');if(pnl&&!pnl.querySelector('[data-a=bk]')){const last=pnl.querySelector('.col');last&&last.insertAdjacentHTML('beforebegin','<h4>DỮ LIỆU</h4><label class="srow2"><span>Sao lưu nhân vật</span><button class="kb" data-a="bk" style="grid-column:2/4">Xuất / nhập mã</button></label>')}};
setw.addEventListener('click',e=>{const b=e.target.closest('[data-a=bk]');if(b){e.stopImmediatePropagation();openBk()}},true);
if(typeof XMAP!=='undefined')XMAP.bkw='[data-a=close]';

// nhắc sao lưu: có nhân vật cấp 5+ mà 3 ngày chưa sao lưu
const _beginPlayB=beginPlay;
beginPlay=function(...a){const r=_beginPlayB(...a);try{const last=+localStorage.getItem(BK_LAST)||0;if(S&&S.lv>=5&&Date.now()-last>3*864e5&&!window._bkNag){window._bkNag=1;later(8,()=>ui.sys('<b>Nhớ sao lưu nhân vật</b>',last?'Đã hơn 3 ngày chưa sao lưu.':'Bạn chưa sao lưu lần nào.'+' Cài đặt → Dữ liệu → Xuất / nhập mã. Xóa dữ liệu trình duyệt hoặc đổi máy sẽ mất nhân vật.','quest'))}}catch(e){}return r};
// xin trình duyệt giữ dữ liệu lâu dài (giảm nguy cơ tự xóa)
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
{const st=document.createElement('style');st.textContent=`#bkw{z-index:91}
.bkp p{text-align:left}.bkp small{color:#9fb3c9}.bkp .warn{color:#ff9a8a}.bks{display:grid;gap:6px;margin:4px 0 8px}
.bkr{display:grid;grid-template-columns:1fr auto auto;gap:8px;align-items:center;padding:6px 10px;border-radius:10px;background:#ffffff0a;text-align:left}.bkr.on{box-shadow:inset 0 0 0 1px #ffb13d}
.bkr b{display:block;color:#fff}.bkt{width:100%;min-height:72px;max-height:140px;resize:vertical;box-sizing:border-box;border-radius:10px;border:1px solid #5a6b8a;background:#0b1222;color:#cfe8ff;font:12px/1.35 ui-monospace,monospace;padding:8px;word-break:break-all}
.pgb2{display:flex;gap:10px;align-items:center;margin:6px 0 8px}.bkfile{display:inline-flex;align-items:center}.bkmsg{background:#ffffff0d;border-radius:10px;padding:8px 10px;color:#e8f6ff}`;document.head.appendChild(st)}
