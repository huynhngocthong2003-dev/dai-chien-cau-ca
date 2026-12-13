'use strict';
// ================= VƯỜN GHÉP (trò ghép vật phẩm) =================
// Kéo 2 vật phẩm giống nhau vào nhau để thành 1 vật phẩm cấp cao hơn: Chiếc Lá → Cây Non → Bụi Cây → Cây Cổ Thụ → Thần Thụ.
// Ba chuỗi gắn với nghề thu thập: Cây (Đốn Gỗ), Đá (Khai Khoáng), Thảo dược (Hái Dược).
// Mỗi lần lấy vật phẩm mới tốn 1 năng lượng (hồi theo thời gian thật). Giao đơn hàng để nhận nguyên liệu nghề phụ, vàng, kinh nghiệm nghề.
const MRG_CH={
 go:{n:'Cây',src:'Túi Lá',p:'go',it:['Chiếc Lá','Cây Non','Bụi Cây','Cây Cổ Thụ','Thần Thụ']},
 da:{n:'Đá',src:'Mỏ Sỏi',p:'khoang',it:['Sỏi','Đá Cuội','Quặng Thô','Thỏi Kim','Bảo Thạch']},
 th:{n:'Thảo dược',src:'Túi Hạt',p:'duoc',it:['Hạt Giống','Mầm Thuốc','Cây Thuốc','Linh Thảo','Tiên Thảo']}};
const MRG_COLS=7,MRG_ROWS=4,MRG_N=MRG_COLS*MRG_ROWS,MRG_MAXL=4,MRG_ENMAX=40,MRG_ENT=45;
function mrgS(){if(!S.mrg)S.mrg={};const m=S.mrg;if(!m.b||m.b.length!==MRG_N)m.b=Array(MRG_N).fill(null);if(m.en==null){m.en=MRG_ENMAX;m.at=Date.now()}m.ord=m.ord||[];m.done=m.done||0;
 // hồi năng lượng theo thời gian thật
 if(m.en<MRG_ENMAX){const k=Math.floor((Date.now()-m.at)/1000/MRG_ENT);if(k>0){m.en=Math.min(MRG_ENMAX,m.en+k);m.at+=k*MRG_ENT*1000}}else m.at=Date.now();
 while(m.ord.length<3)m.ord.push(mrgNewOrd());return m}
function mrgNewOrd(){const ks=Object.keys(MRG_CH),c=ks[Math.floor(Math.random()*ks.length)],r=Math.random();const l=r<.4?1:r<.75?2:r<.95?3:4;return{c,l}}
const mrgTier=c=>{const p=MRG_CH[c].p;try{return Math.min(n12Zt(),Math.floor(n12S().lv[p]/20))}catch(e){return 0}};
function mrgRew(c,l){const t=mrgTier(c),q=Math.pow(2,l)+(l>=4?4:0);return{t,q,g:npP(4*Math.pow(2,l)),xp:5*Math.pow(2,l)}}
function mrgRewTxt(c,l){const R=mrgRew(c,l);const mat=c==='go'?N12M.go[R.t]:c==='da'?N12M.quang[R.t]:HERB[N12_HT[R.t]];return R.q+' '+mat+' · '+fmt(R.g)+' vàng'}
function mrgGive(c,l){const R=mrgRew(c,l),n=n12S();if(c==='go')n.m.go[R.t]+=R.q;else if(c==='da')n.m.quang[R.t]+=R.q;else{const h=npS().h,i=N12_HT[R.t];h[i]=(h[i]||0)+R.q}S.gold+=R.g;n12XP(MRG_CH[c].p,R.xp,R.t);sfx('coin')}

// ----- hình vật phẩm (SVG tự vẽ) -----
function mrgSvg(c,l){const O='#22161c';let s='';
 if(c==='go'){if(l===0)s=`<path d="M8 26C8 14 18 6 27 6c0 10-7 20-19 20z" fill="#6fd46a" stroke="${O}" stroke-width="1.6"/><path d="M9 25L24 10" stroke="#2f7a36" stroke-width="1.4"/>`;
  else if(l===1)s=`<path d="M16 28V15" stroke="#7a5230" stroke-width="2.6"/><path d="M16 17C9 17 6 12 6 8c6 0 10 3 10 9z" fill="#7ee06a" stroke="${O}" stroke-width="1.4"/><path d="M16 15c0-6 4-9 10-9 0 5-3 9-10 9z" fill="#5cc95a" stroke="${O}" stroke-width="1.4"/><ellipse cx="16" cy="28.5" rx="7" ry="2" fill="#6a4a2a"/>`;
  else if(l===2)s=`<ellipse cx="16" cy="28" rx="12" ry="2.5" fill="#00000033"/><circle cx="10" cy="20" r="7" fill="#4fb84a" stroke="${O}" stroke-width="1.4"/><circle cx="22" cy="20" r="7" fill="#45a842" stroke="${O}" stroke-width="1.4"/><circle cx="16" cy="13" r="8" fill="#5fcf58" stroke="${O}" stroke-width="1.4"/><circle cx="13" cy="11" r="2" fill="#ffffff55"/>`;
  else if(l===3)s=`<rect x="13.5" y="17" width="5" height="12" rx="1" fill="#7a5230" stroke="${O}" stroke-width="1.4"/><circle cx="16" cy="11" r="9.5" fill="#3f9e44" stroke="${O}" stroke-width="1.5"/><circle cx="9" cy="15" r="5.5" fill="#46ad48" stroke="${O}" stroke-width="1.3"/><circle cx="23" cy="15" r="5.5" fill="#46ad48" stroke="${O}" stroke-width="1.3"/><circle cx="13" cy="8" r="2.2" fill="#ffffff55"/>`;
  else s=`<circle cx="16" cy="13" r="15" fill="#ffe27a33"/><rect x="13" y="17" width="6" height="12" rx="1" fill="#8a5a2a" stroke="${O}" stroke-width="1.4"/><circle cx="16" cy="11" r="10" fill="#2fd8a0" stroke="${O}" stroke-width="1.5"/><circle cx="8" cy="15" r="5.5" fill="#3ae0b0" stroke="${O}" stroke-width="1.3"/><circle cx="24" cy="15" r="5.5" fill="#3ae0b0" stroke="${O}" stroke-width="1.3"/><circle cx="12" cy="9" r="1.6" fill="#fff6b0"/><circle cx="20" cy="12" r="1.6" fill="#fff6b0"/><circle cx="16" cy="6" r="1.6" fill="#fff6b0"/>`}
 else if(c==='da'){if(l===0)s=`<ellipse cx="11" cy="22" rx="5" ry="4" fill="#9a96a0" stroke="${O}" stroke-width="1.3"/><ellipse cx="20" cy="24" rx="4" ry="3" fill="#86828c" stroke="${O}" stroke-width="1.3"/><ellipse cx="17" cy="17" rx="3.5" ry="3" fill="#aaa6b0" stroke="${O}" stroke-width="1.3"/>`;
  else if(l===1)s=`<path d="M5 24l4-10 9-4 9 6-2 10-12 2z" fill="#8f8a96" stroke="${O}" stroke-width="1.5"/><path d="M10 15l6 3" stroke="#ffffff44" stroke-width="1.5"/>`;
  else if(l===2)s=`<path d="M4 25l4-12 10-6 10 7-2 12-13 2z" fill="#6e6a76" stroke="${O}" stroke-width="1.5"/><path d="M12 14l3 2-2 3zM20 18l3 1-1 3zM14 22l2 1-2 2z" fill="#ff9a4a" stroke="${O}" stroke-width=".8"/>`;
  else if(l===3)s=`<path d="M4 24l5-9h14l5 9z" fill="#f0c04a" stroke="${O}" stroke-width="1.5"/><path d="M9 15h14l-2-3H11z" fill="#ffe08a" stroke="${O}" stroke-width="1.3"/><path d="M8 21h16" stroke="#ffffff66" stroke-width="1.4"/>`;
  else s=`<circle cx="16" cy="16" r="15" fill="#7af0ff33"/><path d="M16 4l10 9-10 15L6 13z" fill="#5ae8ff" stroke="${O}" stroke-width="1.5"/><path d="M6 13h20M16 4l-4 9 4 15 4-15z" fill="none" stroke="#e0fbff" stroke-width="1"/>`}
 else{if(l===0)s=`<ellipse cx="16" cy="19" rx="6" ry="8" fill="#a8743a" stroke="${O}" stroke-width="1.5"/><path d="M16 12v14" stroke="#7a4e22" stroke-width="1.2"/>`;
  else if(l===1)s=`<path d="M16 28V17" stroke="#5a9a3a" stroke-width="2.2"/><path d="M16 19c-5 0-8-3-8-7 5 0 8 3 8 7zM16 18c0-5 3-8 8-8 0 4-3 8-8 8z" fill="#b8f07a" stroke="${O}" stroke-width="1.3"/><ellipse cx="16" cy="28.5" rx="6" ry="1.8" fill="#6a4a2a"/>`;
  else if(l===2)s=`<path d="M16 29V12" stroke="#4a8a3a" stroke-width="2"/><path d="M16 22c-6 0-9-3-9-6 5 0 9 2 9 6zM16 20c0-5 4-7 9-7 0 4-4 7-9 7z" fill="#6fd46a" stroke="${O}" stroke-width="1.3"/><circle cx="16" cy="9" r="4" fill="#ff7aa8" stroke="${O}" stroke-width="1.3"/><circle cx="16" cy="9" r="1.4" fill="#ffe27a"/>`;
  else if(l===3)s=`<circle cx="16" cy="14" r="13" fill="#c88aff33"/><path d="M16 29V11" stroke="#5a7a9a" stroke-width="2"/><path d="M16 23c-7 0-10-3-10-7 6 0 10 3 10 7zM16 20c0-6 4-8 10-8 0 5-4 8-10 8z" fill="#9a8aff" stroke="${O}" stroke-width="1.3"/><circle cx="16" cy="8" r="4.5" fill="#e0a8ff" stroke="${O}" stroke-width="1.3"/>`;
  else s=`<circle cx="16" cy="14" r="15" fill="#ffe27a44"/><path d="M16 29V11" stroke="#c8a040" stroke-width="2"/><path d="M16 23c-7 0-10-3-10-7 6 0 10 3 10 7zM16 20c0-6 4-8 10-8 0 5-4 8-10 8z" fill="#ffd86a" stroke="${O}" stroke-width="1.3"/><path d="M16 2l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#fff6b0" stroke="${O}" stroke-width="1.1"/>`}
 return`<svg viewBox="0 0 32 32">${s}</svg>`}

// ----- lớp phủ -----
let MRG=null;
function mrgOpen(){if(!S)return;mrgS();$('#sysw').hidden=true;mode='mini';let el=$('#mrg');
 if(!el){el=document.createElement('div');el.id='mrg';el.innerHTML='<div class="mrgw"></div><div class="mrgh" hidden></div>';document.body.appendChild(el);mrgBind(el)}
 el.hidden=false;MRG={el,drag:null};mrgRender();clearInterval(mrgOpen.iv);mrgOpen.iv=setInterval(()=>{if(MRG)mrgHead()},1000)}
function mrgClose(){if(!MRG)return;clearInterval(mrgOpen.iv);MRG.el.hidden=true;MRG=null;save();$('#sysw').hidden=false;mode='sys';renderSys()}
function mrgHead(){const m=mrgS(),h=MRG.el.querySelector('.mrgen');if(!h)return;const nx=m.en<MRG_ENMAX?MRG_ENT-Math.floor((Date.now()-m.at)/1000)%MRG_ENT:0;
 h.innerHTML=`<i style="width:${m.en/MRG_ENMAX*100}%"></i><span>Năng lượng ${m.en}/${MRG_ENMAX}${nx?' · +1 sau '+nx+'s':''}</span>`;MRG.el.querySelectorAll('[data-mg]').forEach(b=>b.disabled=m.en<=0)}
function mrgRender(){const m=mrgS(),el=MRG.el.querySelector('.mrgw');const has=(c,l)=>m.b.some(x=>x&&x.c===c&&x.l===l);
 el.innerHTML=`<div class="mrgt"><b>Vườn Ghép</b><div class="mrgen"></div><button class="sbtn alt" data-mbuy>+20 · ${fmt(npP(40))} vàng</button><button class="sbtn" data-mx>Đóng</button></div>
 <div class="mrgm"><div><div class="mrgb">${m.b.map((x,i)=>`<div class="mc" data-mc="${i}">${x?`<div class="mi l${x.l}" data-mi="${i}" title="${MRG_CH[x.c].it[x.l]}">${mrgSvg(x.c,x.l)}<em>${x.l+1}</em></div>`:''}</div>`).join('')}</div>
 <div class="mrgs">${Object.keys(MRG_CH).map(c=>`<button class="sbtn mgb" data-mg="${c}">${mrgSvg(c,0)}<span>${MRG_CH[c].src}</span></button>`).join('')}<div class="mbin" data-mbin><span>Thu hoạch</span><small>Thả cấp 5 vào đây</small></div></div></div>
 <div class="mrgo"><small>Đơn hàng · đã giao ${m.done}</small>${m.ord.map((o,i)=>`<div class="mo ${has(o.c,o.l)?'ok':''}" data-mo="${i}"><div class="mi l${o.l}">${mrgSvg(o.c,o.l)}<em>${o.l+1}</em></div><div><b>${MRG_CH[o.c].it[o.l]}</b><small>${mrgRewTxt(o.c,o.l)}</small></div><button class="sbtn" data-mgive="${i}" ${has(o.c,o.l)?'':'disabled'}>Giao</button></div>`).join('')}
 <small class="mrgtip">Kéo 2 vật giống nhau vào nhau để ghép.</small></div></div>`;mrgHead()}
function mrgSpawn(c){const m=mrgS();if(m.en<=0){sfx('nope');return}const e=m.b.map((x,i)=>x?-1:i).filter(i=>i>=0);if(!e.length){sfx('nope');mrgToast('Bàn đầy, hãy ghép bớt');return}
 const i=e[Math.floor(Math.random()*e.length)];m.b[i]={c,l:Math.random()<.06?1:0};if(m.en>=MRG_ENMAX)m.at=Date.now();m.en--;sfx('ui');mrgRender();mrgPop(i)}
function mrgPop(i){const d=MRG.el.querySelector(`[data-mc="${i}"] .mi`);if(d){d.classList.add('pop');setTimeout(()=>d.classList.remove('pop'),260)}}
function mrgToast(t){const h=MRG.el.querySelector('.mrgtip');if(h){h.textContent=t;h.classList.add('warn');clearTimeout(mrgToast.t);mrgToast.t=setTimeout(()=>{if(MRG){h.textContent='Kéo 2 vật giống nhau vào nhau để ghép.';h.classList.remove('warn')}},1600)}}
function mrgDrop(from,tgt){const m=mrgS(),a=m.b[from];if(!a)return;
 if(tgt.mc!=null){const to=+tgt.mc;if(to===from)return;const b=m.b[to];
  if(b&&b.c===a.c&&b.l===a.l&&a.l<MRG_MAXL){m.b[to]={c:a.c,l:a.l+1};m.b[from]=null;n12XP(MRG_CH[a.c].p,1+a.l,null);sfx(a.l+1>=MRG_MAXL?'lvl':'ting');mrgRender();mrgPop(to);if(a.l+1>=3)mrgToast(MRG_CH[a.c].it[a.l+1]+'!');return}
  if(b&&b.c===a.c&&b.l===a.l)mrgToast('Đã ở cấp cao nhất');m.b[to]=a;m.b[from]=b;mrgRender();return}
 if(tgt.mo!=null){const o=m.ord[+tgt.mo];if(o&&o.c===a.c&&o.l===a.l){m.b[from]=null;mrgDone(+tgt.mo)}else mrgToast('Không đúng món đơn cần');return}
 if(tgt.mbin!=null){if(a.l<MRG_MAXL){mrgToast('Chỉ thu hoạch vật cấp 5');return}m.b[from]=null;mrgGive(a.c,MRG_MAXL);if(Math.random()<.25){const n=n12S(),z=n12Zt();n.m.cv[z]++;mrgToast('Kèm 1 Cổ Vật: '+N12M.cv[z])}else mrgToast('Thu hoạch: '+mrgRewTxt(a.c,MRG_MAXL));m.done++;mrgRender()}}
function mrgDone(i){const m=mrgS(),o=m.ord[i];mrgGive(o.c,o.l);m.done++;m.ord.splice(i,1);m.ord.push(mrgNewOrd());mrgToast('Đã giao: '+mrgRewTxt(o.c,o.l));save();mrgRender()}
function mrgBind(el){const gh=el.querySelector('.mrgh');
 el.addEventListener('click',e=>{const b=e.target.closest('[data-mg],[data-mx],[data-mbuy],[data-mgive]');if(!b||b.disabled)return;const d=b.dataset,m=mrgS();
  if(d.mg)mrgSpawn(d.mg);else if(d.mx!=null)mrgClose();else if(d.mbuy!=null){if(m.en<MRG_ENMAX&&npPay(npP(40))){m.en=Math.min(MRG_ENMAX,m.en+20);mrgRender()}}
  else if(d.mgive!=null){const o=m.ord[+d.mgive],j=m.b.findIndex(x=>x&&x.c===o.c&&x.l===o.l);if(j>=0){m.b[j]=null;mrgDone(+d.mgive)}}});
 el.addEventListener('pointerdown',e=>{const it=e.target.closest('[data-mi]');if(!it||!MRG)return;e.preventDefault();const i=+it.dataset.mi,x=mrgS().b[i];if(!x)return;
  MRG.drag={i,x0:e.clientX,y0:e.clientY};gh.innerHTML=it.innerHTML;gh.className='mrgh mi l'+x.l;gh.hidden=false;const r=it.getBoundingClientRect();gh.style.width=r.width+'px';gh.style.height=r.height+'px';mrgGh(e);it.style.opacity=.3;mrgToast(MRG_CH[x.c].it[x.l]+(x.l<MRG_MAXL?' → '+MRG_CH[x.c].it[x.l+1]:' · cấp cao nhất'));
  el.querySelectorAll('[data-mi]').forEach(d=>{const y=mrgS().b[+d.dataset.mi];if(+d.dataset.mi!==i&&y&&y.c===x.c&&y.l===x.l)d.classList.add('mt')})});
 const mrgGh=e=>{gh.style.left=e.clientX+'px';gh.style.top=e.clientY+'px'};
 window.addEventListener('pointermove',e=>{if(MRG&&MRG.drag)mrgGh(e)});
 window.addEventListener('pointerup',e=>{if(!MRG||!MRG.drag)return;const D0=MRG.drag;MRG.drag=null;gh.hidden=true;const t=document.elementFromPoint(e.clientX,e.clientY);
  const c=t&&t.closest('[data-mc],[data-mo],[data-mbin]');if(c)mrgDrop(D0.i,{mc:c.dataset.mc,mo:c.dataset.mo,mbin:c.hasAttribute('data-mbin')?1:null});else mrgRender()});
 window.addEventListener('keydown',e=>{if(MRG&&e.code==='Escape'){e.preventDefault();e.stopPropagation();mrgClose()}},true)}

// nút mở trong bảng Nghề
if(typeof n12Panel==='function'){const _p=n12Panel;n12Panel=function(){const h=_p();const m=S&&S.mrg?mrgS():null;
 return h.replace('<div class="n12bf">',`<button class="sbtn mgo" data-mopen>Vườn Ghép${m?' · '+m.en+'/'+MRG_ENMAX:''}</button><div class="n12bf">`)};if(typeof EXTRA_P!=='undefined')EXTRA_P.n12=n12Panel}
$('#sysc').addEventListener('click',e=>{if(e.target.closest('[data-mopen]')){sfx('ui');mrgOpen()}});
{const st=document.createElement('style');st.textContent=`
#mrg{position:fixed;inset:0;background:#000b;z-index:60;display:flex;align-items:center;justify-content:center;touch-action:none;user-select:none}#mrg[hidden]{display:none}
.mrgw{background:linear-gradient(#173a2a,#0f2620);border:2px solid #6fd46a88;border-radius:14px;padding:8px 10px;width:min(96vw,780px);max-height:96vh;box-sizing:border-box;color:#e6f2ff;font-family:'Be Vietnam Pro',sans-serif}
.mrgt{display:flex;align-items:center;gap:8px;margin-bottom:6px}.mrgt b{font-size:17px;color:#bfffcf}.mrgt .sbtn{padding:3px 9px;font-size:12px}
.mrgen{flex:1;position:relative;height:18px;background:#ffffff14;border-radius:9px;overflow:hidden}.mrgen i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#ffd24a,#7dff9a)}.mrgen span{position:relative;font-size:11px;font-weight:700;padding-left:8px;line-height:18px;text-shadow:0 1px 2px #000}
.mrgm{display:grid;grid-template-columns:auto 1fr;gap:10px}
.mrgb{display:grid;grid-template-columns:repeat(${MRG_COLS},var(--mc));gap:3px;--mc:min(50px,calc((96vh - 140px)/${MRG_ROWS}),calc((96vw - 260px)/${MRG_COLS}))}
.mc{width:var(--mc);height:var(--mc);background:#ffffff0f;border:1px solid #6fd46a2a;border-radius:8px;box-sizing:border-box;position:relative}
.mi{width:100%;height:100%;position:relative;cursor:grab;border-radius:8px;display:flex;align-items:center;justify-content:center;touch-action:none}
.mi svg{width:86%;height:86%;pointer-events:none}.mi em{position:absolute;right:2px;bottom:0;font:800 10px 'Be Vietnam Pro';color:#fff;text-shadow:0 1px 2px #000;pointer-events:none}
.mi.l2{background:#7dff9a14}.mi.l3{background:#c88aff22}.mi.l4{background:#ffd24a2a;box-shadow:0 0 8px #ffd24a66 inset}
.mi.mt{outline:2px dashed #ffd24a;animation:mrgB .6s infinite alternate}.mi.pop{animation:mrgP .26s}
@keyframes mrgB{to{transform:scale(1.08)}}@keyframes mrgP{0%{transform:scale(.4)}70%{transform:scale(1.15)}}
.mrgh{position:fixed;z-index:61;pointer-events:none;transform:translate(-50%,-50%) scale(1.15);filter:drop-shadow(0 4px 6px #000a)}
.mrgs{display:flex;gap:5px;margin-top:6px;align-items:stretch}.mgb{display:flex;align-items:center;gap:3px;padding:2px 7px;font-size:11px}.mgb svg{width:22px;height:22px}
.mbin{flex:1;border:1.5px dashed #ffd24a88;border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11px;color:#ffd27a;line-height:1.1}.mbin small{font-size:9.5px;color:#b8cfe0}
.mrgo{display:flex;flex-direction:column;gap:5px;min-width:0}.mrgo>small{color:#8fb3c9;font-size:11px}
.mo{display:grid;grid-template-columns:38px 1fr auto;gap:6px;align-items:center;background:#ffffff0d;border:1px solid #6fd46a33;border-radius:9px;padding:4px}.mo.ok{border-color:#7dff9a}
.mo .mi{width:38px;height:38px;cursor:default}.mo b{font-size:12px;display:block}.mo small{font-size:10.5px;color:#9fefff}.mo .sbtn{padding:3px 8px;font-size:11px}
.mrgtip{color:#b8cfe0;font-size:11px}.mrgtip.warn{color:#ffd24a}
.mgo{margin-top:4px;padding:3px 8px;font-size:11.5px;align-self:flex-start}`;document.head.appendChild(st)}
