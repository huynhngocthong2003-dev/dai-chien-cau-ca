'use strict';
// ================= BỐ CỤC: chữ cố định trong bảng, thanh trượt riêng, nút ✕ góc phải =================
{const st=document.createElement('style');st.textContent=`
/* chữ & kích thước cố định trong mọi bảng */
.ov,#sysw{--u:8px}
.panel{max-height:calc(100cqh - 28px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;position:relative;font-size:14px}
.panel::-webkit-scrollbar,.sc::-webkit-scrollbar{display:none}.sc{scrollbar-width:none;overscroll-behavior:contain}
.panel h2{font-size:26px;padding:0 34px}.panel p{font-size:13px}
.ov .gbtn,.menu .gbtn{font-size:16px!important;min-height:42px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.setp{width:min(560px,calc(100cqw - 24px));max-width:none;font-size:14px}
.srow2{grid-template-columns:minmax(110px,auto) 1fr 52px;font-size:14px}.srow2 span{white-space:nowrap}
.srow2 select{max-width:100%!important;min-width:0;font-size:13px}.srow2:has(select){grid-template-columns:minmax(110px,auto) 1fr auto}
.setp h4{font-size:12px}.keyg{font-size:13px}.kb{font-size:13px}
.sys{height:calc(100cqh - 24px);max-height:640px;width:min(calc(100cqw - 20px),1000px)}
.sys .hd{font-size:17px}.tabs button{font-size:13px}.sc{font-size:13px}
.sys .x{width:36px;height:36px;padding:0;font-size:18px;border-radius:10px;display:grid;place-items:center}
/* thanh trượt riêng (hiện cả trên iPhone) */
.rail{position:absolute;width:6px;border-radius:4px;background:#ffffff1a;z-index:40;touch-action:none}
.rail i{position:absolute;left:-3px;right:-3px;border-radius:6px;background:linear-gradient(#ffd27a,#ffb13d);box-shadow:0 0 6px #ffb13d88;cursor:grab}
.rail.sysr i{background:linear-gradient(#bff4ff,#5fe3ff);box-shadow:0 0 6px #5fe3ff88}
.xc{position:absolute;z-index:41;width:36px;height:36px;border-radius:10px;border:1px solid #ffffff44;background:#00000066;color:#fff;font:800 18px/1 'Baloo 2',sans-serif;display:grid;place-items:center;cursor:pointer;padding:0}
.xc:hover{background:#ff5a5a55;border-color:#ff8a8a}
/* màn hình chính: 2 cột khi màn hình ngang */
#title .logo b{padding-top:.3em}
#title .logo small{margin-bottom:.2em}
#title .menu .gbtn{padding:6px 16px}
#title .menu .note2{font-size:11px}
@container (min-aspect-ratio:4/3){
 #title{grid-template-columns:minmax(0,1.25fr) minmax(250px,330px);grid-template-rows:1fr;column-gap:4cqw;padding:3cqh 6cqw}
 #title .logo{margin:0;align-self:center}
 #title .logo b{font-size:clamp(28px,min(6.6cqw,15cqh),116px);white-space:nowrap}
 #title .logo small{font-size:clamp(8px,1.15cqw,15px);letter-spacing:.35em;white-space:nowrap}
 #title .logo span{font-size:clamp(10px,1.25cqw,15px);white-space:nowrap}
 #title .menu{margin:0;width:100%;align-self:center;gap:8px;padding:14px;border-radius:16px;background:#0a0612a6;box-shadow:0 0 0 1px #ffd16633,0 10px 30px #0008;backdrop-filter:blur(4px);max-height:calc(100cqh - 20px);overflow:auto}
}
@container (max-height:340px){#title .menu{gap:6px;padding:10px}#title .menu .gbtn{min-height:38px;font-size:15px!important}#title .menu .note2{display:none}}
`;document.head.appendChild(st)}

// Bảng nào thì nút đóng nào
const XMAP={setw:'[data-a=close]',slotw:'[data-a=close]',keys:'[data-a=back]',menu:'[data-a=resume]'};
function uiFix(){
 for(const ov of document.querySelectorAll('.ov')){const pn=ov.querySelector(':scope > .panel');if(!pn)continue;
  const show=!ov.hidden&&pn.offsetParent!==null;rail(ov,pn,show,'');
  const sel=XMAP[ov.id];if(!sel)continue;let x=ov.querySelector(':scope > .xc');
  if(!x){x=document.createElement('button');x.className='xc';x.type='button';x.textContent='✕';x.title='Đóng';x.setAttribute('aria-label','Đóng');
   x.onclick=e=>{e.stopPropagation();const b=ov.querySelector(sel);if(b)b.click();else ov.hidden=true};ov.appendChild(x)}
  if(show){const o=ov.getBoundingClientRect(),r=pn.getBoundingClientRect();x.style.left=(r.right-o.left-46)+'px';x.style.top=(r.top-o.top+10)+'px';if(x.hidden)x.hidden=false}else if(!x.hidden)x.hidden=true}
 const sw=document.getElementById('sysw'),sc=document.getElementById('sysc');if(sw&&sc)rail(sw,sc,!sw.hidden,'sysr')}
function rail(host,el,show,cls){let r=el._rail;
 if(!r){r=document.createElement('div');r.className='rail '+cls;r.innerHTML='<i></i>';host.appendChild(r);el._rail=r;
  el.addEventListener('scroll',()=>place(host,el),{passive:true});
  const th=r.firstChild;let drag=null;
  const mv=e=>{if(!drag)return;const k=(el.scrollHeight-el.clientHeight)/Math.max(1,drag.h-drag.t);el.scrollTop=drag.s+(e.clientY-drag.y)*k;e.preventDefault()};
  th.addEventListener('pointerdown',e=>{drag={y:e.clientY,s:el.scrollTop,h:r.clientHeight,t:th.offsetHeight};th.setPointerCapture(e.pointerId);e.stopPropagation();e.preventDefault()});
  th.addEventListener('pointermove',mv);th.addEventListener('pointerup',()=>drag=null);th.addEventListener('pointercancel',()=>drag=null);
  r.addEventListener('pointerdown',e=>{if(e.target!==r)return;const b=r.getBoundingClientRect();el.scrollTop=(e.clientY-b.top)/b.height*(el.scrollHeight-el.clientHeight);e.stopPropagation()})}
 const rh=!show||el.scrollHeight<=el.clientHeight+2;if(r.hidden!==rh)r.hidden=rh;if(!r.hidden)place(host,el)}
function place(host,el){const r=el._rail;if(!r||r.hidden)return;const o=host.getBoundingClientRect(),b=el.getBoundingClientRect(),pad=host.id==='sysw'?0:12;
 const top=b.top-o.top+pad+(host.id!=='sysw'&&XMAP[host.id]?44:0),h=b.height-pad*2-(host.id!=='sysw'&&XMAP[host.id]?44:0);
 r.style.left=(b.right-o.left-(host.id==='sysw'?-2:9))+'px';r.style.top=top+'px';r.style.height=Math.max(30,h)+'px';
 const th=r.firstChild,vis=el.clientHeight/el.scrollHeight,tH=Math.max(28,h*vis),k=el.scrollTop/Math.max(1,el.scrollHeight-el.clientHeight);
 th.style.height=tH+'px';th.style.top=((h-tH)*k)+'px'}
setInterval(uiFix,200);window.addEventListener('resize',uiFix);
{const x=document.getElementById('sysx');if(x){x.textContent='✕';x.title='Đóng (C)';x.setAttribute('aria-label','Đóng')}}
