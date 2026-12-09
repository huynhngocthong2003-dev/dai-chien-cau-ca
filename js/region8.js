'use strict';
// ================= GIAI ĐOẠN 8: THÀNH MÂY THIÊN KHẢI & ĐẢO MÂY LƠ LỬNG =================

// ----- Quái mới -----
Object.assign(FOES,{
 cloudling:{n:'Mây Nghịch Ngợm',hp:4600,dmg:136,spd:96,rng:76,cd:1.9,xp:470,gold:[36,52],r:22,lv:49},
 harpy:{n:'Điểu Nhân Bão',hp:4400,dmg:142,spd:110,rng:300,cd:2.5,xp:490,gold:[38,54],r:20,lv:50},
 valkyr:{n:'Thiên Binh Rỗng',hp:5600,dmg:150,spd:94,rng:84,cd:1.3,xp:520,gold:[40,56],r:18,lv:51},
 storm:{n:'Tinh Linh Sấm',hp:4000,dmg:146,spd:84,rng:440,cd:2.6,xp:540,gold:[42,58],r:20,lv:52,ranged:1},
 seraph:{n:'Thiên Sứ Sa Ngã',hp:200000,dmg:230,spd:100,rng:170,cd:1.15,xp:36000,gold:[6000,8000],r:80,lv:56,boss:1,stag:14000}
});
Object.assign(TITLES,{dawnsworn:{n:'Hiệp Sĩ Hừng Đông',d:'+26% máu, +26% sát thương',b:{hpP:.26,dmgP:.26}}});

// ----- Nhiệm vụ giai đoạn 8 -----
MAINQ.push(
 {id:'dawn',reg:7,n:'Sự thật về Cổng',o:'Gặp Hừng Đông ở Thành Mây Thiên Khải (E)',need:1,xp:10000,gold:1800},
 {id:'cloudling',reg:7,n:'Mây biết cắn',o:'Hạ Mây Nghịch Ngợm ở Đảo Mây Lơ Lửng',need:8,xp:12000,gold:1900},
 {id:'harpy',reg:7,n:'Cánh trong cơn bão',o:'Hạ Điểu Nhân Bão (chúng bổ nhào từ xa)',need:10,xp:13000,gold:2000,pot:3},
 {id:'valkyr',reg:7,n:'Áo giáp không người',o:'Hạ Thiên Binh Rỗng',need:8,xp:14000,gold:2100},
 {id:'storm',reg:7,n:'Tiếng sấm trên đảo',o:'Hạ Tinh Linh Sấm (tia sét làm tê liệt)',need:5,xp:15000,gold:2200},
 {id:'boss8',reg:7,n:'Thiên sứ đánh vỡ bầu trời',o:'Hạ Thiên Sứ Sa Ngã ở Đỉnh Thiên Khung',need:1,xp:32000,gold:8000},
 {id:'gate8',reg:7,n:'Cổng Thiên Khung',o:'Bước tới Cổng Thiên Khung đã mở',need:1,xp:0});
Object.assign(QX,{dawn:820,cloudling:2100,harpy:3050,valkyr:3600,storm:4600,boss8:6400,gate8:6790});

// ----- Diện mạo -----
Object.assign(LOOK,{
 dawn:{skin:'#fbe8d8',hair:'#ffd27a',body:'#fff8ec',body2:'#f0d8a8',trim:'#ff9a5a',leg:'#f0d8a8',boot:'#c89a5a',robe:1},
 valkyr:{skin:'#c8d0e0',helm:'#e8eef6',pad:'#e8eef6',body:'#c8d4e4',body2:'#8a98b0',trim:'#ffd27a',leg:'#8a98b0',boot:'#5a6478',arm:'#c8d4e4',glove:'#8a98b0',cape:'#3a5aa8'}
});
Object.assign(EYEC,{dawn:'#ff9a5a',valkyr:'#ffe08a'});
Object.assign(NPCV,{dawn:'merchant'});

// ----- Vùng 8 -----
const R7={id:7,vend:1600,arena:[5900,6620],gate:6790,bossX:6400,boss:'seraph',bk:'boss8',
 spawns:[{x:2100,t:['cloudling'],n:4,w:200},{x:2600,t:['cloudling','harpy'],n:4,w:220},{x:3050,t:['harpy'],n:5,w:220},{x:3600,t:['harpy','valkyr'],n:4,w:240},
  {x:4100,t:['valkyr','cloudling'],n:5,w:240},{x:4600,t:['storm','valkyr'],n:3,w:240},{x:5100,t:['storm','harpy','cloudling'],n:5,w:260},{x:5550,t:['valkyr','storm','harpy'],n:5,w:240}],
 npcs:[{id:'dawn',n:'Hừng Đông',look:'dawn',x:820,y:350,face:1},
  {id:'merchant',n:'Bà Lam',look:'alch',x:1180,y:300,face:-1},
  {id:'smith',n:'Thợ rèn Mây',look:'smith',x:430,y:320,face:1},
  {id:'porter',n:'Người Giữ Cổng',look:'porter',x:260,y:430,face:1}],
 chests:[{id:'k1',x:2250,y:320},{id:'k2',x:2950,y:720},{id:'k3',x:3850,y:290},{id:'k4',x:4700,y:690},{id:'k5',x:5400,y:340},{id:'u1',x:3350,y:760,per:120,seal:1},{id:'u2',x:5200,y:250,per:130,seal:1}],
 well:{x:-9e4,y:0},stone:{x:-9e4,y:0},
 bg:[['bg_cloudcity',-196,.12],['bg_skyisles',-240,.1],['bg_skypeak',-222,.08]],
 zones:{village:['Thành Mây Thiên Khải','Nơi Cổng đầu tiên được dựng · Khu an toàn'],field:['Đảo Mây Lơ Lửng','Cấp gợi ý 49–54'],arena:['Đỉnh Thiên Khung','Khu vực trùm · Cấp gợi ý 54+']},
 mini:['Thành Mây','Đảo Mây','Đỉnh'],band:['#f4f8ff','#bfe0ff','#8ab0e0','#3a3a7a'],gateN:'Cổng Thiên Khung',
 gc:['#e8f0ff','#ffffff','#c8d8f0','#ffe08a'],fl:['#ffe08a','#ffffff','#bfe0ff','#ffb0c8'],
 patch:['rgba(150,180,230,.18)','rgba(255,240,200,.12)'],dot:'#ffe08a',tw:7,leaf:['#ffffff','#fff6c0','#e8f4ff'],
 tcol:[['#c8a040','#ffffff','#ffe08a'],['#c8a040','#e8f4ff','#bfe0ff']],bcol:'#e8f0ff',mkPat:mkPat8,front:drawCloudPuff};
REGIONS.push(R7);

function mkPat8(){const pat=(w,h,fn)=>{const o=document.createElement('canvas');o.width=w;o.height=h;fn(o.getContext('2d'),w,h);return ctx.createPattern(o,'repeat')};
 return{grass:pat(256,256,(c,w,h)=>{c.fillStyle='#dfe8f6';c.fillRect(0,0,w,h);for(let i=0;i<34;i++){c.fillStyle=`rgba(${hash(i)>.5?'170,190,225':'255,255,255'},.45)`;c.beginPath();c.ellipse(hash(i+1)*w,hash(i+2)*h,16+hash(i+3)*30,6+hash(i+4)*8,0,0,7);c.fill()}
   for(let i=0;i<12;i++){c.fillStyle=hash(i+3)>.5?'#ffe08a':'#ffffff';c.beginPath();c.arc(hash(i+300)*w,hash(i+310)*h,1.8,0,7);c.fill()}}),
  dirt:pat(256,256,(c,w,h)=>{c.fillStyle='#f0e6d0';c.fillRect(0,0,w,h);c.strokeStyle='rgba(180,150,90,.45)';c.lineWidth=2;for(let x=0;x<w;x+=64){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}for(let y=0;y<h;y+=64){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}
   for(let i=0;i<20;i++){c.strokeStyle='rgba(200,180,140,.35)';c.lineWidth=1;c.beginPath();const x=hash(i+5)*w,y=hash(i+6)*h;c.moveTo(x,y);c.lineTo(x+hash(i)*30,y+hash(i+1)*20);c.stroke()}
   c.fillStyle='rgba(255,220,120,.5)';for(let x=32;x<w;x+=64)for(let y=32;y<h;y+=64){c.beginPath();c.arc(x,y,2.4,0,7);c.fill()}}),
  stone:PAT0?PAT0.stone:PAT.stone}}

// ----- Đạo cụ -----
function buildProps8(){const A=(t,x,y,o={})=>PROPS.push({t,x,y,...o});
 A('fountain',980,470,{mid:1});for(const x of [560,760,1200,1420])A('lantern',x,200);A('board',640,200);A('stall',1180,196);
 A('skytower',330,196,{s:1});A('skytower',1480,192,{s:.8});A('dawnstatue',1060,530,{mid:1,s:1});
 A('banner',150,198,{col:'#ffd27a'});A('banner',1560,198,{col:'#ffd27a'});
 A('portal',190,500,{mid:0});A('arch',1600,198,{label:'Đảo Mây Lơ Lửng'});
 for(let i=0;i<40;i++){const x=1750+i*112+hash(i+5)*70;if(x>ARENA[0]-80)continue;A(hash(i+3)>.5?'skyruin':'cloudbank',x,162+hash(i+1)*18,{v:i,s:.8+hash(i+2)*.45})}
 for(let i=0;i<28;i++){const x=1750+hash(i+300)*(ARENA[0]-1850);const y=TOP+50+hash(i+310)*(BOT-TOP-60);if(y>pathTop(x)-30&&y<pathBot(x)+40)continue;A('btree',x,y,{mid:1,sky:1,s:.85+hash(i+320)*.4,v:i,hp:3,max:3,shake:0,fell:0,fallT:0,dir:1,regrow:0})}
 for(let i=0;i<20;i++)A('cloudbank',1750+hash(i+80)*4300,TOP+30+hash(i+90)*(BOT-TOP-40),{s:.4+hash(i)*.3,mid:1,v:i+30});
 A('skyruin',3200,200,{s:1.2,v:99});A('skyruin',4700,198,{s:1,v:98});
 A('sign',ARENA[0]-140,198,{txt:'Hào quang ở đây đã vỡ...'});
 for(let i=0;i<6;i++)A('halofrag',ARENA[0]+20+i*140,194,{s:.8+hash(i)*.5,v:i});
 A('gate8',GATE_X,200);
 for(let x=-40;x<WORLD+400;x+=95+hash(x)*90)A('fbush',x,BOT+120+hash(x+2)*10,{s:.8+hash(x+3)*.6,front:1});
 PROPS.sort((a,b)=>a.y-b.y)}
function drawProp8(c,p,t,night){switch(p.t){
 case 'skytower':drawSkyTower(c,p.x,p.y,p.s,t);return 1;
 case 'dawnstatue':drawDawnStatue(c,p.x,p.y,p.s,t);return 1;
 case 'skyruin':drawSkyRuin(c,p.x,p.y,p.s,p.v);return 1;
 case 'cloudbank':drawCloudBank(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'halofrag':drawHaloFrag(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'gate8':drawSkyGate(c,p.x,p.y,t,!!S.boss8);return 1}return drawProp9(c,p,t,night)}

function puff(c,x,y,r,col,ol){c.fillStyle=col;if(ol){c.strokeStyle=ol;c.lineWidth=2.5}c.beginPath();c.arc(x,y,r,0,7);c.fill();if(ol)c.stroke()}
function cloudShape(c,x,y,s,v,cols){const bl=[[-40,0,26],[-14,-14,32],[18,-10,30],[42,2,22],[0,6,28]];
 c.strokeStyle='#8aa0c8';c.lineWidth=3;for(const [bx,by,r] of bl){c.beginPath();c.arc(x+bx*s,y+by*s,r*s+1.5,0,7);c.stroke()}
 for(const [bx,by,r] of bl)puff(c,x+bx*s,y+by*s,r*s,cols[0]);
 for(const [bx,by,r] of bl)puff(c,x+bx*s-r*s*.2,y+by*s-r*s*.25,r*s*.62,cols[1])}
function drawCloudBank(c,x,y,s,t,v){c.save();c.translate(x+Math.sin(t*.5+v)*4,y);cloudShape(c,0,-24*s,s*(1+hash(v)*.3),v,['#e8f0fc','#ffffff']);c.restore()}
// tiền cảnh: mây trôi thay cho lá dương xỉ
function drawCloudPuff(c,x,y,s,v){c.save();c.translate(x+Math.sin(G.t*.4+v)*10,y);c.globalAlpha=.92;cloudShape(c,0,-10,s*1.3,v,['#c8d4ec','#e0e8f8']);c.restore()}
function drawSkyTower(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;c.lineJoin='round';
 const g=c.createLinearGradient(-60,0,60,0);g.addColorStop(0,'#d8e0f0');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#c0cce4');c.fillStyle=g;
 c.fillRect(-60,-200,120,200);c.strokeRect(-60,-200,120,200);
 c.fillStyle='#ffd27a';c.beginPath();c.moveTo(-70,-200);c.quadraticCurveTo(-70,-280,0,-300);c.quadraticCurveTo(70,-280,70,-200);c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff6c0';c.beginPath();c.moveTo(0,-300);c.lineTo(4,-330);c.lineTo(-4,-330);c.closePath();c.fill();c.stroke();
 c.fillStyle='#5a7ab8';for(const wx of [-30,30]){c.beginPath();c.moveTo(wx-10,-110);c.lineTo(wx-10,-140);c.arc(wx,-140,10,Math.PI,0);c.lineTo(wx+10,-110);c.closePath();c.fill();c.stroke()}
 c.fillStyle='#c8a040';c.beginPath();c.moveTo(-18,0);c.lineTo(-18,-44);c.arc(0,-44,18,Math.PI,0);c.lineTo(18,0);c.closePath();c.fill();c.stroke();
 cloudShape(c,0,4,1.1,1,['#e8f0fc','#ffffff']);c.restore()}
function drawDawnStatue(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-90,80,'rgba(255,220,140,1)',.35+Math.sin(t*2)*.1);c.restore();
 c.fillStyle='#d8dce8';rr(c,-30,-24,60,24,4);c.fill();c.stroke();
 c.fillStyle='#f4f4f8';c.beginPath();c.moveTo(-18,-24);c.quadraticCurveTo(-22,-80,-8,-110);c.lineTo(8,-110);c.quadraticCurveTo(22,-80,18,-24);c.closePath();c.fill();c.stroke();
 c.beginPath();c.arc(0,-122,14,0,7);c.fill();c.stroke();
 c.strokeStyle='#ffd27a';c.lineWidth=3;c.beginPath();c.ellipse(0,-140,16,5,0,0,7);c.stroke();c.strokeStyle=OL;c.lineWidth=2.5;
 for(const sd of [-1,1]){c.fillStyle='#ffffff';c.beginPath();c.moveTo(sd*8,-96);c.quadraticCurveTo(sd*50,-130,sd*56,-80);c.quadraticCurveTo(sd*40,-86,sd*12,-70);c.closePath();c.fill();c.stroke()}
 c.restore()}
function drawSkyRuin(c,x,y,s,v){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;
 const col=(X,h)=>{const g=c.createLinearGradient(X-14,0,X+14,0);g.addColorStop(0,'#c8d0e0');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#a8b4cc');c.fillStyle=g;c.fillRect(X-14,-h,28,h);c.strokeRect(X-14,-h,28,h);c.fillStyle='#e8ecf4';c.fillRect(X-18,-h-8,36,8);c.strokeRect(X-18,-h-8,36,8);
  c.strokeStyle='rgba(120,130,160,.4)';c.lineWidth=1.5;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(X+i*7,-h+4);c.lineTo(X+i*7,-4);c.stroke()}c.strokeStyle=OL;c.lineWidth=2.5};
 const h1=100+hash(v)*60,h2=60+hash(v+1)*70;col(-40,h1);col(40,h2);
 if(hash(v+2)>.4){c.fillStyle='#ffd27a';c.beginPath();c.moveTo(-58,-h1-8);c.quadraticCurveTo(0,-h1-60,40+18,-h2-8);c.lineTo(40+18,-h2-18);c.quadraticCurveTo(0,-h1-74,-58,-h1-20);c.closePath();c.fill();c.stroke()}
 cloudShape(c,0,4,.9,v,['#e8f0fc','#ffffff']);c.restore()}
function drawHaloFrag(c,x,y,s,t,v){c.save();c.translate(x,y-40*s+Math.sin(t*1.2+v)*8);c.scale(s,s);c.rotate(hash(v)*6);
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-40,50,'rgba(255,220,120,1)',.3+Math.sin(t*2+v)*.1);c.restore();
 c.strokeStyle=OL;c.lineWidth=16;c.beginPath();c.arc(0,-40,50,0,1.6+hash(v+3));c.stroke();c.strokeStyle='#ffd27a';c.lineWidth=11;c.stroke();c.strokeStyle='#fff6c0';c.lineWidth=3;c.stroke();c.restore()}
function drawSkyGate(c,x,y,t,open){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=3;
 c.save();c.translate(0,-140);c.strokeStyle=OL;c.lineWidth=30;c.beginPath();c.arc(0,0,120,0,7);c.stroke();c.strokeStyle='#ffd27a';c.lineWidth=24;c.stroke();c.strokeStyle='#fff6c0';c.lineWidth=5;c.beginPath();c.arc(0,0,124,0,7);c.stroke();
 for(let i=0;i<8;i++){const a=i*Math.PI/4+t*.2;c.fillStyle='#fff6c0';c.strokeStyle=OL;c.lineWidth=2;c.beginPath();c.arc(Math.cos(a)*120,Math.sin(a)*120,6,0,7);c.fill();c.stroke()}
 c.fillStyle=open?'#fff8e0':'#1a1a3a';c.beginPath();c.arc(0,0,106,0,7);c.fill();
 c.save();c.globalCompositeOperation='lighter';
 if(open){glow(c,0,0,170,'rgba(255,240,180,1)',.8);c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<12;i++){const a=t*.6+i*.52,r=(t*40+i*20)%100;c.beginPath();c.arc(Math.cos(a)*r,Math.sin(a)*r,2.5,0,7);c.fill()}}
 else{c.strokeStyle='rgba(180,160,255,.7)';c.lineWidth=3;for(let i=0;i<4;i++){c.beginPath();c.arc(0,0,24+i*20,t*(1+i*.2),t*(1+i*.2)+4);c.stroke()}glow(c,0,0,40,'rgba(180,160,255,1)',.5+Math.sin(t*3)*.2)}
 c.restore();c.restore();
 cloudShape(c,0,6,1.6,2,['#e8f0fc','#ffffff']);c.restore()}

// ----- Vách trời (thay hàng cây) -----
function cloudWall(c,w,h){const W3=[-w,0,w];
 const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(140,180,240,0)');g.addColorStop(1,'rgba(200,220,250,.6)');c.fillStyle=g;c.fillRect(0,0,w,h);
 // đảo nổi xa
 const isle=(x,y,s)=>{for(const ox of W3){const X=x+ox;if(X<-200||X>w+200)continue;c.fillStyle='#8a7a6a';c.strokeStyle='#4a4a6a';c.lineWidth=3;c.beginPath();c.moveTo(X-70*s,y);c.lineTo(X+70*s,y);c.lineTo(X+30*s,y+40*s);c.lineTo(X,y+70*s);c.lineTo(X-30*s,y+36*s);c.closePath();c.fill();c.stroke();
  c.fillStyle='#e8f0fc';c.beginPath();c.ellipse(X,y,74*s,14*s,0,0,7);c.fill();c.stroke();
  c.fillStyle='#ffffff';c.fillRect(X-30*s,y-50*s,14*s,50*s);c.strokeRect(X-30*s,y-50*s,14*s,50*s);c.fillRect(X+10*s,y-34*s,14*s,34*s);c.strokeRect(X+10*s,y-34*s,14*s,34*s);
  c.fillStyle='rgba(200,230,255,.6)';c.fillRect(X+40*s,y+2,6*s,90*s)}};
 for(let i=0;i<7;i++)isle(i*280+hash(i)*120,60+hash(i+3)*60,.6+hash(i+4)*.4);
 c.fillStyle='rgba(210,225,250,.35)';c.fillRect(0,0,w,h);
 // dải mây dày
 for(let i=0;i<26;i++){const x=i*76+hash(i+20)*40;for(const ox of W3){const X=x+ox;if(X<-100||X>w+100)continue;cloudShape(c,X,214+hash(i+21)*20,1+hash(i+22)*.5,i,['#e0e8f8','#ffffff'])}}
 for(let x=0;x<w;x+=30){const r=16+hash(x)*10;puff(c,x,256,r,hash(x+1)>.5?'#e8eef8':'#f4f8ff')}
 c.save();c.globalCompositeOperation='lighter';for(let i=0;i<40;i++){c.fillStyle='rgba(255,240,180,.7)';c.fillRect(hash(i+5)*w,hash(i+9)*200,2,2)}c.restore()}

// Cột pha lê trời đánh vỡ được (thay cây gãy)
function drawSkyPillar(c,p,t){const s=p.s,sh=p.shake>0?Math.sin(t*70)*p.shake*14:0;const tint=[['#bfe0ff','#ffffff'],['#ffe08a','#fff6c0'],['#ffc0d8','#fff0f6']][p.v%3];
 c.save();c.translate(p.x,p.y);c.strokeStyle=OL;c.lineWidth=2.5;c.lineJoin='round';
 c.fillStyle='rgba(80,100,150,.22)';c.beginPath();c.ellipse(6*s,2,40*s,11*s,0,0,7);c.fill();
 const base=()=>cloudShape(c,0,-6*s,.7*s,p.v,['#e8f0fc','#ffffff']);
 const crystal=a=>{c.globalAlpha*=a;const bob=Math.sin(t*1.5+p.v)*4*s;c.save();c.translate(0,bob);
  c.save();c.globalCompositeOperation='lighter';glow(c,0,-80*s,60*s,'rgba(255,240,200,1)',.3+Math.sin(t*2+p.v)*.1);c.restore();
  const g=c.createLinearGradient(-20*s,0,20*s,0);g.addColorStop(0,tint[0]);g.addColorStop(.5,tint[1]);g.addColorStop(1,tint[0]);c.fillStyle=g;
  c.beginPath();c.moveTo(-18*s,-24*s);c.lineTo(-22*s,-96*s);c.lineTo(0,-136*s);c.lineTo(22*s,-96*s);c.lineTo(18*s,-24*s);c.lineTo(0,-14*s);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=2;c.beginPath();c.moveTo(0,-130*s);c.lineTo(0,-20*s);c.moveTo(-14*s,-90*s);c.lineTo(-8*s,-40*s);c.stroke();c.strokeStyle=OL;c.lineWidth=2.5;
  for(const sd of [-1,1]){c.fillStyle=tint[1];c.beginPath();c.moveTo(sd*18*s,-50*s);c.lineTo(sd*34*s,-74*s);c.lineTo(sd*26*s,-44*s);c.closePath();c.fill();c.stroke()}c.restore()};
 if(!p.fell){c.translate(sh,0);c.rotate(sh*.004);base();const behind=P&&!P.hidden&&P.y<p.y-4&&P.y>p.y-150*s&&Math.abs(P.x-p.x)<56*s;crystal(behind?.45:1)}
 else{base();const k=Math.min(1,p.fallT/.8),fa=p.fallT<2?1:Math.max(0,1-(p.fallT-2));
  if(fa>0){c.globalAlpha*=fa;for(let i=0;i<7;i++){const a=hash(p.v*5+i)*6.28,d=k*(26+hash(i+p.v)*50)*s;c.save();c.translate(Math.cos(a)*d*p.dir,-40*s-Math.sin(a)*d*.4+k*k*20*s);c.rotate(a+k*3);c.fillStyle=tint[1];c.beginPath();c.moveTo(0,-9*s);c.lineTo(6*s,0);c.lineTo(0,9*s);c.lineTo(-6*s,0);c.closePath();c.fill();c.stroke();c.restore()}}}
 c.restore()}

// ----- Vẽ quái mới -----
function drawCloudling(c,f,t,flash){const F=v=>flash?'#fff':v;const bob=Math.sin(t*3+f.home)*4;c.save();c.translate(f.x,f.y);
 c.fillStyle='rgba(80,100,150,.25)';c.beginPath();c.ellipse(0,0,26,7,0,0,7);c.fill();c.translate(0,-30+bob);c.scale(f.face,1);
 const angry=f.wind>0;c.strokeStyle='#6a80b0';c.lineWidth=2.5;
 const bl=[[-18,0,16],[0,-10,20],[18,-2,16],[0,6,18]];for(const [bx,by,r] of bl){c.beginPath();c.arc(bx,by,r+1.5,0,7);c.stroke()}
 for(const [bx,by,r] of bl)puff(c,bx,by,r,F(angry?'#b8c4e0':'#f4f8ff'));for(const [bx,by,r] of bl)puff(c,bx-r*.2,by-r*.25,r*.6,F(angry?'#d0d8ee':'#ffffff'));
 c.fillStyle='#2a2a4a';c.beginPath();c.ellipse(4,-4,3,4,0,0,7);c.ellipse(14,-4,3,4,0,0,7);c.fill();
 c.strokeStyle='#2a2a4a';c.lineWidth=2;c.beginPath();if(angry){c.moveTo(0,-12);c.lineTo(7,-9);c.moveTo(18,-12);c.lineTo(11,-9)}c.moveTo(4,6);c.quadraticCurveTo(9,angry?2:10,14,6);c.stroke();
 if(angry){c.strokeStyle='#ffe08a';c.lineWidth=3;c.beginPath();c.moveTo(-6,20);c.lineTo(0,30);c.lineTo(-4,32);c.lineTo(2,44);c.stroke()}
 c.restore()}
function drawHarpy(c,f,t,flash){const F=v=>flash?'#fff':v;const dive=f.lunge>0;const bob=dive?0:Math.sin(t*4+f.home)*6;c.save();c.translate(f.x,f.y);
 c.fillStyle='rgba(80,100,150,.25)';c.beginPath();c.ellipse(0,0,22,6,0,0,7);c.fill();
 c.translate(0,(dive?-30:-70)+bob);c.scale(f.face,1);c.rotate(dive?.4:0);c.strokeStyle='#1a1a3a';c.lineWidth=2.4;c.lineJoin='round';const fl=Math.sin(t*(dive?4:12))*.5;
 for(const sd of [-1,1]){c.save();c.translate(-4,-6);c.rotate(sd>0?-.3-fl:.3+fl);c.fillStyle=F(sd>0?'#6a7ac8':'#4a5aa8');c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-20,-40,-48,-36);c.lineTo(-40,-28);c.lineTo(-46,-20);c.lineTo(-36,-14);c.lineTo(-40,-6);c.quadraticCurveTo(-18,0,0,4);c.closePath();c.fill();c.stroke();c.restore()}
 c.fillStyle=F('#8a9ad8');c.beginPath();c.ellipse(0,2,12,16,0,0,7);c.fill();c.stroke();
 c.fillStyle=F('#e8c8a8');c.beginPath();c.arc(6,-16,10,0,7);c.fill();c.stroke();
 c.fillStyle=F('#3a4a8a');c.beginPath();c.moveTo(-4,-22);c.quadraticCurveTo(-14,-30,-20,-18);c.quadraticCurveTo(-10,-20,-4,-12);c.closePath();c.fill();c.stroke();
 c.fillStyle='#ffe08a';c.beginPath();c.moveTo(16,-16);c.lineTo(22,-14);c.lineTo(16,-12);c.closePath();c.fill();c.stroke();
 c.fillStyle='#1a1a3a';c.beginPath();c.arc(10,-17,2,0,7);c.fill();
 c.strokeStyle='#c8a040';c.lineWidth=3;for(const sd of [-1,1]){c.beginPath();c.moveTo(sd*4,16);c.lineTo(sd*6,26);c.lineTo(sd*10,28);c.stroke()}
 c.restore()}
function drawStorm(c,f,t,flash){const F=v=>flash?'#fff':v;const bob=Math.sin(t*2.6+f.home)*7;c.save();c.translate(f.x,f.y);
 c.fillStyle='rgba(40,40,80,.28)';c.beginPath();c.ellipse(0,0,24,7,0,0,7);c.fill();c.translate(0,-80+bob);
 const ch=f.wind>0;c.save();c.globalCompositeOperation='lighter';glow(c,0,0,ch?80:50,'rgba(255,230,120,1)',ch?.7:.35);c.restore();
 c.strokeStyle='#2a2a4a';c.lineWidth=2.5;const bl=[[-16,4,16],[0,-6,20],[16,4,15],[0,10,16]];for(const [bx,by,r] of bl){c.beginPath();c.arc(bx,by,r+1.5,0,7);c.stroke()}
 for(const [bx,by,r] of bl)puff(c,bx,by,r,F('#5a6088'));for(const [bx,by,r] of bl)puff(c,bx-r*.2,by-r*.25,r*.55,F('#7a80a8'));
 c.fillStyle='#ffe08a';c.beginPath();c.ellipse(-6,0,3,4,0,0,7);c.ellipse(6,0,3,4,0,0,7);c.fill();
 c.strokeStyle='#fff6c0';c.lineWidth=2.5;for(let i=0;i<(ch?4:2);i++){const x0=-14+i*10+Math.sin(t*20+i)*3;c.beginPath();c.moveTo(x0,22);c.lineTo(x0+5,32);c.lineTo(x0-2,36);c.lineTo(x0+4,48);c.stroke()}
 c.restore()}
function drawSeraph(c,f,t,flash){const F=v=>flash?'#fff':v;const bob=Math.sin(t*1.6)*8;c.save();c.translate(f.x,f.y);
 c.fillStyle='rgba(40,40,80,.3)';c.beginPath();c.ellipse(0,0,90,22,0,0,7);c.fill();
 c.translate(0,bob);c.scale(f.face,1);c.strokeStyle='#120a1a';c.lineWidth=2.8;c.lineJoin='round';c.lineCap='round';
 const rage=f.phase>=3||f.enraged,spray=f.breathT>0,raise=f.wind>0||f.atkT>0;c.rotate(f.mode==='charge'&&!f.cwind?.12:0);
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-170,150,rage?'rgba(200,80,255,.6)':'rgba(255,200,100,.5)',.22+Math.sin(t*2.5)*.06);c.restore();
 // cánh (một trắng, một đen vì sa ngã)
 const wing=(sd,col,col2,fl)=>{c.save();c.translate(-10,-200);c.scale(sd,1);c.rotate(-.2+fl);for(let i=0;i<5;i++){c.save();c.rotate(-.5+i*.28);c.fillStyle=F(i%2?col:col2);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(70,-30-i*6,150-i*14,-10+i*10);c.quadraticCurveTo(70,10,0,14);c.closePath();c.fill();c.stroke();c.restore()}c.restore()};
 const fl=Math.sin(t*2)*.12+(raise?-.25:0);wing(-1,'#3a2a4a','#5a4a6a',fl);
 // váy giáp
 const g=c.createLinearGradient(-40,0,40,0);g.addColorStop(0,F('#9a90b8'));g.addColorStop(.5,F('#e8e4f4'));g.addColorStop(1,F('#7a70a0'));c.fillStyle=g;
 c.beginPath();c.moveTo(-26,-150);c.lineTo(-60,-20);c.quadraticCurveTo(0,0,60,-20);c.lineTo(26,-150);c.closePath();c.fill();c.stroke();
 c.strokeStyle='rgba(120,100,160,.5)';c.lineWidth=2;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*8,-148);c.lineTo(i*22,-14);c.stroke()}c.strokeStyle='#120a1a';c.lineWidth=2.8;
 c.fillStyle=F('#ffd27a');c.beginPath();c.moveTo(-60,-20);c.quadraticCurveTo(0,0,60,-20);c.lineTo(56,-8);c.quadraticCurveTo(0,12,-56,-8);c.closePath();c.fill();c.stroke();
 // thân + ngực giáp
 c.fillStyle=F('#c8c0dc');c.beginPath();c.moveTo(-30,-150);c.quadraticCurveTo(-36,-210,-24,-232);c.lineTo(24,-232);c.quadraticCurveTo(36,-210,30,-150);c.closePath();c.fill();c.stroke();
 c.fillStyle=F('#ffd27a');c.beginPath();c.moveTo(-16,-226);c.lineTo(0,-190);c.lineTo(16,-226);c.closePath();c.fill();c.stroke();
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-200,20,rage?'rgba(220,80,255,1)':'rgba(255,230,150,1)',.8);c.restore();
 // đầu
 c.fillStyle=F('#f0dcd0');c.beginPath();c.arc(4,-254,20,0,7);c.fill();c.stroke();
 c.fillStyle=F(rage?'#4a2a5a':'#e8d8a8');c.beginPath();c.moveTo(24,-262);c.quadraticCurveTo(20,-284,0,-280);c.quadraticCurveTo(-24,-278,-28,-250);c.quadraticCurveTo(-40,-210,-30,-180);c.quadraticCurveTo(-18,-220,-12,-250);c.quadraticCurveTo(4,-264,24,-262);c.closePath();c.fill();c.stroke();
 c.fillStyle='#120a1a';c.fillRect(8,-258,10,3);c.save();c.globalCompositeOperation='lighter';glow(c,14,-256,10,rage?'rgba(220,80,255,1)':'rgba(255,230,150,1)',.9);c.restore();
 // hào quang vỡ
 c.save();c.translate(0,-292);c.rotate(Math.sin(t)*.1);c.strokeStyle='#120a1a';c.lineWidth=10;c.beginPath();c.ellipse(0,0,34,10,0,.4,2.6);c.stroke();c.beginPath();c.ellipse(0,0,34,10,0,3.2,5.6);c.stroke();
 c.strokeStyle=F(rage?'#c080ff':'#ffd27a');c.lineWidth=6;c.beginPath();c.ellipse(0,0,34,10,0,.4,2.6);c.stroke();c.beginPath();c.ellipse(0,0,34,10,0,3.2,5.6);c.stroke();c.restore();
 // cánh trắng phía trước
 wing(1,'#f4f6ff','#c8d0ec',-fl);
 // tay + giáo ánh sáng
 c.save();c.translate(26,-214);c.rotate(raise?-1.6:spray?-1:-.4);c.fillStyle=F('#e8e4f0');rr(c,-6,0,12,46,5);c.fill();c.stroke();
 c.translate(0,46);c.strokeStyle='#120a1a';c.lineWidth=8;c.beginPath();c.moveTo(0,-90);c.lineTo(0,80);c.stroke();c.strokeStyle='#ffd27a';c.lineWidth=5;c.stroke();
 c.fillStyle='#fff6c0';c.beginPath();c.moveTo(0,-120);c.lineTo(10,-90);c.lineTo(0,-84);c.lineTo(-10,-90);c.closePath();c.fill();c.lineWidth=2.5;c.stroke();
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-100,30,'rgba(255,240,180,1)',.8);c.restore();c.restore();
 if(f.stagT>0){c.fillStyle='#ffe14d';for(let i=0;i<3;i++){const a=t*4+i*2.1;c.save();c.translate(Math.cos(a)*40,-330+Math.sin(a)*8);c.beginPath();for(let j=0;j<10;j++){const r=j%2?3:7;c.lineTo(Math.cos(j*.628)*r,Math.sin(j*.628)*r)}c.fill();c.restore()}}
 c.restore()}

// ----- Đòn đánh -----
function foeStrike8(f,F){const dm=F.dmg*(f.elite?1.5:1);
 if(f.type==='storm'){const a=Math.atan2(P.y-f.y,P.x-f.x),v=420;G.proj.push({k:'bolt',x:f.x+f.face*16,y:f.y,z:-80,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:12,life:2.4,max:2.4,a:0,hostile:1,dmg:dm,src:f,hits:new Set(),mul:0});sfx('cast');return 1}
 if(f.type==='harpy'){const s=Math.sign(P.x-f.x)||1;f.face=s;f.lunge=.45;f.lhit=0;const ang=Math.atan2(P.y-f.y,P.x-f.x);f.lvx=Math.cos(ang)*600;f.lvy=Math.sin(ang)*600*.6;for(let k=0;k<6;k++)part({x:f.x,y:f.y,z:-60,vx:rand(-60,60),vz:rand(-40,40),d:.6,s:rand(3,5),col:'#8a9ad8'});return 1}
 if(f.type==='cloudling'){const x=f.x+f.face*50,y=f.y;tele(x,y,70,.25,()=>{if(!f.dead&&Dd(P,{x,y})<74){hurtP(dm,f);root(.4,'Bị điện giật!')}fx('boom',x,y,{r:70,col:'#ffe08a',d:.35});for(let k=0;k<8;k++)part({x,y,z:-30,vx:rand(-160,160),vz:-rand(40,160),d:.4,s:rand(2,4),col:'#fff6c0',add:1});sfx('hit')});return 1}
 return 0}

// ----- Hội thoại Hừng Đông -----
function dawnTalk(q){const L={
 dawn:['Cuối cùng ngươi cũng đứng trước mặt ta. Ta là Hừng Đông, giọng nói đã dẫn đường cho ngươi từ ngày đầu.','Ta không phải Hệ Thống. Ta là người đã dựng Cổng đầu tiên, ở chính nơi này, để nối các thế giới lại với nhau.','Nhưng một trong những thiên sứ gác Cổng muốn giữ bầu trời cho riêng mình. Hắn đánh vỡ bầu trời, và Cổng rơi rải rác khắp nơi.','Ngươi đã nhặt lại từng mảnh. Giờ chỉ còn hắn: Thiên Sứ Sa Ngã, trên Đỉnh Thiên Khung. Trước hết, hãy dẹp lũ Mây Nghịch Ngợm trên Đảo Mây.'],
 cloudling:['Mây Nghịch Ngợm trông dễ thương, nhưng khi chúng nhăn mặt là sắp phóng điện.'],
 harpy:['Điểu Nhân Bão bổ nhào từ xa. Lùi sang bên khi chúng xếp cánh.'],
 valkyr:['Thiên Binh Rỗng từng là cận vệ của ta. Giờ trong bộ giáp chẳng còn ai cả.'],
 storm:['Tia sét của Tinh Linh Sấm làm ngươi tê liệt một lúc. Đừng đứng yên trước mặt chúng.'],
 boss8:['Thiên Sứ Sa Ngã gọi sét giáng xuống và bắn mưa lông vũ thép. Hào quang của hắn đã vỡ, nhưng sức mạnh thì chưa.','Ta tin ngươi. Ta đã luôn tin ngươi.'],
 gate8:['Cổng Thiên Khung đã mở. Bên kia là những thế giới chưa có tên... và chúng đang chờ ngươi.']}[q]||['Bầu trời hôm nay thật đẹp, phải không?'];
 return{lines:L,end:()=>{if(q==='dawn')questProg('dawn',1)}}}
