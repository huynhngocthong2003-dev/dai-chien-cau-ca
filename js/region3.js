'use strict';
// ================= GIAI ĐOẠN 3: TRẤN TUYẾT ẨN & BĂNG NGUYÊN GIÓ HÚ =================

// ----- Quái mới -----
Object.assign(FOES,{
 swolf:{n:'Sói Tuyết',hp:760,dmg:42,spd:150,rng:150,cd:2.2,xp:72,gold:[8,13],r:20,lv:16},
 raider:{n:'Cướp Băng Nguyên',hp:980,dmg:48,spd:92,rng:58,cd:1.4,xp:84,gold:[9,15],r:16,lv:17},
 frostm:{n:'Pháp Sư Sương',hp:760,dmg:44,spd:70,rng:400,cd:2.6,xp:92,gold:[10,16],r:16,lv:18,ranged:1},
 wisp:{n:'Linh Hồn Băng',hp:680,dmg:56,spd:112,rng:96,cd:3,xp:98,gold:[10,17],r:22,lv:19},
 yeti:{n:'Bạch Mao Vương',hp:32000,dmg:82,spd:100,rng:140,cd:1.4,xp:4200,gold:[800,1100],r:74,lv:22,boss:1,stag:3000}
});
Object.assign(TITLES,{frostslayer:{n:'Kẻ Phá Băng Hà',d:'+12% máu, +10% sát thương',b:{hpP:.12,dmgP:.1}}});

// ----- Nhiệm vụ giai đoạn 3 -----
MAINQ.push(
 {id:'town',reg:2,n:'Trấn cuối phương Bắc',o:'Gặp Bà Trưởng Trấn Tuyết Ẩn (E)',need:1,xp:600,gold:200},
 {id:'swolf',reg:2,n:'Tiếng hú trong bão',o:'Hạ Sói Tuyết ở Băng Nguyên',need:8,xp:900,gold:220},
 {id:'raider',reg:2,n:'Bọn cướp đường tuyết',o:'Hạ Cướp Băng Nguyên',need:10,xp:1050,gold:260,pot:3},
 {id:'frostm',reg:2,n:'Sương giá biết nói',o:'Hạ Pháp Sư Sương (trúng băng sẽ bị chậm)',need:8,xp:1200,gold:300},
 {id:'wisp',reg:2,n:'Hồn băng lang thang',o:'Hạ Linh Hồn Băng (tránh xa khi nó phát sáng)',need:6,xp:1350,gold:320},
 {id:'boss3',reg:2,n:'Vua của bão tuyết',o:'Hạ Bạch Mao Vương trên Đỉnh Băng Vĩnh Cửu',need:1,xp:3000,gold:900},
 {id:'gate3',reg:2,n:'Cổng Tinh Tú',o:'Bước tới Cổng Tinh Tú đã mở',need:1,xp:0});
Object.assign(QX,{town:820,swolf:2100,raider:3050,frostm:3600,wisp:4600,boss3:6400,gate3:6790});

// ----- Diện mạo -----
Object.assign(LOOK,{
 raider:{skin:'#e0b494',hood:'#8a6a4a',beard:'#c9a27a',pad:'#e8eef2',body:'#6a4a32',body2:'#3e2a1c',trim:'#d8e4ec',leg:'#3a3a44',boot:'#2a2018',arm:'#6a4a32',glove:'#4a3a2a'},
 frostm:{skin:'#c8d8e4',hood:'#1e3a5e',body:'#2a5a8a',body2:'#16324e',trim:'#bfeaff',leg:'#16324e',boot:'#0e1e30',robe:1,eye:'#9be7ff'},
 chief:{skin:'#eac6a6',hair:'#f2f4f8',hood:'#6a4a7a',body:'#5a3a6a',body2:'#3a2448',trim:'#bfeaff',leg:'#3a2448',boot:'#2a1a30',robe:1},
 huntress:{skin:'#f0c8a2',hair:'#b04a2a',body:'#2f6a5a',body2:'#1d4238',trim:'#f2f4f8',leg:'#3a3a44',boot:'#2a2018'}
});
Object.assign(EYEC,{raider:'#3a5ea8',frostm:'#9be7ff',chief:'#5a3a6a',huntress:'#2f6a5a'});
Object.assign(NPCV,{chief:'elder',huntress:'merchant'});

// ----- Vùng 3 -----
const R2={id:2,vend:1600,arena:[5900,6620],gate:6790,bossX:6400,boss:'yeti',bk:'boss3',
 spawns:[{x:2100,t:['swolf'],n:4,w:200},{x:2600,t:['swolf','raider'],n:4,w:220},{x:3050,t:['raider'],n:5,w:220},{x:3600,t:['raider','frostm'],n:4,w:240},
  {x:4100,t:['frostm','swolf'],n:5,w:240},{x:4600,t:['wisp','raider'],n:4,w:240},{x:5100,t:['wisp','frostm','swolf'],n:5,w:260},{x:5550,t:['raider','frostm','wisp'],n:5,w:240}],
 npcs:[{id:'chief',n:'Bà Trưởng Trấn Ngân',look:'chief',x:820,y:350,face:1},
  {id:'merchant',n:'Thợ săn Hồng Tuyết',look:'huntress',x:1180,y:300,face:-1},
  {id:'smith',n:'Thợ rèn Đông',look:'smith',x:430,y:320,face:1},
  {id:'porter',n:'Người Giữ Cổng',look:'porter',x:260,y:430,face:1}],
 chests:[{id:'n1',x:2250,y:320},{id:'n2',x:2950,y:720},{id:'n3',x:3850,y:290},{id:'n4',x:4700,y:690},{id:'n5',x:5400,y:340},{id:'v1',x:3350,y:760,per:60,seal:1},{id:'v2',x:5200,y:250,per:70,seal:1}],
 well:{x:-9e4,y:0},stone:{x:-9e4,y:0},
 bg:[['bg_snowtown',-196,.12],['bg_tundra',-240,.1],['bg_icepeak',-222,.08]],
 zones:{village:['Trấn Tuyết Ẩn','Trấn cuối phương Bắc · Khu an toàn'],field:['Băng Nguyên Gió Hú','Cấp gợi ý 16–21'],arena:['Đỉnh Băng Vĩnh Cửu','Khu vực trùm · Cấp gợi ý 21+']},
 mini:['Trấn','Băng Nguyên','Cổng'],band:['#d8e4ee','#a8c4da','#6a9ac4','#2a3a6a'],gateN:'Cổng Tinh Tú',
 gc:['#c8d8e6','#e8f0f6','#aabccc','#ffffff'],fl:['#8ad8ff','#bfeaff','#ffffff','#9be7ff'],
 patch:['rgba(120,150,190,.16)','rgba(255,255,255,.3)'],dot:'#9ab4c8',tw:2,leaf:['#ffffff','#ffffff','#dff2ff']};
REGIONS.push(R2);

function mkPat2(){const pat=(w,h,fn)=>{const o=document.createElement('canvas');o.width=w;o.height=h;fn(o.getContext('2d'),w,h);return ctx.createPattern(o,'repeat')};
 return{grass:pat(256,256,(c,w,h)=>{c.fillStyle='#dfe8f0';c.fillRect(0,0,w,h);for(let i=0;i<26;i++){c.fillStyle=hash(i)>.5?'rgba(150,175,205,.28)':'rgba(255,255,255,.55)';c.beginPath();c.ellipse(hash(i+7)*w,hash(i+9)*h,18+hash(i)*36,6+hash(i+2)*8,0,0,7);c.fill()}
   for(let i=0;i<120;i++){c.fillStyle=hash(i+40)>.6?'#ffffff':'#b8c8d8';c.fillRect(hash(i+11)*w,hash(i+22)*h,2,2)}}),
  dirt:pat(256,256,(c,w,h)=>{c.fillStyle='#a9c0d4';c.fillRect(0,0,w,h);for(let i=0;i<50;i++){c.fillStyle=`rgba(${hash(i)>.5?'230,242,250':'110,140,170'},.35)`;c.beginPath();c.ellipse(hash(i+1)*w,hash(i+2)*h,6+hash(i+3)*22,3+hash(i+4)*5,0,0,7);c.fill()}
   c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=1.2;for(let i=0;i<7;i++){let x=hash(i+60)*w,y=hash(i+70)*h;c.beginPath();c.moveTo(x,y);for(let k=0;k<4;k++){x+=(hash(i*9+k)-.5)*30;y+=(hash(i*7+k+3)-.5)*14;c.lineTo(x,y)}c.stroke()}}),
  stone:PAT0?PAT0.stone:PAT.stone}}

// ----- Đạo cụ -----
function buildProps3(){const A=(t,x,y,o={})=>PROPS.push({t,x,y,...o});
 A('fire',980,470,{mid:1});for(const x of [560,760,1200,1420])A('lantern',x,200);A('board',640,200);A('stall',1180,196);
 A('lodge',330,196,{s:1});A('lodge',1020,192,{s:.9});A('lodge',1470,196,{s:.8});
 A('banner',150,198,{col:'#2f5fb3'});A('banner',1560,198,{col:'#2f5fb3'});A('snowman',700,520,{mid:1});
 A('portal',190,500,{mid:0});A('arch',1600,198,{label:'Băng Nguyên Gió Hú'});
 for(let i=0;i<44;i++){const x=1750+i*105+hash(i+5)*70;if(x>ARENA[0]-80)continue;A('spine',x,162+hash(i+1)*18,{v:i,s:.8+hash(i+2)*.5})}
 for(let i=0;i<34;i++){const x=1750+hash(i+300)*(ARENA[0]-1850);const y=TOP+50+hash(i+310)*(BOT-TOP-60);if(y>pathTop(x)-30&&y<pathBot(x)+40)continue;A('btree',x,y,{mid:1,snow:1,s:.85+hash(i+320)*.4,v:i,hp:3,max:3,shake:0,fell:0,fallT:0,dir:1,regrow:0})}
 for(let i=0;i<22;i++)A('rock',1750+hash(i+80)*4300,TOP+30+hash(i+90)*(BOT-TOP-40),{s:.5+hash(i)*.4,mid:1,col:'#8aa0b4'});
 for(let i=0;i<24;i++)A('icec',1750+hash(i+180)*4600,TOP+40+hash(i+190)*(BOT-TOP-60),{s:.5+hash(i+200)*.6,mid:1,v:i});
 A('pillar',3150,196,{s:1,broken:1});A('pillar',4700,198,{s:1,broken:1});
 A('sign',ARENA[0]-140,198,{txt:'Bão tuyết phía trước!'});
 for(let i=0;i<8;i++)A('bones',ARENA[0]+40+i*90+hash(i)*30,TOP+20+hash(i+5)*(BOT-TOP-40),{s:.8+hash(i+1)*.4,mid:1});
 for(let i=0;i<7;i++)A('icespire',ARENA[0]+10+i*125,194,{s:.8+hash(i)*.5,v:i});
 A('gate3',GATE_X,200);
 for(let x=-40;x<WORLD+400;x+=95+hash(x)*90)A('fbush',x,BOT+120+hash(x+2)*10,{s:.8+hash(x+3)*.6,front:1});
 PROPS.sort((a,b)=>a.y-b.y)}
function drawProp3(c,p,t,night){switch(p.t){
 case 'lodge':drawLodge(c,p.x,p.y,p.s,night);return 1;
 case 'fire':drawFire(c,p.x,p.y,t);return 1;
 case 'snowman':drawSnowman(c,p.x,p.y,t);return 1;
 case 'spine':drawSnowPine(c,p.x,p.y,p.s,p.v);return 1;
 case 'icec':drawIceCrystal(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'icespire':drawIceSpire(c,p.x,p.y,p.s,t,p.v);return 1}return drawProp4(c,p,t,night)}
function drawLodge(c,x,y,s,night){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;c.lineJoin='round';
 c.fillStyle='#6a4a32';c.fillRect(-90,-90,180,90);c.strokeRect(-90,-90,180,90);c.strokeStyle='rgba(30,18,10,.5)';c.lineWidth=1.5;for(let i=1;i<6;i++){c.beginPath();c.moveTo(-90,-90+i*15);c.lineTo(90,-90+i*15);c.stroke()}c.strokeStyle=OL;c.lineWidth=2.5;
 c.fillStyle='#3a2418';rr(c,-18,-56,36,56,4);c.fill();c.stroke();
 for(const wx of [-60,44]){c.fillStyle=night?'#ffd27a':'#f2c46a';rr(c,wx,-70,20,20,3);c.fill();c.stroke();if(night){c.save();c.globalCompositeOperation='lighter';glow(c,wx+10,-60,34,'rgba(255,200,110,1)',.6);c.restore()}}
 c.fillStyle='#4a2e1e';c.beginPath();c.moveTo(-108,-86);c.lineTo(0,-170);c.lineTo(108,-86);c.closePath();c.fill();c.stroke();
 c.fillStyle='#f4f8fc';c.beginPath();c.moveTo(-112,-84);c.lineTo(0,-174);c.lineTo(112,-84);c.quadraticCurveTo(80,-78,60,-92);c.quadraticCurveTo(30,-80,0,-96);c.quadraticCurveTo(-30,-80,-60,-92);c.quadraticCurveTo(-84,-78,-112,-84);c.closePath();c.fill();c.stroke();
 c.fillStyle='#5a5a62';c.fillRect(40,-160,18,40);c.strokeRect(40,-160,18,40);c.fillStyle='#f4f8fc';rr(c,37,-166,24,8,4);c.fill();c.stroke();c.restore()}
function drawFire(c,x,y,t){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=2;
 c.fillStyle='#6a7a8a';for(let i=0;i<8;i++){const a=i/8*Math.PI*2;c.beginPath();c.ellipse(Math.cos(a)*34,Math.sin(a)*12,9,6,0,0,7);c.fill();c.stroke()}
 c.fillStyle='#4a2e1e';rr(c,-26,-8,52,9,4);c.fill();c.stroke();
 c.globalCompositeOperation='lighter';glow(c,0,-20,110,'rgba(255,150,60,1)',.35+Math.sin(t*9)*.06);
 for(let i=0;i<3;i++){const f=Math.sin(t*10+i*2)*4;c.fillStyle=['#ff5a1a','#ffa02a','#ffe08a'][i];c.beginPath();c.moveTo(-18+i*6,-4);c.quadraticCurveTo(-14+i*4,-34-f,0,-58+i*14-f);c.quadraticCurveTo(14-i*4,-34+f,18-i*6,-4);c.closePath();c.fill()}
 c.restore()}
function drawSnowman(c,x,y,t){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=2;c.fillStyle='#f4f8fc';
 c.beginPath();c.arc(0,-22,24,0,7);c.fill();c.stroke();c.beginPath();c.arc(0,-60,17,0,7);c.fill();c.stroke();
 c.fillStyle='#1a1a20';c.beginPath();c.arc(-6,-64,2.2,0,7);c.arc(6,-64,2.2,0,7);c.fill();c.fillStyle='#ff8a2a';c.beginPath();c.moveTo(0,-60);c.lineTo(14,-58);c.lineTo(0,-56);c.closePath();c.fill();c.stroke();
 c.fillStyle='#c0392b';rr(c,-16,-48,32,7,3);c.fill();c.stroke();c.strokeStyle='#5a3a22';c.lineWidth=3;c.beginPath();c.moveTo(-20,-30);c.lineTo(-40,-44+Math.sin(t*2)*3);c.moveTo(20,-30);c.lineTo(38,-46);c.stroke();c.restore()}
function drawSnowPine(c,x,y,s,v){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#0e2230';c.lineWidth=2.5;c.lineJoin='round';
 c.fillStyle='#4a3424';c.fillRect(-6,-30,12,30);c.strokeRect(-6,-30,12,30);
 for(let i=0;i<4;i++){const w=62-i*13,yb=-24-i*34;c.fillStyle=i%2?'#2a5a5e':'#22504f';c.beginPath();c.moveTo(-w,yb);c.lineTo(0,yb-58);c.lineTo(w,yb);c.closePath();c.fill();c.stroke();
  c.fillStyle='#f2f8fc';c.beginPath();c.moveTo(-w*.82,yb-6);c.quadraticCurveTo(-w*.4,yb-18,-w*.2,yb-10);c.quadraticCurveTo(0,yb-22,w*.3,yb-10);c.quadraticCurveTo(w*.6,yb-18,w*.82,yb-6);c.lineTo(w*.35,yb-34);c.lineTo(0,yb-58);c.lineTo(-w*.35,yb-34);c.closePath();c.fill()}
 c.restore()}
function drawIceCrystal(c,x,y,s,t,v){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#1a3a5a';c.lineWidth=2;c.lineJoin='round';
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-30,50,'rgba(120,210,255,1)',.25+Math.sin(t*2+v)*.1);c.restore();
 const sh=[[-18,-.35,46],[0,0,70],[16,.3,52],[-6,-.1,34]];for(const [ox,a,h] of sh){c.save();c.translate(ox,0);c.rotate(a);const g=c.createLinearGradient(-10,0,10,0);g.addColorStop(0,'#bfeaff');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#6ab8e8');c.fillStyle=g;
  c.beginPath();c.moveTo(-9,0);c.lineTo(-9,-h*.75);c.lineTo(0,-h);c.lineTo(9,-h*.75);c.lineTo(9,0);c.closePath();c.fill();c.stroke();c.strokeStyle='rgba(255,255,255,.8)';c.beginPath();c.moveTo(-3,-4);c.lineTo(-3,-h*.7);c.stroke();c.strokeStyle='#1a3a5a';c.restore()}
 c.restore()}
function drawIceSpire(c,x,y,s,t,v){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#0e1e3a';c.lineWidth=2.5;
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-120,80,'rgba(110,210,255,1)',.35+Math.sin(t*1.6+v)*.15);c.restore();
 const g=c.createLinearGradient(-26,0,26,0);g.addColorStop(0,'#5a9ad0');g.addColorStop(.5,'#dff6ff');g.addColorStop(1,'#2a5a8a');c.fillStyle=g;
 c.beginPath();c.moveTo(-26,0);c.lineTo(-18,-150);c.lineTo(0,-230);c.lineTo(18,-150);c.lineTo(26,0);c.closePath();c.fill();c.stroke();
 c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.moveTo(-8,-10);c.lineTo(-6,-150);c.lineTo(0,-200);c.lineTo(-2,-10);c.closePath();c.fill();c.restore()}

// ----- Quái: Sói Tuyết (cùng dáng Sói, bộ lông trắng) -----
const drawSnowWolf=(0,eval)('('+drawWolf.toString().replace('function drawWolf','function').replace(/#5c6370/g,'#c8d6e2').replace(/#4a505c/g,'#9fb2c4').replace(/#a2aab6/g,'#ffffff').replace(/#59606c/g,'#b4c6d6').replace(/#3d434e/g,'#7f98ae').replace(/#6b7380/g,'#c4d2de').replace(/#8e96a2/g,'#eef4f8')+')');

function drawWisp(c,f,t,flash){const F=v=>flash?'#fff':v;const bob=Math.sin(t*3+f.home)*6;c.save();c.translate(f.x,f.y-44+bob);c.scale(f.face,1);c.strokeStyle='#123a5a';c.lineWidth=2;
 const ch=f.wind>0;c.save();c.globalCompositeOperation='lighter';glow(c,0,0,ch?90:56,ch?'rgba(170,230,255,1)':'rgba(110,200,255,1)',ch?.7+Math.sin(t*30)*.2:.45);c.restore();
 c.fillStyle=F('rgba(190,235,255,.75)');c.beginPath();c.moveTo(-22,0);c.quadraticCurveTo(-34,30,-14,46+Math.sin(t*5)*6);c.quadraticCurveTo(-6,26,0,34);c.quadraticCurveTo(6,24,16,40+Math.sin(t*5+1)*6);c.quadraticCurveTo(30,20,22,0);c.closePath();c.fill();
 const g=c.createRadialGradient(-6,-8,4,0,0,26);g.addColorStop(0,F('#ffffff'));g.addColorStop(1,F('#7ac8f0'));c.fillStyle=g;c.beginPath();c.arc(0,0,24,0,7);c.fill();c.stroke();
 c.fillStyle=F('#e8f8ff');for(let i=0;i<5;i++){const a=t*1.5+i*1.256;c.save();c.translate(Math.cos(a)*32,Math.sin(a)*14);c.rotate(a);c.beginPath();c.moveTo(0,-7);c.lineTo(4,0);c.lineTo(0,7);c.lineTo(-4,0);c.closePath();c.fill();c.stroke();c.restore()}
 c.fillStyle='#0e2a4a';c.beginPath();c.ellipse(4,-3,3.6,5,0,0,7);c.ellipse(13,-3,3,4.4,0,0,7);c.fill();c.fillStyle='#fff';c.fillRect(4,-6,1.6,1.6);c.fillRect(13,-6,1.4,1.4);
 c.restore();if(ch){c.save();c.globalAlpha=.25+.15*Math.sin(t*20);c.strokeStyle='#bfeaff';c.lineWidth=3;c.setLineDash([10,8]);c.beginPath();c.ellipse(f.x,f.y,120,42,0,0,7);c.stroke();c.restore()}}

function drawYeti(c,f,t,flash){const F=v=>flash?'#fff':v;c.save();c.translate(f.x,f.y);c.scale(f.face,1);c.strokeStyle='#102030';c.lineWidth=2.8;c.lineJoin='round';
 const ph=(f.walk||0)*(f.mode==='charge'?16:7),mv=f.mv||f.mode==='charge',rage=f.phase>=3,open=f.breathT>0||f.wind>0,raise=f.wind>0||f.atkT>0;
 c.rotate(f.mode==='charge'&&!f.cwind?.12:0);
 if(rage||f.enraged){c.save();c.globalCompositeOperation='lighter';glow(c,0,-110,170,'rgba(90,190,255,.6)',.5+Math.sin(t*8)*.2);c.restore()}
 const fur=(x,y,r,col)=>{c.fillStyle=F(col);c.beginPath();for(let i=0;i<14;i++){const a=i/14*Math.PI*2,rr2=r*(i%2?1:.86);c.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2*.9)}c.closePath();c.fill();c.stroke()};
 const leg=(x,a,col)=>{c.save();c.translate(x,-62);c.rotate(a);fur(0,26,22,col);c.fillStyle=F('#5a7088');rr(c,-16,44,34,16,7);c.fill();c.stroke();c.restore()};
 // tay sau
 const arm=(x,y,a,col)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=F(col);c.beginPath();c.ellipse(0,38,20,46,0,0,7);c.fill();c.stroke();c.fillStyle=F('#5a7088');c.beginPath();c.ellipse(0,86,18,14,0,0,7);c.fill();c.stroke();c.fillStyle='#f4f8fc';for(let i=0;i<3;i++){c.beginPath();c.moveTo(-10+i*9,94);c.lineTo(-7+i*9,104);c.lineTo(-3+i*9,94);c.fill()}c.restore()};
 arm(-34,-168,raise?-2.4:mv?Math.sin(ph+3)*.4+.2:.2+Math.sin(t*2)*.05,'#c4d4e2');
 leg(-26,mv?Math.sin(ph)*.45:0,'#c4d4e2');leg(28,mv?Math.sin(ph+3)*.45:0,'#dfe8f0');
 // thân
 const g=c.createRadialGradient(-20,-150,20,0,-120,110);g.addColorStop(0,F('#ffffff'));g.addColorStop(1,F('#b4c6d8'));c.fillStyle=g;
 c.beginPath();for(let i=0;i<22;i++){const a=i/22*Math.PI*2,r=(i%2?1:.9);c.lineTo(Math.cos(a)*74*r,-118+Math.sin(a)*72*r)}c.closePath();c.fill();c.stroke();
 c.fillStyle=F('#8ab0d0');c.beginPath();c.ellipse(16,-100,34,40,0,0,7);c.fill();c.strokeStyle='rgba(16,32,48,.5)';c.lineWidth=2;c.stroke();c.strokeStyle='#102030';c.lineWidth=2.8;
 // băng bám trên vai
 c.fillStyle='#dff6ff';for(let i=0;i<5;i++){const x=-50+i*18;c.beginPath();c.moveTo(x-6,-176+Math.abs(i-2)*6);c.lineTo(x,-200+Math.abs(i-2)*8);c.lineTo(x+6,-176+Math.abs(i-2)*6);c.closePath();c.fill();c.stroke()}
 // đầu
 c.save();c.translate(42,-196);c.rotate(f.wind?-.15:open?-.1:0);
 c.fillStyle='rgba(40,70,100,.25)';c.beginPath();c.arc(-4,6,40,0,7);c.fill();fur(0,0,40,'#f6f9fc');
 const hn=(s)=>{c.fillStyle=F(s>0?'#8a9ab0':'#6a7a90');c.beginPath();c.moveTo(s*10,-30);c.quadraticCurveTo(s*48,-44,s*44,-82);c.quadraticCurveTo(s*34,-52,s*4,-40);c.closePath();c.fill();c.stroke()};hn(-1);
 c.fillStyle=F('#6a90b4');c.beginPath();c.ellipse(14,4,24,22,0,0,7);c.fill();c.stroke();
 c.save();c.rotate(open?.28:0);c.fillStyle='#1a2a44';c.beginPath();c.ellipse(20,18,14,open?10:3,0,0,7);c.fill();if(open){c.fillStyle='#f4f8fc';for(let i=0;i<3;i++){c.beginPath();c.moveTo(10+i*8,10);c.lineTo(13+i*8,17);c.lineTo(16+i*8,10);c.fill()}c.globalCompositeOperation='lighter';glow(c,24,18,30,'rgba(150,220,255,1)',.9)}c.restore();
 c.fillStyle=rage?'#ff4a4a':'#9be7ff';c.beginPath();c.ellipse(8,-6,5,3.4,.1,0,7);c.ellipse(24,-6,4.4,3,.1,0,7);c.fill();c.save();c.globalCompositeOperation='lighter';glow(c,16,-6,18,rage?'rgba(255,80,80,.9)':'rgba(150,230,255,.9)');c.restore();
 c.fillStyle=F('#d8e4ee');c.beginPath();c.moveTo(-6,-14);c.quadraticCurveTo(14,-24,34,-14);c.lineTo(30,-10);c.quadraticCurveTo(14,-16,-4,-9);c.closePath();c.fill();c.stroke();
 hn(1);c.restore();
 arm(54,-160,raise?-2.6+(f.atkT>0?2.2:0):f.breathT>0?-.6:mv?Math.sin(ph)*.4-.1:-.1+Math.sin(t*2+1)*.05,'#eef4f8');
 if(f.stagT>0){c.fillStyle='#ffe14d';for(let i=0;i<3;i++){const a=t*4+i*2.1;c.save();c.translate(44+Math.cos(a)*30,-250+Math.sin(a)*8);c.beginPath();for(let j=0;j<10;j++){const r=j%2?3:7;c.lineTo(Math.cos(j*.628)*r,Math.sin(j*.628)*r)}c.fill();c.restore()}}
 c.restore()}

// ----- Đòn đánh của quái mới (gọi từ foeStrike) -----
function chill(d,txt,col){if(!P||P.dead)return;if(!(P.chillT>0))callout(txt||'Bị đóng băng: chậm',col||'#9be7ff');P.chillT=Math.max(P.chillT||0,d)}
function foeStrike3(f,F){
 if(f.type==='swolf'){f.lunge=.36;f.lhit=0;const ang=Math.atan2(P.y-f.y,P.x-f.x);f.lvx=Math.cos(ang)*600;f.lvy=Math.sin(ang)*600*.6;return 1}
 if(f.type==='frostm'){const a=Math.atan2(P.y-f.y,P.x-f.x),v=360;G.proj.push({k:'frost',x:f.x+f.face*22,y:f.y,z:-52,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:12,life:2.6,max:2.6,a:0,hostile:1,dmg:F.dmg*(f.elite?1.5:1),src:f,hits:new Set(),mul:0});sfx('cast');return 1}
 if(f.type==='wisp'){const x=f.x,y=f.y,dm=F.dmg*(f.elite?1.5:1);tele(x,y,120,.1,()=>{if(!f.dead&&Dd(P,{x,y})<124){hurtP(dm,f);chill(2)}G.shake=Math.max(G.shake,6);ring(x,y,120,'#9be7ff');for(let k=0;k<14;k++)part({x,y,z:-30,vx:rand(-220,220),vz:-rand(40,180),d:.6,s:rand(3,6),col:Math.random()<.5?'#ffffff':'#8ad8ff',add:1});sfx('boom')});return 1}
 return 0}
// tuyết rơi quanh người chơi khi bị chậm
function chillFx(){if(P&&P.chillT>0&&Math.random()<.5)part({x:P.x+rand(-16,16),y:P.y,z:-rand(10,70),vz:-rand(10,40),d:.5,s:rand(2,4),col:'#bfeaff',add:1})}

// ----- Hội thoại Bà Trưởng Trấn -----
function chiefTalk(q){const L={
 town:['Một thợ săn Hạng C bước qua Cổng Hắc Diệu... Lâu lắm rồi mới có người làm được.','Ta là Ngân, trưởng Trấn Tuyết Ẩn. Phía bắc là Băng Nguyên Gió Hú, mỗi năm bão tuyết lại dài thêm một tháng.','Người già trong trấn nói trên đỉnh băng có một con quái thú lông trắng. Nó thức dậy cùng lúc với các Cổng.','Trước hết, đuổi lũ Sói Tuyết khỏi đường mòn giúp ta.'],
 swolf:['Sói Tuyết đi theo bầy. Đừng để bị chặn cả hai phía.'],
 raider:['Bọn cướp này từng là thợ săn như ngươi. Hệ Thống bỏ rơi chúng, và chúng chọn con đường khác.'],
 frostm:['Pháp Sư Sương ném băng làm chậm chân. Bị trúng thì lướt né ngay, đừng đứng chịu đòn.'],
 wisp:['Linh Hồn Băng phát sáng trước khi nổ. Thấy nó sáng rực thì chạy thật xa.'],
 boss3:['Bạch Mao Vương ngự trên Đỉnh Băng Vĩnh Cửu, canh Cổng Tinh Tú.','Hơi thở của nó đóng băng cả không khí. Trúng phải sẽ chậm như sên, hãy giữ khoảng cách.'],
 gate3:['Cổng Tinh Tú đã mở. Hội Thợ Săn sẽ ghi tên ngươi là Hạng B.']}[q]||['Lửa trong trấn luôn ấm cho thợ săn trở về.'];
 return{lines:L,end:()=>{if(q==='town')questProg('town',1)}}}
