'use strict';
// ================= THÚ CƯỠI HOANG DÃ =================
// Thỉnh thoảng một con thú hoang xuất hiện ngoài bãi săn (không có trong làng/thành).
// Lại gần, bấm E để thuần phục: dừng vạch sáng trong vùng xanh 3 lần. Trượt 2 lần là nó bỏ chạy.
// Đã thuần phục: phím R (hoặc nút Cưỡi) để lên/xuống. Đánh, dùng kỹ năng hoặc lướt né sẽ tự nhảy xuống.
const MOUNTS={
 deer:{n:'Lộc Sương',reg:[0],col:'#c9945a',col2:'#f3e2c4',acc:'#e8d8b8',head:'deer',ant:'antler',tail:'short',len:30,h:13,leg:28,spd:.35,d:'Hươu non ở đồng cỏ Sương Mai. Hiền lành, chạy nhẹ như sương.'},
 wolfm:{n:'Sói Tro',reg:[1],col:'#6f6a72',col2:'#c8c0b8',acc:'#ff8a3a',head:'wolf',tail:'bushy',len:32,h:13,leg:24,spd:.4,eye:'#ff9a3a',d:'Sói lớn sống giữa rừng tro. Lông còn vương mùi khói.'},
 ram:{n:'Dương Tuyết',reg:[2],col:'#eef2f8',col2:'#ffffff',acc:'#b89a6a',head:'ram',ant:'curl',tail:'short',len:31,h:16,leg:22,spd:.3,fluff:1,d:'Cừu núi lông dày, đạp băng không trượt.'},
 starfox:{n:'Hồ Tinh Tú',reg:[3],col:'#5a4a9a',col2:'#e8dcff',acc:'#c8a0ff',head:'fox',tail:'multi',len:28,h:11,leg:22,spd:.45,glow:'rgba(200,160,255,1)',d:'Cáo ba đuôi rơi xuống cùng một ngôi sao băng.'},
 nightmare:{n:'Hắc Mã Hoàng Hôn',reg:[4],col:'#2a1e2e',col2:'#3e2c44',acc:'#ff7a3d',head:'horse',mane:'flame',tail:'flame',len:34,h:13,leg:32,spd:.5,eye:'#ff8a3a',glow:'rgba(255,120,60,1)',d:'Ngựa đen bờm lửa, chỉ hiện ra lúc trời chạng vạng.'},
 kelpie:{n:'Thủy Mã San Hô',reg:[5],col:'#2fa7a0',col2:'#bff5ea',acc:'#ff8fb0',head:'horse',mane:'fin',tail:'fin',len:33,h:13,leg:30,spd:.45,glow:'rgba(120,240,230,1)',d:'Ngựa nước của Hải Thành, bờm là vây san hô.'},
 stag:{n:'Mộc Lộc',reg:[6],col:'#6b5236',col2:'#cfe7a0',acc:'#7fcf4a',head:'deer',ant:'leaf',tail:'short',len:32,h:14,leg:30,spd:.4,d:'Hươu già của Hang Rễ, gạc mọc cả lá non.'},
 pegasus:{n:'Thiên Mã Mây',reg:[7],col:'#f4f6ff',col2:'#ffffff',acc:'#ffd27a',head:'horse',mane:'soft',tail:'long',wing:1,len:34,h:13,leg:32,spd:.55,glow:'rgba(255,240,190,1)',d:'Ngựa có cánh của Thành Mây. Vó không bao giờ chạm bụi.'},
 sandliz:{n:'Thằn Lằn Kim Sa',reg:[8],col:'#d8a440',col2:'#fff0b8',acc:'#7a4a1a',head:'lizard',tail:'lizard',len:36,h:10,leg:16,spd:.45,d:'Thằn lằn sa mạc, lưng có vảy như mặt đồng hồ.'},
 voidcat:{n:'Hư Miêu',reg:[9],col:'#1c1430',col2:'#3a2a5a',acc:'#b45cff',head:'cat',tail:'long',len:31,h:12,leg:24,spd:.6,eye:'#d08cff',glow:'rgba(180,90,255,1)',d:'Mèo bóng tối ở rìa Hư Không. Không ai nghe thấy bước chân nó.'}};
const MOUNT_HP=.02;
const MT_TOWN=['Làng Sương Mai','Thành Thiên Môn','Trấn Tuyết Ẩn','Đài Tinh Lạc','Thánh Đường Bình Minh','Hải Thành San Hô','Hang Rễ Khởi Nguyên','Thành Mây Thiên Khải','Ốc Đảo Kim Giờ','Trạm Cuối Hư Không']; // mỗi loài thuần phục: +2% máu tối đa vĩnh viễn

function mtS(){S.mounts=S.mounts||[];return S.mounts}
function mountsHere(){return Object.keys(MOUNTS).filter(k=>MOUNTS[k].reg.includes(REG.id||0))}
// ----- vẽ thú (gốc tọa độ = mặt đất, mặt hướng +x) -----
function drawMount(c,k,x,y,face,t,mv,a=1){const M=MOUNTS[k];if(!M)return 0;const L=M.leg,H=M.h,N=M.len,by=-L-H*.55;
 const MS=(typeof CSC!=='undefined'?CSC:1)*1.02;c.save();c.translate(x,y);c.scale(face*MS,MS);c.globalAlpha*=a;c.lineJoin='round';c.lineCap='round';const OL='#1a1020';c.fillStyle='rgba(20,20,40,.22)';c.beginPath();c.ellipse(0,0,N*1.15,6,0,0,7);c.fill();
 if(M.glow){c.save();c.globalCompositeOperation='lighter';glow(c,0,by,N*1.8,M.glow,.22+.08*Math.sin(t*3));c.restore()}
 const legX=[N*.62,-N*.6],ph=t*11;
 const leg=(lx,p,dark)=>{const sw=Math.sin(ph+p)*(mv?9:0),lift=Math.max(0,Math.cos(ph+p))*(mv?5:0);c.strokeStyle=OL;c.lineWidth=7.5;c.beginPath();c.moveTo(lx,by+H*.3);c.lineTo(lx+sw*.5,-L*.45-lift);c.lineTo(lx+sw,-lift);c.stroke();
  c.strokeStyle=dark?shade(M.col,-.3):M.col;c.lineWidth=5;c.stroke();c.fillStyle=M.head==='horse'||M.head==='deer'||M.head==='ram'?'#2a2024':shade(M.col,-.2);c.beginPath();c.ellipse(lx+sw+1,-lift-1,3.6,2.4,0,0,7);c.fill()};
 leg(legX[0]-4,Math.PI,1);leg(legX[1]-4,0,1);
 // đuôi
 c.save();c.translate(-N*.95,by-H*.2);const tw=Math.sin(t*4)*.25;c.rotate(tw);
 if(M.tail==='bushy'||M.tail==='multi'){const n=M.tail==='multi'?3:1;for(let i=0;i<n;i++){c.save();c.rotate((i-(n-1)/2)*.35);c.fillStyle=M.col;c.strokeStyle=OL;c.lineWidth=1.6;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-22,-14,-30,2);c.quadraticCurveTo(-20,8,0,6);c.closePath();c.fill();c.stroke();c.fillStyle=M.col2;c.beginPath();c.ellipse(-27,1,5,4,0,0,7);c.fill();c.restore()}}
 else if(M.tail==='flame'||M.tail==='fin'||M.tail==='long'){for(let i=0;i<3;i++){c.strokeStyle=i?M.acc:OL;c.lineWidth=i?4-i:6;c.globalAlpha=i?.9:1;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-18,6+i*3+Math.sin(t*6+i)*3,-30,18+i*2);c.stroke()}c.globalAlpha=1;
  if(M.tail==='flame'&&Math.random()<.3)part({x:x-face*N*1.2,y:y,z:by+16,vz:-60,d:.4,s:3,col:'#ff8a3a',add:1})}
 else if(M.tail==='lizard'){c.fillStyle=M.col;c.strokeStyle=OL;c.lineWidth=1.6;c.beginPath();c.moveTo(0,-4);c.quadraticCurveTo(-26,-2,-40,10+Math.sin(t*5)*3);c.quadraticCurveTo(-24,6,0,6);c.closePath();c.fill();c.stroke()}
 else{c.fillStyle=M.col2;c.strokeStyle=OL;c.lineWidth=1.5;c.beginPath();c.ellipse(-4,-2,6,4,-.5,0,7);c.fill();c.stroke()}
 c.restore();
 // cánh (sau thân)
 if(M.wing){c.save();c.translate(-4,by-H*.6);const fl=Math.sin(t*(mv?9:3))*.35;c.rotate(-.5+fl);c.fillStyle='#ffffff';c.strokeStyle=OL;c.lineWidth=1.6;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-12,-40,-44,-46);c.quadraticCurveTo(-34,-30,-40,-24);c.quadraticCurveTo(-26,-18,-30,-10);c.quadraticCurveTo(-14,-8,0,6);c.closePath();c.fill();c.stroke();c.strokeStyle='#d8e0f0';c.lineWidth=1;for(let i=1;i<4;i++){c.beginPath();c.moveTo(-6,0);c.lineTo(-12-i*8,-12-i*8);c.stroke()}c.restore()}
 // thân
 const g=c.createLinearGradient(0,by-H,0,by+H);g.addColorStop(0,shade(M.col,.12));g.addColorStop(.6,M.col);g.addColorStop(1,M.col2);
 c.fillStyle=g;c.strokeStyle=OL;c.lineWidth=2;c.beginPath();c.ellipse(0,by,N,H,0,0,7);c.fill();c.stroke();
 if(M.fluff){c.fillStyle='#ffffff';for(let i=0;i<7;i++){c.beginPath();c.arc(-N*.8+i*N*.27,by-H*.75+Math.sin(i*2)*2,6,0,7);c.fill()}}
 if(M.head==='lizard'){c.fillStyle=M.acc;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-N*.6+i*N*.3,by-H+1);c.lineTo(-N*.6+i*N*.3+5,by-H-7);c.lineTo(-N*.6+i*N*.3+10,by-H+1);c.fill()}}
 // yên cương
 c.fillStyle='#7a2a2a';c.strokeStyle=OL;c.lineWidth=1.4;c.beginPath();c.ellipse(-2,by-H*.8,13,5,0,0,7);c.fill();c.stroke();c.fillStyle='#e0b23c';c.fillRect(-4,by-H*.8+3,4,H*.9);
 // chân gần
 leg(legX[0]+3,0,0);leg(legX[1]+3,Math.PI,0);
 // cổ + đầu
 const tall=M.head==='horse'||M.head==='deer'||M.head==='ram',hx=N+(tall?8:12),hy=by-(tall?H+16:H*.4),bob=Math.sin(t*(mv?11:2))*(mv?2:1);
 if(tall){c.fillStyle=M.col;c.strokeStyle=OL;c.lineWidth=2;c.beginPath();c.moveTo(N*.55,by-H*.6);c.quadraticCurveTo(N*.8,hy-4,hx-4,hy+bob-4);c.lineTo(hx+4,hy+bob+8);c.quadraticCurveTo(N*.9,by,N*.8,by+H*.3);c.closePath();c.fill();c.stroke()}
 c.save();c.translate(hx,hy+bob);
 if(M.mane){const mc=M.mane==='flame'?['#ff4a1a','#ffb13d']:M.mane==='fin'?[M.acc,'#ffd0de']:['#ffffff','#ffe9b0'];for(let i=0;i<5;i++){c.fillStyle=mc[i%2];c.beginPath();const mx=-8-i*5,my=2+i*5;c.moveTo(mx,my-6);c.quadraticCurveTo(mx-10,my-2+Math.sin(t*8+i)*3,mx-6,my+6);c.lineTo(mx+3,my);c.fill()}}
 const hc=M.col;c.fillStyle=hc;c.strokeStyle=OL;c.lineWidth=2;
 if(M.head==='horse'){c.beginPath();c.ellipse(0,0,9,8,.3,0,7);c.fill();c.stroke();c.beginPath();c.ellipse(9,6,8,5.5,.5,0,7);c.fill();c.stroke();c.fillStyle=shade(hc,-.25);c.beginPath();c.arc(14,9,1.4,0,7);c.fill()}
 else if(M.head==='deer'||M.head==='ram'){c.beginPath();c.ellipse(0,0,8.5,7.5,.2,0,7);c.fill();c.stroke();c.beginPath();c.ellipse(8,4,6.5,4.5,.4,0,7);c.fill();c.stroke();c.fillStyle='#2a2024';c.beginPath();c.arc(13,5,1.8,0,7);c.fill()}
 else if(M.head==='lizard'){c.beginPath();c.ellipse(4,2,13,6,.1,0,7);c.fill();c.stroke()}
 else{c.beginPath();c.ellipse(0,0,9.5,8.5,0,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(5,-2);c.quadraticCurveTo(18,2,15,6);c.quadraticCurveTo(8,9,4,6);c.closePath();c.fill();c.stroke();c.fillStyle='#1a1020';c.beginPath();c.arc(16,4,1.6,0,7);c.fill();
  for(const s of [-1,1]){c.fillStyle=hc;c.beginPath();c.moveTo(-4+s*2,-6);c.lineTo(-1+s*3,-17);c.lineTo(4+s*1,-6);c.closePath();c.fill();c.stroke()}}
 // tai cho hươu/ngựa
 if(tall){c.fillStyle=hc;c.beginPath();c.ellipse(-5,-8,2.6,6,-.4,0,7);c.fill();c.stroke()}
 // mắt
 c.fillStyle=M.eye||'#1a1020';c.beginPath();c.arc(M.head==='lizard'?8:3,-1,M.eye?2.2:1.9,0,7);c.fill();if(M.eye){c.save();c.globalCompositeOperation='lighter';glow(c,3,-1,7,M.eye,.6);c.restore()}else{c.fillStyle='#fff';c.beginPath();c.arc(3.6,-1.7,.7,0,7);c.fill()}
 // sừng / gạc
 c.strokeStyle=M.acc;c.lineWidth=2.6;
 if(M.ant==='antler'||M.ant==='leaf'){for(const s of [0,4]){c.beginPath();c.moveTo(-2+s,-6);c.lineTo(-5+s,-18);c.lineTo(-12+s,-26);c.moveTo(-5+s,-18);c.lineTo(2+s,-27);c.moveTo(-4+s,-14);c.lineTo(-11+s,-17);c.stroke()}
  if(M.ant==='leaf'){c.fillStyle='#8fe05a';for(const [lx,ly] of [[-12,-27],[2,-28],[-8,-27],[6,-27]]){c.beginPath();c.ellipse(lx,ly,3.5,2,.6,0,7);c.fill()}}}
 else if(M.ant==='curl'){c.lineWidth=4;c.beginPath();c.arc(-3,-3,8,-2.6,1.2);c.stroke();c.strokeStyle=shade(M.acc,-.25);c.lineWidth=1;c.beginPath();c.arc(-3,-3,8,-2.6,1.2);c.stroke()}
 c.restore();c.restore();return (L+H*1.1)*MS}

// ----- thú hoang ngoài bãi -----
function wildSpawnU(dt){G.wild=G.wild||[];if(G.wildT==null)G.wildT=22;
 const field=P.x>VEND+150&&!(G.arena)&&!P.dead,ks=mountsHere();
 for(const m of G.wild){m.t+=dt;m.life-=dt;
  if(m.flee){m.x+=m.dir*360*dt;m.mv=1;m.face=m.dir;m.a=Math.max(0,m.a-dt*.8);if(m.a<=0)m.gone=1;continue}
  m.wt-=dt;if(m.wt<=0){m.wt=rand(1.5,3.5);m.vx=Math.random()<.4?0:rand(-60,60);m.vy=rand(-20,20)}
  if(!G.tame||G.tame.m!==m){m.x=clamp(m.x+m.vx*dt,VEND+120,ARENA[0]-120);m.y=clamp(m.y+m.vy*dt,TOP+20,BOT-10);m.mv=Math.abs(m.vx)>5;if(m.vx)m.face=Math.sign(m.vx)}else m.mv=0;
  // bị tấn công gần đó thì hoảng sợ bỏ chạy
  if(!G.tame&&Dd(P,m)<230&&(P.atk||P.cast)){m.flee=1;m.dir=Math.sign(m.x-P.x)||1;callout(MOUNTS[m.k].n+' hoảng sợ bỏ chạy!','#ffd27a',m.x,m.y-80)}
  if(m.life<=0&&Math.abs(m.x-P.x)>W*.7)m.gone=1}
 G.wild=G.wild.filter(m=>!m.gone);
 if(field&&ks.length&&!G.wild.length){G.wildT-=dt;if(G.wildT<=0){G.wildT=rand(150,240);if(Math.random()<.4){const k=ks[0],side=Math.random()<.5?-1:1;let x=clamp(P.x+side*rand(380,560),VEND+200,ARENA[0]-200);
   G.wild.push({k,x,y:rand(TOP+40,BOT-30),face:1,t:0,wt:0,vx:0,vy:0,life:110,a:1,mv:0});
   ui.sys('<b>Thú hoang xuất hiện</b>','Một con '+MOUNTS[k].n+' đang lang thang gần đây. Lại gần nhẹ nhàng rồi bấm E để thuần phục.','quest');sfx('ting')}}}}
function drawWild(c,m){const M=MOUNTS[m.k];drawMount(c,m.k,m.x,m.y,m.face,G.t+m.x*.01,m.mv,m.a);
 if(!m.flee&&!G.tame&&Dd(P,m)<300){c.save();c.font="800 13px 'Be Vietnam Pro'";c.textAlign='center';c.fillStyle='rgba(10,6,18,.6)';const w=c.measureText(M.n).width+16;c.fillRect(m.x-w/2,m.y-(M.leg+M.h)*1.6-60,w,20);c.fillStyle='#ffe9a8';c.fillText(M.n,m.x,m.y-(M.leg+M.h)*1.6-45);c.restore()}
 const T=G.tame;if(T&&T.m===m){const bw=180,bx=m.x-bw/2,lo=m.y+42>(G.camY||0)+H-120,by=lo?m.y-(M.leg+M.h)*1.6-40:m.y+42;c.save();c.fillStyle='rgba(10,6,18,.85)';c.strokeStyle='#ffd27a';c.lineWidth=2;c.beginPath();c.roundRect(bx-8,by-24,bw+16,48,9);c.fill();c.stroke();
  c.font="800 12px 'Be Vietnam Pro'";c.textAlign='center';c.fillStyle='#ffe9a8';icTextC(c,'Thuần phục '+'♥'.repeat(T.hits)+'♡'.repeat(3-T.hits)+(T.miss?'  ✕'.repeat(T.miss):''),m.x,by-7);
  c.fillStyle='#3a2a44';c.fillRect(bx,by,bw,14);c.fillStyle=T.flash>0?'#ffffff':'#4fe08a';c.fillRect(bx+bw*T.z0,by,bw*(T.z1-T.z0),14);c.strokeStyle='#bfffcf';c.lineWidth=1.5;c.strokeRect(bx+bw*T.z0,by,bw*(T.z1-T.z0),14);
  c.fillStyle='#fff';c.strokeStyle='#22161c';c.lineWidth=1.5;c.beginPath();c.rect(bx+bw*T.pos-3,by-5,6,24);c.fill();c.stroke();c.restore()}}

// ----- thuần phục -----
function tameStart(m){const w=.22;const c0=rand(.2,.8-w);G.tame={m,pos:0,dir:1,spd:1.1,z0:c0,z1:c0+w,hits:0,miss:0,flash:0,cool:.25};m.vx=m.vy=0;m.face=Math.sign(P.x-m.x)||1;P.face=-m.face;sfx('ui')}
function tameU(dt){const T=G.tame;if(!T)return;const m=T.m;P.lock=Math.max(P.lock,.15);T.flash-=dt;T.cool-=dt;
 T.pos+=T.dir*T.spd*dt;if(T.pos>1){T.pos=1;T.dir=-1}if(T.pos<0){T.pos=0;T.dir=1}
 if(m.flee||Dd(P,m)>200){G.tame=null;return}
 if(T.cool<=0&&tap('talk')){T.cool=.25;const gr=Math.min(.06,T.spd*dt*1.2+.015);if(T.pos>=T.z0-gr&&T.pos<=T.z1+gr){T.hits++;T.flash=.15;sfx('ting');sparkRise(m.x,m.y,'#ffd27a',8);
   if(T.hits>=3){tameDone(m);return}const w=Math.max(.12,(T.z1-T.z0)*.75);const c0=rand(.05,.95-w);T.z0=c0;T.z1=c0+w;T.spd*=1.3}
  else{T.miss++;sfx('hit');G.shake=5;callout('Nó giật mình!','#ff9a7a',m.x,m.y-90);m.x+=m.face*-30;
   if(T.miss>=2){G.tame=null;m.flee=1;m.dir=Math.sign(m.x-P.x)||1;callout(MOUNTS[m.k].n+' đã bỏ chạy...','#ffb0a0',m.x,m.y-80)}}}}
function tameDone(m){G.tame=null;m.gone=1;const k=m.k,M=MOUNTS[k],L=mtS(),neu=!L.includes(k);if(neu)L.push(k);S.mount=k;
 ring(m.x,m.y,110,'#ffd27a');sparkRise(m.x,m.y,'#ffe9a8',30);sfx('lvl');
 ui.sys('<b>Đã thuần phục: '+M.n+'</b>',(neu?'Loài mới! +2% máu tối đa vĩnh viễn. ':'')+'Bấm R (hoặc nút Cưỡi) để lên/xuống thú. Tốc chạy khi cưỡi +'+Math.round(M.spd*100)+'%.','new');
 if(typeof checkUnlocks==='function')checkUnlocks();rideOn(k);buildSkills();save()}

// ----- cưỡi -----
function rideOn(k){if(!k||!MOUNTS[k])return;P.ride=k;S.mount=k;refresh();dustRing(P.x,P.y);sfx('dodge')}
function rideOff(quiet){if(!P.ride)return;P.ride=null;refresh();if(!quiet){dustRing(P.x,P.y);sfx('dodge')}}
function rideU(){if(mode!=='play'||!P)return;const L=mtS();
 if(tap('mount')&&L.length&&!G.tame&&!P.dead){if(P.ride)rideOff();else rideOn(S.mount&&L.includes(S.mount)?S.mount:L[0])}
 if(P.ride&&(P.atk||P.cast||P.dodge||P.dead||P.hidden))rideOff(P.dead)}

const _secretsUM=secretsU;
secretsU=function(dt){_secretsUM(dt);wildSpawnU(dt);tameU(dt);rideU();G.tameM=null;
 if(!G.tame&&!G.near&&!G.chest&&!G.portal&&!G.glyph&&!P.ride)for(const m of G.wild||[])if(!m.flee&&Dd(P,m)<90){G.tameM=m;if(tap('talk')&&mode==='play')tameStart(m);break}};

// tốc chạy khi cưỡi + máu theo số loài đã thuần phục
const _deriveM=derive;
derive=function(){const d=_deriveM();const n=(S.mounts||[]).length;if(n)d.hp=Math.round(d.hp*(1+n*MOUNT_HP));if(typeof P!=='undefined'&&P&&P.ride&&MOUNTS[P.ride])d.spd*=1+MOUNTS[P.ride].spd;return d};

// vẽ người cưỡi
const _drawPlayerM=drawPlayer;
drawPlayer=function(c){if(!P.ride||P.hidden)return _drawPlayerM(c);const M=MOUNTS[P.ride];const seat=drawMount(c,P.ride,P.x,P.y,P.face,G.t,P.mv,1);
 const y0=P.y,w0=P.walk,m0=P.mv;P.y=y0-seat+14;P.mv=0;try{_drawPlayerM(c)}finally{P.y=y0;P.mv=m0;P.walk=w0}
 if(M.glow&&Math.random()<.25)part({x:P.x+rand(-20,20),y:P.y,z:-rand(0,20),vz:-30,d:.6,s:2.5,col:M.acc,add:1})};

// nút Cưỡi trên thanh kỹ năng (chỉ hiện khi đã có thú)
const _slotDefsM=slotDefs;
slotDefs=function(){const L=_slotDefsM();if(S&&(S.mounts||[]).length)L.push({id:'mount',key:(typeof keyLabel==='function'&&KM.mount?keyLabel(KM.mount[0]):'R'),icon:'mount',name:'Cưỡi thú',sm:1});return L};
const _drawIconM=drawIcon;
drawIcon=function(c,id,s){if(id!=='mount')return _drawIconM(c,id,s);c.clearRect(0,0,s,s);const g=c.createRadialGradient(s/2,s/2,s*.1,s/2,s/2,s*.6);g.addColorStop(0,'#5a3a1e');g.addColorStop(1,'#20140c');c.fillStyle=g;c.fillRect(0,0,s,s);
 const k=S&&S.mount||'deer',M=MOUNTS[k]||MOUNTS.deer,MS=1.02*(typeof CSC!=='undefined'?CSC:1),w=M.len*2.9*MS,h=(M.leg+M.h+34+(M.wing?18:0))*MS,sc=Math.min(s*.76/w,s*.62/h);
 c.save();c.translate(s/2-M.len*.3*sc*MS,s/2+h*sc*.56);c.scale(sc,sc);drawMount(c,k,0,0,1,0,0,1);c.restore()};

// bảng Thú Cưỡi trong Hệ Thống
function mountPanel(){const L=mtS(),all=Object.keys(MOUNTS);
 return`<h4>THÚ CƯỠI · ĐÃ THUẦN PHỤC ${L.length}/${all.length}</h4><p style="color:#8fb3c9;margin:4px 0 8px">Mỗi vùng có một loài thú hoang riêng, thỉnh thoảng xuất hiện ngoài bãi săn. Mỗi loài thuần phục được: +${MOUNT_HP*100}% máu tối đa vĩnh viễn. Phím ${esc(keyLabel(KM.mount[0]))} để lên/xuống.</p><div class="ql">`+
 all.map(k=>{const M=MOUNTS[k],ok=L.includes(k),cur=S.mount===k;return`<div class="qi ${ok?(cur?'cur':'done'):'lock'}"><span class="mk">${ok?(cur?'★':'✓'):'?'}</span><div><b>${ok?esc(M.n):'???'} · +${Math.round(M.spd*100)}% tốc chạy</b><small>${ok?esc(M.d):'Xuất hiện ngoài bãi săn gần '+esc(MT_TOWN[M.reg[0]])}</small></div>${ok&&!cur?`<button class="sbtn" data-mt="${k}">Chọn</button>`:'<small></small>'}</div>`}).join('')+'</div>'}
$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-mt]');if(!b)return;S.mount=b.dataset.mt;if(P.ride)rideOn(S.mount);buildSkills();sfx('ui');save();renderSys()});

// đổi vùng: thú hoang cũ biến mất, xuống thú khi vào đấu trường trùm
const _setRegionM=setRegion;
setRegion=function(i){_setRegionM(i);if(typeof G!=='undefined'&&G){G.wild=[];G.tame=null;G.wildT=25}};
