'use strict';
// ================= GIAI ĐOẠN 6: HẢI THÀNH SAN HÔ & RẠN SAN HÔ PHÁT SÁNG =================

// ----- Quái mới -----
Object.assign(FOES,{
 crab:{n:'Cua Giáp Đá',hp:3200,dmg:100,spd:80,rng:70,cd:1.6,xp:300,gold:[26,38],r:26,lv:36},
 merman:{n:'Lính Ngư Nhân',hp:2800,dmg:104,spd:96,rng:76,cd:1.3,xp:310,gold:[26,38],r:16,lv:37},
 siren:{n:'Ca Nữ Biển',hp:2300,dmg:96,spd:74,rng:420,cd:2.4,xp:330,gold:[28,40],r:16,lv:38,ranged:1},
 jelly:{n:'Sứa Điện',hp:2500,dmg:118,spd:96,rng:100,cd:3,xp:350,gold:[30,42],r:22,lv:39},
 abyss:{n:'Thủy Quái Vạn Xúc',hp:120000,dmg:170,spd:96,rng:160,cd:1.2,xp:20000,gold:[3600,4800],r:84,lv:42,boss:1,stag:10000}
});
Object.assign(TITLES,{tidebreaker:{n:'Kẻ Rẽ Sóng',d:'+18% máu, +18% sát thương',b:{hpP:.18,dmgP:.18}}});

// ----- Nhiệm vụ giai đoạn 6 -----
MAINQ.push(
 {id:'pearl',reg:5,n:'Thành phố dưới đáy biển',o:'Gặp Công Chúa Ngọc Trai ở Hải Thành San Hô (E)',need:1,xp:6000,gold:1200},
 {id:'crab',reg:5,n:'Giáp đá dưới cát',o:'Hạ Cua Giáp Đá ở Rạn San Hô Phát Sáng',need:8,xp:7500,gold:1300},
 {id:'merman',reg:5,n:'Lính gác phản bội',o:'Hạ Lính Ngư Nhân',need:10,xp:8200,gold:1400,pot:3},
 {id:'siren',reg:5,n:'Bài ca đẩy lùi',o:'Hạ Ca Nữ Biển (bong bóng của chúng đẩy bạn văng ra)',need:8,xp:9000,gold:1500},
 {id:'jelly',reg:5,n:'Ánh điện trong nước',o:'Hạ Sứa Điện (tránh xa khi nó tích điện)',need:5,xp:9800,gold:1600},
 {id:'boss6',reg:5,n:'Kẻ ôm mảnh trời',o:'Hạ Thủy Quái Vạn Xúc ở Vực Xoáy',need:1,xp:20000,gold:5000},
 {id:'gate6',reg:5,n:'Cổng Ngọc Trai',o:'Bước tới Cổng Ngọc Trai đã mở',need:1,xp:0});
Object.assign(QX,{pearl:820,crab:2100,merman:3050,siren:3600,jelly:4600,boss6:6400,gate6:6790});

// ----- Diện mạo -----
Object.assign(LOOK,{
 merman:{skin:'#5ab8a8',fin:'#2a8a9a',pad:'#2a8a7a',body:'#2a6a7a',body2:'#164450',trim:'#ffd27a',leg:'#164450',boot:'#0e2a30',arm:'#5ab8a8',glove:'#3a9a8a'},
 siren:{skin:'#c8f0e8',hair:'#3ad0c0',hood:'#1a6a6a',body:'#2a9a9a',body2:'#166a6a',trim:'#ffb0c0',leg:'#166a6a',boot:'#0e4040',robe:1,eye:'#ff9aa8'},
 pearl:{skin:'#f8dcc8',hair:'#ffb8c8',body:'#f0f8ff',body2:'#b8e0f0',trim:'#3ad0c0',leg:'#b8e0f0',boot:'#6ab0c8',robe:1}
});
Object.assign(EYEC,{merman:'#ffd27a',siren:'#ff9aa8',pearl:'#2a8a9a'});
Object.assign(NPCV,{pearl:'merchant'});

// ----- Vùng 6 -----
const R5={id:5,vend:1600,arena:[5900,6620],gate:6790,bossX:6400,boss:'abyss',bk:'boss6',
 spawns:[{x:2100,t:['crab'],n:4,w:200},{x:2600,t:['crab','merman'],n:4,w:220},{x:3050,t:['merman'],n:5,w:220},{x:3600,t:['merman','siren'],n:4,w:240},
  {x:4100,t:['siren','crab'],n:5,w:240},{x:4600,t:['jelly','merman'],n:3,w:240},{x:5100,t:['jelly','siren','crab'],n:5,w:260},{x:5550,t:['merman','siren','jelly'],n:5,w:240}],
 npcs:[{id:'pearl',n:'Công Chúa Ngọc Trai',look:'pearl',x:820,y:350,face:1},
  {id:'merchant',n:'Bà Lam',look:'alch',x:1180,y:300,face:-1},
  {id:'smith',n:'Thợ rèn San Hô',look:'smith',x:430,y:320,face:1},
  {id:'porter',n:'Người Giữ Cổng',look:'porter',x:260,y:430,face:1}],
 chests:[{id:'m1',x:2250,y:320},{id:'m2',x:2950,y:720},{id:'m3',x:3850,y:290},{id:'m4',x:4700,y:690},{id:'m5',x:5400,y:340},{id:'q1',x:3350,y:760,per:100,seal:1},{id:'q2',x:5200,y:250,per:110,seal:1}],
 well:{x:-9e4,y:0},stone:{x:-9e4,y:0},
 bg:[['bg_coralcity',-196,.12],['bg_reef',-240,.1],['bg_abyss',-222,.08]],
 zones:{village:['Hải Thành San Hô','Thành phố trong bong bóng · Khu an toàn'],field:['Rạn San Hô Phát Sáng','Cấp gợi ý 36–41'],arena:['Vực Xoáy','Khu vực trùm · Cấp gợi ý 41+']},
 mini:['Hải Thành','Rạn San Hô','Vực'],band:['#e8d8b0','#2a9a9a','#1a5a7a','#0a1a3a'],gateN:'Cổng Ngọc Trai',
 gc:['#c8b890','#e8d8b0','#a8987a','#ffffff'],fl:['#ff9aa8','#3ad0c0','#ffd27a','#ffffff'],
 patch:['rgba(20,60,80,.2)','rgba(120,255,240,.10)'],dot:'#ff9aa8',tw:5,leaf:['#e0ffff','#c8ffff','#ffffff'],
 tcol:[['#a83a5a','#ff6a7a','#ffc0b8'],['#2a8a8a','#3ad0c0','#a8fff0']],bcol:'#2a9a8a',mkPat:mkPat6};
REGIONS.push(R5);

function mkPat6(){const pat=(w,h,fn)=>{const o=document.createElement('canvas');o.width=w;o.height=h;fn(o.getContext('2d'),w,h);return ctx.createPattern(o,'repeat')};
 return{grass:pat(256,256,(c,w,h)=>{c.fillStyle='#d8c8a0';c.fillRect(0,0,w,h);for(let i=0;i<40;i++){c.fillStyle=`rgba(${hash(i)>.5?'160,140,100':'255,250,230'},.3)`;c.beginPath();c.ellipse(hash(i+1)*w,hash(i+2)*h,8+hash(i+3)*26,3+hash(i+4)*6,0,0,7);c.fill()}
   c.strokeStyle='rgba(160,140,100,.35)';c.lineWidth=1.5;for(let i=0;i<10;i++){const y=hash(i+60)*h;c.beginPath();c.moveTo(0,y);for(let x=0;x<=w;x+=16)c.lineTo(x,y+Math.sin(x/20+i)*3);c.stroke()}
   for(let i=0;i<10;i++){c.fillStyle=hash(i+3)>.5?'#ff9aa8':'#fff6f0';c.beginPath();c.arc(hash(i+300)*w,hash(i+310)*h,2,0,7);c.fill()}}),
  dirt:pat(256,256,(c,w,h)=>{c.fillStyle='#8ab8b8';c.fillRect(0,0,w,h);for(let i=0;i<50;i++){c.fillStyle=`rgba(${hash(i)>.5?'40,90,100':'210,250,250'},.3)`;c.beginPath();c.ellipse(hash(i+1)*w,hash(i+2)*h,6+hash(i+3)*22,3+hash(i+4)*5,0,0,7);c.fill()}}),
  stone:PAT0?PAT0.stone:PAT.stone}}

// ----- Đạo cụ -----
function buildProps6(){const A=(t,x,y,o={})=>PROPS.push({t,x,y,...o});
 A('fountain',980,470,{mid:1});for(const x of [560,760,1200,1420])A('lantern',x,200);A('board',640,200);A('stall',1180,196);
 A('shellhouse',330,196,{s:1});A('shellhouse',1480,192,{s:.8});A('clam',1060,520,{mid:1,s:1});
 A('banner',150,198,{col:'#2a9a9a'});A('banner',1560,198,{col:'#2a9a9a'});
 A('portal',190,500,{mid:0});A('arch',1600,198,{label:'Rạn San Hô Phát Sáng'});
 for(let i=0;i<40;i++){const x=1750+i*112+hash(i+5)*70;if(x>ARENA[0]-80)continue;A(hash(i+3)>.4?'kelp':'coral',x,162+hash(i+1)*18,{v:i,s:.8+hash(i+2)*.5})}
 for(let i=0;i<30;i++){const x=1750+hash(i+300)*(ARENA[0]-1850);const y=TOP+50+hash(i+310)*(BOT-TOP-60);if(y>pathTop(x)-30&&y<pathBot(x)+40)continue;A('btree',x,y,{mid:1,sea:1,s:.85+hash(i+320)*.4,v:i,hp:3,max:3,shake:0,fell:0,fallT:0,dir:1,regrow:0})}
 for(let i=0;i<18;i++)A('rock',1750+hash(i+80)*4300,TOP+30+hash(i+90)*(BOT-TOP-40),{s:.5+hash(i)*.4,mid:1,col:'#5a7a80'});
 for(let i=0;i<24;i++)A('coral',1750+hash(i+180)*4600,TOP+40+hash(i+190)*(BOT-TOP-60),{s:.5+hash(i+200)*.5,mid:1,v:i+50});
 A('wreck',3200,200,{s:1});
 A('sign',ARENA[0]-140,198,{txt:'Dòng xoáy nguy hiểm!'});
 for(let i=0;i<6;i++)A('skyshard',ARENA[0]+20+i*140,194,{s:.8+hash(i)*.5,v:i});
 A('gate6',GATE_X,200);
 for(let x=-40;x<WORLD+400;x+=95+hash(x)*90)A('fbush',x,BOT+120+hash(x+2)*10,{s:.8+hash(x+3)*.6,front:1});
 PROPS.sort((a,b)=>a.y-b.y)}
function drawProp6(c,p,t,night){switch(p.t){
 case 'shellhouse':drawShellHouse(c,p.x,p.y,p.s,t);return 1;
 case 'clam':drawClam(c,p.x,p.y,p.s,t);return 1;
 case 'kelp':drawKelp(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'coral':drawCoral(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'wreck':drawWreck(c,p.x,p.y,p.s);return 1;
 case 'skyshard':drawSkyShard(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'gate6':drawPearlGate(c,p.x,p.y,t,!!S.boss6);return 1}return drawProp7(c,p,t,night)}
function drawShellHouse(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;c.lineJoin='round';
 const g=c.createLinearGradient(0,-170,0,0);g.addColorStop(0,'#fff0e8');g.addColorStop(1,'#f0b8a8');c.fillStyle=g;
 c.beginPath();c.moveTo(-90,0);c.quadraticCurveTo(-100,-120,0,-170);c.quadraticCurveTo(100,-120,90,0);c.closePath();c.fill();c.stroke();
 c.strokeStyle='rgba(160,80,70,.45)';c.lineWidth=2;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i*24,0);c.quadraticCurveTo(i*16,-100,0,-166);c.stroke()}c.strokeStyle=OL;c.lineWidth=2.5;
 c.fillStyle='#2a5a6a';c.beginPath();c.moveTo(-18,0);c.lineTo(-18,-40);c.quadraticCurveTo(0,-62,18,-40);c.lineTo(18,0);c.closePath();c.fill();c.stroke();
 for(const wx of [-52,40]){c.fillStyle='#9bf0f0';c.beginPath();c.arc(wx+6,-70,10,0,7);c.fill();c.stroke()}c.restore()}
function drawClam(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;const o=.35+Math.sin(t*1.2)*.12;
 c.fillStyle='#e8b8c8';c.beginPath();c.moveTo(-40,0);c.quadraticCurveTo(0,26,40,0);c.quadraticCurveTo(0,-8,-40,0);c.closePath();c.fill();c.stroke();
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-10,40,'rgba(220,255,255,1)',.6);c.restore();c.fillStyle='#ffffff';c.beginPath();c.arc(0,-8,9,0,7);c.fill();c.stroke();
 c.save();c.rotate(-o);c.fillStyle='#f4c8d8';c.beginPath();c.moveTo(-40,0);c.quadraticCurveTo(-36,-44,0,-46);c.quadraticCurveTo(36,-44,40,0);c.closePath();c.fill();c.stroke();c.restore();c.restore()}
function drawKelp(c,x,y,s,t,v){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#0a2a2a';c.lineWidth=2;
 for(let k=0;k<3;k++){const ox=(k-1)*14,h=140+hash(v+k)*60;c.fillStyle=k%2?'#2a8a5a':'#3aa06a';c.beginPath();c.moveTo(ox-5,0);for(let i=0;i<=10;i++){const yy=-h*i/10;c.lineTo(ox-5+Math.sin(t*1.5+i*.6+v+k)*8*i/10,yy)}for(let i=10;i>=0;i--){const yy=-h*i/10;c.lineTo(ox+5+Math.sin(t*1.5+i*.6+v+k)*8*i/10,yy)}c.closePath();c.fill();c.stroke()}
 c.restore()}
function drawCoral(c,x,y,s,t,v){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#3a0a1a';c.lineWidth=2.2;c.lineCap='round';c.lineJoin='round';
 const col=['#ff6a8a','#ff9a5a','#c86aff','#3ad0c0'][v%4];c.save();c.globalCompositeOperation='lighter';glow(c,0,-30,46,'rgba(255,150,200,1)',.18+Math.sin(t*2+v)*.08);c.restore();
 const br=(x0,y0,a,l,d)=>{const x1=x0+Math.cos(a)*l,y1=y0+Math.sin(a)*l;c.strokeStyle='#3a0a1a';c.lineWidth=d*2+3;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.strokeStyle=col;c.lineWidth=d*2;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();if(d>2){br(x1,y1,a-.45,l*.7,d-1.4);br(x1,y1,a+.45,l*.7,d-1.4)}};
 br(0,0,-Math.PI/2,30,5);c.restore()}
function drawWreck(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;c.rotate(-.12);
 c.fillStyle='#5a3a22';c.beginPath();c.moveTo(-160,-10);c.quadraticCurveTo(-140,30,0,30);c.lineTo(150,10);c.lineTo(170,-60);c.lineTo(-170,-60);c.closePath();c.fill();c.stroke();
 c.strokeStyle='rgba(20,10,0,.4)';for(let i=0;i<4;i++){c.beginPath();c.moveTo(-160,-50+i*18);c.lineTo(165,-50+i*18);c.stroke()}c.strokeStyle=OL;
 c.fillStyle='#4a2e1a';c.fillRect(-10,-210,14,150);c.strokeRect(-10,-210,14,150);c.fillStyle='rgba(230,220,200,.75)';c.beginPath();c.moveTo(4,-200);c.quadraticCurveTo(60,-170,50,-120);c.lineTo(4,-110);c.closePath();c.fill();c.stroke();
 c.fillStyle='#3aa06a';for(let i=0;i<5;i++){c.beginPath();c.ellipse(-120+i*60,-60,10,6,0,0,7);c.fill()}c.restore()}
function drawSkyShard(c,x,y,s,t,v){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#0a1a3a';c.lineWidth=2.5;c.rotate((hash(v)-.5)*.4);
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-90,60,'rgba(120,180,255,1)',.35+Math.sin(t*1.5+v)*.15);c.restore();
 const g=c.createLinearGradient(-30,-180,30,0);g.addColorStop(0,'#3a5ac8');g.addColorStop(1,'#0a1a4a');c.fillStyle=g;c.beginPath();c.moveTo(-30,0);c.lineTo(-24,-120);c.lineTo(6,-180);c.lineTo(28,-100);c.lineTo(22,0);c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff6c0';for(let i=0;i<7;i++){c.beginPath();c.arc(-16+hash(v*7+i)*36,-20-hash(v*3+i)*140,1.6+hash(i)*1.4,0,7);c.fill()}c.restore()}
function drawPearlGate(c,x,y,t,open){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=3;
 const st=X=>{const g=c.createLinearGradient(X,0,X+48,0);g.addColorStop(0,'#b8d8e8');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#88b0c8');c.fillStyle=g;c.fillRect(X,-260,48,260);c.strokeRect(X,-260,48,260)};
 st(-130);st(82);c.fillStyle='#f0f8ff';c.beginPath();c.moveTo(-142,-258);c.quadraticCurveTo(0,-330,142,-258);c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff';c.beginPath();c.arc(0,-292,16,0,7);c.fill();c.stroke();
 c.fillStyle=open?'#e0ffff':'#06142a';c.beginPath();c.moveTo(-82,0);c.lineTo(-82,-180);c.quadraticCurveTo(0,-250,82,-180);c.lineTo(82,0);c.closePath();c.fill();c.stroke();
 c.save();c.globalCompositeOperation='lighter';
 if(open){glow(c,0,-110,170,'rgba(150,240,255,1)',.7);c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<10;i++){const k=(t*.5+i/10)%1;c.beginPath();c.arc(-60+hash(i)*120,-k*220,3+hash(i+1)*4,0,7);c.fill()}}
 else{c.strokeStyle='rgba(60,200,220,.8)';c.lineWidth=3;for(let i=0;i<3;i++){c.beginPath();c.arc(0,-110,30+i*20,t*(1+i*.3),t*(1+i*.3)+4.4);c.stroke()}glow(c,0,-110,30,'rgba(60,200,220,1)',.5+Math.sin(t*3)*.2)}
 c.restore();c.restore()}

// ----- Vẽ quái mới -----
function drawCrab(c,f,t,flash){const F=v=>flash?'#fff':v;c.save();c.translate(f.x,f.y);c.scale(f.face,1);c.strokeStyle='#2a0a0a';c.lineWidth=2.5;c.lineJoin='round';
 const ph=(f.walk||0)*14,mv=f.mv;
 for(let i=0;i<3;i++)for(const s of [-1,1]){c.save();c.translate(s*(14+i*8),-16);c.rotate(s*(.9+i*.2)+(mv?Math.sin(ph+i*2)*.3:0));c.strokeStyle='#2a0a0a';c.lineWidth=7;c.beginPath();c.moveTo(0,0);c.lineTo(0,22);c.stroke();c.strokeStyle=F('#c84a3a');c.lineWidth=4;c.stroke();c.restore()}
 const g=c.createRadialGradient(-6,-34,4,0,-24,40);g.addColorStop(0,F('#ff8a6a'));g.addColorStop(1,F('#a83a2a'));c.fillStyle=g;c.beginPath();c.ellipse(0,-26,40,20,0,0,7);c.fill();c.stroke();
 c.fillStyle=F('#6a7a80');c.beginPath();c.moveTo(-30,-34);c.lineTo(-14,-48);c.lineTo(10,-50);c.lineTo(30,-36);c.lineTo(8,-38);c.closePath();c.fill();c.stroke();
 for(const s of [6,18]){c.strokeStyle='#2a0a0a';c.lineWidth=2;c.beginPath();c.moveTo(s,-40);c.lineTo(s+2,-54);c.stroke();c.fillStyle='#111';c.beginPath();c.arc(s+2,-56,4,0,7);c.fill();c.fillStyle='#fff';c.fillRect(s+1,-58,1.6,1.6)}
 const claw=(x,a,big)=>{c.save();c.translate(x,-30);c.rotate(a);c.fillStyle=F('#c84a3a');rr(c,-5,-4,26,10,4);c.fill();c.stroke();c.translate(24,0);const op=f.wind>0?.5:.15;c.fillStyle=F('#d85a4a');c.beginPath();c.moveTo(0,-2);c.quadraticCurveTo(big+4,-big-4,big+10,-4-op*10);c.lineTo(big-2,0);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(0,2);c.quadraticCurveTo(big+2,big,big+8,6+op*10);c.lineTo(big-2,2);c.closePath();c.fill();c.stroke();c.restore()};
 claw(30,f.wind>0?-.8:f.atkT>0?.2:-.2,14);claw(-22,-.5,8);
 c.restore()}
function drawJelly(c,f,t,flash){const F=v=>flash?'#fff':v;const bob=Math.sin(t*2.4+f.home)*8;c.save();c.translate(f.x,f.y);
 c.fillStyle='rgba(10,40,60,.25)';c.beginPath();c.ellipse(0,0,26,7,0,0,7);c.fill();
 c.translate(0,-70+bob);c.strokeStyle='#0a2a3a';c.lineWidth=2;const ch=f.wind>0;
 c.save();c.globalCompositeOperation='lighter';glow(c,0,0,ch?90:56,ch?'rgba(255,255,140,1)':'rgba(160,140,255,1)',ch?.7+Math.sin(t*40)*.25:.4);c.restore();
 c.strokeStyle=F(ch?'#fff8a0':'#b8a8ff');c.lineWidth=3;for(let i=0;i<5;i++){const x0=-16+i*8;c.beginPath();c.moveTo(x0,4);for(let k=1;k<=6;k++)c.lineTo(x0+Math.sin(t*4+i+k*.8)*5,4+k*9);c.stroke()}
 c.strokeStyle='#0a2a3a';c.lineWidth=2;const g=c.createRadialGradient(-6,-10,3,0,-4,30);g.addColorStop(0,F('#ffffff'));g.addColorStop(1,F('rgba(150,130,255,.85)'));c.fillStyle=g;
 c.beginPath();c.moveTo(-28,6);c.quadraticCurveTo(-30,-30,0,-30);c.quadraticCurveTo(30,-30,28,6);c.quadraticCurveTo(14,0,0,6);c.quadraticCurveTo(-14,0,-28,6);c.closePath();c.fill();c.stroke();
 c.fillStyle='#2a1a5a';c.beginPath();c.ellipse(-6,-10,3,4,0,0,7);c.ellipse(8,-10,3,4,0,0,7);c.fill();
 if(ch){c.strokeStyle='#fff8a0';c.lineWidth=2;for(let i=0;i<4;i++){const a=t*20+i*1.6;c.beginPath();c.moveTo(Math.cos(a)*30,Math.sin(a)*20-6);c.lineTo(Math.cos(a)*44+5,Math.sin(a)*30);c.lineTo(Math.cos(a)*56,Math.sin(a)*36-4);c.stroke()}}
 c.restore();if(ch){c.save();c.globalAlpha=.25+.15*Math.sin(t*20);c.strokeStyle='#fff8a0';c.lineWidth=3;c.setLineDash([10,8]);c.beginPath();c.ellipse(f.x,f.y,130,46,0,0,7);c.stroke();c.restore()}}
function drawAbyss(c,f,t,flash){const F=v=>flash?'#fff':v;c.save();c.translate(f.x,f.y);c.scale(f.face,1);c.strokeStyle='#04121a';c.lineWidth=2.8;c.lineJoin='round';c.lineCap='round';
 const rage=f.phase>=3,spray=f.breathT>0,raise=f.wind>0||f.atkT>0,mv=f.mv||f.mode==='charge';
 c.rotate(f.mode==='charge'&&!f.cwind?.1:0);
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-140,210,rage||f.enraged?'rgba(255,80,120,.6)':'rgba(60,200,220,.5)',.45+Math.sin(t*3)*.1);c.restore();
 // xúc tu
 const tent=(bx,by,a0,len,ph,col,lift)=>{const pts=[];let x=bx,y=by,a=a0;for(let i=0;i<=12;i++){pts.push([x,y,20*(1-i/13)+3]);a+=Math.sin(t*2.2+ph+i*.45)*.16+(lift||0)*.03;x+=Math.cos(a)*len/12;y+=Math.sin(a)*len/12*.7}
  c.fillStyle='#04121a';for(const [px,py,r] of pts){c.beginPath();c.arc(px,py,r+2.6,0,7);c.fill()}c.fillStyle=F(col);for(const [px,py,r] of pts){c.beginPath();c.arc(px,py,r,0,7);c.fill()}
  c.fillStyle=F('#ffd0d8');for(let i=2;i<12;i+=2){const [px,py,r]=pts[i];c.beginPath();c.arc(px,py+r*.45,r*.28,0,7);c.fill()}};
 for(let i=0;i<4;i++)tent(-60+i*30,-60,Math.PI*(.95-i*.12),150,i,'#6a2450',0);
 // đầu
 const g=c.createRadialGradient(-20,-200,20,0,-150,140);g.addColorStop(0,F('#c85a8a'));g.addColorStop(1,F('#5a1a4a'));c.fillStyle=g;
 c.beginPath();c.moveTo(-90,-60);c.quadraticCurveTo(-120,-250,0,-280);c.quadraticCurveTo(120,-250,90,-60);c.quadraticCurveTo(0,-30,-90,-60);c.closePath();c.fill();c.stroke();
 c.fillStyle=F('rgba(255,200,220,.25)');for(let i=0;i<9;i++){c.beginPath();c.arc(-60+hash(i)*120,-240+hash(i+3)*150,4+hash(i+5)*8,0,7);c.fill()}
 // mảnh trời trong đầu
 c.save();c.globalCompositeOperation='lighter';glow(c,-10,-200,40,'rgba(120,180,255,1)',.6+Math.sin(t*3)*.2);c.restore();c.fillStyle='#2a4ac8';c.beginPath();c.moveTo(-24,-200);c.lineTo(-10,-232);c.lineTo(8,-206);c.lineTo(-4,-184);c.closePath();c.fill();c.stroke();c.fillStyle='#fff6c0';c.fillRect(-12,-212,2,2);c.fillRect(-4,-200,2,2);
 // mắt
 for(const [ex,er] of [[30,22],[66,16]]){c.fillStyle='#fff6e0';c.beginPath();c.ellipse(ex,-118,er,er*.8,0,0,7);c.fill();c.stroke();c.fillStyle=rage?'#ff3a5a':'#ffd23a';c.beginPath();c.ellipse(ex+4,-118,er*.5,er*.6,0,0,7);c.fill();c.fillStyle='#000';c.fillRect(ex+2,-118-er*.45,4,er*.9)}
 c.strokeStyle='#04121a';c.lineWidth=4;c.beginPath();c.moveTo(10,-146);c.lineTo(52,-134);c.moveTo(54,-138);c.lineTo(84,-130);c.stroke();c.lineWidth=2.8;
 // miệng
 c.fillStyle='#1a0414';c.beginPath();c.ellipse(52,-78,spray?22:12,spray?14:5,0,0,7);c.fill();c.stroke();if(spray){c.save();c.globalCompositeOperation='lighter';glow(c,60,-78,40,'rgba(120,240,255,1)',.9);c.restore()}
 // xúc tu trước
 for(let i=0;i<4;i++)tent(-40+i*30,-56,i===3&&raise?-1.2:Math.PI*(.62-i*.14),170,i+5,'#9a3a6a',0);
 if(f.stagT>0){c.fillStyle='#ffe14d';for(let i=0;i<3;i++){const a=t*4+i*2.1;c.save();c.translate(Math.cos(a)*40,-300+Math.sin(a)*8);c.beginPath();for(let j=0;j<10;j++){const r=j%2?3:7;c.lineTo(Math.cos(j*.628)*r,Math.sin(j*.628)*r)}c.fill();c.restore()}}
 c.restore()}

// ----- Đòn đánh & hiệu ứng -----
function push(dx){if(!P||P.dead)return;P.x=clamp(P.x+dx,40,WORLD-40);P.atk=null;P.cast=null;for(let k=0;k<6;k++)part({x:P.x,y:P.y,z:-rand(10,60),vx:-dx*.8,vz:-rand(20,60),d:.4,s:rand(3,6),col:'#c8ffff',add:1})}
function foeStrike6(f,F){
 if(f.type==='siren'){const a=Math.atan2(P.y-f.y,P.x-f.x),v=300;G.proj.push({k:'bubble',x:f.x+f.face*22,y:f.y,z:-52,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:14,life:3,max:3,a:0,hostile:1,dmg:F.dmg*(f.elite?1.5:1),src:f,hits:new Set(),mul:0});sfx('cast');return 1}
 if(f.type==='jelly'){const x=f.x,y=f.y,dm=F.dmg*(f.elite?1.5:1);tele(x,y,130,.1,()=>{if(!f.dead&&Dd(P,{x,y})<134){hurtP(dm,f);root(.7,'Tê liệt!')}G.shake=Math.max(G.shake,6);ring(x,y,130,'#fff8a0');for(let k=0;k<14;k++)part({x,y,z:-50,vx:rand(-240,240),vz:-rand(40,180),d:.5,s:rand(2,5),col:Math.random()<.5?'#fff8a0':'#b8a8ff',add:1});sfx('boom')});return 1}
 if(f.type==='crab'){const x=f.x+f.face*60,y=f.y,dm=F.dmg*(f.elite?1.5:1);tele(x,y,80,.2,()=>{if(Dd(P,{x,y})<84){hurtP(dm,f);push(f.face*90)}ring(x,y,80,'#ff8a6a');dust(x,y);sfx('hit')});return 1}
 return 0}

// ----- Hội thoại Công Chúa Ngọc Trai -----
function pearlTalk(q){const L={
 pearl:['Người trên cạn ư? Ngươi đi qua được Cổng Mặt Trời... vậy ngươi chính là người Hừng Đông chọn.','Ta là Ngọc Trai, công chúa của Hải Thành. Ngày bầu trời vỡ, một nửa của nó rơi xuống biển chúng ta.','Thủy Quái Vạn Xúc đã ôm lấy mảnh trời ấy dưới Vực Xoáy. Sức mạnh của nó khiến cả rạn san hô hóa điên.','Hãy bắt đầu với lũ Cua Giáp Đá. Kìm của chúng kẹp rất đau và hất người văng xa.'],
 crab:['Cua Giáp Đá kẹp xong sẽ hất ngươi ra. Đứng sau lưng nó mà đánh.'],
 merman:['Lính Ngư Nhân từng là cận vệ của cha ta. Mảnh trời đã khiến họ quên mất mình là ai.'],
 siren:['Bong bóng của Ca Nữ Biển không đau lắm, nhưng sẽ đẩy ngươi văng ra. Cẩn thận kẻo bị đẩy vào giữa bầy quái.'],
 jelly:['Sứa Điện sáng rực trước khi phóng điện. Trúng điện sẽ bị tê liệt một lúc.'],
 boss6:['Thủy Quái Vạn Xúc ở Vực Xoáy. Vòi nước của nó đẩy ngươi văng ra, xúc tu thì trồi lên từ dưới đất.','Hãy mang mảnh trời trở lại. Biển của ta sẽ yên bình trở lại.'],
 gate6:['Cổng Ngọc Trai đã mở. Cảm ơn ngươi, người trên cạn.']}[q]||['Biển hôm nay lặng hơn rồi.'];
 return{lines:L,end:()=>{if(q==='pearl')questProg('pearl',1)}}}

// ----- Thay cây bằng cảnh đáy biển -----
// Vách rạn san hô phía sau (thay hàng cây)
function reefWall(c,w,h){const W3=[-w,0,w];
 const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(10,60,80,0)');g.addColorStop(1,'rgba(10,50,70,.5)');c.fillStyle=g;c.fillRect(0,0,w,h);
 // tia sáng xuyên nước
 c.save();c.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const x=hash(i+40)*w;const gg=c.createLinearGradient(0,0,0,h);gg.addColorStop(0,'rgba(160,255,255,.12)');gg.addColorStop(1,'rgba(160,255,255,0)');c.fillStyle=gg;c.beginPath();c.moveTo(x,0);c.lineTo(x+40,0);c.lineTo(x+120,h);c.lineTo(x+50,h);c.closePath();c.fill()}c.restore();
 // khối đá ngầm xa
 const rock=(x,by,s,col,ol)=>{for(const ox of W3){const X=x+ox;if(X<-200||X>w+200)continue;c.fillStyle=col;c.strokeStyle=ol;c.lineWidth=3;c.beginPath();c.moveTo(X-90*s,by);c.quadraticCurveTo(X-100*s,by-70*s,X-50*s,by-110*s);c.quadraticCurveTo(X-10*s,by-150*s,X+30*s,by-120*s);c.quadraticCurveTo(X+95*s,by-90*s,X+90*s,by);c.closePath();c.fill();c.stroke();
  c.fillStyle='rgba(255,255,255,.06)';c.beginPath();c.ellipse(X-30*s,by-100*s,30*s,14*s,-.4,0,7);c.fill()}};
 for(let i=0;i<14;i++)rock(i*140+hash(i)*60,210,.8+hash(i+3)*.4,'#0e3a48','#06202a');
 c.fillStyle='rgba(20,60,80,.35)';c.fillRect(0,0,w,h);
 // rong biển cao lắc lư (tĩnh trên ảnh)
 const kelp=(x,by,hh,col)=>{for(const ox of W3){const X=x+ox;if(X<-60||X>w+60)continue;c.fillStyle=col;c.strokeStyle='#062026';c.lineWidth=2;c.beginPath();c.moveTo(X-5,by);for(let k=0;k<=10;k++)c.lineTo(X-5+Math.sin(k*.7+x)*8*k/10,by-hh*k/10);for(let k=10;k>=0;k--)c.lineTo(X+5+Math.sin(k*.7+x)*8*k/10,by-hh*k/10);c.closePath();c.fill();c.stroke();
  for(let k=2;k<10;k+=2){c.beginPath();c.ellipse(X+Math.sin(k*.7+x)*8*k/10+(k%4?9:-9),by-hh*k/10,8,3.5,k%4?.5:-.5,0,7);c.fill();c.stroke()}}};
 for(let i=0;i<36;i++)kelp(i*55+hash(i+9)*30,246,90+hash(i+11)*120,hash(i+2)>.5?'#2a8a5a':'#1f6e52');
 // cụm san hô phía trước
 const fan=(x,by,s,col)=>{for(const ox of W3){const X=x+ox;if(X<-80||X>w+80)continue;const br=(x0,y0,a,l,d)=>{const x1=x0+Math.cos(a)*l,y1=y0+Math.sin(a)*l;c.strokeStyle='#2a0a18';c.lineWidth=d*2+3;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.strokeStyle=col;c.lineWidth=d*2;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();if(d>1.6){br(x1,y1,a-.5,l*.72,d-1.2);br(x1,y1,a+.45,l*.72,d-1.2)}};c.lineCap='round';br(X,by,-Math.PI/2,26*s,4.6*s)}};
 const cols=['#ff6a8a','#ff9a5a','#c86aff','#3ad0c0','#ffd27a'];
 for(let i=0;i<22;i++)fan(i*88+hash(i+60)*40,252,.8+hash(i+61)*.5,cols[i%5]);
 // hải quỳ, vỏ sò dưới chân
 for(let x=0;x<w;x+=34){const r=10+hash(x)*9;c.fillStyle=hash(x+1)>.5?'#1a5a5a':'#2a7a6a';c.beginPath();c.arc(x,254,r,0,7);c.fill();
  if(hash(x+7)>.7){c.fillStyle='#ff9aa8';for(let k=0;k<6;k++){c.beginPath();c.ellipse(x+(k-2.5)*3,248-r*.5,1.6,6,(k-2.5)*.25,0,7);c.fill()}}}
 c.fillStyle='rgba(200,255,255,.5)';for(let i=0;i<70;i++){c.beginPath();c.arc(hash(i+5)*w,hash(i+9)*240,1.2+hash(i)*2.4,0,7);c.fill()}}

// Tháp san hô đánh vỡ được (thay cây gãy)
function drawCoralTower(c,p,t){const s=p.s,sh=p.shake>0?Math.sin(t*70)*p.shake*14:0;const col=['#ff6a8a','#ff9a5a','#c86aff','#3ad0c0'][p.v%4],dk=['#a83a5a','#b8603a','#7a3aa8','#1a8a80'][p.v%4];
 c.save();c.translate(p.x,p.y);c.lineCap='round';c.lineJoin='round';
 c.fillStyle='rgba(10,40,50,.28)';c.beginPath();c.ellipse(6*s,2,42*s,12*s,0,0,7);c.fill();
 // đế đá
 const base=()=>{c.fillStyle='#5a7a80';c.strokeStyle=OL;c.lineWidth=2.5;c.beginPath();c.moveTo(-30*s,2);c.quadraticCurveTo(-32*s,-16*s,-12*s,-20*s);c.quadraticCurveTo(10*s,-26*s,26*s,-14*s);c.quadraticCurveTo(34*s,-4*s,30*s,2);c.closePath();c.fill();c.stroke();
  c.fillStyle='rgba(255,255,255,.15)';c.beginPath();c.ellipse(-8*s,-16*s,10*s,4*s,-.2,0,7);c.fill()};
 const sway=Math.sin(t*1.3+p.x)*.04;
 const br=(x0,y0,a,l,d)=>{const x1=x0+Math.cos(a)*l,y1=y0+Math.sin(a)*l;c.strokeStyle=OL;c.lineWidth=d*2+4;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.strokeStyle=col;c.lineWidth=d*2;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();
  if(d>2.2){br(x1,y1,a-.48+sway,l*.74,d-1.3);br(x1,y1,a+.42+sway,l*.74,d-1.3)}else{c.fillStyle='#fff0f4';c.beginPath();c.arc(x1,y1,d*.9,0,7);c.fill()}};
 const tower=a=>{c.globalAlpha*=a;br(0,-16*s,-Math.PI/2,40*s,7*s);
  c.strokeStyle=dk;c.lineWidth=1.5;for(let i=0;i<5;i++){c.beginPath();c.arc(-3*s+(i%2)*6*s,-24*s-i*7*s,1.6*s,0,7);c.stroke()}};
 if(!p.fell){c.translate(sh,0);c.rotate(sh*.004);base();
  const behind=P&&!P.hidden&&P.y<p.y-4&&P.y>p.y-150*s&&Math.abs(P.x-p.x)<56*s;tower(behind?.45:1)}
 else{base();c.strokeStyle=OL;c.lineWidth=7*s*2+4;c.beginPath();c.moveTo(0,-16*s);c.lineTo(0,-26*s);c.stroke();c.strokeStyle=col;c.lineWidth=7*s*2;c.stroke();
  const k=Math.min(1,p.fallT/.8),fa=p.fallT<2?1:Math.max(0,1-(p.fallT-2));
  if(fa>0){c.globalAlpha*=fa;for(let i=0;i<6;i++){const a=hash(p.v*7+i)*6.28,d=k*(30+hash(i+p.v)*40)*s;c.save();c.translate(Math.cos(a)*d*p.dir,-20*s-Math.sin(a)*d*.3+k*k*14*s);c.rotate(a+k*2);c.strokeStyle=OL;c.lineWidth=9*s;c.beginPath();c.moveTo(-8*s,0);c.lineTo(8*s,0);c.stroke();c.strokeStyle=col;c.lineWidth=6*s;c.stroke();c.restore()}}}
 c.restore()}
