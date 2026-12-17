'use strict';
// ================= TRÙM ĐÁY HANG: THẦN GIỮ MỎ (tầng 60) =================
// Người đá khổng lồ mọc tinh thể bạch kim, canh giữ đáy Hầm Sâu. Mỗi đòn đều báo trước để né:
// - Dậm đất: vòng đỏ lan quanh nó, hết đếm là đất nổ.
// - Gọi đá: trần sập, bóng đen hiện dưới chân trước khi đá rớt.
// - Húc: vạch đỏ chỉ hướng, rồi lao thẳng.
// Còn nửa máu thì nổi giận: nhanh hơn, gọi thêm bọ đá và ma trơi.
// Hạ được thì rương đáy hang mới hiện. Lần đầu: thưởng lớn + 20 máu tối đa. Sau 7 ngày nó hồi lại.
const TH_FL=60,TH_RESPAWN=7;
MON.thanmo={n:'Thần Giữ Mỏ',hp:1800,dmg:22,sp:.95,def:6,xp:260,drop:[]};
const thAlive=()=>S.mine.bossD==null||S.days-S.mine.bossD>=TH_RESPAWN;
GOALS.push({k:'trumhang',n:'Hạ Thần Giữ Mỏ ở đáy Hang Đá (tầng 60)',t:s=>s.mine&&s.mine.bossK>=1});
// ---- đấu trường
function thArena(){const W=24,H=16,m=mkMap('hang',W,H);m.cave=1;m.indoor=1;m.tier=2;m.floor=TH_FL;m.farmable=()=>false;m.exits=[];m.places={};m.boss=1;m.gas=[];m.ladder=1;
 m.t.fill('k2');rect(m,2,2,W-3,H-3,'c2');for(const[a,b]of[[1,6],[1,7],[W-2,8],[W-2,9]])m.set(a,b,'c2');
 for(let y=0;y<H-1;y++)for(let x=0;x<W;x++)if(m.get(x,y)==='k2'&&m.get(x,y+1)==='c2')m.set(x,y,'j2');
 const sx=W>>1,sy=2;m.set(sx,sy,'c2');m.obj[key(sx,sy)]={k:'ladup'};m.start=[sx,sy+1];
 // trụ đá để núp
 for(const[a,b]of[[6,6],[17,6],[6,11],[17,11]]){m.obj[key(a,b)]={k:'rock',v:21,hp:99,fix:1};m.obj[key(a+1,b)]={k:'rock',v:20,hp:99,fix:1}}
 for(const[a,b]of[[3,3],[W-4,3],[3,H-4],[W-4,H-4],[9,3],[14,3]])m.deco[key(a,b)]={k:'namphat',v:0};
 m.rocks=m.rocks0=0;m.mon=[];
 if(thAlive()){const hp=Math.round(MON.thanmo.hp*(S.pace==='thong'?.65:1));m.mon.push({k:'thanmo',x:sx+.5,y:10.5,hp,hp0:hp,dmg:MON.thanmo.dmg,t:0,kb:0,kx:0,ky:0,fl:0,f:1,hop:0,tier:2,st:'wake',stT:2.2,rage:0,sum:8})}
 else if(!S.mine.chest.includes(TH_FL))m.obj[key(sx,9)]={k:'ruong',v:0};
 return m}
{const f=genHang;genHang=function(fl){return fl===TH_FL?thArena():f(fl)}}
// trụ đá trong đấu trường không đập được
{const f=mineHit;mineHit=function(m,tx,ty,o){if(o&&o.fix){toast('Trụ đá này cứng quá, đập không nổi.');sfx('no');return}return f(m,tx,ty,o)}}
{const f=enterFloor;enterFloor=function(fl){const r=f(fl);if(fl===TH_FL&&G.mon.some(q=>q.k==='thanmo')){G.shake=.5;sfx('rock');toast('Mặt đất rung chuyển... Thần Giữ Mỏ thức giấc!','lv')}return r}}
// đòn của người chơi: trùm nặng, không bị đẩy lùi
{const f=hitMon;hitMon=function(q,d){f(q,d);if(q.k==='thanmo')q.kb=0}}
// ---- trí khôn
const thBoss=()=>S.map==='hang'&&G.mon.find(q=>q.k==='thanmo');
function thMove(m,q,vx,vy,dt){const M=MON.thanmo,nx=q.x+vx*dt,ny=q.y+vy*dt;if(monFree(m,nx,q.y,M))q.x=nx;if(monFree(m,q.x,ny,M))q.y=ny;if(vx)q.f=vx<0?-1:1}
function thPick(q){const r=Math.random(),fast=q.rage?.7:1;
 if(r<.38){q.st='slam';q.stT=1.0*fast;q.R=2.4}
 else if(r<.7){q.st='rocks';q.stT=.8*fast}
 else{q.st='aim';q.stT=.75*fast;const a=Math.atan2(S.py-.35-q.y,S.px-q.x);q.ax=Math.cos(a);q.ay=Math.sin(a)}}
function thHurt(n,q){hurt(Math.round(n*(S.pace==='thong'?.6:1)),q)}
{const f=update;update=function(dt){f(dt);if(mode!=='play'||G.pause||!S||S.hp<=0)return;const q=thBoss();if(!q)return;const m=curMap();
 if(q.hp<=0){if(!q.done){q.done=1;thWin(m,q)}return}
 const fl=dt,M=MON.thanmo,dx=S.px-q.x,dy=S.py-.35-q.y,d=Math.hypot(dx,dy)||1;q.t+=fl;q.stT-=fl;
 if(!q.rage&&q.hp<q.hp0*.5){q.rage=1;q.st='roar';q.stT=1.2;G.shake=.4;sfx('rock');toast('Thần Giữ Mỏ nổi giận!','lv')}
 // chạm thân
 if(d<1.15&&q.st!=='wake')thHurt(q.dmg,q);
 if(q.st==='wake'||q.st==='roar'){if(q.stT<=0){q.st='walk';q.stT=1.6}return}
 if(q.st==='walk'){const sp=M.sp*(q.rage?1.35:1);if(d>1)thMove(m,q,dx/d*sp,dy/d*sp,fl);if(q.stT<=0)thPick(q)}
 else if(q.st==='slam'){if(q.stT<=0){G.shake=.35;sfx('rock');for(let i=0;i<14;i++)G.fx.push({k:'spark',x:q.x+(Math.random()-.5)*4,y:q.y-.2+(Math.random()-.5)*2,vx:(Math.random()-.5)*4,vy:-Math.random()*3,t:0,d:.5,c:'#a89a88'});
   if(d<q.R)thHurt(30+(q.rage?8:0),q);q.st='walk';q.stT=q.rage?1.1:1.7}}
 else if(q.st==='rocks'){if(q.stT<=0){const n=q.rage?8:5;HN.rk.push({x:S.px,y:S.py,t:0,d:1.1});
   for(let i=1;i<n;i++)for(let k=0;k<8;k++){const x=S.px+(Math.random()-.5)*6,y=S.py+(Math.random()-.5)*5;if(!solidAt(m,Math.floor(x),Math.floor(y))){HN.rk.push({x,y,t:-Math.random()*.4,d:1.1});break}}
   G.shake=.2;q.st='walk';q.stT=q.rage?1.3:2}}
 else if(q.st==='aim'){if(q.stT<=0){q.st='charge';q.stT=.6}}
 else if(q.st==='charge'){const sp=q.rage?8.5:7;const ox=q.x,oy=q.y;thMove(m,q,q.ax*sp,q.ay*sp,fl);if(Math.hypot(q.x-ox,q.y-oy)<sp*fl*.3)q.stT=0;
  if(q.stT<=0){q.st='walk';q.stT=q.rage?1:1.6;G.shake=.15}}
 // nổi giận: gọi quái con
 if(q.rage){q.sum-=fl;if(q.sum<=0){q.sum=11;const alive=G.mon.filter(o=>o.k!=='thanmo'&&o.hp>0).length;
  if(alive<4)for(const k of['bo','ma']){for(let t=0;t<10;t++){const x=3+Math.random()*18,y=4+Math.random()*9;if(monFree(m,x,y,MON[k])&&Math.hypot(x-S.px,y-S.py)>3){const B=MON[k],sc=3.2;G.mon.push({k,x,y,hp:Math.round(B.hp*sc),hp0:Math.round(B.hp*sc),dmg:Math.round(B.dmg*2.4),t:0,kb:0,kx:0,ky:0,fl:0,f:1,hop:0,tier:2});break}}}
  if(alive<4){sfx('rock');toast('Thần Giữ Mỏ gọi đàn em!')}}}
}}
function thWin(m,q){G.mon=G.mon.filter(o=>o.k==='thanmo');G.shake=.6;sfx('lv');const first=!S.mine.bossK;S.mine.bossK=(S.mine.bossK||0)+1;S.mine.bossD=S.days;
 for(let i=0;i<30;i++)G.fx.push({k:'spark',x:q.x+(Math.random()-.5)*2,y:q.y-1+(Math.random()-.5)*2,vx:(Math.random()-.5)*6,vy:-Math.random()*4,t:0,d:.9,c:i%2?'#9ff0e0':'#a89a88'});
 const L=first?[['thoibk',5],['kimcuong',3],['quangbk',10]]:[['thoibk',2],['kimcuong',1],['quangbk',5]],g=first?3000:800;
 for(const[id,n]of L)if(addItem(id,n))G.fx.push({k:'item',id,x:q.x,y:q.y-1,t:0,d:1.2});S.gold+=g;S.earn=(S.earn||0)+g;
 const sx=m.start[0];if(!S.mine.chest.includes(TH_FL)&&!m.obj[key(sx,9)])m.obj[key(sx,9)]={k:'ruong',v:0};
 if(first){S.hmax=hmaxCalc();S.hp=S.hmax}HN.rk=[];
 toast('Đã hạ Thần Giữ Mỏ! +'+fmt(g)+'đ'+(first?' · Máu tối đa +20':''),'lv');
 if(first)setTimeout(()=>ui.say('chuba',['Trời đất ơi, con hạ được Thần Giữ Mỏ thiệt hả?','Hồi chú còn trẻ, cả làng đồn dưới đáy hang có thứ canh mỏ, không ai dám xuống.','Thỏi bạch kim này đem về đây, chú rèn cho con cây kiếm xịn nhất làng!'],'',1),900);
 if(typeof save==='function')save()}
// ---- vẽ
const THC={};
function thSprite(fr,rage){const id=fr+'|'+rage;if(THC[id])return THC[id];const[c,x]=mkCv(44,46);const st=['#3a3430','#5a5048','#7e7268','#a89a88'],cr=rage?['#a8283a','#ff5a6a','#ffd0d8']:['#2a8a7a','#7ad8c8','#e8fffa'];
 const lg=fr?1:0;
 // chân
 P(x,10,34+lg,9,10-lg,st[1]);P(x,25,34-lg+1,9,10+lg-1,st[1]);P(x,10,34+lg,9,2,st[2]);P(x,25,35-lg,9,2,st[2]);P(x,8,43,12,3,st[0]);P(x,24,43,12,3,st[0]);
 // thân
 x.fillStyle=st[1];x.beginPath();x.moveTo(6,16);x.lineTo(38,16);x.lineTo(35,37);x.lineTo(9,37);x.fill();P(x,8,17,28,3,st[3]);P(x,9,20,26,1,st[2]);
 for(const[a,b,w]of[[12,24,5],[22,28,7],[28,21,4],[14,31,6]])P(x,a,b,w,2,st[0]);
 // tay
 P(x,0,18+lg,8,15,st[2]);P(x,36,19-lg,8,15,st[2]);P(x,0,18+lg,8,2,st[3]);P(x,36,19-lg,8,2,st[3]);P(x,0,31+lg,8,5,st[0]);P(x,36,32-lg,8,5,st[0]);
 // đầu
 P(x,14,5,16,12,st[2]);P(x,14,5,16,3,st[3]);P(x,12,9,2,6,st[1]);P(x,30,9,2,6,st[1]);P(x,17,10,4,3,'#100808');P(x,23,10,4,3,'#100808');P(x,18,11,2,1,cr[1]);P(x,24,11,2,1,cr[1]);P(x,18,15,8,1,st[0]);
 // tinh thể trên vai, lưng
 for(const[a,b,h]of[[7,8,9],[11,4,8],[31,5,8],[35,9,8],[20,0,6]]){x.fillStyle=cr[0];x.beginPath();x.moveTo(a,b+h);x.lineTo(a+2,b);x.lineTo(a+4,b+h);x.fill();P(x,a+2,b+2,1,h-3,cr[1]);px(x,a+2,b+1,cr[2])}
 return THC[id]=outline(c)}
{const f=drawMon;drawMon=function(x,q){if(q.k!=='thanmo')return f(x,q);const sp=thSprite(((q.t*3)|0)%2,q.rage?1:0);x.save();x.translate(q.x*16|0,q.y*16|0);
 x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(0,1,16,5,0,0,7);x.fill();x.scale(q.f,1);let oy=0;
 if(q.st==='slam')oy=-Math.max(0,Math.sin((1-q.stT)*3))*5;if(q.st==='wake')x.globalAlpha=Math.min(1,1.4-q.stT*.5);
 if(q.fl>0&&((q.fl*30|0)%2))x.filter='brightness(2.4)';x.drawImage(sp,-22,-44+oy);x.filter='none';x.restore()}}
// vẽ trên bóng tối: mắt sáng, cảnh báo đòn, thanh máu
{const f=render;render=function(){f();const q=thBoss();if(!q||q.hp<=0||mode!=='play')return;const m=curMap();
 const sc=(wx,wy)=>[(wx*16-G.cam[0])*K,(wy*16-G.cam[1])*K];ctx.save();ctx.setTransform(1,0,0,1,0,0);const[X,Y]=sc(q.x,q.y);
 // thân trùm hiện mờ trên bóng tối để còn thấy mà né
 {const sp=thSprite(((q.t*3)|0)%2,q.rage?1:0);ctx.save();ctx.globalAlpha=.6;ctx.translate(X,Y);ctx.scale(q.f*K,K);ctx.drawImage(sp,-22,-44);ctx.restore()}
 // mắt, tinh thể phát sáng
 const ec=q.rage?'255,80,100':'130,240,220';for(const[a,b]of[[-3,-33],[3,-33],[-14,-34],[13,-33],[0,-43]]){const g=ctx.createRadialGradient(X+a*q.f*K,Y+b*K,0,X+a*q.f*K,Y+b*K,(b<-40?7:5)*K);g.addColorStop(0,`rgba(${ec},.85)`);g.addColorStop(1,`rgba(${ec},0)`);ctx.fillStyle=g;ctx.fillRect(X+a*q.f*K-8*K,Y+b*K-8*K,16*K,16*K)}
 // dậm đất: vòng đỏ
 if(q.st==='slam'){const p=1-Math.max(0,q.stT)/(q.rage?.7:1);ctx.strokeStyle=`rgba(255,70,60,${.35+.5*p})`;ctx.lineWidth=2*K;ctx.beginPath();ctx.ellipse(X,Y,q.R*16*K,q.R*16*K*.6,0,0,7);ctx.stroke();
  ctx.fillStyle=`rgba(255,60,40,${.12+.18*p})`;ctx.beginPath();ctx.ellipse(X,Y,q.R*16*K*p,q.R*16*K*.6*p,0,0,7);ctx.fill()}
 // húc: vạch đỏ
 if(q.st==='aim'){ctx.strokeStyle='rgba(255,70,60,.7)';ctx.lineWidth=10*K;ctx.setLineDash([6*K,4*K]);ctx.beginPath();ctx.moveTo(X,Y-8*K);ctx.lineTo(X+q.ax*6*16*K,Y-8*K+q.ay*6*16*K);ctx.stroke();ctx.setLineDash([])}
 // thanh máu
 const W=Math.min(cv.width*.5,360*DPR),bx=(cv.width-W)/2,by=(VH>500?118:96)*DPR;ctx.fillStyle='rgba(20,10,6,.85)';ctx.fillRect(bx-4*DPR,by-18*DPR,W+8*DPR,30*DPR);
 ctx.font=`800 ${11*DPR}px 'Be Vietnam Pro',sans-serif`;ctx.textAlign='center';ctx.fillStyle='#ffe8b0';ctx.fillText('Thần Giữ Mỏ',cv.width/2,by-5*DPR);
 ctx.fillStyle='#3a1a14';ctx.fillRect(bx,by,W,7*DPR);ctx.fillStyle=q.rage?'#e8384a':'#4ac8b0';ctx.fillRect(bx,by,W*Math.max(0,q.hp)/q.hp0,7*DPR);
 ctx.restore()}}
