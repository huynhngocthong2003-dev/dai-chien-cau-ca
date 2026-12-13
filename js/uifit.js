'use strict';
// ================= GIAO DIỆN CỐ ĐỊNH: KHÔNG TRƯỢT LÊN XUỐNG =================
// Mọi khung bảng (Hệ Thống, túi đồ, lò rèn, cài đặt, xếp hạng…) giữ cố định, không cuộn:
//   1) nội dung hơi dài → tự thu nhỏ vừa khung (không nhỏ hơn FIT_MIN);
//   2) danh sách quá dài → chia trang, có thanh «‹ Trang x/y ›», lăn chuột hoặc vuốt ngang để lật.
// Trang đang xem được giữ lại khi bảng vẽ lại (bấm nút, cập nhật số liệu…).
const FIT_SEL=['#sysc','.g3stage','.g3fcol','.g3pop','.ipop','.setp','.info','.clist','.rk-l','.acc-hist','.mp-l','.bgrid'];
const FIT_MIN=.8,FIT_PAGE_Z=.86;
// khối không được cắt ra (sơ đồ, lưới có cấu trúc): thu nhỏ nguyên khối cho vừa một trang
const FIT_NOSPLIT='.jtwrap,.jtg,.jtd,.me,canvas,svg,table,img,.npbn';
const FIT={pg:{},busy:0,last:new WeakMap()};
const fitKey=b=>(b.id||b.className.split(' ')[0])+(b.id==='sysc'&&typeof sysTab!=='undefined'?':'+sysTab:'');
const fitVis=el=>el.offsetParent!==null&&el.clientHeight>40;
const isHead=el=>/^H[1-6]$/.test(el.tagName)||el.classList.contains('cxt');
function fitUnwrap(b){const w=b.querySelector(':scope>.fzw');if(!w)return;while(w.firstChild)b.insertBefore(w.firstChild,w);w.remove()}
function fitReset(b){fitUnwrap(b);b.classList.remove('fzc');for(const el of b.querySelectorAll('.fzb')){el.classList.remove('fzb');el.style.removeProperty('zoom')}b.classList.remove('fz','fzp');b.style.removeProperty('--fz');for(const el of b.querySelectorAll('.fzh'))el.classList.remove('fzh');const pg=b.querySelector(':scope>.fzpg');if(pg)pg.remove()}
// tab dạng bảng điều khiển (Trạng thái, Cấp Độ, Cửa Hàng): luôn gọn trong MỘT khung, không chia trang
const FIT_ONE=['status','lv','shop','cg','gear'];
// tab dài theo chiều dọc (cây Chuyển Chức): cho kéo xuống thay vì chia trang
const FIT_SCROLL=['job'];
const fitScroll=b=>b.id==='sysc'&&typeof sysTab!=='undefined'&&FIT_SCROLL.includes(sysTab);
// popup trang bị (.ipop): không chia trang (nút Mặc/Tháo luôn thấy được), chỉ thu nhỏ cho vừa
const fitOne=b=>b.classList.contains('ipop')||b.id==='sysc'&&typeof sysTab!=='undefined'&&FIT_ONE.includes(sysTab);
function fitBox(b){fitReset(b);b.classList.remove('fzc','fzs');if(fitScroll(b)){b.classList.add('fzs');return}const H=b.clientHeight;if(!H||b.scrollHeight<=H+2)return;
 // thu nhỏ bằng transform (không dùng zoom: Safari/iPhone thu khung mà không thu chữ → chữ tràn, nút bị che)
 if(fitOne(b)){b.classList.add('fzc');if(b.scrollHeight<=H+2)return;
  const cs=getComputedStyle(b),iw=b.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),ih=H-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
  const w=document.createElement('div');w.className='fzw';for(const k of ['display','flexDirection','flexWrap','gap','alignItems','justifyContent','gridTemplateColumns','gridTemplateRows'])w.style[k]=cs[k];
  while(b.firstChild)w.appendChild(b.firstChild);b.appendChild(w);
  let z=1;for(let i=0;i<8;i++){w.style.width=(iw/z)+'px';w.style.height=(ih/z)+'px';const need=w.scrollHeight;if(need<=ih/z+2||z<=.451)break;z=Math.max(.45,Math.min(z*.98,ih/need))}
  w.style.width=(iw/z)+'px';w.style.height=(ih/z)+'px';w.style.transform='scale('+z.toFixed(4)+')';b._fzZ=z;return}
 // 1) thu nhỏ
 b.classList.add('fz');let z=Math.max(FIT_MIN,H/b.scrollHeight);for(let i=0;i<3;i++){b.style.setProperty('--fz',z.toFixed(3));if(b.scrollHeight<=H+2)return;z=Math.max(FIT_MIN,z*H/b.scrollHeight);if(z<=FIT_MIN+.001){b.style.setProperty('--fz',z.toFixed(3));if(b.scrollHeight<=H+2)return;break}}
 // 2) chia trang
 z=Math.max(z,FIT_PAGE_Z);b.style.setProperty('--fz',z.toFixed(3));b.classList.add('fzp');
 const pager=document.createElement('div');pager.className='fzpg';pager.innerHTML='<button data-fz="-1" aria-label="Trang trước">'+icSvg('chl')+'</button><span></span><button data-fz="1" aria-label="Trang sau">'+icSvg('chr')+'</button>';b.appendChild(pager);
 fitPaginate(b,z,pager,H-pager.offsetHeight-6,0)}
function fitPaginate(b,z,pager,avail,tries){for(const el of b.querySelectorAll('.fzh'))el.classList.remove('fzh');const H=b.clientHeight,top0=b.getBoundingClientRect().top;
 // khối = con trực tiếp; khối cao hơn khung thì tách thành các con của nó
 const B=[],walk=(el,d)=>{for(const c of el.children){if(c===pager)continue;const h=c.getBoundingClientRect().height;if(!h)continue;if(h>avail*.85&&c.children.length>1&&d<4&&!c.matches(FIT_NOSPLIT))walk(c,d+1);else B.push(c)}};walk(b,0);
 if(!B.length)return;
 for(const el of B){const h=el.getBoundingClientRect().height;if(h>avail){const f=Math.max(.4,avail/h),base=el.parentElement===b?z:1;el.classList.add('fzb');el.style.zoom=(base*f).toFixed(3)}}const R=B.map(el=>{const r=el.getBoundingClientRect();return{el,t:r.top-top0,b:r.bottom-top0}});
 let page=0,st=R[0].t;R.forEach((r,i)=>{if(i&&r.b-st>avail&&r.t>st+1){page++;st=r.t}r.p=page});
 for(let i=R.length-2;i>=0;i--)if(isHead(R[i].el)&&R[i+1].p!==R[i].p)R[i].p=R[i+1].p; // tiêu đề đi cùng nội dung
 const n=page+1,k=fitKey(b);let cur=Math.max(0,Math.min(n-1,FIT.pg[k]||0));FIT.pg[k]=cur;
 for(const r of R)if(r.p!==cur)r.el.classList.add('fzh');
 // khung chứa không còn con nào hiện → ẩn luôn (kể cả tiêu đề của nó)
 const hideEmpty=el=>{for(const c of el.children){if(c===pager||c.classList.contains('fzh'))continue;if(c.children.length&&!B.includes(c)){hideEmpty(c);if(![...c.children].some(x=>!x.classList.contains('fzh')))c.classList.add('fzh')}}};hideEmpty(b);
 pager.querySelector('span').textContent='Trang '+(cur+1)+' / '+n;pager.style.display=n>1?'':'none';pager.querySelector('[data-fz="-1"]').disabled=cur<=0;pager.querySelector('[data-fz="1"]').disabled=cur>=n-1;b._fzN=n;
 let bot=0;for(const r of R)if(r.p===cur&&!r.el.classList.contains('fzh')){const q=r.el.getBoundingClientRect();if(q.height)bot=Math.max(bot,q.bottom-top0)}
 const lim=H-pager.offsetHeight-4;if(bot>lim+2&&tries<3)fitPaginate(b,z,pager,avail-(bot-lim)-4,tries+1)}
// ---- ít chữ: đoạn mô tả dài thu vào nút "?" (rê chuột hoặc chạm để xem) ----
const TX_MIN_WORDS=10;
function terse(root){for(const el of root.querySelectorAll('p,small')){if(el._tx||el.closest('.fzpg,.txpop,button,label,select,.dmgb'))continue;if(el.querySelector('button,input,select,canvas,img'))continue;
 const t=el.textContent.replace(/\s+/g,' ').trim(),w=(t.match(/[A-Za-zÀ-ỹ]+/g)||[]).length;if(w<TX_MIN_WORDS)continue;el._tx=1;el.classList.add('txh');
 let pv0=el.previousElementSibling;while(pv0&&pv0.classList.contains('txh'))pv0=pv0.previousElementSibling;if(pv0&&pv0.classList.contains('txi')){pv0.dataset.tx+='\n'+t;pv0.title=pv0.dataset.tx;continue}
 const i=document.createElement('button');i.type='button';i.className='txi';i.textContent='?';i.title=t;i.dataset.tx=t;
 const pv=el.previousElementSibling;if(pv&&/^(H[1-6]|B|STRONG)$/.test(pv.tagName)&&!pv.querySelector('.txi'))pv.appendChild(i);else if(el.parentElement&&/^(SPAN|B|LABEL)$/.test(el.parentElement.tagName)||el.tagName==='SMALL')el.before(i);else el.before(i)}}
let txPop=null;const txClose=()=>{if(txPop){txPop.remove();txPop=null}};
document.addEventListener('click',e=>{const i=e.target.closest&&e.target.closest('.txi');if(!i){if(txPop&&!e.target.closest('.txpop'))txClose();return}e.stopPropagation();e.preventDefault();
 const same=txPop&&txPop._for===i;txClose();if(same)return;txPop=document.createElement('div');txPop.className='txpop';txPop.textContent=i.dataset.tx;txPop._for=i;document.body.appendChild(txPop);
 const r=i.getBoundingClientRect(),w=Math.min(300,innerWidth-16);txPop.style.width=w+'px';const x=Math.max(8,Math.min(innerWidth-w-8,r.left-w/2));let y=r.bottom+6;if(y+txPop.offsetHeight>innerHeight-8)y=Math.max(8,r.top-txPop.offsetHeight-6);txPop.style.left=x+'px';txPop.style.top=y+'px'},true);
function fitAll(){if(FIT.busy)return;FIT.busy=1;try{txClose();for(const s of ['#sysw','.ov:not([hidden]):not(#endov):not(#deadov)'])for(const r of document.querySelectorAll(s))if(r.offsetParent!==null||r.id==='sysw')terse(r);const L=[];for(const s of FIT_SEL)for(const b of document.querySelectorAll(s))if(!L.includes(b)&&fitVis(b))L.push(b);
 for(const b of L)if(!L.some(o=>o!==b&&o.contains(b)&&o.classList.contains('fzp'))){if(b._fzSig===fitSig(b))continue;fitBox(b);b._fzSig=fitSig(b)}
 // khung ngoài (.panel) còn tràn thì thu nhỏ cả khung
 for(const pn of document.querySelectorAll('.panel')){if(!fitVis(pn))continue;pn.style.removeProperty('--pz');pn.classList.remove('fzo');if(pn.scrollHeight>pn.clientHeight+2){pn.classList.add('fzo');const z=Math.max(.6,pn.clientHeight/pn.scrollHeight);pn.style.setProperty('--pz',z.toFixed(3))}}}
 catch(e){console.error(e)}finally{FIT.mo&&FIT.mo.takeRecords();FIT.busy=0}}
// chữ ký khung: nội dung + kích thước không đổi → không đo lại (tránh nhảy giao diện, mất cú chạm)
const fitSig=b=>b.clientWidth+'x'+b.clientHeight+'|'+fitKey(b)+'|'+b.innerHTML;
let fitRAF=0;const fitSoon=()=>{if(fitRAF)return;fitRAF=requestAnimationFrame(()=>{fitRAF=0;fitAll()})};
function fitFlip(b,d){if(!b||!b._fzN)return;const k=fitKey(b),n=b._fzN,c=Math.max(0,Math.min(n-1,(FIT.pg[k]||0)+d));if(c===FIT.pg[k])return;FIT.pg[k]=c;fitBox(b);b._fzSig=fitSig(b);FIT.mo&&FIT.mo.takeRecords();try{sfx('ui')}catch(e){}}
document.addEventListener('click',e=>{const t=e.target.closest('.fzpg button');if(!t)return;e.stopPropagation();e.preventDefault();fitFlip(t.closest('.fzp'),+t.dataset.fz)},true);
let fitWh=0;document.addEventListener('wheel',e=>{const b=e.target.closest&&e.target.closest('.fzp');if(!b)return;e.preventDefault();const now=performance.now();if(now-fitWh<260)return;fitWh=now;fitFlip(b,e.deltaY>0||e.deltaX>0?1:-1)},{passive:false});
let fitTs=null;document.addEventListener('touchstart',e=>{const b=e.target.closest&&e.target.closest('.fzp');fitTs=b?{b,x:e.touches[0].clientX,y:e.touches[0].clientY}:null},{passive:true});
document.addEventListener('touchend',e=>{if(!fitTs)return;const t=e.changedTouches[0],dx=t.clientX-fitTs.x,dy=t.clientY-fitTs.y;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3)fitFlip(fitTs.b,dx<0?1:-1);else if(Math.abs(dy)>60&&Math.abs(dy)>Math.abs(dx)*1.3)fitFlip(fitTs.b,dy<0?1:-1);fitTs=null},{passive:true});
const FIT_Q=FIT_SEL.join(',')+',.panel,#sysw';
FIT.mo=new MutationObserver(rs=>{if(FIT.busy)return;for(const r of rs){const t=r.target.nodeType===1?r.target:r.target.parentElement;if(t&&t.closest&&(t.closest(FIT_Q)||(r.type==='attributes'&&(t.matches('.ov,.panel')||t.querySelector(FIT_Q))))){fitSoon();return}}});FIT.mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
addEventListener('resize',fitSoon);
{const st=document.createElement('style');st.textContent=`
${FIT_SEL.join(',')}{overflow:hidden!important;scrollbar-width:none}
.panel{overflow:hidden!important}
.rail{display:none!important}
.txh{display:none!important}
.txi{display:inline-grid;place-items:center;width:17px;height:17px;margin:0 4px;padding:0;border-radius:50%;border:1px solid #ffd16699;background:#ffd16622;color:#ffe08a;font:900 11px/1 sans-serif;cursor:help;vertical-align:middle;flex:none}
.txi:hover{background:#ffd16655}
.txpop{white-space:pre-line;position:fixed;z-index:99999;padding:8px 10px;border-radius:10px;background:#0b1424f2;border:1px solid #ffd16688;box-shadow:0 8px 24px #000a;color:#dfe8f6;font:500 12.5px/1.45 'Be Vietnam Pro',sans-serif;pointer-events:auto}
.fz>:not(.fzpg){zoom:var(--fz,1)}
.fzw{transform-origin:0 0;flex:none;box-sizing:border-box;margin:0;padding:0}
.ipop{max-height:calc(100% - 5*var(--u));overflow:hidden}
.ipop .g3top{justify-content:flex-start;margin-top:calc(.5*var(--u))}
.ipop .ph>div{padding-right:calc(2.4*var(--u))}
.fzo>*{zoom:var(--pz,1)}
.fzh{display:none!important}
#sysc.fzs{overflow-y:auto!important;overflow-x:hidden!important;touch-action:pan-y;-webkit-overflow-scrolling:touch;scrollbar-width:thin}
.fzc .dmgb,.fzc .srow .nm small,.fzc .der>p,.fzc .respec>span{display:none!important}
.fzc .st{gap:calc(1*var(--u))}.fzc .srow{padding:1px 0}.fzc .alloc h4,.fzc .der h4{margin:0 0 2px}
.fzc .me canvas{width:min(calc(12*var(--u)),22vh)!important;height:auto!important}.fzc .me .kv{margin-top:2px}
.fzc .acts{margin-top:4px}.fzc .respec{margin-top:4px;padding-top:4px}.fzc .pm{min-height:30px;min-width:30px}
.fzp .ql{display:grid;grid-template-columns:1fr 1fr;gap:6px}.fzp .ql>*{margin:0}
.fzp:not(.ipop){position:relative}
.fzp>:not(.fzpg){height:auto!important;min-height:0!important;flex-shrink:0!important;align-items:start!important}.fzp>:not(.fzpg)>*{height:auto!important;min-height:0!important}
.fzpg{grid-column:1/-1;width:100%;flex-shrink:0;position:sticky;bottom:0;display:flex;align-items:center;justify-content:center;gap:12px;padding:4px 0 2px;margin-top:4px;background:linear-gradient(#0000,#0b1424e6 40%);z-index:3}
.fzpg span{font:800 12px 'Be Vietnam Pro',sans-serif;color:#ffe08a;letter-spacing:.04em;min-width:96px;text-align:center}
.fzpg button{width:34px;height:26px;border-radius:8px;border:1px solid #ffd16688;background:linear-gradient(#2a3a5a,#16213a);color:#ffe08a;font:900 18px/1 sans-serif;cursor:pointer}
.fzpg button:disabled{opacity:.3;cursor:default}
.fzpg button:not(:disabled):hover{background:linear-gradient(#3a5080,#1e2e50)}`;document.head.appendChild(st)}
