'use strict';
// ================= LÕI: tiện ích, ngẫu nhiên, điều khiển (phím + cảm ứng) =================
const T=16;                       // 1 ô = 16 điểm ảnh = 1 mét
const $=s=>document.querySelector(s);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
const fmt=n=>Math.round(n).toLocaleString('vi-VN');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function rng(seed){let s=(seed>>>0)||1;return()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296}}
function hash2(x,y,s){let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,982451653))|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
function noise1(x,s){const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lerp(hash2(i,0,s),hash2(i+1,0,s),u)}
function strSeed(str){let h=2166136261;for(const c of String(str)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function mkCv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;return[c,x]}
const P=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
function shade(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;
 if(k>0){r+=(255-r)*k;g+=(255-g)*k;b+=(255-b)*k}else{r*=1+k;g*=1+k;b*=1+k}
 return'#'+[r,g,b].map(v=>clamp(Math.round(v),0,255).toString(16).padStart(2,'0')).join('')}
// viền tối quanh hình (giữ nét pixel art)
function outline(c,col='#0b1020'){const[o,x]=mkCv(c.width+2,c.height+2);const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;x.fillStyle=col;
 for(let y=0;y<c.height;y++)for(let i=0;i<c.width;i++){if(d[(y*c.width+i)*4+3]<40)continue;x.fillRect(i,y+1,3,1);x.fillRect(i+1,y,1,3)}
 x.drawImage(c,1,1);return o}

// ---------- điều khiển ----------
// IN.x, IN.y: hướng bơi (-1..1). IN.hold[k]: đang giữ nút. IN.tap[k]: vừa bấm (xóa sau mỗi khung hình)
const IN={x:0,y:0,hold:{},tap:{},keys:{},joy:null};
const KEYMAP={KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r',KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',
 Space:'catch',KeyJ:'catch',KeyE:'scan',KeyK:'scan',KeyQ:'tool',KeyB:'bag',KeyI:'bag',KeyR:'surface'};
addEventListener('keydown',e=>{if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.code==='Escape'&&typeof ui!=='undefined'&&ui.k){ui.close();e.preventDefault();return}const k=KEYMAP[e.code];if(!k)return;e.preventDefault();
 if(k==='bag'&&typeof ui!=='undefined'&&ui.k){if(!e.repeat)ui.close();return}
 if(['l','r','u','d'].includes(k))IN.keys[k]=1;else{if(!IN.hold[k])IN.tap[k]=1;IN.hold[k]=1}});
addEventListener('keyup',e=>{const k=KEYMAP[e.code];if(!k)return;if(['l','r','u','d'].includes(k))IN.keys[k]=0;else IN.hold[k]=0});
function inputFrame(){let x=(IN.keys.r?1:0)-(IN.keys.l?1:0),y=(IN.keys.d?1:0)-(IN.keys.u?1:0);
 if(IN.joy&&IN.joy.on){const J=IN.joy,dx=J.x-J.ox,dy=J.y-J.oy,l=Math.hypot(dx,dy),R=J.R;if(l>6){const m=Math.min(1,l/R);x=dx/l*m;y=dy/l*m}}
 else{const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}}
 IN.x=x;IN.y=y}
function inputEnd(){IN.tap={};IN.aimShot=null}
// cần điều khiển nổi: chạm nửa trái màn hình
function joyInit(el){const J=IN.joy={on:false,id:null,ox:0,oy:0,x:0,y:0,R:46};
 const base=$('#joy'),knob=$('#joyk');
 const show=()=>{base.style.display=J.on?'block':'none';if(!J.on)return;base.style.left=(J.ox-J.R)+'px';base.style.top=(J.oy-J.R)+'px';
  const dx=J.x-J.ox,dy=J.y-J.oy,l=Math.hypot(dx,dy),m=Math.min(l,J.R)/(l||1);knob.style.transform=`translate(${dx*m}px,${dy*m}px)`};
 el.addEventListener('touchstart',e=>{for(const t of e.changedTouches){if(J.on||t.clientX>innerWidth*.5)continue;J.on=true;J.id=t.identifier;J.ox=J.x=t.clientX;J.oy=J.y=t.clientY;show()}e.preventDefault()},{passive:false});
 el.addEventListener('touchmove',e=>{for(const t of e.changedTouches)if(t.identifier===J.id){J.x=t.clientX;J.y=t.clientY;show()}e.preventDefault()},{passive:false});
 const end=e=>{for(const t of e.changedTouches)if(t.identifier===J.id){J.on=false;J.id=null;show()}};
 el.addEventListener('touchend',end);el.addEventListener('touchcancel',end);
 // chuột (máy tính): kéo ở nửa trái
 el.addEventListener('mousedown',e=>{if(e.clientX>innerWidth*.5)return;J.on=true;J.ox=J.x=e.clientX;J.oy=J.y=e.clientY;show()});
 addEventListener('mousemove',e=>{if(J.on&&J.id==null){J.x=e.clientX;J.y=e.clientY;show()}});
 addEventListener('mouseup',()=>{if(J.on&&J.id==null){J.on=false;show()}})}
// nút trên màn hình: data-btn="catch|scan|tool|bag|surface"
// nút Bắn khi cầm súng lao: giữ rồi kéo để ngắm (vệt ngắm hiện ra), thả tay là bắn theo hướng kéo; chạm nhanh là bắn thẳng trước mặt
const AIM={on:false,ox:0,oy:0,v:null};
const aimMode=()=>typeof D!=='undefined'&&D&&D.tool==='gun'&&D.state!=='down'&&!G.hall&&!G.title&&!(typeof nearInteract==='function'&&nearInteract())&&!(typeof atDoor==='function'&&atDoor());
function aimPt(e){const t=e.changedTouches?e.changedTouches[0]:e;return[t.clientX,t.clientY]}
function btnInit(){for(const b of document.querySelectorAll('[data-btn]')){const k=b.dataset.btn;
 const ic=()=>b.querySelector('.bi');
 const dn=e=>{e.preventDefault();e.stopPropagation();if(k==='catch'&&aimMode()){const[x,y]=aimPt(e);Object.assign(AIM,{on:true,ox:x,oy:y,v:null});b.classList.add('on');return}
  if(!IN.hold[k])IN.tap[k]=1;IN.hold[k]=1;b.classList.add('on')};
 const mv=e=>{if(k!=='catch'||!AIM.on)return;e.preventDefault&&e.preventDefault();const[x,y]=aimPt(e),dx=x-AIM.ox,dy=y-AIM.oy,l=Math.hypot(dx,dy);AIM.v=l>14?[dx/l,dy/l]:null;if(AIM.v&&Math.abs(AIM.v[0])>.15&&typeof D!=='undefined'&&D)D.dir=AIM.v[0]>0?1:-1;
  const m=Math.min(l,20)/(l||1),i=ic();if(i)i.style.transform=`translate(${dx*m}px,${dy*m}px)`};
 const up=e=>{e&&e.preventDefault();if(k==='catch'&&AIM.on){AIM.on=false;IN.aimShot=AIM.v;AIM.v=null;IN.tap.catch=1;const i=ic();if(i)i.style.transform='';b.classList.remove('on');return}
  IN.hold[k]=0;b.classList.remove('on')};
 b.addEventListener('touchmove',mv,{passive:false});addEventListener('mousemove',mv);
 b.addEventListener('touchstart',dn,{passive:false});b.addEventListener('touchend',up);b.addEventListener('touchcancel',up);
 b.addEventListener('mousedown',dn);b.addEventListener('mouseup',up);if(k==='catch')addEventListener('mouseup',e=>{if(AIM.on)up(e)});b.addEventListener('mouseleave',()=>{if(IN.hold[k])up()})}}

// ---------- thông báo ngắn ----------
function toast(msg,kind){const el=document.createElement('div');el.className='tst'+(kind?' '+kind:'');el.textContent=msg;const box=$('#toasts');box.appendChild(el);
 while(box.children.length>3)box.firstChild.remove();setTimeout(()=>el.classList.add('out'),2600);setTimeout(()=>el.remove(),3100)}
