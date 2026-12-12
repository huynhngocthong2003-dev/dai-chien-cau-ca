'use strict';
// ================= HIỆU ỨNG CHIÊU VẼ RIÊNG =================
// Các loại hiệu ứng mới (tên bắt đầu bằng q) cho chiêu nhánh, dung hợp và Mục sư.
// Vẽ trong toạ độ thế giới; y là mặt đất dưới chân.
const qR=(i,s=0)=>{const v=Math.sin(i*127.1+s*311.7)*43758.5453;return v-Math.floor(v)};
const qEase=p=>1-Math.pow(1-Math.max(0,Math.min(1,p)),3);
const qFade=(p,a=.12,b=.25)=>Math.max(0,Math.min(1,p/a,(1-p)/b));
const qAdd=(c,f)=>{c.save();c.globalCompositeOperation='lighter';f();c.restore()};
function qNoteG(c,s,col){c.fillStyle=col;c.strokeStyle='#14060e';c.lineWidth=1.5;c.beginPath();c.ellipse(-4,6,6,4.4,-.4,0,7);c.fill();c.stroke();c.fillRect(1,-16,3,23);c.strokeRect(1,-16,3,23);
 c.beginPath();c.moveTo(4,-16);c.quadraticCurveTo(14,-12,11,-2);c.quadraticCurveTo(9,-8,4,-9);c.closePath();c.fill();c.stroke()}
const QFX={
 // nốt nhạc bay lên xoay quanh (Thánh Ca, Thiên Khúc)
 qnote(c,e,p){const n=e.n||9;for(let i=0;i<n;i++){const a=i/n*6.283+p*2.5,r=e.r*(.35+.65*qEase(p)),x=e.x+Math.cos(a)*r,y=e.y-40-p*140-qR(i,1)*50+Math.sin(a)*r*.3;
  c.save();c.translate(x,y);c.globalAlpha=qFade(p,.1,.35);c.rotate(Math.sin(p*8+i)*.25);qAdd(c,()=>glow(c,0,0,22,e.col,.8));qNoteG(c,1,i%3?e.col:'#ffffff');c.restore()}},
 // thập tự ánh sáng bùng lên (Thập Tự Trảm, Thánh Quang)
 qcross(c,e,p){const g=qEase(Math.min(1,p*2.2)),a=qFade(p,.06,.45),H=e.r*2.6*g,W=e.r*1.7*g,cy=e.y-e.r*1.1,w=e.r*.22*(1-p*.4);c.globalAlpha=a;
  qAdd(c,()=>{glow(c,e.x,cy,e.r*1.8,e.col,.9);for(const [x,y,ww,hh] of [[e.x-w,cy-H*.62,w*2,H],[e.x-W/2,cy-H*.3,W,w*1.8]]){const gr=c.createLinearGradient(x,0,x+ww,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.5,'#ffffff');gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(x,y,ww,hh)}
   c.fillStyle=e.col;c.globalAlpha=a*.5;c.fillRect(e.x-w*2,cy-H*.62,w*4,H);c.fillRect(e.x-W/2,cy-H*.3-w*.5,W,w*2.8)});
  c.translate(e.x,e.y);c.scale(1,.35);c.globalAlpha=a;c.strokeStyle=e.col;c.lineWidth=4;c.beginPath();c.arc(0,0,e.r*(.6+.6*g),0,7);c.stroke()},
 // vực thẳm: hố tối xoáy trên mặt đất, xúc tu bóng tối vươn lên
 qabyss(c,e,p){const a=qFade(p,.1,.2),R=e.r;c.globalAlpha=a;c.save();c.translate(e.x,e.y);c.scale(1,.38);
  const g=c.createRadialGradient(0,0,0,0,0,R);g.addColorStop(0,'#000000');g.addColorStop(.6,'#14062a');g.addColorStop(1,'rgba(40,10,80,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,R,0,7);c.fill();
  qAdd(c,()=>{for(let k=0;k<4;k++){c.beginPath();for(let t=0;t<=1;t+=.05){const an=t*5+k*1.57-e.t*3,rr=R*(1-t*.85);const x=Math.cos(an)*rr,y=Math.sin(an)*rr;t?c.lineTo(x,y):c.moveTo(x,y)}c.strokeStyle=e.col;c.lineWidth=5*(1-k*.15);c.stroke()}});c.restore();
  for(let i=0;i<7;i++){const an=i/7*6.283+qR(i)*0.6,x0=e.x+Math.cos(an)*R*.75,y0=e.y+Math.sin(an)*R*.28,h=(50+qR(i,2)*60)*Math.sin(Math.PI*Math.min(1,p*1.4));
   c.strokeStyle='#1a0830';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(x0+Math.sin(e.t*4+i)*22,y0-h*.6,x0+Math.sin(e.t*3+i)*14,y0-h);c.stroke();c.strokeStyle=e.col;c.lineWidth=2.5;c.stroke()}},
 // linh hồn bị rút: đốm sáng bay từ (x,y) về (x2,y2)
 qsoul(c,e,p){for(let i=0;i<6;i++){const t=Math.max(0,Math.min(1,p*1.5-i*.1));if(t<=0||t>=1)continue;const x=e.x+(e.x2-e.x)*t,y=e.y-40+(e.y2-e.y)*t-Math.sin(t*Math.PI)*60+Math.sin(t*14+i)*10;
  qAdd(c,()=>{glow(c,x,y,20,e.col,1-t*.4);c.fillStyle='#ffffff';c.beginPath();c.arc(x,y,3.5,0,7);c.fill();c.strokeStyle=e.col;c.lineWidth=3;c.globalAlpha=.5;c.beginPath();c.moveTo(x,y);c.lineTo(x-(e.x2-e.x)*.08,y+8);c.stroke()})}},
 // ấn nguyền rủa: ngũ giác tinh xoay dưới chân kẻ địch
 qcurse(c,e,p){c.translate(e.x,e.y);c.scale(1,.38);c.rotate(e.t*1.6);c.globalAlpha=qFade(p,.1,.4);qAdd(c,()=>{glow(c,0,0,e.r*1.2,e.col,.7);c.strokeStyle=e.col;c.lineWidth=4;c.beginPath();c.arc(0,0,e.r,0,7);c.stroke();
  c.beginPath();for(let i=0;i<=5;i++){const a=-Math.PI/2+i*Math.PI*4/5;c.lineTo(Math.cos(a)*e.r*.92,Math.sin(a)*e.r*.92)}c.stroke();c.lineWidth=1.5;c.strokeStyle='#ffffff';c.stroke()})},
 // bàn tay sinh mệnh từ trời đặt xuống
 qhand(c,e,p){const d=qEase(Math.min(1,p*2.2)),y=e.y-40-(1-d)*220,s=e.r/18,a=qFade(p,.08,.35);c.globalAlpha=a;
  qAdd(c,()=>{glow(c,e.x,y-60,e.r*2,e.col,.8);c.save();c.translate(e.x,y-60);c.scale(s,s);c.fillStyle='rgba(220,255,220,.55)';c.strokeStyle='#ffffff';c.lineWidth=1.4/s;c.beginPath();
   c.moveTo(-8,14);c.lineTo(-9,0);c.quadraticCurveTo(-10,-4,-8,-4);c.lineTo(-8,-14);c.quadraticCurveTo(-6,-17,-4,-14);c.lineTo(-4,-17);c.quadraticCurveTo(-2,-20,0,-17);c.lineTo(0,-18);c.quadraticCurveTo(2,-21,4,-18);c.lineTo(4,-15);c.quadraticCurveTo(6,-17,8,-14);
   c.lineTo(8,-2);c.quadraticCurveTo(12,-6,13,-3);c.quadraticCurveTo(12,4,8,9);c.lineTo(8,14);c.closePath();c.fill();c.stroke();c.restore()});
  for(let i=0;i<14;i++){const an=qR(i)*6.283,r=e.r*(.3+1.1*p)*qR(i,3),x=e.x+Math.cos(an)*r*1.6,yy=e.y-20-qR(i,4)*120+p*40;c.save();c.translate(x,yy);c.rotate(e.t*3+i);c.globalAlpha=a*(1-p*.5);
   c.fillStyle=i%2?'#c8ffb0':'#ffffff';c.beginPath();c.ellipse(0,0,5,2.4,0,0,7);c.fill();c.restore()}},
 // khiên vòm ánh sáng
 qshield(c,e,p){const a=qFade(p,.1,.35),g=qEase(Math.min(1,p*3)),R=e.r*g;c.globalAlpha=a;qAdd(c,()=>{c.save();c.translate(e.x,e.y);
  const gr=c.createRadialGradient(0,-R*.5,R*.2,0,-R*.4,R);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.8,'rgba(255,240,180,.18)');gr.addColorStop(1,e.col);c.fillStyle=gr;c.beginPath();c.ellipse(0,0,R,R*1.05,0,Math.PI,0);c.ellipse(0,0,R,R*.38,0,0,Math.PI);c.fill();
  c.strokeStyle=e.col;c.lineWidth=3;c.beginPath();c.ellipse(0,0,R,R*1.05,0,Math.PI,0);c.stroke();c.lineWidth=1.2;c.globalAlpha=a*.6;for(let i=1;i<4;i++){c.beginPath();c.ellipse(0,0,R*i/4,R*1.05,0,Math.PI,0);c.stroke();c.beginPath();c.ellipse(0,-R*i/4,R*Math.sqrt(1-(i/4)**2),R*.38*Math.sqrt(1-(i/4)**2),0,0,7);c.stroke()}c.restore()})},
 // đôi cánh ánh sáng giang rộng sau lưng
 qwings(c,e,p){const g=qEase(Math.min(1,p*2.5)),a=qFade(p,.1,.35);c.globalAlpha=a;qAdd(c,()=>{glow(c,e.x,e.y-80,e.r*1.4,e.col,.6);for(const d of [-1,1]){c.save();c.translate(e.x+d*10,e.y-80);c.scale(d,1);
  for(let i=0;i<6;i++){c.save();c.rotate(-1.1+i*.32*g);const L=(e.r*.9-i*8)*g;const gr=c.createLinearGradient(0,0,L,0);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'rgba(255,240,190,0)');c.fillStyle=gr;c.beginPath();c.ellipse(L/2,0,L/2,7,0,0,7);c.fill();c.restore()}c.restore()}})},
 // thiên thạch từ trời rơi xuống
 qmeteor(c,e,p){const f=Math.min(1,p/.65);if(f>=1)return;const sx=e.x-(e.dx||160),sy=e.y-440,x=sx+(e.x-sx)*f*f,y=sy+(e.y-30-sy)*f*f,r=e.r*.35;
  qAdd(c,()=>{const ang=Math.atan2(e.y-sy,e.x-sx);c.save();c.translate(x,y);c.rotate(ang);const gr=c.createLinearGradient(-r*7,0,0,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,e.col);c.fillStyle=gr;c.beginPath();c.moveTo(-r*7,-r*.4);c.lineTo(0,-r);c.lineTo(0,r);c.lineTo(-r*7,r*.4);c.fill();c.restore();
   glow(c,x,y,r*3,e.col,1);c.fillStyle='#fff6c0';c.beginPath();c.arc(x,y,r*.8,0,7);c.fill()});
  c.save();c.translate(e.x,e.y);c.scale(1,.35);c.globalAlpha=.25+.5*f;c.strokeStyle=e.col;c.lineWidth=2;c.setLineDash([6,6]);c.beginPath();c.arc(0,0,e.r,0,7);c.stroke();c.restore()},
 // băng trụ trồi lên thành vòng
 qicicle(c,e,p){const g=qEase(Math.min(1,p*3.5)),a=qFade(p,.05,.3),n=e.n||10;c.globalAlpha=a;const L=[];for(let i=0;i<n;i++){const an=i/n*6.283+qR(i)*.4,rr=e.r*(.35+.65*qR(i,5));L.push([e.x+Math.cos(an)*rr,e.y+Math.sin(an)*rr*.35,(36+qR(i,6)*50)*g*(e.h||1),qR(i,7)-.5])}
  L.sort((u,v)=>u[1]-v[1]);for(const [x,y,h,t] of L){c.save();c.translate(x,y);c.rotate(t*.4);const w=h*.22;const gr=c.createLinearGradient(-w,0,w,0);gr.addColorStop(0,'#ffffff');gr.addColorStop(.5,e.col);gr.addColorStop(1,'#3a8ac8');
   c.fillStyle=gr;c.strokeStyle='#1a3a5a';c.lineWidth=1.5;c.beginPath();c.moveTo(-w,0);c.lineTo(-w*.3,-h*.7);c.lineTo(0,-h);c.lineTo(w*.4,-h*.65);c.lineTo(w,0);c.closePath();c.fill();c.stroke();c.strokeStyle='rgba(255,255,255,.8)';c.beginPath();c.moveTo(-w*.1,-3);c.lineTo(-w*.1,-h*.8);c.stroke();c.restore()}
  qAdd(c,()=>glow(c,e.x,e.y-20,e.r*1.1,e.col,.35*a))},
 // đá vụn văng lên
 qrock(c,e,p){const a=qFade(p,.02,.25);c.globalAlpha=a;for(let i=0;i<(e.n||12);i++){const vx=(qR(i)-.5)*e.r*2.4,vy=260+qR(i,2)*260,x=e.x+vx*p,y=e.y-(vy*p-520*p*p)-6,s=5+qR(i,3)*9;if(y>e.y+4)continue;
  c.save();c.translate(x,y);c.rotate(p*8*(qR(i,4)-.5));c.fillStyle=i%3?(e.col||'#a07a4a'):'#d8b888';c.strokeStyle='#2a1a0a';c.lineWidth=1.5;c.beginPath();c.moveTo(-s,0);c.lineTo(-s*.4,-s*.9);c.lineTo(s*.6,-s*.7);c.lineTo(s,s*.2);c.lineTo(0,s*.8);c.closePath();c.fill();c.stroke();c.restore()}},
 // tia sét gấp khúc từ trời
 qbolt(c,e,p){const a=1-p,seed=Math.floor(e.t*28);const pts=[[e.x+(qR(seed)-.5)*60,e.y-480]];for(let i=1;i<=9;i++){const t=i/9;pts.push([e.x+(qR(seed+i,1)-.5)*70*(1-t),e.y-480+480*t-10])}
  qAdd(c,()=>{for(const [w,col,al] of [[16*a+4,e.col,.35],[6*a+2,e.col,.9],[2.2,'#ffffff',1]]){c.globalAlpha=al*a;c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()}
   const b=pts[4];c.globalAlpha=a*.7;c.lineWidth=2;c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(b[0]+40*(qR(seed,9)-.5)*2,b[1]+60);c.lineTo(b[0]+50*(qR(seed,8)-.5)*2,b[1]+110);c.stroke();glow(c,e.x,e.y-10,e.r*1.4,e.col,a)})},
 // rễ cây trồi lên trói chân
 qroots(c,e,p){const g=qEase(Math.min(1,p*3)),a=qFade(p,.05,.3);c.globalAlpha=a;c.lineCap='round';for(let i=0;i<(e.n||8);i++){const an=i/(e.n||8)*6.283+qR(i)*.5,x0=e.x+Math.cos(an)*e.r*.8,y0=e.y+Math.sin(an)*e.r*.3,h=(40+qR(i,1)*50)*g,bx=(e.x-x0)*.5;
  for(const [w,col] of [[9,'#2a1a0a'],[6,'#7a5a2a'],[2,'#a8d070']]){c.strokeStyle=col;c.lineWidth=w*(1-qR(i,2)*.3);c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(x0+bx*.3,y0-h*.8,x0+bx*g,y0-h);c.stroke()}
  if(g>.8){c.fillStyle=e.col||'#6ad060';c.beginPath();c.ellipse(x0+bx,y0-h,6,3,an,0,7);c.fill()}}},
 // hoa sinh mệnh nở, cánh hoa và lá bay ra
 qbloom(c,e,p){const a=qFade(p,.05,.4),g=qEase(p);c.globalAlpha=a;qAdd(c,()=>glow(c,e.x,e.y-30,e.r*1.3,e.col,.6*a));
  for(let i=0;i<16;i++){const an=i/16*6.283+qR(i)*.3,r=e.r*g*(.5+qR(i,1)*.6),x=e.x+Math.cos(an)*r,y=e.y-30+Math.sin(an)*r*.45-g*40*qR(i,2);c.save();c.translate(x,y);c.rotate(an+e.t*2);
   c.fillStyle=i%3===0?'#ffffff':i%3===1?e.col:'#ffd0e8';c.strokeStyle='#1a3a1a';c.lineWidth=1;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(6,-4,0,-12);c.quadraticCurveTo(-6,-4,0,0);c.fill();c.stroke();c.restore()}},
 // cột lửa thánh: nhiều lưỡi lửa liếm lên
 qflames(c,e,p){const a=qFade(p,.06,.35),H=e.r*3*qEase(Math.min(1,p*2.5));c.globalAlpha=a;qAdd(c,()=>{glow(c,e.x,e.y-H*.4,e.r*1.4,e.col,.8);for(let i=0;i<9;i++){const x=e.x+(qR(i)-.5)*e.r*1.3,h=H*(.45+qR(i,2)*.55)*(.85+.15*Math.sin(e.t*20+i)),w=e.r*.3;
  const gr=c.createLinearGradient(0,e.y,0,e.y-h);gr.addColorStop(0,'#ffffff');gr.addColorStop(.3,e.col);gr.addColorStop(1,'rgba(255,60,0,0)');c.fillStyle=gr;c.beginPath();c.moveTo(x-w,e.y);c.quadraticCurveTo(x-w*.8,e.y-h*.5,x+Math.sin(e.t*9+i)*8,e.y-h);c.quadraticCurveTo(x+w*.8,e.y-h*.5,x+w,e.y);c.fill()}})},
 // ấn nguyên tố dưới đất (mở đầu chiêu dung hợp)
 qseal(c,e,p){c.translate(e.x,e.y);c.scale(1,.36);c.rotate(-e.t*1.2);c.globalAlpha=qFade(p,.1,.3);qAdd(c,()=>{glow(c,0,0,e.r*1.2,e.col,.5);c.strokeStyle=e.col;c.lineWidth=4;for(const r of [e.r,e.r*.78]){c.beginPath();c.arc(0,0,r,0,7);c.stroke()}
  c.lineWidth=3;for(let i=0;i<8;i++){const an=i*Math.PI/4;c.beginPath();c.moveTo(Math.cos(an)*e.r*.78,Math.sin(an)*e.r*.78);c.lineTo(Math.cos(an+.5)*e.r*.4,Math.sin(an+.5)*e.r*.4);c.stroke()}
  c.fillStyle='#ffffff';for(let i=0;i<8;i++){const an=i*Math.PI/4+.39;c.beginPath();c.arc(Math.cos(an)*e.r*.89,Math.sin(an)*e.r*.89,3,0,7);c.fill()}})},
 // vầng kiếm sáng chém ngang (nét chém dài)
 qarc(c,e,p){c.translate(e.x,e.y-36);c.scale(e.face||1,1);c.globalAlpha=1-p;qAdd(c,()=>{const a0=-1.3+qEase(p)*2.2;for(const [w,col] of [[18,e.col],[5,'#ffffff']]){c.strokeStyle=col;c.lineWidth=w*(1-p*.6);c.beginPath();c.arc(0,0,e.r,a0-1.4,a0);c.stroke()}})},
 // trường âm thanh / vòng sóng nhạc lan ra
 qwave(c,e,p){c.translate(e.x,e.y);c.scale(1,.4);qAdd(c,()=>{for(let k=0;k<3;k++){const q=Math.max(0,Math.min(1,p*1.3-k*.15));c.globalAlpha=(1-q)*.9;c.strokeStyle=e.col;c.lineWidth=6*(1-q)+1;c.beginPath();for(let t=0;t<=1.001;t+=.02){const an=t*6.283,r=e.r*q*(1+.06*Math.sin(an*12+e.t*10));c.lineTo(Math.cos(an)*r,Math.sin(an)*r)}c.stroke()}})}};
const _dfQ=drawFx;drawFx=function(c){_dfQ(c);if(!G||!G.fx)return;for(const e of G.fx){const f=QFX[e.k];if(!f)continue;c.save();try{f(c,e,Math.min(1,e.t/e.d))}catch(err){}c.restore()}};

// ---- gắn hiệu ứng vào từng chiêu (bọc hàm gốc, thêm hình ảnh đúng lúc ra đòn) ----
function qOn(id,fn){const o=SK[id];if(!o)return;SK[id]=function(){const r=o.apply(this,arguments);const c=P&&P.cast;if(c&&c.ev&&!c.qfx){const ev=c.ev;c.qfx=1;c.ev=function(){const r2=ev.apply(this,arguments);try{fn()}catch(e){}return r2}}else{try{fn()}catch(e){}}return r}}
const qF=(k,x,y,o)=>fx(k,x,y,o);
const qNear=(r=560)=>{const f=jNear(1,r)[0];return f?{x:f.x,y:f.y}:{x:P.x+P.face*200,y:P.y}};
// Pháp sư
qOn('liediem',()=>{const x=P.x+P.face*170;qF('qflames',x,P.y,{r:46,col:'#ff7a2a',d:4});qF('qseal',x,P.y,{r:120,col:'#ff7a2a',d:4})});
qOn('thienhoa',()=>{const c=qNear();for(let i=0;i<5;i++)later(i*.3,()=>qF('qmeteor',c.x+rand(-160,160),c.y+rand(-40,40),{r:90,col:'#ff6a1a',d:.75,dx:rand(80,220)}))});
qOn('bangvuc',()=>{const x=P.x+P.face*200;qF('qicicle',x,P.y,{r:170,col:'#bff0ff',d:4,n:14,h:.7})});
qOn('bangha',()=>{qF('qicicle',P.x,P.y,{r:290,col:'#e0faff',d:1.6,n:16,h:1.05});qF('qwave',P.x,P.y,{r:300,col:'#bff0ff',d:.8})});
qOn('thachthuan',()=>{qF('qshield',P.x,P.y,{r:90,col:'#d0a060',d:1.2});qF('qrock',P.x,P.y,{r:120,d:.9})});
qOn('diachan',()=>{for(let i=0;i<6;i++){const x=P.x+P.face*(60+i*65);later(i*.07,()=>qF('qrock',x,P.y,{r:40,n:5,d:.7}))}});
qOn('daidiasup',()=>{for(let w=0;w<3;w++)later(w*.3,()=>{qF('qrock',P.x,P.y,{r:170+w*90,n:16,d:1});qF('qwave',P.x,P.y,{r:170+w*90,col:'#e0b070',d:.6})})});
qOn('kimtram',()=>qF('qarc',P.x+P.face*60,P.y,{r:90,col:'#fff6c0',face:P.face,d:.3}));
qOn('cuuthien',()=>{const tg=jNear(9,620);for(let i=0;i<9;i++){const f=tg.length?tg[i%tg.length]:null;later(i*.13,()=>qF('qbolt',f?f.x:P.x+P.face*(100+i*55),f?f.y:P.y,{r:60,col:'#8fd8ff',d:.35}))}});
qOn('makiem',()=>qF('qarc',P.x+P.face*70,P.y,{r:110,col:'#c8a0ff',face:P.face,d:.32}));
qOn('thienma',()=>{qF('qarc',P.x+P.face*180,P.y,{r:220,col:'#a070ff',face:P.face,d:.45});qF('qabyss',P.x,P.y,{r:120,col:'#a070ff',d:.8})});
qOn('blink',()=>qF('qseal',P.x,P.y,{r:70,col:'#c8a0ff',d:.6}));
qOn('thunder',()=>{const tg=jNear(6,620);tg.forEach((f,i)=>later(i*.12,()=>qF('qbolt',f.x,f.y,{r:50,col:'#a8f0ff',d:.3})))});
qOn('rift',()=>qF('qabyss',P.x+P.face*200,P.y,{r:150,col:'#a070ff',d:1.1}));
// Mục sư
qOn('sanct',()=>qF('qseal',P.x,P.y,{r:150,col:'#fff3c4',d:5}));
qOn('grace',()=>{qF('qwings',P.x,P.y,{r:120,col:'#fff3c4',d:1.2});qF('qbloom',P.x,P.y,{r:90,col:'#fff3c4',d:1})});
qOn('smite',()=>{for(let i=0;i<3;i++)later(i*.14,()=>qF('qcross',P.x+P.face*(90+i*95),P.y,{r:34,col:'#ffe48a',d:.5}))});
qOn('verdict',()=>later(.35,()=>{qF('qcross',P.x+P.face*150,P.y,{r:70,col:'#ffe48a',d:.7});qF('qrock',P.x+P.face*150,P.y,{r:120,n:10,d:.8,col:'#c8b080'})}));
qOn('sinhmenh',()=>{qF('qhand',P.x,P.y,{r:70,col:'#9dff9a',d:1.4});qF('qbloom',P.x,P.y,{r:200,col:'#9dff9a',d:1.2});qF('qwave',P.x,P.y,{r:260,col:'#c8ffb0',d:.8})});
qOn('thanhca',()=>{qF('qnote',P.x,P.y,{r:110,col:'#ffe9a8',d:1.6,n:10});for(let i=1;i<6;i++)later(i,()=>{if(P&&!P.dead){qF('qnote',P.x,P.y,{r:90,col:'#ffe9a8',d:1.2,n:5});qF('qwave',P.x,P.y,{r:220,col:'#ffe9a8',d:.6})}})});
qOn('thanhthuan',()=>qF('qshield',P.x,P.y,{r:95,col:'#ffe9a8',d:1.4}));
qOn('thienkhuc',()=>{qF('qwings',P.x,P.y,{r:170,col:'#fff0b0',d:2.4});qF('qnote',P.x,P.y,{r:200,col:'#fff0b0',d:2.2,n:16});for(let w=0;w<3;w++)later(w*.45,()=>qF('qwave',P.x,P.y,{r:220+w*80,col:'#ffe9a8',d:.7}))});
qOn('thanhkiem',()=>qF('qarc',P.x+P.face*70,P.y,{r:100,col:'#fff0b0',face:P.face,d:.3}));
qOn('thanhbo',()=>later(.08,()=>{if(P)qF('qcross',P.x+P.face*50,P.y,{r:26,col:'#ffd27a',d:.4})}));
qOn('thaptu',()=>later(.3,()=>{const cx=P.x+P.face*150;qF('qcross',cx,P.y,{r:78,col:'#fff0b0',d:.9});qF('qarc',P.x+P.face*120,P.y,{r:170,col:'#ffd27a',face:P.face,d:.4})}));
qOn('hacchu',()=>{for(const f of jNear(5,520))qF('qcurse',f.x,f.y,{r:46,col:'#b07aff',d:1.2})});
qOn('huthon',()=>{for(const f of jNear(4,420))for(let t=0;t<3;t++)later(t*.33,()=>{if(P&&!f.dead)qF('qsoul',f.x,f.y,{x2:P.x,y2:P.y,col:'#c8a0ff',d:.6})})});
qOn('vuctham',()=>{const c=mbFace();qF('qabyss',c.x,c.y,{r:210,col:'#9a60f0',d:5.2});later(5,()=>qF('qwave',c.x,c.y,{r:240,col:'#b07aff',d:.7}))});
qOn('thanhhoapx',()=>{const tg=jNear(6,620);for(let i=0;i<6;i++){const f=tg.length?tg[i%tg.length]:null,x=f?f.x:P.x+P.face*(100+i*70),y=f?f.y:P.y;later(.3+i*.15,()=>{qF('qflames',x,y,{r:40,col:'#ffb040',d:.8});qF('qcross',x,y,{r:30,col:'#ffd080',d:.5})})}});
// Hiệp Sĩ
qOn('kimphong',()=>qF('qarc',P.x+P.face*80,P.y,{r:120,col:'#fff6c0',face:P.face,d:.32}));
qOn('thietbich',()=>qF('qshield',P.x,P.y,{r:90,col:'#e8e0b0',d:1.2}));
qOn('thienkim',()=>later(.35,()=>{if(!P)return;const x=P.x+P.face*160;qF('qwave',x,P.y,{r:200,col:'#fff6c0',d:.7});qF('qrock',x,P.y,{r:150,n:12,d:.9,col:'#c8c0a0'})}));
qOn('loithuong',()=>later(.3,()=>{if(P)qF('qbolt',P.x,P.y,{r:60,col:'#a8f0ff',d:.35})}));
qOn('loitran',()=>{qF('qseal',P.x,P.y,{r:240,col:'#6fd0ff',d:4.2});for(let i=0;i<8;i++)later(i*.5,()=>{if(!P||P.dead)return;for(const f of jNear(3,260))qF('qbolt',f.x,f.y,{r:44,col:'#a8f0ff',d:.3})})});
qOn('loiky',()=>later(1.25,()=>{if(!P)return;qF('qwave',P.x,P.y,{r:240,col:'#a8f0ff',d:.7});for(const f of jNear(6,260))qF('qbolt',f.x,f.y,{r:60,col:'#dff6ff',d:.4})}));
qOn('sonha',()=>{qF('qshield',P.x,P.y,{r:110,col:'#d0a060',d:1.6});for(let w=0;w<3;w++)later(w*.3,()=>{if(P){qF('qrock',P.x,P.y,{r:170+w*80,n:14,d:1});qF('qwave',P.x,P.y,{r:170+w*80,col:'#e0b070',d:.6})}})});
qOn('thienquang',()=>later(.42,()=>{if(!P)return;qF('qwings',P.x,P.y,{r:130,col:'#fff0b0',d:1.2});for(let i=0;i<5;i++)later(i*.08,()=>{if(P)qF('qcross',P.x-P.face*(40+i*90),P.y,{r:34,col:'#fff0b0',d:.6})})}));
qOn('hoaluan',()=>{if(P)qF('qflames',P.x,P.y,{r:50,col:'#ff7a2a',d:1.2})});
qOn('hoason',()=>later(.3,()=>{if(P)qF('qflames',P.x+P.face*120,P.y,{r:46,col:'#ff6a1a',d:3})}));
qOn('viemvuong',()=>later(1.1,()=>{if(!P)return;qF('qwave',P.x,P.y,{r:250,col:'#ffb040',d:.7});qF('qflames',P.x,P.y,{r:80,col:'#ff7a2a',d:1})}));
qOn('thietphu',()=>qF('qarc',P.x+P.face*40,P.y,{r:70,col:'#fff6c0',face:P.face,d:.25}));
qOn('kimcuong',()=>later(.35,()=>{if(P)qF('qshield',P.x,P.y,{r:80,col:'#fff6c0',d:4})}));
qOn('vanphu',()=>later(1.2,()=>{if(!P)return;const x=P.x+P.face*120;qF('qwave',x,P.y,{r:200,col:'#fff6c0',d:.7});qF('qrock',x,P.y,{r:150,n:12,d:.9,col:'#c8c0a0'})}));
qOn('huyetma',()=>{if(P)qF('qsoul',P.x,P.y,{r:120,col:'#ff2d4a',d:1.4})});
qOn('sonbang',()=>later(.35,()=>{if(!P)return;qF('qwave',P.x,P.y,{r:260,col:'#e0b070',d:.7});qF('qrock',P.x,P.y,{r:220,n:16,d:1})}));
qOn('phongtrao',()=>later(.27,()=>{if(P)qF('qarc',P.x,P.y,{r:90,col:'#a8ffe0',face:-P.face,d:.3})}));
qOn('phongnhan',()=>qF('qarc',P.x+P.face*50,P.y,{r:80,col:'#a8ffe0',face:P.face,d:.3}));
qOn('vanphong',()=>later(1.2,()=>{if(P)qF('qwave',P.x,P.y,{r:240,col:'#d8fff0',d:.7})}));
qOn('loithiem',()=>later(.29,()=>{if(P)qF('qbolt',P.x,P.y,{r:60,col:'#a8f0ff',d:.35})}));
qOn('loicham',()=>qF('qarc',P.x+P.face*40,P.y,{r:60,col:'#a8f0ff',face:P.face,d:.25}));
qOn('loiansat',()=>later(1.05,()=>{if(!P)return;qF('qwave',P.x,P.y,{r:220,col:'#a8f0ff',d:.7});qF('qbolt',P.x,P.y,{r:80,col:'#ffffff',d:.5})}));
qOn('amdiet',()=>{if(P)qF('qabyss',P.x,P.y,{r:130,col:'#9a60f0',d:1.1})});
qOn('vandoc',()=>later(.3,()=>{const f=jNear(1,520)[0];if(f)qF('qcurse',f.x,f.y,{r:230,col:'#5dff7a',d:4})}));
qOn('phongtien',()=>qF('qarc',P.x+P.face*50,P.y,{r:70,col:'#a8ffe0',face:P.face,d:.25}));
qOn('phongbao',()=>{const x=P.x+P.face*220;qF('qwave',x,P.y,{r:170,col:'#a8ffe0',d:2})});
qOn('cuongphong',()=>{if(!P)return;qF('qwave',P.x+P.face*120,P.y,{r:260,col:'#d8fff0',d:.8});qF('qwings',P.x,P.y,{col:'#a8ffe0',d:1.2})});
qOn('loitien',()=>qF('qbolt',P.x+P.face*40,P.y,{r:50,col:'#a8f0ff',d:.3}));
qOn('loivong',()=>qF('qarc',P.x+P.face*50,P.y,{r:60,col:'#a8f0ff',face:P.face,d:.25}));
qOn('loithan',()=>later(1.45,()=>{if(!P)return;const f=jNear(1,640)[0];if(f){qF('qwave',f.x,f.y,{r:220,col:'#a8f0ff',d:.7});qF('qbolt',f.x,f.y,{r:80,col:'#ffffff',d:.5})}}));
qOn('vanmoc',()=>{if(!P)return;qF('qroots',P.x,P.y,{r:340,col:'#6ad060',d:1.4});qF('qbloom',P.x,P.y,{r:120,col:'#c8ffb0',d:1})});
qOn('hanbang',()=>{if(!P)return;qF('qicicle',P.x+P.face*120,P.y,{r:120,col:'#dff8ff',d:.6})});
// nguyên tố trong chiêu dung hợp và tam nguyên
const EL_QFX={hoa:(x,y,r)=>qF('qflames',x,y,{r:r*.35,col:'#ff7a2a',d:.8}),thuy:(x,y,r)=>qF('qicicle',x,y,{r,col:'#bff0ff',d:1,n:12}),moc:(x,y,r)=>qF('qroots',x,y,{r,col:'#6ad060',d:1.3}),
 tho:(x,y,r)=>qF('qrock',x,y,{r,n:14,d:.9}),kim:(x,y,r)=>{for(let i=0;i<4;i++)fx('sword',x+rand(-r*.6,r*.6),y+rand(-15,15),{d:.6})},loi:(x,y,r)=>qF('qbolt',x,y,{r:r*.5,col:'#8fd8ff',d:.35}),
 mk:(x,y,r)=>qF('qarc',x,y,{r:r*.7,col:'#c8a0ff',face:1,d:.35}),quang:(x,y,r)=>qF('qcross',x,y,{r:r*.45,col:'#fff0b0',d:.7}),sinh:(x,y,r)=>qF('qbloom',x,y,{r,col:'#9dff9a',d:1}),
 am:(x,y,r)=>qF('qabyss',x,y,{r,col:'#9a60f0',d:.9}),thanhhoa:(x,y,r)=>qF('qflames',x,y,{r:r*.35,col:'#ffb040',d:.8}),
 phong:(x,y,r)=>qF('qwave',x,y,{r,col:'#a8ffe0',d:.7}),bang:(x,y,r)=>qF('qicicle',x,y,{r,col:'#dff8ff',d:1,n:12}),huyet:(x,y,r)=>qF('qsoul',x,y,{r,col:'#ff2d4a',d:1}),doc:(x,y,r)=>qF('qcurse',x,y,{r,col:'#5dff7a',d:1})};
if(typeof EL_FX!=='undefined')for(const k in EL_FX){const E=EL_FX[k],a=E.a,b=E.b;E.a=function(x,y,r){qF('qseal',x,y,{r,col:(EL_N[k]||{}).col||'#fff',d:.8});return a.apply(this,arguments)};E.b=function(x,y,r){if(EL_QFX[k])EL_QFX[k](x,y,r);return b.apply(this,arguments)}}
