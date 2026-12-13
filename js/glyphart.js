'use strict';
// ================= TẠO HÌNH RIÊNG CHO 10 ẤN KÝ HỪNG ĐÔNG =================
// Mỗi Ấn có: biểu tượng riêng bay lơ lửng (đứng thẳng) + vòng phù văn dưới đất mang hoạ tiết riêng + hiệu ứng hạt riêng.
const GLYA=[
 // 0 Khởi Nguyên: mặt trời mọc trên giếng, tia sáng toả
 {ring:8,tick:'ray',emb(c,t,C){c.beginPath();c.arc(0,4,13,Math.PI,0);c.closePath();c.fillStyle=C(.95);c.fill();
   for(let i=0;i<7;i++){const a=Math.PI+Math.PI*(i+.5)/7,l=20+3*Math.sin(t*3+i);c.beginPath();c.moveTo(Math.cos(a)*16,4+Math.sin(a)*16);c.lineTo(Math.cos(a)*l,4+Math.sin(a)*l);c.lineWidth=2.4;c.strokeStyle=C(.9);c.stroke()}
   c.lineWidth=2;c.strokeStyle=C(.8);c.beginPath();c.moveTo(-20,6);c.lineTo(20,6);c.stroke();c.beginPath();c.ellipse(0,12,11,3.5,0,0,7);c.stroke()},
  pt:{vz:-40,s:2.4}},
 // 1 Tro Tàn: ngọn lửa ba lưỡi, lõi tối
 {ring:6,tick:'flame',emb(c,t,C){const w=Math.sin(t*7)*2;
   const fl=(s,dx,col)=>{c.beginPath();c.moveTo(dx,14);c.bezierCurveTo(dx-12*s,6,dx-8*s+w,-8*s,dx+w*.6,-22*s);c.bezierCurveTo(dx+9*s,-8*s,dx+12*s-w,6,dx,14);c.fillStyle=col;c.fill()};
   fl(1,0,C(.9));fl(.7,-8,C(.6));fl(.7,8,C(.6));fl(.5,0,'rgba(255,240,200,.95)')},
  pt:{vz:-90,s:2,col:'255,90,30'}},
 // 2 Băng Lặng: bông tuyết sáu cánh
 {ring:6,tick:'dia',emb(c,t,C){c.rotate(Math.sin(t*.8)*.15);c.strokeStyle=C(.95);c.lineCap='round';
   for(let i=0;i<6;i++){c.save();c.rotate(i*Math.PI/3);c.lineWidth=2.6;c.beginPath();c.moveTo(0,0);c.lineTo(0,-19);c.stroke();c.lineWidth=1.8;
    c.beginPath();c.moveTo(0,-10);c.lineTo(-5,-15);c.moveTo(0,-10);c.lineTo(5,-15);c.moveTo(0,-15);c.lineTo(-3,-18);c.moveTo(0,-15);c.lineTo(3,-18);c.stroke();c.restore()}
   c.fillStyle='rgba(235,250,255,.95)';c.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;c.lineTo(Math.sin(a)*4,-Math.cos(a)*4)}c.fill()},
  pt:{vz:-20,s:2.2,col:'220,245,255'}},
 // 3 Sao Rơi: ngôi sao năm cánh rơi chéo, kéo đuôi
 {ring:5,tick:'star',emb(c,t,C){const g=c.createLinearGradient(20,-20,-2,2);g.addColorStop(0,C(0));g.addColorStop(1,C(.7));c.fillStyle=g;
   c.beginPath();c.moveTo(26,-24);c.lineTo(4,-6);c.lineTo(-2,2);c.lineTo(-6,-4);c.closePath();c.fill();
   c.translate(-4,2);c.rotate(t*1.2);c.beginPath();for(let i=0;i<10;i++){const r=i%2?5:13,a=i*Math.PI/5-Math.PI/2;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fillStyle='rgba(255,250,235,.95)';c.fill();c.lineWidth=1.5;c.strokeStyle=C(1);c.stroke()},
  pt:{vz:-30,s:2.6,tw:1}},
 // 4 Hoàng Hôn: mặt trời lặn sau vầng trăng khuyết
 {ring:7,tick:'moon',emb(c,t,C){c.fillStyle='rgba(255,170,90,.85)';c.beginPath();c.arc(6,4,11,0,7);c.fill();
   c.globalCompositeOperation='source-over';c.save();c.beginPath();c.arc(-3,-2,15,0,7);c.arc(4,-6,13,0,7,true);c.fillStyle=C(.95);c.fill('evenodd');c.restore();c.globalCompositeOperation='lighter';
   c.strokeStyle=C(.7);c.lineWidth=2;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-16+i*4,14+i*4);c.lineTo(18-i*4,14+i*4);c.stroke()}},
  pt:{vz:-25,s:2.2,col:'255,100,150'}},
 // 5 Thủy Triều: hai lọn sóng cuộn đối xứng
 {ring:9,tick:'wave',emb(c,t,C){c.lineCap='round';c.strokeStyle=C(.95);const ph=Math.sin(t*2.2)*2;
   for(const s of [-1,1]){c.save();c.scale(s,1);c.lineWidth=3;c.beginPath();c.moveTo(0,14);c.bezierCurveTo(4,4+ph,18,4+ph,18,-6);c.bezierCurveTo(18,-16,6,-18,4,-10);c.bezierCurveTo(3,-5,10,-3,11,-8);c.stroke();c.restore()}
   c.fillStyle=C(.9);c.beginPath();c.arc(0,-16+ph,3.2,0,7);c.fill()},
  pt:{vz:-15,s:2.4,bub:1}},
 // 6 Cội Rễ: cây non với bộ rễ toả xuống
 {ring:10,tick:'leaf',emb(c,t,C){c.strokeStyle=C(.9);c.lineCap='round';c.lineWidth=3;c.beginPath();c.moveTo(0,4);c.lineTo(0,-10);c.stroke();
   c.lineWidth=1.8;for(const [x,y] of [[-14,16],[-6,18],[6,18],[14,16],[0,19]]){c.beginPath();c.moveTo(0,4);c.quadraticCurveTo(x*.4,10,x,y);c.stroke()}
   const sw=Math.sin(t*2)*.12;for(const s of [-1,1]){c.save();c.translate(0,-10);c.rotate(s*(.7+sw));c.beginPath();c.ellipse(0,-9,5,10,0,0,7);c.fillStyle=C(.85);c.fill();c.restore()}
   c.beginPath();c.ellipse(0,-20,4.5,8,0,0,7);c.fillStyle='rgba(220,255,200,.9)';c.fill()},
  pt:{vz:-35,s:2,col:'190,255,140'}},
 // 7 Thiên Khung: đôi cánh lông vũ ôm một vầng sáng
 {ring:12,tick:'feather',emb(c,t,C){const f=Math.sin(t*2.6)*.12;c.fillStyle='rgba(255,252,240,.95)';c.beginPath();c.arc(0,0,5.5,0,7);c.fill();
   for(const s of [-1,1]){c.save();c.scale(s,1);c.rotate(-f);for(let i=0;i<4;i++){c.save();c.translate(6,0);c.rotate(-.9+i*.38);c.beginPath();c.ellipse(11-i,0,12-i*1.5,3.6,0,0,7);c.fillStyle=C(.85-i*.12);c.fill();c.restore()}c.restore()}},
  pt:{vz:-12,s:2.6,col:'255,255,240'}},
 // 8 Kim Giờ: đồng hồ cát, cát chảy
 {ring:12,tick:'clock',emb(c,t,C){c.strokeStyle=C(.95);c.lineWidth=2.4;c.beginPath();c.moveTo(-11,-18);c.lineTo(11,-18);c.moveTo(-11,18);c.lineTo(11,18);c.stroke();
   c.lineWidth=2;c.beginPath();c.moveTo(-9,-18);c.quadraticCurveTo(-8,-4,-1.5,0);c.quadraticCurveTo(-8,4,-9,18);c.moveTo(9,-18);c.quadraticCurveTo(8,-4,1.5,0);c.quadraticCurveTo(8,4,9,18);c.stroke();
   const k=(t*.25)%1;c.fillStyle=C(.85);c.beginPath();c.moveTo(-7*(1-k),-14+12*k);c.lineTo(7*(1-k),-14+12*k);c.lineTo(0,-2);c.fill();
   c.beginPath();c.moveTo(-8,17);c.lineTo(8,17);c.lineTo(0,17-11*k);c.fill();c.fillRect(-.7,-2,1.4,18-11*k)},
  pt:{vz:-20,s:2,col:'255,215,120',spin:1}},
 // 9 Tâm Cổng: cổng vòm, bên trong là con mắt mở
 {ring:10,tick:'gate',emb(c,t,C){c.strokeStyle=C(.95);c.lineWidth=3;c.beginPath();c.moveTo(-15,18);c.lineTo(-15,-4);c.arc(0,-4,15,Math.PI,0);c.lineTo(15,18);c.stroke();
   c.lineWidth=1.6;c.beginPath();c.moveTo(-19,18);c.lineTo(19,18);c.stroke();const o=.55+.45*Math.abs(Math.sin(t*.9));
   c.beginPath();c.moveTo(-9,4);c.quadraticCurveTo(0,4-9*o,9,4);c.quadraticCurveTo(0,4+9*o,-9,4);c.fillStyle=C(.55);c.fill();c.stroke();
   c.fillStyle='rgba(255,245,255,.95)';c.beginPath();c.arc(0,4,3.4*o+.6,0,7);c.fill()},
  pt:{vz:-50,s:2.4,orb:1}}];

// hoạ tiết nhỏ quanh vòng dưới đất
function glyTick(c,k,C){c.fillStyle=C(.9);c.strokeStyle=C(.9);c.lineWidth=1.6;c.beginPath();
 switch(k){
  case'ray':c.moveTo(0,-4);c.lineTo(3,4);c.lineTo(-3,4);c.closePath();c.fill();break;
  case'flame':c.moveTo(0,-6);c.quadraticCurveTo(5,0,0,5);c.quadraticCurveTo(-5,0,0,-6);c.fill();break;
  case'dia':c.moveTo(0,-5);c.lineTo(3,0);c.lineTo(0,5);c.lineTo(-3,0);c.closePath();c.fill();break;
  case'star':for(let i=0;i<10;i++){const r=i%2?2:5,a=i*Math.PI/5;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.fill();break;
  case'moon':c.arc(0,0,5,0,7);c.arc(2,-1.5,4.2,0,7,true);c.fill('evenodd');break;
  case'wave':c.moveTo(-5,2);c.quadraticCurveTo(-2,-5,1,0);c.quadraticCurveTo(3,4,5,-2);c.stroke();break;
  case'leaf':c.ellipse(0,0,2.5,5,.6,0,7);c.fill();break;
  case'feather':c.ellipse(0,0,1.8,6,0,0,7);c.fill();break;
  case'clock':c.rect(-1,-5,2,5);c.fill();break;
  case'gate':c.moveTo(-3,4);c.lineTo(-3,-1);c.arc(0,-1,3,Math.PI,0);c.lineTo(3,4);c.stroke();break}}

drawGlyph=function(c,g,t){const i=GLY.indexOf(g),A0=g._a||0,done=hxS().g.includes(i);if(!done&&A0<=.01)return;const A=done?.22:A0,col=g.col,S2=GLYA[i]||GLYA[0];
 const C=a=>`rgba(${col},${a})`;
 c.save();c.translate(g.x,g.y);c.globalCompositeOperation='lighter';if(!done)glow(c,0,0,90,C(1),.35*A);
 // vòng phù văn dưới đất
 c.save();c.scale(1,.38);c.globalAlpha=A;c.strokeStyle=C(.95);c.lineWidth=3;c.beginPath();c.arc(0,0,50,0,7);c.stroke();
 c.lineWidth=1.5;c.setLineDash([6,5]);c.lineDashOffset=-t*12;c.beginPath();c.arc(0,0,40,0,7);c.stroke();c.setLineDash([]);
 c.lineWidth=2;c.beginPath();c.arc(0,0,28,0,7);c.stroke();
 c.save();c.rotate(t*.5);for(let k=0;k<S2.ring;k++){c.save();c.rotate(k*2*Math.PI/S2.ring);c.translate(45,0);c.rotate(Math.PI/2);glyTick(c,S2.tick,C);c.restore()}c.restore();
 c.save();c.rotate(-t*.7);c.scale(.75,.75);S2.emb(c,t,C);c.restore();
 c.restore();
 // biểu tượng đứng thẳng bay lơ lửng
 const bob=Math.sin(t*2+i)*5,y=-92+bob;c.save();c.globalAlpha=A;c.translate(0,y);
 glow(c,0,0,52,C(1),.5*A);c.lineJoin='round';c.scale(1.5,1.5);S2.emb(c,t,C);c.restore();
 // cột sáng nối biểu tượng với mặt đất
 c.globalAlpha=A*.5;c.strokeStyle=C(.5);c.lineWidth=1.2;c.setLineDash([3,6]);c.lineDashOffset=t*20;c.beginPath();c.moveTo(0,-4);c.lineTo(0,y+32);c.stroke();c.setLineDash([]);
 c.restore();
 // hạt riêng của từng Ấn
 if(!done&&A0>.3&&Math.random()<.35){const p=S2.pt,pc=p.col||col,a=Math.random()*7,r=rand(10,46);
  part({x:g.x+Math.cos(a)*r,y:g.y+Math.sin(a)*r*.38,z:p.orb?-60:-4,vx:p.orb?Math.cos(a+1.6)*40:p.bub?rand(-8,8):0,vz:p.vz*rand(.6,1.2),d:rand(.8,1.4),s:p.s*(p.tw?rand(.6,1.4):1),col:`rgb(${pc})`,add:1})}
 if(!done&&A0>.3){c.save();c.globalCompositeOperation='lighter';const gr=c.createLinearGradient(0,g.y,0,g.y-220);gr.addColorStop(0,C(.3*A0));gr.addColorStop(1,C(0));c.fillStyle=gr;c.fillRect(g.x-20,g.y-220,40,220);c.restore()}};

// ảnh nhỏ của Ấn (dùng trong bảng / thông báo)
function glyIcon(i,sz=48){const cv=document.createElement('canvas');cv.width=cv.height=sz*2;const c=cv.getContext('2d'),g=GLY[i],S2=GLYA[i];if(!g||!S2)return'';
 const C=a=>`rgba(${g.col},${a})`;c.scale(sz/24,sz/24);c.translate(24,24);c.globalCompositeOperation='lighter';
 const gr=c.createRadialGradient(0,0,2,0,0,24);gr.addColorStop(0,C(.35));gr.addColorStop(1,C(0));c.fillStyle=gr;c.fillRect(-24,-24,48,48);c.lineJoin='round';S2.emb(c,1,C);return cv.toDataURL()}
const GLYC={};function glyIconC(i){return GLYC[i]||(GLYC[i]=glyIcon(i,40))}
{const st=document.createElement('style');st.textContent=`.glyi{width:34px;height:34px;flex:none;border-radius:50%;background:#0a1424;box-shadow:inset 0 0 0 1px #ffffff22}.glyi.off{filter:grayscale(1) brightness(.35)}`;document.head.appendChild(st)}
