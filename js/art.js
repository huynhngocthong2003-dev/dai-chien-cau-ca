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

let TILES={},TREES=[],ART_SEASON=-1;
function buildTiles(season){if(season===ART_SEASON)return;ART_SEASON=season;const C=PAL[season];TILES={};
 const tile=(k,fn,n=1)=>{TILES[k]=[];for(let v=0;v<n;v++){const[c,x]=mkCv(16,16);fn(x,rng(k.length*977+v*131+season*7),v);TILES[k].push(c)}};
 tile('G',(x,r,v)=>{P(x,0,0,16,16,C.g);for(let i=0;i<22;i++){const X=r()*16|0,Y=r()*16|0;P(x,X,Y,1,2,r()<.5?C.g2:C.g3)}
  if(v===3){P(x,5,6,2,2,C.fl[0]);P(x,10,10,2,2,C.fl[1]);P(x,6,7,1,1,'#fff')}if(v===4&&season<3){P(x,3,9,1,3,C.leaf2);P(x,4,8,1,3,C.leaf2);P(x,11,4,1,3,C.leaf2);P(x,12,3,1,3,C.leaf2)}},5);
 tile('D',(x,r)=>{P(x,0,0,16,16,season===3?'#d9d4cc':'#c8a26a');for(let i=0;i<18;i++){P(x,r()*16|0,r()*16|0,2,1,season===3?'#c4bdb2':(r()<.5?'#b58f58':'#d6b37c'))}if(season===3)for(let i=0;i<6;i++)P(x,r()*16|0,r()*16|0,2,2,'#fff')},3);
 tile('P',(x,r)=>{P(x,0,0,16,16,'#9a9a92');for(let j=0;j<2;j++)for(let i=0;i<2;i++){const ox=i*8+(j%2)*4,oy=j*8;P(x,ox%16,oy,7,7,shade('#b4b2a8',(r()-.5)*.15));P(x,ox%16,oy+6,7,1,'#86847c')}if(season===3)P(x,r()*12|0,r()*12|0,4,2,'#fff')},3);
 tile('S',(x,r)=>{P(x,0,0,16,16,'#e6d29a');for(let i=0;i<16;i++)P(x,r()*16|0,r()*16|0,1,1,r()<.5?'#d4bc80':'#f4e4b4')},2);
 tile('F',(x,r)=>{P(x,0,0,16,16,'#b07a48');for(let y=0;y<16;y+=4){P(x,0,y,16,1,'#8a5a32');P(x,(y*5)%16,y,1,4,'#8a5a32')}for(let i=0;i<6;i++)P(x,r()*16|0,r()*16|0,2,1,'#c08a58')},1);
 for(let f=0;f<3;f++)tile('W'+f,(x,r)=>{const base=season===3?'#7aa6c8':'#3f8fc8';P(x,0,0,16,16,base);const rr=rng(99+f*13);for(let i=0;i<5;i++){const X=rr()*14|0,Y=(rr()*14+f*2)%15|0;P(x,X,Y,3,1,shade(base,.35))}for(let i=0;i<4;i++)P(x,rr()*16|0,rr()*16|0,1,1,shade(base,-.2))},1);
 tile('till',(x,r)=>{P(x,0,0,16,16,'#8a5a32');P(x,1,1,14,14,'#9c6a3c');for(let y=3;y<16;y+=4)P(x,1,y,14,1,'#7a4c2a');for(let i=0;i<5;i++)P(x,r()*14+1|0,r()*14+1|0,1,1,'#b07a48')},2);
 tile('wet',(x,r)=>{P(x,0,0,16,16,'#4a2e1a');P(x,1,1,14,14,'#5a3a22');for(let y=3;y<16;y+=4)P(x,1,y,14,1,'#3e2614');for(let i=0;i<4;i++)P(x,r()*14+1|0,r()*14+1|0,1,1,'#7a5a3a')},2);
 tile('fert',(x,r)=>{for(let i=0;i<7;i++)P(x,r()*13+1|0,r()*13+1|0,2,1,'#d8c8a0')},1);
 // cây lớn 32×48 (2 biến thể)
 TREES=[];for(let v=0;v<3;v++){const[c,x]=mkCv(32,48);const r=rng(500+v*17+season);
  P(x,13,30,6,16,'#6a4a2a');P(x,14,30,2,16,'#8a6038');P(x,11,44,10,3,'#5a3a1e');
  if(season===3&&v===2){for(let i=0;i<8;i++){P(x,15-i,30-i*2,2,1,'#6a4a2a');P(x,16+i,28-i*2,2,1,'#6a4a2a')}}
  else{const blob=(cx,cy,rad,col)=>{x.fillStyle=col;x.beginPath();x.arc(cx,cy,rad,0,7);x.fill()};
   if(v===1&&season!==2){/* cây thông/tre */for(let i=0;i<4;i++){x.fillStyle=i%2?C.leaf:C.leaf2;x.beginPath();x.moveTo(16,4+i*7);x.lineTo(4+i,20+i*6);x.lineTo(28-i,20+i*6);x.fill()}}
   else{blob(16,18,13,C.leaf2);blob(11,15,9,C.leaf);blob(21,14,9,C.leaf);blob(16,10,9,C.leaf);blob(13,11,4,C.leaf3);blob(20,9,3,C.leaf3)}
   for(let i=0;i<40;i++){const X=4+r()*24|0,Y=2+r()*26|0;const d=x.getImageData(X,Y,1,1).data;if(d[3])P(x,X,Y,1,1,r()<.5?C.leaf3:C.leaf2)}
   if(season===3){for(let i=0;i<14;i++){const X=4+r()*24|0,Y=2+r()*20|0;const d=x.getImageData(X,Y,1,1).data;if(d[3])P(x,X,Y,3,1,'#ffffff')}}
   if(season===1&&v===0)for(let i=0;i<5;i++)P(x,6+r()*20|0,6+r()*18|0,2,2,'#ffcc33')}
  TREES.push(c)}}

// ---- vật thể nhỏ trên đất (đá, cành, cỏ dại, gốc cây...)
function drawObj(x,k,X,Y,t){const s=ART_SEASON;switch(k){
 case 'weed':{const c=s===2?'#b8862a':s===3?'#9ab0a0':'#3f8a2e';P(x,X+4,Y+8,1,6,c);P(x,X+6,Y+6,1,8,c);P(x,X+9,Y+7,1,7,c);P(x,X+11,Y+9,1,5,c);P(x,X+5,Y+7,2,1,shade(c,.3));P(x,X+10,Y+6,2,1,shade(c,.3));break}
 case 'stone':P(x,X+2,Y+7,12,8,'#5a5a5a');P(x,X+3,Y+6,10,8,'#8a8a86');P(x,X+4,Y+6,6,3,'#a8a8a2');P(x,X+10,Y+11,3,2,'#6a6a66');if(s===3)P(x,X+4,Y+5,7,2,'#fff');break;
 case 'branch':P(x,X+2,Y+10,12,3,'#6a4424');P(x,X+3,Y+10,10,1,'#8a6038');P(x,X+9,Y+7,2,4,'#6a4424');P(x,X+4,Y+12,1,2,'#4a2e18');break;
 case 'stump':P(x,X+1,Y+5,14,11,'#5a3a1e');P(x,X+2,Y+4,12,4,'#c08a52');P(x,X+4,Y+5,8,2,'#d8a468');P(x,X+6,Y+5,4,1,'#a07040');P(x,X+2,Y+8,2,7,'#7a5230');break;
 case 'crate':P(x,X+1,Y+3,14,12,'#7a4a24');P(x,X+2,Y+4,12,10,'#a8703c');for(let i=0;i<3;i++)P(x,X+2,Y+6+i*3,12,1,'#7a4a24');P(x,X+1,Y+2,14,2,'#5a3418');P(x,X+6,Y+1,4,2,'#ffcc33');break;
 case 'well':P(x,X+1,Y+4,14,12,'#7a7a76');P(x,X+2,Y+5,12,4,'#2a4a6a');P(x,X+3,Y+6,10,2,'#3f8fc8');P(x,X+1,Y+9,14,7,'#9a9a94');for(let i=0;i<14;i+=4)P(x,X+1+i,Y+11,3,1,'#6a6a66');P(x,X+1,Y-10,2,15,'#6a4424');P(x,X+13,Y-10,2,15,'#6a4424');P(x,X,Y-12,16,3,'#a0402a');P(x,X+7,Y-8,2,8,'#8a6038');break;
 case 'voi':P(x,X+5,Y+8,6,7,'#8a8a86');P(x,X+6,Y+6,4,3,'#c8c8c2');P(x,X+7,Y+4,2,2,'#5aa0d8');if((t*4|0)%2)P(x,X+3,Y+3,10,1,'rgba(120,190,255,.7)');break;
 case 'bunhin':P(x,X+7,Y+2,2,14,'#6a4424');P(x,X+2,Y+6,12,2,'#6a4424');P(x,X+5,Y+6,6,6,'#c84a3a');P(x,X+5,Y-2,6,6,'#e8d08a');P(x,X+4,Y-3,8,2,'#a87a3a');P(x,X+6,Y,1,1,'#000');P(x,X+9,Y,1,1,'#000');break;
 case 'egg':P(x,X+6,Y+9,4,5,'#f4ece0');P(x,X+7,Y+8,2,1,'#f4ece0');P(x,X+7,Y+10,1,2,'#fff');break;
 case 'eggbig':P(x,X+5,Y+8,6,6,'#e8c89a');P(x,X+6,Y+7,4,1,'#e8c89a');P(x,X+6,Y+9,1,2,'#fff');break;
 default:if(ITEMS[k]){drawIcon(x,k,X,Y,16)}}}

// ---- cây trồng theo giai đoạn
function drawCrop(x,c,X,Y,t){const C=CROPS[c.k];const st=c.ripe?3:Math.min(2,Math.floor(c.d/C.days*3));const sw=Math.sin(t*2+X)*.5;
 const stem='#3f9a34',stem2='#2e7a28';
 if(st===0){P(x,X+7,Y+9,2,4,stem);P(x,X+5,Y+8,3,2,'#6cc048');P(x,X+8,Y+7,3,2,'#6cc048');return}
 if(st===1){P(x,X+7,Y+6,2,8,stem2);P(x,X+3,Y+6,5,3,stem);P(x,X+8,Y+4,5,3,stem);P(x,X+4,Y+10,4,2,'#6cc048');return}
 const sh=C.shape,f=C.fruit;
 if(sh==='leaf'){for(let i=0;i<5;i++){P(x,X+2+i*2.4+sw|0,Y+3+(i%2)*2,3,10,i%2?stem:'#6cc048')}if(st===3){P(x,X+3,Y+2,10,3,f);P(x,X+5,Y+1,6,1,shade(f,.4))}}
 else if(sh==='big'){P(x,X+3,Y+8,10,6,stem2);if(st===3){P(x,X+1,Y+5,14,10,shade(f,-.2));P(x,X+2,Y+4,12,10,f);P(x,X+4,Y+5,4,2,shade(f,.4));if(C.c2)for(let i=0;i<3;i++)P(x,X+3+i*4,Y+5,1,9,shade(f,-.35))}else P(x,X+5,Y+7,6,5,'#6cc048')}
 else if(sh==='root'){for(let i=0;i<4;i++)P(x,X+3+i*3,Y+2+(i%2),2,10,stem);if(st===3){P(x,X+4,Y+11,8,4,f);P(x,X+5,Y+11,3,1,shade(f,.4))}}
 else if(sh==='grain'){for(let i=0;i<5;i++){P(x,X+2+i*3,Y+3,1,11,st===3?'#c8a83a':stem);if(st===3)P(x,X+1+i*3,Y+1+(i%2),3,4,f)}}
 else if(sh==='cob'){P(x,X+7,Y,2,15,stem2);P(x,X+3,Y+5,4,2,stem);P(x,X+9,Y+8,4,2,stem);if(st===3){P(x,X+9,Y+2,3,7,f);P(x,X+9,Y+1,3,1,'#8a6a2a')}}
 else{P(x,X+7,Y+2,2,12,stem2);P(x,X+3,Y+4,4,3,stem);P(x,X+9,Y+6,4,3,stem);P(x,X+4,Y+9,4,2,'#6cc048');
  if(st===3){const pts=sh==='long'?[[3,6],[10,9],[6,11]]:[[3,7],[10,8],[6,3]];for(const[a,b]of pts){if(sh==='long'){P(x,X+a,Y+b,2,5,f);P(x,X+a,Y+b,1,2,shade(f,.4))}else{P(x,X+a,Y+b,4,4,f);P(x,X+a+1,Y+b,1,1,shade(f,.5))}}}}
 if(c.ripe&&(t*2|0)%2)P(x,X+13,Y+1,2,2,'rgba(255,255,200,.9)')}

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

// ---- người (người chơi + dân làng): look = màu da, tóc, áo, quần...
function drawPerson(x,X,Y,L,dir,walk,act){// X,Y = điểm chân (px thế giới)
 const bob=walk?Math.abs(Math.sin(walk*9))*1:0,lg=walk?Math.sin(walk*9):0;const y=Y-bob|0,X0=X-6|0;
 x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.ellipse(X,Y,6,2.2,0,0,7);x.fill();
 const sk=L.skin,hr=L.hair,sh=L.shirt,pn=L.pants,out='#2a1e1a';
 // chân
 P(x,X0+3,y-6+(lg>0?-1:0),3,6,pn);P(x,X0+7,y-6+(lg<0?-1:0),3,6,pn);P(x,X0+3,y-1,3,1,out);P(x,X0+7,y-1,3,1,out);
 // thân
 P(x,X0+1,y-14,11,9,out);P(x,X0+2,y-14,9,8,sh);P(x,X0+2,y-8,9,1,shade(sh,-.25));P(x,X0+3,y-13,3,2,shade(sh,.25));
 // tay
 const ax=act?(dir===2?-3:dir===0?3:0):0;
 if(dir!==1){P(x,X0+(dir===2?0:0),y-13,2,6,sh);P(x,X0,y-8,2,2,sk)}
 if(dir!==3){P(x,X0+11+ax*0,y-13,2,6,sh);P(x,X0+11,y-8,2,2,sk)}
 // đầu
 P(x,X0+1,y-24,11,10,out);P(x,X0+2,y-23,9,9,sk);P(x,X0+2,y-16,9,1,shade(sk,-.15));
 if(L.long)P(x,X0+1,y-22,11,10,hr);
 P(x,X0+1,y-25,11,4,hr);if(dir===1){P(x,X0+2,y-23,9,7,hr)}else{P(x,X0+2,y-22,2,3,hr);P(x,X0+9,y-22,2,3,hr)}
 if(L.bun)P(x,X0+4,y-28,5,3,hr);
 if(L.hat){P(x,X0-1,y-26,15,2,'#c8a050');P(x,X0+2,y-29,9,3,'#d8b060')}
 if(L.khan){P(x,X0+1,y-27,11,3,'#3a3a5a');P(x,X0+1,y-26,11,1,'#5a5a8a')}
 if(dir===0){P(x,X0+4,y-20,1,2,out);P(x,X0+8,y-20,1,2,out);P(x,X0+3,y-17,1,1,'#e89a8a');P(x,X0+9,y-17,1,1,'#e89a8a');if(L.beard){P(x,X0+3,y-16,7,3,hr)}}
 else if(dir===2){P(x,X0+3,y-20,1,2,out);if(L.beard)P(x,X0+2,y-16,4,3,hr)}else if(dir===3){P(x,X0+9,y-20,1,2,out);if(L.beard)P(x,X0+7,y-16,4,3,hr)}}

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

// ---- gà
function drawChicken(x,X,Y,face,walk,big){const b=walk?Math.abs(Math.sin(walk*12)):0;const y=Y-b|0,s=big?1:.7;x.save();x.translate(X,y);x.scale(face*s,s);
 x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(0,b,6,2,0,0,7);x.fill();
 const w=big?'#f4f0e8':'#ffe066';P(x,-6,-9,10,8,'#3a2a1a');P(x,-5,-8,9,7,w);P(x,1,-13,5,6,w);P(x,5,-10,2,1,'#f08c2e');P(x,2,-14,3,1,'#e33');P(x,3,-11,1,1,'#000');P(x,-4,-6,5,3,shade(w,-.12));P(x,-3,-1,1,2,'#f08c2e');P(x,1,-1,1,2,'#f08c2e');x.restore()}

// ---- công trình lớn (vẽ một lần vào canvas, kích thước theo ô)
const BLD={};
function bldSprite(k,season){const key=k+season;if(BLD[key])return BLD[key];const D=BLDDEF[k],w=D.w*16,h=(D.h+D.roof)*16;const[c,x]=mkCv(w,h);const r=rng(k.length*31);
 const wallTop=D.roof*16,snow=season===3;
 // tường
 P(x,0,wallTop,w,h-wallTop,'#2a1e1a');P(x,1,wallTop,w-2,h-wallTop-1,D.wall);for(let i=0;i<w*(h-wallTop)/40;i++)P(x,1+r()*(w-3)|0,wallTop+r()*(h-wallTop-2)|0,2,1,shade(D.wall,-.08));
 if(D.wood)for(let yy=wallTop+3;yy<h-1;yy+=4)P(x,1,yy,w-2,1,shade(D.wall,-.22));
 // mái
 const rf=D.roofc;x.fillStyle='#2a1e1a';x.beginPath();x.moveTo(-1,wallTop+3);x.lineTo(w/2,1);x.lineTo(w+1,wallTop+3);x.lineTo(w+1,wallTop+6);x.lineTo(-1,wallTop+6);x.fill();
 x.fillStyle=rf;x.beginPath();x.moveTo(1,wallTop+3);x.lineTo(w/2,3);x.lineTo(w-1,wallTop+3);x.lineTo(w-1,wallTop+5);x.lineTo(1,wallTop+5);x.fill();
 for(let yy=6;yy<wallTop+4;yy+=3){x.fillStyle=shade(rf,-.18);const half=(yy/(wallTop+3))*(w/2);x.fillRect(w/2-half,yy,half*2,1)}
 for(let i=0;i<30;i++){const yy=6+r()*(wallTop-4)|0,half=(yy/(wallTop+3))*(w/2);P(x,w/2-half+r()*half*2|0,yy,2,1,shade(rf,.18))}
 if(snow){for(let yy=3;yy<wallTop+3;yy+=1){const half=(yy/(wallTop+3))*(w/2);if(yy%2===0)P(x,w/2-half+2,yy,half*2-4,1,'#f4f8ff')}}
 if(D.curl){P(x,-3,wallTop+1,5,3,rf);P(x,w-2,wallTop+1,5,3,rf);P(x,w/2-6,0,12,3,'#d8b040');P(x,w/2-2,-2,4,3,'#ffd23f')}
 if(D.chim){P(x,w-22,4,7,wallTop-6,'#6a6a66');P(x,w-23,3,9,3,'#4a4a46')}
 // cửa + cửa sổ
 const dx=D.door*16;P(x,dx+2,h-15,12,15,'#2a1e1a');P(x,dx+3,h-14,10,14,D.doorc||'#7a4a24');P(x,dx+4,h-13,8,1,shade(D.doorc||'#7a4a24',.2));P(x,dx+10,h-8,1,2,'#ffd23f');
 for(const wx of D.win||[]){const X=wx*16+3;P(x,X,wallTop+12,10,9,'#2a1e1a');P(x,X+1,wallTop+13,8,7,'#9fd0f0');P(x,X+1,wallTop+16,8,1,'#2a1e1a');P(x,X+4,wallTop+13,1,7,'#2a1e1a');P(x,X+2,wallTop+14,2,1,'#e0f4ff')}
 if(D.awning){for(let i=0;i<w;i+=8){P(x,i,wallTop+6,8,6,i%16?'#f4f0e0':'#d84a3a')}P(x,0,wallTop+11,w,1,'#2a1e1a')}
 if(D.sign){P(x,w/2-14,wallTop+6,28,8,'#6a4424');P(x,w/2-13,wallTop+7,26,6,'#c89a5a')}
 BLD[key]=c;return c}

// ---- chú thích công trình (dùng trong world.js)
const BLDDEF={
 nha:{w:6,h:3,roof:3,wall:'#e8c87a',roofc:'#b8452e',door:2,win:[1,4],doorc:'#8a4a24'},
 chuong:{w:5,h:2,roof:2,wall:'#a8703c',wood:1,roofc:'#8a5a3a',door:1,win:[3]},
 chuongHu:{w:5,h:2,roof:2,wall:'#7a6a5a',wood:1,roofc:'#5a4a3e',door:1,win:[]},
 taphoa:{w:6,h:3,roof:3,wall:'#f0dca8',roofc:'#3f7a5a',door:2,win:[1,4],awning:1,sign:1},
 loren:{w:5,h:3,roof:3,wall:'#9a8a7a',roofc:'#4a4a52',door:1,win:[3],chim:1,doorc:'#3a2a1e'},
 dinh:{w:8,h:3,roof:4,wall:'#c8483a',roofc:'#5a4a3a',door:3,win:[1,6],curl:1,doorc:'#8a2a1e'},
 nhanho:{w:4,h:3,roof:2,wall:'#e8dcc8',roofc:'#c86a3a',door:1,win:[2]},
 nhago:{w:4,h:3,roof:2,wall:'#b88a5a',wood:1,roofc:'#5a7a8a',door:1,win:[2]}};
