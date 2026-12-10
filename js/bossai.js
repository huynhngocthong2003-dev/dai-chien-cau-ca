'use strict';
// ================= KỸ NĂNG RIÊNG CỦA TỪNG TRÙM =================
// Mỗi trùm vùng có một tuyệt kỹ riêng, xen vào chuỗi chiêu (cứ 3 chiêu lại dùng 1 lần, giai đoạn 3 dùng dày hơn).
// Trùm cũng ít đứng chờ hơn: sau mỗi chiêu là lao vào đánh tiếp.
const BSIG={
 boar:{n:'Lăn Gai Liên Hoàn',col:'#d9a066'},
 salam:{n:'Vệt Dung Nham',col:'#ff7a2a'},
 yeti:{n:'Bão Tuyết Hút',col:'#8ad8ff'},
 warden:{n:'Vòng Tinh Tú',col:'#c89aff'},
 nightking:{n:'Ảnh Sát Phân Thân',col:'#b04ae0'},
 abyss:{n:'Xúc Tu Giam Cầm',col:'#3ad0d0'},
 rootlord:{n:'Rễ Truy Đuổi',col:'#8ad04a'},
 seraph:{n:'Thánh Kiếm Giáng',col:'#ffe08a'},
 chronos:{n:'Tua Ngược Thời Gian',col:'#e0b050'},
 devourer:{n:'Hố Đen Nuốt Chửng',col:'#8a4aff'}};
const bDm=(f,F,m)=>F.dmg*(f.enraged?1.3:1)*m;
const bAlive=f=>!f.dead&&G.foes.includes(f);
function bSigCast(f,F){const S0=BSIG[f.type];callout('★ '+S0.n+' ★',S0.col,f.x,f.y-190,1);sfx('roar');G.shake=Math.max(G.shake,8);ring(f.x,f.y,150,S0.col);f.face=Math.sign(P.x-f.x)||f.face;const ph=f.phase;
 switch(f.type){
 case'boar':{// lao 3 lần liên tiếp, mỗi lần ngắm lại người chơi
  f.mode='charge';f.cwind=.55;f.ty=P.y;f.chit=0;f.modeT=2.4;f.chainN=ph===3?3:2;break}
 case'salam':{// lao tới người chơi, để lại vệt dung nham cháy 3 giây
  const x0=f.x,y0=f.y,x1=clamp(P.x,ARENA[0]+80,ARENA[1]-80),y1=clamp(P.y,TOP+10,BOT-10),n=7;f.mode='wait';f.modeT=1.6;f.atkT=.4;
  for(let i=0;i<=n;i++){const k=i/n,x=x0+(x1-x0)*k,y=y0+(y1-y0)*k;later(.35+i*.05,()=>{if(!bAlive(f))return;f.x=x;f.y=y;f.mv=1;dust(x,y);
   for(let t=0;t<6;t++)later(t*.5,()=>{fx('boom',x,y,{r:46,col:'#ff7a2a',d:.5});if(Dd(P,{x,y})<50)hurtP(bDm(f,F,.25),f)})})}break}
 case'yeti':{// hút người chơi về phía mình 2 giây rồi nổ băng
  f.mode='wait';f.modeT=2.6;f.atkT=2.6;const bx=f.x,by=f.y;
  for(let i=0;i<20;i++)later(i*.1,()=>{if(!bAlive(f)||P.dead)return;const dx=bx-P.x;if(Math.abs(dx)>40)P.x+=Math.sign(dx)*Math.min(Math.abs(dx),26);P.y+=(by-P.y)*.05;for(let k=0;k<2;k++)part({x:P.x+rand(-60,60),y:P.y,z:-rand(10,80),vx:Math.sign(dx)*300,vz:0,d:.4,s:3,col:'#e8f8ff',add:1})});
  tele(bx,by,190,2,()=>{if(Dd(P,{x:bx,y:by})<195){hurtP(bDm(f,F,1.3),f);chill(2.5)}fx('ice',bx,by,{d:1,r:190});ring(bx,by,190,'#8ad8ff');G.shake=14;sfx('boom')},'#8ad8ff');break}
 case'warden':{// vòng sao bay toả ra ngoài, hai đợt lệch nhau
  f.mode='wait';f.modeT=1.8;f.atkT=1;const n=ph===3?14:10;
  for(const w of [0,1])later(.5+w*.6,()=>{if(!bAlive(f))return;for(let i=0;i<n;i++){const a=(i+w*.5)/n*6.283,v=300;G.proj.push({k:'ember',x:f.x,y:f.y,z:-60,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.6,r:14,life:2.4,max:2.4,a:0,hostile:1,dmg:bDm(f,F,.55),src:f,hits:new Set(),mul:0})}ring(f.x,f.y,80,'#c89aff');sfx('cast')});break}
 case'nightking':{// biến ra sau lưng người chơi chém, lặp lại
  f.mode='wait';f.modeT=2.4;f.atkT=2.4;const reps=ph===3?3:2;
  for(let i=0;i<reps;i++)later(.4+i*.75,()=>{if(!bAlive(f)||P.dead)return;sparkRise(f.x,f.y,'#b04ae0',14);const side=(P.face||1);f.x=clamp(P.x-side*110,ARENA[0]+70,ARENA[1]-70);f.y=P.y;f.face=Math.sign(P.x-f.x)||1;sparkRise(f.x,f.y,'#b04ae0',14);
   const sx=f.x+f.face*90,sy=f.y;tele(sx,sy,110,.35,()=>{if(!bAlive(f))return;f.atkT=.3;if(Dd(P,{x:sx,y:sy})<115)hurtP(bDm(f,F,.9),f);fx('boom',sx,sy,{r:110,col:'#8a3ab0',d:.4});sfx('crit')},'#b04ae0')});break}
 case'abyss':{// xúc tu mọc thành vòng quanh người chơi, rồi đâm vào giữa
  f.mode='wait';f.modeT=2;f.atkT=.8;const cx=P.x,cy=P.y,n=8;
  for(let i=0;i<n;i++){const a=i/n*6.283,x=cx+Math.cos(a)*120,y=clamp(cy+Math.sin(a)*60,TOP,BOT);tele(x,y,50,.8,()=>{if(Dd(P,{x,y})<54){hurtP(bDm(f,F,.6),f);root(.6,'Bị xúc tu quấn!')}fx('boom',x,y,{r:50,col:'#3ad0d0',d:.4})},'#3ad0d0')}
  tele(cx,cy,70,1.5,()=>{if(Dd(P,{x:cx,y:cy})<74)hurtP(bDm(f,F,1.2),f);fx('pillar',cx,cy,{col:'rgba(80,220,220,1)',d:.5,r:40});G.shake=10;sfx('boom')},'#3ad0d0');break}
 case'rootlord':{// chuỗi rễ đâm lên, mỗi đoạn bám theo vị trí người chơi
  f.mode='wait';f.modeT=1.2;f.atkT=.6;let x=f.x,y=f.y;const n=ph===3?12:9;
  for(let i=0;i<n;i++)later(.2+i*.22,()=>{if(!bAlive(f))return;const dx=P.x-x,dy=P.y-y,d=Math.hypot(dx,dy)||1;x+=dx/d*70;y=clamp(y+dy/d*40,TOP,BOT);const X=x,Y=y;tele(X,Y,48,.35,()=>{if(Dd(P,{x:X,y:Y})<52){hurtP(bDm(f,F,.45),f);chill(1.2,'Bị rễ quấn: chậm','#c8ff8a')}fx('spike',X,Y,{d:.6})},'#8ad04a')});break}
 case'seraph':{// thánh kiếm rơi đón đầu hướng chạy của người chơi
  f.mode='wait';f.modeT=2;f.atkT=1;const n=ph===3?7:5;
  for(let i=0;i<n;i++)later(.2+i*.3,()=>{if(!bAlive(f)||P.dead)return;const lead=(P.mv?P.face*80:0),x=clamp(P.x+lead,ARENA[0]+30,ARENA[1]-30),y=P.y;tele(x,y,60,.55,()=>{if(Dd(P,{x,y})<64){hurtP(bDm(f,F,.55),f);root(.35,'Bị thánh kiếm ghim!')}fx('pillar',x,y,{col:'rgba(255,230,150,1)',d:.45,r:30});sfx('hit')},'#ffe08a')});break}
 case'chronos':{// đánh dấu chỗ đứng, 2 giây sau thời gian tua ngược: kéo người chơi về chỗ cũ và nổ
  f.mode='wait';f.modeT=1.4;f.atkT=.6;const mx=P.x,my=P.y;fx('ring',mx,my,{r:70,col:'#e0b050',d:2});
  tele(mx,my,70,2,()=>{if(P.dead)return;sparkRise(P.x,P.y,'#ffd27a',14);P.x=mx;P.y=my;hurtP(bDm(f,F,1.1),f);chill(2,'Thời gian tua ngược!','#ffd27a');fx('boom',mx,my,{r:90,col:'#e0b050',d:.5});G.shake=12;sfx('boom')},'#e0b050');
  for(let i=0;i<4;i++){const x=rand(ARENA[0]+60,ARENA[1]-60),y=rand(TOP+10,BOT-10);tele(x,y,58,1+i*.15,()=>{if(Dd(P,{x,y})<62)hurtP(bDm(f,F,.7),f);fx('boom',x,y,{r:58,col:'#e0b050',d:.4})},'#e0b050')}break}
 case'devourer':{// hố đen giữa đấu trường hút người chơi 2,5 giây rồi nổ
  f.mode='wait';f.modeT=3;f.atkT=1;const hx=(ARENA[0]+ARENA[1])/2,hy=(TOP+BOT)/2;
  for(let i=0;i<25;i++)later(i*.1,()=>{if(P.dead)return;const dx=hx-P.x,dy=hy-P.y,d=Math.hypot(dx,dy)||1;if(d>30){P.x+=dx/d*18;P.y+=dy/d*9}for(let k=0;k<3;k++){const a=rand(0,6.28),r=rand(120,220);part({x:hx+Math.cos(a)*r,y:hy+Math.sin(a)*r*.5,z:-40,vx:-Math.cos(a)*r*2,vy:-Math.sin(a)*r,d:.5,s:3,col:k?'#c8a0ff':'#ffd27a',add:1})}fx('ring',hx,hy,{r:60,col:'#8a4aff',d:.3})});
  tele(hx,hy,160,2.5,()=>{if(Dd(P,{x:hx,y:hy})<165)hurtP(bDm(f,F,1.6),f);fx('boom',hx,hy,{r:160,col:'#8a4aff',d:.7});ring(hx,hy,220,'#c8a0ff');G.shake=18;sfx('boom')},'#8a4aff');break}
 }}
// chèn tuyệt kỹ vào chuỗi chiêu
const _bossMoveSig=bossMove;
bossMove=function(f,F){if(BSIG[f.type]&&!f.hb){f.sigN=(f.sigN||0)+1;if(f.sigN>=(f.phase===3?2:3)){f.sigN=0;bSigCast(f,F);return}}
 _bossMoveSig(f,F);if(f.mode==='wait'&&f.modeT>1)f.modeT*=.75};
// Lăn Gai: hết một lần lao thì lao tiếp
const _bossUSig=bossU;
bossU=function(f,F,dt){const m0=f.mode;
 // né đạn: thấy mũi tên / phép bay tới thì lách người lên hoặc xuống
 if(f.ssCd>0)f.ssCd-=dt;if(f.ssT>0){f.ssT-=dt;f.y=clamp(f.y+f.ssV*dt,TOP+10,BOT-10)}
 else if(m0==='chase'&&!(f.ssCd>0)&&!(f.stagT>0)){for(const p of G.proj){if(p.hostile||p.deco||!p.vx)continue;const d=f.x-p.x;if(Math.sign(d)===Math.sign(p.vx)&&Math.abs(d)<280&&Math.abs(p.y-f.y)<60){f.ssCd=f.phase===3?2:3;if(Math.random()<.5){f.ssT=.3;f.ssV=(f.y<(TOP+BOT)/2?1:-1)*360;dust(f.x,f.y)}break}}}
 _bossUSig(f,F,dt);
 if(m0==='charge'&&f.mode==='wait'&&f.chainN>0){f.chainN--;f.mode='charge';f.cwind=.35;f.ty=P.y;f.face=Math.sign(P.x-f.x)||-f.face;f.chit=0;f.modeT=2.4}
 if(f.mode==='chase'&&f.modeT>1.6)f.modeT=1.6};
