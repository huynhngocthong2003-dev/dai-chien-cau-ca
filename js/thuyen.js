'use strict';
// ================= CẢNH CHUYỂN LÀNG BIỂN: lên thuyền ra khơi / cập bến về làng =================
// Hoạt cảnh pixel 2,5 giây vẽ trên canvas 160x90 phóng to; chạm để bỏ qua. Dùng chung cho Vườn Quê ở giai đoạn A1.
function boatScene(kind,done){const go=kind!=='home',W=160,H=90,DUR=2.6;let t=0,last=performance.now(),end=0;
 const ov=document.createElement('div');ov.id='boatsc';ov.innerHTML=`<canvas width="${W}" height="${H}"></canvas><div class="bsl"><div class="lbb">${go?'Ra khơi':'Về làng'}</div></div>`;document.body.appendChild(ov);
 const cv=ov.querySelector('canvas'),x=cv.getContext('2d'),lk=(typeof S!=='undefined'&&S&&typeof S.look==='object'&&S.look)||LOOKS[(typeof S!=='undefined'&&S&&S.look)|0]||LOOKS[0];
 const R=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a|0,b|0,w|0,h|0)};
 const finish=()=>{if(end)return;end=1;ov.classList.add('out');setTimeout(()=>{ov.remove();done&&done()},280)};
 ov.addEventListener('pointerdown',e=>{e.preventDefault();finish()});
 const frame=now=>{if(end)return;t+=Math.min(.05,(now-last)/1000);last=now;const p=Math.min(1,t/DUR);
  // trời: hửng sáng khi ra khơi, chiều tà khi về
  const sky=go?['#5fd0f0','#9ae4ff','#e8fcff']:['#f0a070','#f4c890','#fff0c8'];
  R(0,0,W,16,sky[0]);R(0,16,W,14,sky[1]);R(0,30,W,14,sky[2]);
  x.fillStyle=go?'#fff6a0':'#ffb86a';x.beginPath();x.arc(go?124:36,go?20:34,8,0,7);x.fill();
  // mây trôi
  for(const[c0,cy]of[[20,10],[90,18],[150,7]]){const cx=((c0-t*6)%190+190)%190-20;R(cx,cy,16,3,'#fff');R(cx+3,cy-2,9,2,'#fff')}
  // đảo/làng phía xa: ra khơi thì lùi dần, về làng thì tiến lại
  const isl=go?20-p*60:-40+p*70;R(isl,38,34,6,'#4aa04a');R(isl+6,34,10,4,'#2a703e');R(isl+20,33,5,5,'#b85a44');R(isl+19,31,7,2,'#7e3a30');
  // biển: các dải sóng chạy
  const sea=['#2ad0f0','#1e8ac8','#1e4670','#163454','#0e2238'];
  for(let i=0;i<5;i++){const y=44+i*9;R(0,y,W,9,sea[i]);x.fillStyle='rgba(232,252,255,.55)';for(let k=0;k<6;k++){const wx=((k*37+i*13-t*(18+i*10)*(go?1:-1))%W+W)%W;x.fillRect(wx|0,y+1,6,1)}}
  // thuyền nhấp nhô ở giữa
  const bx=go?52+p*24:84-p*24,by=58+Math.sin(t*4)*1.5;
  R(bx+10,by-26,1,24,'#7a4e2a');x.fillStyle='#f4f0e0';x.beginPath();x.moveTo(bx+11,by-25);x.lineTo(bx+11,by-6);x.lineTo(bx+26,by-8);x.closePath();x.fill();
  R(bx+11,by-26,7,4,'#ff5a4a');
  R(bx+18,by-9,10,7,'#d8a86a');R(bx+20,by-8,3,3,'#9ae4ff');R(bx+17,by-10,12,1,'#7a4e2a');
  // người chơi (theo ngoại hình đã chọn)
  R(bx+4,by-12,4,4,lk.skin);R(bx+4,by-13,4,2,lk.hair);if(lk.long)R(bx+3,by-12,1,4,lk.hair);R(bx+3,by-8,6,5,lk.shirt);
  // thân thuyền gỗ viền đồng thau
  x.fillStyle='#a8743e';x.beginPath();x.moveTo(bx-2,by-3);x.lineTo(bx+36,by-3);x.lineTo(bx+31,by+5);x.lineTo(bx+3,by+5);x.closePath();x.fill();
  R(bx-2,by-4,38,2,'#d8a850');R(bx+3,by+3,28,2,'#4e3020');R(bx+6,by,2,1,'#f4d488');R(bx+16,by,2,1,'#f4d488');R(bx+26,by,2,1,'#f4d488');
  // vệt nước sau thuyền
  x.fillStyle='rgba(232,252,255,.7)';for(let k=0;k<4;k++){const wx=go?bx-6-k*7:bx+40+k*7;x.fillRect(wx,by+3+(k%2),4-k*.5,1)}
  if(p>=1)return finish();requestAnimationFrame(frame)};
 requestAnimationFrame(frame)}
