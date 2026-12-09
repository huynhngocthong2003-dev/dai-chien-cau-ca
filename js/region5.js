'use strict';
// ================= GIAI ĐOẠN 5: THÁNH ĐƯỜNG BÌNH MINH & ĐỒI NHẬP NHOẠNG =================

// ----- Quái mới -----
Object.assign(FOES,{
 shade:{n:'Bóng Ma Đêm',hp:1700,dmg:78,spd:150,rng:170,cd:2,xp:200,gold:[18,26],r:18,lv:29},
 dknight:{n:'Kỵ Sĩ Đêm',hp:2300,dmg:88,spd:92,rng:64,cd:1.3,xp:230,gold:[20,30],r:17,lv:30},
 hexer:{n:'Phù Thủy Bóng',hp:1700,dmg:80,spd:72,rng:420,cd:2.5,xp:240,gold:[21,31],r:16,lv:31,ranged:1},
 eclipse:{n:'Mắt Nhật Thực',hp:2000,dmg:96,spd:70,rng:380,cd:3.2,xp:260,gold:[24,34],r:24,lv:32},
 nightking:{n:'Vua Bóng Đêm',hp:80000,dmg:140,spd:110,rng:150,cd:1.2,xp:12000,gold:[2400,3200],r:78,lv:35,boss:1,stag:7000}
});
Object.assign(TITLES,{dawnbringer:{n:'Người Mang Bình Minh',d:'+16% máu, +15% sát thương',b:{hpP:.16,dmgP:.15}}});

// ----- Nhiệm vụ giai đoạn 5 -----
MAINQ.push(
 {id:'oracle',reg:4,n:'Giọng nói của bình minh',o:'Gặp Nữ Tư Tế Hạ ở Thánh Đường Bình Minh (E)',need:1,xp:3000,gold:700},
 {id:'shade',reg:4,n:'Bóng tối biết đi',o:'Hạ Bóng Ma Đêm ở Đồi Nhập Nhoạng',need:8,xp:4000,gold:750},
 {id:'dknight',reg:4,n:'Đội cận vệ của đêm',o:'Hạ Kỵ Sĩ Đêm',need:10,xp:4500,gold:820,pot:3},
 {id:'hexer',reg:4,n:'Lời nguyền trói chân',o:'Hạ Phù Thủy Bóng (trúng bùa sẽ bị trói tại chỗ)',need:8,xp:5000,gold:900},
 {id:'eclipse',reg:4,n:'Con mắt nuốt mặt trời',o:'Hạ Mắt Nhật Thực (né tia sáng của nó)',need:5,xp:5500,gold:950},
 {id:'boss5',reg:4,n:'Ngai của đêm vĩnh hằng',o:'Hạ Vua Bóng Đêm ở Ngai Đêm',need:1,xp:12000,gold:3000},
 {id:'gate5',reg:4,n:'Mặt trời mọc',o:'Bước tới Cổng Mặt Trời đã mở',need:1,xp:0});
Object.assign(QX,{oracle:820,shade:2100,dknight:3050,hexer:3600,eclipse:4600,boss5:6400,gate5:6790});

// ----- Diện mạo -----
Object.assign(LOOK,{
 dknight:{skin:'#b8a0c0',helm:'#2a1a2e',pad:'#2a1a2e',body:'#3a2440',body2:'#1e1024',trim:'#ff6a9a',leg:'#1e1024',boot:'#120814',arm:'#3a2440',glove:'#1e1024',cape:'#5a1a3a'},
 hexer:{skin:'#d0b8d8',hood:'#3a0e3a',body:'#5a1a5a',body2:'#30082e',trim:'#e0a0ff',leg:'#30082e',boot:'#1a041a',robe:1,eye:'#e0a0ff'},
 oracle:{skin:'#f4d0b0',hair:'#f2e2b0',body:'#f4f0e6',body2:'#d8ccb0',trim:'#ffd27a',leg:'#d8ccb0',boot:'#a88a50',robe:1}
});
Object.assign(EYEC,{dknight:'#ff6a9a',hexer:'#e0a0ff',oracle:'#c08a3a'});
Object.assign(NPCV,{oracle:'merchant'});

// ----- Vùng 5 -----
const R4={id:4,vend:1600,arena:[5900,6620],gate:6790,bossX:6400,boss:'nightking',bk:'boss5',
 spawns:[{x:2100,t:['shade'],n:4,w:200},{x:2600,t:['shade','dknight'],n:4,w:220},{x:3050,t:['dknight'],n:5,w:220},{x:3600,t:['dknight','hexer'],n:4,w:240},
  {x:4100,t:['hexer','shade'],n:5,w:240},{x:4600,t:['eclipse','dknight'],n:3,w:240},{x:5100,t:['eclipse','hexer','shade'],n:5,w:260},{x:5550,t:['dknight','hexer','eclipse'],n:5,w:240}],
 npcs:[{id:'oracle',n:'Nữ Tư Tế Hạ',look:'oracle',x:820,y:350,face:1},
  {id:'merchant',n:'Bà Lam',look:'alch',x:1180,y:300,face:-1},
  {id:'smith',n:'Thợ rèn Nhật Quang',look:'smith',x:430,y:320,face:1},
  {id:'porter',n:'Người Giữ Cổng',look:'porter',x:260,y:430,face:1}],
 chests:[{id:'h1',x:2250,y:320},{id:'h2',x:2950,y:720},{id:'h3',x:3850,y:290},{id:'h4',x:4700,y:690},{id:'h5',x:5400,y:340},{id:'k1',x:3350,y:760,per:90,seal:1},{id:'k2',x:5200,y:250,per:100,seal:1}],
 well:{x:-9e4,y:0},stone:{x:-9e4,y:0},
 bg:[['bg_sanctum',-196,.12],['bg_twilight',-240,.1],['bg_throne',-222,.08]],
 zones:{village:['Thánh Đường Bình Minh','Nơi Hệ Thống lên tiếng · Khu an toàn'],field:['Đồi Nhập Nhoạng','Cấp gợi ý 29–34'],arena:['Ngai Đêm','Khu vực trùm · Cấp gợi ý 34+']},
 mini:['Thánh Đường','Đồi','Ngai'],band:['#f2e2b0','#8a4a7a','#4a1a5a','#1a0a20'],gateN:'Cổng Mặt Trời',
 gc:['#8a5a7a','#b07a9a','#6a3a5e','#ffd0e0'],fl:['#ffd27a','#ff9ac0','#ffffff','#e0a0ff'],
 patch:['rgba(30,5,40,.25)','rgba(255,190,140,.10)'],dot:'#a8708e',tw:4,leaf:['#ffb0c8','#ffd27a','#ffb0c8','#8a3ab0'],
 tcol:[['#6a2a5a','#a8457e','#ffb0c8'],['#5a2250','#8a3a6e','#e890b8']],bcol:'#7a3a6a',mkPat:mkPat5};
REGIONS.push(R4);

function mkPat5(){const pat=(w,h,fn)=>{const o=document.createElement('canvas');o.width=w;o.height=h;fn(o.getContext('2d'),w,h);return ctx.createPattern(o,'repeat')};
 return{grass:pat(256,256,(c,w,h)=>{c.fillStyle='#6a3e5e';c.fillRect(0,0,w,h);for(let i=0;i<150;i++){const x=hash(i)*w,y=hash(i+500)*h;c.strokeStyle=hash(i+9)>.5?'#8a5a7a':'#a8789a';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x+(hash(i+3)-.5)*4,y-5-hash(i+4)*5);c.stroke()}
   for(let i=0;i<18;i++){c.fillStyle='rgba(30,5,40,.3)';c.beginPath();c.ellipse(hash(i+77)*w,hash(i+88)*h,20+hash(i)*30,8,0,0,7);c.fill()}
   for(let i=0;i<16;i++){c.fillStyle=hash(i+3)>.5?'#ffb0c8':'#ffd27a';c.beginPath();c.ellipse(hash(i+300)*w,hash(i+310)*h,2.4,1.4,hash(i)*3,0,7);c.fill()}}),
  dirt:pat(256,256,(c,w,h)=>{c.fillStyle='#d8c8b8';c.fillRect(0,0,w,h);for(let i=0;i<40;i++){c.fillStyle=`rgba(${hash(i)>.5?'120,90,110':'255,245,230'},.3)`;c.beginPath();c.ellipse(hash(i+1)*w,hash(i+2)*h,6+hash(i+3)*24,3+hash(i+4)*6,0,0,7);c.fill()}
   c.strokeStyle='rgba(120,90,110,.35)';c.lineWidth=1.5;for(let x=0;x<w;x+=64){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}for(let y=0;y<h;y+=64){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}}),
  stone:PAT0?PAT0.stone:PAT.stone}}

// ----- Đạo cụ -----
function buildProps5(){const A=(t,x,y,o={})=>PROPS.push({t,x,y,...o});
 A('fountain',980,470,{mid:1});for(const x of [560,760,1200,1420])A('lantern',x,200);A('board',640,200);A('stall',1180,196);
 A('shrine',330,196,{s:1});A('shrine',1470,192,{s:.8});A('sunstatue',1050,198,{s:1});
 A('banner',150,198,{col:'#e0b040'});A('banner',1560,198,{col:'#e0b040'});
 for(const x of [520,700,1300])A('blossom',x,520,{mid:1,s:.9,v:x});
 A('portal',190,500,{mid:0});A('arch',1600,198,{label:'Đồi Nhập Nhoạng'});
 for(let i=0;i<40;i++){const x=1750+i*112+hash(i+5)*70;if(x>ARENA[0]-80)continue;A(hash(i+3)>.35?'tree':'bush',x,162+hash(i+1)*18,{v:i,s:.75+hash(i+2)*.45})}
 for(let i=0;i<32;i++){const x=1750+hash(i+300)*(ARENA[0]-1850);const y=TOP+50+hash(i+310)*(BOT-TOP-60);if(y>pathTop(x)-30&&y<pathBot(x)+40)continue;A('btree',x,y,{mid:1,dusk:1,s:.85+hash(i+320)*.4,v:i,hp:3,max:3,shake:0,fell:0,fallT:0,dir:1,regrow:0})}
 for(let i=0;i<18;i++)A('rock',1750+hash(i+80)*4300,TOP+30+hash(i+90)*(BOT-TOP-40),{s:.5+hash(i)*.4,mid:1,col:'#6a4a62'});
 for(let i=0;i<16;i++)A('mist',1800+hash(i+400)*4100,TOP+60+hash(i+410)*(BOT-TOP-100),{s:.8+hash(i+420)*.6,v:i});
 A('pillar',3150,196,{s:1,broken:1});A('pillar',3250,192,{s:.9,broken:1});A('pillar',4700,198,{s:1,broken:1});
 A('sign',ARENA[0]-140,198,{txt:'Đêm không bao giờ tàn...'});
 for(let i=0;i<6;i++)A('nspire',ARENA[0]+20+i*140,194,{s:.8+hash(i)*.5,v:i});
 A('gate5',GATE_X,200);
 for(let x=-40;x<WORLD+400;x+=95+hash(x)*90)A('fbush',x,BOT+120+hash(x+2)*10,{s:.8+hash(x+3)*.6,front:1});
 PROPS.sort((a,b)=>a.y-b.y)}
function drawProp5(c,p,t,night){switch(p.t){
 case 'shrine':drawShrine(c,p.x,p.y,p.s,t);return 1;
 case 'sunstatue':drawSunStatue(c,p.x,p.y,p.s,t);return 1;
 case 'blossom':drawBlossom(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'mist':drawMist(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'nspire':drawNightSpire(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'gate5':drawSunGate(c,p.x,p.y,t,!!S.boss5);return 1}return drawProp6(c,p,t,night)}
function drawShrine(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;c.lineJoin='round';
 c.fillStyle='#f4f0e6';for(const px of [-70,-30,30,70]){c.fillRect(px-8,-110,16,110);c.strokeRect(px-8,-110,16,110)}
 c.fillStyle='#e8dcc0';c.fillRect(-90,-122,180,14);c.strokeRect(-90,-122,180,14);c.fillStyle='#ffd27a';c.beginPath();c.moveTo(-96,-122);c.lineTo(0,-170);c.lineTo(96,-122);c.closePath();c.fill();c.stroke();
 c.fillStyle='#f4f0e6';c.beginPath();c.arc(0,-150,12,0,7);c.fill();c.stroke();c.save();c.globalCompositeOperation='lighter';glow(c,0,-60,60,'rgba(255,220,150,1)',.3+Math.sin(t*2)*.08);c.restore();c.restore()}
function drawSunStatue(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;
 c.fillStyle='#d8ccb0';rr(c,-30,-30,60,30,4);c.fill();c.stroke();
 c.fillStyle='#f4f0e6';c.beginPath();c.moveTo(-18,-30);c.quadraticCurveTo(-24,-90,-8,-110);c.lineTo(8,-110);c.quadraticCurveTo(24,-90,18,-30);c.closePath();c.fill();c.stroke();
 c.beginPath();c.arc(0,-122,13,0,7);c.fill();c.stroke();
 c.save();c.translate(0,-150);c.rotate(t*.3);c.globalCompositeOperation='lighter';glow(c,0,0,46,'rgba(255,210,120,1)',.55);c.restore();
 c.fillStyle='#ffd27a';c.beginPath();c.arc(0,-150,14,0,7);c.fill();c.stroke();for(let i=0;i<8;i++){const a=i/8*Math.PI*2+t*.3;c.beginPath();c.moveTo(Math.cos(a)*18,-150+Math.sin(a)*18);c.lineTo(Math.cos(a)*28,-150+Math.sin(a)*28);c.stroke()}
 c.restore()}
function drawBlossom(c,x,y,s,t,v){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2;
 c.fillStyle='#5a3a2a';c.beginPath();c.moveTo(-7,0);c.lineTo(-4,-60);c.lineTo(5,-60);c.lineTo(8,0);c.closePath();c.fill();c.stroke();
 const sw=Math.sin(t*1.2+v)*2;for(const [bx,by,r] of [[-26,-70,24],[24,-72,24],[0,-96,30]]){c.fillStyle='#ff9ac0';c.beginPath();c.arc(bx+sw,by,r,0,7);c.fill();c.stroke()}
 for(const [bx,by,r] of [[-26,-70,24],[24,-72,24],[0,-96,30]]){c.fillStyle='#ffd0e0';c.beginPath();c.arc(bx+sw-5,by-6,r*.55,0,7);c.fill()}c.restore()}
function drawMist(c,x,y,s,t,v){c.save();c.translate(x+Math.sin(t*.4+v)*20,y);c.scale(s,s*.4);c.globalAlpha*=.5;const g=c.createRadialGradient(0,0,10,0,0,110);g.addColorStop(0,'rgba(40,10,60,.7)');g.addColorStop(1,'rgba(40,10,60,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,110,0,7);c.fill();c.restore()}
function drawNightSpire(c,x,y,s,t,v){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#05020a';c.lineWidth=2.5;
 c.fillStyle='#1a0a22';c.beginPath();c.moveTo(-24,0);c.lineTo(-12,-150);c.lineTo(0,-210);c.lineTo(12,-150);c.lineTo(24,0);c.closePath();c.fill();c.stroke();
 c.save();c.globalCompositeOperation='lighter';const a=.5+Math.sin(t*2+v)*.3;glow(c,0,-130,40,'rgba(170,60,230,1)',a*.6);c.strokeStyle=`rgba(220,140,255,${a})`;c.lineWidth=2;c.beginPath();c.moveTo(0,-190);c.lineTo(-6,-140);c.lineTo(4,-100);c.lineTo(-3,-50);c.stroke();c.restore();c.restore()}
function drawSunGate(c,x,y,t,open){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=3;
 const st=X=>{const g=c.createLinearGradient(X,0,X+48,0);g.addColorStop(0,open?'#e0b040':'#2a1a30');g.addColorStop(.5,open?'#fff6c0':'#4a3050');g.addColorStop(1,open?'#a87a20':'#1a0a20');c.fillStyle=g;c.fillRect(X,-260,48,260);c.strokeRect(X,-260,48,260)};
 st(-130);st(82);c.fillStyle=open?'#ffd27a':'#3a2040';c.beginPath();c.arc(0,-260,140,Math.PI,0);c.closePath();c.fill();c.stroke();
 c.fillStyle=open?'#fff8e0':'#0a0410';c.beginPath();c.moveTo(-82,0);c.lineTo(-82,-180);c.quadraticCurveTo(0,-250,82,-180);c.lineTo(82,0);c.closePath();c.fill();c.stroke();
 c.save();c.globalCompositeOperation='lighter';
 if(open){glow(c,0,-150,200,'rgba(255,220,140,1)',.7);c.strokeStyle='rgba(255,240,190,.8)';c.lineWidth=4;for(let i=0;i<12;i++){const a=Math.PI+i/11*Math.PI;c.beginPath();c.moveTo(Math.cos(a)*90,-260+Math.sin(a)*90);c.lineTo(Math.cos(a)*(150+Math.sin(t*3+i)*10),-260+Math.sin(a)*(150+Math.sin(t*3+i)*10));c.stroke()}}
 else{c.strokeStyle='rgba(170,60,230,.8)';c.lineWidth=3;for(let i=0;i<3;i++){c.beginPath();c.ellipse(0,-110,30+i*18,50+i*20,t*(.5+i*.2),0,4);c.stroke()}glow(c,0,-110,30,'rgba(170,60,230,1)',.5+Math.sin(t*3)*.2)}
 c.restore();c.restore()}

// ----- Vẽ quái mới -----
function drawShade(c,f,t,flash){const F=v=>flash?'#fff':v;const bob=Math.sin(t*3+f.home)*5;c.save();c.translate(f.x,f.y);
 c.fillStyle='rgba(20,0,30,.35)';c.beginPath();c.ellipse(0,0,24,7,0,0,7);c.fill();
 c.translate(0,-10+bob);c.scale(f.face*(f.lunge>0?1.25:1),1);c.strokeStyle='#05020a';c.lineWidth=2;c.lineJoin='round';
 c.save();c.globalAlpha*=.85;c.fillStyle=F('#1e0a2a');c.beginPath();c.moveTo(-18,-60);c.quadraticCurveTo(-26,-20,-22,0+Math.sin(t*6)*4);c.quadraticCurveTo(-10,-10,-4,4+Math.sin(t*6+1)*4);c.quadraticCurveTo(4,-8,12,2+Math.sin(t*6+2)*4);c.quadraticCurveTo(24,-20,20,-60);c.closePath();c.fill();c.stroke();
 c.fillStyle=F('#2e1240');c.beginPath();c.arc(2,-66,20,0,7);c.fill();c.stroke();
 const cl=s=>{c.save();c.translate(s*16,-46);c.rotate(s*.4+(f.wind>0?-.8:0));c.fillStyle=F('#1e0a2a');c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(s*14,10,s*10,28);c.lineTo(s*6,18);c.lineTo(s*2,30);c.lineTo(0,14);c.closePath();c.fill();c.stroke();c.restore()};cl(-1);cl(1);c.restore();
 c.save();c.globalCompositeOperation='lighter';glow(c,8,-68,16,'rgba(255,80,160,1)',.8);c.restore();c.fillStyle='#ff9ac8';c.beginPath();c.ellipse(4,-68,3,4.5,0,0,7);c.ellipse(13,-68,2.6,4,0,0,7);c.fill();
 c.restore()}
function drawEclipse(c,f,t,flash){const F=v=>flash?'#fff':v;const bob=Math.sin(t*2+f.home)*6;c.save();c.translate(f.x,f.y);
 c.fillStyle='rgba(20,0,30,.3)';c.beginPath();c.ellipse(0,0,28,8,0,0,7);c.fill();
 c.translate(0,-62+bob);c.strokeStyle='#05020a';c.lineWidth=2.5;
 const ch=f.wind>0;c.save();c.globalCompositeOperation='lighter';glow(c,0,0,ch?80:56,'rgba(255,190,90,1)',ch?.8:.45);c.restore();
 c.save();c.rotate(t*.8);c.fillStyle=F('#ffd27a');for(let i=0;i<10;i++){const a=i/10*Math.PI*2;c.save();c.rotate(a);c.beginPath();c.moveTo(-5,-30);c.lineTo(0,-44);c.lineTo(5,-30);c.closePath();c.fill();c.stroke();c.restore()}c.restore();
 c.fillStyle=F('#1a0a22');c.beginPath();c.arc(0,0,30,0,7);c.fill();c.stroke();
 c.strokeStyle=F('#ffd27a');c.lineWidth=3;c.beginPath();c.arc(0,0,30,0,7);c.stroke();c.strokeStyle='#05020a';c.lineWidth=2;
 const ex=clamp((P.x-f.x)/200,-1,1)*8;c.fillStyle='#fff6e0';c.beginPath();c.ellipse(ex,0,16,11,0,0,7);c.fill();c.stroke();
 c.fillStyle=ch?'#ff3a3a':'#a04ad0';c.beginPath();c.arc(ex+ex*.3,0,6,0,7);c.fill();c.fillStyle='#000';c.beginPath();c.arc(ex+ex*.3,0,2.4,0,7);c.fill();
 c.restore()}
function drawNightKing(c,f,t,flash){const F=v=>flash?'#fff':v;c.save();c.translate(f.x,f.y);c.scale(f.face,1);c.strokeStyle='#05020a';c.lineWidth=2.8;c.lineJoin='round';
 const ph=(f.walk||0)*(f.mode==='charge'?16:7),mv=f.mv||f.mode==='charge',rage=f.phase>=3,slash=f.breathT>0,raise=f.wind>0||f.atkT>0;
 c.rotate(f.mode==='charge'&&!f.cwind?.1:0);
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-150,200,rage||f.enraged?'rgba(255,40,100,.7)':'rgba(140,40,200,.6)',.45+Math.sin(t*3)*.1);c.restore();
 // áo choàng
 const cw=Math.sin(t*2.4)*10;c.fillStyle=F('#14061c');c.beginPath();c.moveTo(-40,-250);c.quadraticCurveTo(-110,-150,-120+cw,-6);c.lineTo(-60,-14+Math.sin(t*5)*4);c.lineTo(-20,-4);c.lineTo(20,-12+Math.sin(t*5+1)*4);c.lineTo(60,-6);c.quadraticCurveTo(70,-150,40,-250);c.closePath();c.fill();c.stroke();
 c.fillStyle=F('#5a1a3a');c.beginPath();c.moveTo(-36,-246);c.quadraticCurveTo(-96,-150,-104+cw,-14);c.lineTo(-92+cw,-12);c.quadraticCurveTo(-82,-150,-26,-240);c.closePath();c.fill();
 // chân
 const leg=(x,a)=>{c.save();c.translate(x,-80);c.rotate(a);c.fillStyle=F('#2a1430');rr(c,-13,0,26,70,9);c.fill();c.stroke();c.fillStyle=F('#ffd27a');rr(c,-14,30,28,9,4);c.fill();c.stroke();c.fillStyle=F('#120814');rr(c,-16,62,36,16,7);c.fill();c.stroke();c.restore()};
 leg(-22,mv?Math.sin(ph)*.4:0);leg(22,mv?Math.sin(ph+3)*.4:0);
 // tay sau + kiếm trăng
 const arm=(x,y,a,col,sword)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=F(col);rr(c,-12,0,24,64,10);c.fill();c.stroke();c.fillStyle=F('#ffd27a');rr(c,-13,-4,26,12,5);c.fill();c.stroke();c.fillStyle=F('#120814');c.beginPath();c.arc(0,70,13,0,7);c.fill();c.stroke();
  if(sword){c.translate(0,70);c.rotate(-Math.PI/2+.2);c.fillStyle=F('#2a1430');rr(c,-6,-4,22,8,3);c.fill();c.stroke();c.save();c.globalCompositeOperation='lighter';glow(c,70,-10,50,'rgba(190,90,255,1)',slash?1:.5);c.restore();
   c.fillStyle=F('#e8d8ff');c.beginPath();c.moveTo(14,-4);c.quadraticCurveTo(70,-60,130,-20);c.quadraticCurveTo(80,-36,14,6);c.closePath();c.fill();c.stroke()}c.restore()};
 arm(-44,-214,raise?-2.6:mv?Math.sin(ph+3)*.3+.15:.15,'#2a1430',0);
 // thân
 const g=c.createLinearGradient(-50,-250,50,-90);g.addColorStop(0,F('#3a1a46'));g.addColorStop(1,F('#160a1e'));c.fillStyle=g;
 c.beginPath();c.moveTo(-50,-236);c.quadraticCurveTo(0,-256,50,-236);c.lineTo(40,-100);c.quadraticCurveTo(0,-84,-40,-100);c.closePath();c.fill();c.stroke();
 c.strokeStyle=F('#ffd27a');c.lineWidth=3;c.beginPath();c.moveTo(-40,-110);c.quadraticCurveTo(0,-96,40,-110);c.moveTo(0,-240);c.lineTo(0,-104);c.stroke();c.strokeStyle='#05020a';c.lineWidth=2.8;
 // vầng nhật thực trên ngực
 c.save();c.globalCompositeOperation='lighter';glow(c,4,-180,40,'rgba(255,200,110,1)',.7);c.restore();c.fillStyle='#05020a';c.beginPath();c.arc(4,-180,15,0,7);c.fill();c.strokeStyle='#ffd27a';c.lineWidth=3;c.stroke();c.strokeStyle='#05020a';c.lineWidth=2.8;
 for(const s of [-1,1]){c.fillStyle=F('#2a1430');c.beginPath();c.ellipse(s*52,-232,24,18,s*.3,0,7);c.fill();c.stroke();c.fillStyle=F('#ffd27a');for(let i=0;i<3;i++){c.beginPath();c.moveTo(s*(40+i*10),-246);c.lineTo(s*(44+i*10),-268+i*4);c.lineTo(s*(50+i*10),-244);c.closePath();c.fill();c.stroke()}}
 // đầu và vương miện
 c.save();c.translate(6,-276);c.rotate(raise?-.1:0);
 c.fillStyle=F('#2a1430');c.beginPath();c.moveTo(-24,22);c.quadraticCurveTo(-28,-24,0,-26);c.quadraticCurveTo(30,-24,28,18);c.lineTo(18,26);c.lineTo(-16,26);c.closePath();c.fill();c.stroke();
 c.fillStyle='#05020a';c.beginPath();c.ellipse(8,2,16,12,0,0,7);c.fill();c.save();c.globalCompositeOperation='lighter';glow(c,10,0,18,rage?'rgba(255,60,100,1)':'rgba(220,120,255,1)',.9);c.restore();
 c.fillStyle=rage?'#ff6a8a':'#f0c8ff';c.beginPath();c.ellipse(4,0,3.2,2.2,0,0,7);c.ellipse(16,0,3,2,0,0,7);c.fill();
 c.fillStyle=F('#ffd27a');c.beginPath();c.moveTo(-22,-18);c.lineTo(-20,-46);c.lineTo(-10,-28);c.lineTo(0,-54);c.lineTo(10,-28);c.lineTo(20,-46);c.lineTo(24,-18);c.closePath();c.fill();c.stroke();
 c.fillStyle='#a04ad0';c.beginPath();c.arc(0,-34,4,0,7);c.fill();c.stroke();
 c.restore();
 arm(46,-214,raise?-2.2+(f.atkT>0?2:0):slash?-1.4:mv?Math.sin(ph)*.3-.1:-.1+Math.sin(t*2)*.05,'#3a1a46',1);
 if(f.stagT>0){c.fillStyle='#ffe14d';for(let i=0;i<3;i++){const a=t*4+i*2.1;c.save();c.translate(6+Math.cos(a)*32,-340+Math.sin(a)*8);c.beginPath();for(let j=0;j<10;j++){const r=j%2?3:7;c.lineTo(Math.cos(j*.628)*r,Math.sin(j*.628)*r)}c.fill();c.restore()}}
 c.restore()}

// ----- Đòn đánh & hiệu ứng -----
function root(d,txt){if(!P||P.dead)return;if(!(P.rootT>0))callout(txt||'Bị trói!',txt?'#9be7ff':'#e0a0ff');P.rootT=Math.max(P.rootT||0,d)}
function foeStrike5(f,F){
 if(f.type==='shade'){const s=Math.sign(P.x-f.x)||1;const nx=clamp(P.x-s*150,VEND+40,ARENA[1]-40);for(let k=0;k<8;k++)part({x:f.x,y:f.y,z:-rand(10,70),vx:rand(-60,60),vz:-rand(20,60),d:.5,s:rand(3,6),col:'#3a1050'});f.x=nx;f.y=clamp(P.y+rand(-20,20),TOP+10,BOT-10);f.face=s;
  f.lunge=.3;f.lhit=0;const ang=Math.atan2(P.y-f.y,P.x-f.x);f.lvx=Math.cos(ang)*620;f.lvy=Math.sin(ang)*620*.6;return 1}
 if(f.type==='hexer'){const a=Math.atan2(P.y-f.y,P.x-f.x),v=330;G.proj.push({k:'hex',x:f.x+f.face*22,y:f.y,z:-52,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:13,life:2.8,max:2.8,a:0,hostile:1,dmg:F.dmg*(f.elite?1.5:1),src:f,hits:new Set(),mul:0});sfx('cast');return 1}
 if(f.type==='eclipse'){const dx=P.x-f.x,dy=P.y-f.y,L=Math.hypot(dx,dy)||1,dm=F.dmg*(f.elite?1.5:1)*.8;for(let i=0;i<5;i++){const x=f.x+dx/L*(70+i*70),y=f.y+dy/L*(70+i*70)*.8;tele(x,y,52,.5+i*.06,()=>{if(Dd(P,{x,y})<56)hurtP(dm,f);fx('boom',x,y,{r:52,col:'#ffb04a',d:.35})})}sfx('cast');return 1}
 return 0}
function rootFx(){if(P&&P.rootT>0&&Math.random()<.4)part({x:P.x+rand(-18,18),y:P.y,z:-rand(0,20),vz:-rand(10,40),d:.5,s:rand(2,4),col:'#c070ff',add:1})}

// ----- Hội thoại Nữ Tư Tế Hạ -----
function oracleTalk(q){const L={
 oracle:['Chào mừng, Người Thức Tỉnh. Ta là Hạ, người truyền lời của Hừng Đông.','Hừng Đông không phải một vị thần. Nó là ánh sáng đầu tiên của bầu trời, thứ còn sót lại sau khi bầu trời vỡ.','Kẻ làm vỡ bầu trời là Vua Bóng Đêm. Hắn muốn một đêm không bao giờ tàn. Mỗi Cổng ngươi mở là một mảnh ánh sáng được trả về.','Bóng tối đã tràn xuống Đồi Nhập Nhoạng. Hãy bắt đầu với lũ Bóng Ma Đêm.'],
 shade:['Bóng Ma Đêm biến mất rồi hiện ngay sau lưng ngươi trước khi lao tới. Thấy nó tan thành khói thì lướt né.'],
 dknight:['Kỵ Sĩ Đêm từng là thợ săn như ngươi, những người đã bỏ cuộc trước bóng tối.'],
 hexer:['Bùa của Phù Thủy Bóng trói chân ngươi tại chỗ. Đừng để bị trói giữa vòng vây.'],
 eclipse:['Mắt Nhật Thực bắn một tia sáng thẳng về phía ngươi. Thấy hàng vòng đỏ thì bước sang ngang.'],
 boss5:['Vua Bóng Đêm ngồi trên Ngai Đêm, cuối đồi. Thanh kiếm trăng của hắn chém rất xa.','Hừng Đông sẽ ở bên ngươi. Hãy mang mặt trời trở lại.'],
 gate5:['Ngươi đã làm được. Hừng Đông đang cười, ta nghe thấy.']}[q]||['Ánh sáng sẽ luôn trở lại, chỉ cần có người mang nó về.'];
 return{lines:L,end:()=>{if(q==='oracle')questProg('oracle',1)}}}
