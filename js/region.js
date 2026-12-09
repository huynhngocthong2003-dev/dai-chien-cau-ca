'use strict';
// ================= GIAI ĐOẠN 2: THÀNH THIÊN MÔN & RỪNG TRO TÀN =================
// Mỗi vùng là một bản đồ ngang riêng. setRegion() đổi các biến thế giới dùng chung.

// ----- Quái mới -----
Object.assign(FOES,{
 spider:{n:'Nhện Tro',hp:300,dmg:24,spd:150,rng:150,cd:2.3,xp:40,gold:[4,8],r:20,lv:8},
 skel:{n:'Lính Xương',hp:420,dmg:28,spd:84,rng:56,cd:1.5,xp:46,gold:[5,9],r:16,lv:9},
 cult:{n:'Tà Đồ Tro',hp:330,dmg:26,spd:72,rng:380,cd:2.6,xp:52,gold:[6,10],r:16,lv:10,ranged:1},
 golem:{n:'Người Đá Tro',hp:1200,dmg:44,spd:52,rng:84,cd:3,xp:110,gold:[12,20],r:30,lv:12},
 salam:{n:'Kỳ Nhông Dung Nham',hp:17000,dmg:58,spd:96,rng:130,cd:1.5,xp:2200,gold:[420,600],r:72,lv:15,boss:1,stag:1700}
});
Object.assign(TITLES,{lavaslayer:{n:'Kẻ Dập Dung Nham',d:'+10% máu, +8% sát thương',b:{hpP:.1,dmgP:.08}}});

// ----- Nhiệm vụ giai đoạn 2 -----
MAINQ.push(
 {id:'city',reg:1,n:'Sảnh Lớn Thiên Môn',o:'Gặp Thống lĩnh Hạc ở quảng trường (E)',need:1,xp:200,gold:100},
 {id:'spider',reg:1,n:'Tơ tro giăng lối',o:'Hạ Nhện Tro ở Rừng Tro Tàn',need:8,xp:420,gold:120},
 {id:'skel',reg:1,n:'Đội quân không ngủ',o:'Hạ Lính Xương',need:12,xp:520,gold:150,pot:3},
 {id:'cult',reg:1,n:'Kẻ thờ lửa',o:'Hạ Tà Đồ Tro (né cầu lửa của chúng)',need:8,xp:620,gold:180},
 {id:'golem',reg:1,n:'Đá biết đi',o:'Hạ Người Đá Tro',need:3,xp:720,gold:200},
 {id:'boss2',reg:1,n:'Chúa tể dung nham',o:'Hạ Kỳ Nhông Dung Nham ở Hồ Dung Nham',need:1,xp:1500,gold:500},
 {id:'gate2',reg:1,n:'Cổng Hắc Diệu',o:'Bước tới Cổng Hắc Diệu đã mở',need:1,xp:0});
Object.assign(QX,{city:820,spider:2050,skel:3050,cult:3550,golem:4550,boss2:6400,gate2:6790});

// ----- Diện mạo NPC & quái dáng người -----
Object.assign(LOOK,{
 skel:{skin:'#ece4cf',body:'#4a4038',body2:'#2e2620',trim:'#8a2a1a',leg:'#d8cfb8',boot:'#3a302a',eye:'#ff7a2a',pad:'#6a5e52'},
 cult:{skin:'#d9b49a',hood:'#3a1410',body:'#5e1a12',body2:'#2e0c08',trim:'#ff8a2a',leg:'#2e0c08',boot:'#1a0806',robe:1,eye:'#ffb02a'},
 captain:{knee:'#c9d3df',skin:'#e8bc94',hair:'#2a2a30',pad:'#c9d3df',glove:'#8a94a6',arm:'#3a5ea8',body:'#3a5ea8',body2:'#22386a',trim:'#e8c25a',leg:'#2a3550',boot:'#3a3f4a',cape:'#a8222e'},
 alch:{skin:'#f2c8a4',hair:'#6a3fa0',body:'#2f8a7a',body2:'#1d5a50',trim:'#f4d35e',leg:'#3a2b4a',boot:'#2a1e30',robe:1},
 porter:{skin:'#e8c4a0',hair:'#d8e0f0',hood:'#25306a',body:'#2f3f8a',body2:'#1a2456',trim:'#8ad8ff',leg:'#1a2456',boot:'#141a3a',robe:1}
});
Object.assign(EYEC,{captain:'#3a5ea8',alch:'#7a3fb0',porter:'#5ad0ff',skel:'#ff7a2a',cult:'#ffb02a'});
Object.assign(NPCV,{captain:'smith',porter:'elder'});

// ----- Hai vùng -----
const R0={id:0,vend:1400,arena:[5900,6620],gate:6790,bossX:6400,boss:'boar',bk:'boss',spawns:SPAWNS,npcs:NPCS,chests:CHESTS,well:WELL,stone:STONE,
 bg:[['bg_village',-200,.12],['bg_field',-252,.1],['bg_arena',-222,.08]],
 patch:['rgba(30,90,40,.18)','rgba(170,230,120,.14)'],dot:'#7fbf3a',tw:0,
 zones:ZONES,mini:['Làng','Đồng cỏ','Cổng'],band:['#a89a80','#4f9e44','#8a4a32','#4a3a6a'],gateN:'Cổng Lớn',
 gc:['#4f9a3c','#6cb84e','#3e8a34','#8fd66a'],fl:['#ffffff','#ffd166','#ff8fb1','#b9a6ff']};
const R1={id:1,vend:1700,arena:[5900,6620],gate:6790,bossX:6400,boss:'salam',bk:'boss2',
 spawns:[{x:2050,t:['spider'],n:4,w:200},{x:2550,t:['spider','skel'],n:4,w:220},{x:3050,t:['skel'],n:5,w:220},{x:3550,t:['skel','cult'],n:4,w:240},
  {x:4050,t:['cult','spider'],n:5,w:240},{x:4550,t:['golem','skel'],n:3,w:240},{x:5050,t:['golem','cult','spider'],n:5,w:260},{x:5500,t:['skel','cult','golem'],n:5,w:240}],
 npcs:[{id:'captain',n:'Thống lĩnh Hạc',look:'captain',x:820,y:350,face:1},
  {id:'merchant',n:'Bà Lam',look:'alch',x:1180,y:300,face:-1},
  {id:'smith',n:'Thợ rèn Thiết',look:'smith',x:430,y:320,face:1},
  {id:'porter',n:'Người Giữ Cổng',look:'porter',x:190,y:430,face:1}],
 chests:[{id:'d1',x:2300,y:320},{id:'d2',x:2980,y:720},{id:'d3',x:3820,y:280},{id:'d4',x:4640,y:690},{id:'d5',x:5380,y:340},{id:'t1',x:3300,y:760,per:40,seal:1},{id:'t2',x:5150,y:250,per:50,seal:1}],
 well:{x:-9e4,y:0},stone:{x:-9e4,y:0},
 bg:[['bg_city',-196,.12],['bg_ash',-240,.1],['bg_lava',-222,.08]],
 zones:{village:['Thành Thiên Môn','Sảnh Lớn của thợ săn · Khu an toàn'],field:['Rừng Tro Tàn','Cấp gợi ý 8–14'],arena:['Hồ Dung Nham','Khu vực trùm · Cấp gợi ý 14+']},
 patch:['rgba(10,6,6,.22)','rgba(255,120,50,.06)'],dot:'#5a4a42',tw:1,
 mini:['Thành','Rừng Tro','Cổng'],band:['#b8b0a0','#5a4a44','#a8381a','#3a1a1a'],gateN:'Cổng Hắc Diệu',
 gc:['#5a4e48','#7a6a60','#4a3a34','#a89888'],fl:['#ff7a2a','#ffb02a','#ff4a1a','#ffd27a']};
const REGIONS=[R0,R1];R0.leaf=['#7cc95a','#f2c14e'];R1.leaf=['#c8c0b8','#c8c0b8','#ff8a3a'];let REG=R0;
const bossDone=()=>!!S[REG.bk];
function rankOf(){return S.boss10?'Huyền Thoại':S.boss9?'EX+':S.boss8?'EX':S.boss7?'SSS':S.boss6?'SS':S.boss5?'S':S.boss4?'A':S.boss3?'B':S.boss2?'C':S.q>MAINQ.findIndex(q=>q.id==='city')?'D':'E'}
let PAT0=null,PAT1=null,PAT2=null;
function setRegion(i){REG=REGIONS[i]||R0;VEND=REG.vend;ARENA=REG.arena;GATE_X=REG.gate;BOSS_X=REG.bossX;SPAWNS=REG.spawns;NPCS=REG.npcs;CHESTS=REG.chests;WELL=REG.well;STONE=REG.stone;
 if(PAT){if(!PAT0)PAT0={...PAT};if(REG.id===1){if(!PAT1)PAT1=mkPat1();Object.assign(PAT,PAT1)}else if(REG.id===2){if(!PAT2)PAT2=mkPat2();Object.assign(PAT,PAT2)}else if(REG.mkPat){REG._pat=REG._pat||REG.mkPat();Object.assign(PAT,REG._pat)}else Object.assign(PAT,PAT0)}
 buildProps();PLIGHTS=propLights()}
function mkPat1(){const pat=(w,h,fn)=>{const o=document.createElement('canvas');o.width=w;o.height=h;fn(o.getContext('2d'),w,h);return ctx.createPattern(o,'repeat')};
 return{grass:pat(256,256,(c,w,h)=>{c.fillStyle='#4a423e';c.fillRect(0,0,w,h);for(let i=0;i<26;i++){c.fillStyle=hash(i)>.5?'rgba(30,24,22,.35)':'rgba(140,128,118,.22)';c.beginPath();c.ellipse(hash(i+7)*w,hash(i+9)*h,18+hash(i)*36,6+hash(i+2)*8,0,0,7);c.fill()}
   for(let i=0;i<140;i++){c.fillStyle=hash(i+40)>.7?'#7a6e66':'#36302c';c.fillRect(hash(i+11)*w,hash(i+22)*h,2,2)}
   for(let i=0;i<12;i++){c.fillStyle='rgba(255,120,40,.55)';c.fillRect(hash(i+300)*w,hash(i+310)*h,2,2)}}),
  dirt:pat(256,256,(c,w,h)=>{c.fillStyle='#2e2826';c.fillRect(0,0,w,h);for(let i=0;i<50;i++){c.fillStyle=`rgba(${hash(i)>.5?'90,80,74':'18,14,12'},.4)`;c.beginPath();c.ellipse(hash(i+1)*w,hash(i+2)*h,6+hash(i+3)*22,3+hash(i+4)*5,0,0,7);c.fill()}
   c.strokeStyle='rgba(255,110,30,.5)';c.lineWidth=1.5;for(let i=0;i<5;i++){let x=hash(i+60)*w,y=hash(i+70)*h;c.beginPath();c.moveTo(x,y);for(let k=0;k<4;k++){x+=(hash(i*9+k)-.5)*30;y+=(hash(i*7+k+3)-.5)*14;c.lineTo(x,y)}c.stroke()}}),
  stone:PAT0?PAT0.stone:PAT.stone}}

// ----- Đạo cụ vùng 2 -----
function buildProps2(){const A=(t,x,y,o={})=>PROPS.push({t,x,y,...o});
 // thành
 A('fountain',980,470,{mid:1});for(const x of [560,760,1200,1420])A('lantern',x,200);A('board',640,200);A('stall',1180,196);
 A('banner',300,198,{col:'#a8222e'});A('banner',1000,198,{col:'#2f5fb3'});A('banner',1560,198,{col:'#a8222e'});
 A('portal',190,500,{mid:0});A('arch',1700,198,{label:'Rừng Tro Tàn'});
 // rừng tro
 for(let i=0;i<40;i++){const x=1850+i*110+hash(i+5)*70;if(x>ARENA[0]-80)continue;A('dtree',x,162+hash(i+1)*18,{v:i,s:.75+hash(i+2)*.5})}
 for(let i=0;i<36;i++){const x=1850+hash(i+300)*(ARENA[0]-1950);const y=TOP+50+hash(i+310)*(BOT-TOP-60);if(y>pathTop(x)-30&&y<pathBot(x)+40)continue;A('btree',x,y,{mid:1,ash:1,s:.85+hash(i+320)*.4,v:i,hp:3,max:3,shake:0,fell:0,fallT:0,dir:1,regrow:0})}
 for(let i=0;i<22;i++)A('rock',1850+hash(i+80)*4300,TOP+30+hash(i+90)*(BOT-TOP-40),{s:.5+hash(i)*.4,mid:1,col:'#4a4440'});
 for(let i=0;i<26;i++)A('vent',1850+hash(i+180)*4500,TOP+40+hash(i+190)*(BOT-TOP-60),{s:.6+hash(i+200)*.6});
 A('pillar',3150,196,{s:1,broken:1});A('pillar',3240,192,{s:.9});A('pillar',4700,198,{s:1,broken:1});
 A('sign',ARENA[0]-140,198,{txt:'Nóng chết người!'});
 for(let i=0;i<8;i++)A('bones',ARENA[0]+40+i*90+hash(i)*30,TOP+20+hash(i+5)*(BOT-TOP-40),{s:.8+hash(i+1)*.4,mid:1});
 for(let i=0;i<6;i++)A('obel',ARENA[0]+20+i*140,194,{s:.8+hash(i)*.5});
 A('gate2',GATE_X,200);
 for(let x=-40;x<WORLD+400;x+=95+hash(x)*90)A('fbush',x,BOT+120+hash(x+2)*10,{s:.8+hash(x+3)*.6,front:1});
 PROPS.sort((a,b)=>a.y-b.y)}
function drawProp2(c,p,t,night){switch(p.t){
 case 'fountain':drawFountain(c,p.x,p.y,t);return 1;
 case 'banner':drawBanner(c,p.x,p.y,t,p.col);return 1;
 case 'portal':drawPortal(c,p.x,p.y,t);return 1;
 case 'dtree':drawDeadTree(c,p.x,p.y,p.s,p.v);return 1;
 case 'vent':drawVent(c,p.x,p.y,p.s,t);return 1;
 case 'obel':drawObel(c,p.x,p.y,p.s,t);return 1;
 case 'gate2':drawGate2(c,p.x,p.y,t,!!S.boss2,G.gateFx||0);return 1
 case 'gate3':drawGate2(c,p.x,p.y,t,!!S.boss3,G.gateFx||0,1);return 1}return drawProp3(c,p,t,night)}
function drawFountain(c,x,y,t){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=2.5;
 c.fillStyle='rgba(20,30,50,.25)';c.beginPath();c.ellipse(4,4,96,26,0,0,7);c.fill();
 c.fillStyle='#bfc6cf';c.beginPath();c.ellipse(0,-10,90,26,0,0,7);c.fill();c.stroke();c.fillStyle='#9aa3ae';c.fillRect(-90,-10,180,14);c.beginPath();c.ellipse(0,4,90,26,0,0,Math.PI);c.fill();c.stroke();c.beginPath();c.moveTo(-90,-10);c.lineTo(-90,4);c.moveTo(90,-10);c.lineTo(90,4);c.stroke();
 const g=c.createLinearGradient(0,-30,0,10);g.addColorStop(0,'#8fdcff');g.addColorStop(1,'#3a8ac0');c.fillStyle=g;c.beginPath();c.ellipse(0,-12,78,20,0,0,7);c.fill();
 c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1.5;for(let i=0;i<3;i++){const k=(t*.6+i/3)%1;c.globalAlpha=1-k;c.beginPath();c.ellipse(0,-12,20+k*55,5+k*14,0,0,7);c.stroke()}c.globalAlpha=1;c.strokeStyle=OL;c.lineWidth=2.5;
 c.fillStyle='#c9d0d8';rr(c,-10,-70,20,58,4);c.fill();c.stroke();c.beginPath();c.ellipse(0,-70,30,9,0,0,7);c.fill();c.stroke();
 c.fillStyle='#e0b23c';c.beginPath();c.moveTo(-8,-78);c.lineTo(0,-104);c.lineTo(8,-78);c.closePath();c.fill();c.stroke();
 c.strokeStyle='rgba(190,235,255,.85)';c.lineWidth=2.5;for(const s of [-1,1]){c.beginPath();c.moveTo(0,-82);c.quadraticCurveTo(s*30,-110,s*52,-16);c.stroke()}
 c.fillStyle='rgba(220,245,255,.9)';for(let i=0;i<8;i++){const k=(t*1.4+i/8)%1,s=i%2?1:-1;c.beginPath();c.arc(s*(8+k*44),-82-Math.sin(k*Math.PI)*24+k*60,2,0,7);c.fill()}
 c.restore()}
function drawBanner(c,x,y,t,col){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=2;c.fillStyle='#4a3a2a';rr(c,-3,-130,6,130,2);c.fill();c.stroke();c.fillStyle='#e0b23c';c.beginPath();c.arc(0,-133,6,0,7);c.fill();c.stroke();
 const w=Math.sin(t*2+x)*4;c.fillStyle=col;c.beginPath();c.moveTo(3,-122);c.lineTo(46,-122);c.quadraticCurveTo(48+w,-90,46,-58);c.lineTo(25,-70);c.lineTo(3,-58);c.closePath();c.fill();c.stroke();
 c.fillStyle='#e8c25a';c.beginPath();c.moveTo(24,-108);c.lineTo(32,-96);c.lineTo(24,-84);c.lineTo(16,-96);c.closePath();c.fill();c.restore()}
function drawPortal(c,x,y,t){c.save();c.translate(x,y);c.scale(1,.42);c.globalCompositeOperation='lighter';glow(c,0,0,90,'rgba(110,190,255,.8)',.5+Math.sin(t*3)*.15);
 c.lineWidth=4;for(let i=0;i<3;i++){c.strokeStyle=`rgba(150,220,255,${.7-i*.18})`;c.beginPath();c.arc(0,0,40+i*14,t*(1+i*.4),t*(1+i*.4)+4.4);c.stroke()}
 c.restore();c.save();c.translate(x,y);c.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const k=(t*.7+i/5)%1;c.globalAlpha=1-k;c.fillStyle='#bfe8ff';c.fillRect(Math.sin(i*2.3)*36,-k*80,3,6)}c.restore()}
function drawDeadTree(c,x,y,s,v){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#120c0a';c.lineCap='round';
 const br=(len,a,w,d)=>{c.save();c.rotate(a);c.lineWidth=w;c.beginPath();c.moveTo(0,0);c.lineTo(0,-len);c.stroke();c.strokeStyle='#2a201c';c.lineWidth=w*.5;c.beginPath();c.moveTo(-w*.15,0);c.lineTo(-w*.15,-len*.9);c.stroke();c.strokeStyle='#120c0a';
  if(d>0){c.translate(0,-len);br(len*.68,-.5-hash(v+d)*.3,w*.62,d-1);br(len*.6,.45+hash(v+d*3)*.35,w*.58,d-1)}c.restore()};
 br(70+hash(v)*30,(hash(v+1)-.5)*.2,10,3);c.restore()}
function drawVent(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s*.5);const a=.55+Math.sin(t*2+x)*.25;c.globalCompositeOperation='lighter';glow(c,0,0,46,'rgba(255,110,30,1)',a*.6);
 c.strokeStyle=`rgba(255,${150+Math.round(a*80)},60,${a})`;c.lineWidth=3;c.beginPath();c.moveTo(-34,4);c.lineTo(-14,-3);c.lineTo(-4,6);c.lineTo(14,-4);c.lineTo(32,3);c.moveTo(-4,6);c.lineTo(2,18);c.stroke();c.restore();
 if(Math.random()<.04&&G)part({x:x+rand(-20,20),y,z:-4,vz:-rand(30,70),vx:rand(-10,10),d:rand(.8,1.4),s:rand(2,3),col:Math.random()<.5?'#ff9a3a':'#ffd27a',add:1})}
function drawObel(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2;const g=c.createLinearGradient(-14,0,14,0);g.addColorStop(0,'#1a1418');g.addColorStop(.6,'#3a2e3a');g.addColorStop(1,'#120c10');c.fillStyle=g;
 c.beginPath();c.moveTo(-16,0);c.lineTo(-6,-120);c.lineTo(2,-140);c.lineTo(8,-118);c.lineTo(16,0);c.closePath();c.fill();c.stroke();
 c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,80,40,${.5+Math.sin(t*2+x)*.3})`;c.lineWidth=1.5;c.beginPath();c.moveTo(-4,-20);c.lineTo(2,-50);c.lineTo(-2,-80);c.lineTo(3,-110);c.stroke();c.restore()}
function drawGate2(c,x,y,t,open,fx,ice){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=3;
 const st=(X,w)=>{const g=c.createLinearGradient(X,0,X+w,0);g.addColorStop(0,ice?'#22344a':'#1a1016');g.addColorStop(.5,ice?'#5a7a9a':'#3a2a34');g.addColorStop(1,ice?'#182638':'#140a10');c.fillStyle=g;c.fillRect(X,-250,w,250);c.strokeRect(X,-250,w,250)};
 st(-130,48);st(82,48);c.fillStyle=ice?'#3a5070':'#24161e';c.beginPath();c.moveTo(-140,-250);c.lineTo(140,-250);c.lineTo(130,-290);c.lineTo(-130,-290);c.closePath();c.fill();c.stroke();
 c.fillStyle=ice?'#0a1428':'#0a0408';c.beginPath();c.moveTo(-82,0);c.lineTo(-82,-180);c.quadraticCurveTo(0,-250,82,-180);c.lineTo(82,0);c.closePath();c.fill();c.stroke();
 c.save();c.globalCompositeOperation='lighter';const rc=open?(ice?'rgba(150,220,255,':'rgba(255,170,80,'):'rgba(255,40,40,';
 for(let i=0;i<9;i++){c.fillStyle=rc+(.45+Math.sin(t*3+i)*.3)+')';c.fillRect(-116,-230+i*25,18,8);c.fillRect(98,-230+i*25,18,8)}
 if(open){const g=c.createRadialGradient(0,-110,10,0,-110,120);g.addColorStop(0,ice?'rgba(240,250,255,.95)':'rgba(255,240,200,.95)');g.addColorStop(.5,ice?'rgba(120,170,255,.6)':'rgba(255,120,40,.6)');g.addColorStop(1,ice?'rgba(40,30,120,0)':'rgba(120,20,20,0)');c.fillStyle=g;c.beginPath();c.moveTo(-80,0);c.lineTo(-80,-180);c.quadraticCurveTo(0,-246,80,-180);c.lineTo(80,0);c.closePath();c.fill();
  c.strokeStyle=ice?'rgba(210,240,255,.8)':'rgba(255,220,160,.7)';c.lineWidth=3;for(let i=0;i<4;i++){c.beginPath();c.ellipse(0,-100,20+i*16,40+i*20,t*(.6+i*.2),0,4.2);c.stroke()}}
 else{c.strokeStyle='rgba(255,40,40,.8)';c.lineWidth=4;c.beginPath();c.moveTo(-70,-20);c.lineTo(70,-160);c.moveTo(70,-20);c.lineTo(-70,-160);c.stroke();glow(c,0,-90,30,'rgba(255,60,40,1)',.6+Math.sin(t*4)*.2)}
 c.restore();c.restore()}

// ----- Vẽ quái mới -----
function drawSpider(c,f,t,flash){const F=v=>flash?'#fff':v;c.save();c.translate(f.x,f.y-(f.air||0));c.scale(f.face,1);c.strokeStyle=OL;c.lineWidth=2;c.lineJoin='round';
 const run=f.lunge>0||f.mv,ph=(f.walk||0)*18,cr=f.wind?5:0;c.translate(0,cr);
 const leg=(i,s,front)=>{const bx=-2+i*7,sw=run?Math.sin(ph+i*1.3+(s>0?0:1.6))*.4:Math.sin(t*2+i)*.05;c.save();c.translate(bx,-20);c.rotate((s>0?-.3:.3)+sw);c.strokeStyle=F(front?'#3a3230':'#241e1c');c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.lineTo(s*(14+i*2),-12);c.lineTo(s*(22+i*3),20);c.stroke();c.restore()};
 for(let i=0;i<4;i++)leg(i,-1,0);
 const g=c.createRadialGradient(-20,-34,3,-16,-26,26);g.addColorStop(0,F('#7a706a'));g.addColorStop(1,F('#2a2422'));c.fillStyle=g;c.beginPath();c.ellipse(-18,-26,22,17,-.15,0,7);c.fill();c.stroke();
 c.save();c.globalCompositeOperation='lighter';c.strokeStyle=flash?'#fff':'rgba(255,120,40,.9)';c.lineWidth=2.5;c.beginPath();c.moveTo(-32,-30);c.quadraticCurveTo(-18,-38,-6,-30);c.moveTo(-30,-22);c.quadraticCurveTo(-18,-28,-8,-22);c.stroke();c.restore();
 c.fillStyle=F('#4a423e');c.beginPath();c.ellipse(8,-22,13,11,0,0,7);c.fill();c.stroke();
 c.fillStyle=f.wind||f.lunge>0?'#ff3a1a':'#ffb03a';for(const [x,y,r] of [[14,-26,2.6],[18,-22,2.2],[10,-29,1.8],[16,-30,1.6]]){c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 c.fillStyle=F('#1a1412');c.beginPath();c.moveTo(18,-14);c.lineTo(23,-6);c.lineTo(15,-12);c.closePath();c.fill();c.stroke();
 for(let i=0;i<4;i++)leg(i,1,1);
 c.restore()}
function drawGolem(c,f,t,flash){const F=v=>flash?'#fff':v;c.save();c.translate(f.x,f.y);c.scale(f.face,1);c.strokeStyle=OL;c.lineWidth=2.5;c.lineJoin='round';
 const ph=(f.walk||0)*6,mv=f.mv,raise=f.wind>0?1:0,slam=f.atkT>0?1:0;const bob=mv?Math.abs(Math.sin(ph))*-3:0;
 const rock=(x,y,w,h,col)=>{c.beginPath();c.moveTo(x-w*.5,y+h*.4);c.lineTo(x-w*.46,y-h*.3);c.lineTo(x-w*.2,y-h*.5);c.lineTo(x+w*.3,y-h*.46);c.lineTo(x+w*.5,y-h*.1);c.lineTo(x+w*.44,y+h*.45);c.closePath();c.fillStyle=F(col);c.fill();c.stroke()};
 rock(-14,-12+(mv?Math.sin(ph)*3:0),22,26,'#3a3432');rock(14,-12-(mv?Math.sin(ph)*3:0),22,26,'#3a3432');
 c.translate(0,bob);
 const arm=(s)=>{c.save();c.translate(s>0?26:-26,-62);c.rotate(raise?-2.4*(s>0?1:.8):slam?.4:mv?Math.sin(ph+(s>0?0:3))*.3:.1);rock(0,18,20,30,'#4a4240');rock(2,44,28,26,'#56504c');c.restore()};
 arm(-1);
 rock(0,-58,64,70,'#5a524e');
 c.save();c.globalCompositeOperation='lighter';c.strokeStyle=flash?'#fff':`rgba(255,${110+Math.round(Math.sin(t*3)*30)},30,.95)`;c.lineWidth=3;c.beginPath();c.moveTo(-14,-80);c.lineTo(-4,-62);c.lineTo(-12,-44);c.moveTo(-4,-62);c.lineTo(12,-56);c.lineTo(18,-38);c.stroke();glow(c,0,-60,40,'rgba(255,110,30,1)',.35);c.restore();
 rock(8,-102,30,26,'#4a4240');
 c.fillStyle=f.wind?'#ff3a1a':'#ffb03a';c.fillRect(12,-106,6,4);c.fillRect(2,-106,5,4);c.save();c.globalCompositeOperation='lighter';glow(c,12,-104,12,'rgba(255,140,40,1)',.8);c.restore();
 arm(1);c.restore()}
function drawSalam(c,f,t,flash){const F=v=>flash?'#fff':v;c.save();c.translate(f.x,f.y);c.scale(f.face,1);c.strokeStyle=OL;c.lineWidth=2.8;c.lineJoin='round';
 const ph=(f.walk||0)*(f.mode==='charge'?18:8),mv=f.mv||f.mode==='charge',rage=f.phase>=3,open=f.breathT>0||f.wind>0;
 c.rotate(f.mode==='charge'&&!f.cwind?.06:0);
 if(rage||f.enraged){c.save();c.globalCompositeOperation='lighter';glow(c,0,-60,140,'rgba(255,70,20,.6)',.5+Math.sin(t*8)*.2);c.restore()}
 // đuôi
 const tw=Math.sin(t*3)*12;c.fillStyle=F('#2e2220');c.beginPath();c.moveTo(-60,-56);c.quadraticCurveTo(-130,-70+tw,-190,-30+tw*1.5);c.quadraticCurveTo(-130,-40+tw,-60,-30);c.closePath();c.fill();c.stroke();
 const leg=(x,a,col)=>{c.save();c.translate(x,-34);c.rotate(a);c.fillStyle=F(col);rr(c,-9,0,18,30,8);c.fill();c.stroke();c.fillStyle=F('#1a1210');for(let i=0;i<3;i++){c.beginPath();c.moveTo(-8+i*7,28);c.lineTo(-4+i*7,38);c.lineTo(0+i*7,28);c.fill()}c.restore()};
 leg(-40,mv?Math.sin(ph)*.6:0,'#2a1e1c');leg(42,mv?Math.sin(ph+2)*.6:0,'#2a1e1c');
 const g=c.createRadialGradient(-10,-80,10,0,-56,90);g.addColorStop(0,F('#5a4440'));g.addColorStop(1,F('#1e1614'));c.beginPath();c.ellipse(0,-58,84,34,0,0,7);c.fillStyle=g;c.fill();c.stroke();
 c.save();c.globalCompositeOperation='lighter';c.strokeStyle=flash?'#fff':`rgba(255,${120+Math.round(Math.sin(t*4)*40)},30,.95)`;c.lineWidth=3;
 c.beginPath();c.moveTo(-60,-56);c.lineTo(-30,-48);c.lineTo(-10,-60);c.lineTo(20,-46);c.lineTo(50,-58);c.moveTo(-30,-48);c.lineTo(-24,-30);c.moveTo(20,-46);c.lineTo(28,-30);c.stroke();c.restore();
 for(let i=-5;i<=4;i++){const x=i*14,yt=-58-34*Math.sqrt(Math.max(0,1-(x/84)**2));const fl=Math.sin(t*10+i)*3;c.fillStyle=F(i%2?'#ff5a1a':'#ffb02a');c.beginPath();c.moveTo(x-7,yt+6);c.quadraticCurveTo(x-4,yt-18-fl,x+2,yt-26-(i%3)*5-fl);c.quadraticCurveTo(x+3,yt-12,x+7,yt+6);c.closePath();c.fill();c.stroke()}
 leg(-24,mv?Math.sin(ph+3)*.6:0,'#3a2a26');leg(56,mv?Math.sin(ph+5)*.6:0,'#3a2a26');
 c.save();c.translate(84,-60);c.rotate(f.wind?-.18:f.atkT>0?.2:0);
 c.fillStyle=F('#3a2c28');c.beginPath();c.moveTo(-22,-20);c.quadraticCurveTo(20,-34,58,-12);c.lineTo(58,-2);c.lineTo(-18,4);c.closePath();c.fill();c.stroke();
 c.save();c.rotate(open?.32:.05);c.fillStyle=F('#2a1e1c');c.beginPath();c.moveTo(-18,2);c.lineTo(54,0);c.quadraticCurveTo(40,18,-14,20);c.closePath();c.fill();c.stroke();
 if(open){c.globalCompositeOperation='lighter';glow(c,34,2,34,'rgba(255,170,60,1)',.9)}c.restore();
 c.fillStyle='#f2ead8';for(let i=0;i<4;i++){c.beginPath();c.moveTo(20+i*9,-2);c.lineTo(24+i*9,6);c.lineTo(28+i*9,-2);c.fill()}
 c.fillStyle=rage?'#ff2a1a':'#ffd23a';c.beginPath();c.ellipse(18,-16,6,4,.2,0,7);c.fill();c.save();c.globalCompositeOperation='lighter';glow(c,18,-16,14,'rgba(255,180,60,.9)');c.restore();
 c.fillStyle=F('#5a4440');c.beginPath();c.moveTo(-8,-22);c.lineTo(-22,-46);c.lineTo(6,-26);c.closePath();c.fill();c.stroke();
 c.restore();
 if(f.stagT>0){c.fillStyle='#ffe14d';for(let i=0;i<3;i++){const a=t*4+i*2.1;c.save();c.translate(80+Math.cos(a)*26,-120+Math.sin(a)*8);c.beginPath();for(let j=0;j<10;j++){const r=j%2?3:7;c.lineTo(Math.cos(j*.628)*r,Math.sin(j*.628)*r)}c.fill();c.restore()}}
 c.restore()}

// ----- Chuyển vùng -----
function travel(to,x,y){if(G.fade)return;G.fade={t:0,to,x,y,sw:0};P.inv=2;sfx('ult')}
function fadeU(rdt){const F=G.fade;if(!F)return;F.t+=rdt;if(!F.sw&&F.t>=.5){F.sw=1;const fr=S.reg||0;S.reg=F.to;setRegion(F.to);P.x=F.x;P.y=F.y;P.atk=null;P.cast=null;P.dodge=null;
  const keep={...F};newWorld();G.fade=keep;G.zone='';ui.cache={};save();arrive(fr,F.to)}
 if(F.t>=1.05)G.fade=null}
function arrive(fr,to){if(to===1&&MAINQ[S.q]&&MAINQ[S.q].id==='gate'){questProg('gate',1);S.gate=1;
  later(1.4,()=>{ui.sys('<b>Thành Thiên Môn</b>','Sảnh Lớn nơi mọi thợ săn gặp nhau. Phía đông là Rừng Tro Tàn.','quest');say('Chào mừng tới Thành Thiên Môn, Người Thức Tỉnh.','sys')})}
 if(to===2&&MAINQ[S.q]&&MAINQ[S.q].id==='gate2'){questProg('gate2',1);S.gate2=1;save();
  later(1.4,()=>{ui.sys('<b>Trấn Tuyết Ẩn</b>','Thị trấn cuối cùng trước Băng Nguyên Gió Hú. Hãy gặp Bà Trưởng Trấn.','quest');say('Gió lạnh thổi qua Cổng Hắc Diệu. Đây là Trấn Tuyết Ẩn.','sys')})}
 if(to===3&&MAINQ[S.q]&&MAINQ[S.q].id==='gate3'){questProg('gate3',1);S.gate3=1;save();
  later(1.4,()=>{ui.sys('<b>Đài Tinh Lạc</b>','Nơi các nhà chiêm tinh dõi theo những ngôi sao rơi. Hãy gặp Nhà Chiêm Tinh Lam.','quest');say('Bầu trời ở đây gần đến mức có thể chạm vào sao.','sys')})}
 if(to===4&&MAINQ[S.q]&&MAINQ[S.q].id==='gate4'){questProg('gate4',1);S.gate4=1;save();
  later(1.4,()=>{ui.sys('<b>Thánh Đường Bình Minh</b>','Nơi giọng nói của Hệ Thống vang lên rõ nhất. Hãy gặp Nữ Tư Tế Hạ.','quest');say('Ngươi đã tới. Ta là Hừng Đông.','sys')})}
 if(to===5&&MAINQ[S.q]&&MAINQ[S.q].id==='gate5'){questProg('gate5',1);S.gate5=1;save();
  later(1.4,()=>{ui.sys('<b>Hải Thành San Hô</b>','Thành phố trong bong bóng khí dưới đáy biển. Hãy gặp Công Chúa Ngọc Trai.','quest');say('Nửa kia của bầu trời... đã rơi xuống biển.','sys')})}
 if(to===6&&MAINQ[S.q]&&MAINQ[S.q].id==='gate6'){questProg('gate6',1);S.gate6=1;save();
  later(1.4,()=>{ui.sys('<b>Hang Rễ Khởi Nguyên</b>','Thế giới rễ cây nằm ngay dưới Làng Sương Mai. Hãy gặp Bà Đồng Rễ.','quest');say('Ngươi đã về nơi bắt đầu... chỉ là sâu hơn một chút.','sys')})}
 if(to===7&&MAINQ[S.q]&&MAINQ[S.q].id==='gate7'){questProg('gate7',1);S.gate7=1;save();
  later(1.4,()=>{ui.sys('<b>Thành Mây Thiên Khải</b>','Thành phố trên mây, nơi Cổng đầu tiên được dựng. Hãy gặp Hừng Đông.','quest');say('Cuối cùng ngươi cũng thấy ta bằng chính mắt mình.','sys')})}
 if(to===8&&MAINQ[S.q]&&MAINQ[S.q].id==='gate8'){questProg('gate8',1);S.gate8=1;save();
  later(1.4,()=>{ui.sys('<b>Ốc Đảo Kim Giờ</b>','Thế giới nơi thời gian đã ngừng trôi. Hãy gặp Lão Thợ Đồng Hồ.','quest');say('Thế giới đầu tiên chưa có tên... và nó đang đứng yên.','sys')})}
 if(to===9&&MAINQ[S.q]&&MAINQ[S.q].id==='gate9'){questProg('gate9',1);S.gate9=1;save();
  later(1.4,()=>{ui.sys('<b>Trạm Cuối Hư Không</b>','Trạm cuối cùng trước tâm Cổng. Hãy nói chuyện với Hừng Đông.','quest');say('Đây là nơi mọi Cổng gặp nhau. Và là nơi hắn đang chờ.','sys')})}
 if(to===0)later(.8,()=>ui.sys('<b>Làng Sương Mai</b>','Muốn trở lại Thiên Môn, đứng vào vòng dịch chuyển ở cổng làng và bấm E.','sys'))}
function drawFade(c){const F=G.fade;if(!F)return;const a=F.t<.5?F.t/.5:Math.max(0,1-(F.t-.5)/.55);c.fillStyle=`rgba(255,246,225,${a})`;c.fillRect(0,0,W,H)}

// ----- Cổng dịch chuyển giữa hai vùng -----
const PORTALS=[{x:1250,y:500,to:1,tx:320,ty:470,n:'Thành Thiên Môn',ok:()=>!!S.gate},{x:190,y:500,to:0,tx:1150,ty:470,n:'Làng Sương Mai',ok:()=>1},...[2,3,4,5,6,7,8,9].map(()=>({x:190,y:500,to:1,tx:320,ty:470,n:'Thành Thiên Môn',ok:()=>1}))];
function portalU(){G.portal=null;const pt=PORTALS[REG.id];if(!pt||!pt.ok()||G.near||G.chest||P.dead||G.fade)return;if(Dd(P,pt)<70){G.portal=pt;if(tap('talk'))travel(pt.to,pt.tx,pt.ty)}}
function captainTalk(q){const L={
 city:['Ngươi là kẻ đã hạ Lợn Rừng Gai Sắt ở Sương Mai? Ta là Hạc, thống lĩnh Hội Thợ Săn Thiên Môn.','Hệ Thống đã ghi tên ngươi. Từ hôm nay ngươi là thợ săn Hạng D.','Phía đông thành là Rừng Tro Tàn. Lửa dưới lòng đất đang thức dậy, kéo theo đủ thứ quái vật.','Dọn đường giúp ta. Bắt đầu với lũ Nhện Tro ở bìa rừng.'],
 spider:['Nhện Tro khựng lại một nhịp trước khi lao tới. Thấy nó khựng là lướt né.'],
 skel:['Lính Xương không biết đau, không biết sợ. Đánh liên tục, đừng để chúng vây quanh.'],
 cult:['Tà Đồ Tro đứng xa ném cầu lửa. Áp sát chúng, hoặc bước sang ngang khi lửa bay tới.'],
 golem:['Người Đá Tro chậm nhưng nện rất đau. Thấy vòng đỏ dưới chân thì rời khỏi đó ngay.'],
 boss2:['Cuối rừng là Hồ Dung Nham. Kỳ Nhông Dung Nham nằm dưới đó, canh Cổng Hắc Diệu.','Nó phun lửa thành một hàng thẳng. Thấy hàng vòng đỏ trước mặt nó thì chạy chéo ra.'],
 gate2:['Cổng Hắc Diệu đã mở. Ngươi xứng với Hạng C rồi đấy.']}[q]||['Thiên Môn luôn cần những thợ săn như ngươi.'];
 return{lines:L,end:()=>{if(q==='city'){questProg('city',1);later(.8,()=>{ui.sys('<b>Thăng hạng!</b> Thợ săn Hạng D','Hội Thợ Săn Thiên Môn đã ghi danh bạn.','title');sfx('lvl')})}}}}
function porterTalk(){const D=[[0,'Làng Sương Mai',1150,470,1],[1,'Thành Thiên Môn',320,470,1],[2,'Trấn Tuyết Ẩn',320,470,S.gate2],[3,'Đài Tinh Lạc',320,470,S.gate3],[4,'Thánh Đường Bình Minh',320,470,S.gate4],[5,'Hải Thành San Hô',320,470,S.gate5],[6,'Hang Rễ Khởi Nguyên',320,470,S.gate6],[7,'Thành Mây Thiên Khải',320,470,S.gate7],[8,'Ốc Đảo Kim Giờ',320,470,S.gate8],[9,'Trạm Cuối Hư Không',320,470,S.gate9]].filter(d=>d[4]&&d[0]!==REG.id);
 return{lines:['Ta giữ cổng dịch chuyển. Ngươi muốn tới đâu?'],choices:[...D.map(d=>({t:'Đi '+d[1],fn:()=>{closeDialog();travel(d[0],d[2],d[3])}})),{t:'Ở lại đây',fn:()=>closeDialog()}]}}
