'use strict';
// ================= GIAI ĐOẠN 9: ỐC ĐẢO KIM GIỜ & SA MẠC THỜI GIAN =================

Object.assign(FOES,{
 scarab:{n:'Bọ Hung Cát',hp:5400,dmg:156,spd:100,rng:300,cd:2.6,xp:580,gold:[44,60],r:22,lv:55},
 gearling:{n:'Lính Bánh Răng',hp:6200,dmg:162,spd:86,rng:90,cd:2,xp:600,gold:[46,62],r:22,lv:56},
 sandwraith:{n:'Bóng Ma Cát',hp:5000,dmg:158,spd:90,rng:430,cd:2.4,xp:620,gold:[46,64],r:18,lv:57,ranged:1},
 sphinx:{n:'Nhân Sư Đồng',hp:7400,dmg:176,spd:80,rng:320,cd:3,xp:680,gold:[50,68],r:30,lv:58},
 chronos:{n:'Đồng Hồ Vương Ngưng Đọng',hp:250000,dmg:260,spd:96,rng:170,cd:1.1,xp:46000,gold:[7600,9800],r:84,lv:62,boss:1,stag:16000}
});
Object.assign(TITLES,{timebreaker:{n:'Kẻ Phá Ngưng Đọng',d:'+30% máu, +30% sát thương',b:{hpP:.3,dmgP:.3}}});

MAINQ.push(
 {id:'sage',reg:8,n:'Thế giới đứng yên',o:'Gặp Lão Thợ Đồng Hồ ở Ốc Đảo Kim Giờ (E)',need:1,xp:12000,gold:2200},
 {id:'scarab',reg:8,n:'Dưới lớp cát',o:'Hạ Bọ Hung Cát ở Sa Mạc Thời Gian',need:8,xp:14000,gold:2300},
 {id:'gearling',reg:8,n:'Bánh răng nổi loạn',o:'Hạ Lính Bánh Răng',need:10,xp:15000,gold:2400,pot:3},
 {id:'sandwraith',reg:8,n:'Tiếng thì thầm của cát',o:'Hạ Bóng Ma Cát (cát của chúng làm chậm)',need:8,xp:16000,gold:2500},
 {id:'sphinx',reg:8,n:'Câu đố bằng đồng',o:'Hạ Nhân Sư Đồng',need:5,xp:17000,gold:2600},
 {id:'boss9',reg:8,n:'Kẻ giữ thời gian',o:'Hạ Đồng Hồ Vương Ngưng Đọng ở Tháp Đồng Hồ',need:1,xp:40000,gold:10000},
 {id:'gate9',reg:8,n:'Cổng Bánh Răng',o:'Bước tới Cổng Bánh Răng đã mở',need:1,xp:0});
Object.assign(QX,{sage:820,scarab:2100,gearling:3050,sandwraith:3600,sphinx:4600,boss9:6400,gate9:6790});

Object.assign(LOOK,{sage:{skin:'#d8b088',hair:'#e8e4dc',body:'#8a5a2a',body2:'#5a3a1a',trim:'#e0b050',leg:'#5a3a1a',boot:'#3a2414',robe:1}});
Object.assign(EYEC,{sage:'#3a5ea8'});
Object.assign(NPCV,{sage:'elder'});

const R8={id:8,vend:1600,arena:[5900,6620],gate:6790,bossX:6400,boss:'chronos',bk:'boss9',
 spawns:[{x:2100,t:['scarab'],n:4,w:200},{x:2600,t:['scarab','gearling'],n:4,w:220},{x:3050,t:['gearling'],n:5,w:220},{x:3600,t:['gearling','sandwraith'],n:4,w:240},
  {x:4100,t:['sandwraith','scarab'],n:5,w:240},{x:4600,t:['sphinx','gearling'],n:3,w:240},{x:5100,t:['sphinx','sandwraith','scarab'],n:5,w:260},{x:5550,t:['gearling','sandwraith','sphinx'],n:5,w:240}],
 npcs:[{id:'sage',n:'Lão Thợ Đồng Hồ',look:'sage',x:820,y:350,face:1},
  {id:'merchant',n:'Bà Lam',look:'alch',x:1180,y:300,face:-1},
  {id:'smith',n:'Thợ rèn Đồng Thau',look:'smith',x:430,y:320,face:1},
  {id:'porter',n:'Người Giữ Cổng',look:'porter',x:260,y:430,face:1}],
 chests:[{id:'w1',x:2250,y:320},{id:'w2',x:2950,y:720},{id:'w3',x:3850,y:290},{id:'w4',x:4700,y:690},{id:'w5',x:5400,y:340},{id:'x1',x:3350,y:760,per:130,seal:1},{id:'x2',x:5200,y:250,per:140,seal:1}],
 well:{x:-9e4,y:0},stone:{x:-9e4,y:0},
 bg:[['bg_oasis',-196,.12],['bg_timedesert',-240,.1],['bg_clocktower',-222,.08]],
 zones:{village:['Ốc Đảo Kim Giờ','Nơi thời gian ngừng trôi · Khu an toàn'],field:['Sa Mạc Thời Gian','Cấp gợi ý 55–60'],arena:['Tháp Đồng Hồ Ngưng','Khu vực trùm · Cấp gợi ý 60+']},
 mini:['Ốc Đảo','Sa Mạc','Tháp'],band:['#f0d8a0','#e0b060','#b07a3a','#4a2a1a'],gateN:'Cổng Bánh Răng',
 gc:['#d8b878','#e8c888','#c0a060','#fff0c0'],fl:['#ff9a5a','#ffd27a','#e86a8a','#ffffff'],
 patch:['rgba(160,110,50,.18)','rgba(255,240,200,.12)'],dot:'#e0b050',tw:8,leaf:['#ffe8b0','#f0d090','#ffffff'],
 tcol:[['#6a4a2a','#4a8a3a','#8ac05a'],['#6a4a2a','#3a7a3a','#7ab04a']],bcol:'#8a9a4a',mkPat:mkPat9,front:drawDuneFront};
REGIONS.push(R8);

function mkPat9(){const pat=(w,h,fn)=>{const o=document.createElement('canvas');o.width=w;o.height=h;fn(o.getContext('2d'),w,h);return ctx.createPattern(o,'repeat')};
 return{grass:pat(256,256,(c,w,h)=>{c.fillStyle='#e0c080';c.fillRect(0,0,w,h);c.strokeStyle='rgba(170,120,60,.35)';c.lineWidth=2;for(let i=0;i<12;i++){const y=hash(i+60)*h;c.beginPath();c.moveTo(0,y);for(let x=0;x<=w;x+=16)c.lineTo(x,y+Math.sin(x/24+i)*4);c.stroke()}
   for(let i=0;i<40;i++){c.fillStyle=`rgba(${hash(i)>.5?'180,130,70':'255,240,200'},.3)`;c.beginPath();c.ellipse(hash(i+1)*w,hash(i+2)*h,8+hash(i+3)*20,3+hash(i+4)*4,0,0,7);c.fill()}}),
  dirt:pat(256,256,(c,w,h)=>{c.fillStyle='#c8a068';c.fillRect(0,0,w,h);c.strokeStyle='rgba(110,70,30,.45)';c.lineWidth=2;for(let y=0;y<h;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();for(let x=(y/32%2)*32;x<w;x+=64){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+32);c.stroke()}}
   c.fillStyle='rgba(255,230,170,.25)';for(let i=0;i<30;i++)c.fillRect(hash(i)*w,hash(i+9)*h,8,3)}),
  stone:PAT0?PAT0.stone:PAT.stone}}

function buildProps9(){const A=(t,x,y,o={})=>PROPS.push({t,x,y,...o});
 A('fountain',980,470,{mid:1});for(const x of [560,760,1200,1420])A('lantern',x,200);A('board',640,200);A('stall',1180,196);
 A('sandhouse',330,196,{s:1});A('sandhouse',1480,192,{s:.8});A('biggear',1070,540,{mid:1,s:.8,v:1});
 for(const x of [520,1300])A('palm',x,530,{mid:1,s:.9,v:x});
 A('banner',150,198,{col:'#e0b050'});A('banner',1560,198,{col:'#e0b050'});
 A('portal',190,500,{mid:0});A('arch',1600,198,{label:'Sa Mạc Thời Gian'});
 for(let i=0;i<40;i++){const x=1750+i*112+hash(i+5)*70;if(x>ARENA[0]-80)continue;A(hash(i+3)>.5?'clockruin':'biggear',x,162+hash(i+1)*18,{v:i,s:.7+hash(i+2)*.45})}
 for(let i=0;i<28;i++){const x=1750+hash(i+300)*(ARENA[0]-1850);const y=TOP+50+hash(i+310)*(BOT-TOP-60);if(y>pathTop(x)-30&&y<pathBot(x)+40)continue;A('btree',x,y,{mid:1,desert:1,s:.85+hash(i+320)*.4,v:i,hp:3,max:3,shake:0,fell:0,fallT:0,dir:1,regrow:0})}
 for(let i=0;i<18;i++)A('rock',1750+hash(i+80)*4300,TOP+30+hash(i+90)*(BOT-TOP-40),{s:.5+hash(i)*.4,mid:1,col:'#b08a5a'});
 for(let i=0;i<10;i++)A('hourglass',1800+hash(i+400)*4000,TOP+60+hash(i+410)*(BOT-TOP-100),{mid:1,s:.6+hash(i)*.3,v:i});
 A('sign',ARENA[0]-140,198,{txt:'Tích... tắc... dừng.'});
 for(let i=0;i<6;i++)A('pendulum',ARENA[0]+20+i*140,194,{s:.8+hash(i)*.4,v:i});
 A('gate9',GATE_X,200);
 for(let x=-40;x<WORLD+400;x+=95+hash(x)*90)A('fbush',x,BOT+120+hash(x+2)*10,{s:.8+hash(x+3)*.6,front:1});
 PROPS.sort((a,b)=>a.y-b.y)}
function drawProp9(c,p,t,night){switch(p.t){
 case 'sandhouse':drawSandHouse(c,p.x,p.y,p.s);return 1;
 case 'biggear':drawBigGear(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'palm':drawPalm(c,p.x,p.y,p.s,t);return 1;
 case 'clockruin':drawClockRuin(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'hourglass':drawHourglass(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'pendulum':drawPendulum(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'gate9':drawGearGate(c,p.x,p.y,t,!!S.boss9);return 1}return drawProp10(c,p,t,night)}

function gearPath(c,r,n,tooth){c.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n,rr2=i%2?r:r+tooth;c.lineTo(Math.cos(a-.12)*rr2,Math.sin(a-.12)*rr2);c.lineTo(Math.cos(a+.12)*rr2,Math.sin(a+.12)*rr2)}c.closePath()}
function gear(c,x,y,r,rot,col,col2){c.save();c.translate(x,y);c.rotate(rot);c.fillStyle=col;c.strokeStyle=OL;c.lineWidth=2.5;gearPath(c,r,Math.max(6,Math.round(r/7)),r*.18);c.fill();c.stroke();
 c.fillStyle=col2;c.beginPath();c.arc(0,0,r*.62,0,7);c.fill();c.stroke();c.fillStyle=col;for(let i=0;i<4;i++){c.save();c.rotate(i*Math.PI/2);c.fillRect(-r*.08,-r*.6,r*.16,r*.6);c.restore()}
 c.fillStyle='#3a2414';c.beginPath();c.arc(0,0,r*.16,0,7);c.fill();c.stroke();c.restore()}
function drawSandHouse(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;
 c.fillStyle='#e8c890';c.fillRect(-90,-130,180,130);c.strokeRect(-90,-130,180,130);
 c.fillStyle='#f4d8a0';c.beginPath();c.moveTo(-60,-130);c.quadraticCurveTo(-60,-200,0,-210);c.quadraticCurveTo(60,-200,60,-130);c.closePath();c.fill();c.stroke();
 c.fillStyle='#e0b050';c.beginPath();c.arc(0,-214,6,0,7);c.fill();c.stroke();
 c.fillStyle='#5a3a1a';c.beginPath();c.moveTo(-20,0);c.lineTo(-20,-50);c.arc(0,-50,20,Math.PI,0);c.lineTo(20,0);c.closePath();c.fill();c.stroke();
 c.fillStyle='#3a5a8a';for(const wx of [-60,44]){c.beginPath();c.moveTo(wx,-60);c.lineTo(wx,-84);c.arc(wx+8,-84,8,Math.PI,0);c.lineTo(wx+16,-60);c.closePath();c.fill();c.stroke()}
 c.fillStyle='#c86a4a';c.beginPath();c.moveTo(-96,-100);c.lineTo(-40,-100);c.lineTo(-48,-84);c.lineTo(-88,-84);c.closePath();c.fill();c.stroke();
 gear(c,70,-150,22,0,'#c89a3a','#a87a2a');c.restore()}
function drawBigGear(c,x,y,s,t,v){c.save();c.translate(x,y);c.scale(s,s);gear(c,0,-50,56,hash(v)*2,'#c89a3a','#a87a2a');
 c.fillStyle='#e0c080';c.strokeStyle=OL;c.lineWidth=2.5;c.beginPath();c.ellipse(0,0,80,16,0,Math.PI,0);c.lineTo(80,4);c.lineTo(-80,4);c.closePath();c.fill();c.stroke();c.restore()}
function drawPalm(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;c.lineCap='round';
 for(let i=0;i<9;i++){c.fillStyle=i%2?'#8a6a3a':'#a07a44';c.beginPath();c.ellipse(Math.sin(i*.3)*6,-i*16-8,8,9,0,0,7);c.fill();c.stroke()}
 const top=[Math.sin(8*.3)*6,-150];for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.55+Math.sin(t*1.5+i)*.05;c.save();c.translate(top[0],top[1]);c.rotate(a);c.fillStyle=i%2?'#4a8a3a':'#5aa04a';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(30,-20,70,10);c.quadraticCurveTo(34,0,0,6);c.closePath();c.fill();c.stroke();c.restore()}
 c.fillStyle='#6a4a2a';for(const [dx,dy] of [[-6,-146],[6,-144],[0,-140]]){c.beginPath();c.arc(top[0]+dx,dy,5,0,7);c.fill();c.stroke()}c.restore()}
function drawClockRuin(c,x,y,s,t,v){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;c.rotate((hash(v)-.5)*.3);
 c.fillStyle='#d8b878';c.beginPath();c.moveTo(-60,0);c.lineTo(-56,-120);c.lineTo(60,-130);c.lineTo(64,0);c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff6e0';c.beginPath();c.arc(4,-80,40,0,7);c.fill();c.stroke();c.strokeStyle='#5a3a1a';c.lineWidth=2;for(let i=0;i<12;i++){const a=i*Math.PI/6;c.beginPath();c.moveTo(4+Math.cos(a)*32,-80+Math.sin(a)*32);c.lineTo(4+Math.cos(a)*37,-80+Math.sin(a)*37);c.stroke()}
 c.lineWidth=4;c.beginPath();c.moveTo(4,-80);c.lineTo(4+Math.cos(hash(v)*6)*24,-80+Math.sin(hash(v)*6)*24);c.moveTo(4,-80);c.lineTo(4,-108);c.stroke();
 c.strokeStyle='#5a3a1a';c.lineWidth=2;c.beginPath();c.moveTo(-10,-118);c.lineTo(8,-90);c.lineTo(-4,-60);c.stroke();
 c.fillStyle='#e0c080';c.strokeStyle=OL;c.lineWidth=2.5;c.beginPath();c.ellipse(0,0,74,14,0,Math.PI,0);c.lineTo(74,4);c.lineTo(-74,4);c.closePath();c.fill();c.stroke();c.restore()}
function drawHourglass(c,x,y,s,t,v){c.save();c.translate(x,y-30*s+Math.sin(t+v)*5);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-40,50,'rgba(255,210,120,1)',.25);c.restore();
 c.fillStyle='#c89a3a';c.fillRect(-28,-84,56,8);c.strokeRect(-28,-84,56,8);c.fillRect(-28,0,56,8);c.strokeRect(-28,0,56,8);
 c.fillStyle='rgba(220,240,255,.6)';c.beginPath();c.moveTo(-22,-76);c.lineTo(22,-76);c.lineTo(4,-40);c.lineTo(22,0);c.lineTo(-22,0);c.lineTo(-4,-40);c.closePath();c.fill();c.stroke();
 c.fillStyle='#e8c878';c.beginPath();c.moveTo(-14,-66);c.lineTo(14,-66);c.lineTo(3,-44);c.lineTo(-3,-44);c.closePath();c.fill();c.beginPath();c.moveTo(-18,0);c.lineTo(18,0);c.lineTo(0,-16);c.closePath();c.fill();
 for(let i=0;i<4;i++){c.fillRect(-1,-40+i*6,2,2)}c.restore()}
function drawPendulum(c,x,y,s,t,v){c.save();c.translate(x,y-260*s);c.scale(s,s);const a=Math.sin(t*.8+v*.9)*.35;c.rotate(a);c.strokeStyle=OL;c.lineWidth=8;c.beginPath();c.moveTo(0,0);c.lineTo(0,200);c.stroke();c.strokeStyle='#c89a3a';c.lineWidth=5;c.stroke();
 c.fillStyle='#e0b050';c.strokeStyle=OL;c.lineWidth=2.5;c.beginPath();c.arc(0,220,28,0,7);c.fill();c.stroke();c.fillStyle='#fff0c0';c.beginPath();c.arc(-8,212,7,0,7);c.fill();c.restore()}
function drawGearGate(c,x,y,t,open){c.save();c.translate(x,y);
 for(const sd of [-1,1])gear(c,sd*120,-60,46,(open?t:0)*sd,'#c89a3a','#a87a2a');
 c.strokeStyle=OL;c.lineWidth=3;c.fillStyle='#d8b878';c.fillRect(-90,-270,180,30);c.strokeRect(-90,-270,180,30);
 gear(c,0,-280,60,(open?t*.5:0),'#e0b050','#c89a3a');
 c.fillStyle=open?'#fff0c0':'#1a120a';c.beginPath();c.moveTo(-80,0);c.lineTo(-80,-180);c.arc(0,-180,80,Math.PI,0);c.lineTo(80,0);c.closePath();c.fill();c.strokeStyle=OL;c.stroke();
 c.save();c.globalCompositeOperation='lighter';if(open){glow(c,0,-110,170,'rgba(255,220,140,1)',.75)}else{glow(c,0,-110,40,'rgba(255,200,100,1)',.4+Math.sin(t*3)*.15)}c.restore();
 if(!open){c.strokeStyle='#c89a3a';c.lineWidth=4;c.beginPath();c.arc(0,-130,40,0,7);c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(0,-130);c.lineTo(0,-160);c.moveTo(0,-130);c.lineTo(22,-130);c.stroke()}
 c.restore()}

// Vách sa mạc (thay hàng cây)
function duneWall(c,w,h){const W3=[-w,0,w];const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,220,160,0)');g.addColorStop(1,'rgba(220,170,100,.5)');c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let i=0;i<8;i++){const x=i*250+hash(i)*100;for(const ox of W3){const X=x+ox;if(X<-200||X>w+200)continue;const hh=90+hash(i+1)*80;c.fillStyle='#b8946a';c.strokeStyle='#6a4a2a';c.lineWidth=3;c.fillRect(X-24,190-hh,48,hh);c.strokeRect(X-24,190-hh,48,hh);c.fillStyle='#fff0d0';c.beginPath();c.arc(X,190-hh+30,16,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(X,190-hh+30);c.lineTo(X+8,190-hh+22);c.stroke()}}
 for(let i=0;i<10;i++){const x=hash(i+30)*w;for(const ox of W3){const X=x+ox;if(X<-120||X>w+120)continue;c.save();c.globalAlpha=.6;gear(c,X,150+hash(i+31)*40,30+hash(i+32)*30,hash(i)*3,'#a8804a','#8a6a3a');c.restore()}}
 c.fillStyle='rgba(240,200,140,.35)';c.fillRect(0,0,w,h);
 const dune=(y,amp,col,ph)=>{c.fillStyle=col;c.strokeStyle='#8a6a3a';c.lineWidth=2.5;c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=20)c.lineTo(x,y+Math.sin(x/w*Math.PI*6+ph)*amp+Math.sin(x/w*Math.PI*14+ph*2)*amp*.3);c.lineTo(w,h);c.closePath();c.fill();c.stroke()};
 dune(200,18,'#e8c888',0);dune(232,12,'#f0d498',1.7);
 c.fillStyle='#4a8a3a';for(let i=0;i<14;i++){const x=hash(i+70)*w;c.fillRect(x-3,232,6,-16-hash(i)*14);c.fillRect(x-10,222,6,-8);c.fillRect(x+4,226,6,-8)}}
// tiền cảnh: bụi cỏ khô và đá thay dương xỉ
function drawDuneFront(c,x,y,s,v){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#b8946a';c.strokeStyle='#6a4a2a';c.lineWidth=2.5;c.beginPath();c.ellipse(0,-10,46,26,0,Math.PI,0);c.closePath();c.fill();c.stroke();
 c.strokeStyle='#a08a4a';c.lineWidth=3;for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.3+Math.sin(G.t*1.2+v+i)*.05;c.beginPath();c.moveTo(30,-20);c.lineTo(30+Math.cos(a)*40,-20+Math.sin(a)*40);c.stroke()}c.restore()}

// Xương rồng đánh đổ được (thay cây gãy)
function drawCactus(c,p,t){const s=p.s,sh=p.shake>0?Math.sin(t*70)*p.shake*14:0;c.save();c.translate(p.x,p.y);c.strokeStyle=OL;c.lineWidth=2.5;c.lineJoin='round';
 c.fillStyle='rgba(120,80,40,.25)';c.beginPath();c.ellipse(6*s,2,34*s,10*s,0,0,7);c.fill();
 const arm=(sd,y0,h)=>{c.fillStyle='#5a9a4a';c.beginPath();c.moveTo(sd*12*s,-y0*s);c.lineTo(sd*30*s,-y0*s);c.quadraticCurveTo(sd*38*s,-y0*s,sd*38*s,-(y0+8)*s);c.lineTo(sd*38*s,-(y0+h)*s);c.arc(sd*31*s,-(y0+h)*s,7*s,0,Math.PI,true);c.lineTo(sd*24*s,-(y0+10)*s);c.lineTo(sd*12*s,-(y0+10)*s);c.closePath();c.fill();c.stroke()};
 const body=(h,a)=>{c.globalAlpha*=a;arm(-1,40,28);arm(1,56,30);c.fillStyle='#6ab05a';c.beginPath();c.moveTo(-14*s,0);c.lineTo(-14*s,-h);c.arc(0,-h,14*s,Math.PI,0);c.lineTo(14*s,0);c.closePath();c.fill();c.stroke();
  c.strokeStyle='#3a7a2a';c.lineWidth=1.5;for(const dx of [-6,0,6]){c.beginPath();c.moveTo(dx*s,-4);c.lineTo(dx*s,-h-6*s);c.stroke()}c.strokeStyle=OL;c.lineWidth=2.5;
  c.fillStyle='#ff7a9a';for(let i=0;i<3;i++){c.beginPath();c.arc((i-1)*6*s,-h-12*s,4*s,0,7);c.fill();c.stroke()}};
 if(!p.fell){c.translate(sh,0);c.rotate(sh*.004);const behind=P&&!P.hidden&&P.y<p.y-4&&P.y>p.y-150*s&&Math.abs(P.x-p.x)<56*s;body(100*s,behind?.45:1)}
 else{c.fillStyle='#6ab05a';c.fillRect(-14*s,-16*s,28*s,16*s);c.strokeRect(-14*s,-16*s,28*s,16*s);const k=Math.min(1,p.fallT/.8),fa=p.fallT<2?1:Math.max(0,1-(p.fallT-2));
  if(fa>0){c.save();c.globalAlpha*=fa;c.translate(0,-16*s);c.rotate(k*k*1.5*p.dir);c.translate(0,16*s);body(100*s,1);c.restore()}}
 c.restore()}

// ----- Quái -----
function drawScarab(c,f,t,flash){const F=v=>flash?'#fff':v;const bur=f.bur>0;c.save();c.translate(f.x,f.y);c.scale(f.face,1);c.strokeStyle='#1a0e06';c.lineWidth=2.5;
 if(bur){c.fillStyle='#c8a068';c.beginPath();c.ellipse(0,-4,30,10,0,0,7);c.fill();c.stroke();c.restore();return}
 const ph=(f.walk||0)*16;for(let i=0;i<3;i++)for(const sd of [-1,1]){c.save();c.translate(-10+i*12,-12);c.rotate(sd*.6+(f.mv?Math.sin(ph+i*2)*.4:0));c.strokeStyle='#1a0e06';c.lineWidth=5;c.beginPath();c.moveTo(0,0);c.lineTo(sd*5,14);c.stroke();c.restore()}
 const g=c.createLinearGradient(0,-44,0,-8);g.addColorStop(0,F('#3aa0a0'));g.addColorStop(1,F('#1a4a6a'));c.fillStyle=g;c.beginPath();c.ellipse(-4,-24,28,18,0,0,7);c.fill();c.stroke();
 c.strokeStyle='#ffd27a';c.lineWidth=2;c.beginPath();c.moveTo(-4,-42);c.lineTo(-4,-6);c.stroke();c.strokeStyle='#1a0e06';c.lineWidth=2.5;c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.ellipse(-14,-32,9,4,-.3,0,7);c.fill();
 c.fillStyle=F('#c89a3a');c.beginPath();c.ellipse(24,-20,11,10,0,0,7);c.fill();c.stroke();for(let i=0;i<4;i++){c.beginPath();c.moveTo(30,-28+i*4);c.lineTo(38,-32+i*4);c.stroke()}
 c.fillStyle='#ff5a3a';c.beginPath();c.arc(28,-22,2.4,0,7);c.fill();c.restore()}
function drawGearling(c,f,t,flash){const F=v=>flash?'#fff':v;c.save();c.translate(f.x,f.y);c.scale(f.face,1);c.strokeStyle=OL;c.lineWidth=2.5;const ph=(f.walk||0)*10,spin=f.wind>0||f.atkT>0;
 for(const sd of [-1,1]){c.save();c.translate(sd*10,-24);c.rotate(f.mv?Math.sin(ph+(sd>0?0:3))*.4:0);c.fillStyle=F('#8a6a3a');c.fillRect(-4,0,8,22);c.strokeRect(-4,0,8,22);c.fillStyle=F('#5a3a1a');c.fillRect(-7,20,14,6);c.strokeRect(-7,20,14,6);c.restore()}
 c.fillStyle=F('#c89a3a');rr(c,-20,-70,40,46,6);c.fill();c.stroke();gear(c,0,-48,14,t*(spin?12:2),F('#e0b050'),F('#a87a2a'));
 for(const sd of [-1,1]){c.save();c.translate(sd*22,-62);c.rotate(spin?t*14*sd:(sd*.3));c.fillStyle=F('#8a6a3a');c.fillRect(-4,0,8,24);c.strokeRect(-4,0,8,24);gear(c,0,28,9,t*6,F('#e0b050'),F('#a87a2a'));c.restore()}
 c.fillStyle=F('#d8b878');rr(c,-14,-94,28,24,5);c.fill();c.stroke();c.fillStyle='#120a04';c.fillRect(-8,-86,16,6);c.save();c.globalCompositeOperation='lighter';glow(c,4,-83,10,'rgba(255,180,60,1)',.8);c.restore();
 c.strokeStyle=OL;c.lineWidth=2;c.beginPath();c.moveTo(0,-94);c.lineTo(0,-104);c.stroke();c.fillStyle='#ff7a3a';c.beginPath();c.arc(0,-106,3,0,7);c.fill();c.stroke();
 if(spin){c.save();c.globalAlpha=.25;c.strokeStyle='#ffd27a';c.lineWidth=3;c.setLineDash([8,8]);c.beginPath();c.ellipse(0,0,90,32,0,0,7);c.stroke();c.restore()}
 c.restore()}
function drawSandWraith(c,f,t,flash){const F=v=>flash?'#fff':v;const bob=Math.sin(t*2.4+f.home)*7;c.save();c.translate(f.x,f.y);c.fillStyle='rgba(120,80,40,.25)';c.beginPath();c.ellipse(0,0,22,6,0,0,7);c.fill();
 c.translate(0,bob);c.scale(f.face,1);c.strokeStyle='#4a2a0a';c.lineWidth=2.5;
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-70,50,'rgba(255,200,100,1)',f.wind>0?.5:.25);c.restore();
 c.fillStyle=F('#d8b070');c.beginPath();c.moveTo(-20,-100);c.quadraticCurveTo(-30,-50,-14,-20);for(let i=0;i<5;i++)c.quadraticCurveTo(-10+i*6+Math.sin(t*6+i)*3,-6,-6+i*6,-20);c.quadraticCurveTo(30,-50,20,-100);c.quadraticCurveTo(0,-124,-20,-100);c.closePath();c.fill();c.stroke();
 c.fillStyle=F('#b08a4a');c.beginPath();c.moveTo(-22,-96);c.quadraticCurveTo(0,-136,24,-96);c.quadraticCurveTo(10,-110,-22,-96);c.closePath();c.fill();c.stroke();
 c.fillStyle='#1a0e06';c.beginPath();c.ellipse(6,-90,14,12,0,0,7);c.fill();c.fillStyle='#ffd27a';c.beginPath();c.arc(2,-92,2.5,0,7);c.arc(11,-92,2.5,0,7);c.fill();
 c.fillStyle='rgba(230,200,140,.7)';for(let i=0;i<6;i++){const k=(t*.8+i/6)%1;c.beginPath();c.arc(-20+hash(i)*40,-20-k*90,2,0,7);c.fill()}
 c.restore()}
function drawSphinx(c,f,t,flash){const F=v=>flash?'#fff':v;c.save();c.translate(f.x,f.y);c.scale(f.face,1);c.strokeStyle=OL;c.lineWidth=2.6;c.lineJoin='round';const ph=(f.walk||0)*8,mv=f.mv||f.lunge>0;
 for(const [lx,o] of [[-30,0],[-14,3],[18,1.5],[34,4.5]]){c.save();c.translate(lx,-30);c.rotate(mv?Math.sin(ph+o)*.4:0);c.fillStyle=F('#b0884a');c.fillRect(-6,0,12,30);c.strokeRect(-6,0,12,30);c.restore()}
 const g=c.createLinearGradient(0,-70,0,-24);g.addColorStop(0,F('#d8b070'));g.addColorStop(1,F('#a07a40'));c.fillStyle=g;c.beginPath();c.ellipse(0,-46,50,24,0,0,7);c.fill();c.stroke();
 c.strokeStyle=OL;c.lineWidth=7;c.beginPath();c.moveTo(-46,-50);c.quadraticCurveTo(-70,-60,-66,-84);c.stroke();c.strokeStyle=F('#c89a5a');c.lineWidth=4;c.stroke();c.strokeStyle=OL;c.lineWidth=2.6;
 c.fillStyle=F('#e0c080');c.beginPath();c.moveTo(24,-60);c.lineTo(28,-110);c.lineTo(66,-110);c.lineTo(70,-60);c.closePath();c.fill();c.stroke();
 c.fillStyle=F('#3a6ab0');for(let i=0;i<4;i++){c.fillRect(24+i*0,-104+i*12,6,6);c.fillRect(64,-104+i*12,6,6)}
 c.fillStyle=F('#d8b070');c.beginPath();c.arc(48,-96,16,0,7);c.fill();c.stroke();
 c.fillStyle='#1a0e06';c.fillRect(48,-100,10,3);c.save();c.globalCompositeOperation='lighter';glow(c,54,-98,9,f.wind>0||f.lunge>0?'rgba(255,90,40,1)':'rgba(120,200,255,1)',.9);c.restore();
 c.fillStyle=F('#3a6ab0');c.beginPath();c.moveTo(32,-112);c.lineTo(64,-112);c.lineTo(48,-128);c.closePath();c.fill();c.stroke();
 c.restore()}
function drawChronos(c,f,t,flash){const F=v=>flash?'#fff':v;c.save();c.translate(f.x,f.y);c.scale(f.face,1);c.strokeStyle='#1a0e06';c.lineWidth=2.8;c.lineJoin='round';c.lineCap='round';
 const rage=f.phase>=3||f.enraged,spray=f.breathT>0,raise=f.wind>0||f.atkT>0,ph=(f.walk||0)*5;
 c.rotate(f.mode==='charge'&&!f.cwind?.1:0);
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-160,190,rage?'rgba(255,90,60,.5)':'rgba(255,210,120,.45)',.35+Math.sin(t*2.5)*.08);c.restore();
 for(const sd of [-1,1]){c.save();c.translate(sd*36,-70);c.rotate(f.mv?Math.sin(ph+(sd>0?0:3))*.3:0);c.fillStyle=F('#8a6a3a');rr(c,-16,0,32,64,6);c.fill();c.stroke();c.fillStyle=F('#5a3a1a');rr(c,-22,58,44,14,4);c.fill();c.stroke();c.restore()}
 const g=c.createLinearGradient(-80,0,80,0);g.addColorStop(0,F('#a87a2a'));g.addColorStop(.5,F('#e0b050'));g.addColorStop(1,F('#8a6a2a'));c.fillStyle=g;rr(c,-70,-190,140,124,18);c.fill();c.stroke();
 gear(c,-40,-110,20,t*(rage?4:1.5),F('#c89a3a'),F('#8a6a2a'));gear(c,30,-100,26,-t*(rage?3:1),F('#c89a3a'),F('#8a6a2a'));
 c.fillStyle='#2a1a0a';c.beginPath();c.arc(0,-150,16,0,7);c.fill();c.save();c.globalCompositeOperation='lighter';glow(c,0,-150,24,spray?'rgba(255,230,140,1)':'rgba(255,180,80,1)',.8);c.restore();
 // mặt đồng hồ
 c.fillStyle=F('#fff6e0');c.beginPath();c.arc(10,-250,62,0,7);c.fill();c.stroke();c.strokeStyle='#c89a3a';c.lineWidth=8;c.beginPath();c.arc(10,-250,62,0,7);c.stroke();c.strokeStyle='#1a0e06';c.lineWidth=2;c.beginPath();c.arc(10,-250,66,0,7);c.stroke();
 for(let i=0;i<12;i++){const a=i*Math.PI/6;c.lineWidth=i%3?2:4;c.beginPath();c.moveTo(10+Math.cos(a)*48,-250+Math.sin(a)*48);c.lineTo(10+Math.cos(a)*56,-250+Math.sin(a)*56);c.stroke()}
 const hs=rage?t*3:t*.4;c.lineWidth=6;c.beginPath();c.moveTo(10,-250);c.lineTo(10+Math.cos(hs-1.57)*30,-250+Math.sin(hs-1.57)*30);c.stroke();c.lineWidth=4;c.beginPath();c.moveTo(10,-250);c.lineTo(10+Math.cos(hs*12-1.57)*46,-250+Math.sin(hs*12-1.57)*46);c.stroke();
 c.fillStyle='#c89a3a';c.beginPath();c.arc(10,-250,7,0,7);c.fill();c.stroke();
 c.fillStyle=rage?'#ff5a3a':'#3a6ab0';c.beginPath();c.ellipse(-8,-270,6,8,0,0,7);c.ellipse(30,-270,6,8,0,0,7);c.fill();
 c.strokeStyle='#1a0e06';c.lineWidth=2;c.beginPath();c.moveTo(-30,-212);c.lineTo(-20,-200);c.moveTo(40,-300);c.lineTo(50,-286);c.stroke();
 gear(c,-50,-310,22,t,F('#c89a3a'),F('#8a6a2a'));gear(c,70,-300,16,-t*1.4,F('#c89a3a'),F('#8a6a2a'));
 // tay kim giờ
 const arm=(x,a,len)=>{c.save();c.translate(x,-170);c.rotate(a);c.fillStyle=F('#8a6a3a');rr(c,-10,0,20,60,6);c.fill();c.stroke();c.translate(0,60);c.fillStyle=F('#2a1a0a');c.beginPath();c.moveTo(-6,0);c.lineTo(0,len);c.lineTo(6,0);c.closePath();c.fill();c.stroke();c.restore()};
 arm(-76,raise?.5:.2+Math.sin(t)*.05,70);arm(78,raise?-2.4:-.3-Math.sin(t)*.05,90);
 if(f.stagT>0){c.fillStyle='#ffe14d';for(let i=0;i<3;i++){const a=t*4+i*2.1;c.save();c.translate(10+Math.cos(a)*40,-340+Math.sin(a)*8);c.beginPath();for(let j=0;j<10;j++){const r=j%2?3:7;c.lineTo(Math.cos(j*.628)*r,Math.sin(j*.628)*r)}c.fill();c.restore()}}
 c.restore()}

function foeStrike9(f,F){const dm=F.dmg*(f.elite?1.5:1);
 if(f.type==='sandwraith'){const a=Math.atan2(P.y-f.y,P.x-f.x),v=300;G.proj.push({k:'sand',x:f.x+f.face*16,y:f.y,z:-70,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:13,life:3,max:3,a:0,hostile:1,dmg:dm,src:f,hits:new Set(),mul:0});sfx('cast');return 1}
 if(f.type==='scarab'){f.bur=.9;const x=P.x,y=P.y;dust(f.x,f.y);tele(x,y,64,.8,()=>{if(f.dead)return;f.x=clamp(x,VEND+40,ARENA[1]-40);f.y=y;f.bur=0;if(Dd(P,{x,y})<68)hurtP(dm,f);dustRing(x,y);G.shake=Math.max(G.shake,5);sfx('boom')});return 1}
 if(f.type==='gearling'){const x=f.x,y=f.y;tele(x,y,92,.3,()=>{if(!f.dead&&Dd(P,{x,y})<96){hurtP(dm,f);push(Math.sign(P.x-x||1)*80)}ring(x,y,92,'#ffd27a');for(let k=0;k<10;k++)part({x,y,z:-40,vx:rand(-220,220),vz:-rand(30,160),d:.5,s:rand(2,4),col:'#ffd27a',add:1});sfx('hit')});return 1}
 if(f.type==='sphinx'){const s=Math.sign(P.x-f.x)||1;f.face=s;f.lunge=.5;f.lhit=0;const ang=Math.atan2(P.y-f.y,P.x-f.x);f.lvx=Math.cos(ang)*560;f.lvy=Math.sin(ang)*560*.6;dust(f.x,f.y);sfx('roar');return 1}
 return 0}

function sageTalk(q){const L={
 sage:['Hửm? Có người bước ra từ Cổng Thiên Khung... Kim đồng hồ của ta vừa nhúc nhích lần đầu sau một nghìn năm!','Ta là thợ đồng hồ của Ốc Đảo Kim Giờ. Thế giới này ngừng trôi kể từ ngày Đồng Hồ Vương ngủ quên trên tháp.','Không, không phải ngủ quên... có thứ gì đó đã hút mất thời gian của nó. Từ một khe nứt đen sau tháp.','Trước hết, lũ Bọ Hung Cát. Chúng lặn xuống cát rồi trồi lên ngay dưới chân ngươi. Thấy vòng cát xoáy thì chạy đi.'],
 scarab:['Bọ Hung Cát lặn xuống rồi trồi lên dưới chân ngươi. Thấy vòng cát xoáy thì tránh ra.'],
 gearling:['Lính Bánh Răng quay tít tay trước khi đánh. Lùi ra khỏi vòng quay của chúng.'],
 sandwraith:['Cát của Bóng Ma Cát bám vào chân, làm ngươi chậm lại.'],
 sphinx:['Nhân Sư Đồng lao rất mạnh. Thấy mắt nó đỏ lên thì né sang bên.'],
 boss9:['Đồng Hồ Vương ở trên tháp. Kim giờ của nó rơi xuống làm thời gian quanh ngươi chậm lại, bão cát thì đẩy ngươi văng ra.','Đánh thức nó đi. Thế giới này đã đứng yên quá lâu rồi.'],
 gate9:['Cổng Bánh Răng đã mở. Phía sau... là khe nứt đen. Cẩn thận, người trẻ.']}[q]||['Tích tắc, tích tắc. Nghe hay không?'];
 return{lines:L,end:()=>{if(q==='sage')questProg('sage',1)}}}
