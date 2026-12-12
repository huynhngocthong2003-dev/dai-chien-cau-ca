'use strict';
// ================= TÁCH BẢNG HỆ THỐNG THÀNH CÁC MỤC RIÊNG =================
// Hệ Thống (C): những gì thuộc về nhân vật. Hành Trình (B), Nghề Phụ (N), Giao Thương (M: mọi thứ mua bán, trao đổi)
// là các mục riêng, mỗi mục có nút trên màn hình và phím tắt riêng.
const SG=[
 {k:'sys',n:'Hệ Thống',key:'C',ic:'⚔',tabs:['status','skills','titles','job','mt']},
 {k:'bag',n:'Túi Đồ',key:'G',ic:'🎒',tabs:['gear']},
 {k:'jr',n:'Hành Trình',key:'B',ic:'📜',tabs:['quests','hx','cdx','ach','pg']},
 {k:'np',n:'Nghề Phụ',key:'N',ic:'🌿',tabs:['np']},
 {k:'tr',n:'Giao Thương',key:'M',ic:'⚖',tabs:['tr','tk']}];
const SG_KEY={KeyG:'bag',KeyB:'jr',KeyN:'np',KeyM:'tr'};
// tab không nằm trong danh sách (do tính năng khác thêm vào) mặc định thuộc Hệ Thống
const sgOf=t=>(SG.find(g=>g.tabs.includes(t))||SG[0]);
let sgCur='sys';
// biểu tượng riêng cho từng mục (SVG tự vẽ, cùng tông vàng-đồng)
const SG_DEF='<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="sgG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".55" stop-color="#ffc94d"/><stop offset="1" stop-color="#c47a12"/></linearGradient><linearGradient id="sgB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fe8ff"/><stop offset="1" stop-color="#2a7fd6"/></linearGradient><linearGradient id="sgL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8ffb0"/><stop offset="1" stop-color="#2f9a4a"/></linearGradient></defs></svg>';
const SG_IC={
 // Hệ Thống: khiên có kiếm chéo và viên ngọc
 sys:'<path d="M16 3l10 3.5v8.2c0 6.4-4.3 11-10 13.3C10.3 25.7 6 21.1 6 14.7V6.5z" fill="url(#sgB)" stroke="#0d2342" stroke-width="1.6"/><path d="M16 6.5l7 2.4v6c0 4.6-3 8-7 9.8-4-1.8-7-5.2-7-9.8v-6z" fill="none" stroke="#e6f8ff" stroke-width="1" opacity=".6"/><path d="M10.5 9.5l11 11M21.5 9.5l-11 11" stroke="url(#sgG)" stroke-width="2.4" stroke-linecap="round"/><path d="M10.5 9.5l11 11M21.5 9.5l-11 11" stroke="#5a3608" stroke-width=".7" stroke-linecap="round" opacity=".6"/><circle cx="16" cy="15" r="2.6" fill="#ff5d7a" stroke="#fff1b8" stroke-width="1.1"/>',
 // Túi Đồ: ba lô da có nắp, khoá vàng và túi phụ
 bag:'<path d="M12 7V5.5a4 4 0 0 1 8 0V7" fill="none" stroke="#5a3210" stroke-width="2"/><path d="M7 13a6 6 0 0 1 6-6h6a6 6 0 0 1 6 6v12a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z" fill="#b46a2a" stroke="#3d2208" stroke-width="1.5"/><path d="M7.4 11.5C9 9 11 8 13 8h6c2 0 4 1 5.6 3.5L24 15H8z" fill="#8a4c1a" stroke="#3d2208" stroke-width="1.2" stroke-linejoin="round"/><rect x="13.6" y="13.4" width="4.8" height="4" rx="1" fill="url(#sgG)" stroke="#6b4210" stroke-width=".9"/><rect x="10" y="20" width="12" height="6" rx="1.5" fill="#9a5622" stroke="#3d2208" stroke-width="1.1"/><path d="M10 22.2h12" stroke="#d99a55" stroke-width=".8"/><circle cx="16" cy="15.4" r=".7" fill="#6b4210"/>',
 // Hành Trình: cuộn giấy mở với đường đi và dấu đích
 jr:'<path d="M8 6h15a3 3 0 0 1 3 3v15H11a3 3 0 0 1-3-3z" fill="#f6e3b4" stroke="#6b4210" stroke-width="1.5"/><rect x="5" y="4.5" width="6" height="4" rx="2" fill="url(#sgG)" stroke="#6b4210" stroke-width="1.2"/><rect x="20" y="23" width="8" height="4" rx="2" fill="url(#sgG)" stroke="#6b4210" stroke-width="1.2"/><path d="M12 20c2-1 1.5-4 4-4.5s3-2.5 2.5-4.5" fill="none" stroke="#b5462b" stroke-width="1.5" stroke-dasharray="2 1.8" stroke-linecap="round"/><path d="M18.5 9.5l1.8-2.6 1.8 2.6-1.8 1.4z" fill="#e2332f" stroke="#7a1414" stroke-width=".7"/><circle cx="12" cy="20" r="1.4" fill="#2a7fd6"/>',
 // Nghề Phụ: bình luyện chế với chiếc lá thảo dược
 np:'<path d="M13 4h6v6.5l6 9.5a4 4 0 0 1-3.4 6.1H10.4A4 4 0 0 1 7 20l6-9.5z" fill="rgba(200,240,255,.25)" stroke="#173b2a" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.5 18.5h13l2 3.3a2.4 2.4 0 0 1-2 3.7H9.5a2.4 2.4 0 0 1-2-3.7z" fill="url(#sgL)"/><rect x="12" y="2.6" width="8" height="2.6" rx="1.2" fill="url(#sgG)" stroke="#6b4210" stroke-width="1"/><circle cx="13" cy="21.5" r="1.1" fill="#eaffd8"/><circle cx="17.5" cy="20.3" r=".8" fill="#eaffd8"/><path d="M22 11c4-3 7-1.5 7-1.5s-1 4-6 4.5c-1.5.1-2.6-.5-3-1z" fill="url(#sgL)" stroke="#173b2a" stroke-width="1.1"/><path d="M20.5 12.6c2.2-.6 4.5-1.6 7-2.9" stroke="#173b2a" stroke-width=".8" fill="none"/>',
 // Giao Thương: túi vàng và cán cân
 tr:'<path d="M16 4v17" stroke="#e9b24a" stroke-width="2"/><path d="M6 8h20" stroke="#e9b24a" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="5" r="1.8" fill="url(#sgG)" stroke="#6b4210" stroke-width=".8"/><path d="M6 8l-3 7h6zM26 8l-3 7h6z" fill="none" stroke="#c99a3a" stroke-width="1"/><path d="M2.5 15h7a3.5 2.4 0 0 1-7 0zM22.5 15h7a3.5 2.4 0 0 1-7 0z" fill="url(#sgG)" stroke="#6b4210" stroke-width="1"/><path d="M11 29c-1.2-4.4 1.2-7.3 3.3-8.3l-1.1-2h5.6l-1.1 2c2.1 1 4.5 3.9 3.3 8.3z" fill="#8a5420" stroke="#3d2208" stroke-width="1.2" stroke-linejoin="round"/><path d="M13 18.7h6" stroke="#ffd166" stroke-width="1.6" stroke-linecap="round"/><text x="16" y="27.4" text-anchor="middle" font-size="6.5" font-weight="900" fill="#ffd166" font-family="sans-serif">₫</text>'};
const sgIc=k=>`<svg class="sgi" viewBox="0 0 32 32" aria-hidden="true">${SG_IC[k]}</svg>`;


// --- Giao Thương: tách Chợ Đấu Giá thành 2 tab: xem chợ / kho trao đổi của mình
if(typeof EXTRA_P!=='undefined'&&EXTRA_P.tr){
 const _tdp=EXTRA_P.tr,cut='<h4>Đang đấu giá</h4>';
 const head=h=>h.slice(0,h.indexOf('<h4>'));
 EXTRA_P.tr=function(){const h=_tdp(),i=h.indexOf(cut);if(i<0)return h;
  const n=(typeof tdBox==='function'?tdBox():[]).length;
  return head(h)+(n?`<p class="jnote">Bạn có <b>${n}</b> món trong Kho Trao Đổi — vào tab bên cạnh để đưa lên chợ hoặc bán.</p>`:'')+h.slice(i)};
 EXTRA_P.tk=function(){const h=_tdp(),i=h.indexOf(cut),j=h.indexOf('<h4>');if(i<0||j<0)return h;
  return '<h3>Kho Trao Đổi</h3><p class="jnote">Đồ nghề khác rơi từ rương trùm nằm ở đây. Đặt giá khởi điểm, giá mua ngay và thời gian rồi đưa lên chợ cho người chơi khác trả giá — hoặc bán thẳng cho thương nhân.</p>'+h.slice(j,i)};
 const _xtSG=extraTabs;extraTabs=function(){const L=_xtSG().map(t=>t[0]==='tr'?['tr','Chợ Đấu Giá']:t);const k=L.findIndex(t=>t[0]==='tr');
  if(k>=0)L.splice(k+1,0,['tk','Kho Trao Đổi']);return L};
}

let sgT=0;
// chạm mở bảng trên điện thoại: cú click sinh ra sau đó rơi xuống nền mờ, đừng để nó đóng bảng ngay
document.addEventListener('click',e=>{if(e.target&&e.target.id==='sysw'&&Date.now()-sgT<900){e.stopImmediatePropagation();e.preventDefault()}},true);
// nút chạm: chặn luôn cú click giả của trình duyệt điện thoại (iPhone gửi nó trễ, sau khi bảng đã mở)
function sgTouchGuard(el){const k=e=>{sgT=Date.now();if(e.cancelable)e.preventDefault()};el.addEventListener('touchstart',k,{passive:false});el.addEventListener('touchend',k,{passive:false});el.addEventListener('pointerup',()=>{sgT=Date.now()})}
function openGroup(k){sgT=Date.now();const g=SG.find(g=>g.k===k)||SG[0];if(mode==='sys'&&sgCur===g.k){closeSys();return}
 const keep=sgOf(sysTab).k===g.k?sysTab:null;sgCur=g.k;
 if(mode==='sys'){sysTab=keep||g.tabs[0];sfx('ui');renderSys()}else openSys(keep||(g.k==='sys'?undefined:g.tabs[0]))}

const _renderSysSG=renderSys;renderSys=function(){
 // tab hiện tại không còn (vd Bí Ẩn chưa mở) -> lấy tab đầu của mục
 const r=_renderSysSG();const g=sgOf(sysTab);sgCur=g.k;
 let n=0;$$('#tabs button').forEach(b=>{const on=sgOf(b.dataset.t).k===g.k;b.hidden=!on;if(on)n++});
 $('#tabs').classList.toggle('one',n<=1);
 const hd=$('#sysw .hd span');if(hd)hd.innerHTML=sgIc(g.k)+'[ '+g.n.toUpperCase()+' ]';
 const x=$('#sysx');if(x)x.textContent=$('#wrap').classList.contains('tm')?'Đóng':'Đóng · '+g.key;
 $$('#sgdock button').forEach(b=>b.classList.toggle('on',b.dataset.sg===g.k));return r};

// phím tắt B / N / M; phím C khi đang ở mục khác thì chuyển về Hệ Thống thay vì đóng
document.addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
 const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable))return;
 let k=SG_KEY[e.code];if(!k&&mode==='sys'&&KM.sys.includes(e.code)&&sgCur!=='sys')k='sys';
 if(!k)return;if(mode==='play'||mode==='pause'||mode==='sys'){e.preventDefault();e.stopImmediatePropagation();openGroup(k)}},true);

// dải nút trên màn hình
{const hud=$('#hud');if(hud){const d=document.createElement('div');d.id='sgdock';d.className='pe';
 d.innerHTML=SG.map(g=>`<button data-sg="${g.k}" title="${g.n} (${g.key})">${sgIc(g.k)}<span>${g.n}</span><kbd>${g.key}</kbd></button>`).join('');hud.appendChild(d);document.body.insertAdjacentHTML('beforeend',SG_DEF);
 d.addEventListener('click',e=>{const b=e.target.closest('[data-sg]');if(!b)return;e.stopPropagation();audioOn();openGroup(b.dataset.sg)})}
 const st=document.createElement('style');st.textContent=`
#sgdock{position:absolute;left:calc(1.2*var(--u));top:calc(11.7*var(--u));width:calc(27*var(--u));display:grid;grid-template-columns:repeat(2,1fr);gap:calc(.35*var(--u));z-index:5}
#sgdock button{display:flex;align-items:center;justify-content:center;gap:calc(.3*var(--u));padding:calc(.35*var(--u)) calc(.2*var(--u));border-radius:calc(.6*var(--u));border:1px solid rgba(160,200,255,.35);background:rgba(10,14,32,.74);color:#e8eeff;font-weight:700;font-size:calc(1.05*var(--u));font-family:inherit;cursor:pointer;white-space:nowrap;min-height:26px;justify-content:flex-start;padding-left:calc(.7*var(--u))}
#sgdock kbd{display:inline;margin-left:auto;margin-right:calc(.4*var(--u));font-size:calc(.8*var(--u));padding:0 4px;border-radius:4px;background:rgba(255,255,255,.12);color:#c8d0f0;font-family:inherit}
#hud #notes{top:calc(21*var(--u))}#sgdock button[data-sg="tr"]{grid-column:1/-1}
#sgdock button:hover,#sgdock button.on{border-color:#ffd166;background:rgba(40,34,10,.82)}
#sgdock .sgi{width:calc(1.9*var(--u));height:calc(1.9*var(--u));flex:none;filter:drop-shadow(0 1px 1px rgba(0,0,0,.6))}
#sgdock button:hover .sgi,#sgdock button.on .sgi{transform:scale(1.12)}
.sys .x{white-space:nowrap;width:auto;min-width:max-content;flex:none;padding:0 calc(1*var(--u))!important}
#sysw .hd span{display:flex;align-items:center;gap:calc(.8*var(--u))}#sysw .hd .sgi{width:calc(3*var(--u));height:calc(3*var(--u));flex:none;filter:drop-shadow(0 0 6px rgba(95,227,255,.5))}
#tabs.one{display:none}#sysc{grid-row:3}
@media (max-width:760px){#sgdock span{display:none}}`;document.head.appendChild(st)}
// mở Hệ Thống không kèm tab (phím C, bấm chân dung) luôn về mục Hệ Thống
{const _os=openSys;openSys=function(tab){if(!tab&&sgOf(sysTab).k!=='sys')tab='status';return _os(tab)}}
// ===== Điện thoại: các mục nằm cùng hàng với nút Túi Đồ, chỉ hiện biểu tượng =====
{const tc=$('#touch'),tb=$('#t-sys');if(tc&&tb){
 tb.innerHTML=sgIc('bag');tb.title='Túi Đồ';sgTouchGuard(tb);
 // nút túi đồ mở thẳng mục Túi Đồ
 tb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopImmediatePropagation();audioOn();openGroup('bag')},true);
 const L=SG.filter(g=>g.k!=='bag');
 L.forEach((g,i)=>{const d=document.createElement('div');d.className='tbtn sgt';d.dataset.sg=g.k;d.title=g.n;d.innerHTML=sgIc(g.k);
  d.style.right=`calc(${(30.6+5.2*(L.length-i)).toFixed(1)}*var(--u))`;if(i===0)d.id='t-sgl';sgTouchGuard(d);
  d.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();audioOn();openGroup(g.k)});tc.appendChild(d)});
 const st=document.createElement('style');st.textContent=`
.sgt{display:none}
.tm .sgt{display:grid;top:calc(1.2*var(--u));width:calc(4.4*var(--u));height:calc(4.4*var(--u));border-radius:calc(1*var(--u));background:#0b0710aa}
.tm .sgt .sgi,.tm #t-sys .sgi{width:72%;height:72%;filter:drop-shadow(0 1px 2px rgba(0,0,0,.7))}
.tm .sgt.on,.tm #t-sys.on{box-shadow:0 0 0 calc(.2*var(--u)) #ffd166}
.tm #sgdock{display:none}.tm #hud #notes{top:calc(15*var(--u))}`;document.head.appendChild(st);
 const mark=()=>{const open=mode==='sys';$$('.sgt').forEach(b=>b.classList.toggle('on',open&&b.dataset.sg===sgCur));tb.classList.toggle('on',open&&sgCur==='bag')};
 const _rs=renderSys;renderSys=function(){const r=_rs();mark();return r};
 const _cs=closeSys;closeSys=function(){const r=_cs.apply(this,arguments);mark();return r};setInterval(()=>{if(mode!=='sys')mark()},400);
 // gradient của biểu tượng cần có trong trang kể cả khi không có HUD
 if(!$('#sgG'))document.body.insertAdjacentHTML('beforeend',SG_DEF)}}
