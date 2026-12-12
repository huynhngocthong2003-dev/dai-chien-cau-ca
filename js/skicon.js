'use strict';
// ================= BIỂU TƯỢNG RIÊNG CHO TỪNG CHIÊU (nhánh mới, dung hợp, Mục sư) =================
// Mỗi chiêu một hình vẽ tay riêng (khung 64×64), không mượn rồi nhuộm màu biểu tượng cũ nữa.
let X=null;
const SKOL='#140a12';
const sLG=(x0,y0,x1,y1,...st)=>{const g=X.createLinearGradient(x0,y0,x1,y1);st.forEach((v,i)=>g.addColorStop(i/(st.length-1),v));return g};
const sRG=(x,y,r0,r1,...st)=>{const g=X.createRadialGradient(x,y,r0,x,y,r1);st.forEach((v,i)=>g.addColorStop(i/(st.length-1),v));return g};
const sOL=(w=2)=>{X.strokeStyle=SKOL;X.lineWidth=w;X.stroke()};
const sADD=f=>{X.save();X.globalCompositeOperation='lighter';f();X.restore()};
const sGL=(x,y,r,col,a=1)=>sADD(()=>glow(X,x,y,r,col,a));
const sSPK=(x,y,r,col='#fff')=>sADD(()=>{X.fillStyle=col;X.beginPath();X.moveTo(x,y-r);X.quadraticCurveTo(x,y,x+r,y);X.quadraticCurveTo(x,y,x,y+r);X.quadraticCurveTo(x,y,x-r,y);X.quadraticCurveTo(x,y,x,y-r);X.fill()});
const sT=(x,y,a,s,f)=>{X.save();X.translate(x,y);if(a)X.rotate(a);if(s&&s!==1)X.scale(s,s);f();X.restore()};
// ---- hình cơ bản ----
const F={
 flame(x,y,s=1,c1='#ffd060',c2='#ff4a10'){sGL(x,y-4*s,22*s,c2,.5);sT(x,y,0,s,()=>{X.beginPath();X.moveTo(0,-22);X.bezierCurveTo(10,-10,13,0,9,9);X.quadraticCurveTo(0,18,-9,9);X.bezierCurveTo(-13,0,-7,-6,-6,-12);X.quadraticCurveTo(-2,-8,-1,-11);X.quadraticCurveTo(0,-16,0,-22);X.closePath();
  X.fillStyle=sLG(0,-22,0,16,'#fff6c0',c1,c2);X.fill();sOL(1.6/s);X.beginPath();X.moveTo(0,-6);X.bezierCurveTo(5,0,6,5,3,10);X.quadraticCurveTo(0,13,-3,10);X.bezierCurveTo(-5,5,-3,1,0,-6);X.fillStyle='#fff8d8';X.fill()})},
 flake(x,y,r,col='#dff8ff'){sGL(x,y,r*1.3,'#9fe6ff',.6);for(const w of [[4,SKOL],[2.2,col]]){X.strokeStyle=w[1];X.lineWidth=w[0];X.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3,cx=Math.cos(a),sy=Math.sin(a);X.moveTo(x,y);X.lineTo(x+cx*r,y+sy*r);
  for(const t of [.55,.8]){const bx=x+cx*r*t,by=y+sy*r*t,l=r*.28;for(const d of [-.7,.7]){X.moveTo(bx,by);X.lineTo(bx+Math.cos(a+d)*l,by+Math.sin(a+d)*l)}}}X.stroke()}sSPK(x,y,r*.35)},
 shard(x,y,a,l,w,c1='#ffffff',c2='#6fc8ff'){sT(x,y,a,1,()=>{X.beginPath();X.moveTo(0,-l);X.lineTo(w,-l*.3);X.lineTo(0,0);X.lineTo(-w,-l*.3);X.closePath();X.fillStyle=sLG(-w,-l,w,0,c1,c2,shade(c2,-.4));X.fill();sOL(1.5);
  X.beginPath();X.moveTo(0,-l+2);X.lineTo(0,-2);X.strokeStyle='rgba(255,255,255,.85)';X.lineWidth=1;X.stroke()})},
 rock(x,y,s,col='#b08850'){sT(x,y,0,s,()=>{X.beginPath();X.moveTo(-10,4);X.lineTo(-8,-6);X.lineTo(-1,-10);X.lineTo(8,-7);X.lineTo(11,2);X.lineTo(5,9);X.lineTo(-6,9);X.closePath();X.fillStyle=sLG(-10,-10,10,10,shade(col,.4),col,shade(col,-.5));X.fill();sOL(1.6/s);
  X.beginPath();X.moveTo(-8,-6);X.lineTo(-1,-3);X.lineTo(8,-7);X.moveTo(-1,-3);X.lineTo(0,8);X.strokeStyle=shade(col,-.55);X.lineWidth=1/s;X.stroke()})},
 sword(x,y,a,l,w=3,col='#ffffff',gem='#3f7fe0',guard='#f0b62a'){sT(x,y,a,1,()=>{X.beginPath();X.moveTo(-w,0);X.lineTo(-w,-l);X.lineTo(0,-l-w*2.2);X.lineTo(w,-l);X.lineTo(w,0);X.closePath();X.fillStyle=sLG(-w,0,w,0,'#ffffff',col,shade(col,-.45));X.fill();sOL(1.6);
  X.beginPath();X.moveTo(0,-2);X.lineTo(0,-l);X.strokeStyle='rgba(255,255,255,.7)';X.lineWidth=w*.4;X.stroke();
  X.beginPath();X.moveTo(-w*3,1);X.quadraticCurveTo(0,-3,w*3,1);X.lineTo(w*2.4,4);X.quadraticCurveTo(0,2,-w*2.4,4);X.closePath();X.fillStyle=sLG(0,-2,0,5,'#fff3b0',guard,shade(guard,-.4));X.fill();sOL(1.3);
  X.fillStyle='#4a2a14';X.fillRect(-w*.7,4,w*1.4,8);X.strokeStyle=SKOL;X.lineWidth=1;X.strokeRect(-w*.7,4,w*1.4,8);X.beginPath();X.arc(0,13.5,w*.8,0,7);X.fillStyle=guard;X.fill();sOL(1);X.beginPath();X.arc(0,1.2,w*.55,0,7);X.fillStyle=gem;X.fill()})},
 bolt(pts,col='#bfe8ff'){sADD(()=>{X.strokeStyle=col;X.globalAlpha=.4;X.lineWidth=9;X.beginPath();pts.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.stroke()});
  for(const w of [[5,SKOL],[3,col],[1.2,'#ffffff']]){X.strokeStyle=w[1];X.lineWidth=w[0];X.beginPath();pts.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.stroke()}},
 cross(x,y,s,c1='#fff6c0',c2='#e8a92a'){sGL(x,y,24*s,'#fff0b0',.7);sT(x,y,0,s,()=>{X.beginPath();X.moveTo(-3,-18);X.lineTo(3,-18);X.lineTo(3,-8);X.lineTo(12,-8);X.lineTo(12,-2);X.lineTo(3,-2);X.lineTo(3,18);X.lineTo(-3,18);X.lineTo(-3,-2);X.lineTo(-12,-2);X.lineTo(-12,-8);X.lineTo(-3,-8);X.closePath();
  X.fillStyle=sLG(-12,-18,12,18,'#ffffff',c1,c2);X.fill();sOL(1.6/s);X.beginPath();X.arc(0,-5,2.4,0,7);X.fillStyle='#fff';X.fill()})},
 wing(x,y,s,dir,col='#fff6e0'){sT(x,y,0,s,()=>{X.scale(dir,1);for(let i=0;i<4;i++){X.save();X.rotate(-.9+i*.38);X.beginPath();X.ellipse(9+i,0,12-i,3.6,0,0,7);X.fillStyle=sLG(0,-4,0,4,'#ffffff',col,shade(col,-.3));X.fill();sOL(1.1/s);X.restore()}})},
 orb(x,y,r,col){sGL(x,y,r*1.8,col,.7);X.beginPath();X.arc(x,y,r,0,7);X.fillStyle=sRG(x-r*.35,y-r*.35,1,r,'#ffffff',col,shade(col,-.55));X.fill();sOL(1.6);X.beginPath();X.ellipse(x-r*.35,y-r*.4,r*.32,r*.18,-.6,0,7);X.fillStyle='rgba(255,255,255,.8)';X.fill()},
 leaf(x,y,a,s,col='#6ad060'){sT(x,y,a,s,()=>{X.beginPath();X.moveTo(0,0);X.quadraticCurveTo(7,-8,0,-18);X.quadraticCurveTo(-7,-8,0,0);X.fillStyle=sLG(-6,0,6,-18,shade(col,-.35),col,shade(col,.45));X.fill();sOL(1.3/s);
  X.beginPath();X.moveTo(0,-1);X.lineTo(0,-15);X.strokeStyle=shade(col,-.5);X.lineWidth=.9/s;X.stroke()})},
 skull(x,y,s,col='#ece4ff',eye='#c070ff'){sT(x,y,0,s,()=>{X.beginPath();X.arc(0,-3,10,Math.PI*.85,Math.PI*.15);X.lineTo(6,9);X.lineTo(-6,9);X.closePath();X.fillStyle=sLG(0,-13,0,9,'#ffffff',col,shade(col,-.4));X.fill();sOL(1.5/s);
  for(const d of [-4,4]){X.beginPath();X.ellipse(d,-2,3,3.4,0,0,7);X.fillStyle='#1a0a24';X.fill()}sGL(-4,-2,5,eye,.9);sGL(4,-2,5,eye,.9);X.beginPath();X.moveTo(0,2);X.lineTo(-1.5,5);X.lineTo(1.5,5);X.closePath();X.fillStyle='#1a0a24';X.fill();
  X.strokeStyle='#1a0a24';X.lineWidth=1;for(const d of [-3,0,3]){X.beginPath();X.moveTo(d,6);X.lineTo(d,9);X.stroke()}})},
 note(x,y,s,col='#fff0b0'){sT(x,y,0,s,()=>{X.beginPath();X.ellipse(-3,6,4.5,3.3,-.4,0,7);X.fillStyle=col;X.fill();sOL(1.3/s);X.fillStyle=col;X.fillRect(.6,-12,2.2,18);X.strokeStyle=SKOL;X.lineWidth=1/s;X.strokeRect(.6,-12,2.2,18);
  X.beginPath();X.moveTo(2.8,-12);X.quadraticCurveTo(10,-9,8,-2);X.quadraticCurveTo(7,-6,2.8,-7);X.closePath();X.fill();sOL(1/s)})},
 hand(x,y,s,col='#ffe0c0'){sT(x,y,0,s,()=>{X.beginPath();X.moveTo(-8,14);X.lineTo(-9,0);X.quadraticCurveTo(-10,-4,-8,-4);X.lineTo(-8,-14);X.quadraticCurveTo(-6,-17,-4,-14);X.lineTo(-4,-17);X.quadraticCurveTo(-2,-20,0,-17);X.lineTo(0,-18);X.quadraticCurveTo(2,-21,4,-18);X.lineTo(4,-15);X.quadraticCurveTo(6,-17,8,-14);
  X.lineTo(8,-2);X.quadraticCurveTo(12,-6,13,-3);X.quadraticCurveTo(12,4,8,9);X.lineTo(8,14);X.closePath();X.fillStyle=sLG(-9,-18,9,14,'#ffffff',col,shade(col,-.35));X.fill();sOL(1.5/s)})},
 shield(x,y,s,face='#e8c060',rim='#fff3b0'){sT(x,y,0,s,()=>{const P=()=>{X.beginPath();X.moveTo(-14,-16);X.quadraticCurveTo(0,-20,14,-16);X.lineTo(14,0);X.quadraticCurveTo(13,13,0,20);X.quadraticCurveTo(-13,13,-14,0);X.closePath()};
  P();X.fillStyle=sLG(-14,-18,14,18,rim,'#e8a92a','#8a5a06');X.fill();sOL(2/s);X.save();X.translate(0,1);X.scale(.78,.78);P();X.restore();X.fillStyle=sLG(-10,-14,10,16,shade(face,.35),face,shade(face,-.45));X.fill();sOL(1.2/s)})},
 comet(x,y,r,a,col='#ff7a3a'){sT(x,y,a,1,()=>{X.beginPath();X.moveTo(-r*.8,0);X.lineTo(0,-r*3.2);X.lineTo(r*.8,0);X.closePath();X.fillStyle=sLG(0,0,0,-r*3.2,col,'rgba(0,0,0,0)');X.fill()});F.orb(x,y,r,col)},
 beam(x,y,w,col){sADD(()=>{X.fillStyle=sLG(x-w,0,x+w,0,'rgba(0,0,0,0)',col,'rgba(0,0,0,0)');X.fillRect(x-w,0,w*2,y);X.fillStyle=sLG(x-w*.35,0,x+w*.35,0,'rgba(255,255,255,0)','#ffffff','rgba(255,255,255,0)');X.fillRect(x-w*.35,0,w*.7,y)});
  X.beginPath();X.ellipse(x,y,w*1.4,w*.45,0,0,7);X.strokeStyle=col;X.lineWidth=2;X.stroke()},
 vortex(x,y,r,col){sGL(x,y,r*1.2,col,.6);for(let k=0;k<3;k++){X.beginPath();for(let t=0;t<=1;t+=.04){const a=t*Math.PI*2.2+k*2.1,rr=r*(1-t*.8);const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr*.75;t?X.lineTo(px,py):X.moveTo(px,py)}
  X.strokeStyle=SKOL;X.lineWidth=4;X.stroke();X.strokeStyle=k?shade(col,.3):col;X.lineWidth=2.2;X.stroke()}},
 ring(x,y,rx,ry,col,w=2){X.beginPath();X.ellipse(x,y,rx,ry,0,0,7);X.strokeStyle=SKOL;X.lineWidth=w+2;X.stroke();X.strokeStyle=col;X.lineWidth=w;X.stroke()},
 crack(x,y,s,col='#ffb35a'){sT(x,y,0,s,()=>{const L=[[0,0,-14,4,-22,2],[0,0,12,5,20,1],[0,0,-4,8,-8,12],[0,0,5,-5,9,-9]];for(const w of [[4,SKOL],[2,col]]){X.strokeStyle=w[1];X.lineWidth=w[0]/s;X.beginPath();for(const l of L){X.moveTo(l[0],l[1]);X.lineTo(l[2],l[3]);X.lineTo(l[4],l[5])}X.stroke()}})},
 dragon(x,y,s,col='#ff7a2a'){sT(x,y,0,s,()=>{X.beginPath();X.moveTo(-14,8);X.lineTo(-12,-6);X.lineTo(-4,-12);X.lineTo(-10,-20);X.lineTo(2,-13);X.lineTo(14,-8);X.lineTo(18,-2);X.lineTo(6,0);X.lineTo(16,4);X.lineTo(6,8);X.lineTo(-4,12);X.closePath();
  X.fillStyle=sLG(-14,-20,18,12,shade(col,.35),col,shade(col,-.55));X.fill();sOL(1.6/s);X.beginPath();X.arc(4,-7,1.8,0,7);X.fillStyle='#fff6a0';X.fill();sGL(4,-7,4,'#ffee80',.9)})},
 cloud(x,y,s,col='#6a7aa0'){sT(x,y,0,s,()=>{X.beginPath();X.arc(-10,2,7,0,7);X.arc(0,-3,9,0,7);X.arc(10,2,7,0,7);X.rect(-10,2,20,7);X.fillStyle=sLG(0,-12,0,9,shade(col,.3),col,shade(col,-.4));X.fill();sOL(1.3/s)})},
 eye(x,y,s,col='#ff5aa0'){sT(x,y,0,s,()=>{X.beginPath();X.moveTo(-12,0);X.quadraticCurveTo(0,-10,12,0);X.quadraticCurveTo(0,10,-12,0);X.fillStyle='#f0e8ff';X.fill();sOL(1.4/s);X.beginPath();X.arc(0,0,4.5,0,7);X.fillStyle=col;X.fill();X.beginPath();X.ellipse(0,0,1.4,4,0,0,7);X.fillStyle='#14060e';X.fill()});sGL(x,y,10*s,col,.6)},
 hammer(x,y,a,s,col='#ffe07a'){sT(x,y,a,s,()=>{X.fillStyle=sLG(-2,0,2,0,'#8a5a2a','#4a2a10');X.fillRect(-2,-4,4,26);X.strokeStyle=SKOL;X.lineWidth=1.2;X.strokeRect(-2,-4,4,26);X.beginPath();X.rect(-13,-16,26,13);X.fillStyle=sLG(0,-16,0,-3,'#ffffff',col,shade(col,-.5));X.fill();sOL(1.6);
  F.cross(0,-9.5,.28)})},
 lyre(x,y,s,col='#ffd27a'){sT(x,y,0,s,()=>{for(const w of [[5,SKOL],[3,col]]){X.strokeStyle=w[1];X.lineWidth=w[0];X.beginPath();X.moveTo(-10,-16);X.quadraticCurveTo(-14,4,-6,12);X.lineTo(6,12);X.quadraticCurveTo(14,4,10,-16);X.moveTo(-12,-10);X.lineTo(12,-10);X.stroke()}
  X.strokeStyle='#fff8e0';X.lineWidth=.9;for(const d of [-5,-1.7,1.7,5]){X.beginPath();X.moveTo(d,-10);X.lineTo(d,12);X.stroke()}})},
 boot(x,y,s,col='#ffd27a'){sT(x,y,0,s,()=>{X.beginPath();X.moveTo(-6,-14);X.lineTo(4,-14);X.lineTo(4,2);X.lineTo(14,6);X.quadraticCurveTo(15,11,10,11);X.lineTo(-6,11);X.closePath();X.fillStyle=sLG(-6,-14,12,11,'#fff6d0',col,shade(col,-.5));X.fill();sOL(1.5/s)})}};
// biểu tượng một nguyên tố (dùng cho kỹ năng dung hợp)
const EG={hoa:(x,y,s)=>F.flame(x,y,s),thuy:(x,y,s)=>F.flake(x,y,14*s),moc:(x,y,s)=>{F.leaf(x,y+8*s,-.7,s*.9);F.leaf(x,y+8*s,.7,s*.9);F.leaf(x,y+8*s,0,s*1.1)},tho:(x,y,s)=>F.rock(x,y,s*1.2),
 kim:(x,y,s)=>F.sword(x,y+10*s,.5,22*s,2.6*s),loi:(x,y,s)=>F.bolt([[x+4*s,y-16*s],[x-4*s,y-1*s],[x+3*s,y],[x-5*s,y+16*s]]),mk:(x,y,s)=>F.sword(x,y+10*s,.5,22*s,2.6*s,'#d8c0ff','#a070ff','#8a60d0'),
 quang:(x,y,s)=>F.cross(x,y,s*.85),sinh:(x,y,s)=>{F.orb(x,y,9*s,'#7ae07a');F.leaf(x,y-4*s,0,s*.7,'#c8ffb0')},am:(x,y,s)=>F.skull(x,y,s*.95),doc:(x,y,s)=>{F.drop(x,y,s*1.2,'#5dff7a');F.drop(x-10*s,y+10*s,s*.6,'#5dff7a');F.drop(x+10*s,y+10*s,s*.6,'#9dff5a')},huyet:(x,y,s)=>{F.drop(x,y+2*s,s*1.3);F.drop(x-10*s,y+12*s,s*.6);F.drop(x+10*s,y+12*s,s*.6)},phong:(x,y,s)=>{sADD(()=>{X.lineCap='round';X.strokeStyle='#d8fff0';for(let i=0;i<3;i++){X.globalAlpha=.9-i*.2;X.lineWidth=(3.5-i*.7)*s;X.beginPath();X.ellipse(x,y-10*s+i*9*s,(14-i*3)*s,4*s,0,.3,5.6);X.stroke()}})},bang:(x,y,s)=>{F.shard(x,y+12*s,0,24*s,7*s,'#ffffff','#8fe0ff');F.shard(x-8*s,y+10*s,-.6,14*s,4*s,'#ffffff','#8fe0ff');F.shard(x+8*s,y+10*s,.6,14*s,4*s,'#ffffff','#8fe0ff')},thanhhoa:(x,y,s)=>{F.flame(x,y,s,'#ffe080','#ff9a20');F.cross(x,y+3*s,s*.3)}};
const EL_BG={hoa:['#6a1a00','#ffa040'],thuy:['#0a3a6a','#bff0ff'],moc:['#1d5a2a','#9dff7a'],tho:['#4a2a10','#ffb35a'],kim:['#4a4030','#fff6c0'],loi:['#0f3a6a','#a8f0ff'],mk:['#2a1660','#c8a0ff'],
 quang:['#6a5000','#fff4b0'],sinh:['#0f4a1a','#b0ffa0'],am:['#1e0a34','#b07aff'],thanhhoa:['#5a2400','#ffc060'],phong:['#0e3a30','#a8ffe0'],bang:['#0a2a4a','#dff8ff'],huyet:['#3a0008','#ff6070'],doc:['#123a10','#9dff5a']};
function skiBg(D,L){X.fillStyle=sRG(32,30,2,46,shade(L,-.15),shade(D,.05),shade(D,-.55));X.fillRect(0,0,64,64);
 sADD(()=>{X.globalAlpha=.16;X.fillStyle=L;for(let i=0;i<12;i++){X.save();X.translate(32,32);X.rotate(i*Math.PI/6+.13);X.beginPath();X.moveTo(-2.4,0);X.lineTo(0,-46);X.lineTo(2.4,0);X.fill();X.restore()}});sGL(32,32,30,L,.3)}
function skiFrame(L){X.strokeStyle=SKOL;X.lineWidth=4;X.strokeRect(2,2,60,60);X.strokeStyle=sLG(0,0,64,64,'#fff3b0','#c98a1a','#fff3b0');X.lineWidth=2;X.strokeRect(3,3,58,58);X.strokeStyle=shade(L,-.2);X.globalAlpha=.6;X.lineWidth=1;X.strokeRect(6,6,52,52);X.globalAlpha=1}
// ---- từng chiêu: [nền tối, nền sáng, hàm vẽ] ----
const SKI={
 // Hỏa Ma Đạo
 liediem:['#6a1a00','#ffa040',()=>{F.ring(32,48,24,7,'#ff7a2a',2.5);sGL(32,48,22,'#ff5a1a',.6);F.flame(19,44,.6);F.flame(45,44,.6);F.flame(32,40,1)}],
 hoalong:['#5a1000','#ffa040',()=>{sADD(()=>{X.fillStyle=sLG(30,0,62,0,'#ffd060','rgba(255,80,20,0)');X.beginPath();X.moveTo(36,34);X.lineTo(62,22);X.lineTo(62,50);X.closePath();X.fill()});F.flame(52,36,.55);F.dragon(24,34,1.15)}],
 thienhoa:['#4a0a0a','#ff7a3a',()=>{F.comet(18,22,5,-.5,'#ff8a3a');F.comet(46,16,4,-.5,'#ffb04a');F.comet(36,34,7,-.5,'#ff5a1a');F.flame(32,54,.55)}],
 // Băng Sương
 bangtruy:['#0a3a6a','#bff0ff',()=>{for(let k=-2;k<=2;k++)F.shard(18,50,.75+k*.28,30,4.2)}],
 bangvuc:['#0a3a6a','#bff0ff',()=>{F.ring(32,50,24,7,'#bff0ff');for(const [x,a] of [[16,-.3],[48,.3],[26,-.1],[40,.15]])F.shard(x,52,a,12,3);F.flake(32,28,15)}],
 bangha:['#06305a','#e0faff',()=>{sGL(32,40,30,'#ffffff',.5);F.shard(20,54,-.25,26,5);F.shard(44,54,.25,26,5);F.shard(32,56,0,40,7);F.flake(32,16,8)}],
 // Đại Địa
 thachthuan:['#4a2a10','#ffb35a',()=>{F.shield(32,32,1.15,'#a07040','#ffe0a0');F.rock(32,32,.75,'#c09060');F.rock(10,50,.45);F.rock(54,50,.45);F.rock(54,14,.38)}],
 diachan:['#4a2a10','#ffb35a',()=>{F.crack(32,46,1.1);F.rock(20,26,.6);F.rock(42,20,.75);F.rock(32,36,.5);sGL(32,46,18,'#ffb35a',.5)}],
 daidiasup:['#3a1a08','#ffb35a',()=>{F.ring(32,46,26,8,'#ffb35a',2.5);F.crack(32,46,1.2);F.rock(16,22,.85);F.rock(46,18,.95);F.rock(32,34,1.05,'#c89a5a')}],
 // Kim Kiếm
 kimtram:['#4a4030','#fff6c0',()=>{sADD(()=>{X.strokeStyle='#fff6c0';X.lineWidth=5;X.globalAlpha=.7;X.beginPath();X.arc(26,40,24,-1.4,.4);X.stroke()});F.sword(22,50,.75,32,3.4,'#fff6c0')}],
 vankiem:['#4a4030','#fff6c0',()=>{for(let k=-2;k<=2;k++)F.sword(32+k*2,58,k*.32,30,2.4,'#fff6c0','#e0a020')}],
 vankiemqt:['#3a3020','#fff6c0',()=>{F.ring(32,50,24,7,'#fff6c0');sGL(32,48,20,'#fff6c0',.6);for(const [x,y] of [[16,40],[48,40],[24,30],[40,30],[32,44]])F.sword(x,y,Math.PI,18,2.2,'#fff6c0','#e0a020')}],
 // Lôi Điện
 cuuthien:['#0f3a6a','#a8f0ff',()=>{F.bolt([[20,18],[14,34],[22,36],[14,56]]);F.bolt([[44,18],[50,34],[42,36],[50,56]]);F.bolt([[32,18],[26,36],[36,38],[30,60]],'#ffffff');F.cloud(32,14,1.4,'#4a5a80')}],
 // Ma Kiếm Sư
 makiem:['#2a1660','#c8a0ff',()=>{sADD(()=>{X.strokeStyle='#c8a0ff';X.lineWidth=6;X.globalAlpha=.6;X.beginPath();X.arc(32,36,22,-2.6,-.4);X.stroke()});F.sword(26,52,.6,32,3.4,'#d8c0ff','#a070ff','#8a60d0');sSPK(44,16,5,'#e0d0ff')}],
 loibo:['#2a1660','#c8a0ff',()=>{X.globalAlpha=.35;F.sword(18,50,1.2,26,2.6,'#c8a0ff','#a070ff','#8a60d0');X.globalAlpha=.6;F.sword(26,48,1.2,26,2.6,'#c8a0ff','#a070ff','#8a60d0');X.globalAlpha=1;F.sword(36,46,1.2,26,2.8,'#e8d8ff','#a070ff','#8a60d0');F.bolt([[12,20],[22,26],[18,28],[30,34]],'#e0d0ff')}],
 thienma:['#1a0a40','#a070ff',()=>{F.eye(32,18,1,'#ff4a8a');for(const d of [-1,1]){X.beginPath();X.moveTo(32+d*12,14);X.quadraticCurveTo(32+d*24,6,32+d*22,-2);X.quadraticCurveTo(32+d*18,8,32+d*9,10);X.fillStyle='#4a2a7a';X.fill();sOL(1.3)}F.sword(32,58,0,36,3.8,'#e0d0ff','#ff4a8a','#8a60d0')}],
 // Thánh Y
 sanct:['#6a5000','#fff4b0',()=>{F.ring(32,48,24,7,'#fff3c4',2.5);sADD(()=>{X.fillStyle=sRG(32,48,4,26,'rgba(255,245,200,.6)','rgba(255,245,200,0)');X.beginPath();X.ellipse(32,48,24,24,0,Math.PI,0);X.fill()});
  X.beginPath();X.ellipse(32,48,24,24,0,Math.PI,0);X.strokeStyle='#fff3c4';X.lineWidth=1.5;X.stroke();F.cross(32,34,.7)}],
 grace:['#6a5000','#fff4b0',()=>{F.wing(26,26,1,-1);F.wing(38,26,1,1);F.hand(32,44,.85);F.orb(32,20,6,'#fff0b0');sSPK(20,14,3);sSPK(46,40,3)}],
 sinhmenh:['#0f4a1a','#b0ffa0',()=>{sGL(32,30,28,'#9dff9a',.6);F.hand(32,44,1,'#e8ffd8');F.leaf(32,20,-.6,.8,'#7ae07a');F.leaf(32,20,.6,.8,'#7ae07a');F.leaf(32,20,0,1,'#9dff9a');sSPK(16,18,3,'#d8ffc8');sSPK(48,24,4,'#d8ffc8')}],
 // Đại Tư Tế
 thanhca:['#6a5000','#fff4b0',()=>{F.ring(32,34,24,8,'#fff0b0',1.5);F.note(22,30,1.1);F.note(42,22,.85);F.note(40,46,.7);sSPK(14,48,3);sSPK(52,12,3)}],
 thanhthuan:['#6a5000','#fff4b0',()=>{sGL(32,32,30,'#fff0b0',.6);F.shield(32,32,1.2,'#f0d070');F.cross(32,30,.62)}],
 thienkhuc:['#5a4000','#fff4b0',()=>{sADD(()=>{X.globalAlpha=.5;X.fillStyle='#fff6d0';for(let i=0;i<10;i++){X.save();X.translate(32,30);X.rotate(i*Math.PI/5);X.fillRect(-1,-30,2,14);X.restore()}});F.wing(18,30,.9,-1);F.wing(46,30,.9,1);F.lyre(32,32,1);F.note(50,50,.6);F.note(14,50,.6)}],
 // Thánh Chiến Sĩ
 thanhkiem:['#6a4a00','#ffe08a',()=>{sGL(32,30,26,'#fff0b0',.7);F.sword(32,52,0,38,4,'#fff6d0','#ff5040');sSPK(44,14,4);sSPK(20,22,3)}],
 thanhbo:['#6a4a00','#ffe08a',()=>{sADD(()=>{X.strokeStyle='#fff0b0';X.globalAlpha=.6;X.lineWidth=2;for(const y of [22,30,38]){X.beginPath();X.moveTo(6,y);X.lineTo(26,y);X.stroke()}});F.boot(34,38,1.1);F.wing(28,26,.8,-1)}],
 kimphong:['#4a4030','#fff6c0',()=>{sADD(()=>{X.lineCap='round';X.strokeStyle='#fff6c0';X.globalAlpha=.55;X.lineWidth=9;X.beginPath();X.arc(30,36,22,-2.6,.5);X.stroke();X.globalAlpha=1;X.strokeStyle='#ffffff';X.lineWidth=2.5;X.stroke()});F.sword(26,50,.7,34,3.4,'#e8eef5','#c0a040','#b0b0b8');F.shard(48,22,.6,10,4,'#ffffff','#c8c0a0');F.shard(52,34,1.4,8,3,'#ffffff','#c8c0a0')}],
 thietbich:['#3a3a44','#e8e0b0',()=>{sGL(32,32,26,'#fff6c0',.45);F.shield(30,34,1.05,'#9a9aa8','#f0f0f8');F.sword(44,48,-.5,30,2.6,'#ffffff','#c0a040','#b0b0b8');sADD(()=>{X.strokeStyle='#fff6c0';X.lineWidth=2;for(const a of [-.9,-.4,.1]){X.beginPath();X.moveTo(14,14);X.lineTo(14+Math.cos(a)*-10,14+Math.sin(a)*-10);X.stroke()}});sSPK(16,16,5)}],
 thienkim:['#4a4030','#fff6c0',()=>{F.beam(32,40,10,'#fff6c0');F.sword(32,58,0,46,5,'#ffffff','#c0a040','#e0c060');F.crack(32,58,.75,'#ffe07a');for(const [x,y] of [[12,30],[52,28]])F.sword(x,y,Math.PI,14,1.8,'#fff6d0','#c0a040')}],
 loithuong:['#0f2a5a','#a8f0ff',()=>{sADD(()=>{X.strokeStyle='#a8f0ff';X.globalAlpha=.5;X.lineWidth=3;for(const y of [24,32,40]){X.beginPath();X.moveTo(4,y);X.lineTo(26,y);X.stroke()}});F.spear(14,32,Math.PI/2,40,'#dff6ff');F.bolt([[50,10],[42,26],[50,28],[40,48]])}],
 loitran:['#0f2a5a','#a8f0ff',()=>{F.ring(32,42,24,9,'#6fd0ff',2);F.ring(32,42,14,5,'#a8f0ff',1.5);F.bolt([[20,6],[14,22],[22,24],[16,42]]);F.bolt([[46,8],[40,22],[48,26],[42,42]]);F.bolt([[33,12],[29,26],[35,28],[31,44]],'#ffffff')}],
 loiky:['#0a2048','#a8f0ff',()=>{sGL(32,34,28,'#6fd0ff',.6);F.cloud(32,12,1.1,'#4a5a80');F.bolt([[30,16],[22,32],[32,34],[24,56]],'#dff6ff');F.spear(10,46,1.15,40,'#bfe8ff');F.spear(54,46,-1.15,40,'#bfe8ff')}],
 sonha:['#3a2410','#ffb35a',()=>{F.rock(14,48,1.1,'#a07040');F.rock(50,48,1.1,'#a07040');F.rock(32,52,.9,'#b08850');F.shield(32,28,1.05,'#a07040','#ffe0a0');F.crack(32,58,.8,'#ffb35a');sGL(32,28,18,'#ffd090',.35)}],
 thienquang:['#5a3a00','#fff0b0',()=>{F.beam(18,46,7,'#fff0b0');F.beam(32,40,8,'#fff0b0');F.beam(46,46,7,'#fff0b0');sADD(()=>{X.strokeStyle='#ffe08a';X.globalAlpha=.55;X.lineWidth=3;X.beginPath();X.moveTo(4,52);X.lineTo(40,52);X.stroke()});F.spear(10,52,Math.PI/2,46,'#fff6d0');F.cross(32,20,.55)}],
 phongtien:['#0e3a30','#a8ffe0',()=>{sADD(()=>{X.strokeStyle='#a8ffe0';X.lineCap='round';X.globalAlpha=.5;X.lineWidth=3;for(const y of [20,32,44]){X.beginPath();X.moveTo(4,y+6);X.quadraticCurveTo(16,y-6,28,y);X.stroke()}});for(const y of [20,32,44])F.arrow(18,y+8,1.35,34,'#d8fff0','#7af0c8')}],
 phongbao:['#0e3a30','#a8ffe0',()=>{sGL(32,34,26,'#7af0c8',.5);sADD(()=>{X.lineCap='round';for(let i=0;i<4;i++){X.strokeStyle=i%2?'#d8fff0':'#7af0c8';X.globalAlpha=.85-i*.12;X.lineWidth=3.5-i*.5;X.beginPath();X.ellipse(32,18+i*9,20-i*3.5,5.5-i*.6,0,.2,5.6);X.stroke()}});F.leaf(14,46,-.9,.6,'#a8ffe0');F.leaf(50,24,.9,.55,'#a8ffe0')}],
 cuongphong:['#082a24','#a8ffe0',()=>{sGL(32,32,30,'#7af0c8',.6);sADD(()=>{X.lineCap='round';for(let i=0;i<5;i++){X.strokeStyle='#d8fff0';X.globalAlpha=.8-i*.12;X.lineWidth=4-i*.5;X.beginPath();X.ellipse(30,12+i*10,22-i*3,6-i*.5,0,.3,5.5);X.stroke()}});for(let k=-1;k<=1;k++)F.arrow(10,54,.9+k*.3,36,'#ffffff','#7af0c8')}],
 loitien:['#0f2a5a','#a8f0ff',()=>{sADD(()=>{X.strokeStyle='#a8f0ff';X.globalAlpha=.5;X.lineWidth=3;for(const y of [26,38]){X.beginPath();X.moveTo(4,y);X.lineTo(22,y);X.stroke()}});F.arrow(10,46,1.15,46,'#dff6ff','#6fd0ff');F.bolt([[50,8],[42,22],[50,24],[42,40]])}],
 loivong:['#0f2a5a','#a8f0ff',()=>{sADD(()=>{X.strokeStyle='#6fd0ff';X.globalAlpha=.7;X.lineWidth=1.6;for(let i=0;i<6;i++){const a=i/6*6.28;X.beginPath();X.moveTo(38,26);X.lineTo(38+Math.cos(a)*22,26+Math.sin(a)*22);X.stroke()}for(const r of [9,17]){X.beginPath();X.arc(38,26,r,0,7);X.stroke()}});F.arrow(10,54,.78,34,'#dff6ff','#6fd0ff');sSPK(38,26,5,'#ffffff')}],
 loithan:['#0a2048','#a8f0ff',()=>{sGL(32,34,28,'#6fd0ff',.6);F.cloud(32,12,1.1,'#4a5a80');for(const x of [16,32,48])F.arrow(x,20,Math.PI,30,'#dff6ff','#6fd0ff');F.bolt([[34,16],[28,32],[36,34],[30,58]],'#ffffff')}],
 vanmoc:['#123a18','#c8ffb0',()=>{sGL(32,40,26,'#6ad060',.5);F.ring(32,46,24,8,'#6ad060',2);for(const [x,a] of [[12,-.5],[22,-.2],[32,0],[42,.2],[52,.5]])F.leaf(x,48,a,.75+(x===32?.3:0),'#9dff7a');F.arrow(32,40,0,28,'#e0ffd0','#9dff7a')}],
 hanbang:['#0a2a4a','#dff8ff',()=>{sGL(34,30,26,'#bff0ff',.6);F.arrow(8,56,.8,54,'#ffffff','#bff0ff');F.shard(48,18,.6,14,5,'#ffffff','#8fe0ff');F.shard(40,10,-.3,9,3,'#ffffff','#8fe0ff');F.shard(56,30,1.3,9,3,'#ffffff','#8fe0ff');F.flake(18,18,8)}],
 hoaluan:['#6a1a00','#ffa040',()=>{sGL(32,34,26,'#ff5a1a',.5);F.swirl(32,34,24,'#ffb040');F.axe(32,40,-.8,.75,'#ffe0c0');F.axe(32,40,2.3,.75,'#ffe0c0');F.flame(32,22,.45)}],
 hoason:['#5a1400','#ffa040',()=>{F.ring(32,50,24,7,'#ff6a1a',2.5);sGL(32,50,22,'#ff5a1a',.7);F.crack(32,50,.6,'#ffd060');F.axe(34,34,.35,1,'#ffe0c0');F.flame(16,46,.45);F.flame(48,46,.45)}],
 viemvuong:['#4a1000','#ffd27a',()=>{sGL(32,40,28,'#ff7a2a',.6);F.comet(18,18,6,2.4,'#ff7a2a');F.comet(46,14,5,2.5,'#ffb040');F.axe(32,44,0,1,'#ffe0c0');F.ring(32,50,24,7,'#ffd27a',2)}],
 thietphu:['#4a4030','#fff6c0',()=>{sADD(()=>{X.strokeStyle='#fff6c0';X.globalAlpha=.55;X.lineWidth=3;X.beginPath();X.arc(32,32,22,-2.8,1.6);X.stroke()});F.axe(36,32,1.2,.9,'#e8eef5');sSPK(14,46,4,'#ffffff')}],
 kimcuong:['#3a3a44','#fff6c0',()=>{sGL(32,32,26,'#e8e0b0',.5);F.shield(32,34,.8,'#b8b8c0','#fff6c0');F.axe(32,30,.4,.6,'#ffffff');sSPK(48,14,4,'#ffffff')}],
 vanphu:['#2a2a34','#fff6c0',()=>{sGL(32,34,28,'#fff6c0',.5);for(const [x,a] of [[12,-.4],[22,-.2],[42,.2],[52,.4]])F.axe(x,26,a+Math.PI,.5,'#e8eef5');F.axe(32,40,0,1.15,'#ffffff');F.crack(32,56,.5,'#fff6c0')}],
 huyetma:['#3a0008','#ff6070',()=>{sGL(32,34,28,'#ff2d4a',.6);F.swirl(32,34,26,'#ff3a4a');F.axe(32,40,-.8,.85,'#ffd0d0');F.axe(32,40,2.3,.85,'#ffd0d0');F.drop(32,16,.6);F.drop(12,48,.45);F.drop(52,48,.45)}],
 sonbang:['#3a2008','#ffb35a',()=>{for(let i=0;i<5;i++){const a=i/5*6.28-1.57;sADD(()=>{X.strokeStyle='#ffb35a';X.lineWidth=3;X.beginPath();X.moveTo(32,36);X.lineTo(32+Math.cos(a)*26,36+Math.sin(a)*18);X.stroke()})}F.rock(32,36,1.1,'#b08850');F.ring(32,36,26,18,'#ffd27a',1.5)}],
 phongtrao:['#0e3a30','#a8ffe0',()=>{sADD(()=>{X.strokeStyle='#a8ffe0';X.globalAlpha=.5;X.lineWidth=3;for(const y of [22,32,42]){X.beginPath();X.moveTo(4,y);X.quadraticCurveTo(18,y-8,30,y);X.stroke()}});F.silh(22,38,.9,'#2a6a5a',.5);F.dagger(44,32,1.2,26,'#e0fff4','#1a3e34')}],
 phongnhan:['#0e3a30','#a8ffe0',()=>{sGL(32,34,24,'#7af0c8',.4);for(let k=-2;k<=2;k++)F.dagger(16,48,.9+k*.32,26,'#d8fff0','#1a3e34');sADD(()=>{X.strokeStyle='#d8fff0';X.globalAlpha=.7;X.lineWidth=2;X.beginPath();X.ellipse(46,22,12,4,0,.3,5.6);X.stroke()})}],
 vanphong:['#082a24','#a8ffe0',()=>{sGL(32,32,28,'#7af0c8',.6);for(let i=0;i<4;i++)F.silh(14+i*12,38,.8,'#2a6a5a',.3+i*.15);sADD(()=>{X.strokeStyle='#ffffff';X.lineWidth=3;X.lineCap='round';for(const [a,b,c,d] of [[8,14,56,50],[8,50,56,14]]){X.beginPath();X.moveTo(a,b);X.lineTo(c,d);X.stroke()}})}],
 loithiem:['#0f2a5a','#a8f0ff',()=>{sADD(()=>{X.strokeStyle='#a8f0ff';X.globalAlpha=.5;X.lineWidth=3;for(const y of [24,34,44]){X.beginPath();X.moveTo(4,y);X.lineTo(24,y);X.stroke()}});F.dagger(34,36,1.2,26,'#dff6ff','#1a2a4a');F.bolt([[52,8],[44,22],[52,24],[44,40]])}],
 loicham:['#0f2a5a','#a8f0ff',()=>{for(let k=-1;k<=1;k++)F.dagger(14,48,1+k*.3,30,'#dff6ff','#1a2a4a');F.bolt([[48,12],[42,24],[48,26],[42,40]],'#ffffff')}],
 loiansat:['#0a2048','#a8f0ff',()=>{sGL(32,34,28,'#6fd0ff',.6);F.silh(16,38,.9,'#2a4a7a',.5);F.silh(48,38,.9,'#2a4a7a',.5);F.bolt([[34,6],[26,24],[36,26],[28,58]],'#ffffff');F.dagger(32,46,.4,20,'#dff6ff','#1a2a4a')}],
 amdiet:['#140828','#d0b0ff',()=>{sGL(32,34,28,'#7a40d0',.6);F.silh(32,40,1.2,'#0a0414',.95);for(const [x,y] of [[12,18],[52,18],[10,46],[54,46]])F.ring(x,y,5,5,'#b07aff',1.2);F.dagger(44,30,.7,20,'#e8d8ff','#2a1640')}],
 vandoc:['#123a10','#9dff5a',()=>{sGL(32,36,28,'#5dff7a',.5);sADD(()=>{X.strokeStyle='#9dff5a';X.globalAlpha=.6;X.lineWidth=1.5;for(let i=0;i<8;i++){const a=i/8*6.28;X.beginPath();X.moveTo(32,34);X.lineTo(32+Math.cos(a)*26,34+Math.sin(a)*20);X.stroke()}for(const r of [10,20]){X.beginPath();X.ellipse(32,34,r*1.2,r,0,0,7);X.stroke()}});F.skull(32,34,.6,'#e8ffd0','#5dff7a')}],
 thaptu:['#5a3a00','#fff0b0',()=>{sADD(()=>{X.lineCap='round';for(const [x1,y1,x2,y2] of [[32,6,32,58],[6,26,58,26]]){X.strokeStyle='#ffe08a';X.globalAlpha=.5;X.lineWidth=10;X.beginPath();X.moveTo(x1,y1);X.lineTo(x2,y2);X.stroke();X.strokeStyle='#ffffff';X.globalAlpha=1;X.lineWidth=3;X.stroke()}});F.sword(32,56,0,30,3,'#fff6d0','#ff5040')}],
 // Hắc Tế Sư
 hacchu:['#1e0a34','#b07aff',()=>{F.ring(32,32,22,22,'#8a50e0',1.5);sADD(()=>{X.strokeStyle='#c8a0ff';X.lineWidth=1.2;X.beginPath();for(let i=0;i<=5;i++){const a=-Math.PI/2+i*Math.PI*4/5;X.lineTo(32+Math.cos(a)*20,32+Math.sin(a)*20)}X.stroke()});F.orb(32,32,10,'#8a50e0');F.skull(32,32,.6)}],
 huthon:['#1e0a34','#b07aff',()=>{F.skull(16,40,.8);sADD(()=>{X.strokeStyle='#c8a0ff';X.lineWidth=3;X.globalAlpha=.8;for(const d of [-6,0,6]){X.beginPath();X.moveTo(22,40+d);X.bezierCurveTo(32,30+d*2,38,32+d,46,26);X.stroke()}});F.orb(48,24,8,'#9a60f0')}],
 vuctham:['#10051e','#7a40d0',()=>{F.vortex(32,34,26,'#9a60f0');F.eye(32,34,.9,'#ff4a8a')}],
 // Thẩm Phán
 smite:['#6a4a00','#ffe08a',()=>{F.beam(14,50,5,'#ffe48a');F.beam(32,46,6,'#ffe48a');F.beam(50,42,7,'#fff0b0');F.cross(50,22,.4)}],
 verdict:['#5a4000','#ffe07a',()=>{F.crack(32,50,.9,'#ffe48a');F.hammer(34,30,-.5,1.05)}],
 thanhhoapx:['#5a2400','#ffc060',()=>{F.beam(32,54,9,'#ffb040');F.flame(32,44,1.1,'#ffe080','#ff8a20');F.cross(32,47,.42);F.flame(14,52,.45,'#ffe080','#ff8a20');F.flame(50,52,.45,'#ffe080','#ff8a20')}]};
// kỹ năng dung hợp: hai biểu tượng nguyên tố quấn trong vòng cộng hưởng
function skiPair(a,b){const A=EL_BG[a],B=EL_BG[b];X.fillStyle=sLG(0,64,64,0,shade(A[0],-.2),shade(B[0],.1));X.fillRect(0,0,64,64);sGL(22,42,26,A[1],.4);sGL(42,22,26,B[1],.45);
 sADD(()=>{X.globalAlpha=.7;X.lineWidth=3;X.strokeStyle=A[1];X.beginPath();X.arc(32,32,24,1.9,4.6);X.stroke();X.strokeStyle=B[1];X.beginPath();X.arc(32,32,24,-1.2,1.6);X.stroke()});
 EG[a](21,42,.75);EG[b](40,25,.95);sSPK(32,32,6)}
// tam nguyên: ba nguyên tố quanh tâm (theo nguyên tố người chơi đang có)
function skiTri(){let L=['hoa','tho','moc'];try{const J=curJob();if(J&&typeof mbElsOf==='function'){const E=mbElsOf(J);if(E.length>=3)L=E}}catch(e){}
 skiBg('#3a2a10','#ffd27a');F.ring(32,32,22,22,'#ffd27a',1.5);[[32,16],[18,42],[46,42]].forEach(([x,y],i)=>{sGL(x,y,14,EL_BG[L[i]][1],.6);EG[L[i]](x,y,.62)});sSPK(32,34,7)}
const _drawIconSK=drawIcon;
drawIcon=function(c,id,s){const E=SKI[id],pr=/^mbp_/.test(id)&&SKILLS[id];if(!E&&!pr&&id!=='tamnguyen')return _drawIconSK(c,id,s);
 X=c;c.save();c.clearRect(0,0,s,s);c.scale(s/64,s/64);c.lineJoin='round';c.lineCap='round';
 try{if(E){skiBg(E[0],E[1]);E[2]();skiFrame(E[1])}else if(pr){const [a,b]=id.slice(4).split('_');const Q=MB_PAIR[a+'+'+b]||{a,b};skiPair(Q.a,Q.b);skiFrame(EL_BG[Q.b][1])}else{skiTri();skiFrame('#ffd27a')}}catch(e){console.error(e)}
 c.restore();X=null};

// ================= BIỂU TƯỢNG RIÊNG CHO CÁC CHIÊU BẬC II, III CỦA MỌI NGHỀ =================
Object.assign(F,{
 arrow(x,y,a,l,col='#c8ffb0',fl='#ffffff'){sT(x,y,a,1,()=>{X.strokeStyle=SKOL;X.lineWidth=4;X.beginPath();X.moveTo(0,0);X.lineTo(0,-l);X.stroke();X.strokeStyle='#c89a5a';X.lineWidth=2;X.stroke();
  X.beginPath();X.moveTo(0,-l-8);X.lineTo(4,-l+1);X.lineTo(-4,-l+1);X.closePath();X.fillStyle=sLG(-4,0,4,0,'#ffffff',col,shade(col,-.4));X.fill();sOL(1.3);
  for(const d of [-1,1]){X.beginPath();X.moveTo(0,-2);X.lineTo(d*5,2);X.lineTo(d*5,-5);X.lineTo(0,-9);X.closePath();X.fillStyle=fl;X.fill();sOL(1)}})},
 axe(x,y,a,s,col='#e0e8f0'){sT(x,y,a,s,()=>{X.fillStyle=sLG(-2,0,2,0,'#8a5a2a','#4a2a10');X.fillRect(-2,-22,4,36);X.strokeStyle=SKOL;X.lineWidth=1.2;X.strokeRect(-2,-22,4,36);
  X.beginPath();X.moveTo(2,-20);X.quadraticCurveTo(16,-24,18,-12);X.quadraticCurveTo(14,-8,18,-2);X.quadraticCurveTo(10,0,2,-6);X.closePath();X.fillStyle=sLG(2,-20,18,0,'#ffffff',col,shade(col,-.45));X.fill();sOL(1.5);
  X.beginPath();X.moveTo(-2,-18);X.quadraticCurveTo(-9,-14,-8,-8);X.lineTo(-2,-9);X.closePath();X.fillStyle=shade(col,-.2);X.fill();sOL(1.2)})},
 dagger(x,y,a,l,col='#e8f0ff',grip='#3a2a4a'){sT(x,y,a,1,()=>{X.beginPath();X.moveTo(-2.6,0);X.quadraticCurveTo(-3,-l*.6,0,-l);X.quadraticCurveTo(3,-l*.6,2.6,0);X.closePath();X.fillStyle=sLG(-3,0,3,0,'#ffffff',col,shade(col,-.4));X.fill();sOL(1.3);
  X.fillStyle='#c9a040';X.fillRect(-5,0,10,2.4);X.strokeStyle=SKOL;X.lineWidth=1;X.strokeRect(-5,0,10,2.4);X.fillStyle=grip;X.fillRect(-1.5,2.4,3,6);X.strokeRect(-1.5,2.4,3,6)})},
 bird(x,y,s,col='#c89a5a'){sT(x,y,0,s,()=>{X.beginPath();X.moveTo(-18,-6);X.quadraticCurveTo(-8,-14,-2,-4);X.quadraticCurveTo(8,-16,20,-10);X.quadraticCurveTo(10,-4,6,2);X.lineTo(10,10);X.lineTo(2,6);X.lineTo(-4,10);X.lineTo(-2,2);X.quadraticCurveTo(-10,-2,-18,-6);X.closePath();
  X.fillStyle=sLG(0,-16,0,10,shade(col,.4),col,shade(col,-.5));X.fill();sOL(1.4/s);X.beginPath();X.moveTo(-1,-4);X.lineTo(-6,0);X.lineTo(-1,1);X.fillStyle='#ffd040';X.fill();sOL(.8/s)})},
 bomb(x,y,r,col='#3a3a4a'){X.beginPath();X.arc(x,y,r,0,7);X.fillStyle=sRG(x-r*.4,y-r*.4,1,r,'#8a8aa0',col,'#0a0a14');X.fill();sOL(1.6);X.fillStyle='#6a6a7a';X.fillRect(x+r*.4,y-r*1.05,r*.5,r*.4);X.strokeStyle=SKOL;X.lineWidth=1;X.strokeRect(x+r*.4,y-r*1.05,r*.5,r*.4);
  X.beginPath();X.moveTo(x+r*.65,y-r*1.05);X.quadraticCurveTo(x+r,y-r*1.6,x+r*1.3,y-r*1.4);X.strokeStyle='#c8a060';X.lineWidth=1.5;X.stroke();sSPK(x+r*1.35,y-r*1.45,4,'#ffd060')},
 puff(x,y,s,col='#b0b8c8',a=1){sT(x,y,0,s,()=>{X.globalAlpha=a;X.beginPath();for(const [px,py,r] of [[-10,2,8],[-2,-5,10],[9,0,8],[2,6,8],[-8,8,6],[10,8,6]])X.moveTo(px+r,py),X.arc(px,py,r,0,7);X.fillStyle=sRG(0,-4,2,18,shade(col,.4),col,shade(col,-.4));X.fill();X.globalAlpha=1;sOL(1.2/s)})},
 mine(x,y,s,col='#c8a060'){sT(x,y,0,s,()=>{X.beginPath();X.ellipse(0,0,12,5,0,0,7);X.fillStyle=sLG(0,-5,0,5,'#8a7a5a','#3a3020');X.fill();sOL(1.3/s);X.strokeStyle=SKOL;X.lineWidth=2.4/s;for(let i=0;i<7;i++){const px=-11+i*3.7;X.beginPath();X.moveTo(px,-2);X.lineTo(px+1.8,-9);X.stroke()}
  X.strokeStyle='#e0e0e8';X.lineWidth=1.2/s;for(let i=0;i<7;i++){const px=-11+i*3.7;X.beginPath();X.moveTo(px,-2);X.lineTo(px+1.8,-9);X.stroke()}X.beginPath();X.arc(0,-1,2.4,0,7);X.fillStyle='#ff4a3a';X.fill();sGL(0,-1,6,'#ff4a3a',.8)})},
 crosshair(x,y,r,col='#ff5a5a'){for(const w of [[4,SKOL],[2,col]]){X.strokeStyle=w[1];X.lineWidth=w[0];X.beginPath();X.arc(x,y,r,0,7);X.moveTo(x-r-5,y);X.lineTo(x-r*.4,y);X.moveTo(x+r*.4,y);X.lineTo(x+r+5,y);X.moveTo(x,y-r-5);X.lineTo(x,y-r*.4);X.moveTo(x,y+r*.4);X.lineTo(x,y+r+5);X.stroke()}},
 spear(x,y,a,l,col='#fff4b0'){sGL(x,y,10,col,.4);sT(x,y,a,1,()=>{X.strokeStyle=SKOL;X.lineWidth=4.5;X.beginPath();X.moveTo(0,0);X.lineTo(0,-l);X.stroke();X.strokeStyle=sLG(0,0,0,-l,'rgba(255,255,255,.3)',col);X.lineWidth=2.6;X.stroke();
  X.beginPath();X.moveTo(0,-l-12);X.lineTo(4.5,-l);X.lineTo(0,-l+3);X.lineTo(-4.5,-l);X.closePath();X.fillStyle=sLG(-4,0,4,0,'#ffffff',col,shade(col,-.3));X.fill();sOL(1.3)})},
 swirl(x,y,r,col,n=3){for(let k=0;k<n;k++){X.beginPath();X.arc(x,y,r-k*4,k*2.1,k*2.1+4.2);X.strokeStyle=SKOL;X.lineWidth=4;X.stroke();X.strokeStyle=col;X.lineWidth=2.2;X.globalAlpha=1-k*.2;X.stroke();X.globalAlpha=1}},
 drop(x,y,s,col='#d02030'){sT(x,y,0,s,()=>{X.beginPath();X.moveTo(0,-12);X.quadraticCurveTo(9,0,6,6);X.quadraticCurveTo(0,12,-6,6);X.quadraticCurveTo(-9,0,0,-12);X.fillStyle=sLG(-6,-12,6,10,'#ff8a8a',col,shade(col,-.5));X.fill();sOL(1.3/s);X.beginPath();X.ellipse(-2.5,2,1.6,3,-.3,0,7);X.fillStyle='rgba(255,255,255,.7)';X.fill()})},
 sun(x,y,r,col='#fff0a0'){sGL(x,y,r*2.2,col,.8);sADD(()=>{X.fillStyle=col;X.globalAlpha=.7;for(let i=0;i<12;i++){X.save();X.translate(x,y);X.rotate(i*Math.PI/6);X.beginPath();X.moveTo(-2,-r);X.lineTo(0,-r*1.9);X.lineTo(2,-r);X.fill();X.restore()}});F.orb(x,y,r,col)},
 silh(x,y,s,col='#1a1030',a=1){sT(x,y,0,s,()=>{X.globalAlpha=a;X.beginPath();X.arc(0,-16,5,0,7);X.moveTo(-6,-10);X.lineTo(6,-10);X.lineTo(8,4);X.lineTo(4,4);X.lineTo(5,16);X.lineTo(1,16);X.lineTo(0,6);X.lineTo(-1,16);X.lineTo(-5,16);X.lineTo(-4,4);X.lineTo(-8,4);X.closePath();X.fillStyle=col;X.fill();X.globalAlpha=1})}});
Object.assign(SKI,{
 // Hiệp sĩ
 taunt:['#2a2a5a','#ffb060',()=>{for(const r of [24,18,12])F.ring(32,34,r,r*.7,'#ffb060',1.5);F.shield(32,34,.75,'#c4473a');sADD(()=>{X.fillStyle='#ffe0a0';X.font='900 15px sans-serif';X.textAlign='center';X.fillText('!',32,16)})}],
 crusade:['#5a2a00','#ffe07a',()=>{sADD(()=>{X.strokeStyle='#ffe07a';X.globalAlpha=.5;X.lineWidth=3;for(const y of [26,34,42]){X.beginPath();X.moveTo(6,y);X.lineTo(30,y);X.stroke()}});F.spear(16,34,Math.PI/2,32,'#fff4b0');F.flame(52,36,.55,'#ffe080','#ff9a20')}],
 bulwark:['#24344f','#cfe2ff',()=>{for(const r of [26,20])F.ring(32,46,r,r*.32,'#cfe2ff',1.5);F.shield(32,30,1.15,'#4a6a9a','#e0f0ff');sGL(32,30,18,'#cfe2ff',.4)}],
 hallow:['#5a4000','#fff0a8',()=>{F.crack(32,54,.7,'#ffe07a');for(const [x,y] of [[16,50],[32,46],[48,50]])F.sword(x,y,Math.PI,24,2.6,'#fff6d0','#ff5040');sGL(32,40,20,'#fff0a8',.5)}],
 // Cung thủ
 trap:['#1d3a1a','#ffb060',()=>{F.mine(20,44,.8);F.mine(44,48,.8);F.mine(32,30,.9);sGL(32,30,12,'#ff8a3a',.5)}],
 snipe:['#1a2a3a','#ff8a8a',()=>{F.crosshair(38,26,12);F.arrow(14,52,.78,34,'#ffd0d0');sSPK(38,26,4,'#ffd0d0')}],
 gale:['#0f4f4a','#7affe0',()=>{F.vortex(36,30,20,'#7affe0');F.arrow(12,54,.78,26,'#c8fff0')}],
 spirit:['#0f4f4a','#7affe0',()=>{F.swirl(32,34,20,'#7affe0');F.orb(32,34,8,'#a0ffe8');F.leaf(32,30,-.5,.55,'#c8fff0');F.leaf(32,30,.5,.55,'#c8fff0');for(const [x,y,a] of [[12,20,.5],[52,48,3.6]])F.arrow(x,y,a,12,'#c8fff0')}],
 skyrain:['#0f3a4a','#a8f0ff',()=>{F.cloud(32,12,1.3,'#5a8aa0');for(const [x,y] of [[14,34],[26,42],[38,36],[50,44],[20,56],[44,58]])F.arrow(x,y,Math.PI,14,'#c8fff0')}],
 hawk:['#3a2a10','#ffd080',()=>{F.bird(32,26,1.2);for(const x of [16,32,48])sSPK(x,52,4,'#ffd080');sADD(()=>{X.strokeStyle='#ffd080';X.globalAlpha=.4;X.lineWidth=2;X.beginPath();X.moveTo(32,34);X.lineTo(16,50);X.moveTo(32,34);X.lineTo(48,50);X.stroke()})}],
 volley:['#1d3a2a','#c8ff9a',()=>{for(let k=-2;k<=2;k++)F.arrow(14,54,.78+k*.22,32,'#e0ffd0')}],
 // Chiến binh rìu
 bloodrage:['#4a0a10','#ff5a5a',()=>{sADD(()=>{X.strokeStyle='#ff4a4a';X.lineWidth=6;X.globalAlpha=.6;X.beginPath();X.arc(30,36,22,-2.4,.2);X.stroke()});F.axe(30,44,.5,1.05,'#ffd0d0');F.drop(48,48,.7);F.drop(14,22,.5)}],
 warcry:['#6a1a08','#ffb15a',()=>{for(const r of [26,20,14])F.ring(32,32,r,r,'#ffb15a',1.5);F.shield(32,34,.55,'#c4473a');sADD(()=>{X.fillStyle='#fff0c0';X.font='900 15px sans-serif';X.textAlign='center';X.fillText('!!',32,15)})}],
 bloodwhirl:['#4a0a10','#ff6a5a',()=>{F.swirl(32,34,24,'#ff6a5a');F.axe(32,40,-.8,.75,'#ffd0d0');F.axe(32,40,2.3,.75,'#ffd0d0');F.drop(32,18,.55)}],
 quake:['#4a2a10','#ffb35a',()=>{for(const r of [26,18,10])F.ring(32,48,r,r*.3,'#ffb35a',1.8);F.boot(32,26,1.2,'#c89a5a');F.crack(32,48,.6)}],
 axequake:['#4a2010','#ffb35a',()=>{F.crack(36,50,1,'#ffb35a');F.rock(52,44,.4);F.rock(44,40,.3);F.axe(22,40,-.4,1,'#e8e0d0')}],
 axestorm:['#6a2a08','#ffb15a',()=>{F.vortex(32,34,26,'#ffb15a');for(let i=0;i<3;i++)F.axe(32+Math.cos(i*2.1)*12,34+Math.sin(i*2.1)*9,i*2.1+.6,.55,'#e8e0d0')}],
 ragnarok:['#3a1008','#ff8a3a',()=>{F.ring(32,52,26,7,'#ff8a3a',2.5);F.crack(32,52,1.1,'#ff8a3a');F.rock(12,40,.45);F.rock(52,38,.5);F.axe(32,40,0,1.25,'#fff0e0');sGL(32,16,14,'#ffd0a0',.6)}],
 // Sát thủ
 smoke:['#2a2a3a','#b39bff',()=>{F.puff(32,40,1.2,'#8a8aa0',.95);F.bomb(30,24,8);F.silh(46,38,.8,'#1a1030',.7)}],
 plague:['#1f4a10','#9dff5a',()=>{F.puff(32,36,1.3,'#6ab040',.9);F.skull(32,36,.75,'#e8ffd0','#9dff5a')}],
 shadowstep:['#1a1030','#b39bff',()=>{F.silh(18,36,1,'#4a3a7a',.45);F.silh(28,36,1,'#4a3a7a',.7);F.silh(42,36,1.05,'#0e0818');F.dagger(52,30,.6,18)}],
 toxblade:['#1f3a10','#9dff5a',()=>{for(let k=-2;k<=2;k++)F.dagger(32,54,k*.35,22,'#d8ffc0','#2a4a1a');F.drop(50,18,.55,'#6ad040');F.drop(14,22,.45,'#6ad040')}],
 knifefan:['#2a1a4a','#c9b0ff',()=>{for(let k=-4;k<=4;k++)F.dagger(32,56,k*.22,20,'#ece4ff');F.drop(50,50,.45)}],
 phantom:['#1a1030','#c9b0ff',()=>{sADD(()=>{X.strokeStyle='#c9b0ff';X.lineWidth=2;X.globalAlpha=.7;for(const [a,b,c2,d] of [[6,48,58,16],[6,24,58,52],[8,36,58,36]]){X.beginPath();X.moveTo(a,b);X.lineTo(c2,d);X.stroke()}});F.silh(20,36,.9,'#6a5a9a',.5);F.silh(32,36,.9,'#6a5a9a',.75);F.silh(44,36,.95,'#0e0818')}],
 eclipse:['#14060e','#ff4a6a',()=>{sGL(32,26,26,'#ff4a6a',.6);X.beginPath();X.arc(32,26,15,0,7);X.fillStyle='#1a0610';X.fill();F.ring(32,26,15,15,'#ff6a8a',2);sADD(()=>{X.strokeStyle='#ff8aa0';X.lineWidth=2;for(const [a,b,c2,d] of [[8,58,40,30],[24,60,56,34],[10,40,50,60]]){X.beginPath();X.moveTo(a,b);X.lineTo(c2,d);X.stroke()}})}],
 // Pháp sư (chức cũ)
 thunder:['#0f3a6a','#a8f0ff',()=>{F.cloud(32,14,1.3,'#4a5a80');F.bolt([[30,20],[24,36],[34,38],[28,58]],'#e0f6ff');sGL(28,58,10,'#a8f0ff',.8)}],
 blink:['#2a1660','#c8a0ff',()=>{F.silh(18,38,.9,'#6a50a0',.5);F.ring(18,54,10,3,'#c8a0ff');F.silh(46,36,.95,'#e0d0ff');sSPK(30,30,6,'#e0d0ff');F.boom&&0;sGL(18,38,14,'#c8a0ff',.6)}],
 ballx:['#0f2a5a','#a8f0ff',()=>{F.orb(36,30,13,'#6fb2ff');F.bolt([[30,22],[38,28],[34,32],[42,38]],'#ffffff');sADD(()=>{X.strokeStyle='#a8f0ff';X.globalAlpha=.5;X.lineWidth=3;for(const y of [24,32,40]){X.beginPath();X.moveTo(6,y+4);X.lineTo(22,y);X.stroke()}})}],
 rift:['#10051e','#c8a0ff',()=>{F.vortex(32,32,24,'#9a60f0');X.beginPath();X.moveTo(32,10);X.quadraticCurveTo(38,32,32,54);X.quadraticCurveTo(26,32,32,10);X.fillStyle='#05020a';X.fill();X.strokeStyle='#e0d0ff';X.lineWidth=1.5;X.stroke()}],
 // Mục sư (chức cũ + nghề huyền thoại)
 lightlance:['#5a4000','#fff4b0',()=>{for(let k=-1;k<=1;k++)F.spear(14+k*4,52-k*6,.78+k*.12,36,'#fff4b0')}],
 aura:['#5a4a00','#fff4b0',()=>{for(const r of [26,20])F.ring(32,38,r,r*.4,'#fff4b0',1.5);F.wing(24,30,.9,-1);F.wing(40,30,.9,1);F.sun(32,28,8,'#fff4b0')}],
 genesis:['#4a3a00','#fff0a8',()=>{for(const [x,y,w] of [[12,54,4],[24,50,5],[40,50,5],[52,54,4],[32,58,7]])F.beam(x,y,w,'#fff0a8');F.sun(32,16,7,'#ffffff')}]});
