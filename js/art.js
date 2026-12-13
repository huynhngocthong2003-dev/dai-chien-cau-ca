'use strict';
// ================= TIỆN ÍCH VẼ =================
const SHC=new Map();
function shade(h,a){const k=h+'|'+a;let v=SHC.get(k);if(v)return v;let n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;const t=a<0?0:255,p=Math.abs(a);r=Math.round(r+(t-r)*p);g=Math.round(g+(t-g)*p);b=Math.round(b+(t-b)*p);v=`rgb(${r},${g},${b})`;SHC.set(k,v);return v}
function rr(c,x,y,w,h,r){c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h)}
const OL='#22161c';
function fst(c,col){c.fillStyle=col;c.fill();c.stroke()}
function hash(n){const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)}
const ease=p=>1-Math.pow(1-p,3), easeIn=p=>p*p;
const lerp=(a,b,t)=>a+(b-a)*t;
function lerpC(a,b,t){const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);const r=Math.round(lerp(A>>16,B>>16,t)),g=Math.round(lerp(A>>8&255,B>>8&255,t)),bl=Math.round(lerp(A&255,B&255,t));return '#'+((1<<24)|(r<<16)|(g<<8)|bl).toString(16).slice(1)}
let GLOWQ=null;
function glow(c,x,y,r,col,a=1){if(typeof SILB!=='undefined'&&SILB)return;if(GLOWQ&&c===GLOWQ.c){GLOWQ.q.push([c.getTransform(),c.globalAlpha,c.globalCompositeOperation,x,y,r,col,a]);return}const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha*=a;c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.globalAlpha/=a||1}

// ================= BẢNG MÀU NHÂN VẬT =================
const EYEC={knight:'#3f7fe0',archer:'#3fa65a',barb:'#2ea8a0',rogue:'#8a5cff',mage:'#2f9de1',cleric:'#e0a02c',kid:'#7a4a22',merchant:'#6b3a2a',smith:'#4a3a2e',saint:'#d8203e',necro:'#8dff6a',dragoon:'#ff9a3d'};
const LOOK={
 knight:{knee:'#c9d3df',skin:'#f6cfa6',hair:'#6b4a2b',helm:'#c9d3df',pad:'#b4c1d2',glove:'#9aa7b8',arm:'#76849a',body:'#b4c1d2',body2:'#76849a',trim:'#e9c46a',leg:'#4c566a',boot:'#56606e',cape:'#2f5fb3'},
 archer:{knee:'#6b4a2f',skin:'#f1c193',hair:'#d0803e',hood:'#3f8f48',pad:'#6b4a2f',glove:'#5b3e24',body:'#4f9452',body2:'#2f6a35',trim:'#a0703c',leg:'#5b3e24',boot:'#3a2716',cape:'#2e6a3a'},
 barb:{knee:'#8a5a32',skin:'#e3a776',hair:'#d4542b',helm:'#a3acb6',horn:'#efe3cb',beard:'#c8461f',pad:'#8a5a32',glove:'#6b4423',arm:'#e3a776',body:'#9a5f38',body2:'#653a1f',trim:'#d9c7a0',leg:'#4a3020',boot:'#4a4f58',fur:'#efe3cb'},
 rogue:{skin:'#ecc196',hair:'#2a2236',hood:'#3b2d5c',pad:'#4a3a70',glove:'#2a2140',body:'#54407c',body2:'#33264f',trim:'#b9a3e3',leg:'#2a2140',boot:'#1a1426',scarf:'#d23c3c'},
 mage:{skin:'#f5d0a9',hair:'#eee8d8',hat:'#2f55b0',body:'#3d69cf',body2:'#243f8f',trim:'#f4d35e',leg:'#22356e',boot:'#3a2b22',robe:1},
 cleric:{skin:'#f3c9a0',hair:'#e9b949',hood:'#f6f1e6',pad:'#e9c45a',glove:'#e0b23c',body:'#f6f1e6',body2:'#cfc3a6',trim:'#e0b23c',leg:'#b5a88a',boot:'#6b5536',robe:1},
 elder:{skin:'#f0c8a0',hair:'#f4f4f4',body:'#7d6fa8',body2:'#54477e',trim:'#e0c070',leg:'#4b4166',boot:'#3a2b22',robe:1},
 merchant:{skin:'#f2c49a',hair:'#3b2a1e',body:'#e07f4f',body2:'#b05430',trim:'#f4e1b0',leg:'#6b4a2f',boot:'#3a2b22',robe:1},
 smith:{skin:'#e0a578',hair:'#5a3a22',body:'#6d5a4a',body2:'#4a3a2e',trim:'#a8a8a8',leg:'#3a2e26',boot:'#221812'},
 kid:{skin:'#f5d0a9',hair:'#7a4a22',body:'#e9c46a',body2:'#c79a3a',trim:'#d65a4a',leg:'#4a6fa5',boot:'#3a2b22'},
 goblin:{skin:'#8fbf5a',body:'#7a5236',body2:'#4f321f',trim:'#c0392b',leg:'#5a3a24',boot:'#3a2716',eye:'#ffe14d'},
 saint:{skin:'#f3cba4',hair:'#1c1820',pad:'#c9ccd8',glove:'#2a2230',arm:'#eef0f5',body:'#eef0f5',body2:'#2a2230',trim:'#d8203e',leg:'#2a2230',boot:'#1a1420'},
 necro:{skin:'#e6dccf',hair:'#d8d8e8',hood:'#231c30',pad:'#3a2f44',glove:'#1a1424',body:'#2b2438',body2:'#1a1424',trim:'#8dff6a',leg:'#1a1424',boot:'#120e18',robe:1},
 dragoon:{knee:'#3a3a44',skin:'#efc49a',hair:'#3a2018',helm:'#7a1f24',horn:'#e0a030',pad:'#3a3a44',glove:'#2a2a32',arm:'#3a3a44',body:'#7a1f24',body2:'#4a1216',trim:'#e0a030',leg:'#2a2a32',boot:'#3a3a44'},
 spear:{knee:'#8d97a6',skin:'#7fae55',body:'#4a5f86',body2:'#2f3e5e',trim:'#d4a72c',leg:'#34466a',boot:'#222',eye:'#ffe14d'}
};

// ================= KHUNG ĐỘNG TÁC =================
// Mỗi đòn: [góc lấy đà, góc kết thúc], ngả người, bước tới
const COMBO={
 knight:[{a:[-2.4,1.9],lean:.14,step:6},{a:[2.0,-1.5],lean:.1,step:6},{a:[1.0,1.57],lean:.22,step:16,thrust:1}],
 barb:[{a:[-1.0,2.3],lean:.12,step:8},{a:[-2.9,2.0],lean:.25,step:10,jump:1},{a:[-2.6,4.2],lean:.05,step:4,spin:1}],
 rogue:[{a:[0.8,1.7],lean:.22,step:18,thrust:1},{a:[1.25,1.25],lean:.14,step:10,off:1},{a:[-0.2,2.55],lean:.24,step:20,cross:1}],
 cleric:[{a:[-2.3,1.9],lean:.12,step:6},{a:[2.0,-1.4],lean:.1,step:6},{a:[-3.0,2.1],lean:.28,step:8,jump:1}],
 saint:[{a:[-2.6,2.0],lean:.18,step:10},{a:[2.2,-1.8],lean:.12,step:8},{a:[-2.8,2.4],lean:.3,step:22,cross:1}],
 dragoon:[{a:[1.0,1.57],lean:.2,step:12,thrust:1},{a:[-2.2,2.0],lean:.14,step:8},{a:[0.8,1.57],lean:.3,step:24,thrust:1}],
 goblin:[{a:[-2.2,1.8],lean:.12,step:4}],spear:[{a:[1.0,1.57],lean:.2,step:10,thrust:1}]
};
// dáng đứng thủ thế riêng từng nghề: góc vũ khí, hạ thấp người, tay sau, độ rộng chân
const STANCE={knight:{a:.75,cr:2,back:-.5,sp:2},barb:{a:1.45,cr:4,back:-1.25,sp:3.5},rogue:{a:1.25,cr:5,back:-1.05,sp:4},cleric:{a:.35,cr:1.5,back:.3,sp:1.5},goblin:{a:1.2,cr:3,back:-.4,sp:2.5},spear:{a:1.35,cr:2,back:-1.1,sp:2.5},smith:{a:2.2,cr:0,back:.15,sp:1},archer:{cr:2,back:.2,sp:2.5},mage:{cr:1,back:-.6,sp:1.5},necro:{cr:1.5,back:-.8,sp:1.5},saint:{a:1.6,cr:4,back:-1.2,sp:4},dragoon:{a:.85,cr:3,back:-.8,sp:3}};
// ---- Sát thủ song đao: đòn 1 đâm lao tới · đòn 2 tay sau chém vòng lên phía trước · đòn 3 hai tay chém chéo chữ X ----
// góc theo quy ước tay trước: 0 = thẳng lên, π/2 = thẳng phía trước, π = thẳng xuống
const DUAL_B={off:[-0.45,2.35],cross:[2.55,-0.2]};
function dualArc(k,o){if(k!=='rogue'||!o.atk)return null;const st=COMBO.rogue[o.atk.step%3];return st.off?DUAL_B.off:st.cross?DUAL_B.cross:null}
function dualSw(A,p,rest){if(p<.28)return lerp(rest,A[0],ease(p/.28));if(p<.5)return lerp(A[0],A[1],ease((p-.28)/.22));return lerp(A[1],rest,ease((p-.5)/.5))}
function dualBackA(k,o,backA){const A=dualArc(k,o);if(!A)return backA;return dualSw([A[0]+Math.PI,A[1]+Math.PI],o.atk.p,backA)}
// vệt chém hình lưỡi liềm: dày ở mũi (vị trí dao hiện tại), mảnh dần về đuôi
function dualCres(c,cx,cy,r,w,a0,a1,col,al){const N=14,d=a1-a0;if(Math.abs(d)<.05)return;c.save();c.translate(cx,cy);c.globalAlpha*=al;
 const pt=(a,rr)=>[Math.sin(a)*rr,-Math.cos(a)*rr];c.beginPath();for(let i=0;i<=N;i++){const a=a0+d*i/N,[x,y]=pt(a,r);i?c.lineTo(x,y):c.moveTo(x,y)}
 for(let i=N;i>=0;i--){const a=a0+d*i/N,t=Math.pow(i/N,.8),[x,y]=pt(a,r-w*t);c.lineTo(x,y)}c.closePath();c.fillStyle=col;c.fill();
 c.globalAlpha*=.9;c.beginPath();for(let i=Math.floor(N*.45);i<=N;i++){const a=a0+d*i/N,[x,y]=pt(a,r-1);i>Math.floor(N*.45)?c.lineTo(x,y):c.moveTo(x,y)}c.strokeStyle='#fff';c.lineWidth=1.6;c.stroke();c.restore()}
function dualTrail(c,k,o){if(k!=='rogue'||!o.atk||o.noTrail)return;const p=o.atk.p;if(p<=.26||p>=.7)return;const st=COMBO.rogue[o.atk.step%3],col=CLASSES.rogue.slash,al=p<.5?1:1-(p-.5)/.2;
 const prog=p<.5?ease((p-.28)/.22):1;
 if(st.thrust){// vệt đâm: tia sáng thẳng, nhọn ở mũi
  const a=1.65,L0=22,L1=22+64*prog;c.save();c.translate(8,-31);c.rotate(a-Math.PI/2);c.globalAlpha*=al;const g=c.createLinearGradient(L0,0,L1,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.75,col);g.addColorStop(1,'#fff');
  c.fillStyle=g;c.beginPath();c.moveTo(L0,-1);c.lineTo(L1-8,-4.5);c.lineTo(L1+6,0);c.lineTo(L1-8,4.5);c.lineTo(L0,1);c.closePath();c.fill();
  c.globalAlpha*=.7;c.strokeStyle='#fff';c.lineWidth=1;c.beginPath();c.moveTo(L1-30,-8);c.lineTo(L1-6,-6);c.moveTo(L1-34,8);c.lineTo(L1-10,6);c.stroke();c.restore();return}
 if(st.cross){// chữ X: tay trước chém xuống, tay sau chém lên, hai vệt thẳng cắt nhau trước mặt
  dualLine(c,6,-78,70,-2,prog,col,al);dualLine(c,4,-2,68,-80,Math.max(0,prog*1.15-.15),col,al);return}
 const B=dualArc(k,o);if(B){const cur=B[0]+(B[1]-B[0])*prog;dualCres(c,-4,-34,50,15,B[0],cur,col,al)}}
function dualLine(c,x0,y0,x1,y1,t,col,al){if(t<=.02)return;const x=x0+(x1-x0)*t,y=y0+(y1-y0)*t,dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l,w=5.5;
 c.save();c.globalAlpha*=al;const g=c.createLinearGradient(x0,y0,x,y);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.6,col);g.addColorStop(1,'#fff');c.fillStyle=g;
 const bx=x-dx/l*10,by=y-dy/l*10;c.beginPath();c.moveTo(x0,y0);c.lineTo(bx+nx*w,by+ny*w);c.lineTo(x+dx/l*6,y+dy/l*6);c.lineTo(bx-nx*w,by-ny*w);c.closePath();c.fill();
 c.strokeStyle='#fff';c.lineWidth=1.2;c.globalAlpha*=.8;c.beginPath();c.moveTo(x0+(x-x0)*.5,y0+(y-y0)*.5);c.lineTo(x,y);c.stroke();c.restore()}
function weaponAngle(k,o){
 if(o.atk){const st=(COMBO[k]||COMBO.knight)[o.atk.step%3]||COMBO.knight[0];const p=o.atk.p,A=st.a,rest=STANCE[k]?.a??2.0;
  if(k==='rogue'){if(st.off)return rest-.35*Math.sin(Math.min(1,p/.5)*Math.PI*.5)*(p<.5?1:1-(p-.5)/.5);return dualSw(A,p,rest)}
  if(p<.3)return lerp(rest,A[0],ease(p/.3));
  if(p<.55)return lerp(A[0],A[1],ease((p-.3)/.25));
  return lerp(A[1],A[1]*.85+rest*.15,(p-.55)/.45)}
 if(o.wind)return -2.4+Math.sin(o.t*40)*.06;
 if(o.cast){const p=o.cast.p;switch(o.cast.type){
  case 'raise':return p<.4?lerp(STANCE[k]?.a??2,-.15,ease(p/.4)):-.15+Math.sin(o.t*8)*.03;
  case 'slam':return p<.35?lerp(STANCE[k]?.a??2,-.6,ease(p/.35)):p<.55?lerp(-.6,2.2,ease((p-.35)/.2)):2.2;
  case 'thrust':return p<.3?lerp(2,.6,ease(p/.3)):lerp(.6,1.57,ease(Math.min(1,(p-.3)/.15)));
  case 'bash':return p<.3?lerp(.75,-.9,ease(p/.3)):p<.6?-.9:lerp(-.9,.75,(p-.6)/.4);
  case 'guard':return lerp(.75,2.4,ease(Math.min(1,p*3)));
  default:return 2}}
 return (STANCE[k]?.a??2.0)+Math.sin((o.t||0)*2.4)*.05}

// ================= VẼ NHÂN VẬT (chibi khối: đầu to, giáp dày, vũ khí quá khổ, đổ bóng mảng) =================
// cel: tô mảng tối toàn hình, rồi phủ màu gốc dịch về phía sáng (trên-phải) => dải bóng đều ở mép dưới-sau, thêm đốm sáng
const CEL_B0=[[.3,-.24],[.55,-.16],[.78,-.08]],CEL_B1=[[.5,-.17]],CEL_B2=[];
// ánh sáng vũ khí ôm theo đúng hình lưỡi: vẽ bóng vũ khí ra ảnh riêng, nhoè quanh viền, tô màu phẩm chất (lưu sẵn)
const WGC=new Map();
// màu ánh sáng: lấy theo màu vũ khí nhưng luôn đủ sáng và rực (màu tối như tím than vẫn phát sáng rõ)
function wgCol(col){const m=/^#?([0-9a-f]{6})$/i.exec(col||'');if(!m)return'#ffd166';const n=parseInt(m[1],16);let r=(n>>16)/255,g=(n>>8&255)/255,b=(n&255)/255;
 const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,sa=0,l=(mx+mn)/2;if(mx!==mn){const d=mx-mn;sa=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h/=6}
 if(sa<.15&&l>.8)return col;sa=Math.max(sa,.75);l=Math.min(.72,Math.max(l,.62));return`hsl(${Math.round(h*360)},${Math.round(sa*100)}%,${Math.round(l*100)}%)`}
function wGlowMake(DW,col,ws,sp=1,fast=0,re=null){const X0=-95,X1=75,Y0=-140,Y1=50,R=fast?.5:2,P=Math.round(8*sp),w=X1-X0+2*P,h=Y1-Y0+2*P;
 const s=re?re.s:document.createElement('canvas');if(re){s.width=s.width}else{s.width=Math.ceil(w*R);s.height=Math.ceil(h*R)}const sc=s.getContext('2d');sc.setTransform(R,0,0,R,(P-X0)*R,(P-Y0)*R);sc.lineWidth=1.5/ws;sc.strokeStyle=OL;
 try{DW(sc)}catch(e){}
 sc.setTransform(1,0,0,1,0,0);sc.globalAlpha=1;sc.globalCompositeOperation='source-in';sc.fillStyle=col;sc.fillRect(0,0,s.width,s.height);
 const g=re?re:document.createElement('canvas');if(re)g.width=g.width;else{g.width=s.width;g.height=s.height}const gc=g.getContext('2d');g.s=s;
 const ND=fast?8:12;for(const [rad,a] of fast?[[3.4,.16],[2,.24],[1,.34]]:[[4,.1],[2.8,.16],[1.7,.24],[.8,.32]])for(let i=0;i<ND;i++){const an=i*2*Math.PI/ND+rad;gc.globalAlpha=a;gc.drawImage(s,Math.cos(an)*rad*sp*R,Math.sin(an)*rad*sp*R)}
 g.ox=P-X0;g.oy=P-Y0;g.w=w;g.h=h;
 // điểm lấp lánh: lấy mẫu trên chính thân vũ khí
 g.pts=[];if(!fast)try{const d=sc.getImageData(0,0,s.width,s.height).data,all=[];for(let y=0;y<s.height;y+=5)for(let x=0;x<s.width;x+=5)if(d[(y*s.width+x)*4+3]>160)all.push([x/R-g.ox,y/R-g.oy]);
  all.sort((a,b)=>a[1]-b[1]);const n=Math.min(9,all.length);for(let i=0;i<n;i++)g.pts.push(all[Math.floor((i+.5)*all.length/n)])}catch(e){}
 return g}
let SILB=0;
const SLV=new Map();
// live: vật phẩm có chi tiết chuyển động → vẽ lại viền sáng ~15 lần/giây (ảnh nhỏ, nhanh) để luôn khớp hình
function silGlow(c,key,DW,col,a=.8,t=null){if(SILB)return;col=wgCol(col);const K='S|'+key+'|'+col;const live=t!=null,M=live?SLV:WGC;let g=M.get(K);
 const tq=live?Math.floor(t*10):0;if(!g||g.tq!==tq){if(!g&&M.size>48)M.clear();SILB=1;try{g=wGlowMake(DW,col,1,1,1,g||null)}finally{SILB=0}g.tq=tq;M.set(K,g)}
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=a;c.drawImage(g,-g.ox,-g.oy,g.w,g.h);c.restore()}
function wGlow(c,key,DW,t,ws,sp=1){const col=wgCol(KWT),K=key+'|'+KW+'|'+col;let g=WGC.get(K);
 if(!g){if(WGC.size>64)WGC.clear();SILB=1;try{g=wGlowMake(DW,col,ws,sp)}finally{SILB=0}WGC.set(K,g)}
 const pu=.82+.18*Math.sin(t*5);c.save();c.globalCompositeOperation='lighter';const A0=c.globalAlpha;c.globalAlpha=A0*Math.min(1,.55+KW*.07)*pu;c.drawImage(g,-g.ox,-g.oy,g.w,g.h);
 if(KW>=4&&g.pts.length){c.fillStyle='#ffffff';g.pts.forEach((q,i)=>{const ph=(t*.9+i*.618)%1;if(ph>.5)return;const z=Math.sin(ph*2*Math.PI)*(1.6+KW*.45);c.globalAlpha=A0*Math.min(1,z*.5);
   c.beginPath();c.moveTo(q[0],q[1]-z*2);c.lineTo(q[0]+z*.4,q[1]-z*.4);c.lineTo(q[0]+z*2,q[1]);c.lineTo(q[0]+z*.4,q[1]+z*.4);c.lineTo(q[0],q[1]+z*2);c.lineTo(q[0]-z*.4,q[1]+z*.4);c.lineTo(q[0]-z*2,q[1]);c.lineTo(q[0]-z*.4,q[1]-z*.4);c.closePath();c.fill();
   c.fillStyle=col;c.globalAlpha*=.6;c.beginPath();c.arc(q[0],q[1],z*1.2,0,7);c.fill();c.fillStyle='#ffffff'})}
 c.restore()}
function cel(c,F,col,path,dx=2.6,dy=-2.4,hl=null){dx*=1.3;dy*=1.3;
 c.beginPath();path();c.fillStyle=F(shade(col,-.32));c.fill();
 c.save();c.clip();for(const [k,a] of (typeof PQ==='undefined'||PQ<1?CEL_B0:PQ<2?CEL_B1:CEL_B2)){c.save();c.translate(dx*k,dy*k);c.beginPath();path();c.fillStyle=F(shade(col,a));c.fill();c.restore()}
 c.translate(dx,dy);c.beginPath();path();
 if(hl){const g=c.createRadialGradient(hl[0]-dx,hl[1]-dy,0,hl[0]-dx,hl[1]-dy,Math.max(hl[2],hl[3])*4.2);g.addColorStop(0,F(shade(col,.22)));g.addColorStop(.55,F(col));g.addColorStop(1,F(shade(col,-.12)));c.fillStyle=g}else c.fillStyle=F(col);c.fill();
 if(hl){c.fillStyle=F(shade(col,.5));c.beginPath();c.ellipse(hl[0]-dx,hl[1]-dy,hl[2],hl[3],hl[4]||0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(hl[0]-dx+hl[2]*.25,hl[1]-dy-hl[3]*.2,hl[2]*.35,hl[3]*.3,hl[4]||0,0,7);c.fill()}
 c.restore();c.beginPath();path();c.stroke()}
// ===== trang bị: đổi tông màu theo bậc =====
const EQD={w:'w1a',h:'h1a',b:'b1a',f:'f1a',c:'c0'};
const EPIC={knight:'#ffcf4a',archer:'#46f0b8',barb:'#ff3d5a',rogue:'#b45cff',mage:'#b86bff',cleric:'#ffb52e'};
const TONEC=new Map();
function tone(col,st,tint){if(typeof col!=='string')return col;const key=col+st+tint;let v=TONEC.get(key);if(v)return v;let r,g,b;
 if(col[0]==='#'&&col.length===7){const n=parseInt(col.slice(1),16);r=n>>16;g=n>>8&255;b=n&255}else{const m=/^rgb\((\d+),(\d+),(\d+)\)$/.exec(col);if(!m){TONEC.set(key,col);return col}r=+m[1];g=+m[2];b=+m[3]}
 if(st<0){const l=r*.3+g*.59+b*.11;r=lerp(r,l*.95+22,.65);g=lerp(g,l*.82+10,.65);b=lerp(b,l*.66,.65)}
 else{const E=parseInt((tint||'#ffd166').slice(1),16);const l=(r*.3+g*.59+b*.11)/255;const q=st*(1-Math.abs(l-.5));r=lerp(r,E>>16,q);g=lerp(g,E>>8&255,q);b=lerp(b,E&255,q);
  const av=(r+g+b)/3,k2=1+st*.35;r=clamp(av+(r-av)*k2,0,255);g=clamp(av+(g-av)*k2,0,255);b=clamp(av+(b-av)*k2,0,255)}
 v='#'+((1<<24)|(Math.round(r)<<16)|(Math.round(g)<<8)|Math.round(b)).toString(16).slice(1);TONEC.set(key,v);return v}
const TSTR=[0,0,.62,.78,.9,1,.85];
function eqVis(k,eq){const o={};for(const sl of ['w','h','b','f','c']){let v=eq[sl];if(typeof v==='number')v=sl+(v===2?'2a':v);if(!v)v=sl+'0';o[sl]=itemInfo(k,v)}return o}
const BOOTB={cloth:'#7a6248',leather:'#6b4423',plate:'#9aa7b8',fur:'#8a5a32',spiked:'#3a3f48',winged:'#e9eef5'};
let KF=null,KWS=0,NOSHIELD=0;
const NOVB={body:'#c9ab7c',body2:'#8b6a47',trim:'#6e4e31',leg:'#6d5c49',boot:'#5a4030'};
const BODYK=['body','body2','pad','arm','glove','cape','scarf','trim','knee','leg','boot','fur'],HEADK=['helm','hood','hat','horn'];
let KB=null,KW=1,KWT=null,KBR=1,KBT=null;
const FEMHAIR={knight:'#e3b54a',rogue:'#dcdcec',archer:'#d0803e'};
function drawChar(c,k,o){
 let L=LOOK[k];const F=o.flash?(()=>'#ffffff'):(v=>v);const t=o.t||0;const fem=!!o.fem&&!!CLASSES[k];
 const eq=CLASSES[k]?eqVis(k,o.eq||(EQD.h=CLSH(k),EQD.b=CLSB(k),EQD)):null;let kb=k,kh=k;const EW=eq?eq.w:{r:1},EH=eq?eq.h:{r:1},EB=eq?eq.b:{r:1};const rw=EW.r,tw=EW.tint,rh=EH.r,rb=EB.r,tb=EB.tint;KW=rw;KWT=tw;KWS=EW.shape||0;KF=eq?eq.f:null;
 if(eq){const W0=LOOK[k];L={skin:W0.skin,hair:W0.hair,beard:W0.beard,eye:W0.eye};
  kb=EB.s;const LB=kb==='novice'?NOVB:LOOK[kb];const st=rb>=2?TSTR[rb]:0;
  for(const q of ['body','body2','pad','arm','glove','trim','knee','leg','fur','horn']){let v=LB[q]||null;if(v&&st)v=tone(v,st,tb);L[q]=v}
  L.robe=LB.robe||0;if(kb==='barb')L.arm=L.skin;if(kb==='novice'){L.glove=L.skin}if(rb===6)L.trim=EB.c2;
  kh=EH.s;if(LOOK[kh]&&kh!=='novice'){const LH=LOOK[kh],sh=rh>=2?TSTR[Math.min(rh,6)]:0;for(const q of ['helm','hood','hat','horn','scarf']){let v=LH[q]||null;if(v&&sh)v=tone(v,sh,EH.tint);L['H'+q]=v}L.Htrim=sh?tone(LH.trim,sh,EH.tint):LH.trim}
  L.Hcol=EH.tint;L.Hc2=EH.c2;
  const BF=eq.f;L.boot=BF.r===6?BF.tint:BF.tint?(BF.r<=1?BF.tint:tone(BOOTB[BF.s],TSTR[BF.r],BF.tint)):BOOTB[BF.s];if(!L.leg)L.leg='#6d5c49'}
 const JK=CLASSES[k]?((o.job!==undefined?o.job:typeof JOBV!=='undefined'?JOBV:null)||(typeof JLOOK!=='undefined'&&JLOOK[k]?k:null)):null;if(JK&&typeof jobLookHook==='function')jobLookHook(L,JK);
 KB=kb;KBR=eq?(EB.shape===2&&rb<3?3:rb):1;KBT=tb;const W=(!eq||rw===1||o.flash)?F:rw===0?(v=>tone(v,-1)):(v=>tone(v,TSTR[rw],tw));
 c.save();c.translate(o.x,o.y);const sc=o.sc||1;
 let fc=o.face||1;if(o.spin)fc=Math.cos(o.spin)>=0?1:-1;
 c.scale(sc*fc,sc);
 if(o.alpha!=null)c.globalAlpha*=o.alpha;
 c.lineJoin='round';c.lineCap='round';c.strokeStyle=OL;c.lineWidth=1.5;
 const mv=o.mv&&!o.atk&&!o.cast,ph=(o.walk||0)*13;
 let bob=mv?-Math.abs(Math.sin(ph))*3.4:Math.sin(t*2.6)*1.1;
 let lean=mv?.12:0,squash=1,stepX=0;
 if(o.atk){const st=(COMBO[k]||COMBO.knight)[o.atk.step%3]||COMBO.knight[0];const p=o.atk.p;
  if(p<.3){lean=-.08*ease(p/.3);squash=1-.06*ease(p/.3)}else if(p<.55){const q=ease((p-.3)/.25);lean=lerp(-.08,st.lean,q);stepX=st.step*q;squash=1+.04*q;if(st.jump)bob-=Math.sin(q*Math.PI)*12}else{lean=lerp(st.lean,0,(p-.55)/.45);stepX=st.step*(1-(p-.55)/.45*.5)}}
 if(o.cast){const p=o.cast.p;if(o.cast.type==='slam'){squash=p<.35?1+.08*ease(p/.35):p<.55?.86:lerp(.86,1,(p-.55)/.45);if(p>.3&&p<.55)bob-=Math.sin((p-.3)/.25*Math.PI)*14}else if(o.cast.type==='raise'){lean=-.12*Math.min(1,p*3);squash=1+.05*Math.min(1,p*3)}else if(o.cast.type==='bash'){const q=p<.3?-ease(p/.3)*.5:p<.55?lerp(-.5,1,ease((p-.3)/.25)):lerp(1,0,(p-.55)/.45);lean=.26*q;stepX=Math.max(0,q)*20-Math.min(0,q)*-6}else if(o.cast.type==='guard'){const q=Math.min(1,p*3.5);lean=-.06*q;squash=1-.05*q}else{lean=.18*Math.min(1,p*4);stepX=10*Math.min(1,p*4)}}
 if(o.wind){lean=-.12;squash=.94}
 if(o.hurt){lean=-.28*o.hurt;stepX=-6*o.hurt}
 if(o.dead){c.translate(0,-6);c.rotate(-Math.PI/2*Math.min(1,o.dead*2));}
 if(o.dodge!=null){const p=o.dodge;c.translate(0,-22);c.rotate(p*Math.PI*2);c.scale(.86,.86);c.translate(0,16)}
 const idle=!o.mv&&!o.atk&&!o.cast&&o.dodge==null&&!o.dead&&!o.hurt&&!o.spin;const ST=STANCE[k]||{};const cr=idle?(ST.cr||0):0,sp=idle||o.atk?(ST.sp||0):0;
 c.translate(stepX,0);
 // ---- đồ sau lưng ----
 const ga0=c.globalAlpha;if(o.wpOnly)c.globalAlpha=0;
 if(eq&&o.dead==null&&o.dodge==null)backPiece(c,F,k,eq.c,t,mv,o,bob);
 if(JK&&o.dead==null&&typeof jobBackHook==='function')jobBackHook(c,F,JK,t,bob,mv);
 if(o.backOnly){c.restore();return}
 if(L.cape){const fl=(mv?8:2)+Math.sin(t*6)*2.5+(o.atk?4:0);cel(c,F,L.cape,()=>{c.moveTo(-8,-35+bob);c.bezierCurveTo(-16,-30+bob,-18-fl,-18,-21-fl*1.2,-3+Math.sin(t*7)*2);c.quadraticCurveTo(-12,0,-4,-6);c.closePath()},2,-2)}
 if(L.scarf){const fl=(mv?14:5)+Math.sin(t*8)*3;cel(c,F,L.scarf,()=>{c.moveTo(-2,-38+bob);c.quadraticCurveTo(-14,-40+bob+Math.sin(t*9)*3,-22-fl,-34+Math.sin(t*7)*4);c.lineTo(-20-fl,-27+Math.sin(t*7)*4);c.quadraticCurveTo(-10,-31+bob,-2,-32+bob);c.closePath()},1.5,-1.5)}
 if(k==='archer'){c.save();c.translate(-12,-34+bob);c.rotate(-.4);cel(c,F,'#7a4a22',()=>rr(c,-5,0,10,24,4),1.6,-1.4);c.fillStyle=F('#d64545');for(let i=-3;i<=3;i+=3){c.beginPath();c.moveTo(i,0);c.lineTo(i-2.5,-9);c.lineTo(i+2.5,-9);c.closePath();c.fill();c.stroke()}c.restore()}
 // ---- chân ngắn, đứng rộng ----
 const legA=mv?Math.sin(ph)*.6:o.atk?.25:0;
 const leg=(x,a)=>{c.save();c.translate(x,-12);c.rotate(a);cel(c,F,L.leg,()=>rr(c,-4.8,-2,9.6,9,3),1.5,-1);if(L.knee)cel(c,F,L.knee,()=>c.ellipse(.5,0,4.6,3.4,0,0,7),1,-1,[1.5,-1,1.6,1]);
  cel(c,F,L.boot,()=>{c.moveTo(-7.5,2.5);c.quadraticCurveTo(-1,0,5,2.5);c.quadraticCurveTo(12,4,12,10);c.lineTo(12,12.8);c.lineTo(-7.5,12.8);c.closePath()},1.8,-1.8,[3,5,3,1.4]);c.strokeStyle=F(shade(L.boot,.25));c.lineWidth=1.4;c.beginPath();c.moveTo(-6,7);c.lineTo(9,7);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;if(KF)bootX(c,F,KF,L,t);c.restore()};
 c.save();c.translate(0,cr*.4);leg(-6.5-sp,o.dodge!=null?.8:legA+(idle?sp*.035:0));leg(6.5+sp,o.dodge!=null?-.8:-legA*(o.atk?-1:1)-(idle?sp*.035:0));c.restore();
 c.translate(0,bob+cr);if(idle)c.rotate(ST.cr>3?.06:0);c.scale(1,squash);c.translate(0,(1-squash)*-30);c.rotate(lean);
 // ---- tóc dài nữ: nằm sau thân và tay, cùng khung với đầu ----
 if(fem&&!o.bare&&fhLong(k)){c.save();c.translate(2,-36);c.scale(1.16,1.16);c.translate(-2,36);hairBackN(c,k,L,F,t,2,-51,fem);c.restore()}
 // ---- tay sau ----
 const backA=mv?-Math.sin(ph)*.6:(o.atk||o.cast)?.15:(ST.back??.15)+Math.sin(t*2.4)*.04;const armC=L.arm||L.body2;
 const KSH=k==='knight'&&!NOSHIELD;
 if(KSH){c.save();c.translate(-12,0);frontArm(c,k,L,F,o,t,mv,ph,W);c.restore()}else{
 c.save();c.translate(-10,-30);c.rotate(dualBackA(k,o,backA));
 cel(c,F,armC,()=>rr(c,-4.6,-1,9.2,13,4),1.6,-1.2);armDetail(c,kb,L,F);cel(c,F,L.glove||L.skin,()=>c.arc(0,14,5,0,7),1.4,-1.4);
 if(k==='rogue'){c.translate(0,13);c.rotate(-.55);c.scale(1.45,1.45);c.lineWidth=1.5/1.55;if(KW>=2&&!NOSHIELD)wGlow(c,'rogue|'+KWS,c=>dagger(c,W),t,1.55);dagger(c,W)}
 c.restore()}
 pauldron(c,kb,L,F,-11,-29);
 // ---- thân ----
 if(L.robe){cel(c,F,L.body,()=>{c.moveTo(-14,-19);c.lineTo(14,-19);c.lineTo(17+(mv?Math.sin(ph)*2:0),-3);c.quadraticCurveTo(0,1,-17,-3);c.closePath()},2.4,-2,[9,-13,3,5]);
  c.strokeStyle=F(L.trim);c.lineWidth=2.2;c.beginPath();c.moveTo(-16,-5);c.quadraticCurveTo(0,-1,16,-5);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5}
 else if(fem){cel(c,F,L.body2,()=>{c.moveTo(-14,-19);c.lineTo(14,-19);c.lineTo(17+(mv?Math.sin(ph)*2:0),-7);c.quadraticCurveTo(0,-3,-17,-7);c.closePath()},2,-1.6);c.strokeStyle=F(L.trim);c.lineWidth=1.8;c.beginPath();c.moveTo(-16,-8);c.quadraticCurveTo(0,-4,16,-8);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5}
 else cel(c,F,L.body2,()=>{c.moveTo(-14,-19);c.lineTo(14,-19);c.lineTo(15,-9);c.lineTo(6,-7);c.lineTo(1,-10);c.lineTo(-4,-7);c.lineTo(-15,-9);c.closePath()},2,-1.5);
 cel(c,F,L.body,()=>{c.moveTo(-13,-37);c.quadraticCurveTo(0,-41,13,-37);c.quadraticCurveTo(16.5,-27,14.5,-16);c.quadraticCurveTo(0,-12,-14.5,-16);c.quadraticCurveTo(-16.5,-27,-13,-37);c.closePath()},3.2,-2.8,[8,-32,4,5,-.3]);
 chest(c,kb,L,F);bodyDetail(c,kb,L,F);if(kb==='novice')novTunic(c,F,L);else if(eq&&EB.shape)armorForm(c,F,kb,EB,L,t);
 {const g=c.createRadialGradient(3,-37,2,3,-37,17);g.addColorStop(0,'rgba(20,10,30,.38)');g.addColorStop(1,'rgba(20,10,30,0)');c.fillStyle=g;c.beginPath();c.ellipse(3,-36,18,8,0,0,7);c.fill()}
 c.fillStyle=F(L.trim);rr(c,-14.5,-20,29,5.5,2);c.fill();c.stroke();cel(c,F,L.trim,()=>rr(c,1,-21.5,7,8,2),1,-1);
 // ---- đầu to ----
 KHS=kh;c.save();c.translate(2,-36);c.scale(1.16,1.16);c.translate(-2,36);head(c,kh,eq?{...L,helm:L.Hhelm,hood:L.Hhood,hat:L.Hhat,horn:L.Hhorn,scarf:L.Hscarf,trim:L.Htrim||L.trim}:L,F,o,t,mv,fem,k);if(JK&&typeof jobHeadHook==='function')jobHeadHook(c,F,JK,t,o);c.restore();
 if(eq&&rh>=5&&o.dead==null)headGear(c,F,k,rh,t,bob,EH);
 // ---- tay trước + vũ khí ----
 if(o.wpOnly)c.globalAlpha=ga0;if(!o.bare){FARM=null;const BT=c.getTransform();if(KSH)shieldArm(c,L,F,W,o,t,mv,ph);else frontArm(c,k,L,F,o,t,mv,ph,W);if(FARM){const q=BT.inverse().multiply(FARM).transformPoint({x:0,y:2.5});c.save();c.translate(q.x,q.y);c.scale(.74,.74);c.lineWidth=1.5/.74;pauldron(c,kb,L,F,0,0);c.restore()}}
 if(eq&&rw>=5&&o.dead==null)weaponGear(c,k,rw,t,o,EW);
 c.restore();
}
let FARM=null;
function pauldron(c,k,L,F,x,y){if(KBR>=3&&k!=='novice'&&CLASSES[k])return pauldronHi(c,k,L,F,x,y,KBR,KBT);const D={knight:[11,L.pad],barb:[9.5,L.pad],cleric:[10,L.pad],spear:[8.5,'#8d97a6'],rogue:[7.5,L.pad],archer:[7.5,L.pad],saint:[8,L.pad],dragoon:[10.5,L.pad],goblin:[7.5,'#7a5236'],smith:[7,'#6b4a2f'],skel:[8,'#6a5e52'],raider:[9,'#e8eef2'],astral:[10,'#4a3a7a'],dknight:[11,'#2a1a2e'],echo:[11,'#1a1030'],valkyr:[10.5,'#f4f8ff'],merman:[9,'#2a8a7a'],captain:[10.5,'#c9d3df']}[k];if(!D)return;const [r,col]=D;
 c.save();c.translate(x,y);
 if(k==='barb'){cel(c,F,L.horn,()=>{c.moveTo(-3,-r*.6);c.lineTo(1,-r-8);c.lineTo(4,-r*.6);c.closePath()},1,-1)}
 cel(c,F,col,()=>{c.moveTo(-r,3);c.quadraticCurveTo(-r-1,-r,0,-r);c.quadraticCurveTo(r+1,-r,r,3);c.quadraticCurveTo(0,6.5,-r,3);c.closePath()},2,-2,[r*.3,-r*.45,r*.38,r*.24,-.3]);
 if(k==='knight'||k==='cleric'){c.strokeStyle=F(L.trim);c.lineWidth=1.8;c.beginPath();c.moveTo(-r+2,2);c.quadraticCurveTo(0,5,r-2,2);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5}
 if(k==='barb'){c.fillStyle=F(L.fur);for(let i=0;i<4;i++){c.beginPath();c.arc(-r+3+i*(r*2-6)/3,3,3.2,0,7);c.fill()}}
 c.restore()}
function armDetail(c,k,L,F){const cuff={saint:L.trim,necro:L.trim,dragoon:'#e0a030',knight:'#c9d3df',barb:'#6b4423',rogue:'#2a2140',mage:L.trim,cleric:L.trim,archer:'#6b4a2f',goblin:'#5a3a24',spear:'#8d97a6'}[k];if(!cuff)return;
 cel(c,F,cuff,()=>rr(c,-5.2,8,10.4,4.5,2),1,-1);
 if(k==='barb'){c.strokeStyle=F(shade(L.skin,-.35));c.lineWidth=1;c.beginPath();c.moveTo(-1.5,1);c.quadraticCurveTo(1.5,3.5,-.5,6.5);c.stroke();c.strokeStyle='#3a7bd5';c.beginPath();c.moveTo(-3.5,3);c.lineTo(3.5,4.5);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5}
 if(k==='knight'){c.strokeStyle=F(shade(L.arm,-.3));c.lineWidth=1;c.beginPath();c.moveTo(-4,4);c.lineTo(4,4);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5}
 if(k==='archer'){c.strokeStyle=F('#d9b36b');c.lineWidth=.9;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-4.5,8.8+i*1.3);c.lineTo(4.5,9.6+i*1.3);c.stroke()}c.strokeStyle=OL;c.lineWidth=1.5}}
function bodyDetail(c,k,L,F){const ln=(col,w,f)=>{c.strokeStyle=F(col);c.lineWidth=w;c.beginPath();f();c.stroke();c.strokeStyle=OL;c.lineWidth=1.5};
 const dot=(x,y,r,col)=>{c.fillStyle=F(col);c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='rgba(255,255,255,.6)';c.fillRect(x-r*.5,y-r*.6,r*.6,r*.5)};
 switch(k){
 case 'knight':ln(shade(L.body,-.3),1,()=>{c.moveTo(-12,-25);c.quadraticCurveTo(0,-22,12,-25);c.moveTo(-13,-30);c.quadraticCurveTo(0,-27,13,-30)});
  for(const [x,y] of [[-10,-34],[10,-34],[-11,-24],[11,-24]])dot(x,y,1.1,'#e9eef5');
  cel(c,F,'#7a5236',()=>rr(c,-12,-18,7,7,2),1,-1);dot(-8.5,-15,1,'#ffd166');break;
 case 'barb':ln(shade(L.body,-.35),1,()=>{c.moveTo(-6,-26);c.lineTo(-6,-17);c.moveTo(6,-26);c.lineTo(6,-17)});
  cel(c,F,'#efe3cb',()=>{c.arc(4,-17.5,3.4,0,7)},.8,-.8);c.fillStyle=F(OL);c.fillRect(2.6,-18.6,1.1,1.3);c.fillRect(4.7,-18.6,1.1,1.3);
  cel(c,F,'#5a3a22',()=>rr(c,-13,-17,7,8,2),1,-1);dot(-9.5,-13,1,'#c9b07a');break;
 case 'rogue':ln('#1d1630',3,()=>{c.moveTo(11,-35);c.lineTo(-11,-19)});ln(shade(L.trim,-.1),1,()=>{c.moveTo(11,-35);c.lineTo(-11,-19)});
  for(const [x,y] of [[4,-29.5],[-3,-24]]){cel(c,F,'#c9c4b0',()=>rr(c,x-2,y-1.6,4,3.2,1),.6,-.6)}
  cel(c,F,'#2a2140',()=>rr(c,-13,-18,6,7,2),.8,-.8);cel(c,F,'#2a2140',()=>rr(c,8,-18,5,6,2),.8,-.8);
  c.fillStyle=F('#dfe6ee');c.beginPath();c.moveTo(-4,-31);c.lineTo(-2.5,-38);c.lineTo(-1,-31);c.closePath();c.fill();c.stroke();break;
 case 'mage':ln(L.trim,1.6,()=>{c.moveTo(0,-34);c.lineTo(0,-17)});
  c.fillStyle=F('#9fdcff');for(const [x,y] of [[-8,-24],[8,-26]]){c.beginPath();c.moveTo(x,y-2.5);c.lineTo(x+2,y);c.lineTo(x,y+2.5);c.lineTo(x-2,y);c.closePath();c.fill()}
  cel(c,F,'#8a2a4a',()=>{c.moveTo(-14,-20);c.lineTo(14,-20);c.lineTo(13,-16);c.lineTo(-13,-16);c.closePath()},.8,-.8);
  ln(L.trim,1,()=>{c.moveTo(-15,-9);c.lineTo(-11,-6);c.lineTo(-7,-9);c.lineTo(-3,-6);c.lineTo(1,-9);c.lineTo(5,-6);c.lineTo(9,-9);c.lineTo(13,-6)});break;
 case 'cleric':c.strokeStyle=F('rgba(160,150,120,.6)');c.lineWidth=.8;for(let y=-34;y<-22;y+=3)for(let x=-11;x<11;x+=3){if(Math.abs(x)<4)continue;c.beginPath();c.arc(x,y,1.4,0,Math.PI);c.stroke()}c.strokeStyle=OL;c.lineWidth=1.5;
  ln(L.trim,1.4,()=>{c.moveTo(-6,-36);c.lineTo(-6,-20);c.moveTo(6,-36);c.lineTo(6,-20)});dot(0,-18,1.6,'#ffe48a');break;
 case 'archer':ln('#d9b36b',.9,()=>{for(let i=0;i<4;i++){c.moveTo(-2,-34+i*4);c.lineTo(2,-32+i*4);c.moveTo(2,-34+i*4);c.lineTo(-2,-32+i*4)}});
  cel(c,F,'#6b4a2f',()=>rr(c,7,-18,7,8,2),1,-1);dot(10.5,-14,1,'#ffd166');
  c.fillStyle=F('#e8504a');c.beginPath();c.moveTo(-10,-33);c.lineTo(-7,-37);c.lineTo(-6,-32);c.closePath();c.fill();break;
 case 'goblin':ln('#3a2716',1,()=>{c.moveTo(-8,-34);c.lineTo(-5,-26);c.moveTo(6,-33);c.lineTo(9,-27)});dot(0,-25,1.2,'#c0392b');break;
 case 'spear':for(const [x,y] of [[-8,-30],[8,-30]])dot(x,y,1.1,'#d4a72c');break;
 case 'smith':ln('#5a4030',1,()=>{c.moveTo(-6,-30);c.lineTo(-6,-14);c.moveTo(6,-30);c.lineTo(6,-14)});cel(c,F,'#8a8f96',()=>rr(c,5,-22,4,7,1),.6,-.6);break;
 case 'elder':case 'merchant':ln(shade(L.body,-.3),1,()=>{c.moveTo(-8,-34);c.quadraticCurveTo(-6,-26,-9,-18);c.moveTo(8,-34);c.quadraticCurveTo(6,-26,9,-18)});break;
 }}
function chest(c,k,L,F){
 switch(k){
 case 'knight':cel(c,F,'#2f5fb3',()=>{c.moveTo(1,-34);c.lineTo(8,-28);c.lineTo(1,-21);c.lineTo(-6,-28);c.closePath()},1,-1);c.fillStyle=F('#ffd166');c.fillRect(0,-31,2,7);c.fillRect(-2,-29,6,2);break;
 case 'barb':c.fillStyle=F(L.fur);for(let i=0;i<6;i++){c.beginPath();c.arc(-13+i*5,-37+Math.sin(i*2)*1.5,5,0,7);c.fill();c.stroke()}c.strokeStyle=F('#5a3a22');c.lineWidth=3;c.beginPath();c.moveTo(-10,-33);c.lineTo(10,-20);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;break;
 case 'rogue':c.strokeStyle=F(L.trim);c.lineWidth=1.5;c.beginPath();c.moveTo(-11,-35);c.lineTo(11,-19);c.stroke();c.fillStyle=F('#c9b7ff');c.fillRect(-3,-30,4,4);c.strokeStyle=OL;break;
 case 'mage':cel(c,F,L.body2,()=>{c.moveTo(-12,-38);c.quadraticCurveTo(0,-30,12,-38);c.lineTo(9,-42);c.quadraticCurveTo(0,-36,-9,-42);c.closePath()},1,-1);c.fillStyle=F(L.trim);for(const [x,y] of [[2,-30],[2,-25]]){c.beginPath();c.arc(x,y,1.8,0,7);c.fill()}break;
 case 'cleric':c.fillStyle=F(L.trim);c.fillRect(-1.5,-35,4,14);c.fillRect(-5,-31,11,3.5);break;
 case 'archer':c.strokeStyle=F('#6b4a2f');c.lineWidth=3;c.beginPath();c.moveTo(-11,-36);c.lineTo(11,-20);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;break;
 case 'elder':c.fillStyle=F(L.trim);c.fillRect(-12,-28,24,2);break;
 case 'saint':cel(c,F,'#2a2230',()=>{c.moveTo(-6,-38.5);c.lineTo(6,-38.5);c.lineTo(0,-27);c.closePath()},.6,-.6);c.strokeStyle=F(L.trim);c.lineWidth=2.2;c.beginPath();c.moveTo(-7,-38);c.lineTo(1,-24);c.moveTo(7,-38);c.lineTo(2,-29);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;break;
 case 'necro':c.strokeStyle=F('#d8d2c0');c.lineWidth=1.3;c.beginPath();c.moveTo(1,-36);c.lineTo(1,-22);for(let i=0;i<3;i++){c.moveTo(-8,-34+i*4);c.quadraticCurveTo(1,-30+i*4,10,-34+i*4)}c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;cel(c,F,L.trim,()=>c.arc(1,-37,2.2,0,7),.6,-.6);break;
 case 'dragoon':c.strokeStyle=F(shade(L.body,-.35));c.lineWidth=1;for(let r=0;r<3;r++)for(let i=0;i<4;i++){c.beginPath();c.arc(-9+i*6+(r%2)*3,-35+r*5,3,0,Math.PI);c.stroke()}c.strokeStyle=OL;c.lineWidth=1.5;cel(c,F,L.trim,()=>{c.moveTo(1,-31);c.lineTo(5,-27);c.lineTo(1,-23);c.lineTo(-3,-27);c.closePath()},.8,-.8);break;
 case 'merchant':cel(c,F,'#f4e1b0',()=>rr(c,-9,-32,18,14,3),1,-1);break;
 case 'smith':cel(c,F,'#8a6a4a',()=>rr(c,-10,-34,20,22,4),1.4,-1.4);break;
 case 'goblin':c.fillStyle=F('#3a2716');c.fillRect(-12,-28,24,3);break;
 case 'spear':cel(c,F,'#6a7fa8',()=>rr(c,-9,-36,18,11,4),1,-1);break;
 }
}
// mắt nhỏ kiểu hoạt hình; kind: n thường, g phát sáng, h híp cười, a giận dữ
function eyes(c,o,t,hx,hy,ec,kind,fem){
 const blink=(Math.sin(t*1.7+hx)>.985)||o.dead;const P=[[hx+9.5,hy+2,1]];
 if(kind!=='g'&&PSK){c.fillStyle=PSK;c.beginPath();c.moveTo(hx+15.6,hy+2);c.quadraticCurveTo(hx+20.2,hy+5.6,hx+15.4,hy+8);c.closePath();c.fill();c.lineWidth=1.4;c.beginPath();c.moveTo(hx+15.9,hy+2.4);c.quadraticCurveTo(hx+20.2,hy+5.6,hx+15.6,hy+7.8);c.stroke();c.lineWidth=1.5}
 if(o.hurt&&kind!=='g'){c.lineWidth=1.8;for(const [x,y,s] of P){c.beginPath();c.moveTo(x-2*s,y-2);c.lineTo(x+2*s,y);c.lineTo(x-2*s,y+2);c.stroke()}c.lineWidth=1.5;return}
 if(kind==='g'){c.save();c.globalCompositeOperation='lighter';glow(c,hx+10,hy+2,8,ec,.7);c.restore();c.fillStyle='#ffffff';for(const [x,y,s] of P){c.beginPath();c.moveTo(x-2.4*s,y-1.4);c.lineTo(x+2.4*s,y-.6);c.lineTo(x+1.6*s,y+1.6);c.lineTo(x-2.2*s,y+1);c.closePath();c.fill()}return}
 if(blink||kind==='h'){c.lineWidth=1.8;for(const [x,y,s] of P){c.beginPath();c.arc(x,y+1.5,2.4*s,Math.PI*1.1,Math.PI*1.9);c.stroke()}c.lineWidth=1.5;return}
 for(const [x,y,s] of P){c.fillStyle='#fff';c.beginPath();c.ellipse(x,y,2.3*s,3.4*s,0,0,7);c.fill();c.lineWidth=1.3;c.stroke();
  c.fillStyle=ec;c.beginPath();c.ellipse(x+.9*s,y+.4,1.4*s,2.5*s,0,0,7);c.fill();c.fillStyle='#120a10';c.beginPath();c.ellipse(x+1.2*s,y+.5,.75*s,1.4*s,0,0,7);c.fill();
  c.fillStyle='#fff';c.fillRect(x-.6*s,y-1.6,1.3,1.3);if(fem){c.lineWidth=1.3;c.beginPath();c.moveTo(x+1.6*s,y-2.6*s);c.lineTo(x+3.6*s,y-3.8*s);c.stroke()}}
 c.lineWidth=1.5;
 if(kind==='a'){c.lineWidth=2.2;c.beginPath();c.moveTo(hx+6,hy-4.2);c.lineTo(hx+13.5,hy-1.6);c.stroke();c.lineWidth=1.5}}
function mouth(c,o,hx,hy,fem){if(o.atk||o.cast||o.hurt){c.fillStyle='#4a1a22';c.beginPath();c.ellipse(hx+13,hy+10.5,1.6,1.8,0,0,7);c.fill();c.lineWidth=1.3;c.stroke();c.lineWidth=1.5}
 else if(fem){c.fillStyle='#e0607a';c.beginPath();c.ellipse(hx+13.4,hy+10.4,1.1,1,0,0,7);c.fill()}else{c.lineWidth=1.4;c.beginPath();c.moveTo(hx+11,hy+10.4);c.lineTo(hx+14.6,hy+10);c.stroke();c.lineWidth=1.5}}
function blush(c,hx,hy){c.fillStyle='rgba(255,110,120,.38)';c.beginPath();c.ellipse(hx+8,hy+7.5,2.6,1.4,0,0,7);c.fill()}
function faceShade(c,hx,hy,R,y0,a=.4){c.save();c.beginPath();c.arc(hx,hy,R,0,7);c.clip();c.fillStyle=`rgba(25,15,40,${a})`;c.fillRect(hx-R,hy-R,R*2,y0-(hy-R));c.restore()}
// tóc đuôi ngựa và tóc tết: giữ nguyên kiểu gốc
function hairOrigN(c,k,L,F,t,hx,hy,fem){if(!fem)return;const hc=FEMHAIR[k]||L.hair;c.fillStyle=F(hc);c.save();c.translate(hx,hy);c.scale(1.15,1.15);c.translate(-hx,-hy);
 if(['knight','archer','rogue'].includes(k)){const sw=Math.sin(t*3.2)*3;
  c.beginPath();c.moveTo(hx-10,hy-10);c.quadraticCurveTo(hx-30,hy-14,hx-30+sw,hy+6);c.quadraticCurveTo(hx-32+sw*1.4,hy+24,hx-24+sw*1.6,hy+34);c.quadraticCurveTo(hx-22+sw,hy+18,hx-18,hy+6);c.quadraticCurveTo(hx-16,hy-2,hx-8,hy-4);c.closePath();c.fill();c.stroke();
  c.strokeStyle=F(shade(hc,.35));c.lineWidth=1.6;c.beginPath();c.moveTo(hx-22,hy-8);c.quadraticCurveTo(hx-28,hy+4,hx-25+sw,hy+20);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;
  c.fillStyle=F(k==='knight'?'#d64040':k==='archer'?'#ffd166':'#d23c3c');rr(c,hx-17,hy-10,6,6,2);c.fill();c.stroke()}
 else if(k==='barb'){const sw=Math.sin(t*3)*2;for(let i=0;i<5;i++){const y=hy+i*7,x=hx-14-i*1.5+sw*i/4;c.beginPath();c.ellipse(x,y,5-i*.4,4.4,.3,0,7);c.fill();c.stroke()}c.fillStyle=F('#e9e2d0');rr(c,hx-24+sw,hy+33,7,4,2);c.fill();c.stroke()}
 else{const sw=Math.sin(t*3)*2;c.beginPath();c.moveTo(hx-6,hy-12);c.quadraticCurveTo(hx-26,hy-2,hx-22+sw,hy+26);c.quadraticCurveTo(hx-18+sw,hy+34,hx-10+sw,hy+30);c.quadraticCurveTo(hx-12,hy+14,hx-2,hy+6);c.closePath();c.fill();c.stroke();
  c.strokeStyle=F(shade(hc,.3));c.lineWidth=1.4;c.beginPath();c.moveTo(hx-12,hy-2);c.quadraticCurveTo(hx-20,hy+10,hx-16+sw,hy+24);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5}
 c.restore()}
// ---- tóc dài nữ: một khối liền mọc từ đỉnh đầu ----
// Vẽ 2 lớp cùng một đường viền: lớp sau (sau thân, cả lọn tóc) và lớp trước (sau phần mái, cắt ngang gáy)
// để tóc dài nối liền với mái, không lộ đường viền tóc ngắn đè lên.
const fhStyle=k=>['knight','archer','rogue'].includes(k)?'tail':k==='barb'?'braid':'long';
const fhLong=k=>fhStyle(k)==='long';
function fhShape(c,st,t,hx,hy,outer){const sw=Math.sin(t*3.2)*3;c.beginPath();
 if(st==='tail'){c.moveTo(hx-3,hy-21);c.quadraticCurveTo(hx-18,hy-25,hx-26,hy-12);c.quadraticCurveTo(hx-36+sw,hy+2,hx-35+sw*1.3,hy+20);c.quadraticCurveTo(hx-33+sw*1.5,hy+32,hx-26+sw*1.6,hy+40);
  c.quadraticCurveTo(hx-25+sw,hy+24,hx-22,hy+13);if(outer)return;c.quadraticCurveTo(hx-16,hy+2,hx-10,hy-8);c.closePath()}
 else if(st==='long'){c.moveTo(hx-1,hy-21);c.quadraticCurveTo(hx-22,hy-23,hx-27,hy-5);c.quadraticCurveTo(hx-32+sw*.6,hy+12,hx-29+sw,hy+30);
  c.lineTo(hx-31+sw*1.2,hy+39);c.quadraticCurveTo(hx-26+sw,hy+33,hx-23+sw,hy+35);c.lineTo(hx-21+sw*1.1,hy+42);c.quadraticCurveTo(hx-18+sw,hy+33,hx-15+sw,hy+35);c.lineTo(hx-11+sw,hy+37);
  c.quadraticCurveTo(hx-13+sw*.5,hy+25,hx-12,hy+12);if(outer)return;c.quadraticCurveTo(hx-11,hy+2,hx-5,hy-8);c.closePath()}
 else{c.moveTo(hx-3,hy-21);c.quadraticCurveTo(hx-20,hy-21,hx-24,hy-6);c.quadraticCurveTo(hx-26,hy+6,hx-20,hy+13);if(outer)return;c.quadraticCurveTo(hx-12,hy+4,hx-7,hy-8);c.closePath()}}
function fhLine(c,F,st,hc,t,hx,hy){const sw=Math.sin(t*3.2)*3;c.strokeStyle=F(shade(hc,.35));c.lineWidth=1.5;c.beginPath();
 if(st==='tail'){c.moveTo(hx-14,hy-20);c.quadraticCurveTo(hx-28,hy-10,hx-30+sw,hy+6);c.quadraticCurveTo(hx-30+sw*1.3,hy+20,hx-28+sw*1.5,hy+30)}
 else if(st==='long'){c.moveTo(hx-10,hy-19);c.quadraticCurveTo(hx-20,hy-15,hx-23,hy-4);c.stroke();c.strokeStyle=F(shade(hc,-.28));c.lineWidth=1.1;c.beginPath();
  c.moveTo(hx-19,hy-8);c.quadraticCurveTo(hx-25,hy+12,hx-23+sw,hy+33);c.moveTo(hx-13,hy-2);c.quadraticCurveTo(hx-18,hy+16,hx-17+sw,hy+33)}
 else{c.moveTo(hx-12,hy-19);c.quadraticCurveTo(hx-20,hy-10,hx-20,hy+4)}
 c.stroke();c.strokeStyle=OL;c.lineWidth=1.5}
function fhTie(c,F,st,k,hx,hy){if(st==='tail'){c.fillStyle=F(k==='knight'?'#d64040':k==='archer'?'#ffd166':'#d23c3c');c.save();c.translate(hx-23,hy-13);c.rotate(.5);rr(c,-3.5,-3,7,6,2);c.fill();c.stroke();c.restore()}}
function hairBackN(c,k,L,F,t,hx,hy,fem){if(!fem)return;const hc=FEMHAIR[k]||L.hair,st=fhStyle(k);
 c.fillStyle=F(hc);fhShape(c,st,t,hx,hy);c.fill();c.stroke();fhLine(c,F,st,hc,t,hx,hy);
 if(st==='braid'){const sw=Math.sin(t*3)*2;c.fillStyle=F(hc);for(let i=0;i<5;i++){const y=hy+12+i*7,x=hx-19-i*1.5+sw*i/4;c.beginPath();c.ellipse(x,y,5.4-i*.4,4.6,.3,0,7);c.fill();c.stroke()}
  c.fillStyle=F('#e9e2d0');rr(c,hx-29+sw,hy+44,7,4,2);c.fill();c.stroke()}
 fhTie(c,F,st,k,hx,hy)}
// lớp trước: phủ phần sau đầu, nối mái với tóc dài; cắt ngang ở gáy
function hairFrontN(c,k,L,F,t,hx,hy){const hc=FEMHAIR[k]||L.hair,st=fhStyle(k);c.save();c.beginPath();c.rect(hx-80,hy-60,140,77);c.clip();
 c.fillStyle=F(hc);fhShape(c,st,t,hx,hy);c.fill();fhShape(c,st,t,hx,hy,1);c.stroke();fhLine(c,F,st,hc,t,hx,hy);fhTie(c,F,st,k,hx,hy);c.restore()}
let PSK=null;
function head(c,k,L,F,o,t,mv,fem,k0=k){const hx=2,hy=-51,R=17;const ec=EYEC[k0]||'#3a2a22';PSK=F(L.skin);
 if(fem&&!fhLong(k0))hairOrigN(c,k0,L,F,t,hx,hy,fem);
 if(k0==='barb'&&!fem){c.fillStyle=F(L.hair);c.beginPath();for(let i=0;i<=12;i++){const a=Math.PI*.55+i/12*Math.PI*1.25,r=i%2?R+3:R+10+Math.sin(t*3+i)*1;c.lineTo(hx-3+Math.cos(a)*r,hy+2+Math.sin(a)*r)}c.closePath();c.fill();c.stroke()}
 const skull=()=>cel(c,F,L.skin,()=>c.arc(hx,hy,R,0,7),2.6,-2,[hx+8,hy-6,4,2.6,-.4]);
 switch(k){
 case 'knight':{const hc=L.helm;
  cel(c,F,hc,()=>{c.moveTo(hx-R-1,hy+5);c.quadraticCurveTo(hx-R-2,hy-R-3,hx,hy-R-3);c.quadraticCurveTo(hx+R+2,hy-R-3,hx+R+1.5,hy+2);c.lineTo(hx+R,hy+14);c.quadraticCurveTo(hx,hy+19,hx-R+1,hy+14);c.closePath()},3.2,-2.8,[hx+8,hy-10,6,4,-.5]);
  c.strokeStyle=F(shade(hc,-.35));c.lineWidth=1.6;c.beginPath();c.moveTo(hx+3,hy-R-2);c.quadraticCurveTo(hx+12,hy-6,hx+13,hy+16);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;
  c.fillStyle='#120a14';rr(c,hx+1,hy-1,R+1,5.5,2.5);c.fill();rr(c,hx+9.5,hy+2,4,10,1.5);c.fill();
  c.save();c.globalCompositeOperation='lighter';glow(c,hx+10,hy+1.5,9,'rgba(150,210,255,.9)',.7);c.restore();c.fillStyle='#d8f0ff';c.fillRect(hx+11.5,hy+.6,3.4,2.4);
  c.fillStyle=F(shade(hc,.35));for(const [x,y] of [[hx-11,hy+8],[hx-5,hy+12],[hx+1,hy+14]]){c.beginPath();c.arc(x,y,1.4,0,7);c.fill()}
  c.fillStyle=F('#d64040');cel(c,F,'#d64040',()=>{c.moveTo(hx-1,hy-R-2);c.bezierCurveTo(hx-8,hy-R-20,hx-24,hy-R-16,hx-32-(mv?7:0),hy-R+2+Math.sin(t*6)*3);c.bezierCurveTo(hx-20,hy-R-6,hx-11,hy-R-4,hx+4,hy-R-1);c.closePath()},1.5,-2);break}
 case 'barb':{skull();
  c.fillStyle='rgba(30,10,10,.35)';c.save();c.beginPath();c.arc(hx,hy,R,0,7);c.clip();c.fillRect(hx-R,hy-6,R*2,7);c.restore();
  eyes(c,o,t,hx,hy,ec,'a',fem);
  if(!fem&&L.beard){cel(c,F,L.beard,()=>{c.moveTo(hx-3,hy+4);c.quadraticCurveTo(hx+9,hy+7,hx+19,hy+2);c.quadraticCurveTo(hx+19,hy+16,hx+11,hy+23);c.lineTo(hx+8,hy+17);c.lineTo(hx+4,hy+23);c.quadraticCurveTo(hx-5,hy+15,hx-3,hy+4);c.closePath()},1.6,-1.6,[hx+13,hy+8,3,2]);
   if(o.atk||o.cast){c.fillStyle='#3a1010';c.beginPath();c.ellipse(hx+11,hy+10,3,2,0,0,7);c.fill()}}
  else{mouth(c,o,hx,hy,fem);blush(c,hx,hy);c.strokeStyle='#3a7bd5';c.lineWidth=1.8;c.beginPath();c.moveTo(hx+3,hy+6);c.lineTo(hx+8,hy+8);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5}
  // nhìn nghiêng sang phải: sừng gần mọc giữa mũ, sừng xa nằm sau, nhỏ và tối hơn
  const horn=(bx,by,sc,col)=>cel(c,F,col,()=>{c.moveTo(bx-5*sc,by+2);c.quadraticCurveTo(bx-14*sc,by-6*sc,bx-12*sc,by-24*sc);c.quadraticCurveTo(bx-3*sc,by-12*sc,bx+5*sc,by-1);c.closePath()},1.2,-1.2);
  horn(hx-11,hy-15,.8,shade(L.horn,-.25));
  cel(c,F,L.helm,()=>{c.moveTo(hx-R-1,hy-1);c.quadraticCurveTo(hx-R,hy-R-4,hx,hy-R-4);c.quadraticCurveTo(hx+R+1,hy-R-4,hx+R+2,hy-2);c.quadraticCurveTo(hx,hy-7,hx-R-1,hy-1);c.closePath()},2.4,-2.2,[hx+6,hy-13,6,3,-.3]);
  cel(c,F,'#7d8690',()=>{c.moveTo(hx-R-1,hy-1);c.quadraticCurveTo(hx,hy-7,hx+R+2,hy-2);c.lineTo(hx+R+1,hy-6);c.quadraticCurveTo(hx,hy-11,hx-R,hy-5);c.closePath()},.8,-.8);
  cel(c,F,L.helm,()=>rr(c,hx+12,hy-6,4.5,13,2),1,-1);
  horn(hx+4,hy-13,.88,L.horn);break}
 case 'rogue':{
  cel(c,F,L.hood,()=>{c.moveTo(hx+R+2,hy+7);c.quadraticCurveTo(hx+R+4,hy-R-4,hx-2,hy-R-3);c.quadraticCurveTo(hx-R-6,hy-R+2,hx-R-13,hy-3+Math.sin(t*4)*2);c.quadraticCurveTo(hx-R-2,hy+2,hx-R+1,hy+14);c.quadraticCurveTo(hx,hy+20,hx+R+2,hy+7);c.closePath()},3,-2.6,[hx+6,hy-11,6,3.5,-.4]);
  c.fillStyle='#1a1228';c.beginPath();c.ellipse(hx+8.5,hy+3,10,9,0,0,7);c.fill();c.stroke();
  eyes(c,o,t,hx,hy+.5,'rgba(190,150,255,.95)','g',fem);
  cel(c,F,L.scarf,()=>{c.moveTo(hx-1,hy+5);c.quadraticCurveTo(hx+9,hy+8,hx+19,hy+4);c.lineTo(hx+17,hy+12);c.quadraticCurveTo(hx+8,hy+18,hx,hy+13);c.closePath()},1.6,-1.6,[hx+12,hy+7,3,1.5]);
  if(fem){c.fillStyle=F(FEMHAIR.rogue);c.beginPath();c.moveTo(hx+4,hy-7);c.quadraticCurveTo(hx+12,hy-10,hx+17,hy-2);c.quadraticCurveTo(hx+10,hy-5,hx+4,hy-3);c.closePath();c.fill();c.stroke()}break}
 case 'mage':{if(!fem){c.fillStyle=F(L.hair);c.beginPath();c.moveTo(hx-R+1,hy-4);c.quadraticCurveTo(hx-R-5,hy+10,hx-R+5,hy+16);c.lineTo(hx-6,hy+2);c.closePath();c.fill();c.stroke()}
  skull();faceShade(c,hx,hy,R,hy-1,.35);eyes(c,o,t,hx,hy,ec,'n',fem);mouth(c,o,hx,hy,fem);blush(c,hx,hy);
  if(fem){c.fillStyle=F(L.hair);c.beginPath();c.moveTo(hx-R,hy+2);c.quadraticCurveTo(hx-R+2,hy-12,hx+R-2,hy-8);c.quadraticCurveTo(hx+8,hy-5,hx+2,hy-4);c.quadraticCurveTo(hx-6,hy-2,hx-10,hy+8);c.closePath();c.fill();c.stroke()}
  const hc=L.hat;cel(c,F,hc,()=>{c.moveTo(hx-13,hy-9);c.quadraticCurveTo(hx-9,hy-36,hx-22,hy-48+Math.sin(t*3)*2);c.quadraticCurveTo(hx+3,hy-42,hx+14,hy-10);c.closePath()},2.8,-2.2,[hx+4,hy-26,3,7,.3]);
  cel(c,F,hc,()=>c.ellipse(hx+1,hy-8,R+12,6.5,-.06,0,7),1.6,-2.2,[hx+12,hy-11,8,2]);
  c.fillStyle=F(L.trim);c.beginPath();c.moveTo(hx-12,hy-13);c.quadraticCurveTo(hx,hy-16,hx+13,hy-13);c.lineTo(hx+13,hy-10);c.quadraticCurveTo(hx,hy-13,hx-12,hy-10);c.closePath();c.fill();c.stroke();
  c.fillStyle=F('#ffe48a');c.beginPath();for(let i=0;i<5;i++){const a=i*1.2566-Math.PI/2;c.lineTo(hx-1+Math.cos(a)*4.6,hy-27+Math.sin(a)*4.6);c.lineTo(hx-1+Math.cos(a+.628)*2,hy-27+Math.sin(a+.628)*2)}c.closePath();c.fill();c.lineWidth=1.3;c.stroke();c.lineWidth=1.5;break}
 case 'cleric':{
  cel(c,F,L.hood,()=>{c.moveTo(hx+R+1,hy+8);c.quadraticCurveTo(hx+R+4,hy-R-4,hx-1,hy-R-3);c.quadraticCurveTo(hx-R-5,hy-R,hx-R-4,hy+4);c.quadraticCurveTo(hx-R-2,hy+16,hx-R+4,hy+18);c.quadraticCurveTo(hx,hy+20,hx+R+1,hy+8);c.closePath()},3,-2.4,[hx+6,hy-11,6,3.5,-.4]);
  c.save();c.beginPath();c.ellipse(hx+7,hy+3,11,10,0,0,7);c.clip();skull();c.restore();c.beginPath();c.ellipse(hx+7,hy+3,11,10,0,0,7);c.strokeStyle=F(L.trim);c.lineWidth=2.6;c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;
  if(fem){c.fillStyle=F(L.hair);c.beginPath();c.moveTo(hx-3,hy-6);c.quadraticCurveTo(hx+8,hy-10,hx+17,hy-3);c.quadraticCurveTo(hx+8,hy-4,hx-1,hy+2);c.closePath();c.fill();c.lineWidth=1.6;c.stroke();c.lineWidth=1.5}
  else{c.fillStyle=F(L.hair);c.beginPath();c.moveTo(hx-3,hy-5);c.quadraticCurveTo(hx+8,hy-9,hx+17,hy-4);c.lineTo(hx+16,hy-2);c.quadraticCurveTo(hx+6,hy-5,hx-2,hy-1);c.closePath();c.fill();c.lineWidth=1.6;c.stroke();c.lineWidth=1.5}
  eyes(c,o,t,hx+.5,hy+1.5,ec,'h',fem);mouth(c,o,hx,hy+1,fem);blush(c,hx,hy+1);
  c.fillStyle=F(L.trim);c.fillRect(hx+1,hy-R+2,3,8);c.fillRect(hx-1.5,hy-R+4.5,8,3);
  c.save();c.strokeStyle=F('#ffe48a');c.lineWidth=2.8;c.shadowColor='#ffd34d';c.shadowBlur=8;c.beginPath();c.ellipse(hx,hy-R-9+Math.sin(t*2)*1.5,13,3.8,0,0,7);c.stroke();c.restore();break}
 case 'archer':{skull();faceShade(c,hx,hy,R,hy-2,.45);eyes(c,o,t,hx,hy,ec,'n',fem);mouth(c,o,hx,hy,fem);blush(c,hx,hy);
  c.fillStyle=F(fem?FEMHAIR.archer:L.hair);c.beginPath();c.moveTo(hx-2,hy-7);c.quadraticCurveTo(hx+10,hy-11,hx+16,hy-3);c.quadraticCurveTo(hx+8,hy-6,hx-2,hy-3);c.closePath();c.fill();c.lineWidth=1.6;c.stroke();c.lineWidth=1.5;
  cel(c,F,L.hood,()=>{c.moveTo(hx+R+2,hy-3);c.quadraticCurveTo(hx+R+4,hy-R-5,hx-1,hy-R-4);c.quadraticCurveTo(hx-R-6,hy-R,hx-R-12,hy+8+Math.sin(t*4)*2);c.lineTo(hx-R-1,hy+14);c.quadraticCurveTo(hx-R+2,hy+2,hx-8,hy-5);c.quadraticCurveTo(hx+6,hy-9,hx+R+2,hy-3);c.closePath()},3,-2.6,[hx+6,hy-12,6,3.4,-.4]);
  cel(c,F,'#ffd166',()=>c.ellipse(hx-9,hy-19,3.2,10,-.7,0,7),1,-1);break}
 case 'elder':{skull();eyes(c,o,t,hx,hy,'#3a2a22','h',0);
  cel(c,F,'#f4f4f4',()=>{c.moveTo(hx-2,hy+4);c.quadraticCurveTo(hx+12,hy+5,hx+19,hy+2);c.quadraticCurveTo(hx+20,hy+22,hx+8,hy+30);c.quadraticCurveTo(hx+5,hy+20,hx-1,hy+24);c.quadraticCurveTo(hx-6,hy+12,hx-2,hy+4);c.closePath()},1.6,-1.6);
  c.fillStyle=F('#f4f4f4');c.beginPath();c.ellipse(hx+9,hy-3,6,2.6,-.2,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(hx-R+1,hy-2);c.quadraticCurveTo(hx-R-5,hy+8,hx-R+4,hy+12);c.lineTo(hx-8,hy+2);c.closePath();c.fill();c.stroke();break}
 case 'merchant':{skull();eyes(c,o,t,hx,hy,'#6b3a2a','h',1);mouth(c,o,hx,hy,1);blush(c,hx,hy);
  cel(c,F,'#e8a23a',()=>{c.moveTo(hx+R+1,hy-1);c.quadraticCurveTo(hx+R+3,hy-R-4,hx,hy-R-4);c.quadraticCurveTo(hx-R-4,hy-R-2,hx-R-2,hy+6);c.quadraticCurveTo(hx-R-10,hy+12,hx-R-6,hy+18);c.quadraticCurveTo(hx-12,hy+6,hx-8,hy-6);c.quadraticCurveTo(hx+6,hy-9,hx+R+1,hy-1);c.closePath()},2.6,-2.2,[hx+6,hy-12,5,3]);
  c.fillStyle=F('#c2412d');for(let i=0;i<3;i++){c.beginPath();c.arc(hx-8+i*8,hy-12+Math.abs(i-1)*2,2,0,7);c.fill()}c.fillStyle=F('#ffd166');c.beginPath();c.arc(hx-8,hy+8,2,0,7);c.fill();c.stroke();break}
 case 'smith':{skull();eyes(c,o,t,hx,hy,'#4a3a2e','n',0);
  cel(c,F,L.hair,()=>{c.moveTo(hx-2,hy+4);c.quadraticCurveTo(hx+10,hy+7,hx+19,hy+2);c.quadraticCurveTo(hx+18,hy+16,hx+9,hy+21);c.quadraticCurveTo(hx-4,hy+15,hx-2,hy+4);c.closePath()},1.4,-1.4);
  cel(c,F,'#c0392b',()=>{c.moveTo(hx-R-1,hy);c.quadraticCurveTo(hx-R,hy-R-3,hx,hy-R-3);c.quadraticCurveTo(hx+R+1,hy-R-3,hx+R+1,hy-3);c.quadraticCurveTo(hx,hy-7,hx-R-1,hy);c.closePath()},2.4,-2,[hx+6,hy-12,5,2.6]);
  c.fillStyle=F('#c0392b');c.beginPath();c.moveTo(hx-R,hy-4);c.lineTo(hx-R-9,hy-8+Math.sin(t*5)*2);c.lineTo(hx-R-7,hy);c.closePath();c.fill();c.stroke();break}
 case 'kid':{skull();eyes(c,o,t,hx,hy,'#7a4a22','n',0);mouth(c,o,hx,hy,0);blush(c,hx,hy);c.fillStyle='#b5713a';for(const [x,y] of [[hx+3,hy+5],[hx+5,hy+6],[hx+14,hy+5]])c.fillRect(x,y,1.2,1.2);
  cel(c,F,L.hair,()=>{c.moveTo(hx-R-1,hy+4);c.quadraticCurveTo(hx-R-2,hy-R-3,hx,hy-R-3);c.quadraticCurveTo(hx+R+2,hy-R-3,hx+R+1,hy-2);c.lineTo(hx+12,hy-6);c.lineTo(hx+8,hy-2);c.lineTo(hx+3,hy-7);c.lineTo(hx-3,hy-3);c.quadraticCurveTo(hx-10,hy-4,hx-R-1,hy+4);c.closePath()},2.4,-2,[hx+5,hy-12,5,2.6]);
  c.beginPath();c.moveTo(hx-1,hy-R-2);c.quadraticCurveTo(hx+5,hy-R-14,hx+10,hy-R-6);c.stroke();break}
 case 'goblin':case 'spear':{const ear=(s)=>cel(c,F,L.skin,()=>{c.moveTo(hx-4+(s>0?10:-6),hy-2);c.lineTo(hx+(s>0?26:-26),hy-12);c.lineTo(hx+(s>0?10:-8),hy+5);c.closePath()},1.2,-1.2);ear(-1);
  skull();eyes(c,o,t,hx,hy,L.eye,'a',0);c.fillStyle='#fff';c.beginPath();c.moveTo(hx+8,hy+9);c.lineTo(hx+10,hy+5.5);c.lineTo(hx+12,hy+9);c.closePath();c.fill();c.lineWidth=1.2;c.stroke();c.lineWidth=1.5;
  cel(c,F,L.skin,()=>c.ellipse(hx+17,hy+4,3.6,3,0,0,7),1,-1);
  if(k==='goblin'){cel(c,F,'#d23c3c',()=>{c.moveTo(hx-R-3,hy-1);for(let i=0;i<=8;i++){const a=Math.PI+i*Math.PI/8;c.lineTo(hx+Math.cos(a)*(R+5),hy-4+Math.sin(a)*(R+3)+(i%2?3:0))}c.quadraticCurveTo(hx,hy-8,hx-R-3,hy-1);c.closePath()},2,-2,[hx+6,hy-15,5,2.6])}
  else{cel(c,F,'#5a7bb0',()=>{c.moveTo(hx-R-1,hy-1);c.quadraticCurveTo(hx-R,hy-R-4,hx,hy-R-4);c.quadraticCurveTo(hx+R+1,hy-R-4,hx+R+2,hy-2);c.quadraticCurveTo(hx,hy-6,hx-R-1,hy-1);c.closePath()},2.4,-2.2,[hx+6,hy-13,6,3,-.3]);cel(c,F,'#5a7bb0',()=>c.ellipse(hx+1,hy-3,R+6,3.4,0,0,7),1,-1);cel(c,F,'#d4a72c',()=>rr(c,hx-2,hy-R-6,4,6,1.5),1,-1)}
  break}
 case 'saint':{const hc=fem?(FEMHAIR.saint||L.hair):L.hair,bc=L.trim||'#d8203e',sw=Math.sin(t*3.5)*3;
  cel(c,F,hc,()=>{c.moveTo(hx-6,hy-R+1);c.quadraticCurveTo(hx-16,hy-R-12,hx-26-sw,hy-R-3);c.quadraticCurveTo(hx-36-sw,hy-R+10,hx-33-sw*1.3,hy+8);c.quadraticCurveTo(hx-25-sw,hy-5,hx-13,hy-R+6);c.closePath()},1.6,-1.6);
  skull();faceShade(c,hx,hy,R,hy-3,.28);eyes(c,o,t,hx,hy,ec,'a',fem);mouth(c,o,hx,hy,fem);if(fem)blush(c,hx,hy);
  cel(c,F,hc,()=>{c.moveTo(hx-R-1,hy+7);c.quadraticCurveTo(hx-R-3,hy-R-2,hx-2,hy-R-3);c.quadraticCurveTo(hx+R+3,hy-R-2,hx+R+1,hy-3);c.lineTo(hx+16,hy-4);c.lineTo(hx+11,hy-2);c.lineTo(hx+8,hy-8);c.lineTo(hx+3,hy-3);c.lineTo(hx-1,hy-9);c.quadraticCurveTo(hx-9,hy-4,hx-R-1,hy+7);c.closePath()},2.4,-2,[hx+5,hy-12,5,2.6]);
  cel(c,F,hc,()=>c.ellipse(hx-7,hy-R-3,5.5,4.5,-.3,0,7),1,-1);
  const fl=(mv?10:4)+Math.sin(t*7)*3;for(const d of [0,5])cel(c,F,bc,()=>{c.moveTo(hx-R+1,hy-6+d*.4);c.quadraticCurveTo(hx-R-8,hy-6+d+Math.sin(t*8+d)*2,hx-R-14-fl+d,hy-1+d+Math.sin(t*6+d)*3);c.lineTo(hx-R-12-fl+d,hy+3+d+Math.sin(t*6+d)*3);c.quadraticCurveTo(hx-R-5,hy-1+d,hx-R+1,hy-2+d*.4);c.closePath()},1,-1);
  c.fillStyle=F(bc);c.beginPath();c.moveTo(hx-R,hy-7);c.quadraticCurveTo(hx,hy-12,hx+R,hy-8);c.lineTo(hx+R+.5,hy-4.5);c.quadraticCurveTo(hx,hy-8.5,hx-R,hy-3.5);c.closePath();c.fill();c.stroke();
  c.fillStyle=F('#fff3b0');c.beginPath();c.arc(hx+8,hy-8.6,1.4,0,7);c.fill();break}
 case 'necro':{const hc=L.hood||'#231c30',tc=L.trim||'#8dff6a';
  cel(c,F,hc,()=>{c.moveTo(hx-2,hy-R-5);c.quadraticCurveTo(hx-12,hy-R-17,hx-24,hy-R-10+Math.sin(t*3)*1.5);c.quadraticCurveTo(hx-15,hy-R-5,hx-13,hy-R+3);c.closePath()},1.4,-1.4);
  cel(c,F,hc,()=>{c.moveTo(hx+R+3,hy+9);c.quadraticCurveTo(hx+R+6,hy-R-6,hx-1,hy-R-6);c.quadraticCurveTo(hx-R-8,hy-R+1,hx-R-6,hy+6);c.quadraticCurveTo(hx-R-3,hy+19,hx-R+4,hy+21);c.quadraticCurveTo(hx+2,hy+23,hx+R+3,hy+9);c.closePath()},3,-2.6,[hx+6,hy-12,6,3.4,-.4]);
  c.save();c.beginPath();c.ellipse(hx+8,hy+4,10.5,10.5,0,0,7);c.clip();skull();c.fillStyle='rgba(20,10,30,.5)';c.fillRect(hx-4,hy-8,26,9);c.restore();
  c.beginPath();c.ellipse(hx+8,hy+4,10.5,10.5,0,0,7);c.stroke();
  c.strokeStyle=F(tc);c.lineWidth=1.8;c.beginPath();c.ellipse(hx+8,hy+4,12.5,12.5,0,-1.9,1.9);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;
  eyes(c,o,t,hx,hy+1.5,'rgba(150,255,120,.95)','g',fem);mouth(c,o,hx,hy+.5,fem);
  cel(c,F,'#efe8d6',()=>c.arc(hx+3,hy-R-2,4,0,7),.8,-.8);c.fillStyle='#1a1414';c.fillRect(hx+1.2,hy-R-3,1.4,1.6);c.fillRect(hx+3.8,hy-R-3,1.4,1.6);
  c.save();c.globalCompositeOperation='lighter';glow(c,hx+3,hy-R-2,7,tc,.35+Math.sin(t*4)*.1);c.restore();break}
 case 'dragoon':{const hc=L.helm||'#7a1f24',hn=L.horn||'#e0a030';
  const horn=(bx,by,s)=>cel(c,F,hn,()=>{c.moveTo(bx,by);c.quadraticCurveTo(bx-14*s,by-5*s,bx-27*s,by-17*s);c.quadraticCurveTo(bx-15*s,by-3,bx-2,by+5);c.closePath()},1.2,-1.2);
  horn(hx-6,hy-12,.9);skull();faceShade(c,hx,hy,R,hy-2,.4);
  cel(c,F,hc,()=>{c.moveTo(hx-R-2,hy+9);c.quadraticCurveTo(hx-R-3,hy-R-4,hx,hy-R-4);c.quadraticCurveTo(hx+R+3,hy-R-4,hx+R+3,hy-4);c.lineTo(hx+R+7,hy-1);c.lineTo(hx+11,hy-1.5);c.quadraticCurveTo(hx+3,hy-3,hx-2,hy+2);c.lineTo(hx-4,hy+14);c.quadraticCurveTo(hx-R+1,hy+15,hx-R-2,hy+9);c.closePath()},3,-2.6,[hx+6,hy-12,6,3,-.4]);
  c.fillStyle=F('#3a3a44');c.beginPath();c.moveTo(hx-2,hy-3);c.quadraticCurveTo(hx+8,hy-6,hx+R+7,hy-1);c.lineTo(hx+R+4,hy+1);c.quadraticCurveTo(hx+8,hy-3,hx-1,hy);c.closePath();c.fill();c.stroke();
  c.fillStyle=F(hn);for(let i=0;i<4;i++){const a=-2.5+i*.42,x=hx+Math.cos(a)*(R+3),y=hy+Math.sin(a)*(R+3);c.save();c.translate(x,y);c.rotate(a+Math.PI/2);c.beginPath();c.moveTo(-2.6,1);c.lineTo(0,-6+i*.6);c.lineTo(2.6,1);c.closePath();c.fill();c.stroke();c.restore()}
  c.strokeStyle=F(shade(hc,-.35));c.lineWidth=1.2;for(let i=0;i<3;i++){c.beginPath();c.arc(hx-8+i*6,hy-6,3,0,Math.PI);c.stroke()}c.strokeStyle=OL;c.lineWidth=1.5;
  eyes(c,o,t,hx,hy+1,ec,'a',fem);mouth(c,o,hx,hy,fem);horn(hx+1,hy-14,1);break}
 case 'skel':{cel(c,F,L.skin,()=>{c.arc(hx,hy-2,R,0,7)},2.6,-2,[hx+8,hy-8,4,2.6,-.4]);cel(c,F,L.skin,()=>rr(c,hx+1,hy+6,R-1,11,4),1,-1);
  c.fillStyle='#1a0e0a';c.beginPath();c.ellipse(hx+6,hy-1,3.6,4.2,0,0,7);c.fill();c.beginPath();c.ellipse(hx+14,hy-1,3.2,4,0,0,7);c.fill();c.beginPath();c.moveTo(hx+10,hy+3);c.lineTo(hx+8,hy+7);c.lineTo(hx+12,hy+7);c.closePath();c.fill();
  c.strokeStyle='#3a2a20';c.lineWidth=1;for(let i=0;i<4;i++){c.beginPath();c.moveTo(hx+4+i*3.6,hy+9);c.lineTo(hx+4+i*3.6,hy+15);c.stroke()}c.strokeStyle=OL;c.lineWidth=1.5;
  c.save();c.globalCompositeOperation='lighter';glow(c,hx+6,hy-1,7,'rgba(255,120,40,1)',.7+Math.sin(t*5)*.2);glow(c,hx+14,hy-1,6,'rgba(255,120,40,1)',.7+Math.sin(t*5+1)*.2);c.restore();
  cel(c,F,'#6a5444',()=>{c.moveTo(hx-R-1,hy-3);c.quadraticCurveTo(hx-R,hy-R-6,hx,hy-R-6);c.quadraticCurveTo(hx+R+1,hy-R-6,hx+R+2,hy-5);c.lineTo(hx+6,hy-9);c.lineTo(hx+2,hy-5);c.quadraticCurveTo(hx-8,hy-8,hx-R-1,hy-3);c.closePath()},2,-2,[hx+4,hy-16,5,2.4]);break}
 case 'cult':case 'frostm':case 'seer':case 'hexer':case 'nameless':{const hc=L.hood,IC=k==='frostm',SR=k==='seer'||k==='hexer';cel(c,F,hc,()=>{c.moveTo(hx+R+3,hy+9);c.quadraticCurveTo(hx+R+6,hy-R-6,hx-1,hy-R-9);c.quadraticCurveTo(hx-R-8,hy-R+1,hx-R-6,hy+6);c.quadraticCurveTo(hx-R-3,hy+19,hx-R+4,hy+21);c.quadraticCurveTo(hx+2,hy+23,hx+R+3,hy+9);c.closePath()},3,-2.6,[hx+6,hy-12,6,3.4]);
  c.fillStyle='#120604';c.beginPath();c.ellipse(hx+8,hy+4,10,10,0,0,7);c.fill();c.stroke();
  c.save();c.globalCompositeOperation='lighter';glow(c,hx+8,hy+2,14,k==='nameless'?'rgba(255,214,140,1)':SR?'rgba(200,150,255,1)':IC?'rgba(110,210,255,1)':'rgba(255,140,40,1)',.45);c.restore();if(k==='seer'){c.fillStyle='#fff0a0';c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?2.6:6;c.lineTo(hx+2+Math.cos(a)*r,hy-R-6+Math.sin(a)*r)}c.closePath();c.fill();c.stroke()}if(IC){c.fillStyle=F('#dff6ff');for(const s of [-1,1]){c.beginPath();c.moveTo(hx+2+s*7,hy-R-4);c.lineTo(hx+2+s*14,hy-R-20);c.lineTo(hx+2+s*3,hy-R-6);c.closePath();c.fill();c.stroke()}}c.fillStyle=L.eye;c.fillRect(hx+4,hy+1,3,2);c.fillRect(hx+11,hy+1,3,2);
  c.strokeStyle=F(L.trim);c.lineWidth=1.8;c.beginPath();c.ellipse(hx+8,hy+4,12,12,0,-1.9,1.9);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;break}
 case 'raider':{skull();faceShade(c,hx,hy,R,hy-2,.35);eyes(c,o,t,hx,hy,ec,'a',0);
  cel(c,F,L.beard,()=>{c.moveTo(hx+2,hy+6);c.quadraticCurveTo(hx+12,hy+4,hx+R+2,hy+6);c.quadraticCurveTo(hx+16,hy+22,hx+8,hy+24);c.quadraticCurveTo(hx+2,hy+18,hx+2,hy+6);c.closePath()},1.2,-1.2);
  cel(c,F,L.hood,()=>{c.moveTo(hx-R-3,hy+8);c.quadraticCurveTo(hx-R-5,hy-R-6,hx+1,hy-R-6);c.quadraticCurveTo(hx+R+4,hy-R-5,hx+R+3,hy-5);c.lineTo(hx+4,hy-8);c.quadraticCurveTo(hx-6,hy-4,hx-8,hy+10);c.closePath()},2.4,-2,[hx-2,hy-R,5,3]);
  c.fillStyle=F('#f4f8fb');c.beginPath();c.ellipse(hx-2,hy-R-3,R+2,4,0,0,7);c.fill();c.stroke();break}
 case 'merman':{skull();faceShade(c,hx,hy,R,hy-2,.35);eyes(c,o,t,hx,hy,ec,'a',0);
  c.fillStyle=F('#1a6a6a');for(let i=0;i<3;i++){c.beginPath();c.arc(hx-6+i*5,hy+6,1.4,0,7);c.fill()}
  cel(c,F,L.fin,()=>{c.moveTo(hx-R+2,hy-R+4);c.quadraticCurveTo(hx-6,hy-R-22,hx+10,hy-R-14);c.quadraticCurveTo(hx-2,hy-R-10,hx+6,hy-R+2);c.closePath()},1.4,-1.4);
  for(const s2 of [-1,1])cel(c,F,L.fin,()=>{const ex=s2>0?hx+R:hx-R;c.moveTo(ex,hy-6);c.lineTo(ex+s2*12,hy-12);c.lineTo(ex+s2*8,hy+2);c.lineTo(ex+s2*12,hy+8);c.lineTo(ex,hy+6);c.closePath()},1,-1);break}
 case 'siren':case 'pearl':case 'druid':case 'dawn':{skull();faceShade(c,hx,hy,R,hy-2,.2);eyes(c,o,t,hx,hy,ec,'h',1);mouth(c,o,hx,hy,1);blush(c,hx,hy);
  cel(c,F,L.hair,()=>{c.moveTo(hx+R+1,hy-1);c.quadraticCurveTo(hx+R+3,hy-R-4,hx,hy-R-4);c.quadraticCurveTo(hx-R-6,hy-R-2,hx-R-6,hy+16);c.quadraticCurveTo(hx-R-10,hy+34+Math.sin(t*3)*3,hx-R+2,hy+40);c.quadraticCurveTo(hx-12,hy+20,hx-6,hy+2);c.quadraticCurveTo(hx+4,hy-10,hx+R+1,hy-1);c.closePath()},1.6,-1.6);
  if(k!=='druid'&&k!=='dawn'){c.fillStyle=F(k==='pearl'?'#fff6f0':'#ff9aa8');for(let i=0;i<3;i++){c.beginPath();c.moveTo(hx-8+i*7,hy-R-1);c.lineTo(hx-5+i*7,hy-R-10-(i===1?5:0));c.lineTo(hx-2+i*7,hy-R-1);c.closePath();c.fill();c.stroke()}}
  if(k==='dawn'){c.save();c.globalCompositeOperation='lighter';glow(c,hx,hy-R-10,22,'rgba(255,220,120,1)',.7);c.restore();c.strokeStyle='#ffd27a';c.lineWidth=3;c.beginPath();c.ellipse(hx-1,hy-R-10,13,4,0,0,7);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5}
  if(k==='druid'){c.fillStyle=F('#5ab04a');for(let i=0;i<5;i++){c.beginPath();c.ellipse(hx-12+i*6,hy-R-3,3,6,(i-2)*.4,0,7);c.fill();c.stroke()}c.fillStyle='#ffd27a';c.beginPath();c.arc(hx,hy-R-6,2.6,0,7);c.fill()}
  if(k==='pearl'){c.fillStyle='#fff';c.beginPath();c.arc(hx-2,hy-R-14,3.4,0,7);c.fill();c.stroke()}break}
 case 'valkyr':{cel(c,F,L.helm,()=>{c.moveTo(hx-R-2,hy+12);c.quadraticCurveTo(hx-R-4,hy-R-5,hx,hy-R-5);c.quadraticCurveTo(hx+R+4,hy-R-5,hx+R+4,hy+2);c.lineTo(hx+R+2,hy+14);c.quadraticCurveTo(hx,hy+18,hx-R-2,hy+12);c.closePath()},3,-2.6,[hx+6,hy-10,6,3.4]);
  c.fillStyle='#0a0a1a';rr(c,hx+2,hy-4,R,8,3);c.fill();c.stroke();c.save();c.globalCompositeOperation='lighter';glow(c,hx+11,hy,12,'rgba(255,220,120,1)',.8);c.restore();c.fillStyle='#ffe08a';c.fillRect(hx+6,hy-1,3,3);c.fillRect(hx+13,hy-1,3,3);
  for(const s of [-1,1])cel(c,F,'#f4f8ff',()=>{const ex=hx+s*(R-2);c.moveTo(ex,hy-6);c.quadraticCurveTo(ex+s*18,hy-R-6,ex+s*14,hy-R-22);c.quadraticCurveTo(ex+s*10,hy-R-6,ex+s*2,hy-R+2);c.closePath()},1,-1);
  c.fillStyle=F('#ffd27a');c.beginPath();c.moveTo(hx-2,hy-R-5);c.lineTo(hx+2,hy-R-14);c.lineTo(hx+6,hy-R-5);c.closePath();c.fill();c.stroke();break}
 case 'sage':{skull();faceShade(c,hx,hy,R,hy-2,.3);eyes(c,o,t,hx,hy,ec,'a',0);
  cel(c,F,'#f4f0e8',()=>{c.moveTo(hx+1,hy+5);c.quadraticCurveTo(hx+12,hy+3,hx+R+2,hy+5);c.quadraticCurveTo(hx+18,hy+28,hx+6,hy+30);c.quadraticCurveTo(hx-2,hy+20,hx+1,hy+5);c.closePath()},1.2,-1.2);
  c.fillStyle=F('#c89a3a');c.strokeStyle=OL;c.lineWidth=1.5;for(const gx of [hx+6,hx+15]){c.beginPath();c.arc(gx,hy-R+4,4.6,0,7);c.fill();c.stroke();c.fillStyle='#bfeaff';c.beginPath();c.arc(gx,hy-R+4,2.6,0,7);c.fill();c.fillStyle=F('#c89a3a')}
  cel(c,F,'#e8e4dc',()=>{c.moveTo(hx-R-2,hy+4);c.quadraticCurveTo(hx-R-4,hy-R+2,hx-6,hy-R-2);c.lineTo(hx-2,hy-R+6);c.quadraticCurveTo(hx-10,hy-4,hx-R+2,hy+8);c.closePath()},1.2,-1.2);break}
 case 'echo':case 'dknight':{cel(c,F,L.helm,()=>{c.moveTo(hx-R-2,hy+12);c.quadraticCurveTo(hx-R-4,hy-R-5,hx,hy-R-5);c.quadraticCurveTo(hx+R+4,hy-R-5,hx+R+4,hy+2);c.lineTo(hx+R+2,hy+14);c.quadraticCurveTo(hx,hy+18,hx-R-2,hy+12);c.closePath()},3,-2.6,[hx+6,hy-10,6,3.4]);
  c.fillStyle='#0a0410';rr(c,hx+2,hy-3,R,6,2);c.fill();c.stroke();c.save();c.globalCompositeOperation='lighter';glow(c,hx+11,hy,12,'rgba(255,60,120,1)',.8);c.restore();c.fillStyle='#ff6a9a';c.fillRect(hx+5,hy-1,R-6,2);
  for(const s of [-1,1])cel(c,F,'#2a1a2e',()=>{c.moveTo(hx+s*6,hy-R-2);c.quadraticCurveTo(hx+s*20,hy-R-10,hx+s*18,hy-R-28);c.quadraticCurveTo(hx+s*12,hy-R-12,hx+s*1,hy-R+2);c.closePath()},1,-1);break}
 case 'oracle':{skull();faceShade(c,hx,hy,R,hy-2,.2);eyes(c,o,t,hx,hy,ec,'h',1);mouth(c,o,hx,hy,1);blush(c,hx,hy);
  cel(c,F,L.hair,()=>{c.moveTo(hx+R+1,hy-1);c.quadraticCurveTo(hx+R+3,hy-R-4,hx,hy-R-4);c.quadraticCurveTo(hx-R-4,hy-R-2,hx-R-3,hy+18);c.quadraticCurveTo(hx-12,hy+22,hx-6,hy+2);c.quadraticCurveTo(hx+4,hy-10,hx+R+1,hy-1);c.closePath()},1.6,-1.6);
  c.save();c.globalCompositeOperation='lighter';glow(c,hx-2,hy-R-8,22,'rgba(255,220,140,1)',.6);c.restore();c.strokeStyle=F('#ffd27a');c.lineWidth=3;c.beginPath();c.ellipse(hx-2,hy-R-8,16,5,0,0,7);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;
  c.fillStyle=F('#ffd27a');c.beginPath();c.moveTo(hx-6,hy-R+2);c.lineTo(hx+2,hy-R-6);c.lineTo(hx+10,hy-R+2);c.closePath();c.fill();c.stroke();break}
 case 'astral':{cel(c,F,L.helm,()=>{c.moveTo(hx-R-2,hy+10);c.quadraticCurveTo(hx-R-3,hy-R-5,hx,hy-R-5);c.quadraticCurveTo(hx+R+3,hy-R-5,hx+R+3,hy+2);c.lineTo(hx+R+2,hy+12);c.quadraticCurveTo(hx,hy+16,hx-R-2,hy+10);c.closePath()},3,-2.6,[hx+6,hy-10,6,3.4]);
  c.fillStyle='#120a2a';rr(c,hx+1,hy-4,R+1,7,3);c.fill();c.stroke();c.save();c.globalCompositeOperation='lighter';glow(c,hx+10,hy,14,'rgba(200,150,255,1)',.7+Math.sin(t*5)*.2);c.restore();c.fillStyle='#e8d8ff';c.fillRect(hx+4,hy-2,R-5,2.4);
  cel(c,F,'#fff0a0',()=>{c.moveTo(hx-6,hy-R-3);c.quadraticCurveTo(hx-22,hy-R-20,hx-30,hy-R-8);c.quadraticCurveTo(hx-18,hy-R-6,hx-4,hy-R+2);c.closePath()},1,-1);break}
 case 'astro':{skull();faceShade(c,hx,hy,R,hy-2,.25);eyes(c,o,t,hx,hy,ec,'n',0);mouth(c,o,hx,hy,0);
  cel(c,F,L.hair,()=>{c.moveTo(hx+4,hy+8);c.quadraticCurveTo(hx+14,hy+10,hx+R+1,hy+6);c.quadraticCurveTo(hx+14,hy+26,hx+6,hy+30);c.quadraticCurveTo(hx+2,hy+20,hx+4,hy+8);c.closePath()},1.2,-1.2);
  cel(c,F,L.hood,()=>{c.moveTo(hx-R-10,hy-R+4);c.quadraticCurveTo(hx,hy-R-2,hx+R+10,hy-R+4);c.quadraticCurveTo(hx,hy-R+10,hx-R-10,hy-R+4);c.closePath()},1.2,-1.2);
  cel(c,F,L.hood,()=>{c.moveTo(hx-R+2,hy-R+2);c.quadraticCurveTo(hx-6,hy-R-26,hx-18,hy-R-40);c.quadraticCurveTo(hx+8,hy-R-22,hx+R-2,hy-R+2);c.closePath()},2,-2);
  c.fillStyle='#fff0a0';for(const [a,b2] of [[-4,-R-14],[4,-R-4],[-10,-R-26]]){c.beginPath();c.arc(hx+a,hy+b2,1.8,0,7);c.fill()}break}
 case 'huntress':{skull();faceShade(c,hx,hy,R,hy-2,.25);eyes(c,o,t,hx,hy,ec,'h',1);mouth(c,o,hx,hy,1);blush(c,hx,hy);
  cel(c,F,L.hair,()=>{c.moveTo(hx+R+1,hy-1);c.quadraticCurveTo(hx+R+3,hy-R-4,hx,hy-R-4);c.quadraticCurveTo(hx-R-4,hy-R-2,hx-R-2,hy+8);c.quadraticCurveTo(hx-10,hy+2,hx-4,hy-6);c.quadraticCurveTo(hx+6,hy-12,hx+R+1,hy-1);c.closePath()},1.6,-1.6);
  cel(c,F,L.hair,()=>{c.moveTo(hx-R+2,hy-8);c.quadraticCurveTo(hx-R-18,hy-4+Math.sin(t*3)*2,hx-R-12,hy+22);c.quadraticCurveTo(hx-R-4,hy+6,hx-R+6,hy-2);c.closePath()},1.2,-1.2);
  c.fillStyle=F('#f2f4f8');rr(c,hx-R-2,hy-R+1,2*R+4,6,3);c.fill();c.stroke();break}
 case 'chief':{skull();faceShade(c,hx,hy,R,hy-2,.25);eyes(c,o,t,hx,hy,ec,'h',1);mouth(c,o,hx,hy,1);
  cel(c,F,L.hair,()=>{c.moveTo(hx+R+1,hy-2);c.quadraticCurveTo(hx+R+2,hy-R-4,hx,hy-R-4);c.quadraticCurveTo(hx-R-4,hy-R-2,hx-R-3,hy+10);c.quadraticCurveTo(hx-10,hy+16,hx-6,hy+2);c.quadraticCurveTo(hx+2,hy-10,hx+R+1,hy-2);c.closePath()},1.6,-1.6);
  cel(c,F,L.hood,()=>{c.moveTo(hx-R-4,hy-4);c.quadraticCurveTo(hx-2,hy-R-14,hx+R+4,hy-8);c.lineTo(hx+R+2,hy-R+2);c.quadraticCurveTo(hx,hy-R-8,hx-R-2,hy-R+4);c.closePath()},1.6,-1.6);c.fillStyle='#8ad8ff';c.beginPath();c.arc(hx+2,hy-R-6,3,0,7);c.fill();c.stroke();break}
 case 'captain':{skull();faceShade(c,hx,hy,R,hy-2,.3);eyes(c,o,t,hx,hy,ec,'a',0);
  c.fillStyle=F('#2a2a30');c.beginPath();c.moveTo(hx+6,hy+8);c.quadraticCurveTo(hx+12,hy+5,hx+19,hy+9);c.quadraticCurveTo(hx+12,hy+8,hx+6,hy+10);c.closePath();c.fill();
  cel(c,F,'#c9d3df',()=>{c.moveTo(hx-R-1,hy+4);c.quadraticCurveTo(hx-R-2,hy-R-3,hx,hy-R-3);c.quadraticCurveTo(hx+R+2,hy-R-3,hx+R+1,hy-4);c.lineTo(hx+8,hy-6);c.quadraticCurveTo(hx-6,hy-6,hx-8,hy+4);c.closePath()},2.6,-2.4,[hx+6,hy-12,6,3,-.3]);
  cel(c,F,'#a8222e',()=>{c.moveTo(hx-2,hy-R-2);c.bezierCurveTo(hx-6,hy-R-22,hx-22,hy-R-18,hx-30,hy-R+2+Math.sin(t*5)*2);c.bezierCurveTo(hx-18,hy-R-6,hx-10,hy-R-4,hx+3,hy-R-1);c.closePath()},1.5,-2);break}
 case 'alch':{skull();eyes(c,o,t,hx,hy,ec,'h',1);mouth(c,o,hx,hy,1);blush(c,hx,hy);
  cel(c,F,L.hair,()=>{c.moveTo(hx+R+1,hy-1);c.quadraticCurveTo(hx+R+3,hy-R-4,hx,hy-R-4);c.quadraticCurveTo(hx-R-4,hy-R-2,hx-R-2,hy+8);c.quadraticCurveTo(hx-12,hy+4,hx-8,hy-6);c.quadraticCurveTo(hx+6,hy-9,hx+R+1,hy-1);c.closePath()},2,-2);
  cel(c,F,L.hair,()=>c.arc(hx-10,hy-R-4,7,0,7),1.2,-1.2);c.fillStyle=F('#c9a040');rr(c,hx-2,hy-12,22,5,2);c.fill();c.stroke();
  c.fillStyle=F('#8ad8ff');for(const x of [hx+4,hx+13]){c.beginPath();c.arc(x,hy-9.5,3.4,0,7);c.fill();c.stroke()}break}
 case 'porter':{const hc=L.hood;cel(c,F,hc,()=>{c.moveTo(hx+R+1,hy+8);c.quadraticCurveTo(hx+R+4,hy-R-4,hx-1,hy-R-3);c.quadraticCurveTo(hx-R-5,hy-R,hx-R-4,hy+4);c.quadraticCurveTo(hx-R-2,hy+16,hx-R+4,hy+18);c.quadraticCurveTo(hx,hy+20,hx+R+1,hy+8);c.closePath()},3,-2.4,[hx+6,hy-11,6,3.5]);
  c.save();c.beginPath();c.ellipse(hx+7,hy+3,11,10,0,0,7);c.clip();skull();c.restore();c.beginPath();c.ellipse(hx+7,hy+3,11,10,0,0,7);c.stroke();eyes(c,o,t,hx+.5,hy+1.5,ec,'h',0);
  cel(c,F,L.hair,()=>{c.moveTo(hx+1,hy+9);c.quadraticCurveTo(hx+10,hy+11,hx+17,hy+8);c.quadraticCurveTo(hx+14,hy+24,hx+7,hy+28);c.quadraticCurveTo(hx+2,hy+20,hx+1,hy+9);c.closePath()},1.2,-1.2);
  c.fillStyle='#8ad8ff';for(let i=0;i<3;i++){c.beginPath();c.arc(hx-8+i*7,hy-R+2+Math.abs(i-1)*2,1.4,0,7);c.fill()}break}
 case 'novice':novHead(c,L,F,o,t,hx,hy,R,ec,fem,k0,skull);break;
 case 'bandana':case 'circlet':case 'feather':case 'crown':novHead(c,L,F,o,t,hx,hy,R,ec,fem,k0,skull,1);headAcc(c,F,k,L,t,hx,hy,R);break;
 default:{skull();eyes(c,o,t,hx,hy,ec,'n',fem);mouth(c,o,hx,hy,fem)}
 }
}
function dagger(c,F){if(KWS===1)return dagger2(c,F,1);if(KWS===2)return dagger2(c,F,2);const lw=c.lineWidth;cel(c,F,'#2a1d30',()=>rr(c,-2,-2,4,9,2),1,-1);c.strokeStyle=F('#8a5cff');c.lineWidth=.6;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-2,0+i*2.6);c.lineTo(2,1.2+i*2.6);c.stroke()}c.strokeStyle=OL;c.lineWidth=lw;
 cel(c,F,'#b9a3e3',()=>{c.moveTo(-7,-3.5);c.quadraticCurveTo(-4,-7,0,-5);c.quadraticCurveTo(4,-7,7,-3.5);c.quadraticCurveTo(3,-2.5,0,-2);c.quadraticCurveTo(-3,-2.5,-7,-3.5);c.closePath()},1,-1);
 cel(c,F,'#d23c3c',()=>c.arc(0,-4,1.5,0,7),.4,-.4,[.3,-4.5,.5,.4]);
 cel(c,F,'#e6e2ff',()=>{c.moveTo(-3,-5);c.quadraticCurveTo(-6,-17,2,-29);c.quadraticCurveTo(.5,-22,3.6,-18);c.lineTo(2,-16);c.quadraticCurveTo(2.4,-10,3.2,-5);c.closePath()},1.2,-1.2,[-1,-14,1,5]);
 c.strokeStyle=F('rgba(140,110,220,.75)');c.lineWidth=.6;for(let i=0;i<4;i++){c.beginPath();c.moveTo(-2.2+i*.4,-7-i*1.4);c.quadraticCurveTo(-3+i*.6,-14-i,-1+i*.8,-20-i*1.2);c.stroke()}c.strokeStyle=OL;c.lineWidth=lw}
function katana(c,F,t){const lw=c.lineWidth;const bl=KWS===2?'#ffd6e2':'#f2f5fa';
 cel(c,F,'#1a1420',()=>rr(c,-2,-1,4,14,2),1,-1);c.strokeStyle=F('#d8203e');c.lineWidth=.7;for(let i=0;i<4;i++){c.beginPath();c.moveTo(-2,1+i*3);c.lineTo(2,2.5+i*3);c.moveTo(2,1+i*3);c.lineTo(-2,2.5+i*3);c.stroke()}c.strokeStyle=OL;c.lineWidth=lw;
 cel(c,F,KWS===1?'#e0b23c':'#2a2a30',()=>c.ellipse(0,-2,5.2,2,0,0,7),.8,-.8);cel(c,F,'#c9a43a',()=>rr(c,-1.8,-5,3.6,3,1),.4,-.4);
 cel(c,F,bl,()=>{c.moveTo(-1.7,-5);c.quadraticCurveTo(-2.8,-30,1.2,-50);c.lineTo(2.9,-45);c.quadraticCurveTo(1.4,-27,1.8,-5);c.closePath()},1.2,-1.2,[-1,-30,1,10]);
 c.strokeStyle=F(KWS===2?'rgba(255,120,160,.8)':'rgba(150,175,210,.85)');c.lineWidth=.6;c.beginPath();c.moveTo(.4,-7);for(let i=0;i<8;i++)c.quadraticCurveTo(-.6+(i%2)*.8,-11-i*4.6,.2+i*.12,-13-i*4.6);c.stroke();
 if(KWS){c.save();c.globalCompositeOperation='lighter';c.strokeStyle=KWS===2?'rgba(255,140,180,.75)':'rgba(255,230,140,.75)';c.lineWidth=1.4;c.beginPath();c.moveTo(-1.9,-6);c.quadraticCurveTo(-3,-30,1.2,-50);c.stroke();c.restore()}
 if(KWS===2){c.fillStyle='#ffb0c8';for(let i=0;i<3;i++){const y=-14-i*12+Math.sin(t*3+i)*2;c.beginPath();c.ellipse(5+Math.sin(t*2+i)*2,y,1.8,1,t+i,0,7);c.fill()}}
 c.strokeStyle=OL;c.lineWidth=lw}
function dragonSpear(c,F,t){const lw=c.lineWidth;const tc=KWS===1?'#7ad0ff':'#ff4a2a';
 cel(c,F,'#4a1216',()=>rr(c,-1.8,-64,3.6,80,1.8),1,-1);for(const y of [-62,-22,10])cel(c,F,'#e0a030',()=>rr(c,-2.6,y,5.2,2.4,1),.4,-.4);
 const sw=Math.sin(t*5)*2;c.fillStyle=F(tc);c.beginPath();c.moveTo(-1,-63);c.quadraticCurveTo(-9-sw,-58,-7-sw,-47);c.lineTo(-4-sw,-50);c.lineTo(-3,-46);c.quadraticCurveTo(-3,-56,1,-61);c.closePath();c.fill();c.stroke();
 cel(c,F,'#e0a030',()=>{c.moveTo(-2,-63);c.quadraticCurveTo(-10,-64,-12,-73);c.quadraticCurveTo(-6,-69,-1,-69);c.lineTo(1,-69);c.quadraticCurveTo(6,-69,12,-73);c.quadraticCurveTo(10,-64,2,-63);c.closePath()},1,-1);
 const bl=KWS===2?'#ffd6a0':'#e8eef5';
 cel(c,F,bl,()=>{c.moveTo(-3.8,-69);c.quadraticCurveTo(-7,-84,0,-102);c.quadraticCurveTo(7,-84,3.8,-69);c.closePath()},1.4,-1.4,[-1.5,-88,1.2,10]);
 cel(c,F,bl,()=>{c.moveTo(-3.6,-75);c.quadraticCurveTo(-9,-76,-11,-82);c.quadraticCurveTo(-6,-79,-4.5,-80);c.closePath()},.6,-.6);
 c.strokeStyle=F('rgba(140,150,170,.9)');c.lineWidth=.7;c.beginPath();c.moveTo(0,-71);c.lineTo(0,-97);c.stroke();c.strokeStyle=OL;c.lineWidth=lw;
 cel(c,F,KWS===1?'#7ad0ff':'#ff5a2a',()=>c.arc(0,-66,2.2,0,7),.5,-.5);
 if(KWS){c.save();c.globalCompositeOperation='lighter';glow(c,0,-86,16+Math.sin(t*6)*3,KWS===1?'rgba(120,200,255,.9)':'rgba(255,120,40,.9)',.6);c.restore()}}
function necroHead(c,W,t,g){const col=['rgba(140,255,110,.9)','rgba(190,120,255,.9)','rgba(255,90,120,.9)'][KWS||0];
 cel(c,W,'#c8ccd6',()=>{c.moveTo(1,-42);c.quadraticCurveTo(-14,-56,-34,-44);c.quadraticCurveTo(-30,-42,-28,-38);c.quadraticCurveTo(-16,-47,-2,-36);c.closePath()},1.4,-1.4,[-20,-48,4,1.4]);
 c.strokeStyle=W('#7a7f8c');c.lineWidth=.6;c.beginPath();c.moveTo(-3,-39);c.quadraticCurveTo(-16,-49,-30,-41);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-46,16+g*16+Math.sin(t*5)*2,col,.55+g*.45);c.restore();
 cel(c,W,'#efe8d6',()=>c.arc(0,-46,6.5,0,7),1.2,-1.2,[2,-49,1.4,1]);cel(c,W,'#e2dac6',()=>rr(c,-3.6,-42,7.2,4.4,1.5),.6,-.6);
 c.fillStyle='#120a10';c.beginPath();c.ellipse(-2.4,-46.5,1.7,2,0,0,7);c.ellipse(2.4,-46.5,1.7,2,0,0,7);c.fill();
 c.save();c.globalCompositeOperation='lighter';c.fillStyle=col;c.beginPath();c.arc(-2.4,-46.5,1,0,7);c.arc(2.4,-46.5,1,0,7);c.fill();
 for(let i=0;i<3;i++){const y=-56-((t*30+i*7)%20),x=Math.sin(t*4+i*2)*3;c.globalAlpha=1-((t*30+i*7)%20)/20;c.beginPath();c.arc(x,y,2.4-i*.4,0,7);c.fill()}c.restore()}
function frontArm(c,k,L,F,o,t,mv,ph,W=F){const armC=L.arm||L.body2,gl=L.glove||L.skin;
 if(k==='archer'){const aiming=o.atk||o.cast||o.aim;c.save();
  if(aiming){const p=o.atk?o.atk.p:o.cast?o.cast.p:.5;const pull=o.atk?(p<.55?ease(Math.min(1,p/.5)):Math.max(0,1-(p-.55)*6)):1;
   c.save();c.translate(8,-29);c.rotate(-Math.PI/2);FARM=c.getTransform();c.restore();cel(c,F,armC,()=>rr(c,4,-33.5,21,9,4),1.4,-1.4);
   c.save();c.translate(6,-29);if(KWS===2)c.scale(1,1.25);if(KW>=2)wGlow(c,'bow|a|'+KWS,c=>drawBow(c,W,0,28,1.15,KWS,t),t,1,1.1);drawBow(c,W,0,28,1.15,KWS,t);
   const ex=28*Math.cos(1.15),ey=28*Math.sin(1.15),sx=ex-pull*16;c.strokeStyle='#f4f1e6';c.lineWidth=1.3;c.beginPath();c.moveTo(ex,-ey);c.lineTo(sx,0);c.lineTo(ex,ey);c.stroke();
   if(pull>.2){c.strokeStyle=W('#8a5a2b');c.lineWidth=1.5;c.beginPath();c.moveTo(sx,0);c.lineTo(sx+38,0);c.stroke();c.fillStyle=W('#dfe6ee');c.strokeStyle=OL;c.lineWidth=1.4;c.beginPath();c.moveTo(sx+46,0);c.lineTo(sx+36,-5);c.lineTo(sx+36,5);c.closePath();c.fill();c.stroke();c.fillStyle='#d64545';c.fillRect(sx-2,-3,7,6)}
   c.strokeStyle=OL;c.lineWidth=1.5;cel(c,F,gl,()=>c.arc(sx,0,4.6,0,7),1,-1);cel(c,F,gl,()=>c.arc(28,0,4.8,0,7),1,-1);c.restore()}
  else{c.translate(8,-31);c.rotate(.4+(mv?Math.sin(ph)*.4:0));FARM=c.getTransform();cel(c,F,armC,()=>rr(c,-4.6,-1,9.2,14,4),1.4,-1.2);c.translate(0,15);c.rotate(-1.2);if(KWS===2)c.scale(1,1.25);
   if(KW>=2)wGlow(c,'bow|i|'+KWS,c=>drawBow(c,W,-6,23,1.1,KWS,t),t,1,1.1);drawBow(c,W,-6,23,1.1,KWS,t);
   c.strokeStyle='#f4f1e6';c.lineWidth=1.3;c.beginPath();c.moveTo(-6+23*Math.cos(1.1),-23*Math.sin(1.1));c.lineTo(-6+23*Math.cos(1.1),23*Math.sin(1.1));c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;cel(c,F,gl,()=>c.arc(0,0,5,0,7),1,-1)}
  c.restore();return}
 if(k==='cleric'){let tilt=0,glowA=.35;
  if(o.atk){const p=o.atk.p;tilt=p<.3?lerp(0,-.35,ease(p/.3)):p<.55?lerp(-.35,.45,ease((p-.3)/.25)):lerp(.45,0,(p-.55)/.45);glowA=p<.7?1:.35}
  if(o.cast){const p=o.cast.p;tilt=o.cast.type==='raise'?-1.35*Math.min(1,p*3):o.cast.type==='slam'?(p<.35?-1:.5):.5;glowA=1}
  const ra=-1.05+tilt+(mv?Math.sin(ph)*.15:Math.sin(t*2.4)*.04);
  c.save();c.translate(8,-31);c.rotate(ra);FARM=c.getTransform();cel(c,F,L.body,()=>rr(c,-4.6,-1,9.2,13,4),1.4,-1.2);armDetail(c,KB,L,F);c.translate(0,14);cel(c,F,L.glove,()=>c.arc(0,0,5,0,7),1,-1);
  c.rotate(-ra-.15);c.translate(6,-8);c.scale(1.3,1.3);c.lineWidth=1.5/1.3;holyBook(c,W,t,glowA,KWS);c.restore();return}
 if(k==='mage'||k==='elder'||k==='necro'){c.save();let tilt=.08;let glowA=0;
  if(o.atk){const p=o.atk.p;tilt=p<.3?lerp(.08,-.5,ease(p/.3)):p<.55?lerp(-.5,.9,ease((p-.3)/.25)):lerp(.9,.08,(p-.55)/.45);glowA=p<.6?1:1-(p-.6)*2.5}
  if(o.cast){const p=o.cast.p;tilt=o.cast.type==='raise'?lerp(.08,-.25,Math.min(1,p*3)):o.cast.type==='slam'?(p<.35?-.6:1.1):.8;glowA=1}
  c.translate(15,-27);c.rotate(tilt);
  const DS=c=>{cel(c,W,k==='necro'?'#3a2f44':'#6b4423',()=>rr(c,-2.6,-38,5.2,62,2.5),1.2,-1);c.strokeStyle=W(k==='necro'?'#241c2c':'#4a2a12');c.lineWidth=.8;for(let i=0;i<9;i++){c.beginPath();c.moveTo(-2.6,-32+i*6);c.quadraticCurveTo(0,-34+i*6,2.6,-29+i*6);c.stroke()}
  for(const y of [-30,-6,16])cel(c,W,k==='necro'?'#d8d2c0':'#e0b23c',()=>rr(c,-3.4,y,6.8,2.6,1),.5,-.5);
  if(k==='mage'){c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(140,220,255,.9)';for(const y of [-22,-14,2,9]){c.fillRect(-.8,y,1.6,1.6);c.fillRect(-1.6,y+2.2,3.2,.9)}c.restore()}c.strokeStyle=OL;c.lineWidth=1.5;
  if(k==='mage'&&KWS){staffHead(c,W,t,glowA)}else if(k==='mage'){cel(c,W,'#c9a43a',()=>{c.moveTo(-8,-38);c.quadraticCurveTo(-9,-52,0,-56);c.quadraticCurveTo(-4,-46,0,-40);c.quadraticCurveTo(4,-46,0,-56);c.quadraticCurveTo(9,-52,8,-38);c.closePath()},1,-1);
   const gx=0,gy=-47;c.save();c.globalCompositeOperation='lighter';glow(c,gx,gy,16+glowA*18+Math.sin(t*5)*2,'rgba(120,200,255,.9)',.55+glowA*.45);c.restore();
   cel(c,W,'#9fdcff',()=>{c.moveTo(gx,gy-10);c.lineTo(gx+6.5,gy);c.lineTo(gx,gy+8);c.lineTo(gx-6.5,gy);c.closePath()},1.4,-1.4,[gx+1,gy-4,1.4,3])}
  else if(k==='necro')necroHead(c,W,t,glowA);
  else{c.beginPath();c.arc(0,-40,6,Math.PI,0);c.lineWidth=3;c.stroke();c.lineWidth=1.5}};
  if(KW>=2&&CLASSES[k])wGlow(c,k+'|st|'+KWS,DS,t,1,1.15);
  const HY=k==='necro'?-46:-48;
  DS(c);
  if(KW>=5&&CLASSES[k]){c.save();c.globalCompositeOperation='lighter';const cc=wgCol(KWT);for(let i=0;i<(KW>=6?5:3);i++){const an=t*2.2+i*2*Math.PI/(KW>=6?5:3),rx=Math.cos(an)*13,ry=Math.sin(an)*5;
   c.globalAlpha=.55+.45*Math.sin(an);c.fillStyle=cc;c.beginPath();c.arc(rx,HY+ry,2.6,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(rx,HY+ry,1.1,0,7);c.fill()}c.restore()}
  c.restore();c.save();c.translate(8,-31);c.rotate(-.5+tilt*.6);FARM=c.getTransform();cel(c,F,L.robe?L.body:armC,()=>rr(c,-4.6,-1,9.2,13,4),1.4,-1.2);cel(c,F,gl,()=>c.arc(0,14,5,0,7),1,-1);c.restore();return}
 const a=weaponAngle(k,o);
 if(o.atk&&!o.noTrail&&o.atk.p>.28&&o.atk.p<.75&&CLASSES[k]&&k!=='rogue'){const st=COMBO[k][o.atk.step%3];const A=st.a,cur=a;const fade=o.atk.p<.55?1:1-(o.atk.p-.55)/.2;
  c.save();c.translate(8,-31);c.globalAlpha*=.85*fade;const r1=(k==='barb'?58:k==='saint'?62:k==='dragoon'?70:k==='rogue'?36:k==='cleric'?44:52)*1.22,r0=r1*.45;
  const s=Math.min(A[0],cur)-Math.PI/2,e=Math.max(A[0],cur)-Math.PI/2;const gr=c.createRadialGradient(0,0,r0,0,0,r1);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.7,CLASSES[k].slash);gr.addColorStop(1,'#ffffff');
  c.fillStyle=gr;c.beginPath();c.arc(0,0,r1,s,e);c.arc(0,0,r0,e,s,true);c.closePath();c.fill();
  if(st.cross){c.rotate(.9);c.beginPath();c.arc(0,0,r1,s,e);c.arc(0,0,r0,e,s,true);c.closePath();c.fill()}c.restore()}
 dualTrail(c,k,o);
 c.save();c.translate(8,-31);c.rotate(a+Math.PI);FARM=c.getTransform();
 cel(c,F,armC,()=>rr(c,-4.6,-1,9.2,14,4),1.4,-1.2);armDetail(c,KB,L,F);c.translate(0,13.5);
 const GA0=c.globalAlpha; const GT=c.getTransform();cel(c,F,gl,()=>c.arc(0,0,5.2,0,7),1.2,-1.2,[1.4,-1.8,1.6,1.2]);
 c.rotate(Math.PI);const WS=({saint:1.3,dragoon:1.15,knight:1.55,goblin:1.3,barb:1.3,rogue:1.6,cleric:1.5,smith:1.25}[k]||1)*(KW===0?.84:KW>=4?1.1:1);c.scale(WS,WS);c.lineWidth=1.5/WS;
 const DW=c=>{switch(k){
  case 'knight':if(KWS===1){c.save();c.scale(1.35,1.08);c.lineWidth=1.5/WS/1.2;sword(c,W,42,'#eef3f8','#9aa7b8');c.restore()}else if(KWS===2)saber(c,W);else sword(c,W,34,'#eef3f8','#9aa7b8');break;
  case 'goblin':sword(c,W,22,'#c9c4b0','#8a8470',0);break;
  case 'smith':cel(c,W,'#6b4423',()=>rr(c,-2,-20,4,24,2),1,-1);cel(c,W,'#8a8f96',()=>rr(c,-8,-28,16,10,2),1.4,-1.4);break;
  case 'barb':if(KWS===2){hammer(c,W);break}if(KWS===1){c.save();c.scale(-1,1);cel(c,W,'#c4ccd6',()=>{c.moveTo(2,-58);c.quadraticCurveTo(28,-56,24,-29);c.quadraticCurveTo(14,-34,2,-34);c.closePath()},2,-2,[14,-48,4,3]);c.restore()}cel(c,W,'#6b4423',()=>rr(c,-2.8,-54,5.6,62,2.5),1.2,-1);c.fillStyle=W('#c9b07a');c.fillRect(-3,-8,6,4);
   {const B=()=>{c.moveTo(2,-58);c.quadraticCurveTo(30,-56,26,-27);c.quadraticCurveTo(15,-33,2,-33);c.closePath()};cel(c,W,'#c4ccd6',B,2,-2,[16,-48,5,3,-.5]);
    if(KWS!==1)cel(c,W,'#c4ccd6',()=>{c.moveTo(-2,-56);c.quadraticCurveTo(-18,-52,-16,-36);c.quadraticCurveTo(-9,-39,-2,-37);c.closePath()},1.4,-1.4);
    c.strokeStyle=W('#ffffff');c.lineWidth=1.4/WS;c.beginPath();c.moveTo(25,-30);c.quadraticCurveTo(28,-50,12,-55);c.stroke();
    c.strokeStyle=W('#6a7380');c.lineWidth=.9/WS;c.beginPath();c.arc(13,-44,5,0,5.2);c.arc(13,-44,2.4,5.2,0,true);c.stroke();c.beginPath();c.moveTo(5,-52);c.lineTo(9,-49);c.lineTo(5,-46);c.moveTo(5,-40);c.lineTo(9,-37);c.stroke();
    c.fillStyle=W('#b5502f');c.beginPath();c.moveTo(-12,-44);c.lineTo(-8,-46);c.lineTo(-8,-42);c.closePath();c.fill();
    c.fillStyle=W('#8a2a1a');for(let i=0;i<3;i++){c.beginPath();c.moveTo(-2.8,-31+i*2.2);c.lineTo(2.8,-29.5+i*2.2);c.lineTo(2.8,-28.5+i*2.2);c.lineTo(-2.8,-30+i*2.2);c.fill()}
    c.fillStyle=W('#5a3a22');for(let i=0;i<5;i++){c.fillRect(-2.8,-14+i*3,5.6,1.4)}
    cel(c,W,'#c4ccd6',()=>{c.moveTo(-3.4,-58);c.lineTo(0,-64);c.lineTo(3.4,-58);c.closePath()},.6,-.6);c.strokeStyle=OL;c.lineWidth=1.5/WS}break;
  case 'rogue':dagger(c,W);break;
  case 'saint':katana(c,W,t);break;
  case 'dragoon':dragonSpear(c,W,t);break;
  case 'cleric':cel(c,W,'#8a5a2b',()=>rr(c,-2,-28,4,34,2),1,-1);{c.fillStyle=W('#d49a1e');for(let i=0;i<6;i++){const an=i*Math.PI/3;c.beginPath();c.moveTo(Math.cos(an)*8,-33+Math.sin(an)*8);c.lineTo(Math.cos(an+.26)*14,-33+Math.sin(an+.26)*14);c.lineTo(Math.cos(an+.5)*8,-33+Math.sin(an+.5)*8);c.closePath();c.fill();c.stroke()}
   cel(c,W,'#f2c84a',()=>c.arc(0,-33,9.5,0,7),2,-2,[2,-36,3,2]);
   c.strokeStyle=W('#b07a14');c.lineWidth=.8/WS;c.beginPath();c.arc(0,-33,6.4,0,7);c.stroke();for(let i=0;i<8;i++){const an=i*Math.PI/4;c.beginPath();c.moveTo(Math.cos(an)*3.6,-33+Math.sin(an)*3.6);c.lineTo(Math.cos(an)*6,-33+Math.sin(an)*6);c.stroke()}
   cel(c,W,'#d23c3c',()=>c.arc(0,-33,2.8,0,7),.6,-.6,[.6,-34,.9,.7]);
   c.fillStyle=W('#f6f1e6');for(let i=0;i<5;i++)c.fillRect(-2,-18+i*3.6,4,1.6);cel(c,W,'#e0b23c',()=>rr(c,-3,-24,6,3,1),.5,-.5);c.strokeStyle=OL;c.lineWidth=1.5/WS}break;
  case 'valkyr':cel(c,W,'#c8a040',()=>rr(c,-1.8,-74,3.6,88,2),1,-1);cel(c,W,'#f4f8ff',()=>{c.moveTo(0,-98);c.lineTo(7,-74);c.lineTo(0,-70);c.lineTo(-7,-74);c.closePath()},1.4,-1.4);cel(c,W,'#ffd27a',()=>{c.moveTo(-10,-70);c.lineTo(10,-70);c.lineTo(6,-64);c.lineTo(-6,-64);c.closePath()},1,-1);break;
  case 'spear':cel(c,W,'#7a4a22',()=>rr(c,-1.8,-70,3.6,82,2),1,-1);cel(c,W,'#dfe6ee',()=>{c.moveTo(0,-88);c.lineTo(6,-68);c.lineTo(-6,-68);c.closePath()},1.4,-1.4);c.fillStyle=W('#d23c3c');c.fillRect(-3.5,-68,7,5);break;
  case 'merchant':cel(c,W,'#b5833e',()=>c.ellipse(0,-4,6,7,0,0,7),1.4,-1.4);break;
  case 'skel':sword(c,W,26,'#a89a86','#6a5a48',0);break;
  case 'captain':sword(c,W,36,'#eef3f8','#9aa7b8');break;
  case 'raider':sword(c,W,30,'#cfe6f2','#7a8a9a');break;
  case 'merman':cel(c,W,'#6a5a3a',()=>rr(c,-1.8,-64,3.6,76,2),1,-1);cel(c,W,'#c8e0e8',()=>{c.moveTo(-9,-62);c.lineTo(-9,-78);c.lineTo(-6,-70);c.lineTo(-2,-66);c.lineTo(0,-84);c.lineTo(2,-66);c.lineTo(6,-70);c.lineTo(9,-78);c.lineTo(9,-62);c.closePath()},1,-1);break;
  case 'pearl':cel(c,W,'#e8d8c0',()=>rr(c,-1.8,-52,3.6,62,2),1,-1);c.save();c.globalCompositeOperation='lighter';glow(c,0,-60,18,'rgba(200,250,255,1)',.8);c.restore();cel(c,W,'#ffffff',()=>c.arc(0,-60,6.5,0,7),1,-1);break;
  case 'echo':case 'dknight':sword(c,W,40,'#4a3a52','#2a1a2e');c.save();c.globalCompositeOperation='lighter';glow(c,0,-30,20,'rgba(255,60,120,1)',.4);c.restore();break;
  case 'oracle':cel(c,W,'#e0c070',()=>rr(c,-1.8,-52,3.6,62,2),1,-1);c.save();c.globalCompositeOperation='lighter';glow(c,0,-60,18,'rgba(255,220,140,1)',.8);c.restore();cel(c,W,'#fff6d0',()=>c.arc(0,-60,6,0,7),1,-1);break;
  case 'astral':sword(c,W,36,'#e8d8ff','#8a6ad0');c.save();c.globalCompositeOperation='lighter';glow(c,0,-30,22,'rgba(200,150,255,1)',.5+Math.sin(t*6)*.2);c.restore();break;
  case 'astro':cel(c,W,'#6a4a2a',()=>rr(c,-1.8,-50,3.6,60,2),1,-1);c.save();c.globalCompositeOperation='lighter';glow(c,0,-58,16,'rgba(255,230,140,1)',.8);c.restore();cel(c,W,'#fff0a0',()=>{for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?3:7.5;c.lineTo(Math.cos(a)*r,-58+Math.sin(a)*r)}c.closePath()},1,-1);break;
  case 'chief':cel(c,W,'#6a5a7a',()=>rr(c,-1.8,-50,3.6,60,2),1,-1);cel(c,W,'#bfeaff',()=>{c.moveTo(0,-64);c.lineTo(5,-54);c.lineTo(0,-46);c.lineTo(-5,-54);c.closePath()},1,-1);break;
  case 'alch':cel(c,W,'#9ae8d8',()=>{c.moveTo(-3,-14);c.lineTo(-3,-8);c.quadraticCurveTo(-9,-4,-8,2);c.quadraticCurveTo(0,8,8,2);c.quadraticCurveTo(9,-4,3,-8);c.lineTo(3,-14);c.closePath()},1.4,-1.4);c.fillStyle='#ff6ab0';c.fillRect(-6,-2,12,4);break;
  case 'cult':case 'porter':case 'nameless':case 'frostm':case 'seer':case 'hexer':case 'siren':case 'druid':case 'dawn':case 'sage':{const pc=k==='cult';cel(c,W,pc?'#3a1a10':'#5a4a7a',()=>rr(c,-1.8,-56,3.6,66,2),1,-1);c.save();c.globalCompositeOperation='lighter';glow(c,0,-62,18+Math.sin(t*6)*3,pc?'rgba(255,120,30,1)':k==='siren'?'rgba(80,230,220,1)':k==='seer'||k==='hexer'?'rgba(200,150,255,1)':'rgba(120,210,255,1)',.8);c.restore();
   cel(c,W,pc?'#ffb03a':k==='siren'?'#ffb0c0':k==='seer'||k==='hexer'?'#e8d0ff':'#bfeaff',()=>{if(pc)c.arc(0,-62,5.5,0,7);else{c.moveTo(0,-74);c.lineTo(5,-62);c.lineTo(0,-54);c.lineTo(-5,-62);c.closePath()}},1,-1);break}
  case 'kid':c.strokeStyle=W('#8a5a2b');c.lineWidth=3;c.beginPath();c.moveTo(0,0);c.lineTo(0,-24);c.stroke();c.strokeStyle=OL;break;
 }};
 if(KW>=2&&!NOSHIELD)wGlow(c,k+'|'+KWS,DW,t,WS);DW(c);
 if(CLASSES[k]&&!o.noHand){c.setTransform(GT);c.globalAlpha=GA0;c.globalCompositeOperation='source-over';c.lineWidth=1.5;c.strokeStyle=OL;cel(c,F,gl,()=>c.arc(0,0,5.2,0,7),1.2,-1.2,[1.4,-1.8,1.6,1.2]);c.strokeStyle=F(shade(gl,-.35));c.lineWidth=1;c.beginPath();c.moveTo(-3.4,-1.4);c.lineTo(3.4,-1.4);c.moveTo(-3.4,1.6);c.lineTo(3.4,1.6);c.stroke();c.strokeStyle=OL}
 c.lineWidth=1.5;c.restore();
}
// tay cầm khiên riêng của Hiệp sĩ: thủ thế, đập khiên (Khiên Chấn), giơ khiên (Thánh Giáp), hạ khiên khi chém
function shieldPose(o,t,mv,ph){let x=14,y=-18,r=0,g=0;
 if(mv){x=13+Math.sin(ph)*1.5;y=-18+Math.abs(Math.cos(ph))*1.2}else{y+=Math.sin(t*2.6)*.6}
 if(o.atk){const p=o.atk.p,st=o.atk.step%3;const q=p<.3?ease(p/.3):p<.6?1:1-(p-.6)/.4;
  if(st===2){x=lerp(10,1,q);y=lerp(-21,-17,q);r=lerp(0,.35,q)}else{x=lerp(10,5,q);y=lerp(-21,-24,q);r=lerp(0,-.15,q)}}
 if(o.cast){const p=o.cast.p,ty=o.cast.type;
  if(ty==='bash'){if(p<.3){const q=ease(p/.3);x=lerp(10,1,q);y=lerp(-21,-25,q);r=lerp(0,.25,q)}else if(p<.55){const q=ease((p-.3)/.25);x=lerp(1,25,q);y=lerp(-25,-27,q);r=lerp(.25,-.12,q);g=q}else{const q=(p-.55)/.45;x=lerp(25,10,q);y=lerp(-27,-21,q);r=lerp(-.12,0,q);g=1-q}}
  else if(ty==='guard'){const q=ease(Math.min(1,p*3));x=lerp(10,12,q);y=lerp(-21,-58,q);r=lerp(0,-1.45,q);g=Math.min(1,p*2.2)}
  else if(ty==='raise'){const q=ease(Math.min(1,p*3));x=lerp(10,0,q);y=lerp(-21,-15,q);r=lerp(0,.3,q)}
  else if(ty==='slam'){x=6;y=-18}}
 if(o.dodge!=null){x=12;y=-25;r=-.1}
 if(o.hurt){x=13;y=-25;r=-.2}
 if(o.wind){x=12;y=-24}
 return {x,y,r,g}}
function shieldArm(c,L,F,W,o,t,mv,ph){const S2=shieldPose(o,t,mv,ph);const sx=7,sy=-30;const dx=S2.x-sx,dy=S2.y-sy,len=Math.hypot(dx,dy),an=Math.atan2(dy,dx)-Math.PI/2;
 c.save();c.translate(sx,sy);c.rotate(an);cel(c,F,L.arm||L.body2,()=>rr(c,-4.4,-1,8.8,Math.max(8,len-2),4),1.4,-1.2);c.translate(0,2.5);c.rotate(-an);c.scale(.74,.74);c.lineWidth=1.5/.74;pauldron(c,KB,L,F,0,0);c.restore();FARM=null;
 c.save();c.translate(S2.x,S2.y);c.rotate(S2.r);
 if(S2.g>0){c.save();c.globalCompositeOperation='lighter';glow(c,0,0,26+S2.g*14,o.cast&&o.cast.type==='guard'?'rgba(255,228,138,1)':'rgba(200,230,255,1)',.6*S2.g);c.restore()}
 c.scale(1.45,1.45);c.lineWidth=1.5/1.45;
 cel(c,W,'#c4473a',()=>{c.moveTo(-10,-13);c.lineTo(10,-13);c.lineTo(10,2);c.quadraticCurveTo(10,12,0,17);c.quadraticCurveTo(-10,12,-10,2);c.closePath()},2,-2,[5,-8,3,2.4]);
 c.strokeStyle=W('#ffd166');c.lineWidth=2/1.45;c.beginPath();c.moveTo(-8,-11);c.lineTo(8,-11);c.lineTo(8,2);c.quadraticCurveTo(8,10,0,14.5);c.quadraticCurveTo(-8,10,-8,2);c.closePath();c.stroke();
 c.fillStyle=W('#ffd166');c.fillRect(-1.5,-10,3,22);c.fillRect(-7,-4,14,3);c.fillStyle=W('#e9eef5');for(const [x,y] of [[-8.6,-11.8],[8.6,-11.8],[-9,1],[9,1],[0,15.4]]){c.beginPath();c.arc(x,y,1,0,7);c.fill()}
 cel(c,W,'#3f7fe0',()=>c.arc(0,-2.6,2.2,0,7),.5,-.5,[.5,-3.3,.7,.5]);
 if(S2.g>.3&&o.cast&&o.cast.type==='bash'){c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=1.2;for(let i=0;i<3;i++){c.beginPath();c.moveTo(12+i*3,-10+i*8);c.lineTo(20+i*4,-12+i*8);c.stroke()}}
 c.restore();c.strokeStyle=OL;c.lineWidth=1.5}
function holyBook(c,F,t,g,sh=0){const fl=Math.sin(t*3)*1.2;
 if(sh===2){for(const s2 of [-1,1]){c.save();c.translate(s2*12,0);c.scale(s2,1);c.rotate(-.3+Math.sin(t*4)*.15);cel(c,F,'#fff6dc',()=>{c.moveTo(0,0);c.quadraticCurveTo(8,-14,20,-16);c.quadraticCurveTo(16,-8,18,-4);c.quadraticCurveTo(10,-2,0,4);c.closePath()},1,-1);c.restore()}}
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-6,16+g*16,'rgba(255,220,120,.95)',.45+g*.55);c.restore();
 cel(c,F,sh===1?'#2a4a8a':sh===2?'#f4ead0':'#8a2a2a',()=>{c.moveTo(-14,-2);c.lineTo(0,2);c.lineTo(14,-2);c.lineTo(13,7);c.lineTo(0,11);c.lineTo(-13,7);c.closePath()},1.2,-1.2,[6,1,2,1]);
 c.fillStyle=F(sh===1?'#dfe6ee':'#ffd166');for(const s of [-1,1]){c.beginPath();c.moveTo(s*14,-2);c.lineTo(s*10.5,-1);c.lineTo(s*13.6,2);c.closePath();c.fill();c.beginPath();c.moveTo(s*13,7);c.lineTo(s*9.5,7.6);c.lineTo(s*12.6,4);c.closePath();c.fill()}
 const pg=(s)=>cel(c,F,'#fff6dc',()=>{c.moveTo(s*12,-4+fl*s*.3);c.quadraticCurveTo(s*6,-7,0,-1);c.lineTo(0,7);c.quadraticCurveTo(s*6,2,s*12,4);c.closePath()},.6,-.6);pg(-1);pg(1);
 c.strokeStyle=F('rgba(140,110,70,.7)');c.lineWidth=.6;for(let i=0;i<3;i++)for(const s of [-1,1]){c.beginPath();c.moveTo(s*2.5,i*2.2-1);c.quadraticCurveTo(s*6,i*1.8-3,s*10,i*2.3-2);c.stroke()}c.strokeStyle=OL;c.lineWidth=1.5;
 c.save();c.globalCompositeOperation='lighter';c.translate(0,-11-fl*1.5-g*3);c.globalAlpha*=.5+g*.5;c.fillStyle='#fff3b0';rr(c,-1.4,-6,2.8,12,1);c.fill();rr(c,-4.5,-3,9,2.6,1);c.fill();
 for(let i=0;i<3;i++){const a=t*2+i*2.1;c.fillStyle='rgba(255,230,150,.9)';c.fillRect(Math.cos(a)*12-1,Math.sin(a)*4+3-1,2,2)}c.restore()}
function sword(c,F,len,a,b,rune=1){const lw=c.lineWidth;
 cel(c,F,'#5a3a22',()=>rr(c,-2.4,-1,4.8,11,2),1,-1);c.strokeStyle=F('#c9a060');c.lineWidth=.7;for(let i=0;i<4;i++){c.beginPath();c.moveTo(-2.4,1+i*2.4);c.lineTo(2.4,2.4+i*2.4);c.stroke()}c.strokeStyle=OL;c.lineWidth=lw;
 cel(c,F,'#ffd166',()=>c.arc(0,11.5,2.8,0,7),.6,-.6);
 cel(c,F,'#ffd166',()=>{c.moveTo(-10,-4);c.quadraticCurveTo(-6,-8,0,-6.5);c.quadraticCurveTo(6,-8,10,-4);c.quadraticCurveTo(6,-3.5,0,-2.5);c.quadraticCurveTo(-6,-3.5,-10,-4);c.closePath()},1,-1,[3,-6,1.5,.8]);
 cel(c,F,rune?'#3f7fe0':'#8a2a2a',()=>c.arc(0,-4.6,2,0,7),.5,-.5,[.5,-5.2,.6,.5]);
 cel(c,F,a,()=>{c.moveTo(-4.4,-7);c.lineTo(-4.4,-6-len);c.lineTo(0,-14-len);c.lineTo(4.4,-6-len);c.lineTo(4.4,-7);c.closePath()},2,0,[2,-6-len*.5,1.2,len*.4]);
 if(rune){cel(c,F,'#5b8fd6',()=>rr(c,-1.3,-10,2.6,len-6,1.2),.4,0);
  c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(170,220,255,.95)';c.lineWidth=.8;
  for(let i=0;i<4;i++){const y=-13-i*(len-10)/4;c.beginPath();c.moveTo(-.8,y);c.lineTo(.8,y-1.6);c.lineTo(-.6,y-3);c.moveTo(.8,y-3.4);c.lineTo(-.8,y-4.4);c.stroke()}c.restore()}
 else{c.fillStyle='rgba(120,70,40,.45)';for(let i=0;i<4;i++){c.beginPath();c.arc((hash(i)-.5)*5,-10-hash(i+3)*len,1.4+hash(i+5)*1.4,0,7);c.fill()}c.fillStyle=OL;c.beginPath();c.moveTo(4.4,-12-len*.4);c.lineTo(2.4,-10-len*.4);c.lineTo(4.4,-8-len*.4);c.fill()}
 c.strokeStyle=OL;c.lineWidth=lw}
function drawSlime(c,f,t,flash){
 const hop=f.hop||0;const sq=Math.sin(hop*Math.PI);const air=f.air||0;
 c.save();c.translate(f.x,f.y-air);c.scale(f.face,1);
 const w=21*(1+.18*(1-sq)*(air?0:1)-.1*sq),h=19*(1+.25*sq);
 const g=c.createRadialGradient(-6,-h-4,2,0,-h*.7,w*1.4);g.addColorStop(0,flash?'#fff':'#c9f7a8');g.addColorStop(.6,flash?'#fff':'#6bcf5a');g.addColorStop(1,flash?'#fff':'#2f8f3a');
 c.strokeStyle=OL;c.lineWidth=2;c.beginPath();c.moveTo(-w,0);c.bezierCurveTo(-w,-h*1.3,w,-h*1.3,w,0);c.quadraticCurveTo(0,4,-w,0);c.closePath();c.fillStyle=g;c.fill();c.stroke();
 c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.ellipse(-w*.4,-h*.85,4,2.5,-.5,0,7);c.fill();
 c.fillStyle=OL;c.beginPath();c.ellipse(4,-h*.55,2.3,3.4,0,0,7);c.fill();c.beginPath();c.ellipse(11,-h*.55,2,3.2,0,0,7);c.fill();
 c.fillStyle='#fff';c.fillRect(4,-h*.65,1,1);c.fillRect(11,-h*.65,1,1);
 if(f.wind){c.lineWidth=1.8;c.beginPath();c.moveTo(2,-h*.8);c.lineTo(7,-h*.7);c.moveTo(9,-h*.7);c.lineTo(14,-h*.8);c.stroke()}
 c.restore()}
function drawWolf(c,f,t,flash){
 const F=v=>flash?'#fff':v;c.save();c.translate(f.x,f.y);c.scale(f.face,1);c.strokeStyle=OL;c.lineWidth=2;c.lineJoin='round';
 const run=f.lunge>0?1:f.mv?1:0;const ph=(f.walk||0)*16;const crouch=f.wind?6:0;const stretch=f.lunge>0?1.25:1;
 c.translate(0,crouch);c.scale(stretch,1);
 c.fillStyle=F('#5c6370');c.beginPath();c.moveTo(-24,-30);c.quadraticCurveTo(-40,-44+Math.sin(t*6)*4,-44,-30);c.quadraticCurveTo(-36,-30,-24,-24);c.fill();c.stroke();
 const leg=(x,a,col)=>{c.save();c.translate(x,-18);c.rotate(a);c.fillStyle=F(col);rr(c,-3,0,6,18,3);c.fill();c.stroke();c.restore()};
 leg(-16,run?Math.sin(ph)*.7:0,'#4a505c');leg(14,run?Math.sin(ph+2)*.7:0,'#4a505c');
 const g=c.createLinearGradient(0,-40,0,-10);g.addColorStop(0,F('#a2aab6'));g.addColorStop(1,F('#59606c'));c.beginPath();c.ellipse(0,-24,27,13,0,0,7);c.fillStyle=g;c.fill();c.stroke();
 c.fillStyle=F('#3d434e');c.beginPath();c.moveTo(-14,-36);for(let i=0;i<6;i++)c.lineTo(-14+i*6,-38-(i%2?6:0));c.lineTo(20,-30);c.closePath();c.fill();
 leg(-10,run?Math.sin(ph+3)*.7:0,'#6b7380');leg(20,run?Math.sin(ph+5)*.7:0,'#6b7380');
 c.save();c.translate(24,-32);c.rotate(f.wind?.25:0);c.beginPath();c.ellipse(0,0,12,10,0,0,7);c.fillStyle=F('#8e96a2');c.fill();c.stroke();
 c.beginPath();c.moveTo(6,-2);c.lineTo(22,2);c.lineTo(20,8);c.lineTo(4,8);c.closePath();c.fillStyle=F('#8e96a2');c.fill();c.stroke();c.fillStyle=OL;c.beginPath();c.arc(21,3,2,0,7);c.fill();
 c.fillStyle=F('#6b7380');c.beginPath();c.moveTo(-6,-6);c.lineTo(-2,-20);c.lineTo(4,-8);c.closePath();c.fill();c.stroke();
 c.fillStyle=f.wind||f.lunge>0?'#ff4d4d':'#ffd34d';c.beginPath();c.ellipse(6,-2,2.6,1.8,.2,0,7);c.fill();
 if(f.wind){c.fillStyle='#fff';c.beginPath();c.moveTo(10,8);c.lineTo(12,12);c.lineTo(14,8);c.fill();c.beginPath();c.moveTo(15,8);c.lineTo(17,12);c.lineTo(19,8);c.fill()}
 c.restore();c.restore()}
function drawBoar(c,f,t,flash){
 const F=v=>flash?'#fff':v;c.save();c.translate(f.x,f.y);c.scale(f.face,1);c.strokeStyle=OL;c.lineWidth=2.5;c.lineJoin='round';
 const ph=(f.walk||0)*(f.mode==='charge'?20:10);const mv=f.mv||f.mode==='charge';const rage=f.phase>=3;
 const lean=f.mode==='charge'&&!f.wind?.12:f.wind?-.12:0;c.rotate(lean);
 if(rage){c.save();c.globalCompositeOperation='lighter';glow(c,0,-60,110,'rgba(255,60,30,.5)',.5+Math.sin(t*8)*.2);c.restore()}
 const leg=(x,a,col)=>{c.save();c.translate(x,-30);c.rotate(a);c.fillStyle=F(col);rr(c,-7,0,14,30,6);c.fill();c.stroke();c.fillStyle=F('#2a1a12');rr(c,-8,24,16,8,3);c.fill();c.stroke();c.restore()};
 leg(-38,mv?Math.sin(ph)*.5:0,'#4a2f1d');leg(30,mv?Math.sin(ph+2)*.5:0,'#4a2f1d');
 const g=c.createRadialGradient(-10,-80,10,0,-56,80);g.addColorStop(0,F('#a0714a'));g.addColorStop(1,F('#4e3220'));c.beginPath();c.ellipse(0,-58,70,42,0,0,7);c.fillStyle=g;c.fill();c.stroke();
 c.fillStyle=F('rgba(255,220,180,.18)');c.beginPath();c.ellipse(6,-40,46,16,0,0,7);c.fill();
 for(let i=-5;i<=4;i++){const x=i*12,yt=-58-42*Math.sqrt(Math.max(0,1-(x/70)**2));const gg=c.createLinearGradient(x-6,0,x+6,0);gg.addColorStop(0,F('#d7dde4'));gg.addColorStop(1,F('#7d8796'));c.beginPath();c.moveTo(x-7,yt+8);c.lineTo(x-2+(i%2?3:0),yt-22-(i%3)*5);c.lineTo(x+7,yt+8);c.closePath();c.fillStyle=gg;c.fill();c.stroke()}
 c.strokeStyle=F('#2a1a12');c.lineWidth=2;c.beginPath();c.moveTo(-30,-62);c.lineTo(-18,-50);c.moveTo(-26,-66);c.lineTo(-14,-56);c.stroke();c.strokeStyle=OL;c.lineWidth=2.5;
 leg(-24,mv?Math.sin(ph+3)*.5:0,'#5e3c25');leg(44,mv?Math.sin(ph+5)*.5:0,'#5e3c25');
 c.save();c.translate(62,-58);c.rotate(f.wind?-.2:f.atkT>0?.25:0);
 c.beginPath();c.ellipse(0,0,30,26,0,0,7);c.fillStyle=F('#7a5233');c.fill();c.stroke();
 c.beginPath();c.moveTo(-8,-20);c.lineTo(-2,-40);c.lineTo(10,-20);c.closePath();c.fillStyle=F('#5e3c25');c.fill();c.stroke();
 c.beginPath();c.ellipse(26,10,15,13,0,0,7);c.fillStyle=F('#d39a85');c.fill();c.stroke();c.fillStyle=OL;c.beginPath();c.ellipse(32,8,2.5,4,0,0,7);c.fill();c.beginPath();c.ellipse(24,9,2.5,4,0,0,7);c.fill();
 c.strokeStyle=F('#f5efe0');c.lineWidth=6;c.beginPath();c.moveTo(16,18);c.quadraticCurveTo(30,22,34,-8);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;c.stroke();c.lineWidth=2.5;
 c.fillStyle=rage?'#ff2a1a':'#ff5a3a';c.beginPath();c.ellipse(8,-6,5,3.5,.3,0,7);c.fill();c.save();c.globalCompositeOperation='lighter';glow(c,8,-6,12,'rgba(255,80,40,.8)');c.restore();
 c.restore();
 if(f.stagT>0){c.fillStyle='#ffe14d';for(let i=0;i<3;i++){const a=t*4+i*2.1;c.save();c.translate(60+Math.cos(a)*26,-110+Math.sin(a)*8);c.beginPath();for(let j=0;j<10;j++){const r=j%2?3:7;c.lineTo(Math.cos(j*.628)*r,Math.sin(j*.628)*r)}c.fill();c.restore()}}
 c.restore()}
function drawGhost(c,f,t){c.save();c.translate(f.x,f.y-26+Math.sin(t*4)*5);c.scale(f.face,1);c.globalAlpha*=.85;
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-4,40,'rgba(140,220,255,.7)');c.restore();
 c.beginPath();c.arc(0,-12,16,Math.PI,0);c.lineTo(16,6);for(let i=0;i<5;i++)c.quadraticCurveTo(12-i*7,14+Math.sin(t*8+i)*4,9-i*7,6);c.lineTo(-16,6);c.closePath();
 const g=c.createLinearGradient(0,-28,0,10);g.addColorStop(0,f.flash?'#fff':'#e8fbff');g.addColorStop(1,'rgba(140,210,255,.3)');c.fillStyle=g;c.fill();
 c.fillStyle='#24304a';c.beginPath();c.ellipse(3,-12,2.6,4,0,0,7);c.fill();c.beginPath();c.ellipse(10,-12,2.4,3.6,0,0,7);c.fill();c.beginPath();c.ellipse(7,-3,3,2,0,0,7);c.fill();c.restore()}
function drawDummy(c,f,t){c.save();c.translate(f.x,f.y);const w=f.hurt>0?Math.sin(t*50)*.15*f.hurt*8:0;c.rotate(w);c.strokeStyle=OL;c.lineWidth=2;
 c.fillStyle='#7a4a22';rr(c,-3,-62,6,62,2);c.fill();c.stroke();rr(c,-24,-46,48,6,2);c.fill();c.stroke();
 const g=c.createLinearGradient(-14,0,14,0);g.addColorStop(0,'#c9a55a');g.addColorStop(1,'#f0d58a');rr(c,-14,-48,28,30,8);c.fillStyle=g;c.fill();c.stroke();
 c.strokeStyle='#8a6a2a';c.beginPath();c.moveTo(-14,-30);c.lineTo(14,-30);c.moveTo(-14,-38);c.lineTo(14,-38);c.stroke();c.strokeStyle=OL;
 c.beginPath();c.arc(0,-62,13,0,7);c.fillStyle='#e8d3a0';c.fill();c.stroke();
 c.lineWidth=2;c.beginPath();c.moveTo(1,-66);c.lineTo(6,-61);c.moveTo(6,-66);c.lineTo(1,-61);c.moveTo(8,-66);c.lineTo(12,-62);c.moveTo(12,-66);c.lineTo(8,-62);c.stroke();
 c.fillStyle='#d64545';c.beginPath();c.arc(0,-33,5,0,7);c.fill();c.restore()}

// ================= ĐẠO CỤ CẢNH =================
function drawHouse(c,x,y,s,v,night){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2;
 const wall=['#f0dcb4','#e8cfa0','#f3e3c3'][v%3],roof=['#b5502f','#8a5a3a','#c47a2f'][v%3];
 c.fillStyle=wall;rr(c,-60,-70,120,70,4);c.fill();c.stroke();
 c.fillStyle='#7a4a22';for(const xx of [-60,-20,20,56])c.fillRect(xx,-70,4,70);c.fillRect(-60,-38,120,4);
 c.fillStyle=night?'#ffcf6a':'#7fb0d8';for(const xx of [-44,28]){rr(c,xx,-60,18,16,2);c.fill();c.stroke();c.strokeStyle='#7a4a22';c.beginPath();c.moveTo(xx+9,-60);c.lineTo(xx+9,-44);c.stroke();c.strokeStyle=OL}
 c.fillStyle='#5a3a22';rr(c,-10,-34,20,34,[8,8,0,0]);c.fill();c.stroke();
 const g=c.createLinearGradient(0,-120,0,-66);g.addColorStop(0,shade(roof,.15));g.addColorStop(1,shade(roof,-.25));
 c.beginPath();c.moveTo(-76,-64);c.lineTo(0,-122);c.lineTo(76,-64);c.closePath();c.fillStyle=g;c.fill();c.stroke();
 c.strokeStyle='rgba(0,0,0,.2)';for(let i=1;i<6;i++){c.beginPath();c.moveTo(-76+i*12,-64);c.lineTo(-76+i*12+ i*1.5,-64-i*9);c.stroke()}c.strokeStyle=OL;
 c.fillStyle='#8a6a5a';rr(c,28,-128,14,36,2);c.fill();c.stroke();c.restore()}
function drawTree(c,x,y,s,v,t){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2;
 c.fillStyle='#6b4423';c.beginPath();c.moveTo(-8,0);c.lineTo(-5,-60);c.lineTo(5,-60);c.lineTo(9,0);c.closePath();c.fill();c.stroke();
 const sway=Math.sin(t*1.2+x)*2;const cols=typeof REG!=='undefined'&&REG.tcol?REG.tcol[v%2]:v%2?['#3f8f3a','#5aae4a','#7cc95a']:['#2f7a3a','#4b9a48','#6dbb5a'];
 const blobs=[[-26,-70,24],[24,-72,24],[0,-96,30],[-14,-112,20],[16,-108,20]];
 for(const [bx,by,r] of blobs){c.beginPath();c.arc(bx+sway,by,r,0,7);c.fillStyle=cols[0];c.fill();c.stroke()}
 for(const [bx,by,r] of blobs){c.beginPath();c.arc(bx+sway-4,by-5,r*.75,0,7);c.fillStyle=cols[1];c.fill()}
 for(const [bx,by,r] of blobs){c.beginPath();c.arc(bx+sway-8,by-10,r*.35,0,7);c.fillStyle=cols[2];c.fill()}
 c.restore()}
function drawBigTree(c,x,y,t){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=2.5;
 c.fillStyle='#5a3a22';c.beginPath();c.moveTo(-22,0);c.quadraticCurveTo(-10,-60,-16,-120);c.lineTo(14,-120);c.quadraticCurveTo(8,-60,24,0);c.closePath();c.fill();c.stroke();
 const sway=Math.sin(t)*3;const B=[[-70,-140,44],[60,-140,46],[0,-180,58],[-40,-200,40],[44,-196,40],[0,-130,40]];
 for(const [bx,by,r] of B){c.beginPath();c.arc(bx+sway,by,r,0,7);c.fillStyle='#2f7a3a';c.fill();c.stroke()}
 for(const [bx,by,r] of B){c.beginPath();c.arc(bx+sway-6,by-8,r*.72,0,7);c.fillStyle='#4f9e44';c.fill()}
 c.fillStyle='#f6a6c1';for(let i=0;i<26;i++){c.beginPath();c.arc(-90+hash(i)*180+sway,-230+hash(i+9)*120,3,0,7);c.fill()}
 c.restore()}
function drawFence(c,x,y,n){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=2;c.fillStyle='#a8784a';for(let i=0;i<n;i++){rr(c,i*22,-26,6,26,2);c.fill();c.stroke()}c.fillRect(-2,-20,n*22,4);c.strokeRect(-2,-20,n*22,4);c.fillRect(-2,-10,n*22,4);c.strokeRect(-2,-10,n*22,4);c.restore()}
function drawLantern(c,x,y,night){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=2;c.fillStyle='#4a3020';rr(c,-2,-70,4,70,2);c.fill();c.stroke();c.fillRect(-2,-70,16,3);
 c.fillStyle=night?'#ffd36b':'#e8c98a';rr(c,8,-66,12,16,3);c.fill();c.stroke();c.restore()}
function drawWell(c,x,y,t,hint){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=2;
 c.fillStyle='#5a3a22';c.fillRect(-28,-70,5,60);c.fillRect(23,-70,5,60);c.strokeRect(-28,-70,5,60);c.strokeRect(23,-70,5,60);
 c.beginPath();c.moveTo(-38,-66);c.lineTo(0,-92);c.lineTo(38,-66);c.closePath();c.fillStyle='#a0442c';c.fill();c.stroke();
 c.strokeStyle='#3a2a1a';c.beginPath();c.moveTo(0,-70);c.lineTo(0,-40);c.stroke();c.strokeStyle=OL;c.fillStyle='#8a5a2b';rr(c,-5,-42,10,9,2);c.fill();c.stroke();
 c.fillStyle='#8f969e';c.beginPath();c.ellipse(0,-10,32,10,0,0,7);c.fill();c.stroke();c.fillStyle='#9ea6ae';rr(c,-32,-14,64,16,4);c.fill();c.stroke();
 c.strokeStyle='rgba(0,0,0,.25)';for(let i=0;i<4;i++){c.beginPath();c.moveTo(-24+i*16,-14);c.lineTo(-24+i*16,2);c.stroke()}
 c.fillStyle='#1f3a52';c.beginPath();c.ellipse(0,-14,26,6,0,0,7);c.fill();
 if(hint){c.save();c.globalCompositeOperation='lighter';glow(c,0,-14,30,'rgba(120,200,255,.8)',hint*(.5+.5*Math.sin(t*3)));c.restore()}
 c.restore()}
function drawStall(c,x,y,t){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=2;
 c.fillStyle='#7a4a22';c.fillRect(-60,-90,6,90);c.fillRect(54,-90,6,90);c.strokeRect(-60,-90,6,90);c.strokeRect(54,-90,6,90);
 for(let i=0;i<6;i++){c.fillStyle=i%2?'#f6f1e6':'#d64545';c.beginPath();c.moveTo(-70+i*23.3,-90);c.lineTo(-70+(i+1)*23.3,-90);c.lineTo(-70+(i+1)*23.3,-74);c.quadraticCurveTo(-70+(i+.5)*23.3,-66,-70+i*23.3,-74);c.closePath();c.fill();c.stroke()}
 c.fillStyle='#a8784a';rr(c,-62,-40,124,40,3);c.fill();c.stroke();
 const P=['#e63946','#4cc9f0','#8fe388','#ffd166'];for(let i=0;i<6;i++){c.fillStyle=P[i%4];c.beginPath();c.arc(-44+i*17,-48,6,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.fillRect(-46+i*17,-58,4,5)}
 c.restore()}
function drawBoard(c,x,y){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=2;c.fillStyle='#6b4423';c.fillRect(-26,-60,5,60);c.fillRect(21,-60,5,60);c.fillStyle='#a8784a';rr(c,-32,-70,64,40,3);c.fill();c.stroke();
 c.fillStyle='#f4ecd8';c.save();c.translate(-18,-62);c.rotate(-.08);c.fillRect(0,0,16,20);c.restore();c.fillRect(2,-64,18,14);c.fillStyle='#d64545';c.beginPath();c.arc(10,-64,2,0,7);c.fill();c.restore()}
function drawArch(c,x,y,label){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=2.5;c.fillStyle='#7a4a22';
 rr(c,-80,-170,14,170,3);c.fill();c.stroke();rr(c,66,-170,14,170,3);c.fill();c.stroke();
 c.fillStyle='#a0442c';rr(c,-96,-186,192,18,4);c.fill();c.stroke();c.fillStyle='#7a4a22';rr(c,-86,-160,172,10,3);c.fill();c.stroke();
 c.fillStyle='#f4ecd8';rr(c,-58,-150,116,28,4);c.fill();c.stroke();c.fillStyle='#3a2716';c.font='800 15px "Baloo 2",sans-serif';c.textAlign='center';c.fillText(label,0,-131);c.restore()}
function drawRock(c,x,y,s,col='#8f969e'){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2;c.beginPath();c.moveTo(-22,0);c.lineTo(-18,-16);c.lineTo(-4,-24);c.lineTo(14,-20);c.lineTo(22,0);c.closePath();const g=c.createLinearGradient(0,-24,0,0);g.addColorStop(0,shade(col,.25));g.addColorStop(1,shade(col,-.2));c.fillStyle=g;c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.moveTo(-14,-14);c.lineTo(-4,-20);c.lineTo(2,-16);c.closePath();c.fill();c.restore()}
function drawBush(c,x,y,s,col='#3f8f3a'){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2;for(const [bx,by,r] of [[-16,-10,14],[0,-18,18],[18,-10,13]]){c.beginPath();c.arc(bx,by,r,0,7);c.fillStyle=col;c.fill();c.stroke()}for(const [bx,by,r] of [[-18,-14,8],[-2,-24,10],[16,-14,7]]){c.beginPath();c.arc(bx,by,r,0,7);c.fillStyle=shade(col,.2);c.fill()}c.restore()}
function drawFlowers(c,x,y,v){const P=['#ff6b8a','#ffd166','#ffffff','#b48cff'];c.save();c.translate(x,y);for(let i=0;i<5;i++){const fx=(hash(v+i)-.5)*30,fy=-(hash(v+i*3))*8;c.strokeStyle='#3f8f3a';c.lineWidth=1.5;c.beginPath();c.moveTo(fx,fy);c.lineTo(fx,fy-8);c.stroke();c.fillStyle=P[(v+i)%4];c.beginPath();c.arc(fx,fy-9,3,0,7);c.fill();c.fillStyle='#ffd166';c.beginPath();c.arc(fx,fy-9,1.2,0,7);c.fill()}c.restore()}
function drawPillar(c,x,y,s,broken){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2;const h=broken?70:120;const g=c.createLinearGradient(-14,0,14,0);g.addColorStop(0,'#9aa1a8');g.addColorStop(.5,'#d4d8dc');g.addColorStop(1,'#8a9198');
 c.fillStyle=g;c.beginPath();c.moveTo(-14,0);c.lineTo(-14,-h);if(broken){c.lineTo(-4,-h-8);c.lineTo(4,-h+4);c.lineTo(14,-h-4)}else c.lineTo(14,-h);c.lineTo(14,0);c.closePath();c.fill();c.stroke();c.fillStyle='#b8bec4';rr(c,-20,-8,40,8,2);c.fill();c.stroke();
 c.strokeStyle='rgba(0,0,0,.15)';for(let i=-8;i<=8;i+=8){c.beginPath();c.moveTo(i,-6);c.lineTo(i,-h+4);c.stroke()}c.fillStyle='#4f9e44';c.beginPath();c.ellipse(-8,-h*.4,6,14,.3,0,7);c.fill();c.restore()}
function drawBones(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#e8e0cc';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-16,-2);c.lineTo(10,-8);c.moveTo(-6,-10);c.lineTo(14,0);c.stroke();c.fillStyle='#efe8d6';c.strokeStyle=OL;c.lineWidth=2;c.beginPath();c.arc(-18,-10,8,0,7);c.fill();c.stroke();c.fillStyle=OL;c.beginPath();c.arc(-15,-11,1.8,0,7);c.fill();c.restore()}
function drawSpikes(c,x,y){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=2;c.fillStyle='#6b4423';for(let i=0;i<4;i++){c.save();c.translate(i*16-24,0);c.rotate(-.3+i*.18);c.beginPath();c.moveTo(-4,0);c.lineTo(0,-46);c.lineTo(4,0);c.closePath();c.fill();c.stroke();c.restore()}c.restore()}
function drawSign(c,x,y,txt){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=2;c.fillStyle='#6b4423';rr(c,-3,-60,6,60,2);c.fill();c.stroke();c.fillStyle='#c9a06a';c.beginPath();c.moveTo(-36,-64);c.lineTo(30,-64);c.lineTo(40,-52);c.lineTo(30,-40);c.lineTo(-36,-40);c.closePath();c.fill();c.stroke();c.fillStyle='#8a1f1f';c.font='800 12px "Baloo 2",sans-serif';c.textAlign='center';c.fillText(txt,0,-47);c.restore()}
function drawStone(c,x,y,t,a,taken){if(a<=0)return;c.save();c.translate(x,y);c.globalAlpha*=a;c.strokeStyle=OL;c.lineWidth=2;
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-34,60,'rgba(255,190,90,.8)',.5+.3*Math.sin(t*3));c.restore();
 const g=c.createLinearGradient(-16,0,16,0);g.addColorStop(0,'#6d7580');g.addColorStop(1,'#a8b0ba');c.beginPath();c.moveTo(-16,0);c.lineTo(-14,-58);c.quadraticCurveTo(0,-70,14,-58);c.lineTo(16,0);c.closePath();c.fillStyle=g;c.fill();c.stroke();
 c.strokeStyle=taken?'#ffe9a8':'#ffb347';c.lineWidth=2.5;c.shadowColor='#ffb347';c.shadowBlur=10;c.beginPath();c.arc(0,-34,8,0,7);c.moveTo(0,-48);c.lineTo(0,-20);c.moveTo(-10,-34);c.lineTo(10,-34);c.stroke();c.restore()}
// Cổng Lớn
function drawGate(c,x,y,t,open,sealT){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=3;
 // cổng xoáy
 c.save();c.beginPath();c.ellipse(0,-120,78,118,0,0,7);c.clip();
 const g=c.createRadialGradient(0,-120,4,0,-120,120);if(open){g.addColorStop(0,'#ffffff');g.addColorStop(.25,'#ffe7a3');g.addColorStop(.6,'#ff8a5c');g.addColorStop(1,'#5b2a86')}else{g.addColorStop(0,'#4a3a6a');g.addColorStop(1,'#140c24')}
 c.fillStyle=g;c.fillRect(-90,-250,180,260);
 c.globalCompositeOperation='lighter';c.lineWidth=3;for(let i=0;i<9;i++){const r=14+i*12,a=t*(open?2.4:.5)*(i%2?1:-1)+i;c.strokeStyle=open?`rgba(255,${200-i*12},${140-i*8},.35)`:'rgba(140,100,220,.18)';c.beginPath();c.ellipse(0,-120,r*.66,r,0,a,a+4);c.stroke()}
 c.restore();
 // khung đá
 const sg=c.createLinearGradient(-110,0,110,0);sg.addColorStop(0,'#5a5f6a');sg.addColorStop(.5,'#9aa1ac');sg.addColorStop(1,'#4a4f5a');
 c.fillStyle=sg;c.beginPath();c.ellipse(0,-120,96,136,0,0,7);c.ellipse(0,-120,78,118,0,0,7,true);c.fill('evenodd');c.stroke();c.beginPath();c.ellipse(0,-120,78,118,0,0,7);c.stroke();
 for(let i=0;i<12;i++){const a=-Math.PI/2+i*Math.PI/6;const rx=Math.cos(a)*87,ry=-120+Math.sin(a)*127;c.save();c.translate(rx,ry);c.rotate(a);c.fillStyle=open?'#ffd166':'#8a7ac0';c.shadowColor=c.fillStyle;c.shadowBlur=open?14:6;rr(c,-3,-6,6,12,2);c.fill();c.restore()}
 c.fillStyle='#6a707b';rr(c,-120,-14,240,16,4);c.fill();c.stroke();rr(c,-110,-262,220,18,5);c.fill();c.stroke();
 c.fillStyle='#ffd166';c.font='800 13px "Baloo 2",sans-serif';c.textAlign='center';c.fillText('CỔNG LỚN',0,-248);
 if(!open){c.strokeStyle='#5a5f6a';c.lineWidth=5;for(const s of [-1,1]){c.beginPath();for(let i=0;i<=10;i++){const px=s*-80+s*i*16,py=-200+i*14+Math.sin(i*.9)*4;i?c.lineTo(px,py):c.moveTo(px,py)}c.stroke()}
  c.fillStyle='#3a2f5a';c.strokeStyle='#b9a3ff';c.lineWidth=2;c.shadowColor='#b9a3ff';c.shadowBlur=12;c.beginPath();c.arc(0,-130,18,0,7);c.fill();c.stroke();c.fillStyle='#d8ccff';c.font='800 16px "Baloo 2",sans-serif';c.fillText('?',0,-124)}
 c.restore()}

// ================= BIỂU TƯỢNG KỸ NĂNG =================
function drawPortrait(c,look,size,t=0,sex,eq){if(!LOOK[look]&&!CLASSES[look]){c.clearRect(0,0,c.canvas.width,c.canvas.height);c.save();c.globalCompositeOperation='lighter';glow(c,size/2,size/2,size*.45,'rgba(150,220,255,1)');glow(c,size/2,size/2,size*.2,'rgba(255,255,255,1)');c.restore();return}c.save();c.setTransform(1,0,0,1,0,0);const W2=c.canvas.width,H2=c.canvas.height;c.clearRect(0,0,W2,H2);const s=W2/58;
 c.save();c.globalCompositeOperation='lighter';glow(c,W2*.55,H2*.38,W2*.5,'rgba(255,230,180,1)',.18);c.restore();
 c.translate(W2*.46,H2*1.3);drawChar(c,look,{x:0,y:0,face:1,t,sc:s*.84,fem:sex==='f',eq:eq||undefined});c.restore()}

// ===== đồ tân thủ: áo vải, đầu trần =====
function novTunic(c,F,L){c.strokeStyle=F(shade(L.body,-.3));c.lineWidth=1;c.beginPath();c.moveTo(-3,-37);c.lineTo(0,-30);c.lineTo(3,-37);c.moveTo(-9,-28);c.lineTo(-8,-22);c.moveTo(9,-29);c.lineTo(8,-23);c.stroke();
 c.fillStyle=F('#a88a62');rr(c,5,-30,6,5,1);c.fill();c.strokeStyle=F(shade(L.body,-.35));c.setLineDash([1.6,1.4]);rr(c,5,-30,6,5,1);c.stroke();c.setLineDash([]);
 c.strokeStyle=F('#e9dcc0');c.lineWidth=1.1;c.beginPath();c.moveTo(-2,-35);c.lineTo(2,-33);c.moveTo(-2,-33);c.lineTo(2,-35);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5}
function novHead(c,L,F,o,t,hx,hy,R,ec,fem,k0,skull,noBand){const hc=fem?(FEMHAIR[k0]||L.hair):L.hair;
 skull();faceShade(c,hx,hy,R,hy-3,.3);eyes(c,o,t,hx,hy,ec,k0==='barb'?'a':'n',fem);
 if(k0==='barb'&&!fem){cel(c,F,L.beard,()=>{c.moveTo(hx-3,hy+5);c.quadraticCurveTo(hx+9,hy+8,hx+19,hy+3);c.quadraticCurveTo(hx+17,hy+15,hx+10,hy+19);c.quadraticCurveTo(hx-3,hy+15,hx-3,hy+5);c.closePath()},1.4,-1.4)}else{mouth(c,o,hx,hy,fem);blush(c,hx,hy)}
 if(fem){ // tóc nữ: mái tròn phủ kín đỉnh đầu, mái lượn che trán, lọn tóc mai rủ trước tai (không lộ tóc ngắn kiểu nam)
  cel(c,F,hc,()=>{c.moveTo(hx-R-3,hy+12);c.quadraticCurveTo(hx-R-5,hy-R-4,hx-1,hy-R-4);c.quadraticCurveTo(hx+R+4,hy-R-3,hx+R+2,hy-1);
   c.quadraticCurveTo(hx+14,hy-8,hx+9,hy-6);c.quadraticCurveTo(hx+5,hy-10,hx-1,hy-6);c.quadraticCurveTo(hx-5,hy-2,hx-7,hy+4);
   c.quadraticCurveTo(hx-5,hy+12,hx-4,hy+19);c.quadraticCurveTo(hx-9,hy+20,hx-11,hy+14);c.quadraticCurveTo(hx-14,hy+16,hx-R-3,hy+12);c.closePath()},2.6,-2.2,[hx+4,hy-12,6,2.8]);
  c.strokeStyle=F(shade(hc,-.3));c.lineWidth=1.1;c.beginPath();c.moveTo(hx+2,hy-R-2);c.quadraticCurveTo(hx+8,hy-12,hx+10,hy-7);c.moveTo(hx-6,hy-R);c.quadraticCurveTo(hx-4,hy-8,hx-7,hy+2);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;if(fhLong(k0))hairFrontN(c,k0,L,F,t,hx,hy)}
 else{cel(c,F,hc,()=>{c.moveTo(hx-R-1,hy+6);c.quadraticCurveTo(hx-R-3,hy-R-2,hx-2,hy-R-3);c.quadraticCurveTo(hx+R+3,hy-R-2,hx+R+1,hy-3);c.lineTo(hx+15,hy-6);c.lineTo(hx+11,hy-3);c.lineTo(hx+8,hy-8);c.lineTo(hx+3,hy-4);c.lineTo(hx-1,hy-9);c.quadraticCurveTo(hx-8,hy-3,hx-10,hy+4);c.quadraticCurveTo(hx-13,hy+9,hx-R-1,hy+6);c.closePath()},2.4,-2,[hx+5,hy-12,5,2.6]);}
 if(!fem){c.beginPath();c.moveTo(hx-4,hy-R-2);c.quadraticCurveTo(hx+2,hy-R-12+Math.sin(t*3),hx+8,hy-R-5);c.stroke()}
 if(!noBand){c.fillStyle=F('#c9a36a');rr(c,hx-R,hy-9,R*2-2,3.6,1.5);c.fill();c.stroke()}}

// ===== THẦN THOẠI & ĐỘC NHẤT: cánh, vòng ấn, vương miện, phù văn =====
function wingShape(c,F,st,col,c2,t,big){const S=big?1.25:1;
 switch(st){
 case 'feather':case 'angel':case 'night':{
  cel(c,F,col,()=>{c.moveTo(0,0);c.bezierCurveTo(10*S,-30*S,34*S,-52*S,52*S,-50*S);c.quadraticCurveTo(48*S,-36*S,40*S,-30*S);c.quadraticCurveTo(46*S,-24*S,42*S,-17*S);c.quadraticCurveTo(34*S,-14*S,32*S,-8*S);c.quadraticCurveTo(24*S,-6*S,20*S,0);c.quadraticCurveTo(12*S,2*S,0,8);c.closePath()},2,-2,[30*S,-38*S,6,3,-.6]);
  cel(c,F,c2,()=>{c.moveTo(2,0);c.bezierCurveTo(10*S,-20*S,24*S,-34*S,36*S,-36*S);c.quadraticCurveTo(30*S,-26*S,26*S,-22*S);c.quadraticCurveTo(28*S,-16*S,22*S,-12*S);c.quadraticCurveTo(14*S,-6*S,2,6);c.closePath()},1.4,-1.4);
  c.strokeStyle=F(shade(col,-.25));c.lineWidth=1;for(let i=0;i<4;i++){c.beginPath();c.moveTo(8+i*6,-4-i*7);c.quadraticCurveTo(20+i*7,-12-i*8,30+i*6,-14-i*9);c.stroke()}c.strokeStyle=OL;c.lineWidth=1.5;
  if(st==='night'){c.fillStyle='#ffffff';for(let i=0;i<7;i++){const a=hash(i)*.9,rr2=12+hash(i+9)*34;c.globalAlpha=.4+.6*Math.abs(Math.sin(t*3+i));c.fillRect(rr2*Math.cos(-a)+4,-rr2*Math.sin(a)*1.1,1.6,1.6)}c.globalAlpha=1}break}
 case 'leaf':for(let i=0;i<4;i++){c.save();c.rotate(-.35-i*.32);cel(c,F,i%2?c2:col,()=>{c.moveTo(0,0);c.quadraticCurveTo(24,-12,62-i*5,0);c.quadraticCurveTo(24,12,0,0);c.closePath()},1.2,-1.2,[26,-3,4,1.6]);c.strokeStyle=F(shade(col,-.35));c.lineWidth=.9;c.beginPath();c.moveTo(2,0);c.lineTo(58-i*5,0);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;c.restore()}break;
 case 'dragon':cel(c,F,c2,()=>{c.moveTo(0,0);c.lineTo(10,-34);c.lineTo(48,-46);c.quadraticCurveTo(44,-30,46,-20);c.quadraticCurveTo(36,-22,32,-10);c.quadraticCurveTo(22,-14,18,-2);c.quadraticCurveTo(10,-4,0,8);c.closePath()},1.6,-1.6,[30,-30,5,3]);
  c.strokeStyle=F(col);c.lineWidth=3.2;c.beginPath();c.moveTo(0,2);c.lineTo(10,-34);c.lineTo(48,-46);c.moveTo(10,-34);c.lineTo(46,-20);c.moveTo(10,-34);c.lineTo(32,-10);c.moveTo(10,-34);c.lineTo(18,-2);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;
  cel(c,F,'#f4e3c0',()=>{c.moveTo(8,-34);c.lineTo(4,-44);c.lineTo(13,-36);c.closePath()},.6,-.6);break;
 case 'shadow':cel(c,F,col,()=>{c.moveTo(0,0);c.quadraticCurveTo(12,-34,46,-48);c.lineTo(38,-36);c.lineTo(50,-32);c.lineTo(36,-24);c.lineTo(46,-16);c.lineTo(30,-14);c.lineTo(36,-4);c.lineTo(18,-6);c.lineTo(20,4);c.lineTo(0,8);c.closePath()},1.6,-1.6,[28,-30,5,3]);
  c.strokeStyle=c2;c.lineWidth=1.6;c.globalAlpha=.85;c.beginPath();c.moveTo(4,-2);c.quadraticCurveTo(14,-30,44,-46);c.stroke();c.globalAlpha=1;c.strokeStyle=OL;c.lineWidth=1.5;break;
 case 'crystal':for(let i=0;i<4;i++){c.save();c.rotate(-.3-i*.34);const l=58-i*6;cel(c,F,i%2?c2:col,()=>{c.moveTo(2,0);c.lineTo(l*.5,-8);c.lineTo(l,0);c.lineTo(l*.5,8);c.closePath()},1,-1,[l*.55,-2,3,1.4]);c.restore()}break}}
function backGear(c,F,k,r,t,mv,o,bob,st,col,c2){
 const fl=Math.sin(t*(mv?9:3.2))*(mv?.22:.12)+(o.atk?.15:0);
 c.save();c.translate(-3,-34+bob);
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-14,70,r===6?'rgba(120,130,255,.8)':col,.32);c.restore();
 if(r===6){// áo choàng đêm dài phía sau
  const sw=Math.sin(t*2.4)*3+(mv?6:0);c.save();cel(c,F,'#1c1f4a',()=>{c.moveTo(-10,-2);c.quadraticCurveTo(-30-sw,18,-38-sw*1.4,40-bob);c.quadraticCurveTo(-20,46-bob,-6,40-bob);c.quadraticCurveTo(4,30,10,-2);c.closePath()},2,-2,[-18,14,4,8]);
  c.fillStyle='#fff';for(let i=0;i<10;i++){c.globalAlpha=.35+.65*Math.abs(Math.sin(t*2.6+i*1.7));c.fillRect(-30+hash(i)*30-sw*hash(i+3),4+hash(i+5)*34,1.7,1.7)}c.globalAlpha=1;
  c.strokeStyle='#ffd166';c.lineWidth=1.4;c.beginPath();c.moveTo(-38-sw*1.4,40-bob);c.quadraticCurveTo(-20,46-bob,-6,40-bob);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;c.restore()}
 const big=st==='angel'||r===6;
 const WS=r===6?1.2:1.3;
 // nhìn nghiêng 3/4: cả hai cánh mọc từ lưng, xòe về phía sau. Cánh xa nằm cao hơn, ngắn lại và tối hơn
 c.save();c.translate(1,-5);c.scale(-1,1);c.rotate(-.5-fl*.7);c.scale(.6*WS,.88*WS);wingShape(c,F,st,lerpC(col,'#000000',.25),lerpC(c2,'#000000',.2),t,big);c.restore();
 c.save();c.translate(-6,0);c.scale(-1,1);c.rotate(-.14-fl);c.scale(.86*WS,WS);wingShape(c,F,st,col,c2,t,big);c.restore();
 c.restore()}
function headGear(c,F,k,r,t,bob,E){const M=[0,E&&E.tint||MYTH[k][1],E&&E.c2||MYTH[k][2]];const hx=2,hy=-51*1.16-36*.16-14+Math.sin(t*2.2)*2;
 c.save();c.translate(hx,hy-14);if(r===6){uqHead(c,F,k,t);c.restore();return}
 if(!SILB)silGlow(c,'hg|'+k+'|'+r,c2=>{c2.translate(-hx,-(hy-14));headGear(c2,F,k,r,t,bob,E)},r===5?M[1]:'#ffdc8c',.7,t);
 if(r===5){
  c.strokeStyle=M[1];c.lineWidth=2.6;c.shadowColor=M[1];c.shadowBlur=10;c.beginPath();c.ellipse(0,0,20,5.5,0,0,7);c.stroke();c.shadowBlur=0;
  for(let i=0;i<6;i++){const a=t*1.4+i*Math.PI/3;const x=Math.cos(a)*20,y=Math.sin(a)*5.5;if(Math.sin(a)<-.2)continue;c.save();c.translate(x,y-3);c.fillStyle=M[2];c.strokeStyle=OL;c.lineWidth=1;c.beginPath();c.moveTo(0,-5);c.lineTo(3,0);c.lineTo(0,5);c.lineTo(-3,0);c.closePath();c.fill();c.stroke();c.restore()}}
 else{// vương miện người thức tỉnh đầu tiên
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<8;i++){c.save();c.rotate(i*Math.PI/4+t*.4);const g=c.createLinearGradient(0,0,0,-46);g.addColorStop(0,'rgba(255,230,150,.55)');g.addColorStop(1,'rgba(255,230,150,0)');c.fillStyle=g;c.beginPath();c.moveTo(-3,0);c.lineTo(0,-46);c.lineTo(3,0);c.fill();c.restore()}c.restore();
  cel(c,F,'#ffd34d',()=>{c.moveTo(-16,6);c.lineTo(-17,-6);c.lineTo(-10,0);c.lineTo(-6,-12);c.lineTo(0,-2);c.lineTo(6,-12);c.lineTo(10,0);c.lineTo(17,-6);c.lineTo(16,6);c.quadraticCurveTo(0,9,-16,6);c.closePath()},1.6,-1.6,[6,-4,3,2]);
  const GC=['#ff4d6d','#ffa94d','#ffe14d','#5fe38a','#4fb0ff','#7a6bff','#e05bff'];
  for(let i=0;i<7;i++){const a=t*1.1+i*Math.PI*2/7;const x=Math.cos(a)*27,y=Math.sin(a)*8-2;c.save();c.globalCompositeOperation='lighter';glow(c,x,y,8,GC[i],.8);c.restore();cel(c,F,GC[i],()=>c.arc(x,y,2.7,0,7),.6,-.6,[x+.6,y-.8,.9,.7])}
  for(const [x,col] of [[-10,'#ff4d6d'],[0,'#4fb0ff'],[10,'#5fe38a']])cel(c,F,col,()=>c.arc(x,2.5,2,0,7),.5,-.5)}
 c.restore()}
function weaponGear(c,k,r,t,o,E){const M=[0,E&&E.tint||MYTH[k][1],E&&E.c2||MYTH[k][2]];const cx=16,cy=-40;if(r===6)return uqWeapon(c,k,t,cx,cy);c.save();
 if(r===5){for(let i=0;i<3;i++){const a=t*2.4+i*2.094;const x=cx+Math.cos(a)*28,y=cy+Math.sin(a)*12;c.save();c.globalCompositeOperation='lighter';glow(c,x,y,12,M[1],.9);c.restore();
   c.save();c.translate(x,y);c.rotate(a*2);c.fillStyle=M[2];c.strokeStyle=OL;c.lineWidth=1.1;c.beginPath();c.moveTo(0,-6);c.lineTo(2.6,0);c.lineTo(0,6);c.lineTo(-2.6,0);c.closePath();c.fill();c.stroke();c.fillStyle=M[1];c.fillRect(-.8,-2,1.6,4);c.restore()}}
 else{const hue=(t*90)%360;c.save();c.globalCompositeOperation='lighter';c.restore();
  const a=t*1.6,x=cx+Math.cos(a)*30,y=cy+Math.sin(a)*13;c.save();c.translate(x,y);c.rotate(t*3);c.save();c.globalCompositeOperation='lighter';glow(c,0,0,18,'rgba(255,220,140,1)');c.restore();
  c.fillStyle='#ffd34d';c.strokeStyle=OL;c.lineWidth=1.1;c.beginPath();for(let i=0;i<16;i++){const rr2=i%2?5:9,an=i*Math.PI/8;c.lineTo(Math.cos(an)*rr2,Math.sin(an)*rr2)}c.closePath();c.fill();c.stroke();c.fillStyle='#fff6d0';c.beginPath();c.arc(0,0,3.6,0,7);c.fill();c.stroke();c.restore();
  for(let i=0;i<5;i++){const b=a-.25-i*.18,px=cx+Math.cos(b)*30,py=cy+Math.sin(b)*13;c.fillStyle=`hsla(${(hue+i*40)%360},100%,75%,${.6-i*.1})`;c.beginPath();c.arc(px,py,2.6-i*.35,0,7);c.fill()}}
 c.restore()}

// giáp vai cao cấp: nhiều lớp, viền kim loại, đá quý; Huyền thoại có gai/cánh trang trí, Thần thoại & Độc nhất có phù văn phát sáng
function pauldronHi(c,k,L,F,x,y,r,tint){const front=x>0;const base=L.pad||L.body2,plate=L.body,trim=r>=4?'#ffd34d':L.trim;const R0=(k==='rogue'||k==='archer'||k==='mage'?10:12)+(r-3)*.8;
 c.save();c.translate(x,y);
 if(r>=4){const sp=r>=5?1.25:1;for(const [a,l] of [[-2.2,13],[-1.75,16],[-1.3,12]]){c.save();c.rotate(a+(front?0:-.15));cel(c,F,r>=5?tint:trim,()=>{c.moveTo(R0*.55,-2.4);c.lineTo(R0*.55+l*sp,0);c.lineTo(R0*.55,2.4);c.closePath()},.8,-.8,[R0*.6+4,-.5,2,.8]);c.restore()}}
 cel(c,F,base,()=>{c.moveTo(-R0-1,4);c.quadraticCurveTo(-R0-3,-R0-1,0,-R0-1);c.quadraticCurveTo(R0+3,-R0-1,R0+1,4);c.quadraticCurveTo(0,8,-R0-1,4);c.closePath()},2.2,-2.2,[R0*.3,-R0*.5,R0*.4,R0*.25,-.3]);
 cel(c,F,plate,()=>{c.moveTo(-R0+1,5);c.quadraticCurveTo(-R0,-R0*.45,0,-R0*.55);c.quadraticCurveTo(R0,-R0*.45,R0-1,5);c.quadraticCurveTo(0,9,-R0+1,5);c.closePath()},1.6,-1.6,[R0*.3,-R0*.2,R0*.3,R0*.16]);
 cel(c,F,plate,()=>{c.moveTo(-R0+3,8);c.quadraticCurveTo(0,4,R0-3,8);c.quadraticCurveTo(0,12,-R0+3,8);c.closePath()},1,-1);
 c.strokeStyle=F(trim);c.lineWidth=1.8;c.beginPath();c.moveTo(-R0,3.5);c.quadraticCurveTo(0,7.5,R0,3.5);c.moveTo(-R0+2,-R0*.6);c.quadraticCurveTo(0,-R0*1.05,R0-2,-R0*.6);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;
 c.fillStyle=F(shade(trim,.3));for(const [px,py] of [[-R0+3,2],[R0-3,2],[0,-R0*.85]]){c.beginPath();c.arc(px,py,1.1,0,7);c.fill()}
 const gc=r>=6?UNQ[k].c2:(tint||'#ffd166');if(r>=5){c.save();c.globalCompositeOperation='lighter';glow(c,0,-1,14+Math.sin(performance.now()/300)*2,gc,.7);c.restore()}
 cel(c,F,gc,()=>{c.moveTo(0,-5.2);c.lineTo(3.6,-1);c.lineTo(0,3.2);c.lineTo(-3.6,-1);c.closePath()},.7,-.7,[.6,-2.6,1,.9]);
 if(r>=5){c.strokeStyle=r>=6?'rgba(255,200,250,.9)':'rgba(255,255,255,.75)';c.lineWidth=.8;c.beginPath();c.arc(0,-1,6.5,0,7);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5}
 c.restore()}

// rương báu (gỗ viền vàng) và Rương Ấn cổ (đá, phù văn tím)
function drawChest(c,x,y,t,open,seal){c.save();c.translate(x,y);c.lineJoin='round';c.strokeStyle=OL;c.lineWidth=2;const F=v=>v;const S2=1.25;c.scale(S2,S2);c.lineWidth=2/S2;
 c.fillStyle='rgba(20,20,40,.3)';c.beginPath();c.ellipse(0,0,22,6,0,0,7);c.fill();
 if(!open){c.save();c.globalCompositeOperation='lighter';glow(c,0,-16,40+Math.sin(t*3)*4,seal?'rgba(200,120,255,1)':'rgba(255,210,110,1)',.4);c.restore()}
 const body=seal?'#5a5f73':'#9a5a2a',band=seal?'#b98bff':'#ffcf4a';
 cel(c,F,body,()=>rr(c,-18,-20,36,20,3),2,-2,[8,-14,5,3]);
 c.fillStyle=band;c.fillRect(-18,-12,36,3);c.strokeRect(-18,-12,36,3);for(const bx of [-13,13]){c.fillRect(bx-2,-20,4,20);c.strokeRect(bx-2,-20,4,20)}
 if(open){cel(c,F,shade(body,-.2).startsWith('rgb')?body:body,()=>{c.moveTo(-18,-20);c.lineTo(18,-20);c.lineTo(16,-36);c.lineTo(-16,-36);c.closePath()},1,-1);c.fillStyle='#1a0e08';c.fillRect(-16,-21,32,3)}
 else{cel(c,F,body,()=>{c.moveTo(-19,-20);c.quadraticCurveTo(-19,-34,0,-34);c.quadraticCurveTo(19,-34,19,-20);c.closePath()},2,-2,[8,-30,5,2.5]);c.fillStyle=band;for(const bx of [-13,13]){c.beginPath();c.moveTo(bx-2,-20);c.lineTo(bx-2,-31);c.lineTo(bx+2,-32);c.lineTo(bx+2,-20);c.closePath();c.fill();c.stroke()}
  cel(c,F,band,()=>rr(c,-4,-24,8,9,2),1,-1);c.fillStyle='#2a1408';c.fillRect(-1,-21,2,4)}
 if(seal){c.save();c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(210,160,255,${.5+.5*Math.sin(t*3)})`;c.lineWidth=1.4;c.beginPath();c.arc(0,-8,5,0,7);c.moveTo(-5,-8);c.lineTo(5,-8);c.moveTo(0,-13);c.lineTo(0,-3);c.stroke();c.restore()}
 if(!open&&Math.sin(t*2+x)>.96){c.fillStyle='#fff';c.save();c.translate(10,-30);c.rotate(t);c.fillRect(-3,-.7,6,1.4);c.fillRect(-.7,-3,1.4,6);c.restore()}
 c.restore()}

// ===== ĐỘC NHẤT: mỗi nghề một bộ riêng =====
const LG=(c,f)=>{c.save();c.globalCompositeOperation='lighter';f();c.restore()};
function bladeP(c,l,w){c.beginPath();c.moveTo(-w,0);c.lineTo(-w,-l);c.lineTo(0,-l-w*2.2);c.lineTo(w,-l);c.lineTo(w,0);c.closePath()}
function flower(c,x,y,r,col,core){c.fillStyle=col;for(let i=0;i<5;i++){const a=i*1.2566;c.beginPath();c.ellipse(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6,r*.55,r*.38,a,0,7);c.fill()}c.fillStyle=core;c.beginPath();c.arc(x,y,r*.3,0,7);c.fill()}
const UQC={"swords": "#ff3050", "spirit": "#28e68c", "tails": "#38c8ff", "eclipse": "#ffbe3c", "sakura": "#ff8cc8", "aurora": "#7a6bff", "minh": "#5cff86", "longviem": "#ff6a2a"};
function uqBack(c,F,k,t,mv,o,bob){const U=UNQ[k];if(!SILB){c.save();c.translate(0,bob);silGlow(c,'uqb|'+U.st+'|'+(mv?1:0),c2=>uqBack(c2,F,k,t,mv,o,0),UQC[U.st]||'#ffd166',.75,t);c.restore()}c.save();c.translate(-4,-34+bob);c.rotate(-.12);c.scale(.78,1);c.translate(-4,0);
 switch(U.st){
 case 'swords':{const R0=38;for(let i=0;i<6;i++){const a=-Math.PI*.95+i*Math.PI*.19+Math.sin(t*1.5+i)*.04;c.save();c.translate(Math.cos(a)*10,-8+Math.sin(a)*6);c.rotate(a+Math.PI/2);c.translate(0,-14);
   c.fillStyle=F('#e9eef5');c.strokeStyle=OL;c.lineWidth=1.3;bladeP(c,30,3);c.fill();c.stroke();c.strokeStyle=F('#d8203e');c.lineWidth=1;c.beginPath();c.moveTo(0,-2);c.lineTo(0,-28);c.stroke();
   c.fillStyle=F('#d8203e');c.strokeStyle=OL;c.lineWidth=1.3;rr(c,-7,-1,14,4,1.5);c.fill();c.stroke();c.fillStyle=F('#5a1020');c.fillRect(-1.8,3,3.6,8);c.restore()}
  LG(c,()=>{for(let i=0;i<6;i++){const a=-Math.PI*.95+i*Math.PI*.19;glow(c,Math.cos(a)*44,-8+Math.sin(a)*34,10,'rgba(255,60,90,1)',.6)}});break}
 case 'spirit':{const a=.5+.15*Math.sin(t*2);c.save();c.globalAlpha*=a;c.translate(-18,-22+Math.sin(t*1.6)*2);c.scale(1.15,1.15);
   const g=c.createLinearGradient(0,-36,0,26);g.addColorStop(0,'#b8ffd8');g.addColorStop(1,'rgba(31,191,116,.1)');c.fillStyle=g;c.strokeStyle='rgba(180,255,220,.9)';c.lineWidth=1.6;
   c.beginPath();c.moveTo(-22,16);c.quadraticCurveTo(-30,-6,-20,-18);c.lineTo(-24,-38);c.lineTo(-10,-24);c.quadraticCurveTo(0,-28,10,-24);c.lineTo(22,-38);c.lineTo(20,-16);c.quadraticCurveTo(30,-4,26,8);c.quadraticCurveTo(34,16,30,22);c.quadraticCurveTo(14,24,8,18);c.quadraticCurveTo(-4,26,-22,16);c.closePath();c.fill();c.stroke();
   LG(c,()=>{glow(c,-6,-8,8,'rgba(200,255,120,1)');glow(c,12,-8,8,'rgba(200,255,120,1)')});c.fillStyle='#f4ffcf';c.beginPath();c.ellipse(-6,-8,3,1.6,-.3,0,7);c.ellipse(12,-8,3,1.6,.3,0,7);c.fill();c.restore();
  for(let i=0;i<4;i++){const p=(t*.6+i/4)%1;LG(c,()=>glow(c,-30+i*12+Math.sin(t*3+i)*4,10-p*50,7*(1-p),'rgba(80,255,160,1)',.9))}break}
 case 'tails':{for(let i=0;i<9;i++){const a=-2.9+i*.24+Math.sin(t*2.2+i*.7)*.08;c.save();c.translate(2,20);c.rotate(a);const L2=48+(i%2)*6;
   const g=c.createLinearGradient(0,0,L2,0);g.addColorStop(0,'#ffffff');g.addColorStop(.7,'#e8f4ff');g.addColorStop(1,'#38c8ff');c.fillStyle=F(g);c.strokeStyle=OL;c.lineWidth=1.3;
   c.beginPath();c.moveTo(0,-3);c.quadraticCurveTo(L2*.5,-12,L2,-2+Math.sin(t*3+i)*2);c.quadraticCurveTo(L2*.55,10,0,3);c.closePath();c.fill();c.stroke();c.restore()}
  break}
 case 'eclipse':{const cx=-4,cy=-22,Rr=30;LG(c,()=>{for(let i=0;i<12;i++){c.save();c.translate(cx,cy);c.rotate(i*Math.PI/6+t*.3);const g=c.createLinearGradient(0,0,0,-Rr*2);g.addColorStop(0,'rgba(255,200,80,.7)');g.addColorStop(1,'rgba(255,200,80,0)');c.fillStyle=g;c.beginPath();c.moveTo(-4,-Rr);c.lineTo(0,-Rr*2);c.lineTo(4,-Rr);c.fill();c.restore()}});
  c.fillStyle='#0c0814';c.strokeStyle=F('#ffc53d');c.lineWidth=2.4;c.beginPath();c.arc(cx,cy,Rr,0,7);c.fill();c.stroke();c.strokeStyle='rgba(255,197,61,.5)';c.lineWidth=1;c.beginPath();c.arc(cx,cy,Rr+6,0,7);c.stroke();
  for(let i=0;i<2;i++){const a=t*(1.2+i*.5)+i*3,x=cx+Math.cos(a)*(Rr+10+i*6),y=cy+Math.sin(a)*(Rr+10+i*6)*.5;cel(c,F,i?'#7a5cff':'#ffc53d',()=>c.arc(x,y,3.4-i,0,7),.6,-.6,[x+.8,y-.8,1,.8])}break}
 case 'minh':{// Minh Phủ: vòng lửa hồn xanh trên đầu lâu có sừng, xích hồn buông xuống
  const cx=-4,cy=-20,Rr=30;
  for(const sd of [-1,1]){const x0=cx+sd*Rr*.98,y0=cy+4;c.strokeStyle='rgba(150,255,170,.55)';c.lineWidth=1.4;for(let j=0;j<6;j++){const yy=y0+j*6+Math.sin(t*2+j+sd)*1.2,xx=x0+Math.sin(t*1.6+j*.7)*1.5*sd;c.beginPath();c.ellipse(xx,yy,1.8,3,j%2?0:1.57,0,7);c.stroke()}}
  c.strokeStyle=F('#2a3a2e');c.lineWidth=3.2;c.beginPath();c.arc(cx,cy,Rr,Math.PI*1.02,Math.PI*1.98);c.stroke();c.strokeStyle=F('#d8d2c0');c.lineWidth=1.2;c.beginPath();c.arc(cx,cy,Rr,Math.PI*1.02,Math.PI*1.98);c.stroke();
  for(let i=0;i<7;i++){const a=Math.PI*(1.08+i*.14),x=cx+Math.cos(a)*Rr,y=cy+Math.sin(a)*Rr,h=10+3*Math.sin(t*7+i*1.7);c.save();c.translate(x,y);c.rotate(a+Math.PI/2);
   c.fillStyle='rgba(60,220,110,.9)';c.beginPath();c.moveTo(-4,0);c.quadraticCurveTo(-4.5,-h*.6,0,-h);c.quadraticCurveTo(4.5,-h*.6,4,0);c.quadraticCurveTo(0,3,-4,0);c.fill();
   c.fillStyle='rgba(215,255,220,.95)';c.beginPath();c.moveTo(-1.8,0);c.quadraticCurveTo(-2,-h*.45,0,-h*.65);c.quadraticCurveTo(2,-h*.45,1.8,0);c.closePath();c.fill();c.restore()}
  c.save();c.translate(cx,cy-Rr+2+Math.sin(t*2)*1.2);
  for(const sd of [-1,1])cel(c,F,'#d8d2c0',()=>{c.moveTo(sd*4,-3);c.quadraticCurveTo(sd*12,-6,sd*13,-15);c.quadraticCurveTo(sd*9,-9,sd*2,-6);c.closePath()},.6,-.6);
  cel(c,F,'#efe8d6',()=>{c.arc(0,0,7,Math.PI,0);c.lineTo(5,5);c.lineTo(-5,5);c.closePath()},1,-1,[2,-3,1.4,1]);
  c.fillStyle='#0c140e';c.beginPath();c.ellipse(-2.6,0,1.9,2.2,0,0,7);c.ellipse(2.6,0,1.9,2.2,0,0,7);c.fill();
  c.fillStyle='#7dff8a';c.beginPath();c.arc(-2.6,0,.9,0,7);c.arc(2.6,0,.9,0,7);c.fill();c.restore();
  for(let i=0;i<3;i++){const p=(t*.5+i/3)%1;c.globalAlpha=1-p;c.fillStyle='#9dffb0';c.beginPath();c.arc(cx-16+i*16+Math.sin(t*3+i)*3,cy-Rr-4-p*26,2.2*(1-p)+.6,0,7);c.fill()}c.globalAlpha=1;break}
 case 'longviem':{// Hồn Rồng Lửa kiểu phương Đông: thân dài uốn sóng, râu dài, sừng hươu, ngọc lửa
  const EY={};const DR=(c)=>{
  const K=[[12,6],[2,2],[-16,6],[-36,-2],[-48,-22],[-38,-42],[-20,-44],[-16,-58],[-32,-70],[-18,-82],[-2,-78],[8,-74]];
  const CR=(u)=>{const n=K.length-3,f=Math.min(n-1e-4,u*n),i=Math.floor(f),q=f-i,[p0,p1,p2,p3]=[K[i],K[i+1],K[i+2],K[i+3]],q2=q*q,q3=q2*q;
   return[0,1].map(j=>.5*(2*p1[j]+(-p0[j]+p2[j])*q+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*q2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*q3))};
  const sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
  const N=60,L=[],R=[],P=[];for(let i=0;i<=N;i++){const u=i/N,A=CR(u),Bp=CR(Math.min(1,u+.008)),D=CR(Math.max(0,u-.008));let tx=Bp[0]-D[0],ty=Bp[1]-D[1];const m=Math.hypot(tx,ty)||1;tx/=m;ty/=m;
   const wg=Math.sin(u*12-t*3)*2.2*(1-u*.7)*sm(0,.1,u),x=A[0]-ty*wg,y=A[1]+tx*wg,w=1+5.6*sm(0,.3,u)-.6*sm(.85,1,u);P.push([x,y,tx,ty,w]);L.push([x+ty*w,y-tx*w]);R.push([x-ty*w,y+tx*w])}
  const smooth=(A)=>{c.lineTo(A[0][0],A[0][1]);for(let i=1;i<A.length-1;i++)c.quadraticCurveTo(A[i][0],A[i][1],(A[i][0]+A[i+1][0])/2,(A[i][1]+A[i+1][1])/2);c.lineTo(A[A.length-1][0],A[A.length-1][1])};
  const flame=(h,w2,c1,c2)=>{c.fillStyle=c1;c.beginPath();c.moveTo(-w2,0);c.bezierCurveTo(-w2,-h*.5,w2*.6,-h*.6,-w2*.2,-h);c.bezierCurveTo(w2*1.4,-h*.55,w2,-h*.2,w2,0);c.closePath();c.fill();
   if(c2){c.fillStyle=c2;c.beginPath();c.moveTo(-w2*.45,0);c.bezierCurveTo(-w2*.45,-h*.35,w2*.2,-h*.4,0,-h*.6);c.bezierCurveTo(w2*.7,-h*.35,w2*.45,-h*.1,w2*.45,0);c.closePath();c.fill()}};
  // vây lưng mềm như dải lửa, ngả về phía đuôi
  for(let i=4;i<N-3;i+=2){const[x,y,tx,ty,w]=P[i],h=5.5+3.5*Math.sin(Math.PI*i/N)+1.2*Math.sin(t*7+i*.8);c.save();c.translate(x+ty*w*.9,y-tx*w*.9);c.rotate(Math.atan2(ty,tx)-.55);flame(h,2.4,'rgba(255,100,28,.92)',i%4?null:'#ffd85a');c.restore()}
  // đuôi xoè như dải lụa lửa
  {const[x,y,tx,ty]=P[0],ba=Math.atan2(-ty,-tx);for(let j=-2;j<=2;j++){const h=11+3*Math.sin(t*6+j)-Math.abs(j)*2;c.save();c.translate(x,y);c.rotate(ba+Math.PI/2+j*.32+Math.sin(t*3+j)*.08);flame(h,2.6,j%2?'#ffd85a':'rgba(255,96,24,.95)');c.restore()}}
  const body=()=>{c.moveTo(L[0][0],L[0][1]);smooth(L);smooth(R.slice().reverse());c.closePath()};
  const g=c.createLinearGradient(-56,20,0,-60);g.addColorStop(0,'#a01c0c');g.addColorStop(.5,'#d8341a');g.addColorStop(1,'#f25228');
  c.fillStyle=F(g);c.beginPath();body();c.fill();
  c.save();c.beginPath();body();c.clip();c.fillStyle=F('#ffc24a');c.beginPath();const BL=P.map(([x,y,tx,ty,w])=>[x-ty*w*.2,y+tx*w*.2]);c.moveTo(BL[0][0],BL[0][1]);smooth(BL);smooth(R.slice().reverse());c.closePath();c.fill();
  c.strokeStyle='rgba(160,80,0,.55)';c.lineWidth=.8;for(let i=3;i<N;i+=2){const[x,y,tx,ty,w]=P[i];c.beginPath();c.moveTo(x-ty*w*.2,y+tx*w*.2);c.lineTo(x-ty*w,y+tx*w);c.stroke()}
  c.strokeStyle='rgba(110,10,0,.45)';for(let i=3;i<N;i+=3){const[x,y,tx,ty,w]=P[i];const an=Math.atan2(ty,tx);c.beginPath();c.arc(x+ty*w*.4,y-tx*w*.4,w*.42,an-1.4,an+1.4);c.stroke()}c.restore();
  c.strokeStyle=OL;c.lineWidth=1.4;c.lineJoin='round';c.beginPath();body();c.stroke();
  // đầu rồng
  const[hx,hy]=P[N];c.save();c.translate(hx-3,hy+1);c.scale(1/.78,1);c.rotate(.1+Math.sin(t*1.6)*.05);c.scale(.95,.95);
  for(let i=0;i<6;i++){const h=12+4*Math.sin(t*6+i*1.1)-i*.6;c.save();c.translate(-7+i*.6,-5+i*2.6);c.rotate(-2.0+i*.16+Math.sin(t*3+i)*.08);flame(h,2.6,i%2?'#ffd85a':'rgba(255,96,24,.95)');c.restore()}
  const ant=(sx,sy,k)=>{c.save();c.translate(sx,sy);c.scale(k,k);c.lineCap='round';c.lineJoin='round';const pth=()=>{c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-8,-6,-17,-16);c.moveTo(-8,-6);c.quadraticCurveTo(-8,-13,-6,-19);c.moveTo(-13,-11);c.quadraticCurveTo(-17,-17,-15,-23);c.moveTo(-17,-16);c.lineTo(-22,-17)};
   c.strokeStyle=OL;c.lineWidth=4.4;pth();c.stroke();c.strokeStyle=F('#ffd06a');c.lineWidth=2.4;pth();c.stroke();c.restore()};
  ant(-3,-6,.85);
  const jo=1.2+1*Math.sin(t*2.5);c.fillStyle='#5a0a04';c.beginPath();c.moveTo(7,0);c.lineTo(23,0);c.lineTo(20,5+jo);c.lineTo(7,4);c.closePath();c.fill();
  for(let i=0;i<4;i++){const h=6+2*Math.sin(t*7+i);c.save();c.translate(2+i*4,8.5-i*.2);c.rotate(Math.PI-.5);flame(h,1.8,i%2?'#ffd85a':'rgba(255,110,30,.95)');c.restore()}
  cel(c,F,'#c8261a',()=>{c.moveTo(-5,3);c.lineTo(7,3);c.quadraticCurveTo(15,4+jo,21,4.5+jo);c.quadraticCurveTo(22.5,7.5+jo,18,8.5+jo);c.quadraticCurveTo(6,10,-3,9);c.quadraticCurveTo(-7,7,-5,3);c.closePath()},1,-1);
  cel(c,F,'#e8361c',()=>{c.moveTo(-7,2);c.quadraticCurveTo(-8,-6,-1,-8);c.quadraticCurveTo(3,-11,8,-8);c.quadraticCurveTo(14,-6,20,-6);c.quadraticCurveTo(25,-8,27,-3.5);c.quadraticCurveTo(27,.5,23,.5);c.lineTo(8,1);c.quadraticCurveTo(0,4,-7,2);c.closePath()},1.2,-1.2,[12,-5,5,1.3]);
  c.fillStyle='#fff6d8';for(let i=0;i<3;i++){const x=11+i*3.6;c.beginPath();c.moveTo(x,.8);c.lineTo(x+1,3);c.lineTo(x+2,.8);c.fill()}
  ant(1,-7,1);
  c.fillStyle=F('#ffd06a');c.strokeStyle=OL;c.lineWidth=.9;c.beginPath();c.moveTo(1,-8.5);c.quadraticCurveTo(-4,-13,-11,-12);c.quadraticCurveTo(-5,-10.5,-1,-6);c.quadraticCurveTo(5,-11,9,-8);c.closePath();c.fill();c.stroke();
  if(EY)EY.p=c.getTransform().transformPoint(new DOMPoint(5.5,-4.4));c.fillStyle='#ffe14d';c.beginPath();c.ellipse(5.5,-4.4,2.6,1.7,-.15,0,7);c.fill();c.fillStyle='#2a0600';c.fillRect(5.1,-5.8,1,2.8);
  c.fillStyle='#5a0a04';c.beginPath();c.ellipse(24.5,-3.6,1.1,.8,0,0,7);c.fill();
  c.lineCap='round';const ws=Math.sin(t*2.4);
  for(const[w0,col]of[[2.6,OL],[1.2,'#ffd06a']]){c.strokeStyle=col;c.lineWidth=w0;c.beginPath();c.moveTo(25,-1.5);c.bezierCurveTo(30,-12+ws*2,14,-16-ws*3,-2,-20+ws*4);c.moveTo(23,1);c.bezierCurveTo(26,10+ws*2,12,8-ws*2,2,13+ws*3);c.stroke()}
  c.restore();
  };
  if(SILB){DR(c);break}
  {const m=c.getTransform(),pts=[[-82,-112],[66,-112],[-82,46],[66,46]].map(([x,y])=>[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f]),xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]);
   const x0=Math.floor(Math.min(...xs)),y0=Math.floor(Math.min(...ys)),W=Math.ceil(Math.max(...xs))-x0,H=Math.ceil(Math.max(...ys))-y0;
   if(W>0&&H>0&&W<4000&&H<4000){const oc=uqBack.lv||(uqBack.lv=document.createElement('canvas'));if(oc.width<W)oc.width=W;if(oc.height<H)oc.height=H;const o2=oc.getContext('2d');
    o2.setTransform(1,0,0,1,0,0);o2.globalCompositeOperation='source-over';o2.globalAlpha=1;o2.clearRect(0,0,oc.width,oc.height);o2.setTransform(m.a,m.b,m.c,m.d,m.e-x0,m.f-y0);DR(o2);
    o2.setTransform(1,0,0,1,0,0);o2.globalCompositeOperation='source-in';const gg=o2.createLinearGradient(0,H,W*.7,0);gg.addColorStop(0,'rgba(140,8,8,.15)');gg.addColorStop(.55,'rgba(225,28,18,.78)');gg.addColorStop(1,'rgba(255,72,36,.92)');o2.fillStyle=gg;o2.fillRect(0,0,W,H);o2.globalCompositeOperation='source-over';
    c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha*=.82+.12*Math.sin(t*2);c.drawImage(oc,0,0,W,H,x0,y0,W,H);
    if(EY.p){const sc=Math.hypot(m.a,m.b),ex=EY.p.x+x0,ey=EY.p.y+y0;c.globalAlpha=1;LG(c,()=>glow(c,ex,ey,7*sc,'rgba(255,210,90,1)',.9));c.fillStyle='#fff4c0';c.beginPath();c.ellipse(ex,ey,2*sc,1.2*sc,-.15,0,7);c.fill()}c.restore()}}
  for(let i=0;i<4;i++){const p=(t*.5+i/4)%1;c.globalAlpha=1-p;c.fillStyle=i%2?'#ffd06a':'#ff6a2a';c.beginPath();c.arc(-50+i*12+Math.sin(t*3+i)*4,0-p*60,2*(1-p)+.6,0,7);c.fill()}c.globalAlpha=1;break}
 case 'sakura':{const cx=-4,cy=-18,Rr=34;c.strokeStyle=F('#ffd0e8');c.lineWidth=3;c.beginPath();c.arc(cx,cy,Rr,0,7);c.stroke();c.strokeStyle=F('#8a4a3a');c.lineWidth=2;
  c.beginPath();c.arc(cx,cy,Rr-4,Math.PI*.7,Math.PI*1.6);c.stroke();c.beginPath();c.arc(cx,cy,Rr+3,-Math.PI*.35,Math.PI*.3);c.stroke();
  for(let i=0;i<8;i++){const a=t*.4+i*Math.PI/4;flower(c,cx+Math.cos(a)*Rr,cy+Math.sin(a)*Rr,5.5,F('#ff8fc8'),F('#ffe14d'))}
  for(let i=0;i<6;i++){const p=(t*.25+i/6)%1;c.fillStyle='rgba(255,170,210,.85)';c.beginPath();c.ellipse(cx-30+hash(i)*50+Math.sin(t*2+i)*6,cy-20+p*70,2.6,1.5,t+i,0,7);c.fill()}break}
 case 'aurora':{for(let j=0;j<3;j++){c.save();const g=c.createLinearGradient(0,0,-70,-30);g.addColorStop(0,'rgba(90,77,255,.95)');g.addColorStop(.5,'rgba(61,255,207,.75)');g.addColorStop(1,'rgba(200,120,255,0)');c.strokeStyle=g;c.lineWidth=7-j*1.5;c.lineCap='round';
   c.beginPath();for(let i=0;i<=20;i++){const u=i/20;const x=-u*72-j*4,y=-6-j*10-u*20+Math.sin(t*3+u*6+j)*6*u;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.restore()}
  c.fillStyle='#fff';for(let i=0;i<6;i++){c.globalAlpha=.4+.6*Math.abs(Math.sin(t*3+i));c.fillRect(-60+hash(i)*56,-44+hash(i+4)*40,1.8,1.8)}c.globalAlpha=1;break}}
 c.restore()}
function uqHead(c,F,k,t){const U=UNQ[k];if(!SILB)silGlow(c,'uqh|'+U.st,c2=>uqHead(c2,F,k,t),UQC[U.st]||'#ffd166',.75,t);
 switch(U.st){
 case 'swords':for(let i=-2;i<=2;i++){c.save();c.translate(i*7,4);c.rotate(i*.22);c.fillStyle=F('#e9eef5');c.strokeStyle=OL;c.lineWidth=1.1;bladeP(c,10+(2-Math.abs(i))*4,2);c.fill();c.stroke();c.restore()}
  cel(c,F,'#d8203e',()=>{c.moveTo(-17,8);c.lineTo(-16,1);c.quadraticCurveTo(0,-2,16,1);c.lineTo(17,8);c.quadraticCurveTo(0,11,-17,8);c.closePath()},1.2,-1.2,[6,3,3,1.4]);cel(c,F,'#ff5a78',()=>c.arc(0,5,2.6,0,7),.5,-.5);break;
 case 'spirit':c.strokeStyle=F('#1fbf74');c.lineCap='round';for(const s2 of [-1,1]){c.lineWidth=3.4;c.beginPath();c.moveTo(s2*8,10);c.quadraticCurveTo(s2*16,-2,s2*14,-16);c.moveTo(s2*13,-4);c.lineTo(s2*22,-8);c.moveTo(s2*15,-11);c.lineTo(s2*22,-20);c.moveTo(s2*14,-16);c.lineTo(s2*10,-24);c.stroke();
   c.lineWidth=1.2;c.strokeStyle='#b8ffd8';c.beginPath();c.moveTo(s2*8,10);c.quadraticCurveTo(s2*16,-2,s2*14,-16);c.stroke();c.strokeStyle=F('#1fbf74')}break;
 case 'tails':for(const s2 of [-1,1]){c.save();c.translate(s2*11,10);c.rotate(s2*.25);cel(c,F,'#f4f9ff',()=>{c.moveTo(-6,4);c.lineTo(0,-16);c.lineTo(6,4);c.closePath()},1,-1);c.fillStyle=F('#38c8ff');c.beginPath();c.moveTo(-3,2);c.lineTo(0,-9);c.lineTo(3,2);c.closePath();c.fill();c.restore()}
  break;
 case 'eclipse':{const y=-4+Math.sin(t*2)*1.5;c.fillStyle='#0c0814';c.strokeStyle=F('#ffc53d');c.lineWidth=1.4;c.beginPath();c.arc(0,y,6,0,7);c.fill();c.stroke();
  cel(c,F,'#ffc53d',()=>{c.arc(0,y,13,Math.PI*.15,Math.PI*.85);c.arc(0,y-5,10,Math.PI*.8,Math.PI*.2,true);c.closePath()},1,-1,[0,y+9,3,1]);break}
 case 'minh':{// vương miện xương, lõi lửa hồn
  c.save();c.translate(0,7);cel(c,F,'#2a3a2e',()=>{c.moveTo(-16,2);c.quadraticCurveTo(0,-3,16,2);c.lineTo(15,6);c.quadraticCurveTo(0,2,-15,6);c.closePath()},1,-1);
  for(let i=-2;i<=2;i++){const h=8+(2-Math.abs(i))*4;c.save();c.translate(i*6.5,1);c.rotate(i*.2);cel(c,F,'#e8e0cc',()=>{c.moveTo(-2.2,0);c.lineTo(0,-h);c.lineTo(2.2,0);c.closePath()},.5,-.5);c.restore()}
  const fh=7+2*Math.sin(t*8);c.fillStyle='rgba(60,220,110,.95)';c.beginPath();c.moveTo(-3.4,0);c.quadraticCurveTo(-3.6,-fh*.6,0,-fh-4);c.quadraticCurveTo(3.6,-fh*.6,3.4,0);c.closePath();c.fill();
  cel(c,F,'#7dff8a',()=>c.arc(0,1.5,2.6,0,7),.5,-.5,[.6,.8,.8,.6]);c.restore();break}
 case 'longviem':{// vương miện long viên: vành vàng, 3 lưỡi lửa, ngọc đỏ
  c.save();c.translate(0,6+Math.sin(t*2)*1);
  for(let i=-1;i<=1;i++){const h=(i?8:12)+2.5*Math.sin(t*9+i*2);c.save();c.translate(i*9,0);c.rotate(i*.28);c.fillStyle='rgba(255,100,30,.95)';c.beginPath();c.moveTo(-3.6,1);c.quadraticCurveTo(-3.4,-h*.6,0,-h);c.quadraticCurveTo(3.4,-h*.6,3.6,1);c.closePath();c.fill();
   c.fillStyle='#ffe07a';c.beginPath();c.moveTo(-1.6,1);c.quadraticCurveTo(-1.4,-h*.4,0,-h*.62);c.quadraticCurveTo(1.4,-h*.4,1.6,1);c.closePath();c.fill();c.restore()}
  cel(c,F,'#ffc23a',()=>{c.moveTo(-15,2);c.lineTo(-11,-3);c.lineTo(-6,0);c.lineTo(0,-5);c.lineTo(6,0);c.lineTo(11,-3);c.lineTo(15,2);c.quadraticCurveTo(0,7,-15,2);c.closePath()},1,-1,[0,-1,3,1]);
  cel(c,F,'#e0281a',()=>{c.moveTo(0,-3);c.lineTo(2.8,1);c.lineTo(0,4);c.lineTo(-2.8,1);c.closePath()},.5,-.5);c.restore();break}
 case 'sakura':c.save();c.translate(0,8);c.strokeStyle=F('#6b8a3a');c.lineWidth=2.2;c.beginPath();c.ellipse(0,0,19,5,0,0,7);c.stroke();for(let i=0;i<7;i++){const a=i*Math.PI*2/7+t*.3;if(Math.sin(a)<-.5)continue;flower(c,Math.cos(a)*19,Math.sin(a)*5,4.6,F('#ff8fc8'),F('#ffe14d'))}c.restore();break;
 case 'aurora':cel(c,F,'#5a4dff',()=>{c.moveTo(-15,8);c.quadraticCurveTo(0,2,15,8);c.lineTo(15,11);c.quadraticCurveTo(0,6,-15,11);c.closePath()},1,-1);
  for(let i=0;i<7;i++){const x=-12+i*4,y=4-Math.sin(i/6*Math.PI)*9;LG(c,()=>glow(c,x,y,6,i%2?'rgba(61,255,207,1)':'rgba(140,120,255,1)'));c.fillStyle=i%2?'#3dffcf':'#c9c2ff';c.save();c.translate(x,y);c.rotate(t);c.fillRect(-2.6,-.6,5.2,1.2);c.fillRect(-.6,-2.6,1.2,5.2);c.restore()}break}}
function uqWeapon(c,k,t,cx,cy){const U=UNQ[k];c.save();
 switch(U.st){
 case 'swords':for(let i=0;i<2;i++){const a=t*2.2+i*Math.PI,x=cx+Math.cos(a)*30,y=cy+Math.sin(a)*12;LG(c,()=>glow(c,x,y,14,'rgba(255,50,80,1)',.8));c.save();c.translate(x,y);c.rotate(a+Math.PI);c.fillStyle='#e9eef5';c.strokeStyle=OL;c.lineWidth=1;bladeP(c,12,1.8);c.fill();c.stroke();c.fillStyle='#d8203e';c.fillRect(-4,0,8,2.4);c.restore()}break;
 case 'spirit':for(let i=0;i<3;i++){const a=t*2+i*2.09,x=cx+Math.cos(a)*28,y=cy+Math.sin(a)*12;LG(c,()=>glow(c,x,y,12,'rgba(40,240,150,1)'));c.fillStyle='#d8ffe8';c.beginPath();c.moveTo(x,y-7);c.quadraticCurveTo(x+4,y,x,y+3);c.quadraticCurveTo(x-4,y,x,y-7);c.fill()}break;
 case 'tails':for(let i=0;i<3;i++){const a=t*2.6+i*2.09,x=cx+Math.cos(a)*26,y=cy+Math.sin(a)*11;LG(c,()=>{glow(c,x,y,14,'rgba(56,200,255,1)');glow(c,x,y,5,'rgba(255,255,255,1)')})}break;
 case 'eclipse':{const a=t*1.5,x=cx+Math.cos(a)*30,y=cy+Math.sin(a)*13;LG(c,()=>glow(c,x,y,20,'rgba(255,190,60,1)',.9));c.fillStyle='#0c0814';c.strokeStyle='#ffc53d';c.lineWidth=1.6;c.beginPath();c.arc(x,y,6.5,0,7);c.fill();c.stroke();break}
 case 'minh':for(let i=0;i<3;i++){const a=t*2.1+i*2.09;for(let j=4;j>=0;j--){const b=a-j*.16,x=cx+Math.cos(b)*28,y=cy+Math.sin(b)*12;c.fillStyle=j?`rgba(90,240,130,${.5-j*.09})`:'#d8ffe0';c.beginPath();c.arc(x,y,j?3.2-j*.45:2.6,0,7);c.fill()}
  const x=cx+Math.cos(a)*28,y=cy+Math.sin(a)*12;LG(c,()=>glow(c,x,y,8,'rgba(90,255,140,1)',.8))}break;
 case 'longviem':for(let i=0;i<2;i++){const a=t*2.3+i*Math.PI;for(let j=6;j>=0;j--){const b=a-j*.14,x=cx+Math.cos(b)*28,y=cy+Math.sin(b)*12;c.fillStyle=j?`rgba(255,${110+j*12},40,${.75-j*.1})`:'#fff0b0';c.beginPath();c.arc(x,y,j?3.6-j*.4:2.8,0,7);c.fill()}
  const x=cx+Math.cos(a)*28,y=cy+Math.sin(a)*12;LG(c,()=>glow(c,x,y,9,'rgba(255,120,40,1)',.8))}break;
 case 'sakura':for(let i=0;i<6;i++){const a=t*2.4+i*1.047,rr2=22+Math.sin(t*3+i)*6,x=cx+Math.cos(a)*rr2,y=cy+Math.sin(a)*rr2*.45;c.fillStyle='rgba(255,150,205,.95)';c.beginPath();c.ellipse(x,y,3.4,2,a,0,7);c.fill()}break;
 case 'aurora':{c.lineCap='round';for(let i=0;i<14;i++){const a=t*2.4-i*.12,x=cx+Math.cos(a)*30,y=cy+Math.sin(a)*12;c.strokeStyle=i<7?`rgba(61,255,207,${1-i/14})`:`rgba(110,95,255,${1-i/14})`;c.lineWidth=5-i*.3;c.beginPath();c.arc(x,y,.5,0,7);c.stroke()}
  const a=t*2.4,x=cx+Math.cos(a)*30,y=cy+Math.sin(a)*12;LG(c,()=>glow(c,x,y,12,'rgba(160,255,230,1)'));break}}
 c.restore()}

// ===== TRANG BỊ TỪNG PHẦN: giày, phụ kiện đầu, đồ sau lưng =====
function bootX(c,F,B,L,t){const s=B.s,col=L.boot,lw=c.lineWidth;
 switch(s){
 case 'cloth':c.strokeStyle=F(shade(col,-.3));c.lineWidth=.9;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-7,3.5+i*2.2);c.lineTo(5,2.5+i*2.2);c.stroke()}break;
 case 'leather':c.strokeStyle=F('#e0c08a');c.lineWidth=.9;for(let i=0;i<2;i++){c.beginPath();c.moveTo(-1,3+i*2.2);c.lineTo(4,4+i*2.2);c.moveTo(4,3+i*2.2);c.lineTo(-1,4+i*2.2);c.stroke()}
  c.strokeStyle=OL;c.lineWidth=1.2;cel(c,F,shade(col,-.25).startsWith('rgb')?'#4a2e18':'#4a2e18',()=>rr(c,-8,3,4,6,1),.5,-.5);c.fillStyle=F('#ffd166');c.fillRect(-7,5,2,2);break;
 case 'plate':cel(c,F,col,()=>{c.moveTo(-7.5,1);c.quadraticCurveTo(0,-3,6,1);c.lineTo(6,4);c.quadraticCurveTo(0,1,-7.5,4);c.closePath()},1,-1);
  cel(c,F,shade(col,.15).startsWith('rgb')?col:col,()=>{c.moveTo(6,4);c.quadraticCurveTo(14,5,15,11);c.lineTo(10,10);c.closePath()},.6,-.6);
  c.fillStyle=F(shade(col,.45));for(const x of [-5,0,4])c.fillRect(x-.6,2,1.2,1.2);if(B.r>=4){c.fillStyle=F(B.tint||'#ffd166');c.beginPath();c.arc(-1,7,1.8,0,7);c.fill()}break;
 case 'fur':c.fillStyle=F(B.r>=2&&B.tint?shade(B.tint,.6):'#efe3cb');c.strokeStyle=OL;c.lineWidth=1.1;for(let i=0;i<4;i++){c.beginPath();c.arc(-6.5+i*4,2.5+Math.sin(i*2)*.6,2.9,0,7);c.fill();c.stroke()}break;
 case 'spiked':c.fillStyle=F(B.tint||'#c9d3df');c.strokeStyle=OL;c.lineWidth=1;for(const [x,y,a] of [[-7,4,-2.4],[-7,9,-2.8],[9,4,-1.2]]){c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(0,-2);c.lineTo(6,0);c.lineTo(0,2);c.closePath();c.fill();c.stroke();c.restore()}
  c.strokeStyle=F(B.tint||'#c9d3df');c.lineWidth=1.6;c.beginPath();c.moveTo(-7,7);c.lineTo(11,7);c.stroke();break;
 case 'winged':{const wc=B.r===6?B.c2:B.tint||'#ffffff',f=Math.sin(t*8)*.15;if(B.r>=3)silGlow(c,'bw|'+B.r,c2=>{c2.translate(-7,3);c2.rotate(-.5+f);c2.fillStyle='#fff';c2.beginPath();c2.moveTo(0,0);c2.quadraticCurveTo(-6,-9,-13,-10);c2.quadraticCurveTo(-10,-6,-12,-4);c2.quadraticCurveTo(-8,-3,-9,0);c2.quadraticCurveTo(-5,0,0,2);c2.closePath();c2.fill()},wc,.45+B.r*.06,t);c.save();c.translate(-7,3);c.rotate(-.5+f);c.fillStyle=F(wc);c.strokeStyle=OL;c.lineWidth=1;
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-6,-9,-13,-10);c.quadraticCurveTo(-10,-6,-12,-4);c.quadraticCurveTo(-8,-3,-9,0);c.quadraticCurveTo(-5,0,0,2);c.closePath();c.fill();c.stroke();c.restore();
  c.strokeStyle=F(wc);c.lineWidth=1.4;c.beginPath();c.moveTo(-6,3);c.lineTo(4,2);c.stroke();
  break}}
 if(B.r===6){c.save();c.globalCompositeOperation='lighter';c.translate(1,9.5);c.scale(1,.3);glow(c,0,0,13,B.tint,.75);glow(c,0,0,7,B.c2,.8);c.restore()}
 c.strokeStyle=OL;c.lineWidth=lw}
function headAcc(c,F,k,L,t,hx,hy,R){const col=L.Hcol||'#d23c3c',c2=L.Hc2||shade(col,.5);
 switch(KH_S()){
 case 'bandana':cel(c,F,col,()=>{c.moveTo(hx-R-1,hy-4);c.quadraticCurveTo(hx,hy-R+3,hx+R+1,hy-6);c.lineTo(hx+R,hy-12);c.quadraticCurveTo(hx,hy-R-3,hx-R,hy-10);c.closePath()},1.6,-1.6,[hx+4,hy-12,5,1.4]);
  {const fl=Math.sin(t*7)*3;cel(c,F,col,()=>{c.moveTo(hx-R,hy-8);c.quadraticCurveTo(hx-R-8,hy-12+fl,hx-R-16,hy-6+fl);c.lineTo(hx-R-13,hy-2+fl);c.quadraticCurveTo(hx-R-6,hy-5,hx-R+1,hy-5);c.closePath()},1,-1);
  cel(c,F,col,()=>{c.moveTo(hx-R,hy-6);c.quadraticCurveTo(hx-R-6,hy+2+fl*.5,hx-R-12,hy+6+fl);c.lineTo(hx-R-8,hy+8+fl);c.quadraticCurveTo(hx-R-3,hy,hx-R+1,hy-4);c.closePath()},1,-1)}
  c.fillStyle=F(shade(col,.5));for(let i=0;i<4;i++){c.beginPath();c.arc(hx-8+i*7,hy-9-Math.sin(i)*1.2,1,0,7);c.fill()}break;
 case 'circlet':c.strokeStyle=F(col);c.lineWidth=2.6;c.beginPath();c.ellipse(hx+1,hy-7,R+1,4.5,-.08,Math.PI*.95,Math.PI*2.05);c.stroke();c.strokeStyle=OL;c.lineWidth=1;c.stroke();
  cel(c,F,c2,()=>{c.moveTo(hx+R-2,hy-15);c.lineTo(hx+R+2,hy-10);c.lineTo(hx+R-2,hy-5);c.lineTo(hx+R-6,hy-10);c.closePath()},.6,-.6,[hx+R-2,hy-12,1,1]);
  c.save();c.globalCompositeOperation='lighter';glow(c,hx+R-2,hy-10,9,col,.6);c.restore();c.lineWidth=1.5;break;
 case 'feather':cel(c,F,col,()=>{c.moveTo(hx-R-2,hy-5);c.quadraticCurveTo(hx-R+2,hy-R-8,hx+4,hy-R-7);c.quadraticCurveTo(hx+R+4,hy-R-4,hx+R+5,hy-6);c.quadraticCurveTo(hx,hy-10,hx-R-2,hy-5);c.closePath()},2.2,-2,[hx+4,hy-R-2,5,2]);
  c.fillStyle=F(shade(col,-.35));rr(c,hx-R,hy-10,R*2+3,3.2,1.4);c.fill();c.stroke();
  {const sw=Math.sin(t*3)*.08;c.save();c.translate(hx-6,hy-R-2);c.rotate(-.9+sw);cel(c,F,c2,()=>{c.moveTo(0,0);c.quadraticCurveTo(4,-14,1,-30);c.quadraticCurveTo(-7,-16,0,0);c.closePath()},1,-1);c.strokeStyle=F(shade(col,-.4));c.lineWidth=.8;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(0,-14,1,-29);c.stroke();c.restore();c.lineWidth=1.5;c.strokeStyle=OL}break;
 case 'crown':{c.save();c.globalCompositeOperation='lighter';glow(c,hx,hy-R-3,26,col,.45);c.restore();
  cel(c,F,col,()=>{c.moveTo(hx-R+1,hy-8);c.lineTo(hx-R,hy-R-8);c.lineTo(hx-7,hy-R-1);c.lineTo(hx-1,hy-R-12);c.lineTo(hx+5,hy-R-1);c.lineTo(hx+11,hy-R-10);c.lineTo(hx+R,hy-R-3);c.lineTo(hx+R,hy-8);c.quadraticCurveTo(hx,hy-12,hx-R+1,hy-8);c.closePath()},1.8,-1.8,[hx+4,hy-R-2,3,2]);
  for(const [x,y] of [[hx-R,hy-R-8],[hx-1,hy-R-12],[hx+11,hy-R-10]]){c.fillStyle=F('#fff6d0');c.beginPath();c.arc(x,y,1.6,0,7);c.fill()}
  cel(c,F,c2==='#fff6d0'?'#ff4d6d':c2,()=>c.arc(hx+2,hy-R+1,2.6,0,7),.5,-.5);cel(c,F,'#4fb0ff',()=>c.arc(hx-8,hy-R+2,1.8,0,7),.4,-.4);cel(c,F,'#5fe38a',()=>c.arc(hx+11,hy-R+1,1.8,0,7),.4,-.4);break}}}
let KHS='novice';const KH_S=()=>KHS;
// đồ sau lưng: áo choàng, khăn, cờ, cánh...
function backPiece(c,F,k,E,t,mv,o,bob){const s=E.s,r=E.r;if(s==='none')return;if(s==='uq')return uqBack(c,F,k,t,mv,o,bob);
 const col=E.tint||'#2f5fb3',c2=E.c2||shade(col,.45);
 if(r>=4&&!SILB){c.save();c.translate(0,bob);silGlow(c,'bp|'+k+'|'+s+'|'+r+'|'+(mv?1:0),c2=>backPiece(c2,F,k,E,t,mv,o,0),col,.55+(r-4)*.12,t);c.restore()}
 if(['feather','shadow','dragon','crystal','leaf','angel'].includes(s))return backGear(c,F,k,r,t,mv,o,bob,s,col,c2);
 const fl=(mv?8:2)+Math.sin(t*6)*2.5+(o.atk?4:0),sw=Math.sin(t*7)*2;
 switch(s){
 case 'cape':cel(c,F,col,()=>{c.moveTo(-8,-35+bob);c.bezierCurveTo(-16,-30+bob,-18-fl,-18,-21-fl*1.2,-3+sw);c.quadraticCurveTo(-12,0,-4,-6);c.closePath()},2,-2);break;
 case 'longcape':case 'tattered':case 'furcape':{const L2=s==='furcape'?-4:6;cel(c,F,col,()=>{c.moveTo(-6,-36+bob);c.bezierCurveTo(-18,-30+bob,-22-fl,-14,-28-fl*1.3,L2+sw);
   if(s==='tattered'){for(let i=1;i<=5;i++){const x=-28-fl*1.3+i*(24+fl*1.3)/5;c.lineTo(x-3,L2-6+(i%2?8:0)+sw*.5)}}else c.quadraticCurveTo(-14,L2+4,-3,L2-2);c.lineTo(-2,-10);c.closePath()},2.4,-2.2,[-14,-18,3,8]);
  c.strokeStyle=F(c2);c.lineWidth=1.6;c.beginPath();c.moveTo(-10,-30+bob);c.quadraticCurveTo(-18-fl*.6,-10,-22-fl,L2-4+sw);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;
  if(s==='furcape'){c.fillStyle=F(shade(col,.55));for(let i=0;i<5;i++){c.beginPath();c.arc(-12+i*5,-37+bob+Math.sin(i*2),4.2,0,7);c.fill();c.stroke()}}
  if(r>=3){c.fillStyle=F(c2);c.save();c.globalAlpha*=.8;for(let i=0;i<3;i++){c.beginPath();c.arc(-14-fl*.5-i*4,-12+i*8+sw*.3,1.6,0,7);c.fill()}c.restore()}break}
 case 'scarf':{const f2=(mv?14:5)+Math.sin(t*8)*3;cel(c,F,col,()=>{c.moveTo(-2,-38+bob);c.quadraticCurveTo(-14,-40+bob+Math.sin(t*9)*3,-22-f2,-34+Math.sin(t*7)*4);c.lineTo(-20-f2,-27+Math.sin(t*7)*4);c.quadraticCurveTo(-10,-31+bob,-2,-32+bob);c.closePath()},1.5,-1.5);
  cel(c,F,col,()=>rr(c,-8,-40+bob,18,6,3),1,-1);break}
 case 'banner':{c.save();c.translate(-10,-20+bob);c.rotate(-.12);cel(c,F,'#6b4423',()=>rr(c,-1.6,-52,3.2,58,1.5),.8,-.8);cel(c,F,'#ffd166',()=>c.arc(0,-53,2.6,0,7),.5,-.5);
  const w=Math.sin(t*5)*2.5;cel(c,F,col,()=>{c.moveTo(-1,-48);c.quadraticCurveTo(-14,-46+w,-26,-48+w*1.4);c.lineTo(-22,-38+w);c.lineTo(-26,-28+w*1.2);c.quadraticCurveTo(-12,-30+w,-1,-28);c.closePath()},1.4,-1.4,[-12,-42,3,2]);
  c.fillStyle=F(c2);c.beginPath();c.arc(-12,-38+w*.8,3.2,0,7);c.fill();c.restore();break}}
}
// lớp ngoài của giáp: 1 = áo khoác huy hiệu (tabard), 2 = giáp nặng (tấm ngực + váy giáp)
function armorForm(c,F,k,E,L,t){const col=E.tint||({knight:'#2f5fb3',barb:'#8a2a1a',rogue:'#2a2140',mage:'#7a2a8a',cleric:'#d4a72c',archer:'#6b4a2f'}[k]),acc=E.r>=4?'#ffd34d':shade(col,.55);
 if(E.shape===1){cel(c,F,col,()=>{c.moveTo(-6,-36);c.lineTo(8,-36);c.lineTo(9,-18);c.lineTo(7,-4+Math.sin(t*4)*.8);c.lineTo(1,-1);c.lineTo(-5,-4+Math.sin(t*4+1)*.8);c.lineTo(-7,-18);c.closePath()},1.6,-1.6,[4,-28,2,6]);
  c.strokeStyle=F(acc);c.lineWidth=1.4;c.beginPath();c.moveTo(-5,-34);c.lineTo(-6,-6);c.moveTo(7,-34);c.lineTo(8,-6);c.stroke();c.strokeStyle=OL;c.lineWidth=1.5;
  const em={knight:'shield',barb:'skull',rogue:'blade',mage:'star',cleric:'sun',archer:'leaf'}[k];c.save();c.translate(1,-26);c.fillStyle=F(acc);c.beginPath();
  if(em==='shield'){c.moveTo(-4,-4);c.lineTo(4,-4);c.lineTo(4,0);c.quadraticCurveTo(4,4,0,6);c.quadraticCurveTo(-4,4,-4,0)}
  else if(em==='star'||em==='sun'){for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?2.2:5;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}}
  else if(em==='leaf'){c.moveTo(0,-5);c.quadraticCurveTo(5,0,0,5);c.quadraticCurveTo(-5,0,0,-5)}
  else if(em==='blade'){c.moveTo(0,-6);c.lineTo(2,3);c.lineTo(0,5);c.lineTo(-2,3)}
  else{c.arc(0,-1,4,0,7);c.moveTo(-2,3);c.lineTo(2,3);c.lineTo(2,6);c.lineTo(-2,6)}
  c.closePath();c.fill();c.lineWidth=1;c.stroke();c.restore();c.lineWidth=1.5}
 else{const pl=E.tint?shade(E.tint,.2):'#c9d3df';
  // váy giáp (tasset)
  for(const x of [-12,-4,4]){cel(c,F,pl,()=>{c.moveTo(x,-16);c.lineTo(x+8,-16);c.lineTo(x+7.5,-7);c.quadraticCurveTo(x+4,-5,x+.5,-7);c.closePath()},1,-1,[x+5,-12,1.2,2])}
  cel(c,F,pl,()=>{c.moveTo(-10,-37);c.quadraticCurveTo(1,-41,12,-37);c.lineTo(11,-23);c.quadraticCurveTo(1,-19,-9,-23);c.closePath()},2.2,-2,[6,-33,3,3,-.3]);
  c.strokeStyle=F(shade(pl,-.35));c.lineWidth=1;c.beginPath();c.moveTo(1,-38);c.lineTo(1,-22);c.moveTo(-8,-30);c.quadraticCurveTo(1,-27,10,-30);c.stroke();
  c.fillStyle=F(acc);for(const [x,y] of [[-7,-35],[9,-35],[-7,-25],[9,-25]]){c.beginPath();c.arc(x,y,1.1,0,7);c.fill()}
  cel(c,F,E.r>=3?(E.tint||'#3f7fe0'):'#3f7fe0',()=>c.arc(1,-31,2.4,0,7),.6,-.6,[1.6,-32,.8,.6]);c.strokeStyle=OL;c.lineWidth=1.5}}
// ===== các dáng vũ khí khác =====
// cung chi tiết: thân thon dần, gỗ nhiều lớp, tay cầm quấn da, vòng kim loại, khảm, đầu cánh, dải tua
function drawBow(c,W,cx,R,an,sh,t){const P=[['#a0673a','#6a3f1e','#e0b07a','#ffd166'],['#5a2418','#2e1009','#b5523a','#ffd34d'],['#c08a52','#7a4a22','#f0cf96','#d9e2ec']][sh||0];const acc=(typeof KWT!=='undefined'&&KWT)||P[3];
 c.save();c.translate(cx,0);c.lineJoin='round';
 const th=a=>1.3+2.6*Math.pow(1-Math.abs(a)/an,.8)+(Math.abs(a)<.22?1.2:0);const N=28;
 c.beginPath();for(let i=0;i<=N;i++){const a=-an+2*an*i/N,r=R+th(a);c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}for(let i=N;i>=0;i--){const a=-an+2*an*i/N,r=R-th(a)*.9;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();
 const g=c.createLinearGradient(R-5,0,R+5,0);g.addColorStop(0,W(P[1]));g.addColorStop(.55,W(P[0]));g.addColorStop(1,W(P[2]));c.fillStyle=g;c.fill();c.strokeStyle=OL;c.lineWidth=1.3;c.stroke();
 c.strokeStyle=W(P[2]);c.lineWidth=.9;c.beginPath();c.arc(0,0,R+1.6,-an*.92,-.26);c.moveTo(Math.cos(.26)*(R+1.6),Math.sin(.26)*(R+1.6));c.arc(0,0,R+1.6,.26,an*.92);c.stroke();
 c.strokeStyle=W(P[1]);c.lineWidth=.6;for(const s2 of [-1,1])for(let k=0;k<3;k++){const a0=s2*(.35+k*.22);c.beginPath();c.arc(0,0,R-.4+k*.5,a0,a0+s2*.12,s2<0);c.stroke()}
 c.save();c.beginPath();c.arc(0,0,R+3.4,-.22,.22);c.arc(0,0,R-3.6,.22,-.22,true);c.closePath();c.fillStyle=W('#3a2212');c.fill();c.strokeStyle=OL;c.lineWidth=1;c.stroke();c.clip();
 c.strokeStyle=W('#7a4a28');c.lineWidth=1;for(let i=-4;i<=4;i++){const a=i*.05;c.beginPath();c.moveTo(Math.cos(a)*(R-4),Math.sin(a)*(R-4)-1.4);c.lineTo(Math.cos(a)*(R+4),Math.sin(a)*(R+4)+1.4);c.stroke()}c.restore();
 for(const a of [-.24,.24]){c.save();c.rotate(a);c.fillStyle=W(acc);c.strokeStyle=OL;c.lineWidth=.8;c.beginPath();c.rect(R-4.2,-1,8.4,2);c.fill();c.stroke();c.restore()}
 c.fillStyle=W('#e8e0d0');c.beginPath();c.moveTo(R-3.5,-2.6);c.lineTo(R-6.5,-1.2);c.lineTo(R-3.5,-.2);c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=.7;c.stroke();
 for(const s2 of [-1,1]){c.save();c.rotate(s2*.62);c.fillStyle=W(acc);c.strokeStyle=OL;c.lineWidth=.7;c.beginPath();c.moveTo(R,-2.6);c.lineTo(R+1.8,0);c.lineTo(R,2.6);c.lineTo(R-1.8,0);c.closePath();c.fill();c.stroke();c.restore()}
 for(const s2 of [-1,1]){const x=R*Math.cos(an),y=s2*R*Math.sin(an);
  if(sh===1){c.lineCap='round';c.strokeStyle=OL;c.lineWidth=3.8;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+8,y+s2,x+7,y+s2*8);c.stroke();c.strokeStyle=W(P[0]);c.lineWidth=2;c.stroke();c.lineCap='butt';c.fillStyle=W(acc);c.beginPath();c.arc(x+7,y+s2*8,1.8,0,7);c.fill();c.lineWidth=.7;c.strokeStyle=OL;c.stroke()}
  else{c.save();c.translate(x,y);c.rotate(s2*an+s2*Math.PI/2);c.fillStyle=W(sh===2?'#efe6d2':'#d9c7a0');c.strokeStyle=OL;c.lineWidth=.8;c.beginPath();c.moveTo(-2.2,0);c.lineTo(2.2,0);c.lineTo(.7,5);c.lineTo(-.7,5);c.closePath();c.fill();c.stroke();c.restore()}}
 {const a=.78,x=Math.cos(a)*(R-1),y=Math.sin(a)*(R-1),sw=Math.sin((t||0)*3)*2;c.fillStyle=W(acc);c.beginPath();c.arc(x,y,1.3,0,7);c.fill();c.strokeStyle=W(sh===1?'#c0392b':'#3f8f48');c.lineWidth=1.4;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-2+sw,y+5,x-1+sw*1.5,y+10);c.moveTo(x,y);c.quadraticCurveTo(x+1+sw,y+5,x+2+sw*1.5,y+9);c.stroke();c.lineCap='butt'}
 c.restore();c.strokeStyle=OL;c.lineWidth=1.5}
function bowTips(c,F,R,an){for(const s2 of [-1,1]){const x=R*Math.cos(an),y=s2*R*Math.sin(an);c.strokeStyle=F('#8a5a2b');c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+7,y+s2*2,x+6,y+s2*8);c.stroke();c.strokeStyle=F('#ffd166');c.lineWidth=1.2;c.beginPath();c.arc(x+5,y+s2*8,1.6,0,7);c.stroke()}c.strokeStyle=OL;c.lineWidth=1.5}
function saber(c,F){const lw=c.lineWidth;cel(c,F,'#3a2a3a',()=>rr(c,-2.4,-1,4.8,11,2),1,-1);cel(c,F,'#ffd166',()=>c.arc(0,11.5,2.6,0,7),.6,-.6);
 cel(c,F,'#ffd166',()=>{c.moveTo(-6,-3);c.quadraticCurveTo(0,-7,7,-3);c.quadraticCurveTo(9,1,6,2);c.quadraticCurveTo(0,-2,-6,-1);c.closePath()},1,-1);
 cel(c,F,'#eef3f8',()=>{c.moveTo(-3.6,-4);c.quadraticCurveTo(-8,-26,2,-46);c.quadraticCurveTo(4,-30,4,-4);c.closePath()},2,0,[-1,-24,1,10]);
 c.strokeStyle=F('#9aa7b8');c.lineWidth=.9;c.beginPath();c.moveTo(1.5,-6);c.quadraticCurveTo(-3,-26,1,-42);c.stroke();c.strokeStyle=OL;c.lineWidth=lw}
function hammer(c,F){const lw=c.lineWidth;cel(c,F,'#6b4423',()=>rr(c,-2.6,-44,5.2,52,2.4),1.2,-1);c.fillStyle=F('#5a3a22');for(let i=0;i<5;i++)c.fillRect(-2.6,-10+i*3,5.2,1.4);
 cel(c,F,'#9aa1aa',()=>rr(c,-15,-62,30,20,4),2.4,-2,[6,-56,5,3]);cel(c,F,'#c4ccd6',()=>rr(c,-17,-60,6,16,2),1,-1);cel(c,F,'#c4ccd6',()=>rr(c,11,-60,6,16,2),1,-1);
 c.fillStyle=F('#d23c3c');c.beginPath();c.arc(0,-52,3.2,0,7);c.fill();c.stroke();c.strokeStyle=F('#6a7380');c.lineWidth=1;c.beginPath();c.moveTo(-9,-62);c.lineTo(-9,-42);c.moveTo(9,-62);c.lineTo(9,-42);c.stroke();c.strokeStyle=OL;c.lineWidth=lw}
function dagger2(c,F,sh){const lw=c.lineWidth;cel(c,F,'#2a1d30',()=>rr(c,-2,-2,4,9,2),1,-1);
 if(sh===1){cel(c,F,'#b9a3e3',()=>rr(c,-6,-4.5,12,3,1.4),1,-1);cel(c,F,'#e6e2ff',()=>{c.moveTo(-2.6,-5);c.quadraticCurveTo(-1,-16,7,-26);c.quadraticCurveTo(3,-15,3,-5);c.closePath()},1.2,-1.2,[1,-14,1,4]);c.strokeStyle=F('#8a5cff');c.lineWidth=.7;c.beginPath();c.moveTo(1,-7);c.quadraticCurveTo(1.5,-15,6,-23);c.stroke()}
 else{cel(c,F,'#e6e2ff',()=>{c.moveTo(-1.2,-4);c.lineTo(0,-30);c.lineTo(1.2,-4);c.closePath()},.8,-.8);for(const s2 of [-1,1])cel(c,F,'#b9a3e3',()=>{c.moveTo(0,-4);c.quadraticCurveTo(s2*7,-5,s2*6,-14);c.lineTo(s2*4.6,-13);c.quadraticCurveTo(s2*4.6,-7,0,-2);c.closePath()},.6,-.6)}
 c.strokeStyle=OL;c.lineWidth=lw}
function staffHead(c,F,t,g){if(KWS===1){c.save();c.globalCompositeOperation='lighter';glow(c,0,-50,18+g*16,'rgba(255,120,220,.9)',.6+g*.4);c.restore();
  c.strokeStyle=F('#c9a43a');c.lineWidth=2.4;c.beginPath();c.arc(0,-50,10,0,7);c.stroke();c.strokeStyle=OL;c.lineWidth=1;c.stroke();
  cel(c,F,'#ff9ae8',()=>c.arc(0,-50,6.5,0,7),1.4,-1.4,[-2,-53,2,1.6]);for(let i=0;i<3;i++){const a=t*2+i*2.1;c.fillStyle='#ffe0f8';c.fillRect(Math.cos(a)*13-1,-50+Math.sin(a)*13-1,2,2)}}
 else{c.save();c.globalCompositeOperation='lighter';glow(c,0,-50,18+g*16,'rgba(200,220,255,.9)',.55+g*.45);c.restore();
  cel(c,F,'#e9eef5',()=>{c.arc(0,-50,12,-Math.PI*.15,Math.PI*1.15,true);c.arc(4,-53,9.5,Math.PI*1.2,-Math.PI*.25);c.closePath()},1.6,-1.6,[-6,-52,1.6,3]);
  cel(c,F,'#9fdcff',()=>{c.moveTo(4,-58);c.lineTo(6,-53);c.lineTo(4,-48);c.lineTo(2,-53);c.closePath()},.6,-.6)}
 c.lineWidth=1.5}

// ===== BIỂU TƯỢNG KỸ NĂNG (vẽ kiểu game mobile: nền tỏa sáng, kim loại bóng, hào quang) =====
const ICT={shock:['#1d3f8f','#6fb2ff'],aegis:['#7a5a12','#ffe27a'],judge:['#6a4a00','#fff0a8'],rain:['#1d5a2a','#9dff7a'],flip:['#0f4f4a','#7affe0'],storm:['#0f3a6a','#a8f0ff'],
 spin:['#7a2a08','#ffb15a'],slam:['#4a2a10','#ffb35a'],fury:['#6a0a10','#ff5a3a'],dash:['#2a1660','#b39bff'],venom:['#1f4a10','#9dff5a'],thousand:['#3a1060','#e2a8ff'],
 fireball:['#6a1a00','#ffa040'],frost:['#0a3a6a','#bff0ff'],meteor:['#4a0a0a','#ff7a3a'],holy:['#6a5000','#fff4b0'],hammer:['#5a4000','#ffe07a'],angel:['#5a4a7a','#fff6e0'],
 b_knight:['#24344f','#cfe2ff'],b_archer:['#2a4a1a','#c8ff9a'],b_barb:['#5a2010','#ffb07a'],b_rogue:['#2a1a4a','#c9b0ff'],b_mage:['#102a6a','#9fdcff'],b_cleric:['#5a3a00','#ffe08a'],
 iai:['#4a0a14','#ff8aa0'],wave:['#3a0a2a','#ffb0d0'],heaven:['#3a1a3a','#ffe0f0'],bone:['#1a2a10','#d8ffb0'],drain:['#0a3a1a','#8dff6a'],reaper:['#10200a','#a8ff7a'],
 leap:['#4a1a08','#ffb07a'],breath:['#5a1000','#ffa040'],dragon:['#4a0a0a','#ff7a3d'],b_saint:['#4a0a1a','#ffc0d0'],b_necro:['#0f2a14','#a8ff8a'],b_dragoon:['#4a1408','#ffb080'],
 dodge:['#16324f','#bfe8ff'],potion:['#4a0a18','#ff6a7a']};
function drawIcon(c,id,s){const T=ICT[id]||['#333','#aaa'];const [D0,L0]=T;
 c.save();c.clearRect(0,0,s,s);c.scale(s/64,s/64);c.lineJoin='round';c.lineCap='round';
 const OLc='#140a12';
 const lg=(x0,y0,x1,y1,...st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach((v,i)=>g.addColorStop(i/(st.length-1),v));return g};
 const rg=(x,y,r0,r1,...st)=>{const g=c.createRadialGradient(x,y,r0,x,y,r1);st.forEach((v,i)=>g.addColorStop(i/(st.length-1),v));return g};
 const ol=(w=2)=>{c.strokeStyle=OLc;c.lineWidth=w;c.stroke()};
 const add=f=>{c.save();c.globalCompositeOperation='lighter';f();c.restore()};
 const spark=(x,y,r,col='#fff')=>add(()=>{c.fillStyle=col;c.beginPath();c.moveTo(x,y-r);c.quadraticCurveTo(x,y,x+r,y);c.quadraticCurveTo(x,y,x,y+r);c.quadraticCurveTo(x,y,x-r,y);c.quadraticCurveTo(x,y,x,y-r);c.fill()});
 const halo=(x,y,r,col,a=1)=>add(()=>glow(c,x,y,r,col,a));
 // nền: tỏa tia sáng + đáy tối + viền
 c.fillStyle=rg(32,30,2,46,shade(L0,-.15),shade(D0,.05),shade(D0,-.55));c.fillRect(0,0,64,64);
 add(()=>{c.globalAlpha=.16;c.fillStyle=L0;for(let i=0;i<12;i++){c.save();c.translate(32,32);c.rotate(i*Math.PI/6+.13);c.beginPath();c.moveTo(-2.4,0);c.lineTo(0,-46);c.lineTo(2.4,0);c.fill();c.restore()}});
 halo(32,32,30,L0,.35);
 const blade=(x,y,a,l,w,o={})=>{c.save();c.translate(x,y);c.rotate(a);
  c.beginPath();c.moveTo(-w,0);c.lineTo(-w,-l);c.lineTo(0,-l-w*2.2);c.lineTo(w,-l);c.lineTo(w,0);c.closePath();c.fillStyle=lg(-w,0,w,0,o.c1||'#ffffff','#dfe8f2',o.c2||'#8b9bb0');c.fill();ol(1.8);
  c.beginPath();c.moveTo(0,-2);c.lineTo(0,-l-w);c.strokeStyle=o.fuller||'rgba(110,140,190,.85)';c.lineWidth=w*.45;c.stroke();
  c.beginPath();c.moveTo(-w+.8,-3);c.lineTo(-w+.8,-l+1);c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=.9;c.stroke();
  if(o.guard!==0){c.beginPath();c.moveTo(-w*3.2,1);c.quadraticCurveTo(0,-3,w*3.2,1);c.quadraticCurveTo(w*3.4,4,w*2.6,4.6);c.quadraticCurveTo(0,2,-w*2.6,4.6);c.quadraticCurveTo(-w*3.4,4,-w*3.2,1);c.closePath();c.fillStyle=lg(0,-2,0,5,'#fff3b0','#f0b62a','#9a6406');c.fill();ol(1.5);
   c.fillStyle=lg(0,4,0,14,'#7a4a2a','#3a2010');c.fillRect(-w*.7,4,w*1.4,o.grip||9);c.strokeStyle=OLc;c.lineWidth=1.2;c.strokeRect(-w*.7,4,w*1.4,o.grip||9);
   c.strokeStyle='#c9a060';c.lineWidth=.7;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-w*.7,6+i*2.6);c.lineTo(w*.7,7.4+i*2.6);c.stroke()}
   c.beginPath();c.arc(0,(o.grip||9)+5.6,w*.85,0,7);c.fillStyle=rg(-.5,(o.grip||9)+5,0,w,'#fff','#ffd166','#b07a14');c.fill();ol(1.2);
   c.beginPath();c.arc(0,1.4,w*.55,0,7);c.fillStyle=o.gem||'#3f7fe0';c.fill();ol(1)}
  c.restore()};
 const shield=(x,y,sc,face='#c4473a',rim='#ffd166')=>{c.save();c.translate(x,y);c.scale(sc,sc);
  const P=()=>{c.beginPath();c.moveTo(-14,-16);c.quadraticCurveTo(0,-20,14,-16);c.lineTo(14,0);c.quadraticCurveTo(13,13,0,20);c.quadraticCurveTo(-13,13,-14,0);c.closePath()};
  P();c.fillStyle=lg(-14,-18,14,18,'#fff3b0','#e8a92a','#8a5a06');c.fill();ol(2.2);
  c.save();c.translate(0,1);c.scale(.8,.8);P();c.restore();c.fillStyle=lg(-10,-14,10,16,shade(face,.35),face,shade(face,-.45));c.fill();ol(1.2);
  c.fillStyle=lg(0,-14,0,14,'#fff6d0','#f0b62a');c.fillRect(-1.8,-12,3.6,24);c.fillRect(-9,-4,18,3.6);
  c.beginPath();c.arc(0,-2.2,3,0,7);c.fillStyle=rg(-1,-3,0,3,'#cfe6ff','#3f7fe0','#1a3f8a');c.fill();ol(1);
  c.beginPath();c.moveTo(-11,-14);c.quadraticCurveTo(-4,-16.5,4,-16);c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=1.3;c.stroke();c.restore()};
 const arrow=(x,y,a,l,col='#fff',fl='#e84a4a')=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=lg(0,0,0,-l,'#8a5a2b','#d9a86b');c.fillRect(-1.1,-l,2.2,l);c.strokeStyle=OLc;c.lineWidth=.8;c.strokeRect(-1.1,-l,2.2,l);
  c.beginPath();c.moveTo(0,-l-8);c.lineTo(-3.6,-l+.5);c.lineTo(0,-l-1.5);c.lineTo(3.6,-l+.5);c.closePath();c.fillStyle=lg(-3,0,3,0,'#ffffff',col,'#8b9bb0');c.fill();ol(1.2);
  c.fillStyle=fl;for(const sg of [-1,1]){c.beginPath();c.moveTo(0,-1);c.lineTo(sg*4,2);c.lineTo(sg*4,-4);c.lineTo(0,-7);c.closePath();c.fill();ol(.9)}c.restore()};
 const flame=(x,y,r,cols=['#fff6c2','#ffd04a','#ff7a1a','#c22a0a'])=>{for(let k=0;k<cols.length;k++){const q=1-k/cols.length*.85;c.beginPath();c.moveTo(x,y-r*1.5*q);c.bezierCurveTo(x+r*.95*q,y-r*.5*q,x+r*q,y+r*.6*q,x,y+r*.9*q);c.bezierCurveTo(x-r*q,y+r*.6*q,x-r*.95*q,y-r*.5*q,x,y-r*1.5*q);c.closePath();c.fillStyle=cols[cols.length-1-k];c.fill()}};
 const bolt=(pts,w,col)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=OLc;c.lineWidth=w+2.4;c.stroke();c.strokeStyle=col;c.lineWidth=w;c.stroke();add(()=>{c.strokeStyle='#fff';c.lineWidth=w*.4;c.stroke()})};
 const wingP=(sg,col1,col2)=>{c.beginPath();c.moveTo(32+sg*4,36);c.bezierCurveTo(32+sg*12,14,32+sg*24,8,32+sg*30,10);c.quadraticCurveTo(32+sg*27,18,32+sg*29,22);c.quadraticCurveTo(32+sg*22,24,32+sg*26,30);c.quadraticCurveTo(32+sg*18,31,32+sg*20,38);c.quadraticCurveTo(32+sg*12,38,32+sg*4,44);c.closePath();c.fillStyle=lg(32,10,32+sg*28,40,col1,col2);c.fill();ol(1.8);
  c.strokeStyle='rgba(120,100,80,.5)';c.lineWidth=.9;for(let i=0;i<3;i++){c.beginPath();c.moveTo(32+sg*(8+i*5),34-i*4);c.quadraticCurveTo(32+sg*(16+i*5),24-i*5,32+sg*(24+i*2),16+i*4);c.stroke()}};
 switch(id){
 case 'b_saint':case 'iai':{const kt=(x,y,a,l)=>{c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(-2.4,0);c.quadraticCurveTo(-3.4,-l*.6,1.6,-l);c.lineTo(3.4,-l+5);c.quadraticCurveTo(2,-l*.55,2.4,0);c.closePath();c.fillStyle=lg(-3,0,3,0,'#ffffff','#e6ecf5','#9aa8bc');c.fill();ol(1.6);
   c.beginPath();c.ellipse(0,1.5,6,2.4,0,0,7);c.fillStyle='#2a2a30';c.fill();ol(1.2);c.fillStyle='#1a1420';c.fillRect(-2.2,3,4.4,13);c.strokeStyle=OLc;c.lineWidth=1.2;c.strokeRect(-2.2,3,4.4,13);c.strokeStyle='#d8203e';c.lineWidth=1;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-2.2,5+i*4);c.lineTo(2.2,7+i*4);c.moveTo(2.2,5+i*4);c.lineTo(-2.2,7+i*4);c.stroke()}c.restore()};
  if(id==='iai'){add(()=>{c.fillStyle=lg(2,40,62,22,'rgba(255,120,150,0)','rgba(255,230,236,.95)','rgba(255,120,150,0)');c.beginPath();c.moveTo(2,44);c.quadraticCurveTo(30,22,62,20);c.quadraticCurveTo(34,30,2,44);c.fill();c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1.2;for(let i=0;i<4;i++){c.beginPath();c.moveTo(4+i*6,52-i*2);c.lineTo(22+i*6,52-i*2);c.stroke()}});kt(22,52,1.05,40);spark(52,22,5)}
  else{halo(32,30,22,'#ff9ab0',.6);kt(24,54,.55,42);spark(46,12,4.5);add(()=>{c.fillStyle='#ffb0c8';for(const [x,y] of [[14,18],[50,40],[40,52]]){c.beginPath();c.ellipse(x,y,3,1.6,.6,0,7);c.fill()}})}break}
 case 'wave':{for(let i=0;i<3;i++)add(()=>{c.globalAlpha=.45+i*.27;c.beginPath();c.arc(14+i*12,32,22,-1.1,1.1);c.arc(8+i*12,32,18,1.05,-1.05,true);c.closePath();c.fillStyle=lg(0,10,0,54,'#ffe6ee','#ff6a90','#ffe6ee');c.fill()});spark(54,32,5);break}
 case 'heaven':{add(()=>{c.fillStyle=lg(32,0,32,64,'rgba(255,230,240,.9)','rgba(255,150,190,.1)');c.fillRect(0,0,64,64)});for(const [x,y,l] of [[16,40,22],[32,52,30],[48,38,22]])blade(x,y,Math.PI,l,2.6,{c1:'#ffffff',c2:'#e8a0b8',gem:'#d8203e'});c.beginPath();c.ellipse(32,56,22,4,0,0,7);c.strokeStyle='rgba(255,200,220,.9)';c.lineWidth=2;c.stroke();break}
 case 'b_necro':case 'bone':case 'drain':case 'reaper':{const skl=(x,y,r)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=rg(x-r*.3,y-r*.3,0,r*1.2,'#ffffff','#e8e2d0','#a89f88');c.fill();ol(1.6);c.beginPath();rr(c,x-r*.55,y+r*.55,r*1.1,r*.6,2);c.fill();ol(1.2);c.fillStyle='#120a10';c.beginPath();c.ellipse(x-r*.38,y,r*.24,r*.3,0,0,7);c.ellipse(x+r*.38,y,r*.24,r*.3,0,0,7);c.fill();add(()=>{c.fillStyle='#8dff6a';c.beginPath();c.arc(x-r*.38,y,r*.12,0,7);c.arc(x+r*.38,y,r*.12,0,7);c.fill()})};
  if(id==='bone'){add(()=>glow(c,32,32,26,'#8dff6a',.6));c.save();c.translate(32,32);c.rotate(-.75);c.beginPath();c.moveTo(-3,22);c.lineTo(-3,-14);c.lineTo(0,-28);c.lineTo(3,-14);c.lineTo(3,22);c.closePath();c.fillStyle=lg(-3,0,3,0,'#ffffff','#e8e2d0','#a89f88');c.fill();ol(1.6);for(const y of [22,-6]){c.beginPath();c.arc(-3.5,y,3.4,0,7);c.arc(3.5,y,3.4,0,7);c.fillStyle='#efe8d6';c.fill();ol(1.2)}c.restore();for(let i=0;i<3;i++)spark(12+i*6,48-i*4,2.4,'#b8ff9a')}
  else if(id==='drain'){add(()=>glow(c,32,34,24,'#3aff6a',.7));for(let i=0;i<6;i++){const a=i/6*6.28;add(()=>{c.strokeStyle='rgba(140,255,110,.85)';c.lineWidth=2.2;c.beginPath();c.moveTo(32+Math.cos(a)*28,34+Math.sin(a)*28);c.quadraticCurveTo(32+Math.cos(a+.8)*16,34+Math.sin(a+.8)*16,32+Math.cos(a)*9,34+Math.sin(a)*9);c.stroke()})}c.beginPath();c.moveTo(32,22);c.quadraticCurveTo(42,36,32,44);c.quadraticCurveTo(22,36,32,22);c.fillStyle=lg(0,22,0,44,'#ff8a9a','#c0102a');c.fill();ol(1.6)}
  else if(id==='reaper'){add(()=>glow(c,36,24,26,'#8dff6a',.7));c.save();c.translate(36,30);c.rotate(.35);c.fillStyle=lg(-2,0,2,0,'#5a4a6a','#2a2032');c.fillRect(-2,-22,4,48);c.strokeStyle=OLc;c.lineWidth=1.2;c.strokeRect(-2,-22,4,48);
   c.beginPath();c.moveTo(1,-20);c.quadraticCurveTo(-18,-34,-38,-16);c.quadraticCurveTo(-20,-24,-1,-12);c.closePath();c.fillStyle=lg(-30,-30,0,-10,'#ffffff','#c8ccd6','#7a7f8c');c.fill();ol(1.8);c.restore();skl(20,46,7)}
  else{add(()=>glow(c,32,30,24,'#8dff6a',.8));skl(32,30,14);spark(50,14,4,'#b8ff9a');spark(14,48,3,'#b8ff9a')}break}
 case 'b_dragoon':case 'leap':{c.save();c.translate(id==='leap'?34:32,id==='leap'?36:32);c.rotate(id==='leap'?2.6:.75);c.fillStyle=lg(-2,0,2,0,'#8a2a2e','#4a1216');c.fillRect(-2,-8,4,40);c.strokeStyle=OLc;c.lineWidth=1.2;c.strokeRect(-2,-8,4,40);
  c.beginPath();c.moveTo(-3.6,-8);c.quadraticCurveTo(-7,-20,0,-34);c.quadraticCurveTo(7,-20,3.6,-8);c.closePath();c.fillStyle=lg(-4,0,4,0,'#ffffff','#dfe6ee','#8b9bb0');c.fill();ol(1.6);
  c.beginPath();c.moveTo(-2,-8);c.quadraticCurveTo(-9,-8,-11,-14);c.quadraticCurveTo(-5,-12,0,-12);c.quadraticCurveTo(5,-12,11,-14);c.quadraticCurveTo(9,-8,2,-8);c.closePath();c.fillStyle='#e0a030';c.fill();ol(1.2);c.fillStyle='#ff4a2a';c.beginPath();c.moveTo(-1,-6);c.quadraticCurveTo(-8,-2,-6,6);c.lineTo(0,-3);c.fill();c.restore();
  if(id==='leap'){for(let i=0;i<3;i++){c.beginPath();c.ellipse(32,54,10+i*8,3+i*2,0,0,7);c.strokeStyle=`rgba(255,180,120,${.9-i*.25})`;c.lineWidth=2.4-i*.5;c.stroke()}for(let i=0;i<3;i++)add(()=>{c.strokeStyle='rgba(255,220,180,.7)';c.lineWidth=1.4;c.beginPath();c.moveTo(48+i*5,6+i*3);c.lineTo(42+i*5,20+i*3);c.stroke()})}else spark(50,12,4.5);break}
 case 'breath':{add(()=>glow(c,30,34,28,'#ff7a1a',.8));for(const [x,y,r] of [[46,34,12],[34,30,10],[24,38,8],[14,32,6]])flame(x,y,r);c.save();c.translate(10,34);c.beginPath();c.moveTo(-8,-10);c.quadraticCurveTo(6,-10,10,-2);c.lineTo(4,2);c.lineTo(10,6);c.quadraticCurveTo(4,12,-8,10);c.closePath();c.fillStyle=lg(0,-10,0,10,'#c0302a','#5a0a0a');c.fill();ol(1.6);c.fillStyle='#ffd04a';c.beginPath();c.arc(1,-4,1.6,0,7);c.fill();c.restore();break}
 case 'dragon':{add(()=>glow(c,34,30,28,'#ff5a1a',.9));c.beginPath();c.moveTo(6,56);c.bezierCurveTo(10,30,40,58,40,34);c.strokeStyle=OLc;c.lineWidth=11;c.stroke();c.strokeStyle=lg(6,56,40,34,'#8a1a10','#ff6a2a');c.lineWidth=8;c.stroke();
  c.save();c.translate(42,28);c.rotate(-.5);c.beginPath();c.moveTo(-8,-6);c.quadraticCurveTo(10,-12,18,-2);c.lineTo(10,0);c.lineTo(17,5);c.quadraticCurveTo(6,10,-8,7);c.closePath();c.fillStyle=lg(0,-10,0,10,'#ff7a3a','#a01a0a');c.fill();ol(1.6);
  c.beginPath();c.moveTo(-4,-6);c.quadraticCurveTo(-10,-16,-16,-18);c.quadraticCurveTo(-8,-10,-8,-4);c.fillStyle='#e0a030';c.fill();ol(1.2);c.fillStyle='#fff6c2';c.beginPath();c.arc(4,-3,1.8,0,7);c.fill();c.restore();flame(58,18,6);break}
 case 'b_knight':halo(30,30,20,'#bfe0ff',.6);blade(26,44,.62,30,3.6);spark(47,12,4.5);spark(18,20,2.6,'#cfe6ff');break;
 case 'shock':{for(let i=0;i<3;i++){c.beginPath();c.ellipse(32,48,12+i*8,4+i*2.6,0,0,7);c.strokeStyle=`rgba(170,210,255,${.9-i*.25})`;c.lineWidth=3-i*.6;c.stroke()}
  add(()=>{c.fillStyle=lg(0,20,0,52,'rgba(150,200,255,0)','rgba(150,200,255,.6)');c.fillRect(14,18,36,32)});shield(32,30,1.05);
  bolt([[8,22],[15,27],[11,30],[19,36]],2.4,'#bfe0ff');bolt([[56,22],[49,27],[53,30],[45,36]],2.4,'#bfe0ff');break}
 case 'aegis':{halo(32,32,26,'#ffe27a',.8);c.beginPath();c.arc(32,32,24,0,7);c.strokeStyle='rgba(255,240,180,.9)';c.lineWidth=2.4;c.stroke();
  for(let i=0;i<8;i++){const a=i*Math.PI/4;add(()=>{c.fillStyle='rgba(255,240,180,.8)';c.beginPath();c.arc(32+Math.cos(a)*24,32+Math.sin(a)*24,1.8,0,7);c.fill()})}
  shield(32,32,1.15,'#f6efe0');spark(50,14,4);spark(14,48,3);break}
 case 'judge':{add(()=>{c.fillStyle=lg(32,0,32,64,'rgba(255,250,210,.95)','rgba(255,220,120,.25)');c.beginPath();c.moveTo(22,0);c.lineTo(42,0);c.lineTo(38,56);c.lineTo(26,56);c.fill()});
  blade(32,14,Math.PI,32,4,{c1:'#ffffff',c2:'#ffd98a',fuller:'rgba(255,190,60,.9)',gem:'#ff4d6d'});
  c.beginPath();c.ellipse(32,55,20,5,0,0,7);c.strokeStyle='#ffe27a';c.lineWidth=2.6;c.stroke();add(()=>glow(c,32,54,16,'#fff2b0',.9));spark(12,14,3);spark(52,26,3.5);break}
 case 'b_archer':{c.save();c.translate(14,32);c.beginPath();c.arc(0,0,26,-1.1,1.1);c.strokeStyle=OLc;c.lineWidth=7.4;c.stroke();c.strokeStyle=lg(0,-26,0,26,'#d9a86b','#7a4a22','#d9a86b');c.lineWidth=4.6;c.stroke();
  c.strokeStyle='#ffd166';c.lineWidth=1.6;c.beginPath();c.arc(0,0,26,-.35,.35);c.stroke();c.fillStyle='#3fa65a';for(const a of [-.8,.8]){c.save();c.rotate(a);c.beginPath();c.ellipse(26,0,1.8,3.6,0,0,7);c.fill();c.restore()}
  const ex=26*Math.cos(1.1),ey=26*Math.sin(1.1);c.strokeStyle='#f4f1e6';c.lineWidth=1.2;c.beginPath();c.moveTo(ex,-ey);c.lineTo(2,0);c.lineTo(ex,ey);c.stroke();c.restore();
  arrow(16,32,Math.PI/2,38);add(()=>{c.strokeStyle='rgba(200,255,160,.6)';c.lineWidth=1.4;for(let i=0;i<3;i++){c.beginPath();c.moveTo(6,26+i*6);c.lineTo(14,26+i*6);c.stroke()}});spark(58,32,3.5);break}
 case 'rain':{for(let i=0;i<7;i++){const x=8+i*8,y=10+((i*37)%17);add(()=>{c.strokeStyle='rgba(200,255,160,.5)';c.lineWidth=1.6;c.beginPath();c.moveTo(x-6,y-14);c.lineTo(x,y);c.stroke()});arrow(x,y+16,Math.PI*1.08,16,'#fff')}
  c.beginPath();c.ellipse(32,56,22,4,0,0,7);c.fillStyle='rgba(20,40,10,.5)';c.fill();break}
 case 'flip':{c.beginPath();c.arc(26,34,18,Math.PI*.15,Math.PI*1.55);c.strokeStyle=OLc;c.lineWidth=7;c.stroke();c.strokeStyle=lg(10,20,40,50,'#ffffff','#7affe0');c.lineWidth=4.4;c.stroke();
  c.beginPath();c.moveTo(16,12);c.lineTo(10,24);c.lineTo(22,22);c.closePath();c.fillStyle='#fff';c.fill();ol(1.4);
  arrow(42,30,Math.PI/2,22);arrow(42,40,Math.PI/2*1.04,18);add(()=>glow(c,58,30,8,'#aaffee'));spark(57,30,3);break}
 case 'storm':{add(()=>{for(let i=0;i<3;i++){c.beginPath();c.ellipse(22+i*9,32,5,15-i*3,0,0,7);c.strokeStyle=`rgba(190,240,255,${.9-i*.25})`;c.lineWidth=2.2;c.stroke()}});
  c.save();c.scale(1.35,1.35);arrow(4,23.7,Math.PI/2,36,'#fff','#4fd0ff');c.restore();add(()=>{glow(c,56,32,12,'#bff4ff');c.strokeStyle='rgba(190,240,255,.8)';c.lineWidth=1.4;for(const y of [22,42]){c.beginPath();c.moveTo(6,y);c.lineTo(40,32+(y-32)*.3);c.stroke()}});spark(58,32,5);break}
 case 'b_barb':{c.save();c.translate(30,36);c.rotate(.55);c.fillStyle=lg(-3,0,3,0,'#a06a3a','#5a3418');c.fillRect(-2.8,-28,5.6,44);c.strokeStyle=OLc;c.lineWidth=1.4;c.strokeRect(-2.8,-28,5.6,44);
  c.fillStyle='#3a2010';for(let i=0;i<4;i++)c.fillRect(-2.8,4+i*3,5.6,1.4);
  c.beginPath();c.moveTo(2,-30);c.quadraticCurveTo(26,-30,22,-6);c.quadraticCurveTo(14,-12,2,-12);c.closePath();c.fillStyle=lg(2,-30,22,-6,'#ffffff','#c4ccd6','#6a7380');c.fill();ol(2);
  c.beginPath();c.moveTo(-2,-28);c.quadraticCurveTo(-14,-26,-12,-14);c.quadraticCurveTo(-6,-16,-2,-15);c.closePath();c.fillStyle=lg(-12,-28,-2,-14,'#c4ccd6','#6a7380');c.fill();ol(1.5);
  c.strokeStyle='#fff';c.lineWidth=1.2;c.beginPath();c.moveTo(21,-8);c.quadraticCurveTo(24,-24,10,-28);c.stroke();c.fillStyle='#b5502f';c.beginPath();c.arc(8,-21,2,0,7);c.fill();c.restore();spark(50,14,4,'#ffd9a8');break}
 case 'spin':{for(let i=0;i<4;i++){c.beginPath();c.arc(32,32,7+i*6.5,i*1.7,i*1.7+4.2);c.strokeStyle=OLc;c.lineWidth=5.2;c.stroke();c.strokeStyle=lg(0,0,64,64,'#fff2c0','#ff9a3a',shade('#ff6a1a',-.1*i));c.lineWidth=3.2;c.stroke()}
  add(()=>glow(c,32,32,16,'#ffcf80',.9));c.save();c.translate(32,32);c.rotate(-.7);c.scale(.6,.6);c.translate(-30,-36);c.rotate(0);c.restore();spark(32,32,6);break}
 case 'slam':{c.fillStyle=lg(0,40,0,64,'#7a4a24','#3a200c');c.beginPath();c.moveTo(0,46);c.lineTo(14,40);c.lineTo(22,46);c.lineTo(32,38);c.lineTo(42,46);c.lineTo(52,40);c.lineTo(64,46);c.lineTo(64,64);c.lineTo(0,64);c.fill();ol(1.6);
  add(()=>{glow(c,32,44,20,'#ffb35a',.9);c.strokeStyle='#ffd08a';c.lineWidth=2;c.beginPath();c.moveTo(32,44);c.lineTo(24,56);c.moveTo(32,44);c.lineTo(42,58);c.moveTo(32,44);c.lineTo(50,50);c.moveTo(32,44);c.lineTo(14,52);c.stroke()});
  for(const [x,y,r] of [[14,30,3],[50,28,3.6],[22,22,2.4],[44,18,2.2]]){c.beginPath();c.moveTo(x,y-r);c.lineTo(x+r,y);c.lineTo(x,y+r);c.lineTo(x-r,y);c.closePath();c.fillStyle='#8a5a32';c.fill();ol(1)}
  c.save();c.translate(32,40);c.rotate(.25);c.fillStyle=lg(0,0,0,-26,'#5a3418','#a06a3a');c.fillRect(-2.4,-30,4.8,26);c.strokeStyle=OLc;c.lineWidth=1.2;c.strokeRect(-2.4,-30,4.8,26);c.beginPath();rr(c,-12,-6,24,10,2);c.fillStyle=lg(0,-6,0,4,'#ffffff','#9aa1aa','#4a5058');c.fill();ol(2);c.restore();break}
 case 'fury':{add(()=>glow(c,32,36,26,'#ff3a1a',.9));flame(32,38,17,['#fff6c2','#ffd04a','#ff6a1a','#a8140a']);
  c.fillStyle='#2a0608';for(const sg of [-1,1]){c.beginPath();c.moveTo(32+sg*3,34);c.lineTo(32+sg*11,30);c.lineTo(32+sg*9,37);c.closePath();c.fill()}
  add(()=>{c.fillStyle='#fff3b0';for(const sg of [-1,1]){c.beginPath();c.arc(32+sg*7,33.5,1.6,0,7);c.fill()}});for(const [x,y] of [[12,18],[52,14],[54,44],[10,46]])spark(x,y,3,'#ffcf80');break}
 case 'b_rogue':{blade(24,46,.5,18,3,{c1:'#ffffff',c2:'#a998e0',fuller:'rgba(140,110,220,.9)',gem:'#d23c3c',grip:7});blade(40,46,-.5,18,3,{c1:'#ffffff',c2:'#a998e0',fuller:'rgba(140,110,220,.9)',gem:'#d23c3c',grip:7});spark(32,10,4,'#e2d4ff');break}
 case 'dash':{for(let i=0;i<4;i++){add(()=>{c.globalAlpha=.18+i*.18;c.fillStyle='#b39bff';c.beginPath();c.ellipse(12+i*9,34,6,13,0,0,7);c.fill()})}
  c.beginPath();c.moveTo(8,48);c.quadraticCurveTo(30,44,56,18);c.strokeStyle=OLc;c.lineWidth=6;c.stroke();c.strokeStyle=lg(8,48,56,18,'rgba(180,160,255,0)','#ffffff');c.lineWidth=3.6;c.stroke();
  blade(46,28,.8,14,2.6,{c1:'#fff',c2:'#a998e0',guard:0});spark(56,16,4.5);break}
 case 'venom':{for(let i=-1;i<=1;i++)blade(32+i*11,46,i*.32,16,2.6,{c1:'#e8ffd8',c2:'#5aa83a',fuller:'rgba(90,200,60,.9)',gem:'#7ed957',grip:6});
  for(const [x,y,r] of [[18,20,3],[46,16,2.4],[30,10,2],[50,30,2]]){c.beginPath();c.moveTo(x,y-r*1.6);c.quadraticCurveTo(x+r,y,x,y+r);c.quadraticCurveTo(x-r,y,x,y-r*1.6);c.fillStyle=lg(x,y-r,x,y+r,'#e8ffb0','#5ad02a');c.fill();ol(1)}
  add(()=>glow(c,32,50,14,'#9dff5a',.6));break}
 case 'thousand':{add(()=>{for(let i=0;i<7;i++){c.save();c.translate(32,32);c.rotate(i*Math.PI/7+.2);c.beginPath();c.moveTo(-28,0);c.quadraticCurveTo(0,-4,28,0);c.quadraticCurveTo(0,1.5,-28,0);c.fillStyle=i%2?'#e2a8ff':'#ffffff';c.fill();c.restore()}glow(c,32,32,14,'#e2a8ff')});
  c.beginPath();c.arc(32,32,5.5,0,7);c.fillStyle=rg(31,31,0,6,'#fff','#c77dff','#5a1a8a');c.fill();ol(1.4);spark(32,32,7);break}
 case 'b_mage':{add(()=>glow(c,38,22,22,'#7ad0ff',1));c.save();c.translate(36,28);c.rotate(.55);c.fillStyle=lg(-2,0,2,0,'#a07040','#5a3418');c.fillRect(-2,0,4,38);c.strokeStyle=OLc;c.lineWidth=1.2;c.strokeRect(-2,0,4,38);
  c.fillStyle='#e0b23c';c.fillRect(-3,10,6,2.4);c.fillRect(-3,24,6,2.4);
  c.beginPath();c.moveTo(-7,1);c.quadraticCurveTo(-9,-10,0,-14);c.quadraticCurveTo(9,-10,7,1);c.lineTo(3,1);c.quadraticCurveTo(4,-7,0,-9);c.quadraticCurveTo(-4,-7,-3,1);c.closePath();c.fillStyle=lg(0,-14,0,1,'#ffe07a','#b07a14');c.fill();ol(1.3);
  c.beginPath();c.moveTo(0,-14);c.lineTo(5,-6);c.lineTo(0,1);c.lineTo(-5,-6);c.closePath();c.fillStyle=lg(-5,-14,5,1,'#ffffff','#9fdcff','#2f7fd0');c.fill();ol(1.3);c.restore();spark(38,22,6);spark(16,40,2.6,'#bfe8ff');break}
 case 'fireball':{add(()=>{c.fillStyle=lg(6,54,34,30,'rgba(255,120,30,0)','rgba(255,160,60,.8)');c.beginPath();c.moveTo(4,56);c.quadraticCurveTo(16,40,30,30);c.lineTo(40,40);c.quadraticCurveTo(22,50,4,56);c.fill()});
  add(()=>glow(c,38,28,24,'#ff8a2a',1));c.save();c.translate(38,28);c.rotate(.8);flame(0,0,14);c.restore();c.beginPath();c.arc(38,28,6,0,7);c.fillStyle=rg(37,27,0,6,'#ffffff','#fff2a0');c.fill();for(const [x,y] of [[14,18],[50,50],[20,44]])spark(x,y,2.6,'#ffd08a');break}
 case 'frost':{add(()=>glow(c,32,32,26,'#bff0ff',.9));for(let i=0;i<6;i++){c.save();c.translate(32,32);c.rotate(i*Math.PI/3);
   c.beginPath();c.moveTo(-3,0);c.lineTo(-2.4,-20);c.lineTo(0,-26);c.lineTo(2.4,-20);c.lineTo(3,0);c.closePath();c.fillStyle=lg(-3,0,3,0,'#ffffff','#bff0ff','#4fb0e8');c.fill();ol(1.3);
   for(const sg of [-1,1]){c.beginPath();c.moveTo(0,-13);c.lineTo(sg*7,-19);c.lineTo(sg*5.6,-20.6);c.lineTo(0,-16);c.closePath();c.fillStyle='#e8fbff';c.fill();ol(1)}c.restore()}
  c.beginPath();c.arc(32,32,6,0,7);c.fillStyle=rg(31,31,0,6,'#fff','#9fe4ff','#2f8fd0');c.fill();ol(1.4);spark(32,32,7);break}
 case 'meteor':{for(let i=0;i<3;i++){const ox=i*14-10,oy=i*-6;add(()=>{c.strokeStyle=lg(62+ox,-4+oy,30+ox,30+oy,'rgba(255,120,40,0)','rgba(255,170,80,.9)');c.lineWidth=9-i*2;c.beginPath();c.moveTo(62+ox,oy-4);c.lineTo(30+ox*.7,30+oy*.6);c.stroke()})}
  for(const [x,y,r] of [[26,38,11],[44,20,6],[12,22,4.5]]){add(()=>glow(c,x,y,r*2.2,'#ff6a2a',.9));c.beginPath();for(let k=0;k<9;k++){const a=k/9*Math.PI*2,rr2=r*(.82+((k*7)%3)*.1);c.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2)}c.closePath();c.fillStyle=rg(x-r*.3,y-r*.3,0,r,'#ffe0a0','#d2501a','#5a1a0a');c.fill();ol(1.6)}
  c.beginPath();c.ellipse(32,58,24,4,0,0,7);c.fillStyle='rgba(255,120,40,.35)';c.fill();break}
 case 'b_cleric':{add(()=>glow(c,32,32,24,'#ffe28a',1));c.save();c.translate(32,38);c.scale(1.2,1.2);
  c.beginPath();c.moveTo(-18,-3);c.lineTo(0,1);c.lineTo(18,-3);c.lineTo(17,8);c.lineTo(0,12);c.lineTo(-17,8);c.closePath();c.fillStyle=lg(0,-3,0,12,'#c0392b','#6a1414');c.fill();ol(1.6);
  for(const sg of [-1,1]){c.beginPath();c.moveTo(sg*16,-6);c.quadraticCurveTo(sg*8,-10,0,-3);c.lineTo(0,8);c.quadraticCurveTo(sg*8,3,sg*16,5);c.closePath();c.fillStyle=lg(sg*16,-8,0,8,'#ffffff','#f4e3b8');c.fill();ol(1.1);
   c.strokeStyle='rgba(140,110,70,.6)';c.lineWidth=.6;for(let i=0;i<3;i++){c.beginPath();c.moveTo(sg*2.5,-2+i*2.4);c.quadraticCurveTo(sg*7,-4+i*2,sg*13,-3+i*2.5);c.stroke()}}
  c.restore();add(()=>{c.fillStyle='#fff8d0';c.fillRect(30.5,8,3,16);c.fillRect(25,13,14,3)});spark(48,12,3.6);spark(14,22,2.6);break}
 case 'holy':{add(()=>{c.fillStyle=lg(32,0,32,64,'rgba(255,250,220,.95)','rgba(255,230,140,.2)');c.beginPath();c.moveTo(20,0);c.lineTo(44,0);c.lineTo(50,64);c.lineTo(14,64);c.fill()});
  c.beginPath();c.moveTo(28.5,8);c.lineTo(35.5,8);c.lineTo(35.5,20);c.lineTo(46,20);c.lineTo(46,27);c.lineTo(35.5,27);c.lineTo(35.5,52);c.lineTo(28.5,52);c.lineTo(28.5,27);c.lineTo(18,27);c.lineTo(18,20);c.lineTo(28.5,20);c.closePath();c.fillStyle=lg(18,8,46,52,'#ffffff','#ffe9a0','#e0a020');c.fill();ol(2);
  c.beginPath();c.ellipse(32,23,15,4.5,0,0,7);c.strokeStyle='#ffe27a';c.lineWidth=2;c.stroke();for(const [x,y] of [[12,40],[52,44],[50,12]])spark(x,y,3);break}
 case 'hammer':{add(()=>glow(c,32,30,24,'#ffe07a',.9));c.save();c.translate(32,34);c.rotate(-.45);
  c.fillStyle=lg(-2,0,2,0,'#fff3c0','#c99a2a');c.fillRect(-2.6,-6,5.2,30);c.strokeStyle=OLc;c.lineWidth=1.3;c.strokeRect(-2.6,-6,5.2,30);
  c.beginPath();rr(c,-14,-20,28,14,3);c.fillStyle=lg(0,-20,0,-6,'#fffbe0','#ffd34d','#a07010');c.fill();ol(2);
  c.fillStyle='#fff';c.fillRect(-1.6,-19,3.2,12);c.fillRect(-6,-15,12,3);c.beginPath();c.arc(0,26,3.4,0,7);c.fillStyle='#ffd34d';c.fill();ol(1.2);c.restore();
  add(()=>{c.strokeStyle='rgba(255,240,180,.8)';c.lineWidth=2;c.beginPath();c.arc(32,32,24,3.6,5.4);c.stroke()});spark(14,14,4);spark(52,50,3);break}
 case 'angel':{add(()=>glow(c,32,30,26,'#fff6e0',1));wingP(-1,'#ffffff','#e8d8ff');wingP(1,'#ffffff','#e8d8ff');
  c.beginPath();c.ellipse(32,14,9,2.8,0,0,7);c.strokeStyle='#ffe27a';c.lineWidth=2.4;c.stroke();add(()=>glow(c,32,14,10,'#fff2a0'));
  c.beginPath();c.arc(32,30,5,0,7);c.fillStyle=rg(31,29,0,5,'#fff','#ffe9a0');c.fill();ol(1.2);c.beginPath();c.moveTo(27,36);c.lineTo(37,36);c.lineTo(40,52);c.lineTo(24,52);c.closePath();c.fillStyle=lg(0,36,0,52,'#ffffff','#e8dcff');c.fill();ol(1.4);break}
 case 'dodge':{for(let i=0;i<3;i++){add(()=>{c.globalAlpha=.2+i*.25;c.fillStyle='#bfe8ff';c.beginPath();c.arc(16+i*10,30,9,0,7);c.fill();c.beginPath();rr(c,9+i*10,38,14,12,4);c.fill()})}
  c.beginPath();c.arc(44,28,9,0,7);c.fillStyle=rg(42,26,0,9,'#ffffff','#9fd4ff');c.fill();ol(1.8);c.beginPath();rr(c,37,37,15,13,4);c.fillStyle=lg(0,37,0,50,'#ffffff','#7fb8e8');c.fill();ol(1.8);
  c.beginPath();c.moveTo(6,56);c.lineTo(52,56);c.strokeStyle=OLc;c.lineWidth=5;c.stroke();c.strokeStyle=lg(6,0,52,0,'rgba(255,255,255,0)','#ffffff');c.lineWidth=3;c.stroke();
  c.beginPath();c.moveTo(60,56);c.lineTo(50,50);c.lineTo(50,62);c.closePath();c.fillStyle='#fff';c.fill();ol(1.4);spark(56,16,3.6);break}
 case 'potion':{add(()=>glow(c,32,40,22,'#ff4a5a',.8));c.beginPath();rr(c,26,6,12,8,2);c.fillStyle=lg(0,6,0,14,'#d9a86b','#7a4a22');c.fill();ol(1.6);
  c.beginPath();c.moveTo(27,14);c.lineTo(37,14);c.lineTo(37,22);c.quadraticCurveTo(50,28,49,42);c.quadraticCurveTo(48,57,32,57);c.quadraticCurveTo(16,57,15,42);c.quadraticCurveTo(14,28,27,22);c.closePath();
  c.fillStyle=lg(15,20,49,57,'rgba(255,255,255,.9)','rgba(220,235,245,.6)');c.fill();ol(2.2);
  c.save();c.clip();c.beginPath();c.moveTo(12,36);c.quadraticCurveTo(24,32,32,36);c.quadraticCurveTo(42,40,52,35);c.lineTo(52,60);c.lineTo(12,60);c.closePath();c.fillStyle=lg(0,34,0,58,'#ff6a7a','#d4142a','#7a0614');c.fill();
  add(()=>{c.fillStyle='rgba(255,200,210,.8)';for(const [x,y,r] of [[26,46,2.4],[36,50,1.6],[32,42,1.2]]){c.beginPath();c.arc(x,y,r,0,7);c.fill()}});c.restore();
  c.beginPath();c.moveTo(20,32);c.quadraticCurveTo(18,42,22,50);c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=2.2;c.stroke();spark(46,26,3.4);break}
 }
 // viền tối + bóng kính phía trên
 c.fillStyle=rg(32,32,24,46,'rgba(0,0,0,0)','rgba(0,0,0,.55)');c.fillRect(0,0,64,64);
 c.save();c.beginPath();c.ellipse(26,8,34,16,-.25,0,7);c.clip();c.fillStyle=lg(0,-6,0,24,'rgba(255,255,255,.32)','rgba(255,255,255,0)');c.fillRect(0,0,64,64);c.restore();
 c.restore()}
