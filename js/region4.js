'use strict';
// ================= GIAI ĐOẠN 4: ĐÀI TINH LẠC & THẢO NGUYÊN SAO RƠI =================

// ----- Quái mới -----
Object.assign(FOES,{
 starling:{n:'Chim Sao Băng',hp:1100,dmg:58,spd:160,rng:160,cd:2.1,xp:120,gold:[12,18],r:20,lv:23},
 astral:{n:'Kỵ Sĩ Tinh Linh',hp:1500,dmg:66,spd:96,rng:60,cd:1.3,xp:150,gold:[14,22],r:16,lv:24},
 seer:{n:'Tiên Tri Sao',hp:1150,dmg:60,spd:72,rng:420,cd:2.4,xp:160,gold:[15,23],r:16,lv:25,ranged:1},
 meteor:{n:'Thiên Thạch Sống',hp:2400,dmg:76,spd:56,rng:90,cd:3,xp:200,gold:[20,30],r:30,lv:26},
 warden:{n:'Hộ Vệ Tinh Hà',hp:52000,dmg:110,spd:105,rng:150,cd:1.3,xp:7000,gold:[1400,1900],r:76,lv:28,boss:1,stag:4500}
});
Object.assign(TITLES,{starwarden:{n:'Người Giữ Sao',d:'+14% máu, +12% sát thương',b:{hpP:.14,dmgP:.12}}});

// ----- Nhiệm vụ giai đoạn 4 -----
MAINQ.push(
 {id:'tower',reg:3,n:'Người đọc sao',o:'Gặp Nhà Chiêm Tinh Lam ở Đài Tinh Lạc (E)',need:1,xp:1500,gold:400},
 {id:'starling',reg:3,n:'Cánh chim rơi',o:'Hạ Chim Sao Băng ở Thảo Nguyên Sao Rơi',need:8,xp:2000,gold:420},
 {id:'astral',reg:3,n:'Kỵ sĩ không bóng',o:'Hạ Kỵ Sĩ Tinh Linh',need:10,xp:2300,gold:480,pot:3},
 {id:'seer',reg:3,n:'Lời tiên tri câm',o:'Hạ Tiên Tri Sao (sao của chúng hút năng lượng)',need:8,xp:2600,gold:520},
 {id:'meteor',reg:3,n:'Đá trời biết thở',o:'Hạ Thiên Thạch Sống (tránh vòng đỏ khi nó nện)',need:5,xp:2900,gold:560},
 {id:'boss4',reg:3,n:'Hộ vệ bầu trời',o:'Hạ Hộ Vệ Tinh Hà ở Vực Thiên Thạch',need:1,xp:6000,gold:1500},
 {id:'gate4',reg:3,n:'Cổng Bình Minh',o:'Bước tới Cổng Bình Minh đã mở',need:1,xp:0});
Object.assign(QX,{tower:820,starling:2100,astral:3050,seer:3600,meteor:4600,boss4:6400,gate4:6790});

// ----- Diện mạo -----
Object.assign(LOOK,{
 astral:{skin:'#c8b8ff',helm:'#3a2a6a',pad:'#4a3a7a',body:'#4a3a8a',body2:'#2a1e54',trim:'#fff0a0',leg:'#2a1e54',boot:'#1a1238',arm:'#4a3a8a',glove:'#2a1e54',cape:'#6a4ab0'},
 seer:{skin:'#d8c8f0',hood:'#2a1a4a',body:'#4a2a7a',body2:'#2a1648',trim:'#fff0a0',leg:'#2a1648',boot:'#160c2a',robe:1,eye:'#e0c0ff'},
 astro:{skin:'#eac6a6',hair:'#d8d8e8',hood:'#2a3a7a',body:'#2a3a7a',body2:'#1a2450',trim:'#fff0a0',leg:'#1a2450',boot:'#141a3a',robe:1}
});
Object.assign(EYEC,{astral:'#e0c0ff',seer:'#e0c0ff',astro:'#2a3a7a'});
Object.assign(NPCV,{astro:'elder'});

// ----- Vùng 4 -----
const R3={id:3,vend:1600,arena:[5900,6620],gate:6790,bossX:6400,boss:'warden',bk:'boss4',
 spawns:[{x:2100,t:['starling'],n:4,w:200},{x:2600,t:['starling','astral'],n:4,w:220},{x:3050,t:['astral'],n:5,w:220},{x:3600,t:['astral','seer'],n:4,w:240},
  {x:4100,t:['seer','starling'],n:5,w:240},{x:4600,t:['meteor','astral'],n:3,w:240},{x:5100,t:['meteor','seer','starling'],n:5,w:260},{x:5550,t:['astral','seer','meteor'],n:5,w:240}],
 npcs:[{id:'astro',n:'Nhà Chiêm Tinh Lam',look:'astro',x:820,y:350,face:1},
  {id:'merchant',n:'Bà Lam',look:'alch',x:1180,y:300,face:-1},
  {id:'smith',n:'Thợ rèn Thiên Thạch',look:'smith',x:430,y:320,face:1},
  {id:'porter',n:'Người Giữ Cổng',look:'porter',x:260,y:430,face:1}],
 chests:[{id:'o1',x:2250,y:320},{id:'o2',x:2950,y:720},{id:'o3',x:3850,y:290},{id:'o4',x:4700,y:690},{id:'o5',x:5400,y:340},{id:'w1',x:3350,y:760,per:75,seal:1},{id:'w2',x:5200,y:250,per:85,seal:1}],
 well:{x:-9e4,y:0},stone:{x:-9e4,y:0},
 bg:[['bg_startown',-196,.12],['bg_starfield',-240,.1],['bg_crater',-222,.08]],
 zones:{village:['Đài Tinh Lạc','Nơi các nhà chiêm tinh đọc sao · Khu an toàn'],field:['Thảo Nguyên Sao Rơi','Cấp gợi ý 23–27'],arena:['Vực Thiên Thạch','Khu vực trùm · Cấp gợi ý 27+']},
 mini:['Đài','Thảo Nguyên','Cổng'],band:['#8a84b0','#3a3a6a','#6a3aa0','#2a1a4a'],gateN:'Cổng Bình Minh',
 gc:['#4a4a78','#6a6aa0','#3a3a62','#c8c8f0'],fl:['#fff0a0','#c89aff','#ffffff','#9be7ff'],
 patch:['rgba(20,10,50,.25)','rgba(200,170,255,.10)'],dot:'#8a84c0',tw:3,leaf:['#fff0a0','#c89aff','#ffffff'],
 mkPat:mkPat4,tcol:[['#3a2a6e','#5a4a9a','#8a7ac8'],['#2e2260','#4a3a8a','#7a6ab8']],bcol:'#4a3a8a'};
REGIONS.push(R3);

function mkPat4(){const pat=(w,h,fn)=>{const o=document.createElement('canvas');o.width=w;o.height=h;fn(o.getContext('2d'),w,h);return ctx.createPattern(o,'repeat')};
 return{grass:pat(256,256,(c,w,h)=>{c.fillStyle='#3e3e68';c.fillRect(0,0,w,h);for(let i=0;i<150;i++){const x=hash(i)*w,y=hash(i+500)*h;c.strokeStyle=hash(i+9)>.5?'#5a5a8e':'#8a8ac0';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x+(hash(i+3)-.5)*4,y-5-hash(i+4)*5);c.stroke()}
   for(let i=0;i<18;i++){c.fillStyle='rgba(20,10,50,.3)';c.beginPath();c.ellipse(hash(i+77)*w,hash(i+88)*h,20+hash(i)*30,8,0,0,7);c.fill()}
   for(let i=0;i<14;i++){c.fillStyle=hash(i+3)>.5?'rgba(255,240,160,.8)':'rgba(200,160,255,.8)';c.fillRect(hash(i+300)*w,hash(i+310)*h,2,2)}}),
  dirt:pat(256,256,(c,w,h)=>{c.fillStyle='#6a6488';c.fillRect(0,0,w,h);for(let i=0;i<60;i++){c.fillStyle=`rgba(${hash(i)>.5?'40,30,70':'190,180,230'},.25)`;c.beginPath();c.ellipse(hash(i+1)*w,hash(i+2)*h,6+hash(i+3)*24,3+hash(i+4)*6,0,0,7);c.fill()}
   for(let i=0;i<8;i++){c.fillStyle='rgba(255,230,150,.6)';c.beginPath();c.arc(hash(i+60)*w,hash(i+70)*h,1.6,0,7);c.fill()}}),
  stone:PAT0?PAT0.stone:PAT.stone}}

// ----- Đạo cụ -----
function buildProps4(){const A=(t,x,y,o={})=>PROPS.push({t,x,y,...o});
 A('fountain',980,470,{mid:1});for(const x of [560,760,1200,1420])A('lantern',x,200);A('board',640,200);A('stall',1180,196);
 A('dome',330,196,{s:1});A('dome',1480,192,{s:.8});A('scope',1060,200,{s:1});
 A('banner',150,198,{col:'#6a4ab0'});A('banner',1560,198,{col:'#6a4ab0'});
 A('portal',190,500,{mid:0});A('arch',1600,198,{label:'Thảo Nguyên Sao Rơi'});
 for(let i=0;i<40;i++){const x=1750+i*112+hash(i+5)*70;if(x>ARENA[0]-80)continue;A(hash(i+3)>.35?'tree':'bush',x,162+hash(i+1)*18,{v:i,s:.75+hash(i+2)*.45})}
 for(let i=0;i<32;i++){const x=1750+hash(i+300)*(ARENA[0]-1850);const y=TOP+50+hash(i+310)*(BOT-TOP-60);if(y>pathTop(x)-30&&y<pathBot(x)+40)continue;A('btree',x,y,{mid:1,star:1,s:.85+hash(i+320)*.4,v:i,hp:3,max:3,shake:0,fell:0,fallT:0,dir:1,regrow:0})}
 for(let i=0;i<18;i++)A('rock',1750+hash(i+80)*4300,TOP+30+hash(i+90)*(BOT-TOP-40),{s:.5+hash(i)*.4,mid:1,col:'#5a5480'});
 for(let i=0;i<14;i++)A('crater',1800+hash(i+400)*4100,TOP+60+hash(i+410)*(BOT-TOP-100),{s:.7+hash(i+420)*.5,v:i});
 for(let i=0;i<22;i++)A('scry',1750+hash(i+180)*4600,TOP+40+hash(i+190)*(BOT-TOP-60),{s:.5+hash(i+200)*.6,mid:1,v:i});
 A('pillar',3150,196,{s:1,broken:1});A('pillar',4700,198,{s:1,broken:1});
 A('sign',ARENA[0]-140,198,{txt:'Sao rơi rất nặng!'});
 for(let i=0;i<7;i++)A('starspire',ARENA[0]+10+i*125,194,{s:.8+hash(i)*.5,v:i});
 A('gate4',GATE_X,200);
 for(let x=-40;x<WORLD+400;x+=95+hash(x)*90)A('fbush',x,BOT+120+hash(x+2)*10,{s:.8+hash(x+3)*.6,front:1});
 PROPS.sort((a,b)=>a.y-b.y)}
function drawProp4(c,p,t,night){switch(p.t){
 case 'dome':drawDome(c,p.x,p.y,p.s,t);return 1;
 case 'scope':drawScope(c,p.x,p.y,p.s,t);return 1;
 case 'crater':drawCrater(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'scry':drawStarCrystal(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'starspire':drawStarSpire(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'gate4':drawDawnGate(c,p.x,p.y,t,!!S.boss4);return 1}return drawProp5(c,p,t,night)}
function drawDome(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;c.lineJoin='round';
 c.fillStyle='#6a6488';c.fillRect(-80,-100,160,100);c.strokeRect(-80,-100,160,100);c.strokeStyle='rgba(20,10,40,.4)';c.lineWidth=1.5;for(let i=1;i<5;i++){c.beginPath();c.moveTo(-80,-100+i*20);c.lineTo(80,-100+i*20);c.stroke()}c.strokeStyle=OL;c.lineWidth=2.5;
 c.fillStyle='#2a1e40';rr(c,-16,-58,32,58,14);c.fill();c.stroke();
 const g=c.createLinearGradient(-90,-180,90,-100);g.addColorStop(0,'#c8a060');g.addColorStop(1,'#7a5a30');c.fillStyle=g;c.beginPath();c.moveTo(-90,-100);c.quadraticCurveTo(-90,-190,0,-190);c.quadraticCurveTo(90,-190,90,-100);c.closePath();c.fill();c.stroke();
 c.fillStyle='#120a24';c.beginPath();c.moveTo(-10,-186);c.lineTo(10,-186);c.lineTo(14,-110);c.lineTo(-14,-110);c.closePath();c.fill();c.stroke();
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-150,40,'rgba(200,160,255,1)',.35+Math.sin(t*2)*.1);c.restore();c.restore()}
function drawScope(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;
 c.strokeStyle='#4a3a2a';c.lineWidth=5;c.beginPath();c.moveTo(0,-60);c.lineTo(-24,0);c.moveTo(0,-60);c.lineTo(24,0);c.moveTo(0,-60);c.lineTo(0,0);c.stroke();c.strokeStyle=OL;c.lineWidth=2.5;
 c.save();c.translate(0,-64);c.rotate(-.6+Math.sin(t*.3)*.05);c.fillStyle='#c8a060';rr(c,-50,-9,100,18,6);c.fill();c.stroke();c.fillStyle='#7a5a30';rr(c,40,-12,14,24,4);c.fill();c.stroke();c.fillStyle='#bfeaff';c.beginPath();c.arc(54,0,7,0,7);c.fill();c.stroke();c.restore();c.restore()}
function drawCrater(c,x,y,s,t,v){c.save();c.translate(x,y);c.scale(s,s*.42);c.fillStyle='rgba(20,10,40,.45)';c.beginPath();c.arc(0,0,70,0,7);c.fill();c.strokeStyle='rgba(180,160,230,.4)';c.lineWidth=5;c.beginPath();c.arc(0,-6,68,Math.PI*1.05,Math.PI*1.95);c.stroke();
 c.globalCompositeOperation='lighter';glow(c,0,0,46,'rgba(200,150,255,1)',.25+Math.sin(t*2+v)*.1);c.restore()}
function drawStarCrystal(c,x,y,s,t,v){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#2a1a4a';c.lineWidth=2;c.lineJoin='round';
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-30,52,v%2?'rgba(255,220,120,1)':'rgba(190,140,255,1)',.28+Math.sin(t*2+v)*.1);c.restore();
 for(const [ox,a,h] of [[-16,-.35,44],[0,0,66],[15,.3,50]]){c.save();c.translate(ox,0);c.rotate(a);const g=c.createLinearGradient(-10,0,10,0);g.addColorStop(0,v%2?'#ffe08a':'#c8a0ff');g.addColorStop(.5,'#ffffff');g.addColorStop(1,v%2?'#c8901a':'#7a4ad0');c.fillStyle=g;
  c.beginPath();c.moveTo(-9,0);c.lineTo(-9,-h*.75);c.lineTo(0,-h);c.lineTo(9,-h*.75);c.lineTo(9,0);c.closePath();c.fill();c.stroke();c.restore()}
 c.restore()}
function drawStarSpire(c,x,y,s,t,v){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#120a24';c.lineWidth=2.5;
 c.fillStyle='#2a2244';c.beginPath();c.moveTo(-22,0);c.lineTo(-14,-170);c.lineTo(0,-200);c.lineTo(14,-170);c.lineTo(22,0);c.closePath();c.fill();c.stroke();
 c.save();c.globalCompositeOperation='lighter';const a=.5+Math.sin(t*2+v)*.3;glow(c,0,-150,40,'rgba(255,220,130,1)',a*.6);c.fillStyle=`rgba(255,230,150,${a})`;for(let i=0;i<4;i++)c.fillRect(-3,-160+i*30,6,12);c.restore();
 const r=-230+Math.sin(t*1.5+v)*8;c.fillStyle='#fff0a0';c.beginPath();for(let i=0;i<10;i++){const an=i*Math.PI/5-Math.PI/2+t*.5,rr2=i%2?5:12;c.lineTo(Math.cos(an)*rr2,r+Math.sin(an)*rr2)}c.closePath();c.fill();c.stroke();c.restore()}
function drawDawnGate(c,x,y,t,open){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=3;
 const st=X=>{const g=c.createLinearGradient(X,0,X+48,0);g.addColorStop(0,'#c8a060');g.addColorStop(.5,'#fff0c0');g.addColorStop(1,'#8a6a30');c.fillStyle=g;c.fillRect(X,-260,48,260);c.strokeRect(X,-260,48,260)};
 st(-130);st(82);c.fillStyle='#e0b860';c.beginPath();c.moveTo(-142,-258);c.lineTo(142,-258);c.lineTo(0,-320);c.closePath();c.fill();c.stroke();
 c.fillStyle=open?'#fff6e0':'#1a1030';c.beginPath();c.moveTo(-82,0);c.lineTo(-82,-180);c.quadraticCurveTo(0,-250,82,-180);c.lineTo(82,0);c.closePath();c.fill();c.stroke();
 c.save();c.globalCompositeOperation='lighter';
 if(open){const g=c.createRadialGradient(0,-110,10,0,-110,170);g.addColorStop(0,'rgba(255,250,230,1)');g.addColorStop(.5,'rgba(255,200,120,.6)');g.addColorStop(1,'rgba(255,120,60,0)');c.fillStyle=g;c.fillRect(-170,-280,340,300);
  c.strokeStyle='rgba(255,230,170,.8)';c.lineWidth=3;for(let i=0;i<10;i++){const a=i/10*Math.PI*2+t*.3;c.beginPath();c.moveTo(Math.cos(a)*40,-110+Math.sin(a)*40);c.lineTo(Math.cos(a)*120,-110+Math.sin(a)*120);c.stroke()}}
 else{c.fillStyle='rgba(200,150,255,.7)';for(let i=0;i<12;i++){const a=i/12*Math.PI*2+t*.4;c.beginPath();c.arc(Math.cos(a)*50,-110+Math.sin(a)*70,3,0,7);c.fill()}glow(c,0,-110,30,'rgba(200,150,255,1)',.5+Math.sin(t*3)*.2)}
 c.restore();c.restore()}

// ----- Vẽ quái mới -----
function drawStarling(c,f,t,flash){const F=v=>flash?'#fff':v;const fly=46+Math.sin(t*4+f.home)*6+(f.lunge>0?-16:0);c.save();c.translate(f.x,f.y);
 c.fillStyle='rgba(20,10,40,.25)';c.beginPath();c.ellipse(0,0,22,6,0,0,7);c.fill();
 c.translate(0,-fly);c.scale(f.face,1);c.strokeStyle='#1a1030';c.lineWidth=2;c.lineJoin='round';
 c.save();c.globalCompositeOperation='lighter';glow(c,0,0,44,'rgba(200,150,255,1)',.35);c.restore();
 const fl=Math.sin(t*(f.lunge>0?30:16)+f.home);
 const wing=s=>{c.save();c.scale(1,s);c.rotate(-.4+fl*.6*s);c.fillStyle=F(s>0?'#6a4ab0':'#8a6ad0');c.beginPath();c.moveTo(-4,-4);c.quadraticCurveTo(-30,-40,-52,-30);c.quadraticCurveTo(-36,-20,-40,-8);c.quadraticCurveTo(-22,-12,-4,4);c.closePath();c.fill();c.stroke();c.restore()};
 wing(-1);
 c.fillStyle=F('#fff0a0');c.beginPath();c.moveTo(-14,4);c.lineTo(-38,10);c.lineTo(-32,0);c.lineTo(-38,-8);c.closePath();c.fill();c.stroke();
 const g=c.createRadialGradient(-2,-4,2,0,0,18);g.addColorStop(0,F('#b8a0ff'));g.addColorStop(1,F('#4a3a8a'));c.fillStyle=g;c.beginPath();c.ellipse(0,0,18,13,0,0,7);c.fill();c.stroke();
 c.fillStyle=F('#5a4a9a');c.beginPath();c.arc(16,-6,10,0,7);c.fill();c.stroke();c.fillStyle=F('#ffd27a');c.beginPath();c.moveTo(24,-8);c.lineTo(36,-4);c.lineTo(24,-1);c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff';c.beginPath();c.arc(19,-8,2.4,0,7);c.fill();
 wing(1);c.restore()}
function drawMeteor(c,f,t,flash){const F=v=>flash?'#fff':v;c.save();c.translate(f.x,f.y);c.scale(f.face,1);c.strokeStyle='#120a20';c.lineWidth=2.5;c.lineJoin='round';
 const ph=(f.walk||0)*8,sq=f.wind>0?.9:1,hop=f.mv?Math.abs(Math.sin(ph))*6:0;c.translate(0,-hop);c.scale(1/sq,sq);
 const leg=(x,a)=>{c.save();c.translate(x,-22);c.rotate(a);c.fillStyle=F('#3a3048');rr(c,-11,0,22,24,8);c.fill();c.stroke();c.restore()};
 leg(-20,f.mv?Math.sin(ph)*.5:0);
 c.fillStyle=F('#4a4060');c.beginPath();const P=[[-44,-30],[-40,-76],[-14,-104],[22,-100],[46,-70],[44,-28],[20,-14],[-24,-14]];c.moveTo(P[0][0],P[0][1]);for(const p of P)c.lineTo(p[0],p[1]);c.closePath();c.fill();c.stroke();
 c.fillStyle=F('#5e5478');c.beginPath();c.moveTo(-30,-80);c.lineTo(-10,-96);c.lineTo(18,-92);c.lineTo(0,-72);c.closePath();c.fill();
 c.save();c.globalCompositeOperation='lighter';const a=f.wind>0?1:.7+Math.sin(t*4)*.2;c.strokeStyle=`rgba(210,160,255,${a})`;c.lineWidth=3;c.beginPath();c.moveTo(-30,-40);c.lineTo(-10,-58);c.lineTo(8,-44);c.lineTo(30,-64);c.moveTo(-10,-58);c.lineTo(-14,-82);c.stroke();glow(c,0,-58,40,'rgba(200,150,255,1)',.35*a);c.restore();
 c.fillStyle='#fff0a0';c.beginPath();c.ellipse(20,-74,5,3.4,0,0,7);c.ellipse(34,-72,4,3,0,0,7);c.fill();
 leg(18,f.mv?Math.sin(ph+3)*.5:0);
 c.save();c.translate(40,-50);c.rotate(f.wind>0?-1.8:f.atkT>0?.6:0);c.fillStyle=F('#3a3048');c.beginPath();c.arc(0,18,15,0,7);c.fill();c.stroke();c.restore();
 c.restore()}
function drawWarden(c,f,t,flash){const F=v=>flash?'#fff':v;const bob=Math.sin(t*2)*8;c.save();c.translate(f.x,f.y);
 c.fillStyle='rgba(20,10,40,.35)';c.beginPath();c.ellipse(0,0,90,22,0,0,7);c.fill();
 c.translate(0,bob);c.scale(f.face,1);c.strokeStyle='#120a24';c.lineWidth=2.8;c.lineJoin='round';
 const rage=f.phase>=3,beam=f.breathT>0,raise=f.wind>0||f.atkT>0;c.rotate(f.mode==='charge'&&!f.cwind?.14:0);
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-150,190,rage||f.enraged?'rgba(255,120,200,.7)':'rgba(170,120,255,.6)',.45+Math.sin(t*3)*.1);c.restore();
 // vòng hào quang sau lưng
 c.save();c.translate(-10,-210);c.rotate(t*.4);c.strokeStyle=F('#e0b860');c.lineWidth=6;c.beginPath();c.arc(0,0,70,0,7);c.stroke();c.lineWidth=2;c.strokeStyle='#120a24';c.beginPath();c.arc(0,0,73,0,7);c.stroke();c.beginPath();c.arc(0,0,67,0,7);c.stroke();
 c.fillStyle='#fff0a0';for(let i=0;i<8;i++){const a=i/8*Math.PI*2;c.save();c.translate(Math.cos(a)*70,Math.sin(a)*70);c.rotate(a);c.beginPath();c.moveTo(0,-9);c.lineTo(4,0);c.lineTo(0,9);c.lineTo(-4,0);c.closePath();c.fill();c.stroke();c.restore()}c.restore();
 // đuôi sương sao
 c.fillStyle=F('rgba(110,80,200,.75)');c.beginPath();c.moveTo(-42,-140);c.quadraticCurveTo(-46,-70,-22,-40+Math.sin(t*4)*6);c.quadraticCurveTo(-6,-56,4,-24+Math.sin(t*4+1)*8);c.quadraticCurveTo(16,-56,30,-44+Math.sin(t*4+2)*6);c.quadraticCurveTo(46,-80,42,-140);c.closePath();c.fill();
 c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,240,180,.8)';for(let i=0;i<8;i++){const k=(t*.6+i/8)%1;c.fillRect(-30+hash(i)*60,-130+k*90,2,2)}c.restore();
 // tay sau
 const hand=(x,y,a,col)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=F(col);rr(c,-20,-16,40,34,10);c.fill();c.stroke();c.fillStyle=F('#e0b860');rr(c,-20,-20,40,9,4);c.fill();c.stroke();c.fillStyle=F(col);for(let i=0;i<3;i++){rr(c,-16+i*11,14,9,14,4);c.fill();c.stroke()}c.restore()};
 hand(-86,-150+Math.sin(t*2+1)*6,raise?-.6:.2,'#3a2a6a');
 // thân giáp
 const g=c.createLinearGradient(-60,-230,60,-80);g.addColorStop(0,F('#5a4aa0'));g.addColorStop(1,F('#241a4a'));c.fillStyle=g;
 c.beginPath();c.moveTo(-58,-222);c.quadraticCurveTo(0,-246,58,-222);c.lineTo(48,-120);c.quadraticCurveTo(0,-74,-48,-120);c.closePath();c.fill();c.stroke();
 c.fillStyle=F('#e0b860');c.beginPath();c.moveTo(-58,-222);c.quadraticCurveTo(0,-246,58,-222);c.lineTo(54,-208);c.quadraticCurveTo(0,-230,-54,-208);c.closePath();c.fill();c.stroke();
 for(const s of [-1,1]){c.fillStyle=F('#4a3a8a');c.beginPath();c.ellipse(s*62,-214,26,20,s*.3,0,7);c.fill();c.stroke();c.fillStyle=F('#e0b860');c.beginPath();c.ellipse(s*62,-220,22,8,s*.3,0,7);c.fill();c.stroke()}
 // lõi sao ở ngực
 c.save();c.globalCompositeOperation='lighter';glow(c,4,-160,beam?80:44,beam?'rgba(255,250,220,1)':'rgba(255,220,140,1)',beam?1:.7+Math.sin(t*5)*.2);c.restore();
 c.fillStyle=beam?'#ffffff':'#fff0a0';c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2+t,r=i%2?8:20;c.lineTo(4+Math.cos(a)*r,-160+Math.sin(a)*r)}c.closePath();c.fill();c.stroke();
 // đầu mũ giáp
 c.save();c.translate(10,-262);c.rotate(raise?-.12:0);
 c.fillStyle=F('#3a2a6a');c.beginPath();c.moveTo(-26,18);c.quadraticCurveTo(-30,-26,0,-30);c.quadraticCurveTo(32,-26,30,14);c.lineTo(20,24);c.lineTo(-18,24);c.closePath();c.fill();c.stroke();
 c.fillStyle='#0a0618';rr(c,-6,-6,32,10,4);c.fill();c.stroke();c.save();c.globalCompositeOperation='lighter';glow(c,12,-1,22,rage?'rgba(255,100,160,1)':'rgba(210,170,255,1)',.9);c.restore();c.fillStyle=rage?'#ff8ac0':'#f0e0ff';c.fillRect(-2,-3,24,4);
 c.fillStyle=F('#e0b860');for(const [x,h] of [[-14,30],[0,42],[14,30]]){c.beginPath();c.moveTo(x-6,-24);c.lineTo(x,-24-h);c.lineTo(x+6,-24);c.closePath();c.fill();c.stroke()}
 c.restore();
 hand(84,-150+Math.sin(t*2)*6+(raise?-40:0),raise?-1.2+(f.atkT>0?1.6:0):beam?-.3:-.1,'#4a3a8a');
 if(f.stagT>0){c.fillStyle='#ffe14d';for(let i=0;i<3;i++){const a=t*4+i*2.1;c.save();c.translate(10+Math.cos(a)*34,-320+Math.sin(a)*8);c.beginPath();for(let j=0;j<10;j++){const r=j%2?3:7;c.lineTo(Math.cos(j*.628)*r,Math.sin(j*.628)*r)}c.fill();c.restore()}}
 c.restore()}

// ----- Đòn đánh của quái mới -----
function foeStrike4(f,F){
 if(f.type==='starling'){f.lunge=.34;f.lhit=0;const ang=Math.atan2(P.y-f.y,P.x-f.x);f.lvx=Math.cos(ang)*640;f.lvy=Math.sin(ang)*640*.6;return 1}
 if(f.type==='seer'){const a=Math.atan2(P.y-f.y,P.x-f.x),v=340;for(const da of [-.18,0,.18])G.proj.push({k:'star',x:f.x+f.face*22,y:f.y,z:-52,vx:Math.cos(a+da)*v,vy:Math.sin(a+da)*v,r:12,life:2.6,max:2.6,a:0,hostile:1,dmg:F.dmg*(f.elite?1.5:1)*.7,src:f,hits:new Set(),mul:0});sfx('cast');return 1}
 if(f.type==='meteor'){const x=f.x+f.face*70,y=f.y,dm=F.dmg*(f.elite?1.5:1);tele(x,y,110,.3,()=>{if(Dd(P,{x,y})<114)hurtP(dm,f);G.shake=Math.max(G.shake,9);dustRing(x,y);ring(x,y,110,'#c89aff');for(let k=0;k<10;k++)part({x,y,z:-20,vx:rand(-160,160),vz:-rand(60,200),d:.6,s:rand(3,6),col:Math.random()<.5?'#fff0a0':'#c89aff',add:1});sfx('boom')});return 1}
 return 0}

// ----- Hội thoại Nhà Chiêm Tinh -----
function astroTalk(q){const L={
 tower:['A, ngươi tới rồi. Ta là Lam. Sao trên trời đã báo trước rằng một thợ săn sẽ bước qua Cổng Tinh Tú.','Ngươi có biết vì sao các Cổng xuất hiện không? Mỗi Cổng là một mảnh của bầu trời đã vỡ.','Những ngôi sao rơi xuống thảo nguyên kia không chết. Chúng biến thành quái vật, và chúng đang tìm đường về trời.','Hãy bắt đầu với lũ Chim Sao Băng. Chúng bay thấp và lao rất nhanh.'],
 starling:['Chim Sao Băng khựng lại trên không trước khi lao xuống. Lướt né đúng lúc đó.'],
 astral:['Kỵ Sĩ Tinh Linh từng là những người canh giữ bầu trời. Giờ chúng chỉ còn nhớ cách chiến đấu.'],
 seer:['Tiên Tri Sao bắn ba ngôi sao cùng lúc. Mỗi ngôi sao trúng người sẽ rút đi năng lượng của ngươi.'],
 meteor:['Thiên Thạch Sống nện xuống rất nặng. Thấy vòng đỏ dưới chân thì tránh ra ngay.'],
 boss4:['Ở Vực Thiên Thạch có Hộ Vệ Tinh Hà. Nó canh Cổng Bình Minh, cánh cổng cuối cùng ta từng thấy trong sao.','Lõi sao ở ngực nó sáng rực trước khi bắn tia tinh quang. Đừng đứng thẳng hàng với nó.'],
 gate4:['Cổng Bình Minh đã mở. Ta nghe thấy... một giọng nói từ bên kia. Nó gọi tên ngươi.']}[q]||['Đêm nay sao rơi nhiều lắm. Cẩn thận nhé.'];
 return{lines:L,end:()=>{if(q==='tower')questProg('tower',1)}}}
