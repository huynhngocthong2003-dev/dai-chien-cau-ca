'use strict';
// ================= GIAI ĐOẠN 10: TRẠM CUỐI HƯ KHÔNG & TÂM CỔNG (KẾT) =================

Object.assign(FOES,{
 voidling:{n:'Hư Linh',hp:6800,dmg:180,spd:104,rng:260,cd:2.2,xp:720,gold:[52,70],r:20,lv:61},
 echo:{n:'Bóng Phản Chiếu',hp:7600,dmg:188,spd:100,rng:86,cd:1.2,xp:760,gold:[54,72],r:17,lv:62},
 voideye:{n:'Mắt Hư Không',hp:6400,dmg:184,spd:80,rng:450,cd:2.4,xp:780,gold:[56,74],r:20,lv:63,ranged:1},
 riftbeast:{n:'Thú Khe Nứt',hp:9000,dmg:200,spd:92,rng:340,cd:2.8,xp:860,gold:[60,80],r:28,lv:64},
 devourer:{n:'Kẻ Nuốt Bình Minh',hp:320000,dmg:300,spd:100,rng:180,cd:1.05,xp:60000,gold:[10000,13000],r:90,lv:70,boss:1,stag:18000}
});
Object.assign(TITLES,{legend:{n:'Huyền Thoại Hừng Đông',d:'+35% máu, +35% sát thương',b:{hpP:.35,dmgP:.35}}});

MAINQ.push(
 {id:'dawn2',reg:9,n:'Trạm cuối cùng',o:'Nói chuyện với Hừng Đông ở Trạm Cuối Hư Không (E)',need:1,xp:15000,gold:2600},
 {id:'voidling',reg:9,n:'Những thứ không có hình',o:'Hạ Hư Linh ở Bờ Vực Hư Không',need:8,xp:17000,gold:2700},
 {id:'echo',reg:9,n:'Đối mặt với chính mình',o:'Hạ Bóng Phản Chiếu',need:10,xp:18000,gold:2800,pot:3},
 {id:'voideye',reg:9,n:'Ánh nhìn từ hư không',o:'Hạ Mắt Hư Không (đạn của chúng hút năng lượng)',need:8,xp:19000,gold:2900},
 {id:'riftbeast',reg:9,n:'Khe nứt biết đi',o:'Hạ Thú Khe Nứt',need:5,xp:20000,gold:3000},
 {id:'boss10',reg:9,n:'Kẻ Nuốt Bình Minh',o:'Hạ Kẻ Nuốt Bình Minh ở Tâm Cổng',need:1,xp:60000,gold:15000},
 {id:'gate10',reg:9,n:'Bình minh trên mọi thế giới',o:'Bước vào ánh sáng ở Tâm Cổng',need:1,xp:0});
Object.assign(QX,{dawn2:820,voidling:2100,echo:3050,voideye:3600,riftbeast:4600,boss10:6400,gate10:6790});

Object.assign(LOOK,{echo:{skin:'#2a1a3a',helm:'#1a1030',pad:'#1a1030',body:'#2a1a4a',body2:'#120a24',trim:'#c8a0ff',leg:'#120a24',boot:'#08040e',arm:'#2a1a4a',glove:'#120a24',cape:'#3a1a6a'}});
Object.assign(EYEC,{echo:'#c8a0ff'});
Object.assign(NPCV,{dawn2:'merchant'});

const R9={id:9,vend:1600,arena:[5900,6620],gate:6790,bossX:6400,boss:'devourer',bk:'boss10',
 spawns:[{x:2100,t:['voidling'],n:4,w:200},{x:2600,t:['voidling','echo'],n:4,w:220},{x:3050,t:['echo'],n:5,w:220},{x:3600,t:['echo','voideye'],n:4,w:240},
  {x:4100,t:['voideye','voidling'],n:5,w:240},{x:4600,t:['riftbeast','echo'],n:3,w:240},{x:5100,t:['riftbeast','voideye','voidling'],n:5,w:260},{x:5550,t:['echo','voideye','riftbeast'],n:5,w:240}],
 npcs:[{id:'dawn2',n:'Hừng Đông',look:'dawn',x:820,y:350,face:1},
  {id:'merchant',n:'Bà Lam',look:'alch',x:1180,y:300,face:-1},
  {id:'smith',n:'Thợ rèn Sao Băng',look:'smith',x:430,y:320,face:1},
  {id:'porter',n:'Người Giữ Cổng',look:'porter',x:260,y:430,face:1}],
 chests:[{id:'y1',x:2250,y:320},{id:'y2',x:2950,y:720},{id:'y3',x:3850,y:290},{id:'y4',x:4700,y:690},{id:'y5',x:5400,y:340},{id:'v1',x:3350,y:760,per:150,seal:1},{id:'v2',x:5200,y:250,per:160,seal:1}],
 well:{x:-9e4,y:0},stone:{x:-9e4,y:0},
 bg:[['bg_voidcamp',-196,.12],['bg_voidedge',-240,.1],['bg_gateheart',-222,.08]],
 zones:{village:['Trạm Cuối Hư Không','Trạm cuối trước tâm Cổng · Khu an toàn'],field:['Bờ Vực Hư Không','Cấp gợi ý 61–66'],arena:['Tâm Cổng','Trận cuối · Cấp gợi ý 66+']},
 mini:['Trạm Cuối','Bờ Vực','Tâm Cổng'],band:['#3a2a5a','#2a1a4a','#1a0a3a','#06020e'],gateN:'Tâm Cổng',
 gc:['#5a4a7a','#6a5a8a','#4a3a6a','#c8a0ff'],fl:['#c8a0ff','#ffd27a','#9bf0ff','#ffffff'],
 patch:['rgba(10,5,25,.3)','rgba(200,160,255,.08)'],dot:'#c8a0ff',tw:9,leaf:['#c8a0ff','#ffd27a','#ffffff'],
 tcol:[['#2a1a3a','#4a2a6a','#c8a0ff'],['#2a1a3a','#3a2a5a','#9bf0ff']],bcol:'#3a2a5a',mkPat:mkPat10,front:drawVoidFront};
REGIONS.push(R9);

function mkPat10(){const pat=(w,h,fn)=>{const o=document.createElement('canvas');o.width=w;o.height=h;fn(o.getContext('2d'),w,h);return ctx.createPattern(o,'repeat')};
 return{grass:pat(256,256,(c,w,h)=>{c.fillStyle='#4a3e62';c.fillRect(0,0,w,h);for(let i=0;i<40;i++){c.fillStyle=`rgba(${hash(i)>.5?'30,20,50':'120,100,160'},.35)`;c.beginPath();c.ellipse(hash(i+1)*w,hash(i+2)*h,8+hash(i+3)*24,4+hash(i+4)*6,0,0,7);c.fill()}
   c.strokeStyle='rgba(20,10,40,.6)';c.lineWidth=2;for(let i=0;i<6;i++){c.beginPath();let x=hash(i+50)*w,y=hash(i+51)*h;c.moveTo(x,y);for(let k=0;k<4;k++){x+=(hash(i*4+k)-.5)*40;y+=hash(i*5+k)*20;c.lineTo(x,y)}c.stroke()}
   for(let i=0;i<16;i++){c.fillStyle=['#c8a0ff','#ffd27a','#9bf0ff'][i%3];c.fillRect(hash(i+300)*w,hash(i+310)*h,2,2)}}),
  dirt:pat(256,256,(c,w,h)=>{c.fillStyle='#8a7aa8';c.fillRect(0,0,w,h);c.strokeStyle='rgba(40,30,70,.5)';c.lineWidth=2;for(let x=0;x<w;x+=64){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}for(let y=0;y<h;y+=64){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}
   c.fillStyle='rgba(255,220,140,.5)';for(let x=32;x<w;x+=64)for(let y=32;y<h;y+=64){c.beginPath();c.arc(x,y,2.4,0,7);c.fill()}}),
  stone:PAT0?PAT0.stone:PAT.stone}}

function buildProps10(){const A=(t,x,y,o={})=>PROPS.push({t,x,y,...o});
 A('fountain',980,470,{mid:1});for(const x of [560,760,1200,1420])A('lantern',x,200);A('board',640,200);A('stall',1180,196);
 A('voidtent',330,196,{s:1,v:1});A('voidtent',1480,192,{s:.8,v:2});A('memorystone',1070,530,{mid:1,s:1});
 A('banner',150,198,{col:'#c8a0ff'});A('banner',1560,198,{col:'#c8a0ff'});
 A('portal',190,500,{mid:0});A('arch',1600,198,{label:'Bờ Vực Hư Không'});
 for(let i=0;i<40;i++){const x=1750+i*112+hash(i+5)*70;if(x>ARENA[0]-80)continue;A('floatrock',x,150+hash(i+1)*20,{v:i,s:.7+hash(i+2)*.5})}
 for(let i=0;i<28;i++){const x=1750+hash(i+300)*(ARENA[0]-1850);const y=TOP+50+hash(i+310)*(BOT-TOP-60);if(y>pathTop(x)-30&&y<pathBot(x)+40)continue;A('btree',x,y,{mid:1,void:1,s:.85+hash(i+320)*.4,v:i,hp:3,max:3,shake:0,fell:0,fallT:0,dir:1,regrow:0})}
 for(let i=0;i<18;i++)A('rock',1750+hash(i+80)*4300,TOP+30+hash(i+90)*(BOT-TOP-40),{s:.5+hash(i)*.4,mid:1,col:'#4a3e62'});
 for(let i=0;i<10;i++)A('rift',1800+hash(i+400)*4000,TOP+60+hash(i+410)*(BOT-TOP-100),{mid:1,s:.6+hash(i)*.4,v:i});
 A('sign',ARENA[0]-140,198,{txt:'Ánh sáng không đi xa hơn được nữa...'});
 for(let i=0;i<6;i++)A('floatrock',ARENA[0]+20+i*140,140,{s:.6+hash(i)*.4,v:i+90});
 A('gate10',GATE_X,200);
 for(let x=-40;x<WORLD+400;x+=95+hash(x)*90)A('fbush',x,BOT+120+hash(x+2)*10,{s:.8+hash(x+3)*.6,front:1});
 PROPS.sort((a,b)=>a.y-b.y)}
function drawProp10(c,p,t,night){switch(p.t){
 case 'voidtent':drawVoidTent(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'memorystone':drawMemoryStone(c,p.x,p.y,p.s,t);return 1;
 case 'floatrock':drawFloatRock(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'rift':drawRift(c,p.x,p.y,p.s,t,p.v);return 1;
 case 'gate10':drawHeartGate(c,p.x,p.y,t,!!S.boss10);return 1}return 0}

function drawVoidTent(c,x,y,s,t,v){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;c.lineJoin='round';
 c.fillStyle=v%2?'#6a4a9a':'#3a5a9a';c.beginPath();c.moveTo(-110,0);c.lineTo(0,-170);c.lineTo(110,0);c.closePath();c.fill();c.stroke();
 c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.moveTo(-110,0);c.lineTo(0,-170);c.lineTo(-40,0);c.closePath();c.fill();
 c.fillStyle='#120a24';c.beginPath();c.moveTo(-26,0);c.lineTo(0,-60);c.lineTo(26,0);c.closePath();c.fill();c.stroke();
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-24,40,'rgba(255,200,120,1)',.6);c.restore();
 c.strokeStyle='#ffd27a';c.lineWidth=2;c.beginPath();c.moveTo(0,-170);c.lineTo(0,-196);c.stroke();c.fillStyle='#ffd27a';c.beginPath();c.moveTo(0,-196);c.lineTo(22,-188);c.lineTo(0,-180);c.closePath();c.fill();c.restore()}
function drawMemoryStone(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=OL;c.lineWidth=2.5;
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-70,80,'rgba(255,220,140,1)',.3+Math.sin(t*2)*.1);c.restore();
 c.fillStyle='#4a3e62';c.beginPath();c.moveTo(-34,0);c.lineTo(-28,-110);c.lineTo(0,-130);c.lineTo(28,-110);c.lineTo(34,0);c.closePath();c.fill();c.stroke();
 const cols=['#ff7a2a','#8ad8ff','#c89aff','#ffd27a','#3ad0c0','#8ad04a','#ffffff','#e0b050'];
 for(let i=0;i<8;i++){c.fillStyle=cols[i];c.beginPath();c.arc(-14+(i%2)*28,-100+Math.floor(i/2)*22,5,0,7);c.fill();c.stroke()}
 c.restore()}
function drawFloatRock(c,x,y,s,t,v){c.save();c.translate(x,y+Math.sin(t*.8+v)*8);c.scale(s,s);c.strokeStyle='#120a24';c.lineWidth=2.5;
 // mảnh vỡ của các thế giới cũ
 const k=v%5,top=[['#e8f4ff','#c8e0f0'],['#3aa06a','#2a7a4a'],['#ff9aa8','#2a9a9a'],['#e0c080','#c89a3a'],['#ffffff','#bfe0ff']][k];
 c.fillStyle='#4a3e62';c.beginPath();c.moveTo(-60,0);c.lineTo(60,0);c.lineTo(30,34);c.lineTo(0,60);c.lineTo(-26,30);c.closePath();c.fill();c.stroke();
 c.fillStyle=top[0];c.beginPath();c.ellipse(0,0,62,12,0,0,7);c.fill();c.stroke();
 if(k===1){c.fillStyle=top[1];c.beginPath();c.arc(-16,-20,16,0,7);c.arc(8,-28,20,0,7);c.fill();c.stroke();c.fillStyle='#5a3a22';c.fillRect(-4,-12,6,12)}
 else if(k===2){c.strokeStyle=top[0];c.lineWidth=5;c.beginPath();c.moveTo(10,0);c.lineTo(10,-26);c.moveTo(10,-14);c.lineTo(20,-24);c.stroke()}
 else if(k===3){gear(c,-10,-14,14,t*.5,'#c89a3a','#a87a2a')}
 else if(k===4){puff(c,-14,-8,12,'#ffffff');puff(c,6,-12,14,'#ffffff')}
 else{c.fillStyle='#ffffff';c.beginPath();c.moveTo(-20,0);c.lineTo(-10,-30);c.lineTo(0,0);c.closePath();c.fill();c.stroke()}
 c.restore()}
function drawRift(c,x,y,s,t,v){c.save();c.translate(x,y-50*s);c.scale(s,s);c.rotate((hash(v)-.5)*.6);
 c.save();c.globalCompositeOperation='lighter';glow(c,0,0,60,'rgba(150,80,255,1)',.35+Math.sin(t*2+v)*.1);c.restore();
 c.fillStyle='#06020e';c.strokeStyle='#c8a0ff';c.lineWidth=3;c.beginPath();c.moveTo(0,-60);c.quadraticCurveTo(16+Math.sin(t*3)*3,0,0,60);c.quadraticCurveTo(-16-Math.sin(t*3)*3,0,0,-60);c.closePath();c.fill();c.stroke();
 c.fillStyle='#ffd27a';for(let i=0;i<4;i++){c.beginPath();c.arc(Math.sin(t+i)*5,-40+i*24,1.6,0,7);c.fill()}c.restore()}
function drawHeartGate(c,x,y,t,open){c.save();c.translate(x,y);
 c.save();c.translate(0,-150);for(let i=0;i<3;i++){c.save();c.rotate(t*(i%2?.3:-.2)+i);c.strokeStyle=OL;c.lineWidth=16-i*3;c.beginPath();c.ellipse(0,0,130-i*24,44+i*16,0,0,7);c.stroke();c.strokeStyle=['#ffd27a','#c8a0ff','#9bf0ff'][i];c.lineWidth=11-i*3;c.stroke();c.restore()}
 c.fillStyle=open?'#fff8e0':'#06020e';c.beginPath();c.arc(0,0,70,0,7);c.fill();
 c.save();c.globalCompositeOperation='lighter';
 if(open){glow(c,0,0,200,'rgba(255,230,160,1)',.85);for(let i=0;i<10;i++){const a=i*.63+t;c.strokeStyle='rgba(255,240,200,.6)';c.lineWidth=3;c.beginPath();c.moveTo(Math.cos(a)*70,Math.sin(a)*70);c.lineTo(Math.cos(a)*170,Math.sin(a)*170);c.stroke()}}
 else{glow(c,0,0,90,'rgba(120,60,220,1)',.5+Math.sin(t*3)*.15);c.strokeStyle='rgba(255,210,120,.6)';c.lineWidth=3;c.beginPath();c.arc(0,0,70,t,t+1.2);c.stroke()}
 c.restore();c.restore();drawFloatRock(c,0,10,1.6,t,0);c.restore()}

// Vách hư không (thay hàng cây)
function voidWall(c,w,h){const W3=[-w,0,w];const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#06020e');g.addColorStop(1,'#2a1a4a');c.fillStyle=g;c.fillRect(0,0,w,h);
 c.save();c.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const x=hash(i+3)*w,y=hash(i+4)*160;const gg=c.createRadialGradient(x,y,0,x,y,140);gg.addColorStop(0,i%2?'rgba(150,60,220,.25)':'rgba(60,120,220,.2)');gg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gg;c.fillRect(x-140,y-140,280,280)}
 for(let i=0;i<140;i++){c.fillStyle=hash(i+7)>.8?'rgba(255,220,140,.9)':'rgba(255,255,255,.8)';const r=hash(i+8)>.9?2:1;c.fillRect(hash(i+5)*w,hash(i+9)*240,r,r)}c.restore();
 for(let i=0;i<10;i++){const x=hash(i+20)*w;for(const ox of W3){const X=x+ox;if(X<-120||X>w+120)continue;c.save();c.globalAlpha=.75;drawFloatRock(c,X,70+hash(i+21)*120,.5+hash(i+22)*.4,0,i);c.restore()}}
 c.fillStyle='#2a1e40';c.strokeStyle='#120a24';c.lineWidth=3;c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=30)c.lineTo(x,236+Math.sin(x*.05)*6+hash(x)*10);c.lineTo(w,h);c.closePath();c.fill();c.stroke()}
// tiền cảnh: đá trôi nhỏ
function drawVoidFront(c,x,y,s,v){c.save();c.translate(x,y-20+Math.sin(G.t*.8+v)*6);c.scale(s,s);c.fillStyle='#1a1030';c.strokeStyle='#06020e';c.lineWidth=2.5;c.beginPath();c.moveTo(-40,-10);c.lineTo(30,-16);c.lineTo(44,4);c.lineTo(10,24);c.lineTo(-30,14);c.closePath();c.fill();c.stroke();
 c.fillStyle='rgba(200,160,255,.5)';c.beginPath();c.arc(-6,-4,3,0,7);c.fill();c.restore()}

// Mảnh thế giới trôi đánh vỡ được (thay cây gãy)
function drawWorldShard(c,p,t){const s=p.s,sh=p.shake>0?Math.sin(t*70)*p.shake*14:0;c.save();c.translate(p.x,p.y);
 c.fillStyle='rgba(10,5,25,.35)';c.beginPath();c.ellipse(6*s,2,36*s,10*s,0,0,7);c.fill();
 const shard=a=>{c.save();c.globalAlpha*=a;c.translate(0,-70*s+Math.sin(t*1.2+p.v)*6*s);c.strokeStyle='#120a24';c.lineWidth=2.5;
  c.save();c.globalCompositeOperation='lighter';glow(c,0,-20*s,60*s,'rgba(180,120,255,1)',.3);c.restore();
  c.fillStyle='#5a4a7a';c.beginPath();c.moveTo(-34*s,0);c.lineTo(34*s,0);c.lineTo(14*s,30*s);c.lineTo(0,46*s);c.lineTo(-16*s,24*s);c.closePath();c.fill();c.stroke();
  c.fillStyle=['#e8f4ff','#3aa06a','#ff9aa8','#e0c080'][p.v%4];c.beginPath();c.ellipse(0,0,36*s,8*s,0,0,7);c.fill();c.stroke();
  c.fillStyle='#ffd27a';c.beginPath();c.moveTo(-8*s,-4*s);c.lineTo(0,-40*s);c.lineTo(8*s,-4*s);c.closePath();c.fill();c.stroke();c.restore()};
 c.strokeStyle='rgba(200,160,255,.4)';c.lineWidth=2;c.setLineDash([4,6]);c.beginPath();c.moveTo(0,0);c.lineTo(0,-24*s);c.stroke();c.setLineDash([]);
 if(!p.fell){c.translate(sh,0);const behind=P&&!P.hidden&&P.y<p.y-4&&P.y>p.y-150*s&&Math.abs(P.x-p.x)<56*s;shard(behind?.45:1)}
 else{const k=Math.min(1,p.fallT/.8),fa=p.fallT<2?1:Math.max(0,1-(p.fallT-2));if(fa>0){c.globalAlpha*=fa;c.strokeStyle='#120a24';c.lineWidth=2;for(let i=0;i<7;i++){const a=hash(p.v*3+i)*6.28,d=k*(30+hash(i)*50)*s;c.save();c.translate(Math.cos(a)*d,-70*s-Math.sin(a)*d*.5);c.rotate(a+k*3);c.fillStyle=i%2?'#5a4a7a':'#ffd27a';c.beginPath();c.moveTo(-7*s,0);c.lineTo(0,-9*s);c.lineTo(7*s,0);c.lineTo(0,9*s);c.closePath();c.fill();c.stroke();c.restore()}}}
 c.restore()}

// ----- Quái -----
function drawVoidling(c,f,t,flash){const F=v=>flash?'#fff':v;const sq=1+Math.sin(t*5+f.home)*.08;c.save();c.translate(f.x,f.y);c.scale(f.face,1);c.strokeStyle='#c8a0ff';c.lineWidth=2.5;
 c.fillStyle='rgba(10,5,25,.35)';c.beginPath();c.ellipse(0,0,24,7,0,0,7);c.fill();c.translate(0,-(f.air||0));
 c.save();c.globalCompositeOperation='lighter';glow(c,0,-26,40,'rgba(150,80,255,1)',.35);c.restore();
 c.scale(1/sq,sq);c.fillStyle=F('#120820');c.beginPath();c.moveTo(-24,0);c.quadraticCurveTo(-28,-44,0,-50);c.quadraticCurveTo(28,-44,24,0);for(let i=0;i<4;i++)c.quadraticCurveTo(18-i*12,8,12-i*12,0);c.closePath();c.fill();c.stroke();
 c.fillStyle='#ffd27a';c.beginPath();c.arc(4,-30,4,0,7);c.arc(14,-30,3,0,7);c.fill();
 c.fillStyle='rgba(200,160,255,.6)';for(let i=0;i<5;i++)c.fillRect(-16+hash(i)*30,-40+hash(i+1)*30,2,2);c.restore()}
function drawVoidEye(c,f,t,flash){const F=v=>flash?'#fff':v;const bob=Math.sin(t*2.2+f.home)*8;c.save();c.translate(f.x,f.y);c.fillStyle='rgba(10,5,25,.3)';c.beginPath();c.ellipse(0,0,22,6,0,0,7);c.fill();
 c.translate(0,-80+bob);c.strokeStyle='#120820';c.lineWidth=2.5;const ch=f.wind>0;
 c.save();c.globalCompositeOperation='lighter';glow(c,0,0,ch?70:46,'rgba(150,80,255,1)',ch?.6:.35);c.restore();
 for(let i=0;i<6;i++){const a=i*1.05+t*.6;c.strokeStyle='#120820';c.lineWidth=6;c.beginPath();c.moveTo(Math.cos(a)*22,Math.sin(a)*22);c.quadraticCurveTo(Math.cos(a+.4)*36,Math.sin(a+.4)*36,Math.cos(a)*46,Math.sin(a)*46);c.stroke();c.strokeStyle=F('#4a2a7a');c.lineWidth=3;c.stroke()}
 c.strokeStyle='#120820';c.lineWidth=2.5;c.fillStyle=F('#f0e8ff');c.beginPath();c.arc(0,0,24,0,7);c.fill();c.stroke();
 const lx=clamp((P.x-f.x)/200,-1,1)*8;c.fillStyle=ch?'#ffd27a':'#8a4aff';c.beginPath();c.arc(lx,2,12,0,7);c.fill();c.fillStyle='#06020e';c.beginPath();c.ellipse(lx,2,3,10,0,0,7);c.fill();
 c.fillStyle='#fff';c.beginPath();c.arc(lx-5,-4,3,0,7);c.fill();c.restore()}
function drawRiftBeast(c,f,t,flash){const F=v=>flash?'#fff':v;c.save();c.translate(f.x,f.y);c.scale(f.face,1);c.strokeStyle='#120820';c.lineWidth=2.6;c.lineJoin='round';const ph=(f.walk||0)*9,mv=f.mv||f.lunge>0;
 c.globalAlpha*=(f.lunge||0)>.24?.4:1;
 for(const [lx,o] of [[-26,0],[-12,3],[16,1.5],[30,4.5]]){c.save();c.translate(lx,-26);c.rotate(mv?Math.sin(ph+o)*.5:0);c.fillStyle=F('#2a1a4a');c.beginPath();c.moveTo(-5,0);c.lineTo(-3,26);c.lineTo(5,26);c.lineTo(5,0);c.closePath();c.fill();c.stroke();c.restore()}
 c.fillStyle=F('#3a2a5a');c.beginPath();c.ellipse(0,-44,44,22,0,0,7);c.fill();c.stroke();
 c.fillStyle='#06020e';c.strokeStyle='#c8a0ff';c.lineWidth=2;c.beginPath();c.moveTo(-30,-58);c.quadraticCurveTo(-4,-44+Math.sin(t*4)*3,24,-60);c.quadraticCurveTo(-4,-52,-30,-58);c.closePath();c.fill();c.stroke();c.strokeStyle='#120820';c.lineWidth=2.6;
 c.fillStyle=F('#3a2a5a');c.beginPath();c.moveTo(30,-56);c.lineTo(62,-70);c.lineTo(70,-50);c.lineTo(56,-34);c.lineTo(32,-34);c.closePath();c.fill();c.stroke();
 c.fillStyle='#ffd27a';c.beginPath();c.arc(56,-56,3,0,7);c.fill();c.save();c.globalCompositeOperation='lighter';glow(c,56,-56,10,'rgba(255,210,120,1)',.8);c.restore();
 c.fillStyle=F('#c8a0ff');for(const sx of [-20,-4,12]){c.beginPath();c.moveTo(sx,-64);c.lineTo(sx+6,-80);c.lineTo(sx+12,-62);c.closePath();c.fill();c.stroke()}
 c.strokeStyle='#120820';c.lineWidth=6;c.beginPath();c.moveTo(-42,-46);c.quadraticCurveTo(-64,-50,-70,-70);c.stroke();c.strokeStyle=F('#3a2a5a');c.lineWidth=3;c.stroke();
 c.restore()}
function drawDevourer(c,f,t,flash){const F=v=>flash?'#fff':v;const bob=Math.sin(t*1.4)*10;c.save();c.translate(f.x,f.y);
 c.fillStyle='rgba(10,5,25,.4)';c.beginPath();c.ellipse(0,0,100,24,0,0,7);c.fill();
 c.translate(0,bob);c.scale(f.face,1);c.strokeStyle='#c8a0ff';c.lineWidth=3;c.lineJoin='round';c.lineCap='round';
 const rage=f.phase>=3||f.enraged,spray=f.breathT>0,raise=f.wind>0||f.atkT>0;c.rotate(f.mode==='charge'&&!f.cwind?.1:0);
 // vòng ánh bình minh bị hút vào
 c.save();c.translate(0,-180);c.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const a=i*.45+t*(rage?1.6:.8),r=(t*60+i*30)%160+40;c.strokeStyle=`rgba(255,${180+i*5},120,${.5*(1-r/200)})`;c.lineWidth=4;c.beginPath();c.arc(0,0,r,a,a+.6);c.stroke()}glow(c,0,0,200,rage?'rgba(255,80,120,.6)':'rgba(150,80,255,.6)',.4);c.restore();
 // xúc tu bóng tối (chuỗi vòng liền)
 const tent=(bx,by,a0,len,ph,col)=>{const pts=[];let x=bx,y=by,a=a0;for(let i=0;i<=12;i++){pts.push([x,y,18*(1-i/13)+3]);a+=Math.sin(t*2+ph+i*.5)*.18;x+=Math.cos(a)*len/12;y+=Math.sin(a)*len/12*.7}
  c.fillStyle='#c8a0ff';for(const [px,py,r] of pts){c.beginPath();c.arc(px,py,r+2.4,0,7);c.fill()}c.fillStyle=F(col);for(const [px,py,r] of pts){c.beginPath();c.arc(px,py,r,0,7);c.fill()}};
 for(let i=0;i<5;i++)tent(-50+i*25,-110,Math.PI*(.95-i*.1),160,i,'#120820');
 // thân: lỗ đen hình cầu
 c.fillStyle=F('#06020e');c.beginPath();c.arc(0,-180,96,0,7);c.fill();c.stroke();
 c.save();c.beginPath();c.arc(0,-180,96,0,7);c.clip();c.fillStyle='rgba(200,160,255,.8)';for(let i=0;i<30;i++){const a=hash(i)*6.28+t*.3,r=hash(i+1)*90;c.fillRect(Math.cos(a)*r,-180+Math.sin(a)*r,2,2)}c.restore();
 // mặt nạ mặt trời vỡ
 c.save();c.translate(20,-190);c.strokeStyle='#120820';c.lineWidth=3;
 for(let i=0;i<12;i++){if(i%4===1)continue;const a=i*Math.PI/6;c.fillStyle=F('#ffd27a');c.beginPath();c.moveTo(Math.cos(a-.15)*46,Math.sin(a-.15)*46);c.lineTo(Math.cos(a)*70,Math.sin(a)*70);c.lineTo(Math.cos(a+.15)*46,Math.sin(a+.15)*46);c.closePath();c.fill();c.stroke()}
 c.fillStyle=F('#f0d8a0');c.beginPath();c.arc(0,0,48,0,7);c.fill();c.stroke();
 c.strokeStyle='#120820';c.lineWidth=3;c.beginPath();c.moveTo(-10,-48);c.lineTo(0,-20);c.lineTo(-14,6);c.lineTo(4,30);c.stroke();
 c.fillStyle='#06020e';c.beginPath();c.ellipse(-16,-8,9,12,0,0,7);c.ellipse(20,-8,9,12,0,0,7);c.fill();
 c.save();c.globalCompositeOperation='lighter';glow(c,-16,-8,14,rage?'rgba(255,60,100,1)':'rgba(180,120,255,1)',.95);glow(c,20,-8,14,rage?'rgba(255,60,100,1)':'rgba(180,120,255,1)',.95);c.restore();
 c.fillStyle='#06020e';c.beginPath();c.ellipse(2,22,spray?22:14,spray?14:4,0,0,7);c.fill();if(spray){c.save();c.globalCompositeOperation='lighter';glow(c,6,22,40,'rgba(150,80,255,1)',.9);c.restore()}
 c.restore();
 // xúc tu trước + tay
 for(let i=0;i<3;i++)tent(-20+i*30,-100,Math.PI*(.6-i*.15),170,i+6,'#1a0e30');
 c.save();c.translate(80,-200);tent(0,0,raise?-1.4:-.2,140,11,'#1a0e30');c.restore();
 if(f.stagT>0){c.fillStyle='#ffe14d';for(let i=0;i<3;i++){const a=t*4+i*2.1;c.save();c.translate(Math.cos(a)*40,-300+Math.sin(a)*8);c.beginPath();for(let j=0;j<10;j++){const r=j%2?3:7;c.lineTo(Math.cos(j*.628)*r,Math.sin(j*.628)*r)}c.fill();c.restore()}}
 c.restore()}

function foeStrike10(f,F){const dm=F.dmg*(f.elite?1.5:1);
 if(f.type==='voideye'){const a=Math.atan2(P.y-f.y,P.x-f.x),v=320;G.proj.push({k:'voidbolt',x:f.x+f.face*16,y:f.y,z:-80,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:12,life:3,max:3,a:0,hostile:1,dmg:dm,src:f,hits:new Set(),mul:0});sfx('cast');return 1}
 if(f.type==='voidling'){f.lunge=.45;f.lhit=0;const ang=Math.atan2(P.y-f.y,P.x-f.x);f.lvx=Math.cos(ang)*520;f.lvy=Math.sin(ang)*520*.6;return 1}
 if(f.type==='riftbeast'){const s=Math.sign(P.x-f.x)||1;for(let k=0;k<8;k++)part({x:f.x,y:f.y,z:-rand(10,60),vx:rand(-60,60),vz:-rand(20,60),d:.5,s:rand(3,6),col:'#8a4aff',add:1});f.x=clamp(P.x-s*160,VEND+40,ARENA[1]-40);f.y=clamp(P.y+rand(-20,20),TOP+10,BOT-10);f.face=s;
  f.lunge=.32;f.lhit=0;const ang=Math.atan2(P.y-f.y,P.x-f.x);f.lvx=Math.cos(ang)*640;f.lvy=Math.sin(ang)*640*.6;return 1}
 return 0}

function dawn2Talk(q){const L={
 dawn2:['Đây là Trạm Cuối, nơi mọi Cổng gặp nhau. Phía trước là Tâm Cổng... và kẻ đã đứng sau tất cả.','Thiên sứ sa ngã, đồng hồ ngưng đọng, cây mục rữa, biển dậy sóng... tất cả đều bị hắn đầu độc. Hắn là Kẻ Nuốt Bình Minh.','Hắn ăn ánh sáng của mọi thế giới để lớn lên. Nếu hắn nuốt được ta, sẽ không còn bình minh nào nữa.','Ta không thể chiến đấu ở đây. Nhưng ngươi thì có thể. Hãy dọn đường qua Bờ Vực Hư Không, bắt đầu với lũ Hư Linh.'],
 voidling:['Hư Linh nhảy bổ vào người. Né sang bên rồi đánh trả.'],
 echo:['Bóng Phản Chiếu mang hình dạng của những thợ săn đã thất bại ở đây. Đừng để chúng làm ngươi chùn bước.'],
 voideye:['Đạn của Mắt Hư Không hút năng lượng của ngươi. Giữ lại đủ năng lượng cho kỹ năng.'],
 riftbeast:['Thú Khe Nứt biến mất rồi hiện ra ngay sau lưng ngươi. Đừng quay lưng về phía khe nứt.'],
 boss10:['Kẻ Nuốt Bình Minh ở Tâm Cổng. Mảnh vỡ thế giới sẽ rơi xuống hút năng lượng của ngươi, hơi thở hư không thì giữ chặt ngươi tại chỗ.','Đây là trận cuối. Ta ở ngay sau lưng ngươi, như từ ngày đầu.'],
 gate10:['Ngươi làm được rồi. Bước vào ánh sáng đi. Mọi thế giới đang chờ bình minh của chúng.']}[q]||['Dù chuyện gì xảy ra, bình minh vẫn sẽ tới.'];
 return{lines:L,end:()=>{if(q==='dawn2')questProg('dawn2',1)}}}
