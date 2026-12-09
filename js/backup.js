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
function bkTA(){return document.getElementById('bkt')}
function renderBk(){const inGame=typeof mode!=='undefined'&&mode!=='title'&&mode!=='create';const last=+localStorage.getItem(BK_LAST)||0;const keep=bkTA()?bkTA().value:'';
 bkw.innerHTML=`<div class="panel bkp"><div class="bkh"><h2>Sao lưu dữ liệu</h2><small class="${last?'':'warn'}">${last?'Sao lưu gần nhất: '+new Date(last).toLocaleString('vi-VN'):'Chưa sao lưu lần nào'}</small></div>
 <div class="bkc">${[...Array(SLOTS_N)].map((_,i)=>{const s=slotData(i);const J=s&&s.job&&typeof JOBS!=='undefined'?JOBS[s.job]:null;
  return`<div class="bkcard ${bkSel===i?'on':''} ${s?'':'empty'}">${s?`<canvas width="96" height="96" data-bk="${i}"></canvas>`:'<div class="bkno">?</div>'}
  <b>Ô ${i+1}${s?' · '+esc(s.name):''}</b><small>${s?esc(J?J.n:CLASSES[s.cls].n)+' · Cấp '+s.lv:'Trống'}</small>
  <div class="bkbt">${s?`<button class="sbtn" data-x="${i}">Lấy mã</button><button class="sbtn alt" data-f="${i}">Tải file</button>`:''}</div>
  <button class="sbtn ${s?'alt':''} bkin" data-i="${i}" ${inGame?'disabled title="Về màn hình chính để nhập"':''}>${bkOver===i?'Bấm lần nữa để ghi đè':'Nhập mã vào ô này'}</button></div>`}).join('')}</div>
 <div class="bkio"><textarea id="bkt" placeholder="Bấm &quot;Lấy mã&quot; để xuất · hoặc dán mã HD2./HD1. vào đây rồi bấm &quot;Nhập mã vào ô này&quot;"></textarea>
 <div class="bkside"><button class="sbtn" data-a="copy">Sao chép</button><label class="sbtn alt bkfile">Mở file<input type="file" accept=".hdsave,.txt,text/plain" id="bkfile" hidden></label></div></div>
 <p class="bkmsg">${bkMsg||(inGame?'Đang trong trận: chỉ xuất được mã. Muốn nhập mã hãy về màn hình chính.':'Cất mã ở nơi an toàn (Ghi chú, Zalo gửi chính mình, Drive...). Đổi máy chỉ cần nhập lại.')}</p>
 <button data-a="close" hidden></button></div>`;
 const t=bkTA();if(t)t.value=bkCode||keep;
 bkw.querySelectorAll('canvas[data-bk]').forEach(c=>{const s=slotData(+c.dataset.bk);try{drawPortrait(c.getContext('2d'),s.cls,96,0,s.sex,s.eq)}catch(e){}})}
function openBk(){bkMsg='';bkOver=-1;bkCode='';bkSel=-1;try{if(typeof save==='function'&&typeof S!=='undefined'&&S&&mode!=='title')save()}catch(e){}renderBk();bkw.hidden=false;sfx('ui')}
function markBk(){try{localStorage.setItem(BK_LAST,String(Date.now()))}catch(e){}}
async function copyText(t){try{await navigator.clipboard.writeText(t);return true}catch(e){}
 const a=bkTA();if(a){a.focus();a.select();try{if(document.execCommand('copy'))return true}catch(e){}}return false}
bkw.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;sfx('ui');
 if(b.dataset.a==='close'){bkw.hidden=true;return}
 if(b.dataset.x!=null||b.dataset.f!=null){const i=+(b.dataset.x??b.dataset.f),raw=slotRaw(i);if(!raw)return;bkSel=i;bkOver=-1;
  bkCode=await bkEncode(raw);const s=JSON.parse(raw);
  if(b.dataset.f!=null){const name=('cong-hung-dong-o'+(i+1)+'-'+(s.name||'nv')+'-cap'+s.lv).replace(/[^\w\-]+/g,'_')+'.hdsave';
   try{const url=URL.createObjectURL(new Blob([bkCode],{type:'text/plain'}));const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);markBk();bkMsg='✓ Đã tải file <b>'+esc(name)+'</b>. Nếu máy không tải được, bấm "Sao chép".'}catch(err){bkMsg='<span class="warn">Không tải được file trên máy này. Hãy bấm "Sao chép".</span>'}}
  else bkMsg='Mã của <b>Ô '+(i+1)+' · '+esc(s.name)+'</b> đã ở ô bên dưới. Bấm "Sao chép" rồi cất đi.';
  renderBk();return}
 if(b.dataset.a==='copy'){const v=(bkTA()||{}).value||'';if(!v.trim()){bkMsg='<span class="warn">Chưa có mã. Bấm "Lấy mã" ở một nhân vật trước.</span>';renderBk();return}
  const ok=await copyText(v);if(ok){markBk();bkMsg='✓ Đã sao chép mã. Hãy dán vào Ghi chú hoặc gửi cho chính mình.'}else bkMsg='Máy không cho tự sao chép. Nhấn giữ vào ô mã → Chọn tất cả → Sao chép.';bkCode=v;renderBk();
  if(!ok){const a=bkTA();a&&a.select()}return}
 if(b.dataset.i!=null){const i=+b.dataset.i,code=(bkTA()||{}).value||'';bkCode='';
  if(!code.trim()){bkMsg='<span class="warn">Hãy dán mã hoặc mở file sao lưu vào ô bên dưới trước.</span>';renderBk();return}
  if(slotRaw(i)&&bkOver!==i){bkOver=i;bkMsg='<span class="warn">Ô '+(i+1)+' đang có nhân vật. Bấm lần nữa để ghi đè.</span>';renderBk();return}
  try{const json=await bkDecode(code);localStorage.setItem(slotKey(i),json);const s=JSON.parse(json);bkOver=-1;bkSel=i;
   bkMsg='✓ Đã khôi phục <b>'+esc(s.name)+'</b> (cấp '+s.lv+') vào Ô '+(i+1)+'.';useSlot(i);try{showTitle()}catch(e){}sfx('ting');renderBk();bkTA().value=''}
  catch(err){bkMsg='<span class="warn">'+esc(err.message||'Mã không hợp lệ.')+'</span>';renderBk()}return}});
bkw.addEventListener('change',e=>{if(e.target.id!=='bkfile')return;const f=e.target.files&&e.target.files[0];if(!f)return;
 const r=new FileReader();r.onload=()=>{bkCode=String(r.result).trim();bkMsg='Đã mở file <b>'+esc(f.name)+'</b>. Chọn ô để nhập vào.';renderBk()};r.readAsText(f)});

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
.bkp{width:min(860px,calc(100cqw - 20px));max-height:calc(100cqh - 16px);overflow:hidden!important;padding:12px 16px 10px;text-align:left;display:flex;flex-direction:column;gap:8px}
.bkh{display:flex;align-items:baseline;gap:12px;padding-right:44px}.bkh h2{font-size:22px!important;padding:0!important;margin:0!important}.bkh small{font-size:12px;color:#9fb3c9}.bkp .warn{color:#ff9a8a!important}
.bkc{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;min-height:0}
.bkcard{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px;border-radius:12px;background:#141b2c;border:1px solid #33405e;text-align:center;min-width:0}
.bkcard.on{border-color:#ffb13d;box-shadow:0 0 0 1px #ffb13d inset}.bkcard.empty{opacity:.85}
.bkcard canvas,.bkno{width:min(64px,13cqh);height:min(64px,13cqh);border-radius:50%;background:radial-gradient(circle at 50% 40%,#2a3a5a,#0b1222)}.bkno{display:grid;place-items:center;color:#5a6b8a;font:800 24px 'Baloo 2'}
.bkcard b{font-size:14px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.bkcard small{font-size:12px;color:#9fb3c9}
.bkbt{display:flex;gap:6px;min-height:0}.bkcard .sbtn{min-height:30px;padding:3px 10px;font-size:13px}.bkcard .bkin{width:100%;margin-top:2px}
.bkio{display:flex;gap:8px;align-items:stretch}.bkio textarea{flex:1;min-width:0;height:min(64px,14cqh);resize:none;box-sizing:border-box;border-radius:10px;border:1px solid #5a6b8a;background:#0b1222;color:#cfe8ff;font:11px/1.3 ui-monospace,monospace;padding:6px 8px;word-break:break-all}
.bkside{display:flex;flex-direction:column;gap:6px}.bkside .sbtn{min-height:28px;padding:3px 12px;font-size:13px;display:grid;place-items:center}
.bkmsg{margin:0!important;font-size:12px!important;color:#cfe0f0!important;text-align:left;min-height:16px}
@container (max-height:340px){.bkcard{padding:5px}.bkcard small{display:none}.bkh small{display:none}}
@container (max-width:560px){.bkc{grid-template-columns:1fr}.bkcard{flex-direction:row;flex-wrap:wrap;justify-content:space-between}}`;document.head.appendChild(st)}
