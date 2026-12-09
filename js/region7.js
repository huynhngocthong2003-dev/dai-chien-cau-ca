'use strict';
// ================= GIAI ĐOẠN 7: HANG RỄ KHỞI NGUYÊN (dưới Làng Sương Mai) =================

// ----- Quái mới -----
Object.assign(FOES,{
 shroom:{n:'Nấm Lang Thang',hp:3800,dmg:120,spd:78,rng:80,cd:2.2,xp:380,gold:[30,44],r:20,lv:43},
 beetle:{n:'Bọ Giáp Rễ',hp:4200,dmg:126,spd:92,rng:260,cd:2.6,xp:400,gold:[32,46],r:24,lv:44},
 moth:{n:'Bướm Lân Quang',hp:3000,dmg:116,spd:88,rng:420,cd:2.4,xp:410,gold:[32,46],r:18,lv:45,ranged:1},
 treant:{n:'Mộc Tinh Hắc Hóa',hp:5200,dmg:140,spd:66,rng:340,cd:3,xp:460,gold:[36,50],r:28,lv:46},
 rootlord:{n:'Cội Vương Mục Rữa',hp:160000,dmg:200,spd:90,rng:170,cd:1.2,xp:28000,gold:[4800,6400],r:88,lv:50,boss:1,stag:12000}
});
Object.assign(TITLES,{skymender:{n:'Người Vá Trời',d:'+22% máu, +22% sát thương',b:{hpP:.22,dmgP:.22}}});

// ----- Nhiệm vụ giai đoạn 7 -----
MAINQ.push(
 {id:'druid',reg:6,n:'Nơi mọi thứ bắt đầu',o:'Gặp Bà Đồng Rễ ở Bản Rễ Thiêng (E)',need:1,xp:8000,gold:1500},
 {id:'shroom',reg:6,n:'Nấm biết đi',o:'Hạ Nấm Lang Thang ở Rừng Nấm Phát Quang',need:8,xp:9500,gold:1600},
 {id:'beetle',reg:6,n:'Giáp rễ cứng đầu',o:'Hạ Bọ Giáp Rễ (né khi nó lao tới)',need:10,xp:10500,gold:1700,pot:3},
 {id:'moth',reg:6,n:'Bụi phấn mê ngủ',o:'Hạ Bướm Lân Quang (bào tử của chúng làm chậm)',need:8,xp:11500,gold:1800},
 {id:'treant',reg:6,n:'Rừng thức giấc',o:'Hạ Mộc Tinh Hắc Hóa (tránh vòng rễ dưới chân)',need:5,xp:12500,gold:1900},
 {id:'boss7',reg:6,n:'Mảnh trời cuối cùng',o:'Hạ Cội Vương Mục Rữa ở Lõi Cội Nguồn',need:1,xp:26000,gold:6500},
 {id:'gate7',reg:6,n:'Cổng Cội Nguồn',o:'Bước tới Cổng Cội Nguồn đã mở',need:1,xp:0});
Object.assign(QX,{druid:820,shroom:2100,beetle:3050,moth:3600,treant:4600,boss7:6400,gate7:6790});

// ----- Diện mạo -----
Object.assign(LOOK,{druid:{skin:'#e8c8a0',hair:'#d8e8c8',body:'#4a6a3a',body2:'#2e4a26',trim:'#ffd27a',leg:'#2e4a26',boot:'#3a2a1e',robe:1}});
Object.assign(EYEC,{druid:'#5ab04a'});
Object.assign(NPCV,{druid:'merchant'});

// ----- Vùng 7 -----
const R6={id:6,vend:1600,arena:[5900,6620],gate:6790,bossX:6400,boss:'rootlord',bk:'boss7',
 spawns:[{x:2100,t:['shroom'],n:4,w:200},{x:2600,t:['shroom','beetle'],n:4,w:220},{x:3050,t:['beetle'],n:5,w:220},{x:3600,t:['beetle','moth'],n:4,w:240},
  {x:4100,t:['moth','shroom'],n:5,w:240},{x:4600,t:['treant','beetle'],n:3,w:240},{x:5100,t:['treant','moth','shroom'],n:5,w:260},{x:5550,t:['beetle','moth','treant'],n:5,w:240}],
 npcs:[{id:'druid',n:'Bà Đồng Rễ',look:'druid',x:820,y:350,face:1},
  {id:'merchant',n:'Bà Lam',look:'alch',x:1180,y:300,face:-1},
  {id:'smith',n:'Thợ rèn Rễ Sắt',look:'smith',x:430,y:320,face:1},
  {id:'porter',n:'Người Giữ Cổng',look:'porter',x:260,y:430,face:1}],
 chests:[{id:'n1',x:2250,y:320},{id:'n2',x:2950,y:720},{id:'n3',x:3850,y:290},{id:'n4',x:4700,y:690},{id:'n5',x:5400,y:340},{id:'o1',x:3350,y:760,per:110,seal:1},{id:'o2',x:5200,y:250,per:120,seal:1}],
 well:{x:-9e4,y:0},stone:{x:-9e4,y:0},
 bg:[['bg_rootvillage',-196,.12],['bg_mushwood',-240,.1],['bg_rootheart',-222,.08]],
 zones:{village:['Bản Rễ Thiêng','Ngôi làng trong rễ cây · Khu an toàn'],field:['Rừng Nấm Phát Quang','Cấp gợi ý 43–48'],arena:['Lõi Cội Nguồn','Khu vực trùm · Cấp gợi ý 48+']},
 mini:['Bản Rễ','Rừng Nấm','Lõi'],band:['#6a5a3a','#2a6a5a','#3a2a5a','#120a1a'],gateN:'Cổng Cội Nguồn',
 gc:['#4a5a3a','#5a6a44','#3a4a2e','#c8ff8a'],fl:['#9bf0ff','#d8a8ff','#ffe08a','#c8ff8a'],
 patch:['rgba(10,30,20,.25)','rgba(150,255,200,.08)'],dot:'#9bf0ff',tw:6,leaf:['#c8ff8a','#9bf0ff','#ffe08a'],
 tcol:[['#3a2a1e','#2a6a5a','#9bf0ff'],['#3a2a1e','#5a3a7a','#d8a8ff']],bcol:'#2a5a4a',mkPat:mkPat7};
REGIONS.push(R6);

function mkPat7(){const pat=(w,h,fn)=>{const o=document.createElement('canvas');o.width=w;o.height=h;fn(o.getContext('2d'),w,h);return ctx.createPattern(o,'repeat')};
 return{grass:pat(256,256,(c,w,h)=>{c.fillStyle='#2e4a3a';c.fillRect(0,0,w,h);for(let i=0;i<120;i++){const x=hash(i)*w,y=hash(i+500)*h;c.strokeStyle=hash(i+9)>.5?'#3e6a4a':'#4a7a56';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x+(hash(i+3)-.5)*4,y-4-hash(i+4)*4);c.stroke()}
   for(let i=0;i<16;i++){c.fillStyle='rgba(10,20,15,.3)';c.beginPath();c.ellipse(hash(i+77)*w,hash(i+88)*h,20+hash(i)*30,8,0,0,7);c.fill()}
   for(let i=0;i<14;i++){c.fillStyle=['#9bf0ff','#d8a8ff','#ffe08a'][i%3];c.beginPath();c.arc(hash(i+300)*w,hash(i+310)*h,1.8,0,7);c.fill()}}),
  dirt:pat(256,256,(c,w,h)=>{c.fillStyle='#7a6248';c.fillRect(0,0,w,h);for(let i=0;i<46;i++){c.fillStyle=`rgba(${hash(i)>.5?'60,40,25':'200,180,140'},.3)`;c.beginPath();c.ellipse(hash(i+1)*w,hash(i+2)*h,6+hash(i+3)*22,3+hash(i+4)*5,0,0,7);c.fill()}
   c.strokeStyle='rgba(50,30,15,.4)';c.lineWidth=5;for(let i=0;i<3;i++){const y=hash(i+40)*h;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(w*.3,y-20,w*.6,y+20,w,y);c.stroke()}}),
  stone:PAT0?PAT0.stone:PAT.stone}}

// ----- Đạo cụ -----
function buildProps7(){const A=(t,x,y,o={})=>PROPS.push({t,x,y,...o});
 A('fountain',980,470,{mid:1});for(const x of [560,760,1200,1420])A('lantern',x,200);A('board',640,200);A('stall',1180,196);
 A('roothouse',330,196,{s:1});A('roothouse',1480,192,{s:.8});A('mothertree',1060,520,{mid:1,s:1});
 A('banner',150,198,{col:'#5ab04a'});A('banner',1560,198,{col:'#5ab04a'});
 for(const x of [520,700,1300])A('gshroom',x,540,{mid:1,s:.7,v:x});
 A('portal',190,500,{mid:0});A('arch',1600,198,{label:'Rừng Nấm Phát Quang'});
 for(let i=0;i<40;i++){const x=1750+i*112+hash(i+5)*70;if(x>ARENA[0]-80)continue;A('gshroom',x,162+hash(i+1)*18,{v:i,s:.8+hash(i+2)*.5})}
 for(let i=0;i<30;i++){const x=1750+hash(i+300)*(ARENA[0]-1850);const y=TOP+50+hash(i+310)*(BOT-TOP-60);if(y>pathTop(x)-30&&y<pathBot(x)+40)continue;A('btree',x,y,{mid:1,myco:1,s:.85+hash(i+320)*.4,v:i,hp:3,max:3,shake:0,fell:0,fallT:0,dir:1,regrow:0})}
 for(let i=0;i<18;i++)A('rock',1750+hash(i+80)*4300,TOP+30+hash(i+90)*(BOT-TOP-40),{s:.5+hash(i)*.4,mid:1,col:'#4a4a3e'});
 for(let i=0;i<22;i++)A('gshroom',1750+hash(i+180)*4600,TOP+40+hash(i+190)*(BOT-TOP-60),{s:.45+hash(i+200)*.35,mid:1,v:i+50});
 A('stump',3200,200,{s:1});A('stump',4700,198,{s:.8});
 A('sign',ARENA[0]-140,198,{txt:'Cội Nguồn đang mục rữa...'});
 for(let i=0;i<6;i++)A('deadroot',ARENA[0]+20+i*140,194,{s:.8+hash(i)*.5,v:i});
 A('gate7',GATE_X,200);
 for(let x=-40;x<WORLD+400;x+=95+hash(x)*90)A('fbush',x,BOT+120+hash(x+2)*10,{s:.8+hash(x+3)*.6,front:1});
 PROPS.sort((a,b)=>a.y-b.y)}
function drawProp7(c,p,t,night){switch(p.t){
 case 'roothouse':drawRootHouse(c,p.x,p.y,p.s,t);return 1;
 case 'mothertree':drawMotherSprout(c,p.x,p.y,p.s,t);return 1;
 case 'gshroom':drawGShroom(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'stump':drawBigStump(c,p.x,p.y,p.s);return 1;
 case 'deadroot':drawDeadRoot(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'gate7':drawRootGate(c,p.x,p.y,t,!!S.boss7);return 1}return drawProp8(c,p,t,night)}

const MUSHC=[['#2a9aa8','#9bf0ff'],['#7a4ab0','#d8a8ff'],['#c8902a','#ffe08a']];
function drawRootHouse(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;c.lineJoin='round';
 const g=c.createLinearGradient(-100,0,100,0);g.addColorStop(0,'#4a3220');g.addColorStop(.5,'#7a5434');g.addColorStop(1,'#4a3220');c.fillStyle=g;
 c.beginPath();c.moveTo(-110,0);c.bezierCurveTo(-120,-60,-90,-150,-40,-190);c.lineTo(40,-190);c.bezierCurveTo(90,-150,120,-60,110,0);c.closePath();c.fill();c.stroke();
 c.strokeStyle='rgba(30,15,5,.5)';c.lineWidth=3;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*30,0);c.bezierCurveTo(i*26,-60,i*20,-120,i*12,-190);c.stroke()}c.strokeStyle=OL;c.lineWidth=2.5;
 c.fillStyle='#2e5a3a';c.beginPath();c.ellipse(0,-196,70,22,0,0,7);c.fill();c.stroke();
 c.fillStyle='#3a2414';c.beginPath();c.moveTo(-22,0);c.lineTo(-22,-46);c.arc(0,-46,22,Math.PI,0);c.lineTo(22,0);c.closePath();c.fill();c.stroke();
 c.fillStyle='#ffd27a';c.beginPath();c.arc(12,-24,3,0,7);c.fill();
 for(const wx of [-60,52]){c.save();c.globalCompositeOperation='lighter';glow(c,wx,-100,26,'rgba(255,210,120,1)',.6);c.restore();c.fillStyle='#ffe0a0';c.beginPath();c.arc(wx,-100,12,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(wx-12,-100);c.lineTo(wx+12,-100);c.moveTo(wx,-112);c.lineTo(wx,-88);c.stroke()}
 c.restore()}
function drawMotherSprout(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-50,70,'rgba(200,255,140,1)',.35+Math.sin(t*2)*.1);c.restore();
 c.fillStyle='#6a4a2a';c.beginPath();c.ellipse(0,0,40,12,0,0,7);c.fill();c.stroke();
 c.fillStyle='#8a6a3a';c.beginPath();c.moveTo(-6,0);c.quadraticCurveTo(-10,-40,0,-70);c.quadraticCurveTo(10,-40,6,0);c.closePath();c.fill();c.stroke();
 for(const sd of [-1,1]){c.save();c.translate(0,-62);c.rotate(sd*(.9+Math.sin(t*1.5)*.08));c.fillStyle='#7ad04a';c.beginPath();c.ellipse(0,-20,12,24,0,0,7);c.fill();c.stroke();c.strokeStyle='#3a7a2a';c.beginPath();c.moveTo(0,0);c.lineTo(0,-38);c.stroke();c.restore()}
 c.fillStyle='#fff6c0';for(let i=0;i<6;i++){const a=t*.8+i*1.05;c.beginPath();c.arc(Math.cos(a)*44,-50+Math.sin(a*1.3)*24,2,0,7);c.fill()}c.restore()}
function drawGShroom(c,x,y,s,t,v){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.2;const n=2+Math.floor(hash(v)*3);
 for(let i=0;i<n;i++){const cc=MUSHC[(v+i)%3],ox=(i-(n-1)/2)*26+(hash(v+i)-.5)*10,h=30+hash(v*3+i)*50,r=14+hash(v+i*5)*14;
  c.save();c.globalCompositeOperation='lighter';glow(c,ox,-h,r*2.2,cc[1].replace('#','')&&('rgba('+parseInt(cc[1].slice(1,3),16)+','+parseInt(cc[1].slice(3,5),16)+','+parseInt(cc[1].slice(5,7),16)+',1)'),.25+Math.sin(t*2+v+i)*.1);c.restore();
  c.fillStyle='#e8e0d0';c.beginPath();c.moveTo(ox-4,0);c.quadraticCurveTo(ox-6,-h*.5,ox-3,-h);c.lineTo(ox+3,-h);c.quadraticCurveTo(ox+6,-h*.5,ox+4,0);c.closePath();c.fill();c.stroke();
  c.fillStyle=cc[0];c.beginPath();c.moveTo(ox-r,-h+2);c.quadraticCurveTo(ox-r,-h-r*1.1,ox,-h-r*1.1);c.quadraticCurveTo(ox+r,-h-r*1.1,ox+r,-h+2);c.quadraticCurveTo(ox,-h-3,ox-r,-h+2);c.closePath();c.fill();c.stroke();
  c.fillStyle=cc[1];for(let k=0;k<3;k++){c.beginPath();c.arc(ox-r*.5+k*r*.5,-h-r*.55+(k%2)*4,r*.13,0,7);c.fill()}}
 c.restore()}
function drawBigStump(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;
 c.fillStyle='#5a3e26';c.beginPath();c.moveTo(-90,0);c.quadraticCurveTo(-70,-20,-60,-90);c.lineTo(60,-90);c.quadraticCurveTo(70,-20,90,0);c.closePath();c.fill();c.stroke();
 c.fillStyle='#c8a070';c.beginPath();c.ellipse(0,-90,60,16,0,0,7);c.fill();c.stroke();c.strokeStyle='#8a6a40';c.lineWidth=1.5;for(let r=12;r<56;r+=12){c.beginPath();c.ellipse(0,-90,r,r*.26,0,0,7);c.stroke()}
 c.strokeStyle=OL;c.lineWidth=2.5;drawGShroom(c,40,-60,.5,0,7);c.restore()}
function drawDeadRoot(c,x,y,s,t,v){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#120a1a';c.lineCap='round';
 const br=(x0,y0,a,l,d)=>{const x1=x0+Math.cos(a)*l,y1=y0+Math.sin(a)*l;c.strokeStyle='#120a1a';c.lineWidth=d*2+4;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo((x0+x1)/2+8,(y0+y1)/2,x1,y1);c.stroke();c.strokeStyle='#4a2a4a';c.lineWidth=d*2;c.stroke();if(d>3){br(x1,y1,a-.6+hash(v)*.3,l*.7,d-2.4);br(x1,y1,a+.5,l*.7,d-2.4)}};
 br(0,0,-Math.PI/2-.2+hash(v)*.4,70,10);c.save();c.globalCompositeOperation='lighter';glow(c,0,-90,40,'rgba(170,80,220,1)',.25+Math.sin(t*2+v)*.1);c.restore();c.restore()}
function drawRootGate(c,x,y,t,open){c.save();c.translate(x,y);c.strokeStyle=OL;c.lineWidth=3;c.lineCap='round';
 const col='#5a3e26';
 for(const sd of [-1,1]){c.strokeStyle=OL;c.lineWidth=46;c.beginPath();c.moveTo(sd*120,0);c.bezierCurveTo(sd*130,-150,sd*90,-260,0,-280);c.stroke();c.strokeStyle=col;c.lineWidth=40;c.stroke();
  c.strokeStyle='rgba(30,15,5,.5)';c.lineWidth=3;c.beginPath();c.moveTo(sd*112,-10);c.bezierCurveTo(sd*120,-150,sd*84,-250,0,-272);c.stroke()}
 c.fillStyle=open?'#fff6d0':'#0a0610';c.beginPath();c.moveTo(-96,0);c.bezierCurveTo(-104,-130,-70,-230,0,-248);c.bezierCurveTo(70,-230,104,-130,96,0);c.closePath();c.fill();
 c.save();c.globalCompositeOperation='lighter';
 if(open){glow(c,0,-120,180,'rgba(255,230,150,1)',.75);c.fillStyle='rgba(200,255,140,.8)';for(let i=0;i<12;i++){const k=(t*.4+i/12)%1;c.beginPath();c.arc(-70+hash(i)*140,-k*240,2+hash(i+1)*3,0,7);c.fill()}}
 else{c.strokeStyle='rgba(140,220,90,.7)';c.lineWidth=5;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-90+i*45,0);c.bezierCurveTo(-60+i*30+Math.sin(t+i)*10,-80,-30+i*15,-160,0,-230);c.stroke()}glow(c,0,-120,30,'rgba(140,220,90,1)',.5+Math.sin(t*3)*.2)}
 c.restore();drawGShroom(c,-120,-40,.6,t,3);drawGShroom(c,120,-60,.5,t,8);c.restore()}

// ----- Thay cây bằng cảnh hang rễ -----
function rootWall(c,w,h){const W3=[-w,0,w];
 const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a0810');g.addColorStop(1,'#1a2a24');c.fillStyle=g;c.fillRect(0,0,w,h);
 // rễ treo từ trần
 for(let i=0;i<40;i++){const x0=hash(i+11)*w,L=60+hash(i+12)*160;for(const ox of W3){const X=x0+ox;if(X<-60||X>w+60)continue;c.strokeStyle='#0a0606';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(X,0);c.bezierCurveTo(X+20,L*.3,X-20,L*.6,X+hash(i)*20,L);c.stroke();c.strokeStyle=hash(i+3)>.5?'#3a2a1e':'#4a3424';c.lineWidth=6;c.stroke()}}
 // nấm khổng lồ xa
 const mush=(x,by,s,cc)=>{for(const ox of W3){const X=x+ox;if(X<-200||X>w+200)continue;c.fillStyle='#24302a';c.strokeStyle='#0a100c';c.lineWidth=3;c.beginPath();c.moveTo(X-10*s,by);c.quadraticCurveTo(X-14*s,by-60*s,X-6*s,by-110*s);c.lineTo(X+6*s,by-110*s);c.quadraticCurveTo(X+14*s,by-60*s,X+10*s,by);c.closePath();c.fill();c.stroke();
  c.fillStyle=cc[0];c.beginPath();c.moveTo(X-60*s,by-104*s);c.quadraticCurveTo(X-60*s,by-160*s,X,by-164*s);c.quadraticCurveTo(X+60*s,by-160*s,X+60*s,by-104*s);c.quadraticCurveTo(X,by-118*s,X-60*s,by-104*s);c.closePath();c.fill();c.stroke();
  c.fillStyle=cc[1];for(let k=0;k<4;k++){c.beginPath();c.arc(X+(-36+k*24)*s,by-(136+(k%2)*10)*s,5*s,0,7);c.fill()}}};
 for(let i=0;i<12;i++)mush(i*165+hash(i)*60,230,.7+hash(i+3)*.4,[['#1a5a62','#6ad0e0'],['#4a2e6a','#b080e0'],['#6a5020','#e0c060']][i%3]);
 c.fillStyle='rgba(10,20,25,.35)';c.fillRect(0,0,w,h);
 // nấm nhỏ phía trước
 for(let i=0;i<30;i++){const x=i*66+hash(i+60)*30,cc=MUSHC[i%3];for(const ox of W3){const X=x+ox;if(X<-40||X>w+40)continue;const hh=16+hash(i+5)*26,r=8+hash(i+6)*10;c.fillStyle='#d8d0c0';c.strokeStyle='#0a100c';c.lineWidth=2;c.fillRect(X-2.5,254-hh,5,hh);c.strokeRect(X-2.5,254-hh,5,hh);
  c.fillStyle=cc[0];c.beginPath();c.ellipse(X,254-hh,r,r*.6,0,Math.PI,0);c.closePath();c.fill();c.stroke();c.save();c.globalCompositeOperation='lighter';c.fillStyle=cc[1];c.globalAlpha=.25;c.beginPath();c.arc(X,254-hh,r*1.8,0,7);c.fill();c.restore()}}
 for(let x=0;x<w;x+=30){const r=10+hash(x)*10;c.fillStyle=hash(x+1)>.5?'#1e3a2e':'#2a4a3a';c.beginPath();c.arc(x,256,r,0,7);c.fill()}
 c.save();c.globalCompositeOperation='lighter';for(let i=0;i<70;i++){c.fillStyle=['rgba(200,255,140,.8)','rgba(155,240,255,.8)','rgba(255,224,138,.8)'][i%3];c.fillRect(hash(i+5)*w,hash(i+9)*240,2,2)}c.restore()}

// Nấm khổng lồ đánh đổ được (thay cây gãy)
function drawMushTree(c,p,t){const s=p.s,sh=p.shake>0?Math.sin(t*70)*p.shake*14:0;const cc=MUSHC[p.v%3];
 c.save();c.translate(p.x,p.y);c.strokeStyle=OL;c.lineWidth=2.5;c.lineJoin='round';
 c.fillStyle='rgba(10,20,15,.3)';c.beginPath();c.ellipse(6*s,2,42*s,12*s,0,0,7);c.fill();
 const stem=h=>{const g=c.createLinearGradient(-10*s,0,10*s,0);g.addColorStop(0,'#c8bca8');g.addColorStop(.6,'#f0e8d8');g.addColorStop(1,'#d8ccb8');c.fillStyle=g;c.beginPath();c.moveTo(-12*s,0);c.quadraticCurveTo(-16*s,2,-18*s,4);c.lineTo(18*s,4);c.quadraticCurveTo(16*s,2,12*s,0);c.quadraticCurveTo(10*s,-h*.5,8*s,-h);c.lineTo(-8*s,-h);c.quadraticCurveTo(-10*s,-h*.5,-12*s,0);c.closePath();c.fill();c.stroke()};
 const cap=a=>{c.globalAlpha*=a;const sw=Math.sin(t*1.3+p.x)*2;c.save();c.translate(sw,0);
  c.save();c.globalCompositeOperation='lighter';glow(c,0,-96*s,70*s,'rgba('+parseInt(cc[1].slice(1,3),16)+','+parseInt(cc[1].slice(3,5),16)+','+parseInt(cc[1].slice(5,7),16)+',1)',.3+Math.sin(t*2+p.v)*.1);c.restore();
  c.fillStyle='#e8dcc8';c.beginPath();c.ellipse(0,-74*s,48*s,10*s,0,0,7);c.fill();c.stroke();
  c.strokeStyle='rgba(120,100,80,.5)';c.lineWidth=1.2;for(let i=-5;i<=5;i++){c.beginPath();c.moveTo(i*4*s,-74*s);c.lineTo(i*9*s,-68*s);c.stroke()}c.strokeStyle=OL;c.lineWidth=2.5;
  c.fillStyle=cc[0];c.beginPath();c.moveTo(-54*s,-74*s);c.bezierCurveTo(-56*s,-130*s,-20*s,-138*s,0,-138*s);c.bezierCurveTo(20*s,-138*s,56*s,-130*s,54*s,-74*s);c.quadraticCurveTo(0,-84*s,-54*s,-74*s);c.closePath();c.fill();c.stroke();
  c.fillStyle='rgba(255,255,255,.2)';c.beginPath();c.ellipse(-18*s,-118*s,18*s,8*s,-.3,0,7);c.fill();
  c.fillStyle=cc[1];for(const [bx,by,r] of [[-30,-96,7],[-6,-118,8],[22,-104,6],[34,-86,5],[-16,-88,5]]){c.beginPath();c.arc(bx*s,by*s,r*s,0,7);c.fill()}c.restore()};
 if(!p.fell){c.translate(sh,0);c.rotate(sh*.004);stem(74*s);
  const behind=P&&!P.hidden&&P.y<p.y-4&&P.y>p.y-150*s&&Math.abs(P.x-p.x)<56*s;cap(behind?.45:1)}
 else{stem(14*s);c.fillStyle='#f0e8d8';c.beginPath();c.ellipse(0,-14*s,8*s,3*s,0,0,7);c.fill();c.stroke();
  const k=Math.min(1,p.fallT/.8),fa=p.fallT<2?1:Math.max(0,1-(p.fallT-2));
  if(fa>0){c.save();c.globalAlpha*=fa;c.translate(p.dir*k*80*s,k*60*s);c.rotate(p.dir*k*1.6);cap(1);c.restore()}}
 c.restore()}

// ----- Vẽ quái mới -----
function drawShroom(c,f,t,flash){const F=v=>flash?'#fff':v;const cc=MUSHC[(f.home|0)%2?1:0];c.save();c.translate(f.x,f.y);c.scale(f.face,1);c.strokeStyle='#120a06';c.lineWidth=2.5;c.lineJoin='round';
 const ph=(f.walk||0)*10,mv=f.mv,bob=mv?Math.abs(Math.sin(ph))*4:Math.sin(t*2)*1.5,puff=f.wind>0;
 for(const sd of [-1,1]){c.fillStyle=F('#c8bca8');c.save();c.translate(sd*8,-12);c.rotate(mv?Math.sin(ph+(sd>0?0:3))*.5:0);rr(c,-4,0,8,14,3);c.fill();c.stroke();c.restore()}
 c.translate(0,-bob);c.fillStyle=F('#f0e8d8');c.beginPath();c.moveTo(-14,-10);c.quadraticCurveTo(-16,-34,-10,-44);c.lineTo(10,-44);c.quadraticCurveTo(16,-34,14,-10);c.closePath();c.fill();c.stroke();
 c.fillStyle='#120a06';c.beginPath();c.ellipse(2,-28,2.6,3.6,0,0,7);c.ellipse(10,-28,2.2,3.2,0,0,7);c.fill();c.beginPath();c.arc(6,-20,3,0,Math.PI);c.fill();
 c.save();c.translate(0,-44);c.scale(1+(puff?Math.sin(t*30)*.05:0),1);c.fillStyle=F(cc[0]);c.beginPath();c.moveTo(-28,4);c.bezierCurveTo(-30,-28,-10,-32,0,-32);c.bezierCurveTo(10,-32,30,-28,28,4);c.quadraticCurveTo(0,-4,-28,4);c.closePath();c.fill();c.stroke();
 c.fillStyle=F(cc[1]);for(const [bx,by,r] of [[-14,-14,5],[4,-22,6],[16,-8,4],[-4,-6,3.5]]){c.beginPath();c.arc(bx,by,r,0,7);c.fill()}c.restore();
 if(puff){c.save();c.globalCompositeOperation='lighter';glow(c,0,-60,50,'rgba(200,255,140,1)',.5);c.restore()}
 c.restore()}
function drawBeetle(c,f,t,flash){const F=v=>flash?'#fff':v;c.save();c.translate(f.x,f.y);c.scale(f.face,1);c.strokeStyle='#0a0606';c.lineWidth=2.5;c.lineJoin='round';
 const ph=(f.walk||0)*16,mv=f.mv||f.lunge>0;
 for(let i=0;i<3;i++)for(const sd of [-1,1]){c.save();c.translate(-12+i*14,-14);c.rotate(sd*.5+(mv?Math.sin(ph+i*2+(sd>0?0:1.5))*.4:0)+Math.PI/2*.2);c.strokeStyle='#0a0606';c.lineWidth=6;c.beginPath();c.moveTo(0,0);c.lineTo(sd*6,16);c.stroke();c.strokeStyle=F('#3a2a1e');c.lineWidth=3;c.stroke();c.restore()}
 const g=c.createLinearGradient(0,-50,0,-10);g.addColorStop(0,F('#5a7a3a'));g.addColorStop(1,F('#2a3a1e'));c.fillStyle=g;c.beginPath();c.ellipse(-4,-28,32,20,0,0,7);c.fill();c.stroke();
 c.strokeStyle='#0a0606';c.beginPath();c.moveTo(-4,-48);c.lineTo(-4,-10);c.stroke();c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.ellipse(-14,-38,10,5,-.3,0,7);c.fill();
 c.strokeStyle='rgba(200,255,140,.6)';c.lineWidth=1.5;for(const sd of [-1,1]){c.beginPath();c.moveTo(-4+sd*4,-44);c.quadraticCurveTo(-4+sd*20,-30,-4+sd*10,-14);c.stroke()}c.strokeStyle='#0a0606';c.lineWidth=2.5;
 c.fillStyle=F('#3a2a1e');c.beginPath();c.ellipse(28,-24,12,11,0,0,7);c.fill();c.stroke();
 c.fillStyle=F('#6a4a2a');c.beginPath();c.moveTo(32,-30);c.quadraticCurveTo(52,-40,56,-60);c.quadraticCurveTo(48,-42,36,-22);c.closePath();c.fill();c.stroke();
 c.fillStyle=f.lunge>0||f.wind>0?'#ff5a3a':'#c8ff8a';c.beginPath();c.arc(34,-26,2.6,0,7);c.fill();
 c.restore()}
function drawMoth(c,f,t,flash){const F=v=>flash?'#fff':v;const bob=Math.sin(t*3+f.home)*8;c.save();c.translate(f.x,f.y);
 c.fillStyle='rgba(10,20,15,.25)';c.beginPath();c.ellipse(0,0,24,7,0,0,7);c.fill();
 c.translate(0,-76+bob);c.scale(f.face,1);c.strokeStyle='#120a1a';c.lineWidth=2;const fl=Math.sin(t*14)*.35;
 c.save();c.globalCompositeOperation='lighter';glow(c,0,0,60,'rgba(200,255,140,1)',.3+(f.wind>0?.3:0));c.restore();
 for(const sd of [-1,1]){c.save();c.scale(1,1);c.rotate(sd*fl*.4);
  c.fillStyle=F('#8ad0a0');c.beginPath();c.moveTo(0,0);c.bezierCurveTo(sd*-8,-34,sd*-40,-40,sd*-44,-14);c.bezierCurveTo(sd*-40,0,sd*-14,4,0,0);c.closePath();c.fill();c.stroke();
  c.fillStyle=F('#5a8aa8');c.beginPath();c.moveTo(0,2);c.bezierCurveTo(sd*-10,20,sd*-30,26,sd*-30,14);c.bezierCurveTo(sd*-26,4,sd*-10,2,0,2);c.closePath();c.fill();c.stroke();
  c.fillStyle=F('#ffe08a');c.beginPath();c.arc(sd*-28,-18,5,0,7);c.fill();c.fillStyle='#120a1a';c.beginPath();c.arc(sd*-28,-18,2,0,7);c.fill();c.restore()}
 c.fillStyle=F('#d8d0b8');c.beginPath();c.ellipse(4,2,8,14,-.2,0,7);c.fill();c.stroke();
 c.strokeStyle='#120a1a';c.lineWidth=1.5;c.beginPath();c.moveTo(8,-10);c.quadraticCurveTo(16,-22,22,-20);c.moveTo(6,-11);c.quadraticCurveTo(10,-24,16,-26);c.stroke();
 c.fillStyle='#120a1a';c.beginPath();c.arc(9,-6,2,0,7);c.fill();
 c.restore()}
function drawTreant(c,f,t,flash){const F=v=>flash?'#fff':v;c.save();c.translate(f.x,f.y);c.scale(f.face,1);c.strokeStyle='#0a0606';c.lineWidth=2.6;c.lineJoin='round';c.lineCap='round';
 const ph=(f.walk||0)*7,mv=f.mv,cast=f.wind>0;
 for(const sd of [-1,1]){c.save();c.translate(sd*12,-30);c.rotate(mv?Math.sin(ph+(sd>0?0:3))*.35:0);c.fillStyle=F('#4a3220');c.beginPath();c.moveTo(-8,0);c.lineTo(-10,30);c.lineTo(10,30);c.lineTo(8,0);c.closePath();c.fill();c.stroke();c.restore()}
 const g=c.createLinearGradient(-26,0,26,0);g.addColorStop(0,F('#4a3220'));g.addColorStop(.6,F('#7a5434'));g.addColorStop(1,F('#4a3220'));c.fillStyle=g;
 c.beginPath();c.moveTo(-24,-26);c.quadraticCurveTo(-30,-80,-18,-120);c.lineTo(18,-120);c.quadraticCurveTo(30,-80,24,-26);c.closePath();c.fill();c.stroke();
 c.strokeStyle='rgba(30,15,5,.5)';c.lineWidth=2;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(i*10,-30);c.lineTo(i*8,-110);c.stroke()}c.strokeStyle='#0a0606';c.lineWidth=2.6;
 c.fillStyle='#120606';c.beginPath();c.ellipse(4,-92,5,6,0,0,7);c.ellipse(16,-92,4,5,0,0,7);c.fill();
 c.save();c.globalCompositeOperation='lighter';glow(c,10,-92,16,cast?'rgba(200,255,140,1)':'rgba(170,80,220,1)',.8);c.restore();
 c.fillStyle='#120606';c.beginPath();c.moveTo(0,-74);c.quadraticCurveTo(10,-66,20,-74);c.quadraticCurveTo(10,-70,0,-74);c.fill();
 const arm=(x,a)=>{c.save();c.translate(x,-90);c.rotate(a);c.strokeStyle='#0a0606';c.lineWidth=11;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(14,20,8,44);c.moveTo(8,44);c.lineTo(0,56);c.moveTo(8,44);c.lineTo(16,56);c.stroke();c.strokeStyle=F('#6a4a2a');c.lineWidth=7;c.stroke();c.restore()};
 arm(-20,cast?-2.4:.3+Math.sin(ph)*.2);arm(20,cast?-2.6:-.3-Math.sin(ph)*.2);
 c.strokeStyle='#0a0606';c.lineWidth=7;for(const [x0,a] of [[-12,-2],[0,-1.6],[12,-1.1]]){c.beginPath();c.moveTo(x0,-118);c.lineTo(x0+Math.cos(a)*30,-118+Math.sin(a)*30);c.stroke()}c.strokeStyle=F('#5a3e26');c.lineWidth=4;for(const [x0,a] of [[-12,-2],[0,-1.6],[12,-1.1]]){c.beginPath();c.moveTo(x0,-118);c.lineTo(x0+Math.cos(a)*30,-118+Math.sin(a)*30);c.stroke()}
 drawGShroom(c,-14,-118,.35,t,4);
 c.restore()}
function drawRootlord(c,f,t,flash){const F=v=>flash?'#fff':v;c.save();c.translate(f.x,f.y);c.scale(f.face,1);c.strokeStyle='#0a0606';c.lineWidth=2.8;c.lineJoin='round';c.lineCap='round';
 const rage=f.phase>=3||f.enraged,spray=f.breathT>0,raise=f.wind>0||f.atkT>0;
 c.rotate(f.mode==='charge'&&!f.cwind?.08:0);
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-150,220,rage?'rgba(200,60,220,.6)':'rgba(140,220,90,.45)',.45+Math.sin(t*2.5)*.1);c.restore();
 // rễ chân (vẽ bằng chuỗi vòng tròn liền mạch)
 const root=(bx,by,a0,len,ph,col)=>{const pts=[];let x=bx,y=by,a=a0;for(let i=0;i<=12;i++){pts.push([x,y,22*(1-i/13)+3]);a+=Math.sin(t*1.6+ph+i*.4)*.1;x+=Math.cos(a)*len/12;y+=Math.sin(a)*len/12*.6}
  c.fillStyle='#0a0606';for(const [px,py,r] of pts){c.beginPath();c.arc(px,py,r+2.6,0,7);c.fill()}c.fillStyle=F(col);for(const [px,py,r] of pts){c.beginPath();c.arc(px,py,r,0,7);c.fill()}};
 for(let i=0;i<4;i++)root(-50+i*30,-50,Math.PI*(.92-i*.13),150,i,'#3a2a1e');
 // thân
 const g=c.createLinearGradient(-90,0,90,0);g.addColorStop(0,F('#3a2618'));g.addColorStop(.55,F('#6a4a2e'));g.addColorStop(1,F('#3a2618'));c.fillStyle=g;
 c.beginPath();c.moveTo(-80,-40);c.bezierCurveTo(-100,-140,-80,-230,-50,-270);c.lineTo(50,-270);c.bezierCurveTo(80,-230,100,-140,80,-40);c.quadraticCurveTo(0,-20,-80,-40);c.closePath();c.fill();c.stroke();
 c.strokeStyle='rgba(20,10,5,.55)';c.lineWidth=3;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*28,-40);c.bezierCurveTo(i*30,-120,i*22,-200,i*14,-266);c.stroke()}
 // mảng mục tím
 c.fillStyle=F(rage?'#7a2a8a':'#4a2a5a');for(const [bx,by,r] of [[-50,-120,18],[-30,-210,14],[56,-170,16],[30,-80,12]]){c.beginPath();c.ellipse(bx,by,r,r*.7,0,0,7);c.fill()}c.strokeStyle='#0a0606';c.lineWidth=2.8;
 // tán cành chết + nấm
 const br=(x0,y0,a,l,d)=>{const x1=x0+Math.cos(a)*l,y1=y0+Math.sin(a)*l;c.strokeStyle='#0a0606';c.lineWidth=d*2+4;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.strokeStyle=F('#4a3220');c.lineWidth=d*2;c.stroke();if(d>3){br(x1,y1,a-.55+Math.sin(t+d)*.04,l*.7,d-2.5);br(x1,y1,a+.5,l*.7,d-2.5)}};
 br(-30,-262,-Math.PI/2-.5,70,10);br(30,-262,-Math.PI/2+.45,74,10);
 drawGShroom(c,-60,-250,.6,t,1);drawGShroom(c,64,-240,.5,t,2);
 // mảnh trời trong ngực
 c.save();c.globalCompositeOperation='lighter';glow(c,-8,-150,60,'rgba(255,220,120,1)',.7+Math.sin(t*3)*.2);c.restore();
 c.fillStyle='#ffd27a';c.beginPath();c.moveTo(-26,-150);c.lineTo(-10,-190);c.lineTo(10,-158);c.lineTo(-6,-120);c.closePath();c.fill();c.stroke();c.fillStyle='#fff';c.fillRect(-12,-164,3,3);c.fillRect(-4,-148,2,2);
 c.strokeStyle='#0a0606';c.lineWidth=6;c.beginPath();c.moveTo(-36,-170);c.lineTo(-20,-150);c.moveTo(20,-176);c.lineTo(8,-150);c.moveTo(-30,-118);c.lineTo(-14,-130);c.stroke();c.strokeStyle=F('#4a3220');c.lineWidth=3;c.stroke();c.strokeStyle='#0a0606';c.lineWidth=2.8;
 // mặt
 for(const [ex,er] of [[30,13],[60,11]]){c.fillStyle='#120606';c.beginPath();c.ellipse(ex,-212,er,er*.8,0,0,7);c.fill();c.save();c.globalCompositeOperation='lighter';glow(c,ex,-212,er*1.6,rage?'rgba(255,80,200,1)':'rgba(200,255,120,1)',.9);c.restore()}
 c.strokeStyle='#0a0606';c.lineWidth=5;c.beginPath();c.moveTo(14,-232);c.lineTo(42,-224);c.moveTo(50,-226);c.lineTo(72,-232);c.stroke();c.lineWidth=2.8;
 c.fillStyle='#120606';c.beginPath();c.ellipse(46,-180,spray?20:14,spray?14:5,0,0,7);c.fill();c.stroke();if(spray){c.save();c.globalCompositeOperation='lighter';glow(c,56,-180,44,'rgba(200,255,140,1)',.9);c.restore()}
 // rễ trước + tay rễ
 for(let i=0;i<3;i++)root(-30+i*36,-46,Math.PI*(.6-i*.16),170,i+5,'#5a3e26');
 const arm=(x,a)=>{c.save();c.translate(x,-200);c.rotate(a);root(0,0,Math.PI/2,150,9,'#5a3e26');c.restore()};
 arm(-70,raise?.6:.25+Math.sin(t*1.5)*.06);arm(76,raise?-2.2:-.3-Math.sin(t*1.5)*.06);
 if(f.stagT>0){c.fillStyle='#ffe14d';for(let i=0;i<3;i++){const a=t*4+i*2.1;c.save();c.translate(Math.cos(a)*40,-320+Math.sin(a)*8);c.beginPath();for(let j=0;j<10;j++){const r=j%2?3:7;c.lineTo(Math.cos(j*.628)*r,Math.sin(j*.628)*r)}c.fill();c.restore()}}
 c.restore()}

// ----- Đòn đánh -----
function foeStrike7(f,F){const dm=F.dmg*(f.elite?1.5:1);
 if(f.type==='moth'){const a=Math.atan2(P.y-f.y,P.x-f.x),v=280;G.proj.push({k:'spore',x:f.x+f.face*16,y:f.y,z:-70,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:13,life:3,max:3,a:0,hostile:1,dmg:dm,src:f,hits:new Set(),mul:0});sfx('cast');return 1}
 if(f.type==='shroom'){const x=f.x,y=f.y;tele(x,y,96,.15,()=>{if(!f.dead&&Dd(P,{x,y})<100){hurtP(dm,f);chill(1.6,'Trúng bào tử: chậm','#c8ff8a')}ring(x,y,96,'#c8ff8a');for(let k=0;k<14;k++)part({x,y,z:-40,vx:rand(-200,200),vz:-rand(30,140),d:.7,s:rand(3,6),col:Math.random()<.5?'#c8ff8a':'#e8ffb0',add:1});sfx('hit')});return 1}
 if(f.type==='beetle'){const s=Math.sign(P.x-f.x)||1;f.face=s;f.lunge=.42;f.lhit=0;const ang=Math.atan2(P.y-f.y,P.x-f.x);f.lvx=Math.cos(ang)*640;f.lvy=Math.sin(ang)*640*.6;dust(f.x,f.y);return 1}
 if(f.type==='treant'){const x=P.x,y=P.y;tele(x,y,70,.6,()=>{if(Dd(P,{x,y})<74){hurtP(dm,f);root(1.1,'Bị rễ quấn!')}fx('boom',x,y,{r:70,col:'#8ad04a',d:.4});for(let k=0;k<8;k++)part({x:x+rand(-40,40),y,z:-rand(0,30),vz:-rand(80,200),d:.5,s:rand(4,7),col:'#6a4a2a'});G.shake=Math.max(G.shake,4);sfx('boom')});return 1}
 return 0}

// ----- Hội thoại Bà Đồng Rễ -----
function druidTalk(q){const L={
 druid:['Ồ... đứa trẻ thức tỉnh ở Làng Sương Mai đã quay về. Ta chờ ngươi lâu lắm rồi.','Ngươi đang đứng dưới chân ngôi làng nơi ngươi bắt đầu. Rễ của Cội Nguồn ôm lấy cả vùng đất này.','Mảnh trời cuối cùng rơi trúng tim Cội Nguồn. Sức mạnh của nó khiến cây mục rữa, và Cội Vương thức dậy.','Rừng nấm ngoài kia đã hóa điên. Hãy bắt đầu với lũ Nấm Lang Thang. Đừng đứng gần khi chúng phồng mũ lên.'],
 shroom:['Nấm Lang Thang phun bào tử khi phồng mũ. Trúng bào tử sẽ bị chậm.'],
 beetle:['Bọ Giáp Rễ lao rất nhanh. Thấy nó cúi đầu thì né sang bên.'],
 moth:['Bướm Lân Quang bắn bụi phấn từ xa. Cứ áp sát mà đánh.'],
 treant:['Mộc Tinh gọi rễ quấn dưới chân ngươi. Thấy vòng sáng thì chạy ra khỏi đó.'],
 boss7:['Cội Vương ở Lõi Cội Nguồn. Rễ của nó đâm lên từ đất, còn bão bào tử thì làm ngươi chậm lại.','Lấy lại mảnh trời, và Cội Nguồn sẽ khỏe lại. Bầu trời cũng vậy.'],
 gate7:['Cổng Cội Nguồn đã mở. Hừng Đông đang chờ ngươi ở phía bên kia.']}[q]||['Rễ cây hôm nay thở nhẹ hơn rồi.'];
 return{lines:L,end:()=>{if(q==='druid')questProg('druid',1)}}}
