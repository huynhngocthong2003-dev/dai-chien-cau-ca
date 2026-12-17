'use strict';
// ================= HANG CÀNG SÂU CÀNG NGUY HIỂM =================
// Quái đông, khỏe, hang tối dần theo tầng (mine.js). Thêm:
// - Từ tầng 20: túi khí độc (khói xanh), đứng trong là mất máu liên tục.
// - Từ tầng 30: trần hang rung, đá rơi. Có bóng đen báo trước khoảng 1 giây để né. Càng sâu rơi càng dày, càng đau.
// Chơi thong thả: sát thương giảm một nửa.
const HN_GAS=20,HN_ROCK=30,HN={rk:[],rt:3,gt:0};
const hnSoft=()=>S.pace==='thong'?.5:1;
const hnOn=m=>m&&m.cave&&(m.floor%5!==0||m.boss);
{const f=genHang;genHang=function(fl){const m=f(fl);m.gas=[];if(fl%5===0||fl<HN_GAS)return m;
 const n=1+Math.floor((fl-HN_GAS)/10)+(Math.random()<.5?1:0),[sx,sy]=m.start;
 for(let i=0,tr=0;i<n&&tr<300;tr++){const x=2+Math.random()*(m.w-4)|0,y=3+Math.random()*(m.h-5)|0;
  if(m.get(x,y)[0]!=='c'||Math.abs(x-sx)+Math.abs(y-sy)<8||m.gas.some(g=>Math.hypot(g.x-x,g.y-y)<4))continue;
  m.gas.push({x:x+.5,y:y+.5,r:1.4+Math.random()*.9+Math.min(1,(fl-HN_GAS)*.02)});i++}
 return m}}
{const f=enterFloor;enterFloor=function(fl){HN.rk=[];HN.rt=3;HN.gt=0;const r=f(fl);
 if(fl===HN_GAS)toast('Tầng 20: từ đây có túi khí độc, thấy khói xanh thì tránh.','lv');if(fl===HN_ROCK)toast('Tầng 30: từ đây trần hang hay sập, thấy bóng đen thì né.','lv');return r}}
const hnInGas=m=>m.gas&&m.gas.some(g=>Math.hypot(S.px-g.x,S.py-.3-g.y)<g.r);
{const f=update;update=function(dt){f(dt);if(mode!=='play'||G.pause||!S||S.map!=='hang'||S.hp<=0)return;const m=curMap();if(!hnOn(m))return;const fl=m.floor||1;
 // khí độc
 if(hnInGas(m)){HN.gt+=dt;if(!S.st.hnGas){S.st.hnGas=1;toast('Khí độc! Ra khỏi vùng khói xanh mau.')}
  if(HN.gt>=.5){HN.gt=0;const d=Math.max(1,Math.round((2+fl*.08)*hnSoft()));S.hp-=d;MFX.push({k:'num',x:S.px,y:S.py-2,n:d,c:'#8ae05a',t:0,d:.7});if(S.hp<=0){faint();return}}}else HN.gt=0;
 // đá rơi
 if(fl>=HN_ROCK&&!m.boss){HN.rt-=dt;if(HN.rt<=0){HN.rt=Math.max(1.5,6-(fl-HN_ROCK)*.13)*(.7+Math.random()*.6);
  for(let k=0;k<12;k++){const x=S.px+(Math.random()-.5)*5,y=S.py+(Math.random()-.5)*4;if(solidAt(m,Math.floor(x),Math.floor(y)))continue;
   HN.rk.push({x,y,t:0,d:1.1});G.shake=Math.max(G.shake||0,.05);if(!S.st.hnRock){S.st.hnRock=1;toast('Trần hang rung... đá rơi! Né khỏi bóng đen.')}break}}}
 for(const r of HN.rk){r.t+=dt;if(r.t>=r.d&&!r.hit){r.hit=1;sfx('rock');G.shake=.15;if(Math.hypot(S.px-r.x,S.py-r.y)<.75)hurt(Math.round((8+fl*.35)*hnSoft()),{x:r.x,y:r.y})}}
 HN.rk=HN.rk.filter(r=>r.t<r.d+.4)}}
// vẽ trên lớp bóng tối để thấy mà né
{const f=render;render=function(){f();if(mode!=='play'||!S||S.map!=='hang')return;const m=curMap();if(!hnOn(m))return;
 const sc=(wx,wy)=>[(wx*16-G.cam[0])*K,(wy*16-G.cam[1])*K];ctx.save();ctx.setTransform(1,0,0,1,0,0);
 for(const g of m.gas||[]){const[X,Y]=sc(g.x,g.y),R=g.r*16*K;if(X<-R||Y<-R||X>cv.width+R||Y>cv.height+R)continue;
  for(let i=0;i<7;i++){const a=G.t*.4+i*.9,d=R*(.25+.45*((i*37%10)/10)),px=X+Math.cos(a)*d,py=Y+Math.sin(a*1.3)*d*.6,pr=R*(.35+.12*Math.sin(G.t*1.7+i));
   const gr=ctx.createRadialGradient(px,py,0,px,py,pr);gr.addColorStop(0,'rgba(140,230,90,.42)');gr.addColorStop(1,'rgba(90,200,60,0)');ctx.fillStyle=gr;ctx.fillRect(px-pr,py-pr,pr*2,pr*2)}}
 for(const r of HN.rk){const[X,Y]=sc(r.x,r.y),p=Math.min(1,r.t/r.d);
  if(!r.hit){ctx.fillStyle=`rgba(0,0,0,${.25+.45*p})`;ctx.beginPath();ctx.ellipse(X,Y,(5+7*p)*K,(3+4*p)*K,0,0,7);ctx.fill();
   const fy=Y-(1-p)*70*K,s=4*K;ctx.fillStyle='#6e645a';ctx.fillRect(X-s,fy-s,s*2,s*1.7);ctx.fillStyle='#948a7e';ctx.fillRect(X-s,fy-s,s*1.2,s*.6)}
  else{const q=(r.t-r.d)/.4;ctx.fillStyle=`rgba(160,150,130,${.5*(1-q)})`;for(let i=0;i<5;i++){const a=i*1.26;ctx.fillRect(X+Math.cos(a)*q*12*K-K,Y+Math.sin(a)*q*6*K-K,2*K,2*K)}}}
 ctx.restore()}}
