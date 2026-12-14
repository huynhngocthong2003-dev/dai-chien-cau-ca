'use strict';
// ================= HÌNH VẼ PIXEL (vẽ bằng mã, không dùng ảnh ngoài) =================
// Mỗi ô 16×16 được vẽ sẵn một lần vào canvas nhỏ rồi dán lại, nên vẽ mỗi khung hình rất nhẹ.
function mkCv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;return[c,x]}
function rng(seed){let s=seed>>>0||1;return()=>((s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9>>>0)/4294967296)}
const hash2=(x,y,k=0)=>{let h=(x*374761393+y*668265263+k*144665)>>>0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
function P(x,X,Y,w,h,c){x.fillStyle=c;x.fillRect(X,Y,w,h)}
function shade(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k))));return'#'+((1<<24)|(f(r)<<16)|(f(g)<<8)|f(b)).toString(16).slice(1)}

// ---- bảng màu theo mùa
const PAL=[
 {g:'#6fbf4a',g2:'#5aa83c',g3:'#86d35c',leaf:'#4fa83a',leaf2:'#3a8a2e',leaf3:'#7fcf52',fl:['#ffe066','#ff8fb3','#ffffff']},
 {g:'#5fb040',g2:'#4c9834',g3:'#79c650',leaf:'#3f9a34',leaf2:'#2e7a28',leaf3:'#6cc048',fl:['#ffd23f','#ff6b6b','#c78bff']},
 {g:'#c9a04a',g2:'#b88a3a',g3:'#d9b45a',leaf:'#e07a2a',leaf2:'#b85a1e',leaf3:'#f0a040',fl:['#ffb03a','#e05a3a','#fff0c0']},
 {g:'#e8eef4',g2:'#d4dee8',g3:'#ffffff',leaf:'#3a6a5a',leaf2:'#2a5048',leaf3:'#f4f8ff',fl:['#d8e8ff','#ffffff','#bcd0ea']}];

// ---- biểu tượng vật phẩm (vẽ vào ô size×size)
function drawIcon(x,k,X,Y,S){const k16=S/16;x.save();x.translate(X,Y);x.scale(k16,k16);const I=ITEMS[k]||{};const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);
 const tool={cuoc:()=>{p(3,11,9,2,'#8a6038');p(11,3,2,10,'#8a6038');p(9,2,6,3,'#9aa4ae');p(9,2,6,1,'#cfd6dd')},
  binh:()=>{p(3,6,8,8,'#4a8ab8');p(4,7,6,2,'#7ab8e0');p(10,7,4,2,'#4a8ab8');p(13,5,2,3,'#4a8ab8');p(5,4,4,2,'#3a6a90')},
  riu:()=>{p(4,3,2,11,'#8a6038');p(5,3,6,5,'#9aa4ae');p(10,3,1,5,'#cfd6dd')},
  liem:()=>{p(3,9,2,6,'#8a6038');x.strokeStyle='#cfd6dd';x.lineWidth=2;x.beginPath();x.arc(8,8,5,3.6,0.2);x.stroke()},
  cau:()=>{x.strokeStyle='#c8a050';x.lineWidth=1.5;x.beginPath();x.moveTo(2,14);x.lineTo(13,2);x.stroke();x.strokeStyle='#ddd';x.lineWidth=.6;x.beginPath();x.moveTo(13,2);x.lineTo(14,10);x.stroke();p(13,10,2,2,'#e33')}};
 if(tool[k])tool[k]();
 else if(I.t==='seed'){p(3,4,10,10,'#d8c08a');p(3,4,10,2,'#b89a5a');p(5,8,6,4,CROPS[I.crop].fruit);p(6,9,2,1,'#fff')}
 else if(I.t==='crop'){const c=CROPS[k],f=c.fruit;if(c.shape==='leaf'){p(4,3,3,11,'#3f9a34');p(7,2,3,12,f);p(10,4,3,10,'#3f9a34')}else if(c.shape==='big'){p(2,4,12,10,f);p(4,5,4,2,shade(f,.4));if(c.c2)for(let i=0;i<3;i++)p(4+i*3,4,1,10,shade(f,-.35))}else if(c.shape==='long'){p(5,2,4,12,f);p(5,2,2,4,shade(f,.4));p(6,1,2,2,'#3f9a34')}else if(c.shape==='root'){p(3,6,10,6,f);p(4,6,4,2,shade(f,.4));p(12,8,3,2,f)}else if(c.shape==='grain'){for(let i=0;i<4;i++)p(3+i*3,2+i%2,3,9,f);p(7,10,2,5,'#8a6a2a')}else if(c.shape==='cob'){p(5,2,6,12,f);p(4,6,2,8,'#5aa83c');p(10,6,2,8,'#5aa83c')}else{p(3,4,10,10,f);p(5,5,3,3,shade(f,.45));p(7,2,2,3,'#3f9a34')}}
 else if(I.t==='fish'){const c=FISH[k].col;p(2,6,10,5,c);p(3,5,8,1,c);p(3,11,8,1,c);p(12,5,3,7,shade(c,-.2));p(4,7,2,2,'#fff');p(4,7,1,1,'#000');p(6,9,5,1,shade(c,.35));if(k==='tomcang'){x.clearRect(0,0,16,16);p(3,6,9,4,c);p(11,5,3,6,shade(c,.2));p(1,4,3,2,c);p(1,10,3,2,c)}if(k==='luon'){x.clearRect(0,0,16,16);for(let i=0;i<12;i++)p(2+i,6+Math.round(Math.sin(i*.8)*2),2,3,c)}}
 else{const D={go:()=>{p(2,6,12,6,'#8a5a2e');p(2,6,3,6,'#c89a5a');p(3,8,1,2,'#8a5a2e')},da:()=>{p(3,5,10,9,'#7a7a76');p(4,5,6,3,'#a8a8a2')},co:()=>{for(let i=0;i<5;i++)p(3+i*2,4+(i%2)*2,1,10,'#c8b45a');p(3,10,10,2,'#a8943a')},
  mang:()=>{p(5,3,6,11,'#e8d8a0');p(5,3,6,3,'#8a9a4a');p(6,6,1,7,'#c8b880')},raudon:()=>{x.strokeStyle='#4fa83a';x.lineWidth=2;x.beginPath();x.arc(8,7,4,0,5);x.stroke();p(7,10,2,5,'#3f8a2e')},
  hoasen:()=>{p(4,6,8,6,'#ff9ac0');p(6,3,4,6,'#ffc0d8');p(7,8,2,2,'#ffe066');p(7,12,2,3,'#3f8a2e')},ocbuou:()=>{x.fillStyle='#6a4a2a';x.beginPath();x.arc(8,9,5,0,7);x.fill();x.strokeStyle='#c8a070';x.beginPath();x.arc(8,9,2.5,0,5);x.stroke()},
  nammoi:()=>{p(3,4,10,4,'#e8e0d0');p(4,3,8,1,'#d0c4a8');p(7,8,2,7,'#f4ece0')},diendien:()=>{for(let i=0;i<4;i++)p(3+i*3,4+(i%2)*3,3,3,'#ffd23f');p(7,9,2,6,'#3f8a2e')},
  cumai:()=>{p(4,4,7,10,'#a8845a');p(5,5,2,3,'#c8a47a')},rauma:()=>{for(const[a,b]of[[5,5],[10,6],[7,10]]){x.fillStyle='#5aa83c';x.beginPath();x.arc(a,b,3,0,7);x.fill()}},
  trung:()=>{p(5,4,6,10,'#f4ece0');p(6,3,4,1,'#f4ece0');p(6,5,2,3,'#fff')},trunglon:()=>{p(4,3,8,11,'#e8c89a');p(5,2,6,1,'#e8c89a');p(5,4,2,3,'#fff4dc')},
  dep:()=>{p(3,4,10,9,'#3a6ac8');for(let i=0;i<4;i++)p(4+i*2,5+(i%2)*3,1,2,'#1a3a80');p(6,3,4,2,'#3a6ac8')},
  voi:()=>{p(5,8,6,7,'#8a8a86');p(6,5,4,4,'#c8c8c2');p(7,3,2,2,'#5aa0d8')},bunhin:()=>{p(7,4,2,11,'#6a4424');p(3,7,10,2,'#6a4424');p(5,1,6,5,'#e8d08a');p(5,8,6,5,'#c84a3a')},
  phan:()=>{p(3,5,10,9,'#8a6a3a');p(4,4,8,2,'#d8c8a0');p(6,8,4,3,'#5a4022')},moi:()=>{p(3,6,10,8,'#c86a4a');for(let i=0;i<3;i++)p(4+i*3,8,2,4,'#8a3a2a')},
  suong:()=>{x.fillStyle='#bfe8ff';x.beginPath();x.moveTo(8,1);x.quadraticCurveTo(14,10,8,14);x.quadraticCurveTo(2,10,8,1);x.fill();p(6,7,2,3,'#fff');x.globalAlpha=.4;x.fillStyle='#fff6a0';x.beginPath();x.arc(8,9,7,0,7);x.fill()},
  gacon:()=>{p(4,6,8,7,'#ffe066');p(9,4,4,4,'#ffe066');p(12,6,2,1,'#f08c2e');p(10,5,1,1,'#000')}};(D[k]||(()=>p(4,4,8,8,'#888')))()}
 x.restore()}

// ---- chân dung (hộp thoại): mặt to vẽ theo look
function drawPortrait(cv,L,mood){const x=cv.getContext('2d');x.imageSmoothingEnabled=false;const S=cv.width/32;x.clearRect(0,0,cv.width,cv.height);x.save();x.scale(S,S);
 P(x,0,0,32,32,'#f4e4c0');P(x,0,24,32,8,'#e8d4a8');
 P(x,8,22,16,10,shade(L.shirt,-.3));P(x,9,22,14,10,L.shirt);P(x,13,22,6,3,L.skin);
 if(L.long){P(x,6,8,20,18,L.hair)}
 P(x,8,6,16,17,'#2a1e1a');P(x,9,7,14,15,L.skin);P(x,9,19,14,2,shade(L.skin,-.12));
 P(x,8,4,16,6,L.hair);P(x,9,9,3,5,L.hair);P(x,20,9,3,5,L.hair);if(L.bun)P(x,12,1,8,4,L.hair);
 if(L.hat){P(x,4,5,24,3,'#c8a050');P(x,9,1,14,5,'#d8b060')}if(L.khan){P(x,8,3,16,5,'#3a3a5a');P(x,8,5,16,1,'#5a5a8a')}
 const ey=mood==='happy'?1:0;P(x,12,13,2,2-ey,'#2a1e1a');P(x,18,13,2,2-ey,'#2a1e1a');if(!ey){P(x,12,13,1,1,'#fff');P(x,18,13,1,1,'#fff')}
 P(x,11,16,2,1,'#e89a8a');P(x,19,16,2,1,'#e89a8a');
 if(mood==='sad')P(x,14,18,4,1,'#8a4a3a');else{P(x,14,18,4,1,'#8a4a3a');if(mood==='happy')P(x,13,17,1,1,'#8a4a3a'),P(x,18,17,1,1,'#8a4a3a')}
 if(L.beard){P(x,10,18,12,5,L.hair);P(x,14,18,4,1,'#8a4a3a')}
 x.restore()}

// ---- chú thích công trình (dùng trong world.js)
const BLDDEF={
 nha:{w:6,h:3,roof:3,wall:'#ecd08a',roofc:'#b8452e',door:2,win:[1,4],doorc:'#8a4a24',tim:1,shut:'#3f8a5a',chim:1},
 chuong:{w:5,h:2,roof:2,wall:'#b07a46',wt:'plank',roofc:'#8a5a3a',door:1,win:[3]},
 chuongHu:{w:5,h:2,roof:2,wall:'#7e6e5e',wt:'plank',roofc:'#5a4a3e',door:1,win:[]},
 taphoa:{w:6,h:3,roof:3,wall:'#f0dca8',roofc:'#3f7a5a',door:2,win:[1,4],awning:1,sign:1},
 loren:{w:5,h:3,roof:3,wall:'#a89a88',wt:'brick',roofc:'#4a4a52',door:1,win:[3],chim:1,doorc:'#3a2a1e'},
 dinh:{w:8,h:3,roof:4,wall:'#c8483a',lantern:1,roofc:'#5a4a3a',door:3,win:[1,6],curl:1,doorc:'#8a2a1e'},
 nhanho:{w:4,h:3,roof:2,wall:'#e8dcc8',roofc:'#c86a3a',door:1,win:[2],shut:'#3a6ac8'},
 nhago:{w:4,h:3,roof:2,wall:'#a8743e',wt:'log',roofc:'#5a7a8a',door:1,win:[2]}};
