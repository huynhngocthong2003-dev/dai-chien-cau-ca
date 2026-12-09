'use strict';
// ================= BẦU TRỜI & THỜI GIAN =================
const SKYK=[
 {t:0,top:'#41508f',mid:'#f2a07c',bot:'#ffd9a6',amb:'#ffe2cc',d:.12},
 {t:.1,top:'#4aa6ee',mid:'#9fd6ff',bot:'#e4f5ff',amb:'#ffffff',d:0},
 {t:.42,top:'#4aa6ee',mid:'#9fd6ff',bot:'#e4f5ff',amb:'#ffffff',d:0},
 {t:.52,top:'#3c3f7d',mid:'#e5704c',bot:'#ffbf6a',amb:'#ffc49a',d:.18},
 {t:.6,top:'#0b1030',mid:'#1d2a5a',bot:'#3a4a7a',amb:'#7d8ad0',d:.6},
 {t:.9,top:'#0b1030',mid:'#1d2a5a',bot:'#3a4a7a',amb:'#7d8ad0',d:.6},
 {t:1,top:'#41508f',mid:'#f2a07c',bot:'#ffd9a6',amb:'#ffe2cc',d:.12}];
function skyAt(t){t=((t%1)+1)%1;let i=0;while(i<SKYK.length-2&&SKYK[i+1].t<=t)i++;const a=SKYK[i],b=SKYK[i+1],k=(t-a.t)/(b.t-a.t||1);
 return{top:lerpC(a.top,b.top,k),mid:lerpC(a.mid,b.mid,k),bot:lerpC(a.bot,b.bot,k),amb:lerpC(a.amb,b.amb,k),d:lerp(a.d,b.d,k)}}
function clockStr(t){const h=((t%1)*24+6)%24;const hh=Math.floor(h),mm=Math.floor((h-hh)*60/10)*10;return String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0')}

// ================= LỚP NỀN XA (pre-render) =================
const LS=Math.min(1.5,window.devicePixelRatio||1);
function mkLayer(p,y0,h,fn){const w=Math.ceil(WMAX+(WORLD-WMAX)*p)+8;const o=document.createElement('canvas');o.width=Math.ceil(w*LS);o.height=Math.ceil(h*LS);const c=o.getContext('2d');c.scale(LS,LS);c.translate(0,-y0);fn(c,w);return{o,p,y0,h,w}}
let LAYERS=null,PAT=null;
function buildWorldArt(){
 const far=mkLayer(.12,40,260,(c,w)=>{
  // dãy núi xa phủ tuyết
  c.fillStyle='#9fb8d6';c.beginPath();c.moveTo(0,300);for(let x=0;x<=w;x+=30)c.lineTo(x,170-Math.abs(Math.sin(x/170))*70-hash(x)*18);c.lineTo(w,300);c.fill();
  c.fillStyle='#f4f8ff';for(let x=0;x<=w;x+=30){const y=170-Math.abs(Math.sin(x/170))*70-hash(x)*18;if(y<130){c.beginPath();c.moveTo(x-14,y+16);c.lineTo(x,y);c.lineTo(x+14,y+16);c.lineTo(x+4,y+12);c.lineTo(x-4,y+18);c.fill()}}
  c.fillStyle='#86a3c6';c.beginPath();c.moveTo(0,300);for(let x=0;x<=w;x+=24)c.lineTo(x,210-Math.abs(Math.sin(x/120+1))*50-hash(x+3)*12);c.lineTo(w,300);c.fill();
  // Thành Thiên Môn trên đỉnh xa
  const cx=w*.72,cy=150;c.fillStyle='#7d97bb';c.beginPath();c.moveTo(cx-140,300);c.lineTo(cx-40,cy+10);c.lineTo(cx+60,cy+14);c.lineTo(cx+160,300);c.fill();
  c.fillStyle='#e9eef6';for(const [dx,ww,hh] of [[-40,22,70],[-14,18,96],[6,26,120],[34,18,88],[56,22,60]]){c.fillRect(cx+dx,cy+12-hh,ww,hh);c.beginPath();c.moveTo(cx+dx-3,cy+12-hh);c.lineTo(cx+dx+ww/2,cy-hh-14);c.lineTo(cx+dx+ww+3,cy+12-hh);c.fill()}
  c.fillStyle='#ffd27a';for(let i=0;i<14;i++)c.fillRect(cx-36+hash(i)*108,cy-80+hash(i+7)*80,2,3);
  const g=c.createLinearGradient(0,200,0,300);g.addColorStop(0,'rgba(230,240,255,0)');g.addColorStop(1,'rgba(230,240,255,.85)');c.fillStyle=g;c.fillRect(0,200,w,100)});
 const hills=mkLayer(.32,150,150,(c,w)=>{
  const g=c.createLinearGradient(0,190,0,300);g.addColorStop(0,'#86c46e');g.addColorStop(1,'#5aa35a');c.fillStyle=g;
  c.beginPath();c.moveTo(0,300);for(let x=0;x<=w;x+=20)c.lineTo(x,225-Math.sin(x/140)*22-Math.sin(x/53)*7);c.lineTo(w,300);c.fill();
  c.fillStyle='rgba(255,240,170,.35)';for(let i=0;i<w/260;i++){const x=hash(i+1)*w,y=240+hash(i+2)*30;c.beginPath();c.ellipse(x,y,40+hash(i)*40,8,0,0,7);c.fill()}
  c.fillStyle='#3f8a46';for(let x=0;x<w;x+=18){if(hash(x)>.55){const y=226-Math.sin(x/140)*22-Math.sin(x/53)*7;c.beginPath();c.arc(x,y+2,4+hash(x+1)*4,0,7);c.fill()}}
  // cối xay gió trên đồi làng
  const mx=520*.32+120;c.fillStyle='#e9dcc0';c.strokeStyle='#3a2a1a';c.lineWidth=1.5;c.beginPath();c.moveTo(mx-8,236);c.lineTo(mx-5,196);c.lineTo(mx+5,196);c.lineTo(mx+8,236);c.fill();c.stroke();c.fillStyle='#b5502f';c.beginPath();c.moveTo(mx-8,198);c.lineTo(mx,186);c.lineTo(mx+8,198);c.fill();
  c.strokeStyle='#5a3a22';c.lineWidth=2;for(let i=0;i<4;i++){const a=i*Math.PI/2+.3;c.beginPath();c.moveTo(mx,196);c.lineTo(mx+Math.cos(a)*24,196+Math.sin(a)*24);c.stroke()}});
 const trees=mkLayer(.62,120,180,(c,w)=>{
  c.fillStyle='#4b8f4a';c.beginPath();c.moveTo(0,300);for(let x=0;x<=w;x+=16)c.lineTo(x,262-Math.sin(x/90)*6);c.lineTo(w,300);c.fill();
  for(let x=0;x<w;x+=26){const s=.6+hash(x)*.6,y=266;const pine=hash(x+5)>.6;c.fillStyle=hash(x+2)>.5?'#2f6e3a':'#3a7d40';
   if(pine){c.beginPath();c.moveTo(x-14*s,y);c.lineTo(x,y-70*s);c.lineTo(x+14*s,y);c.fill()}else{c.beginPath();c.arc(x,y-30*s,22*s,0,7);c.arc(x+14*s,y-18*s,16*s,0,7);c.arc(x-14*s,y-16*s,16*s,0,7);c.fill()}}
  c.fillStyle='rgba(255,255,255,.08)';for(let x=0;x<w;x+=26){const s=.6+hash(x)*.6;c.beginPath();c.arc(x-6*s,266-38*s,10*s,0,7);c.fill()}
  // mái nhà xa trong làng
  for(let i=0;i<5;i++){const x=60+i*120*.62+hash(i)*30;c.fillStyle='#c47a52';c.beginPath();c.moveTo(x-26,262);c.lineTo(x,236);c.lineTo(x+26,262);c.fill();c.fillStyle='#e8d6b2';c.fillRect(x-18,262,36,8)}});
 LAYERS=[far,hills,trees];
 const tex=k=>{const im=IMG['tex_'+k];if(!im)return null;const o=document.createElement('canvas');o.width=o.height=128;const x=o.getContext('2d');x.drawImage(im,0,0,128,128);return ctx.createPattern(o,'repeat')};
 // họa tiết mặt đất
 const pat=(w,h,fn)=>{const o=document.createElement('canvas');o.width=w;o.height=h;fn(o.getContext('2d'),w,h);return ctx.createPattern(o,'repeat')};
 PAT={
  grass:pat(256,256,(c,w,h)=>{c.fillStyle='#5fae46';c.fillRect(0,0,w,h);for(let i=0;i<160;i++){const x=hash(i)*w,y=hash(i+500)*h;c.strokeStyle=hash(i+9)>.5?'#4f9a3c':'#7cc35a';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x+(hash(i+3)-.5)*4,y-5-hash(i+4)*5);c.stroke()}
   for(let i=0;i<18;i++){c.fillStyle='rgba(60,140,50,.25)';c.beginPath();c.ellipse(hash(i+77)*w,hash(i+88)*h,20+hash(i)*30,8,0,0,7);c.fill()}}),
  dirt:pat(256,256,(c,w,h)=>{c.fillStyle='#e3c38f';c.fillRect(0,0,w,h);for(let i=0;i<60;i++){c.fillStyle=`rgba(${hash(i)>.5?'150,110,60':'255,240,200'},.22)`;c.beginPath();c.ellipse(hash(i+1)*w,hash(i+2)*h,6+hash(i+3)*24,3+hash(i+4)*6,0,0,7);c.fill()}
   for(let i=0;i<90;i++){c.fillStyle=hash(i+40)>.5?'#b89464':'#f2dcae';c.beginPath();c.ellipse(hash(i+11)*w,hash(i+22)*h,1.5+hash(i)*2.5,1+hash(i)*1.5,0,0,7);c.fill()}}),
  stone:pat(128,96,(c,w,h)=>{c.fillStyle='#b9b2a3';c.fillRect(0,0,w,h);c.strokeStyle='#8f877a';c.lineWidth=2;for(let r=0;r<4;r++)for(let i=0;i<4;i++){const x=i*32+(r%2)*16,y=r*24;const g=c.createLinearGradient(0,y,0,y+24);g.addColorStop(0,'#d4cdbd');g.addColorStop(1,'#aaa292');c.fillStyle=g;rr(c,x+1,y+1,30,22,6);c.fill();c.stroke();if(x+30>w){rr(c,x-w+1,y+1,30,22,6);c.fill();c.stroke()}}})
 };
 for(const k of ['dirt','stone']){const t=tex(k);if(t)PAT[k]=t}
}

// ================= ĐẠO CỤ THẾ GIỚI =================
const PROPS=[];
function buildProps(){PROPS.length=0;if(REG.id===1)return buildProps2();if(REG.id===2)return buildProps3();if(REG.id===3)return buildProps4();if(REG.id===4)return buildProps5();if(REG.id===5)return buildProps6();if(REG.id===6)return buildProps7();if(REG.id===7)return buildProps8();if(REG.id===8)return buildProps9();if(REG.id===9)return buildProps10();const A=(t,x,y,o={})=>PROPS.push({t,x,y,...o});
 // Làng Sương Mai
 A('house',150,172,{v:0,s:1});A('house',420,168,{v:1,s:.9});A('house',880,170,{v:2,s:1});A('house',1210,172,{v:0,s:.95});
 A('bigtree',600,176);A('board',500,200);A('stall',1012,196);A('arch',1395,198,{label:'Đồng cỏ Lá Xanh'});
 for(const x of [300,700,950,1300])A('lantern',x,200);
 A('fence',30,192,{n:4});A('fence',1080,192,{n:5});A('tree',60,168,{v:1,s:.9});A('tree',1320,166,{v:0,s:.8});
 A('well',WELL.x,WELL.y,{mid:1});A('flowers',200,312,{v:1});A('flowers',560,512,{v:2,front:0});A('flowers',1150,310,{v:3});
 // Đồng cỏ
 for(let i=0;i<44;i++){const x=1500+i*120+hash(i)*80;if(x>ARENA[0]-60&&x<ARENA[1]+260)continue;A(hash(i+3)>.3?'tree':'bush',x,162+hash(i+1)*18,{v:i,s:.75+hash(i+2)*.45})}
 for(let i=0;i<18;i++)A('fence',1600+i*260+hash(i)*60,192,{n:2+Math.floor(hash(i+4)*3)});
 A('pillar',2950,196,{s:1});A('pillar',3040,192,{s:.9,broken:1});A('pillar',3120,198,{s:1,broken:1});
 for(let i=0;i<30;i++)A('flowers',1500+hash(i+50)*4800,TOP-4,{v:i});
 for(let i=0;i<22;i++)A('rock',1550+hash(i+80)*4600,TOP+30+hash(i+90)*(BOT-TOP-40),{s:.5+hash(i)*.4,mid:1});
 // cây trên sân: đánh gãy được, mọc lại sau một lúc
 for(let i=0;i<40;i++){const x=1580+hash(i+300)*(ARENA[0]-1700);const y=TOP+50+hash(i+310)*(BOT-TOP-60);if(y>pathTop(x)-30&&y<pathBot(x)+40)continue;A('btree',x,y,{mid:1,s:.85+hash(i+320)*.4,v:i,hp:3,max:3,shake:0,fell:0,fallT:0,dir:1,regrow:0})}
 for(let i=0;i<30;i++){const x=1560+hash(i+120)*4300;A('tuftb',x,TOP+40+hash(i+130)*(BOT-TOP-60),{s:.5+hash(i+140)*.35,mid:1})}
 A('sign',ARENA[0]-140,198,{txt:'Nguy hiểm!'});
 for(let i=0;i<8;i++)A('bones',ARENA[0]+40+i*90+hash(i)*30,TOP+20+hash(i+5)*(BOT-TOP-40),{s:.8+hash(i+1)*.4,mid:1});
 for(let i=0;i<5;i++)A('spikes',ARENA[0]+20+i*170,194);
 A('gate',GATE_X,200);if(S&&S.gate)A('portal',1250,500);
 // tiền cảnh
 for(let x=-40;x<WORLD+400;x+=95+hash(x)*90)A('fbush',x,BOT+120+hash(x+2)*10,{s:.8+hash(x+3)*.6,front:1});
 if(IMG.bg_village){const DROP=new Set(['house','bigtree','tree','fence','pillar','bush']);for(let i=PROPS.length-1;i>=0;i--)if(DROP.has(PROPS[i].t)&&!PROPS[i].mid&&!PROPS[i].front)PROPS.splice(i,1)}
 PROPS.sort((a,b)=>a.y-b.y);
}
function drawProp(c,p,t,night){
 switch(p.t){
 case 'house':drawHouse(c,p.x,p.y,p.s,p.v,night>.35);break;
 case 'bigtree':drawBigTree(c,p.x,p.y,t);break;
 case 'tree':drawTree(c,p.x,p.y,p.s,p.v,t);break;
 case 'bush':drawBush(c,p.x,p.y,p.s,REG.bcol);break;
 case 'board':drawBoard(c,p.x,p.y);break;
 case 'stall':drawStall(c,p.x,p.y,t);break;
 case 'arch':drawArch(c,p.x,p.y,p.label);break;
 case 'lantern':drawLantern(c,p.x,p.y,night>.35);break;
 case 'fence':drawFence(c,p.x,p.y,p.n);break;
 case 'well':drawWell(c,p.x,p.y,t,night>.35&&!S.ev.well&&P&&Math.abs(P.x-p.x)<200?night:0);break;
 case 'flowers':drawFlowers(c,p.x,p.y,p.v);break;
 case 'pillar':drawPillar(c,p.x,p.y,p.s,p.broken);break;
 case 'rock':drawRock(c,p.x,p.y,p.s,p.col);break;
 case 'sign':drawSign(c,p.x,p.y,p.txt);break;
 case 'bones':drawBones(c,p.x,p.y,p.s);break;
 case 'spikes':drawSpikes(c,p.x,p.y);break;
 case 'gate':drawGate(c,p.x,p.y,t,S.boss,G.gateFx||0);break;
 case 'fbush':case 'frock':if(REG.front)REG.front(c,p.x,p.y,p.s,p.x);else drawFern(c,p.x,p.y,p.s,p.x);break;
 case 'btree':drawBTree(c,p,t);break;
 case 'tuftb':drawBush(c,p.x,p.y,p.s,'#3f8f3a');break;
 default:drawProp2(c,p,t,night);
 }}
// điểm sáng ban đêm (đèn lồng, cửa sổ)
function propLights(){const L=[];for(const p of PROPS){if(p.t==='lantern')L.push([p.x+14,p.y-58,60,'rgba(255,190,90,1)']);if(p.t==='house'){L.push([p.x-35*p.s,p.y-52*p.s,40,'rgba(255,200,110,.8)']);L.push([p.x+37*p.s,p.y-52*p.s,40,'rgba(255,200,110,.8)'])}}return L}
let PLIGHTS=[];

// ================= VẼ NỀN THEO KHUNG HÌNH =================
const CLOUDS=Array.from({length:9},(_,i)=>({x:i*420+hash(i)*200,y:40+hash(i+3)*90,s:.6+hash(i+5)*.8}));
function drawSky(c,cam,tt,sky){
 const g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,sky.top);g.addColorStop(.6,sky.mid);g.addColorStop(1,sky.bot);c.fillStyle=g;c.fillRect(0,0,W,300);
 if(sky.d>.2){c.fillStyle='#fff';for(let i=0;i<70;i++){c.globalAlpha=Math.min(1,(sky.d-.2)*2)*(.4+.6*Math.abs(Math.sin(tt*2+i)));c.fillRect(hash(i)*W,hash(i+70)*220,1.6,1.6)}c.globalAlpha=1}
 const dt=((G.day%1)+1)%1;const sa=dt/.6*Math.PI;if(dt<.62){const sx=W*.1+(W*.8)*(dt/.6),sy=230-Math.sin(sa)*190;c.save();c.globalCompositeOperation='lighter';glow(c,sx,sy,120,'rgba(255,230,160,.9)',.6);c.restore();c.fillStyle='#fff6d6';c.beginPath();c.arc(sx,sy,24,0,7);c.fill()}
 else{const k=(dt-.6)/.4,mx=W*.1+W*.8*k,my=210-Math.sin(k*Math.PI)*170;c.save();c.globalCompositeOperation='lighter';glow(c,mx,my,90,'rgba(170,200,255,.8)',.6);c.restore();c.fillStyle='#eef2ff';c.beginPath();c.arc(mx,my,18,0,7);c.fill();c.fillStyle=sky.top;c.beginPath();c.arc(mx+7,my-4,15,0,7);c.fill()}
 for(const cl of CLOUDS){const x=((cl.x-cam*.06+tt*6)%(W+500)+W+500)%(W+500)-250;c.save();c.translate(x,cl.y);c.scale(cl.s,cl.s*.8);
  const cg=c.createLinearGradient(0,-40,0,20);cg.addColorStop(0,'rgba(255,255,255,.95)');cg.addColorStop(1,shade(sky.mid,-.05));c.fillStyle=cg;c.globalAlpha=sky.d>.4?.35:.9;
  for(const [bx,by,r] of [[-60,0,30],[-25,-18,40],[20,-10,36],[55,4,26],[0,8,30]]){c.beginPath();c.arc(bx,by,r,0,7);c.fill()}c.restore()}
}
function drawLayers(c,cam,sky){for(const [i,L] of LAYERS.entries()){c.drawImage(L.o,cam*L.p*LS,0,W*LS,L.h*LS,0,L.y0,W,L.h);c.fillStyle=sky.bot;c.globalAlpha=[.35,.18,.06][i];c.fillRect(0,L.y0,W,L.h);c.globalAlpha=1}}
// Ảnh nền Canva theo vùng, cuộn thị sai, hòa trộn khi chuyển vùng
function drawBackdrop(c,cam,sky){const BGZ=REG.bg;const cx=cam+W/2;const wV=clamp((VEND+350-cx)/500,0,1),wA=clamp((cx-ARENA[0]+250)/450,0,1),wF=Math.max(0,1-wV-wA);
 c.save();
 const one=(z,a)=>{const [k,oy,p]=BGZ[z],im=IMG[k];if(!im||a<=0)return;c.globalAlpha=a;const w=960,h=540;let off=-((cam*p)%(w*2));
  for(let x=off;x<W;x+=w){const flip=Math.round((x-off)/w)%2===1;if(x+w<0)continue;c.save();c.translate(x+(flip?w:0),oy);c.scale(flip?-1:1,1);c.drawImage(im,0,0,w,h);c.restore()}};
 if(wF>0)one(1,1);if(wV>0)one(0,wF>0?wV:1);if(wA>0)one(2,wF>0?wA:1);c.restore();c.globalAlpha=1;
 // sao đêm phủ lên bầu trời
 if(sky.d>.2){c.fillStyle='#fff';for(let i=0;i<50;i++){c.globalAlpha=Math.min(1,(sky.d-.2)*2)*(.4+.6*Math.abs(Math.sin(G.t*2+i)));c.fillRect(hash(i)*W,hash(i+70)*150,2,2)}c.globalAlpha=1}
}
const GB=BOT+170;
function pathTop(x){return 440+Math.sin(x/300)*90+Math.sin(x/70)*5}
function pathBot(x){return pathTop(x)+62+Math.sin(x/90)*6}
// Sân cỏ nhìn 3/4 từ trên xuống: cỏ phủ kín, lối mòn uốn lượn, hoa lá rải rác
function drawGround(c,cam,sky){
 const x0=cam-40,x1=cam+W+40;
 const gy=IMG.bg_village?180:160;c.fillStyle=PAT.grass;c.fillRect(x0,gy,x1-x0,GB-gy);
 // mảng cỏ đậm nhạt lớn
 for(let gx=Math.floor(x0/180)*180;gx<x1;gx+=180)for(let k=0;k<6;k++){const h=hash(gx*.37+k*11),hy=TOP+20+h*(BOT-TOP+60);c.fillStyle=REG.patch[h>.5?0:1];c.beginPath();c.ellipse(gx+hash(gx+k)*160,hy,70+h*60,22+h*14,0,0,7);c.fill()}
 // bóng rừng phủ xuống mép trên sân
 const sh=c.createLinearGradient(0,gy,0,gy+70);sh.addColorStop(0,'rgba(10,30,40,.55)');sh.addColorStop(1,'rgba(10,30,40,0)');c.fillStyle=sh;c.fillRect(x0,gy,x1-x0,70);
 // lối mòn
 c.beginPath();c.moveTo(x0,pathTop(x0));for(let x=x0;x<=x1;x+=16)c.lineTo(x,pathTop(x));for(let x=x1;x>=x0;x-=16)c.lineTo(x,pathBot(x));c.closePath();
 c.save();c.clip();c.fillStyle=PAT.dirt;c.fillRect(x0,TOP,x1-x0,BOT-TOP);
 const ps=c.createLinearGradient(0,280,0,330);ps.addColorStop(0,'rgba(60,40,20,.3)');ps.addColorStop(1,'rgba(60,40,20,0)');c.restore();
 c.strokeStyle='rgba(70,50,25,.45)';c.lineWidth=3;c.beginPath();for(let x=x0;x<=x1;x+=16)c.lineTo(x,pathBot(x));c.stroke();
 // quảng trường đá trong làng
 if(x0<VEND+40){c.beginPath();c.moveTo(x0,gy+6);for(let y=gy+6;y<=GB;y+=12)c.lineTo(VEND+Math.sin(y*.3)*14+hash(y)*16,y);c.lineTo(x0,GB);c.closePath();c.fillStyle=PAT.stone;c.fill();c.strokeStyle='rgba(60,50,40,.5)';c.lineWidth=3;c.stroke();
  const ss=c.createLinearGradient(0,gy,0,gy+60);ss.addColorStop(0,'rgba(10,20,30,.45)');ss.addColorStop(1,'rgba(10,20,30,0)');c.fillStyle=ss;c.fillRect(x0,gy,Math.min(x1,VEND+30)-x0,60)}
 // viền cỏ hai bên lối mòn
 for(let x=Math.floor(x0/14)*14;x<=x1;x+=14){if(x<VEND+30)continue;const h=hash(x);c.fillStyle=h>.5?REG.gc[0]:REG.gc[1];const y=pathTop(x);c.beginPath();c.moveTo(x-5,y-2);c.lineTo(x+(h-.5)*6,y+6+h*6);c.lineTo(x+5,y-2);c.fill();const y2=pathBot(x);c.beginPath();c.moveTo(x-5,y2+3);c.lineTo(x+(h-.5)*6,y2-5-h*5);c.lineTo(x+5,y2+3);c.fill()}
 // chi tiết rải rác: búi cỏ, hoa nhỏ, sỏi
 for(let gx=Math.floor(x0/48)*48;gx<x1;gx+=48)for(let k=0;k<8;k++){const h=hash(gx*1.3+k*7.7),x=gx+hash(gx+k*3)*48,y=gy+30+h*(GB-gy);if(x<VEND+20)continue;if(y>pathTop(x)-6&&y<pathBot(x)+6)continue;
  const t=hash(gx+k*13);
  if(t<.45){c.strokeStyle=t<.2?REG.gc[2]:REG.gc[3];c.lineWidth=2;c.beginPath();c.moveTo(x-4,y);c.lineTo(x-6,y-7);c.moveTo(x,y);c.lineTo(x,y-9);c.moveTo(x+4,y);c.lineTo(x+6,y-7);c.stroke()}
  else if(t<.62){c.fillStyle=REG.fl[Math.floor(h*4)];c.fillRect(x-2,y-2,4,4);c.fillStyle='#ffe9a0';c.fillRect(x-1,y-1,2,2)}
  else if(t<.72){c.fillStyle='#8a9198';c.beginPath();c.ellipse(x,y,4,2.6,0,0,7);c.fill();c.fillStyle='#c4cad0';c.fillRect(x-2,y-2,2,1)}
  else if(t<.76){c.fillStyle=REG.dot;c.beginPath();c.arc(x,y-4,3,0,7);c.fill()}}
}
// ===== Lớp rừng phía trên sân (pre-render, lặp ngang) =====
const TWALLS=[];
function buildTreeWall(dk){const w=1920,h=260;const o=document.createElement('canvas');o.width=w;o.height=h;const c=o.getContext('2d');
 if(dk===5&&typeof reefWall==='function'){reefWall(c,w,h);TWALLS[dk]=o;return}
 if(dk===6&&typeof rootWall==='function'){rootWall(c,w,h);TWALLS[dk]=o;return}
 if(dk===7&&typeof cloudWall==='function'){cloudWall(c,w,h);TWALLS[dk]=o;return}
 if(dk===8&&typeof duneWall==='function'){duneWall(c,w,h);TWALLS[dk]=o;return}
 if(dk===9&&typeof voidWall==='function'){voidWall(c,w,h);TWALLS[dk]=o;return}
 const tree=(x,by,s,pal,dk)=>{for(const ox of [-w,0,w]){const X=x+ox;if(X<-120||X>w+120)continue;
  c.fillStyle=pal[0];c.strokeStyle=dk;c.lineWidth=3;c.beginPath();c.moveTo(X-10*s,by);c.lineTo(X-7*s,by-80*s);c.lineTo(X+7*s,by-80*s);c.lineTo(X+10*s,by);c.quadraticCurveTo(X+20*s,by+4,X+24*s,by+2);c.lineTo(X-24*s,by+2);c.quadraticCurveTo(X-20*s,by+4,X-10*s,by);c.fill();c.stroke();
  c.fillStyle='rgba(0,0,0,.25)';c.fillRect(X+1*s,by-80*s,6*s,80*s);
  const bl=[[0,-110,46],[-34,-92,34],[34,-94,36],[-16,-136,32],[18,-132,30],[0,-80,30]];
  for(const [bx,byy,r] of bl){c.fillStyle=pal[1];c.beginPath();c.arc(X+bx*s,by+byy*s,r*s,0,7);c.fill();c.stroke()}
  for(const [bx,byy,r] of bl){c.fillStyle=pal[2];c.beginPath();c.arc(X+bx*s-r*s*.25,by+byy*s-r*s*.3,r*s*.62,0,7);c.fill()}
  c.fillStyle=pal[3];for(const [bx,byy,r] of bl.slice(0,4)){c.beginPath();c.arc(X+bx*s-r*s*.4,by+byy*s-r*s*.45,r*s*.28,0,7);c.fill()}}};
 // hàng sau: tối, nhỏ, ám xanh
 for(let i=0;i<26;i++)tree(i*74+hash(i)*30,200,.7+hash(i+5)*.25,dk===5?['#0a2a34','#0e3a44','#124a54','#6ae0d8']:dk===4?['#241430','#34183e','#4a2050','#ffb0c8']:dk===3?['#1a1430','#241c40','#2e2450','#8a6ad0']:dk===2?['#1c3040','#22404e','#2c5262','#dfeaf2']:dk?['#1a1214','#221a1c','#2a2022','#322628']:['#14303a','#173a44','#1d4a4e','#245a56'],'#0a1a22');
 c.fillStyle='rgba(20,50,70,.35)';c.fillRect(0,0,w,h);
 // hàng trước: sáng hơn
 for(let i=0;i<17;i++)tree(i*113+hash(i+50)*40,250,.85+hash(i+60)*.35,dk===5?['#3a2a1e','#c8506a','#ff7a8a','#ffc0c8']:dk===4?['#3a2030','#7a3a6a','#a8508a','#ffd0e0']:dk===3?['#2a2030','#3a2a5e','#4a3a7a','#c8a0ff']:dk===2?['#3a2a1e','#2a5a5e','#3a7474','#f2f8fc']:dk?['#2a1e18','#2e2422','#3e302c','#54443c']:['#3a2a1e','#1f5a3a','#2f7344','#4f9a50'],'#0e2418');
 // bụi thấp dưới gốc
 for(let x=0;x<w;x+=26){const r=14+hash(x)*12;c.fillStyle=dk===5?(hash(x+1)>.5?'#1a5a5a':'#2a7a6a'):dk===4?(hash(x+1)>.5?'#3a2038':'#4a2a44'):dk===3?(hash(x+1)>.5?'#2a2244':'#342a54'):dk===2?(hash(x+1)>.5?'#c4d4e0':'#e0eaf2'):dk?(hash(x+1)>.5?'#241c1a':'#2e2420'):hash(x+1)>.5?'#245e34':'#2e6e3c';c.beginPath();c.arc(x,252,r,0,7);c.fill()}
 const g=c.createLinearGradient(0,220,0,260);g.addColorStop(0,'rgba(10,30,20,0)');g.addColorStop(1,'rgba(10,30,20,.5)');c.fillStyle=g;c.fillRect(0,220,w,40);
 if(dk===1){c.globalCompositeOperation='lighter';for(let i=0;i<40;i++){c.fillStyle=`rgba(255,${90+Math.round(hash(i)*80)},30,.5)`;c.fillRect(hash(i+5)*w,120+hash(i+9)*130,2,2)}}
 if(dk===5){c.fillStyle='rgba(200,255,255,.5)';for(let i=0;i<60;i++){c.beginPath();c.arc(hash(i+5)*w,hash(i+9)*240,1.5+hash(i)*2.5,0,7);c.fill()}}
 if(dk===3){c.globalCompositeOperation='lighter';for(let i=0;i<70;i++){c.fillStyle=hash(i)>.5?'rgba(255,240,160,.8)':'rgba(200,160,255,.8)';c.fillRect(hash(i+5)*w,hash(i+9)*240,2,2)}c.globalCompositeOperation='source-over'}
 if(dk===2){c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<90;i++)c.fillRect(hash(i+5)*w,hash(i+9)*240,2,2)}TWALLS[dk]=o}
function drawTreeWall(c,cam){const tk=REG.tw||0;if(!TWALLS[tk])buildTreeWall(tk);const TW=TWALLS[tk];const x0=Math.max(cam-40,VEND-80),x1=cam+W+40;if(x1<x0)return;
 c.save();c.beginPath();c.rect(x0,TOP-260,x1-x0,300);c.clip();
 const y=TOP-236;for(let x=Math.floor(x0/1920)*1920;x<x1;x+=1920)c.drawImage(TW,x,y);
 if(cam+W>ARENA[0]-200){const a=clamp((cam+W-ARENA[0]+200)/500,0,1);c.globalAlpha=.45*a;c.fillStyle='#1a1030';c.fillRect(Math.max(x0,ARENA[0]-300),y,x1,280)}
 // sương mờ chân rừng
 c.globalAlpha=1;const g=c.createLinearGradient(0,TOP-60,0,TOP+10);g.addColorStop(0,'rgba(200,230,220,0)');g.addColorStop(1,'rgba(200,230,220,.18)');c.fillStyle=g;c.fillRect(x0,TOP-60,x1-x0,70);
 c.restore();
}
// ===== Cây đánh gãy được =====
function drawBTree(c,p,t){if(p.dead&&!p.fell)return;if(p.sea&&typeof drawCoralTower==='function')return drawCoralTower(c,p,t);if(p.myco&&typeof drawMushTree==='function')return drawMushTree(c,p,t);if(p.sky&&typeof drawSkyPillar==='function')return drawSkyPillar(c,p,t);if(p.desert&&typeof drawCactus==='function')return drawCactus(c,p,t);if(p.void&&typeof drawWorldShard==='function')return drawWorldShard(c,p,t);const s=p.s,sh=p.shake>0?Math.sin(t*70)*p.shake*14:0;c.save();c.translate(p.x,p.y);c.strokeStyle=OL;c.lineWidth=2.5;
 // bóng
 c.fillStyle='rgba(10,30,20,.28)';c.beginPath();c.ellipse(8*s,2,44*s,13*s,0,0,7);c.fill();
 const trunk=(h)=>{const g=c.createLinearGradient(-9*s,0,9*s,0);g.addColorStop(0,'#5a3a22');g.addColorStop(.6,'#8a5a32');g.addColorStop(1,'#6b4423');c.fillStyle=g;c.beginPath();c.moveTo(-9*s,0);c.quadraticCurveTo(-16*s,2,-18*s,4);c.lineTo(18*s,4);c.quadraticCurveTo(14*s,2,9*s,0);c.lineTo(7*s,-h);c.lineTo(-7*s,-h);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(40,20,10,.5)';c.lineWidth=1.5;c.beginPath();c.moveTo(-3*s,-6);c.lineTo(-2*s,-h*.6);c.moveTo(3*s,-h*.3);c.lineTo(4*s,-h*.8);c.stroke();c.strokeStyle=OL;c.lineWidth=2.5};
 const crown=(a)=>{c.globalAlpha*=a;const bl=[[0,-96,38],[-28,-78,28],[28,-80,30],[-12,-118,26],[14,-116,26]];const sw=Math.sin(t*1.3+p.x)*2;
  for(const [bx,by,r] of bl){c.fillStyle=p.sea?'#a83a5a':p.dusk?'#6a2a5a':p.star?'#2a2050':p.snow?'#1f4a4c':p.ash?'#2a201c':'#2f7a3c';c.beginPath();c.arc(bx*s+sw,by*s,r*s,0,7);c.fill();c.stroke()}
  for(const [bx,by,r] of bl){c.fillStyle=p.sea?'#ff6a7a':p.dusk?'#a8457e':p.star?'#40307a':p.snow?'#2e6866':p.ash?'#3e322c':'#4a9a48';c.beginPath();c.arc(bx*s-r*s*.22+sw,by*s-r*s*.25,r*s*.66,0,7);c.fill()}
  for(const [bx,by,r] of bl){c.fillStyle=p.sea?'#ffd0b8':p.dusk?'#ffc0d8':p.star?'#c8a0ff':p.snow?'#f2f8fc':p.ash?'#5e4c42':'#7cc35a';c.beginPath();c.arc(bx*s-r*s*.38+sw,by*s-r*s*.42,r*s*.28,0,7);c.fill()}
  if(p.v%4===0&&!p.ash&&!p.snow&&!p.star&&!p.dusk&&!p.sea){c.fillStyle='#e8504a';for(let i=0;i<4;i++){c.beginPath();c.arc((hash(p.v+i)-.5)*60*s+sw,(-80-hash(p.v+i*2)*40)*s,3.2*s,0,7);c.fill();c.stroke()}}};
 if(!p.fell){c.translate(sh,0);c.rotate(sh*.004);trunk(64*s);
  const behind=P&&!P.hidden&&P.y<p.y-4&&P.y>p.y-150*s&&Math.abs(P.x-p.x)<56*s;crown(behind?.45:1)}
 else{// gốc cây còn lại
  trunk(16*s);c.fillStyle='#d9b07a';c.beginPath();c.ellipse(0,-16*s,7*s,2.6*s,0,0,7);c.fill();c.stroke();c.strokeStyle='#a8784a';c.lineWidth=1;c.beginPath();c.ellipse(0,-16*s,3.5*s,1.2*s,0,0,7);c.stroke();c.strokeStyle=OL;c.lineWidth=2.5;
  const k=Math.min(1,p.fallT/.8),ang=k*k*1.5*p.dir,fa=p.fallT<2?1:Math.max(0,1-(p.fallT-2));
  if(fa>0){c.save();c.globalAlpha*=fa;c.translate(0,-16*s);c.rotate(ang);c.translate(0,16*s);
   const g=c.createLinearGradient(-8*s,0,8*s,0);g.addColorStop(0,'#5a3a22');g.addColorStop(1,'#8a5a32');c.fillStyle=g;c.beginPath();c.moveTo(-7*s,-16*s);c.lineTo(-7*s,-64*s);c.lineTo(7*s,-64*s);c.lineTo(7*s,-16*s);c.closePath();c.fill();c.stroke();crown(1);c.restore()}}
 c.restore()}
// lá cây tiền cảnh tối màu che mép dưới màn hình
function drawFern(c,x,y,s,v){c.save();c.translate(x,y);c.scale(s,s);const sw=Math.sin(G.t*1.4+x*.01)*.05;
 const cols=['#0b2230','#10303a','#163c3c'];for(let i=0;i<5;i++){const a=-2.6+i*.55+(hash(v+i)-.5)*.3+sw;const L=70+hash(v+i*3)*50;c.save();c.rotate(a+Math.PI/2);c.fillStyle=cols[i%3];
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-14,-L*.5,0,-L);c.quadraticCurveTo(14,-L*.5,0,0);c.fill();
  c.strokeStyle='rgba(90,150,150,.25)';c.lineWidth=1.5;c.beginPath();c.moveTo(0,-4);c.lineTo(0,-L+8);c.stroke();c.restore()}c.restore()}
