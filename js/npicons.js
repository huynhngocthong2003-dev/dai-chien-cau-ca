'use strict';
// ================= HÌNH MINH HOẠ CHO NGHỀ PHỤ =================
// Vẽ bằng canvas một lần rồi lưu thành ảnh, dùng trong bảng Nghề Phụ.
const NPI_C={};
function npI(kind,key,sz){const id=kind+':'+key;if(!NPI_C[id]){const cv=document.createElement('canvas');cv.width=cv.height=128;const c=cv.getContext('2d');c.scale(2,2);c.lineJoin='round';c.lineCap='round';
 try{(NPI_D[kind]||NPI_D.none)(c,key)}catch(e){}NPI_C[id]=cv.toDataURL()}return`<img class="npi${sz?' '+sz:''}" src="${NPI_C[id]}" alt="">`}
const nOL='#22161c';
function nS(c,f,w){c.fillStyle=f;c.fill();c.strokeStyle=nOL;c.lineWidth=w||2.2;c.stroke()}
function nGlow(c,x,y,r,col,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');c.save();c.globalAlpha=a||.5;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()}
function nShine(c,x,y,w,h){c.save();c.globalAlpha=.55;c.fillStyle='#fff';c.beginPath();c.ellipse(x,y,w,h,-.5,0,7);c.fill();c.restore()}
function nBottle(c,liq,glow){nGlow(c,32,38,28,glow||liq,.45);c.beginPath();c.moveTo(26,10);c.lineTo(38,10);c.lineTo(38,22);c.quadraticCurveTo(52,28,52,42);c.quadraticCurveTo(52,58,32,58);c.quadraticCurveTo(12,58,12,42);c.quadraticCurveTo(12,28,26,22);c.closePath();nS(c,'#cfe8f088');
 c.save();c.clip();c.fillStyle=liq;c.fillRect(0,34,64,30);c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(32,35,20,3,0,0,7);c.fill();c.restore();
 c.beginPath();c.moveTo(26,10);c.lineTo(38,10);c.lineTo(38,22);c.quadraticCurveTo(52,28,52,42);c.quadraticCurveTo(52,58,32,58);c.quadraticCurveTo(12,58,12,42);c.quadraticCurveTo(12,28,26,22);c.closePath();c.strokeStyle=nOL;c.lineWidth=2.2;c.stroke();
 c.beginPath();c.roundRect(24,5,16,7,2);nS(c,'#a8743a');nShine(c,21,38,3,7)}
const NPI_D={
 none(c){c.beginPath();c.arc(32,32,20,0,7);nS(c,'#888')},
 herb(c,i){const col=HERB_C[i]||'#9fe8b0';nGlow(c,32,30,30,col,.5);
  c.beginPath();c.ellipse(32,56,18,5,0,0,7);nS(c,'#6a4a2e');
  const lv=[[-.55,'#4a9a4a'],[-.2,'#5fb85a'],[.2,'#4a9a4a'],[.55,'#5fb85a']];for(const [a,f] of lv){c.save();c.translate(32,55);c.rotate(a);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(11,-16,0,-34);c.quadraticCurveTo(-11,-16,0,0);nS(c,f,1.8);c.beginPath();c.moveTo(0,-2);c.lineTo(0,-30);c.strokeStyle='#2e6a2e';c.lineWidth=1;c.stroke();c.restore()}
  const shapes=[()=>{for(let k=0;k<3;k++){c.beginPath();c.arc(22+k*10,16+(k%2)*6,5,0,7);nS(c,col)}},
   ()=>{for(const [x,y,r] of [[24,22,9],[40,18,7]]){c.beginPath();c.arc(x,y,r,Math.PI,0);c.lineTo(x+r,y);nS(c,col);c.beginPath();c.rect(x-2,y,4,10);nS(c,'#e8e0c8',1.4);for(let k=-1;k<=1;k++){c.fillStyle='#fff';c.beginPath();c.arc(x+k*r*.5,y-r*.45,1.4,0,7);c.fill()}}},
   ()=>{for(let k=0;k<6;k++){const a=k/6*7;c.beginPath();c.ellipse(32+Math.cos(a)*7,16+Math.sin(a)*7,6,3.5,a,0,7);nS(c,col,1.6)}c.beginPath();c.arc(32,16,4,0,7);nS(c,'#ffe14a',1.4)},
   ()=>{c.beginPath();c.moveTo(32,6);c.bezierCurveTo(46,12,40,30,32,34);c.bezierCurveTo(24,30,18,12,32,6);nS(c,col);for(let k=0;k<3;k++){c.beginPath();c.moveTo(32,20+k*5);c.lineTo(22-k*3,26+k*6);c.strokeStyle=nOL;c.lineWidth=1.6;c.stroke()}},
   ()=>{for(const s of [-1,1]){c.beginPath();c.ellipse(32+s*8,16,9,5,s*.6,0,7);nS(c,col)}c.beginPath();c.ellipse(32,22,5,8,0,0,7);nS(c,'#fff6ff')},
   ()=>{c.beginPath();c.arc(32,16,11,0,7);nS(c,col);c.beginPath();c.moveTo(32,16);c.lineTo(32,8);c.moveTo(32,16);c.lineTo(38,19);c.strokeStyle=nOL;c.lineWidth=2;c.stroke()},
   ()=>{for(let k=0;k<5;k++){const a=k/5*7-1.57;c.beginPath();c.moveTo(32,17);c.lineTo(32+Math.cos(a)*14,17+Math.sin(a)*14);c.lineTo(32+Math.cos(a+.6)*6,17+Math.sin(a+.6)*6);c.closePath();nS(c,col,1.6)}c.beginPath();c.arc(32,17,4,0,7);nS(c,'#1a1030',1.4)},
   ()=>{for(let k=0;k<8;k++){const a=k/8*7;c.beginPath();c.ellipse(32+Math.cos(a)*8,18+Math.sin(a)*5,8,4,a,0,7);nS(c,k%2?col:'#ffd0ee',1.4)}c.beginPath();c.arc(32,18,4,0,7);nS(c,'#ffe14a',1.4)}];
  (shapes[i]||shapes[0])();for(let k=0;k<3;k++){c.fillStyle='#fff';c.globalAlpha=.8;c.beginPath();c.arc(14+k*18,10+(k%2)*30,1.5,0,7);c.fill()}c.globalAlpha=1},
 elix(c,k){const M={cl:['#ff4a3a','#ff8a5a'],kc:['#e8b83a','#ffe07a'],tt:['#4aa8ff','#9fdcff'],bm:['#e83a5a','#ff7a9a']}[k]||['#aaa','#ddd'];nBottle(c,M[0],M[1]);
  c.save();c.translate(32,46);c.fillStyle='#fff';c.strokeStyle=nOL;c.lineWidth=1.4;
  if(k==='cl'){c.beginPath();c.moveTo(-6,4);c.lineTo(5,-7);c.lineTo(7,-5);c.lineTo(-4,6);c.closePath();c.fill();c.stroke()}
  else if(k==='kc'){c.beginPath();c.moveTo(0,-7);c.lineTo(7,-4);c.lineTo(6,3);c.lineTo(0,7);c.lineTo(-6,3);c.lineTo(-7,-4);c.closePath();c.fill();c.stroke()}
  else if(k==='tt'){c.beginPath();c.arc(0,0,6,0,7);c.stroke();c.beginPath();c.moveTo(0,0);c.lineTo(0,-4);c.moveTo(0,0);c.lineTo(3,2);c.stroke()}
  else{c.fillRect(-2,-6,4,12);c.fillRect(-6,-2,12,4);c.strokeRect(-2,-6,4,12)}c.restore()},
 ing(c,k){if(k==='gao'){c.beginPath();c.moveTo(16,24);c.quadraticCurveTo(10,58,32,58);c.quadraticCurveTo(54,58,48,24);c.closePath();nS(c,'#d8b87a');c.beginPath();c.moveTo(16,24);c.quadraticCurveTo(32,14,48,24);c.lineTo(44,18);c.quadraticCurveTo(32,10,20,18);c.closePath();nS(c,'#c8a868');
   for(let i=0;i<9;i++){c.beginPath();c.ellipse(22+(i%3)*10,16-Math.floor(i/3)*4+4,3,1.8,.4,0,7);nS(c,'#fffbf0',1)}c.beginPath();c.moveTo(18,30);c.lineTo(46,30);c.strokeStyle='#8a6a3a';c.lineWidth=2;c.stroke();c.fillStyle='#8a4a2a';c.font='bold 14px serif';c.textAlign='center';c.fillText('米',32,48)}
  else if(k==='thit'){c.save();c.translate(32,32);c.rotate(-.6);c.beginPath();c.ellipse(-4,0,17,13,0,0,7);nS(c,'#c8503a');c.beginPath();c.ellipse(-6,-2,10,7,0,0,7);c.fillStyle='#e8806a';c.fill();c.beginPath();c.rect(12,-3,14,6);nS(c,'#f4ead8');c.beginPath();c.arc(27,-4,4,0,7);c.arc(27,4,4,0,7);nS(c,'#f4ead8');c.restore()}
  else if(k==='rau'){for(const [x,r,f] of [[22,-.4,'#4aa84a'],[42,.4,'#4aa84a'],[32,0,'#6ac85a']]){c.save();c.translate(x,58);c.rotate(r);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(16,-14,12,-40,0,-48);c.bezierCurveTo(-12,-40,-16,-14,0,0);nS(c,f);c.beginPath();c.moveTo(0,-2);c.lineTo(0,-44);c.strokeStyle='#e8f8d8';c.lineWidth=2;c.stroke();c.restore()}}
  else if(k==='gv'){c.beginPath();c.roundRect(18,20,28,36,6);nS(c,'#c8e0e8aa');c.save();c.beginPath();c.roundRect(18,30,28,26,6);c.clip();c.fillStyle='#d8582a';c.fillRect(18,30,28,26);c.restore();c.beginPath();c.roundRect(18,20,28,36,6);c.strokeStyle=nOL;c.lineWidth=2.2;c.stroke();c.beginPath();c.roundRect(16,12,32,10,3);nS(c,'#8a5a3a');
   c.save();c.translate(46,22);c.rotate(.5);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(10,8,4,24);c.quadraticCurveTo(-4,10,0,0);nS(c,'#e8302a',1.8);c.beginPath();c.moveTo(0,0);c.lineTo(-2,-5);c.strokeStyle='#3a8a3a';c.lineWidth=2.4;c.stroke();c.restore();nShine(c,23,38,2,6)}
  else NPI_D.fish(c,'#6ab8e8')},
 fish(c,col){col=typeof col==='string'&&col[0]==='#'?col:'#ffb84a';c.beginPath();c.ellipse(28,34,18,11,0,0,7);nS(c,col);c.beginPath();c.moveTo(44,34);c.lineTo(58,24);c.lineTo(56,34);c.lineTo(58,44);c.closePath();nS(c,col);
  c.beginPath();c.moveTo(24,24);c.quadraticCurveTo(30,14,38,24);nS(c,col,1.8);c.fillStyle='#fff';c.beginPath();c.arc(18,31,4,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.arc(17,31,2,0,7);c.fill();
  c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=1.4;for(let i=0;i<3;i++){c.beginPath();c.arc(30+i*5,34,6,-.9,.9);c.stroke()}nShine(c,26,28,5,2)},
 food(c,k){if(k==='com'){c.beginPath();c.ellipse(32,50,26,8,0,0,7);nS(c,'#4a9a4a');c.beginPath();c.moveTo(32,14);c.quadraticCurveTo(52,40,46,48);c.lineTo(18,48);c.quadraticCurveTo(12,40,32,14);nS(c,'#fffaf0');c.beginPath();c.rect(20,36,24,12);nS(c,'#1e3a2a');for(let i=0;i<6;i++){c.fillStyle='#e8e0d0';c.beginPath();c.arc(24+i*3,28-(i%2)*4,1.2,0,7);c.fill()}}
  else if(k==='nuong'){c.beginPath();c.moveTo(8,56);c.lineTo(58,8);c.strokeStyle='#8a5a2a';c.lineWidth=3;c.stroke();for(let i=0;i<3;i++){const x=20+i*12,y=44-i*12;c.beginPath();c.ellipse(x,y,9,7,-.8,0,7);nS(c,i===1?'#5aa84a':'#b8582a');c.fillStyle='rgba(60,20,10,.5)';c.fillRect(x-5,y-1,10,2)}
   for(let i=0;i<3;i++){c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2;c.beginPath();c.moveTo(42+i*6,30);c.quadraticCurveTo(38+i*6,22,44+i*6,14);c.stroke()}}
  else{const lau=k==='lau';if(lau){nGlow(c,32,58,22,'#ff8a2a',.6);c.beginPath();c.ellipse(32,40,26,14,0,0,7);nS(c,'#5a5a62')}c.beginPath();c.moveTo(8,30);c.quadraticCurveTo(8,58,32,58);c.quadraticCurveTo(56,58,56,30);c.closePath();nS(c,lau?'#6a6a72':'#e8e0d0');
   c.beginPath();c.ellipse(32,30,24,7,0,0,7);nS(c,lau?'#d8482a':'#e8a83a');if(!lau){c.beginPath();c.ellipse(26,29,8,3.5,0,0,7);nS(c,'#ffb84a',1.2);c.beginPath();c.arc(40,30,3,0,7);nS(c,'#ff5a3a',1.2)}else{for(const [x,f] of [[22,'#f4ead8'],[32,'#5aa84a'],[42,'#ffb84a']]){c.beginPath();c.arc(x,29,4,0,7);nS(c,f,1.2)}}
   for(let i=0;i<3;i++){c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=2.4;c.beginPath();c.moveTo(22+i*10,20);c.quadraticCurveTo(18+i*10,12,24+i*10,4);c.stroke()}if(!lau){c.beginPath();c.moveTo(46,8);c.lineTo(36,34);c.moveTo(50,10);c.lineTo(40,34);c.strokeStyle='#a8743a';c.lineWidth=2.2;c.stroke()}}},
 good(c,k){if(k==='tra'){c.beginPath();c.roundRect(16,18,32,38,4);nS(c,'#3a7a4a');c.beginPath();c.roundRect(14,12,36,9,3);nS(c,'#c8a03a');c.beginPath();c.ellipse(32,36,9,12,.5,0,7);nS(c,'#8ad88a',1.6);c.beginPath();c.moveTo(26,44);c.lineTo(38,28);c.strokeStyle='#2e6a2e';c.lineWidth=1.4;c.stroke()}
  else if(k==='lua'){c.beginPath();c.ellipse(20,32,8,18,0,0,7);nS(c,'#8a6ad8');c.beginPath();c.rect(20,14,30,36);nS(c,'#a88aff');c.beginPath();c.ellipse(50,32,8,18,0,0,7);nS(c,'#c8b0ff');c.beginPath();c.ellipse(50,32,3,7,0,0,7);nS(c,'#6a4aa8',1.2);
   for(let i=0;i<3;i++){c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.6;c.beginPath();c.moveTo(22,20+i*10);c.quadraticCurveTo(34,16+i*10,46,20+i*10);c.stroke()}c.beginPath();c.moveTo(42,50);c.quadraticCurveTo(48,58,56,56);c.strokeStyle='#ffd24a';c.lineWidth=2.4;c.stroke()}
  else if(k==='muoi'){c.beginPath();c.ellipse(32,52,24,7,0,0,7);nS(c,'#8a6a4a');c.beginPath();c.moveTo(10,50);c.lineTo(32,18);c.lineTo(54,50);nS(c,'#f4f8ff');for(const [x,y] of [[24,40],[34,32],[40,44],[30,46]]){c.beginPath();c.rect(x-3,y-3,6,6);nS(c,'#ffffff',1.2)}nShine(c,28,30,2,5)}
  else if(k==='gvl'){for(let i=0;i<4;i++){c.save();c.translate(30,12);c.rotate(-.5+i*.32);c.beginPath();c.moveTo(0,4);c.quadraticCurveTo(10,24,2,46);c.quadraticCurveTo(-8,24,0,4);nS(c,i%2?'#e8302a':'#ff5a2a',1.8);c.restore()}c.beginPath();c.roundRect(22,6,18,9,3);nS(c,'#c8a03a');c.beginPath();c.moveTo(31,6);c.lineTo(31,0);c.strokeStyle='#8a5a2a';c.lineWidth=2;c.stroke()}
  else if(k==='da'){nGlow(c,32,34,28,'#5fe3ff',.6);c.beginPath();c.moveTo(32,6);c.lineTo(48,22);c.lineTo(42,56);c.lineTo(22,56);c.lineTo(16,22);c.closePath();nS(c,'#5fc8ff');c.beginPath();c.moveTo(16,22);c.lineTo(48,22);c.moveTo(32,6);c.lineTo(28,22);c.lineTo(32,56);c.lineTo(36,22);c.closePath();c.strokeStyle=nOL;c.lineWidth=1.4;c.stroke();nShine(c,24,30,2,8)}
  else{c.beginPath();c.moveTo(22,14);c.lineTo(42,14);c.lineTo(42,20);c.quadraticCurveTo(56,28,52,44);c.quadraticCurveTo(48,58,32,58);c.quadraticCurveTo(16,58,12,44);c.quadraticCurveTo(8,28,22,20);c.closePath();nS(c,'#5a3a8a');c.beginPath();c.roundRect(20,6,24,10,3);nS(c,'#c8a03a');
   c.beginPath();c.rect(16,32,32,14);nS(c,'#f4e8c8',1.6);c.fillStyle='#ffd24a';for(const [x,y] of [[26,39],[38,39],[32,36]]){c.beginPath();for(let i=0;i<5;i++){const a=i/5*Math.PI*2-1.57,b=a+.63;c.lineTo(x+Math.cos(a)*4,y+Math.sin(a)*4);c.lineTo(x+Math.cos(b)*1.6,y+Math.sin(b)*1.6)}c.closePath();c.fill()}}},
 tool(c,k){if(k==='gio'){c.beginPath();c.moveTo(12,28);c.lineTo(52,28);c.lineTo(46,58);c.lineTo(18,58);c.closePath();nS(c,'#c8904a');for(let i=0;i<4;i++){c.beginPath();c.moveTo(14+i,34+i*6);c.lineTo(50-i,34+i*6);c.strokeStyle='#8a5a2a';c.lineWidth=1.6;c.stroke()}
   c.beginPath();c.arc(32,28,18,Math.PI,0);c.strokeStyle=nOL;c.lineWidth=5;c.stroke();c.strokeStyle='#c8904a';c.lineWidth=2.6;c.stroke();for(const [x,f] of [[22,'#9fe8b0'],[32,'#ff7a4a'],[42,'#6fb6ff']]){c.beginPath();c.arc(x,25,5,0,7);nS(c,f,1.4)}}
  else if(k==='bep'){nGlow(c,32,40,26,'#ff8a2a',.7);c.beginPath();c.roundRect(10,36,44,22,4);nS(c,'#8a8a92');c.beginPath();c.rect(22,44,20,14);nS(c,'#2a1a14');for(let i=0;i<3;i++){c.beginPath();c.ellipse(26+i*6,52,3,6+i%2*2,0,0,7);c.fillStyle=i%2?'#ffd24a':'#ff6a2a';c.fill()}
   c.beginPath();c.ellipse(32,32,20,6,0,0,7);nS(c,'#3a3a42');c.beginPath();c.moveTo(14,30);c.quadraticCurveTo(14,16,32,16);c.quadraticCurveTo(50,16,50,30);nS(c,'#5a5a62');c.beginPath();c.arc(32,14,3,0,7);nS(c,'#c8a03a',1.4)}
  else if(k==='xe'){c.beginPath();c.rect(8,24,40,20);nS(c,'#a8743a');c.beginPath();c.moveTo(48,30);c.lineTo(60,26);c.strokeStyle=nOL;c.lineWidth=3;c.stroke();for(const [x,f] of [[12,'#3a7a4a'],[24,'#8a6ad8'],[36,'#d8582a']]){c.beginPath();c.roundRect(x,12,11,13,2);nS(c,f,1.6)}
   for(const x of [18,40]){c.beginPath();c.arc(x,48,9,0,7);nS(c,'#6a4a2e');c.beginPath();c.arc(x,48,2.5,0,7);nS(c,'#c8a03a',1);for(let i=0;i<4;i++){const a=i*.785;c.beginPath();c.moveTo(x+Math.cos(a)*8,48+Math.sin(a)*8);c.lineTo(x-Math.cos(a)*8,48-Math.sin(a)*8);c.strokeStyle=nOL;c.lineWidth=1.2;c.stroke()}}}
  else{c.beginPath();c.moveTo(10,58);c.quadraticCurveTo(30,20,54,6);c.strokeStyle=nOL;c.lineWidth=5;c.stroke();c.strokeStyle='#a8743a';c.lineWidth=3;c.stroke();c.beginPath();c.arc(20,44,5,0,7);nS(c,'#8a8a92',1.6);
   c.beginPath();c.moveTo(54,6);c.lineTo(54,42);c.strokeStyle='#e8f0ff';c.lineWidth=1.2;c.stroke();c.beginPath();c.arc(54,46,5,0,7);nS(c,'#ff4a3a',1.6);c.beginPath();c.arc(54,46,5,Math.PI,0);nS(c,'#fff',1.6)}},
 prof(c,k){const bg={hd:'#2e5a3a',na:'#5a3a2a',gt:'#5a4a2a',cc:'#1e4a6a',hc:'#5a2a5a'}[k]||'#333';c.beginPath();c.arc(32,32,29,0,7);nS(c,bg,2.6);c.save();c.beginPath();c.arc(32,32,27,0,7);c.clip();c.translate(32,32);c.scale(.78,.78);c.translate(-32,-32);
  if(k==='hd')NPI_D.herb(c,2);else if(k==='na')NPI_D.food(c,'lau');else if(k==='gt')NPI_D.tool(c,'xe');else if(k==='cc')NPI_D.tool(c,'can');else NPI_D.mg(c,'ban');c.restore();c.beginPath();c.arc(32,32,29,0,7);c.strokeStyle='#ffd24a';c.lineWidth=2;c.stroke()},
 mg(c,k){if(k==='ban'){for(let i=4;i>0;i--){c.beginPath();c.arc(32,32,i*7,0,7);nS(c,i%2?'#ff4a3a':'#fff',1.6)}c.beginPath();c.moveTo(56,8);c.lineTo(34,30);c.strokeStyle='#8a5a2a';c.lineWidth=3;c.stroke();c.beginPath();c.moveTo(56,8);c.lineTo(50,8);c.lineTo(56,14);c.closePath();nS(c,'#5fc8ff',1.4)}
  else{for(const [x,r,f,s] of [[24,-.25,'#5a4a9a',''],[40,.25,'#f4e8c8','★']]){c.save();c.translate(x,34);c.rotate(r);c.beginPath();c.roundRect(-12,-17,24,34,4);nS(c,f);c.strokeStyle='#ffd24a';c.lineWidth=1.4;c.strokeRect(-9,-14,18,28);if(s){c.fillStyle='#c8302a';c.font='bold 18px serif';c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,1)}else{c.fillStyle='#ffd24a';c.beginPath();c.arc(0,0,4,0,7);c.fill()}c.restore()}}},
 xu(c,k){if(k==='coin'||!k){nGlow(c,32,32,28,'#ffd24a',.5);c.beginPath();c.arc(32,32,20,0,7);nS(c,'#ffc83a');c.beginPath();c.arc(32,32,14,0,7);c.strokeStyle='#b8861a';c.lineWidth=2;c.stroke();c.fillStyle='#8a5a0a';c.font='bold 16px serif';c.textAlign='center';c.textBaseline='middle';c.fillText('會',32,33);nShine(c,24,24,3,6);return}
  if(k==='pot')NPI_D.elix(c,'bm');else if(k==='cry'){nGlow(c,32,32,28,'#9f7aff',.6);c.beginPath();c.moveTo(32,6);c.lineTo(46,30);c.lineTo(32,58);c.lineTo(18,30);c.closePath();nS(c,'#b89aff');c.beginPath();c.moveTo(18,30);c.lineTo(46,30);c.moveTo(32,6);c.lineTo(32,58);c.strokeStyle=nOL;c.lineWidth=1.2;c.stroke();nShine(c,26,24,2,6)}
  else if(k==='seal'){nGlow(c,32,32,28,'#ffb13d',.6);c.beginPath();c.moveTo(32,8);c.lineTo(52,22);c.lineTo(44,54);c.lineTo(20,54);c.lineTo(12,22);c.closePath();nS(c,'#ffb13d');c.beginPath();c.arc(32,34,9,0,7);nS(c,'#fff2c8',1.6);for(let i=0;i<8;i++){const a=i/8*7;c.beginPath();c.moveTo(32+Math.cos(a)*10,34+Math.sin(a)*10);c.lineTo(32+Math.cos(a)*14,34+Math.sin(a)*14);c.strokeStyle='#8a4a0a';c.lineWidth=1.6;c.stroke()}}
  else{c.beginPath();c.moveTo(22,6);c.lineTo(28,30);c.lineTo(36,30);c.lineTo(42,6);c.closePath();nS(c,'#c8302a');c.beginPath();c.arc(32,40,16,0,7);nS(c,'#ffc83a');c.fillStyle='#8a5a0a';c.beginPath();for(let i=0;i<5;i++){const a=i/5*Math.PI*2-1.57,b=a+.63;c.lineTo(32+Math.cos(a)*9,40+Math.sin(a)*9);c.lineTo(32+Math.cos(b)*3.6,40+Math.sin(b)*3.6)}c.closePath();c.fill()}}
};
// ----- tranh lớn cho đầu mỗi mục -----
const NPI_BN={};
function npBanner(k){if(NPI_BN[k])return`<img class="npbn" src="${NPI_BN[k]}" alt="">`;const cv=document.createElement('canvas');cv.width=1200;cv.height=200;const c=cv.getContext('2d');c.scale(2,2);c.lineJoin='round';c.lineCap='round';
 const sky={hd:['#bfe8c8','#5aa86a'],na:['#ffd8a8','#c8602a'],gt:['#ffe8b0','#c89a4a'],cc:['#f2a35e','#3a6a9a'],hc:['#ffb8d8','#7a3a8a']}[k];const g=c.createLinearGradient(0,0,0,100);g.addColorStop(0,sky[0]);g.addColorStop(1,sky[1]);c.fillStyle=g;c.fillRect(0,0,600,100);
 let sd=k.charCodeAt(0)*31+7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const put=(fn,x,y,s)=>{c.save();c.translate(x,y);c.scale(s,s);c.translate(-32,-32);fn();c.restore()};
 if(k==='hd'){c.fillStyle='#4a8a4a';c.beginPath();c.moveTo(0,70);for(let x=0;x<=600;x+=40)c.quadraticCurveTo(x+20,50+rn()*14,x+40,64+rn()*8);c.lineTo(600,100);c.lineTo(0,100);c.fill();c.fillStyle='#3a7a3a';c.fillRect(0,84,600,16);
  for(let i=0;i<16;i++)put(()=>NPI_D.herb(c,i%5),20+i*37+rn()*10,70+rn()*14,.5+rn()*.2);put(()=>NPI_D.tool(c,'gio'),540,58,.9)}
 else if(k==='na'){c.fillStyle='#6a3a24';c.fillRect(0,70,600,30);c.fillStyle='#8a5a3a';for(let i=0;i<12;i++)c.fillRect(i*50,70,48,4);put(()=>NPI_D.tool(c,'bep'),300,48,1.2);
  const L=[['food','com'],['food','nuong'],['ing','thit'],['ing','rau'],['food','canh'],['ing','gao'],['ing','gv'],['ing','ca']];L.forEach(([a,b],i)=>put(()=>NPI_D[a](c,b),i<4?40+i*55:400+(i-4)*55,70,.62))}
 else if(k==='gt'){c.fillStyle='#e8c88a';c.beginPath();c.moveTo(0,62);for(let x=0;x<=600;x+=60)c.quadraticCurveTo(x+30,48+rn()*12,x+60,62);c.lineTo(600,100);c.lineTo(0,100);c.fill();c.strokeStyle='#a8743a';c.setLineDash([8,6]);c.lineWidth=2;c.beginPath();c.moveTo(0,84);c.lineTo(600,80);c.stroke();c.setLineDash([]);
  put(()=>NPI_D.tool(c,'xe'),120,62,1);GOODS.forEach(([id],i)=>put(()=>NPI_D.good(c,id),260+i*56,68,.6));c.fillStyle='#fff8';c.beginPath();c.arc(560,24,12,0,7);c.fill()}
 else if(k==='cc'){c.fillStyle='#ffe0a0';c.beginPath();c.arc(470,40,18,0,7);c.fill();c.fillStyle='#2a5a7a';c.fillRect(0,56,600,44);for(let i=0;i<8;i++){c.strokeStyle='rgba(255,230,180,.35)';c.lineWidth=1.6;c.beginPath();c.ellipse(470,62+i*5,34-i*3,1.5,0,0,7);c.stroke()}
  c.fillStyle='#5a3a24';c.fillRect(40,52,150,8);for(let i=0;i<4;i++)c.fillRect(50+i*40,58,6,30);put(()=>NPI_D.tool(c,'can'),150,32,.9);for(let i=0;i<3;i++)put(()=>NPI_D.fish(c,['#ffb84a','#6ab8e8','#ff8ab8'][i]),260+i*60,78+(i%2)*6,.5);
  for(let i=0;i<14;i++){const x=i<7?8+i*5:560+i*3;c.strokeStyle='#1e3a24';c.lineWidth=3;c.beginPath();c.moveTo(x,100);c.quadraticCurveTo(x+4,70,x+(i%3)*3,44+(i*7)%16);c.stroke()}}
 else{c.fillStyle='#5a2a5a';c.fillRect(0,76,600,24);for(let i=0;i<10;i++){c.fillStyle=['#ff5a5a','#ffd24a','#5fc8ff','#8fe3a8'][i%4];c.beginPath();c.moveTo(i*60,6);c.lineTo(i*60+60,6);c.lineTo(i*60+30,22);c.closePath();c.fill()}c.strokeStyle='#fff8';c.lineWidth=1.4;c.beginPath();c.moveTo(0,6);c.lineTo(600,6);c.stroke();
  put(()=>NPI_D.mg(c,'ban'),150,54,1);put(()=>NPI_D.mg(c,'the'),300,54,1);put(()=>NPI_D.xu(c,'coin'),450,54,.9);for(let i=0;i<30;i++){c.fillStyle=['#fff','#ffd24a','#ff9ad8'][i%3];c.globalAlpha=.7;c.fillRect(rn()*600,24+rn()*50,3,3)}c.globalAlpha=1}
 c.fillStyle='rgba(0,0,0,.25)';c.fillRect(0,96,600,4);NPI_BN[k]=cv.toDataURL();return npBanner(k)}

// ----- gắn hình vào bảng Nghề Phụ -----
if(typeof npPanel==='function'){const _npP=npPanel;
 npPanel=function(){let h=_npP();const n=npS();const T={hd:'🌿 Hái Dược',na:'🍲 Nấu Ăn',gt:'🐪 Giao Thương',cc:'🎣 Câu Cá',hc:'🎪 Hội Chợ'};
  for(const k in T)h=h.replace(`data-npt="${k}">${T[k]}<`,`data-npt="${k}">${npI('prof',k,'sm')}${T[k].slice(T[k].indexOf(' ')+1)}<`);
  h=h.replace('<div class="npbar">',npBanner(npTab)+'<div class="npbar">');
  h=h.replace(/<div class="nplv"><b>/,`<div class="nplv">${npI('prof',npTab==='hc'?'hc':npTab,'big')}<b>`);
  h=h.replace(/🔧 <b>([^<]+)<\/b>/,(m,nm)=>{const k=Object.keys(NP_TOOL).find(q=>NP_TOOL[q][0]===nm);return(k?npI('tool',k):'')+'<b>'+nm+'</b>'});
  HERB.forEach((nm,i)=>{h=h.replace(new RegExp(`<i style="background:${HERB_C[i]}"></i><b>${nm}</b>`),npI('herb',i)+`<b>${nm}</b>`)});
  for(const k in ELIX)h=h.replace(`<div class="npc"><b>${ELIX[k].n}</b>`,`<div class="npc">${npI('elix',k)}<b>${ELIX[k].n}</b>`);
  for(const k in ING)h=h.replace(`<div class="npc"><b>${ING[k]}</b>`,`<div class="npc">${npI('ing',k)}<b>${ING[k]}</b>`);
  for(const k in FOOD)h=h.replace(`<div class="npc"><b>${FOOD[k].n}</b>`,`<div class="npc">${npI('food',k)}<b>${FOOD[k].n}</b>`);
  GOODS.forEach(([id,nm])=>{h=h.replace(`<tr><td><b>${nm}</b>`,`<tr><td>${npI('good',id,'sm')}<b>${nm}</b>`)});
  h=h.replace('<b>🎯 Bắn Bia</b>',npI('mg','ban')+'<b>Bắn Bia</b>').replace('<b>🃏 Lật Thẻ</b>',npI('mg','the')+'<b>Lật Thẻ</b>');
  for(const [k,,nm] of NP_XUS)h=h.replace(`<div class="npc"><b>${nm}</b>`,`<div class="npc">${npI('xu',k)}<b>${nm}</b>`);
  h=h.replace(/Bạn có <b>(\d+) Xu Hội<\/b>/,(m,x)=>`Bạn có ${npI('xu','coin','sm')}<b>${x} Xu Hội</b>`);
  h=h.replace('<span>Cá đang có:',npI('fish','#6ab8e8','sm')+'<span>Cá đang có:');
  return h};if(typeof EXTRA_P!=='undefined')EXTRA_P.np=npPanel}
{const st=document.createElement('style');st.textContent=`
.npi{width:46px;height:46px;image-rendering:auto;flex:none;filter:drop-shadow(0 2px 3px #0008)}.npi.sm{width:26px;height:26px;vertical-align:middle;margin-right:5px}.npi.big{width:56px;height:56px;grid-row:span 3}
.npc{align-items:flex-start}.npc .npi{align-self:center;margin-bottom:2px}.npc .sbtn{align-self:stretch}
.nplv{grid-template-columns:auto auto 1fr auto}.nplv .npp{grid-column:2/-1}
.npt .sbtn{display:inline-flex;align-items:center}.npt .npi.sm{width:24px;height:24px}
.nptool span{display:flex;align-items:center;gap:6px}.nptool .npi{width:34px;height:34px}
.npbn{width:100%;height:auto;aspect-ratio:6/1;border-radius:10px;border:1px solid #ffffff22;margin:0 0 6px;display:block}
.npt2 td:first-child{white-space:nowrap}`;document.head.appendChild(st)}
