'use strict';
// ================= VẼ: 5 lớp (nền xa, vật xa, lớp chơi, tiền cảnh, hiệu ứng) + ánh sáng theo độ sâu =================
let CV,CX,VW=320,VH=180,ZOOM=2,DARK,DX;
function renderInit(){CV=$('#cv');CX=CV.getContext('2d');resize();addEventListener('resize',resize);[DARK,DX]=mkCv(VW,VH)}
function resize(){const h=innerHeight,w=innerWidth;ZOOM=Math.max(1,Math.round(h/(13*T)));VW=Math.ceil(w/ZOOM);VH=Math.ceil(h/ZOOM);CV.width=VW;CV.height=VH;CX.imageSmoothingEnabled=false;if(DARK){DARK.width=VW;DARK.height=VH}}
const LIGHTC={};
function lightSprite(r){return LIGHTC[r]||(LIGHTC[r]=(()=>{const[c,x]=mkCv(r*2,r*2);const g=x.createRadialGradient(r,r,0,r,r,r);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.55,'rgba(0,0,0,.75)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,r*2,r*2);return c})())}
// lớp chữ nét: chữ trong cảnh vẽ ở độ phân giải màn hình thay vì phóng to từ 5-7 điểm ảnh (bị nhòe)
const LBL=[];const lbl=(t,x,y,o={})=>LBL.push([t,x,y,o]);
function lblFlush(){const cv=$('#tx');if(!cv)return;const dpr=Math.min(3,devicePixelRatio||1),W0=innerWidth,H0=innerHeight;if(cv.width!==Math.round(W0*dpr)||cv.height!==Math.round(H0*dpr)){cv.width=Math.round(W0*dpr);cv.height=Math.round(H0*dpr)}
 const x=cv.getContext('2d');x.clearRect(0,0,cv.width,cv.height);if(!LBL.length)return;const kx=W0/VW*dpr,ky=H0/VH*dpr;x.lineJoin='round';x.textBaseline='alphabetic';
 for(const[t,X,Y,o]of LBL){const fs=Math.max((o.s||6)*kx*1.05,(o.min||12)*dpr);x.font=`bold ${fs|0}px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif`;const al=o.a||'center';x.textAlign=al;
  const px=X*kx,py=Y*ky,tw=x.measureText(t).width;if(o.bg){const pad=fs*.45,l=al==='center'?px-tw/2:px;x.fillStyle=o.bg;x.fillRect(l-pad|0,py-fs*.95|0,tw+pad*2|0,fs*1.25|0);x.strokeStyle='#a8762a';x.lineWidth=Math.max(1,dpr);x.strokeRect((l-pad|0)+.5,(py-fs*.95|0)+.5,tw+pad*2|0,fs*1.25|0)}
  x.strokeStyle=o.o||'#0e2238';x.lineWidth=Math.max(2,fs*.22);x.strokeText(t,px,py);x.fillStyle=o.c||'#f4f0e0';x.fillText(t,px,py)}}
function render(){LBL.length=0;render0();if(!G.title)p2Draw(CX);lblFlush()}
function render0(){if(G.hall)return drawHall(CX);const x=CX,cx=Math.round(G.cam.x-VW/2),cy=Math.round(G.cam.y-VH/2),night=isNight();
 const sy=WL*T-cy;                                  // mặt nước trên màn hình
 // ---- lớp 1: màu nước theo độ sâu (bảng màu Style Guide), bầu trời ----
 const camD=depthM(G.cam.y),top=camD-VH/2/T,bot=camD+VH/2/T,g=x.createLinearGradient(0,Math.max(0,sy),0,VH);
 g.addColorStop(0,waterCol(Math.max(0,top),night));g.addColorStop(.5,waterCol(Math.max(0,camD),night));g.addColorStop(1,waterCol(Math.max(0,bot),night));x.fillStyle=g;x.fillRect(0,0,VW,VH);
 if(sy>0){const sg=x.createLinearGradient(0,0,0,sy);const S=night?['#071634','#0c2652','#13407a']:['#62bdf0','#9fdcff','#d8f3ff'];sg.addColorStop(0,S[0]);sg.addColorStop(.6,S[1]);sg.addColorStop(1,S[2]);x.fillStyle=sg;x.fillRect(0,0,VW,sy);
  const sx=VW*.75|0,syy=sy*.3|0;if(!night){P(x,sx+1,syy-1,6,10,'#fff6a0');P(x,sx-1,syy+1,10,6,'#fff6a0');P(x,sx,syy,8,8,'#fff6a0');P(x,sx+1,syy+1,4,4,'#fff4d0')}else{x.drawImage(uiIcon('moon'),sx-2,syy-2)}
  // dãy núi xa trên bờ
  for(let i=0;i<VW;i+=2){const wx=i+cx*.2,hh=6+noise1(wx*.02,3)*14+noise1(wx*.07,4)*5;P(x,i,sy-hh|0,2,hh|0,night?'#0c2652':'#62bdf0')}
  for(let i=0;i<VW;i+=2){const wx=i+cx*.4,hh=3+noise1(wx*.03,5)*7;P(x,i,sy-hh|0,2,hh|0,night?'#13407a':'#34a8dc')}}
 // ---- lớp 2: vách đá xa hai lớp, cuộn chậm, hòa vào màu nước ----
 for(const[k,al,s0]of[[.3,.5,7],[.55,.7,9]]){const base=WL*T+40-cy*k*1.1;if(base>VH)continue;x.fillStyle=mixCol(waterCol(Math.max(0,camD+(k<.4?20:10)),night),'#29273e',al*.55);
  for(let i=0;i<VW;i+=2){const wx=i+cx*k,hh=30+noise1(wx*.012,s0)*110+noise1(wx*.05,s0+1)*24;const Y=base+(140-hh)|0;if(Y<VH)x.fillRect(i,Math.max(Y,sy),2,VH-Math.max(Y,sy))}}
 // tia nắng
 const kz=W.zone==='kelp',rD=kz?50:35;if(sy<VH&&camD<rD){x.save();x.globalCompositeOperation='lighter';const a=(night?.02:kz?.09:.06)*(1-camD/rD);for(let i=0;i<(kz?9:6);i++){const X=((i*97-cx*.5)%(VW+120)+VW+120)%(VW+120)-60+Math.sin(G.t*.3+i)*8;const lg=x.createLinearGradient(0,sy,0,VH);lg.addColorStop(0,`rgba(255,244,208,${a})`);lg.addColorStop(1,'rgba(255,244,208,0)');x.fillStyle=lg;x.beginPath();x.moveTo(X,Math.max(0,sy));x.lineTo(X+18,Math.max(0,sy));x.lineTo(X+60,VH);x.lineTo(X+30,VH);x.fill()}x.restore()}
 // tuyết biển
 for(let i=0;i<18;i++){const fx=((i*53+G.t*(3+i%3*2)-cx*.6)%(VW+40)+VW+40)%(VW+40)-20,fy=((i*37+G.t*(2+i%4))%VH+VH)%VH;if(fy>sy+8)P(x,fx|0,fy|0,1,1,i%3?'#9ae4ff':'#e8fcff')}
 // ---- lớp 3: lớp chơi ----
 const x0=Math.max(0,Math.floor(cx/T)),x1=Math.min(W.w-1,Math.ceil((cx+VW)/T)),y0=Math.max(0,Math.floor(cy/T)),y1=Math.min(W.h-1,Math.ceil((cy+VH)/T));
 for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){const v=W.at(tx,ty),X=tx*T-cx,Y=ty*T-cy;
  if(!SOLID[v]){if(v===0&&ty>W.fl[tx]+1)x.drawImage(wallSprite((hash2(tx,ty,5)*3)|0),X,Y);continue}
  x.drawImage(tileSprite(v,tileMask(tx,ty),(hash2(tx,ty,3)*4)|0,v===1&&ty-WL<32),X,Y);
  if(v===1&&!SOLID[W.at(tx,ty-1)]&&ty-WL<32)for(let i=1;i<T;i+=3)if(hash2(tx*16+i,ty,4)<.45){const hh=1+(hash2(tx*16+i,ty,5)*3|0),sw=Math.sin(G.t*1.5+tx+i)>.4?1:0;P(x,X+i+sw,Y-hh,1,hh,RAMP.algae[2]);P(x,X+i+sw,Y-hh,1,1,RAMP.algae[1])}}
 // trang trí đáy
 for(const d of W.deco){const X=d.x*T-cx,Y=d.y*T-cy;if(X<-20||X>VW+20||Y<-80||Y>VH+20)continue;
  if(d.k==='coral'){const s=coralSprite(d.v,d.c);x.drawImage(s,X+8-s.width/2|0,Y-s.height+2)}
   else if(d.k==='weed'){const s=weedSprite(d.v,((G.t*5+d.ph*8)|0)%8,0);x.drawImage(s,X-s.width/2+8|0,Y-s.height+1)}
  else if(d.k==='anem'){const s=anemSprite(((G.t*6+d.ph*4)|0)%4);x.drawImage(s,X+8-s.width/2|0,Y-s.height+2)}
  else if(d.k==='vent'){const s=decoSprite('vent',0);x.drawImage(s,X+8-s.width/2|0,Y-s.height+1);if(Math.random()<.04)G.fx.push({k:'bub',x:d.x*T+8,y:d.y*T-12,vx:0,vy:-14,t:0,d:3})}
  else if(d.k==='crys'){const s=crysSprite(d.c);x.drawImage(s,X+8-s.width/2|0,Y-s.height+1)}
  else if(d.k==='stal'){const s=stalSprite(d.v);x.drawImage(s,X+8-s.width/2|0,Y+T-1)}
  else{const s=decoSprite(d.k,d.c||0);x.drawImage(s,X+8-s.width/2|0,Y-s.height+1)}}
 if(W.air)drawAir(x,cx,cy);
 if(W.hatch)for(const q of W.hatch)if(!G.sessSt.hatch[q.id]){const X=q.x*T-cx,Y=q.y*T-cy,ww=q.w*T,hh=q.h*T;if(X<-20||X>VW+20)continue;P(x,X+2,Y,ww-4,hh,RAMP.rust[3]);P(x,X+3,Y+1,ww-6,hh-2,RAMP.rust[2]);for(let j=6;j<hh;j+=12){P(x,X+3,Y+j,ww-6,2,RAMP.rust[1]);P(x,X+4,Y+j-3,1,1,RAMP.rust[0]);P(x,X+ww-5,Y+j-3,1,1,RAMP.rust[0])}P(x,X+ww/2-2|0,Y+hh/2-3|0,4,6,RAMP.brass[2]);P(x,X+ww/2-1|0,Y+hh/2-1|0,2,2,DK)}
 if(W.kelp.length)drawKelp(x,cx,cy,0);
 // rương, con trai, đồ rơi
 const ss=G.sessSt;
 for(const ch of W.chests){const op=ss.opened[ch.id]||chestShut(ch.id),s=decoSprite(op?'chesto':'chest',0);const X=ch.x*T+8-cx-s.width/2,Y=(ch.y+1)*T-cy-s.height;x.drawImage(s,X|0,Y|0);if(!op&&Math.sin(G.t*3+ch.x)>.7){P(x,X+7|0,Y-3|0,1,3,'#fff6a0');P(x,X+6|0,Y-2|0,3,1,'#fff6a0')}}
 for(const q of W.oys){const op=ss.oys[q.id]||oysShut(q.id),s=decoSprite(op?'oys':'oyso',0);x.drawImage(s,q.x*T+8-cx-s.width/2|0,(q.y+1)*T-cy-s.height|0)}
 for(const l of W.loose){if(ss.loose[l.id])continue;const s=iconSprite(l.k);x.drawImage(s,l.x-cx-s.width/2|0,l.y-cy-s.height+2+Math.round(Math.sin(G.t*2+l.x)))}
 // sinh vật
 for(const c of W.cr){const X=c.x-cx,Y=c.y-cy;if(X<-50||X>VW+50||Y<-30||Y>VH+30)continue;const C=CREA[c.k];
  let st=c.stun>0?'stun':C.ai==='camo'&&c.s==='hide'?'hide':c.k==='canoc'&&c.s==='puff'?'puff':c.k==='bachtuoc'&&c.s==='hide'?'hide':C.ai==='hide'&&c.s==='buried'?'hide':C.ai==='giant'&&c.s==='bite'?'bite':c.s==='flee'?'flee':'';const s=creaSprite(c.k,c.stun>0?0:c.fr,st);
  x.save();if(c.s==='in'||c.hide>0)x.globalAlpha=.25;else if(C.ai==='camo'&&c.s==='hide'&&c.stun<=0)x.globalAlpha=dist(c.x,c.y,D.x,D.y)<60?.8:.4;x.translate(X|0,Y|0);if(c.dir<0&&C.ai!=='drift')x.scale(-1,1);x.drawImage(s,-s.width/2|0,-s.height/2|0);x.restore();
  if(C.rare&&((G.t*3+c.id)%1)<.5){const a=(G.t*2+c.id)%6.28;P(x,X+Math.cos(a)*10|0,Y+Math.sin(a*1.7)*5|0,1,1,'#fff4d0');P(x,X-Math.cos(a)*8|0,Y-Math.sin(a)*4-2|0,1,1,C.tint)}
  if(c.stun>0){for(let i=0;i<3;i++){const a=G.t*4+i*2.1;P(x,X+Math.cos(a)*6|0,Y-s.height/2-3+Math.sin(a)*2|0,2,2,'#fff6a0')}}
  if(C.tag){if(c.tagged){const tx=X-c.dir*8|0,ty=Y-s.height/2+3|0;P(x,tx,ty,3,4,'#ffd84a');P(x,tx,ty+4,1,2,'#e0a422')}else if(c.tagP>0){P(x,X-14|0,Y-s.height/2-5|0,28,3,'#18203a');P(x,X-13|0,Y-s.height/2-4|0,26*c.tagP|0,1,'#7af4ff')}}
  if(C.hp>0&&c.st<C.hp&&c.st>0&&c.stun<=0){P(x,X-8|0,Y-s.height/2-4|0,16,2,'#18203a');P(x,X-8|0,Y-s.height/2-4|0,16*c.st/C.hp|0,2,'#ffd860')}}
 // thợ lặn khác rồi tới mình
 for(const p of netPeersArr())drawDiver(x,p,cx,cy,Math.max(0,NT.mem.findIndex(m=>m.id===p.id))%4,p.name);
 drawDiver(x,D,cx,cy,Math.max(0,netOn()?NT.mem.findIndex(m=>m.id===NT.id):0)%4,null);
 // đạn lao
 for(const q of G.proj){const s=spearSprite();x.save();x.translate(q.x-cx|0,q.y-cy|0);x.rotate(Math.atan2(q.vy,q.vx));x.drawImage(s,-s.width/2|0,-1);x.restore()}
 if(W.kelp.length)drawKelp(x,cx,cy,1);
 // ---- lớp 4: tiền cảnh (rong gần máy quay) ----
 x.save();x.globalAlpha=.75;for(let i=-1;i<VW/70+2;i++){const wx=Math.floor((cx*1.25)/70)+i,X=wx*70-cx*1.25+20;if(hash2(wx,0,11)<.5)continue;const fl=W.fl[clamp(Math.floor((X+cx)/T),0,W.w-1)];
  const Y=fl*T-cy+18;if(fl>WL+3&&Y<VH+60&&Y>-10){const s=weedSprite(7+(hash2(wx,1,11)*4|0),((G.t*4+wx)|0)%8,1);x.drawImage(s,X|0,Y-s.height|0)}}x.restore();
 // ---- lớp 5: hiệu ứng ----
 for(const f of G.fx){const X=f.x-cx,Y=f.y-cy,k=f.t/f.d;
  if(f.k==='bub'){x.drawImage(bubSprite(k<.5?3:4),X|0,Y|0)}
  else if(f.k==='ink'){x.fillStyle=`rgba(24,32,58,${.75*(1-k)})`;x.fillRect(X-3|0,Y-3|0,7,7)}
  else if(f.k==='spark'){P(x,X|0,Y|0,2,2,k<.5?'#fff6a0':'#ffd84a')}
  else if(f.k==='zap'){P(x,X|0,Y|0,2,1,k<.5?'#e0ffff':'#7af4ff');P(x,X+1|0,Y+1|0,1,2,'#7af4ff')}
  else if(f.k==='cur'){x.fillStyle=`rgba(232,252,255,${.35*Math.sin(k*Math.PI)})`;x.fillRect(X|0,Y|0,f.l,1)}
  else if(f.k==='sand'){P(x,X|0,Y|0,1,1,k<.6?RAMP.sand[1]:RAMP.sand[2])}
  else if(f.k==='net'){x.strokeStyle=`rgba(142,208,90,${1-k})`;x.lineWidth=1;const r=6+k*12;x.strokeRect(X-r|0,Y-r|0,r*2|0,r*2|0);x.beginPath();x.moveTo(X-r,Y);x.lineTo(X+r,Y);x.moveTo(X,Y-r);x.lineTo(X,Y+r);x.stroke()}}
 // vệt sáng đường về
 if(G.guide){x.fillStyle=`rgba(255,240,140,${.5+.3*Math.sin(G.t*5)})`;G.guide.forEach(([gx,gy],i)=>{if(i%2===0)x.fillRect(gx-cx-1|0,gy-cy-1|0,2,2)})}
 // chấm báo kho báu sau khi quét
 if(G.pingT>0)for(const[px,py]of G.ping){const a=Math.min(1,G.pingT);x.strokeStyle=`rgba(255,220,90,${a})`;const r=4+((G.t*8)%6);x.strokeRect(px-cx-r|0,py-cy-r|0,r*2|0,r*2|0)}
 // mặt nước
 if(sy>-4&&sy<VH){for(let i=0;i<VW;i+=2){const h=Math.sin((i+cx)*.08+G.t*2)*1.2;P(x,i,sy+h|0,2,1,'#e8fcff')}x.fillStyle='rgba(216,243,255,.16)';x.fillRect(0,sy+2,VW,5)}
 drawBase(x,cx,cy,sy);
 for(const p of netPeersArr())if(p.land)drawDiver(x,p,cx,cy,Math.max(0,NT.mem.findIndex(m=>m.id===p.id))%4,p.name);
 if(D.land)drawDiver(x,D,cx,cy,Math.max(0,netOn()?NT.mem.findIndex(m=>m.id===NT.id):0)%4,null);
 // ---- ánh sáng: tối dần theo độ sâu, đèn lặn soi sáng ----
 let amb=clamp(1-depthM(G.cam.y)/62,.06,1)*(night?(typeof vilOn==='function'&&vilOn('haidang')?.62:.45):1)*(1-.5*(G.murk||0));if(W.zone==='cave'&&G.cam.x>40*T)amb=Math.min(amb,clamp(1-(depthM(G.cam.y)-10)/12,.035,1));if(W.zone==='abyss'&&depthM(G.cam.y)>40)amb=Math.min(amb,clamp(.06-(depthM(G.cam.y)-40)/1200,.02,.06));if(W.hull){const H=W.hull,c=G.cam;if(c.x>H.x0-40&&c.x<H.x1+40&&c.y>H.y0&&c.y<H.y1)amb=Math.min(amb,.06)}if(amb<.98){DX.globalCompositeOperation='source-over';DX.clearRect(0,0,VW,VH);DX.fillStyle=`rgba(3,10,26,${(1-amb)*.94})`;DX.fillRect(0,Math.max(0,sy),VW,VH);
  DX.globalCompositeOperation='destination-out';const lr=eqv('suit').lamp*(1-.4*(G.murk||0));for(const p of allDivers()){const r=p===D?lr:90,vx=p.vx||0,vy=p.vy||0,mv=Math.hypot(vx,vy),ta=mv>10&&!p.land?Math.atan2(vy,vx):((p.dir||1)<0?Math.PI:0);
   let a=p._la==null?ta:p._la,da=((ta-a+Math.PI*3)%(Math.PI*2))-Math.PI;a+=da*Math.min(1,G.dt*8||.15);p._la=a;
   const H=lightSprite(Math.round(r*.32));DX.drawImage(H,p.x-cx-H.width/2,p.y-cy-H.height/2);
   const C=coneSprite(r);DX.save();DX.translate(p.x-cx+Math.cos(a)*6,p.y-cy-2+Math.sin(a)*6);DX.rotate(a);DX.drawImage(C,0,-C.height/2);DX.restore()}
  for(const c of W.cr)if(CREA[c.k].glow){const L=lightSprite(22);DX.drawImage(L,c.x-cx-22,c.y-cy-22)}for(const d of W.deco)if(d.k==='vent'&&W.zone==='abyss'){const L=lightSprite(40);DX.drawImage(L,d.x*T+8-cx-40,d.y*T-cy-46)}else if(d.k==='crys'){const L=lightSprite(24);DX.drawImage(L,d.x*T+8-cx-24,d.y*T-cy-30)}
  if(W.air)for(const a of W.air){const L=lightSprite(44);DX.drawImage(L,(a.x0+a.x1)/2-cx-44,a.y-cy-40)}
  for(const d of W.deco)if(d.k==='vent'){const L=lightSprite(14);DX.drawImage(L,d.x*T+8-cx-14,d.y*T-cy-18)}
  p2Light(DX,cx,cy);if(G.murk>0){x.fillStyle=`rgba(62,74,46,${.42*G.murk})`;x.fillRect(0,Math.max(0,sy),VW,VH)}x.drawImage(DARK,0,0);for(const c of W.cr)if(CREA[c.k].glow&&onScreen(c.x,c.y)){x.save();x.globalCompositeOperation='lighter';x.drawImage(glowSprite(),c.x-cx-16|0,c.y-cy-18|0);x.restore()}}
 if(AIM.on&&AIM.v&&D.tool==='gun')drawAim(x,cx,cy);
 x.drawImage(vignette(),0,0);
 // cảnh báo áp suất / oxy thấp: viền đỏ
 const o2f=D.o2/eqv('tank').v,pr=depthM(D.y)>eqv('suit').v;if((o2f<.25&&!atSurface())||pr||G.t-G.lastHurt<.3){x.strokeStyle=`rgba(240,60,60,${.35+.25*Math.sin(G.t*8)})`;x.lineWidth=4;x.strokeRect(2,2,VW-4,VH-4)}}
// màu nước theo độ sâu (mốc của Style Guide)
const WSTOPJ=[[0,'#5ab8e8'],[15,'#2a78b8'],[35,'#1a3a7a'],[50,'#140f4a'],[70,'#0c0830'],[90,'#060418'],[200,'#02020a']];
const WSTOPC=[[0,'#5ac0d8'],[10,'#3a90b0'],[20,'#1e5a80'],[35,'#12304e'],[55,'#0a1c34'],[90,'#060e20'],[200,'#02060e']];
const WSTOPK=[[0,'#7ad8c8'],[10,'#4ab8a8'],[25,'#2e8a88'],[40,'#1a5a60'],[55,'#123e48'],[90,'#0c2652'],[140,'#071634'],[200,'#030a1a']];
const WSTOP=[[0,'#5fd0f0'],[10,'#34a8dc'],[25,'#2380c0'],[40,'#1a5e9c'],[60,'#13407a'],[90,'#0c2652'],[140,'#071634'],[200,'#030a1a']];
function mixCol(a,b,k){const A=rgbOf(a[0]==='#'?a:'#000000'),B=rgbOf(b);return'#'+[0,1,2].map(i=>Math.round(A[i]+(B[i]-A[i])*k).toString(16).padStart(2,'0')).join('')}
const WCC={};
function waterCol(d,night){const kz=W&&W.zone==='kelp',cz=W&&W.zone==='cave',jz=W&&W.zone==='jelly',WS=kz?WSTOPK:cz?WSTOPC:jz?WSTOPJ:WSTOP,key=(d|0)+(night?'n':'')+(kz?'k':cz?'c':jz?'j':'');if(WCC[key])return WCC[key];let i=0;while(i<WS.length-2&&WS[i+1][0]<d)i++;const[a0,c0]=WS[i],[a1,c1]=WS[i+1];let c=mixCol(c0,c1,clamp((d-a0)/(a1-a0),0,1));if(night)c=mixCol(c,'#071634',.55);return WCC[key]=c}
function vignette(){return cache('vig'+VW+'x'+VH,()=>{const[c,x]=mkCv(VW,VH),g=x.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*.35,VW/2,VH/2,Math.max(VW,VH)*.75);g.addColorStop(0,'rgba(3,10,26,0)');g.addColorStop(1,'rgba(3,10,26,.45)');x.fillStyle=g;x.fillRect(0,0,VW,VH);return c})}
function glowSprite(){return cache('glw',()=>{const[c,x]=mkCv(32,32),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(122,244,255,.45)');g.addColorStop(1,'rgba(122,244,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32);return c})}
// thợ lặn: chọn khung vẽ sẵn theo 8 hướng, không xoay ảnh
function drawDiver(x,p,cx,cy,pc,label){const X=p.x-cx,Y=p.y-cy;if(X<-40||X>VW+40||Y<-40||Y>VH+40)return;
 const vx=p.vx||0,vy=p.vy||0,mv=Math.hypot(vx,vy),down=p.state==='down',face=(p.dir||1)<0?-1:1;
 let anim='idle',dir=0,fr=((G.t*6)|0)%4;
 if(down)anim='down';
 else if(p.land&&(p.act==='attack'||p.act==='catch')){const at=p.act==='attack';anim=at?'lshoot':'lcatch';fr=p===D?clamp(2-Math.floor((D.actT||0)/(at?.09:.12)),0,2):1}
 else if(p.act==='attack'){anim='shoot';{const a=p===D&&D.aimA!=null?D.aimA:Math.atan2(vy,vx),ax=Math.cos(a),ay=Math.sin(a);if(p===D||mv>20)dir=clamp(Math.round(Math.atan2(ay,Math.abs(ax)+.01)/(Math.PI/4)),-2,2)}fr=p===D?clamp(2-Math.floor((D.actT||0)/.09),0,2):1}
 else if(p.act==='catch'){anim='catch';fr=p===D?clamp(2-Math.floor((D.actT||0)/.12),0,2):1}
else if(p.land){const wk=Math.abs(vx)>6;anim=wk?'walk':'stand';fr=wk?((G.t*9)|0)%6:((G.t*3)|0)%4}
 else if(mv>8){const fast=mv>eqv('fins').v*.85;anim=fast?'fast':'swim';dir=clamp(Math.round(Math.atan2(vy,Math.abs(vx)+.01)/(Math.PI/4)),-2,2);fr=((G.t*(fast?14:10))|0)%6}
 const tool=anim==='idle'?(p.act==='scan'?'scan':p.tool||'net'):null;
 const lk=p.look!=null?p.look:(S.look|0),s=diverFrame(netOn()?pc:-1,dir,face,anim,fr,tool,p===D&&G.t-G.lastHurt<.12,lk);x.drawImage(s,X-s.ax|0,Y-s.ay|0);
 if(p.act==='scan'){const sa=p.scanA!=null?p.scanA:(face>0?0:Math.PI),ca=Math.cos(sa),sn=Math.sin(sa);x.save();x.globalCompositeOperation='lighter';x.fillStyle=`rgba(255,216,74,${.24+.1*Math.sin(G.t*12)})`;x.translate(X,Y-4);x.beginPath();x.moveTo(ca*12,sn*12);x.lineTo(ca*80-sn*24,sn*80+ca*24);x.lineTo(ca*80+sn*24,sn*80-ca*24);x.fill();x.restore()}
 if(down)lbl('CỨU!',X,Y-14,{c:'#ff5a4a',s:6,min:13});
 if(label)lbl(label,X,Y-16,{s:5,min:11})}
// căn cứ ven biển: nhà gỗ mái ngói, cầu tàu, ghe, thuyền thúng
function drawBase(x,cx,cy,sy){const gy=3*T-cy,wy=WL*T-cy;if(-cx>VW)return;
 if(W.zone!=='reef'){const bob=Math.round(Math.sin(G.t*1.5)*1.2),b=boatSprite();x.drawImage(b,40-cx|0,wy-22+bob|0);const th=thungSprite();x.drawImage(th,150-cx|0,wy-5+Math.round(Math.sin(G.t*1.8+1))|0);
  return}
 const h=houseSprite();x.drawImage(h,6-cx|0,gy-h.height+1|0);
 
 drawTank(x,86-cx|0,gy-TKH|0);
 const cr=decoSprite('chest',0);x.drawImage(cr,156-cx|0,gy-cr.height+1|0);
 const pr=pierSprite();for(let X=130;X<380;X+=24)x.drawImage(pr,X-cx|0,wy-6|0);
 const bob=Math.round(Math.sin(G.t*1.5)*1.2),b=boatSprite();x.drawImage(b,300-cx|0,wy-22+bob|0);
 const th=thungSprite();x.drawImage(th,250-cx|0,wy-5+Math.round(Math.sin(G.t*1.8+1))|0);}
function pxTank(){return cache('aq',()=>{const P0=[{poly:[[0,4],[20,4],[20,16],[0,16]],ramp:RAMP.glass,alpha:.75,z:1,flat:.7,pat:(u,v,px,py)=>py<6?{r:RAMP.glass,i:0}:null},{poly:[[0,15],[20,15],[20,17],[0,17]],ramp:RAMP.wood,z:2,flat:.6},{poly:[[0,3],[20,3],[20,4.5],[0,4.5]],ramp:RAMP.wood,z:2,flat:.8}];
 const c=pxRender(20,17,P0),[o,x]=mkCv(c.width,c.height);x.drawImage(c,0,0);x.drawImage(creaSprite('cahe',0,''),4,7);return o})}

// ---- Rừng Tảo: thân tảo bẹ đung đưa, lá vàng hổ phách. Lớp trước (front) rẽ ra khi thợ lặn bơi qua ----
function kelpLeaf(side,dk){return cache('kl'+side+dk,()=>{const c=pxRender(12,7,[{ell:[6,3.5,5,1.7,-.45],ramp:RAMP.kelp,off:dk,z:1,pat:(u,v,px)=>Math.abs(v)<.18&&u>-.6?{r:RAMP.kelp,i:2+dk}:null},{ell:[1.6,4.6,1.1,1.1],ramp:RAMP.kelp,z:2,off:dk}]);return side<0?flipX(c):c})}
function drawKelp(x,cx,cy,front){const cu=current(),lean=cu.s===2?cu.v*.012:0,dt=1/60;
 for(const q of W.kelp){if(q.f!==front)continue;const X0=q.x-cx,Y0=q.y-cy,H=q.len*T;if(X0<-60||X0>VW+60||Y0-H>VH+10||Y0<-10)continue;
  if(front){let tb=0;for(const p of allDivers()){const dx=q.x-p.x;if(Math.abs(dx)<18&&p.y<q.y+6&&p.y>q.y-H-6)tb+=Math.sign(dx||1)*(18-Math.abs(dx))*1.1}q.b=lerp(q.b||0,tb,.15)}
  const n=Math.ceil(H/6);let px=X0,py=Y0;
  for(let i=0;i<n;i++){const u=i/n,sw=Math.sin(G.t*1.1+q.ph+i*.22)*(.25+u*.6)+lean*(1+i*.3)+(front?(q.b||0)*Math.min(1,i/5)*.25:0);const nx=px+sw,ny=py-6;
   P(x,Math.round(nx),Math.round(ny),2,7,front?RAMP.kelp[3]:RAMP.kelp[2]);P(x,Math.round(nx),Math.round(ny),1,7,front?RAMP.kelp[2]:RAMP.kelp[1]);
   if(i>1){const sd=i%2?1:-1,L=kelpLeaf(sd,front?1:0),fl=Math.round(Math.sin(G.t*2+q.ph+i)*1);x.drawImage(L,Math.round(nx+(sd>0?1:-11)),Math.round(ny-1+fl))}
   px=nx;py=ny}
  for(const sd of[-1,1])x.drawImage(kelpLeaf(sd,front?1:0),Math.round(px+(sd>0?0:-10)),Math.round(py-4))}}

// bể kính ngoài nhà: hiện đúng các con trong hồ trưng bày
const TKW=64,TKH=34;
function tankFrame(){return cache('tkf',()=>{const[c,x]=mkCv(TKW,TKH);P(x,0,0,TKW,2,RAMP.wood[1]);P(x,0,1,TKW,1,RAMP.wood[2]);P(x,0,TKH-4,TKW,4,RAMP.wood[1]);P(x,0,TKH-2,TKW,2,RAMP.wood[2]);
 P(x,0,0,2,TKH,RAMP.wood[2]);P(x,TKW-2,0,2,TKH,RAMP.wood[2]);x.fillStyle='rgba(232,252,255,.35)';x.fillRect(4,4,1,8);x.fillRect(6,4,1,4);x.fillRect(TKW-6,6,1,10);
 P(x,4,TKH-4,3,4,RAMP.wood[3]);P(x,TKW-7,TKH-4,3,4,RAMP.wood[3]);return c})}
function drawTank(x,X,Y){const iw=TKW-4,ih=TKH-6;x.save();x.beginPath();x.rect(X+2,Y+2,iw,ih);x.clip();
 const g=x.createLinearGradient(0,Y+2,0,Y+2+ih);g.addColorStop(0,'#9ae4ff');g.addColorStop(1,'#2380c0');x.fillStyle=g;x.fillRect(X+2,Y+2,iw,ih);
 for(let i=0;i<iw;i+=2)P(x,X+2+i,Y+ih-1+(hash2(i,3,4)*2|0),2,3,RAMP.sand[1]);
 const sw=Math.sin(G.t*2)>0?1:0;P(x,X+6+sw,Y+ih-6,1,6,RAMP.algae[2]);P(x,X+TKW-9,Y+ih-4,1,4,RAMP.algae[1]);
 const L=[];for(const[k,n]of Object.entries(S.aq||{}))for(let j=0;j<Math.min(n,2);j++)L.push(k);
 L.slice(0,10).forEach((k,i)=>{const C=CREA[k],s=creaSprite(k,((G.t*5+i)|0)%4,''),f=Math.min(1,13/s.height,22/s.width),w=Math.max(3,Math.round(s.width*f)),h=Math.max(2,Math.round(s.height*f));
  const bot=['static','walker','hide','burrow'].includes(C.ai),sp=.25+hash2(i,1,8)*.3,ph=hash2(i,2,8)*6,u=Math.sin(G.t*sp+ph),dir=Math.cos(G.t*sp+ph)>0?1:-1;
  const fx=X+2+w/2+(bot?((i*.382+.15)%1)*(iw-w):Math.max(0,Math.min(iw-w,((i*.382)%1)*(iw-w)+u*14))),fy=bot?Y+ih-h/2:Y+6+((i*.618)%1)*(ih-16)+Math.sin(G.t+i)*1;
  x.save();x.translate(fx|0,fy|0);if(dir<0&&!bot)x.scale(-1,1);x.drawImage(s,-w/2|0,-h/2|0,w,h);x.restore()});
 if(G.t%1.4<.05)G.tkb=1;const by=Y+2+ih-((G.t*8)%ih);P(x,X+TKW-10,by|0,1,1,'#e8fcff');x.restore();x.drawImage(tankFrame(),X,Y)}

// vệt đèn hình nón chiếu theo hướng bơi
const CONEC={};function coneSprite(r){return CONEC[r]||(CONEC[r]=(()=>{const L=Math.round(r*1.9),h=Math.round(L*1.0);const[c,x]=mkCv(L,h);
 const g=x.createRadialGradient(0,h/2,0,0,h/2,L);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.6,'rgba(0,0,0,.8)');g.addColorStop(1,'rgba(0,0,0,0)');
 x.fillStyle=g;x.beginPath();x.moveTo(0,h/2-3);x.lineTo(L,h/2-L*.42);x.lineTo(L,h/2+L*.42);x.lineTo(0,h/2+3);x.closePath();x.fill();return c})())}

// ---- Vực Đá Ngầm: tinh thể phát sáng, nhũ đá, túi khí ----
function crysSprite(c){return cache('crys'+c,()=>{const R=c?RAMP.glow:['#f0d8ff','#c8a0f0','#9070d0','#5a40a0','#2a1a5a'],P0=[];
 for(const[x0,h,a]of[[5,9,-.25],[9,13,.05],[13,7,.35],[7,5,-.6]]){const tx=x0+Math.sin(a)*h,ty=16-Math.cos(a)*h;P0.push({poly:[[x0-1.6,16],[x0+1.6,16],[tx+1,ty+1.5],[tx,ty],[tx-1,ty+1.5]],ramp:R,z:h,pat:(u,v)=>u<-.2?{r:R,i:0}:null})}
 return pxRender(18,17,P0)})}
function stalSprite(v){return cache('stal'+v,()=>{const h=6+v*4,w=4+v*2,[c,x]=mkCv(w+2,h);for(let y=0;y<h;y++){const ww=Math.max(1,Math.round(w*(1-y/h)));const x0=Math.round((w+2-ww)/2);P(x,x0,y,ww,1,RAMP.rock[2]);P(x,x0,y,1,1,RAMP.rock[1]);if(ww>2)P(x,x0+ww-1,y,1,1,RAMP.rock[3])}P(x,Math.round((w+2)/2)-1,h-1,1,1,'#9ae4ff');return c})}
function drawAir(x,cx,cy){for(const a of W.air){const X0=a.x0-cx,X1=a.x1-cx;if(X1<-10||X0>VW+10)continue;
 for(let tx=Math.floor(a.x0/T);tx<Math.ceil(a.x1/T);tx++)for(let ty=Math.floor(a.top/T);ty<Math.ceil(a.y/T);ty++)if(!SOLID[W.at(tx,ty)]){const yb=Math.min((ty+1)*T,a.y);x.fillStyle='#3a5468';x.fillRect(tx*T-cx,ty*T-cy,T,yb-ty*T)}
 for(let px=Math.floor(a.x0);px<a.x1;px+=2){if(SOLID[W.at(Math.floor(px/T),Math.floor((a.y-1)/T))])continue;const o=Math.sin(G.t*3+px*.2)>.3?1:0;P(x,px-cx|0,a.y-cy-1+o|0,2,1,'#bfeaff')}}}

// ---- sảnh căn cứ (bên trong nhà) ----
function hallBg(){return cache('hallbg'+VH,()=>{const w=HALL.w,h=VH,[c,x]=mkCv(w,h),FY=h-54;
 for(let i=0;i<w;i+=8){P(x,i,0,8,FY,i%16?RAMP.wood[2]:RAMP.wood[1]);P(x,i,0,1,FY,RAMP.wood[3])}
 for(let i=0;i<w;i++)if(hash2(i,1,40)<.06)P(x,i,10+(hash2(i,2,40)*(FY-20)|0),1,2,RAMP.wood[3]);
 P(x,0,0,w,9,RAMP.wood[3]);P(x,0,8,w,2,RAMP.wood[4]);for(let i=12;i<w;i+=60)P(x,i,0,6,12,RAMP.wood[4]);
 P(x,0,FY-22,w,22,RAMP.wood[3]);P(x,0,FY-22,w,2,RAMP.wood[1]);for(let i=0;i<w;i+=20)P(x,i,FY-20,1,20,RAMP.wood[4]);
 for(let y=FY;y<h;y++)for(let i=0;i<w;i++){const row=Math.floor((y-FY)/5),off=row*13%24;P(x,i,y,1,1,(y-FY)%5===0?RAMP.wood[4]:((i+off)%24===0?RAMP.wood[3]:RAMP.sand[2+((row%2))]))}
 P(x,0,FY,w,2,RAMP.wood[4]);
 for(const wx of[112,296]){const wy=22;P(x,wx-2,wy-2,40,32,RAMP.wood[4]);const g=x.createLinearGradient(0,wy,0,wy+28);g.addColorStop(0,'#9ae4ff');g.addColorStop(.55,'#5fd0f0');g.addColorStop(.56,'#2a8ac8');g.addColorStop(1,'#1a5e9c');x.fillStyle=g;x.fillRect(wx,wy,36,28);
  P(x,wx+17,wy,2,28,RAMP.wood[3]);P(x,wx,wy+13,36,2,RAMP.wood[3]);P(x,wx+4,wy+3,1,6,'#e8fcff');P(x,wx+22,wy+3,1,4,'#e8fcff');P(x,wx-4,wy+28,44,3,RAMP.wood[1])}
 // cửa
 P(x,14,FY-50,28,50,RAMP.wood[4]);P(x,16,FY-48,24,48,RAMP.wood[1]);for(let i=0;i<3;i++)P(x,18+i*7,FY-45,5,42,RAMP.wood[2]);P(x,36,FY-26,2,2,RAMP.yellow[1]);
 // quầy thu mua
 {const X=80;P(x,X-3,FY-41,7,7,RAMP.skin[1]);P(x,X-3,FY-35,7,1,RAMP.skin[2]);P(x,X-4,FY-43,9,2,RAMP.brick[2]);P(x,X-6,FY-41,13,1,RAMP.brick[3]);P(x,X-1,FY-39,1,1,DK);P(x,X+2,FY-39,1,1,DK);P(x,X,FY-36,2,1,RAMP.brick[3]);
  P(x,X-5,FY-34,11,8,'#3a7a8a');P(x,X-5,FY-34,11,1,'#5aa0b0');P(x,X-1,FY-34,3,3,'#f4ecd0');P(x,X-7,FY-32,2,5,'#3a7a8a');P(x,X+6,FY-32,2,5,'#3a7a8a');
  P(x,X-28,FY-26,56,26,RAMP.wood[2]);P(x,X-30,FY-28,60,4,RAMP.wood[1]);P(x,X-28,FY-24,56,1,RAMP.wood[3]);for(let i=0;i<3;i++)P(x,X-24+i*18,FY-20,14,16,RAMP.wood[3]);
  P(x,X+12,FY-36,2,8,RAMP.silver[2]);P(x,X+6,FY-36,14,2,RAMP.silver[2]);P(x,X+5,FY-35,5,2,RAMP.yellow[2]);P(x,X+16,FY-35,5,2,RAMP.yellow[2]);
  for(let i=0;i<3;i++){P(x,X-22+i*5,FY-32,4,4,RAMP.yellow[1]);P(x,X-22+i*5,FY-32,4,1,RAMP.yellow[0])}}
 // xưởng thiết bị: bảng treo đồ và bàn
 {const X=150;P(x,X-24,FY-74,48,34,RAMP.wood[4]);for(let i=0;i<6;i++)for(let j=0;j<4;j++)P(x,X-21+i*8,FY-71+j*8,1,1,RAMP.wood[2]);
  P(x,X-18,FY-70,7,22,RAMP.silver[2]);P(x,X-18,FY-70,2,22,RAMP.silver[0]);P(x,X-17,FY-73,5,3,DK);
  P(x,X-6,FY-66,5,14,RAMP.orange[2]);P(x,X-7,FY-54,7,6,RAMP.orange[1]);P(x,X+2,FY-66,5,14,RAMP.orange[2]);P(x,X+1,FY-54,7,6,RAMP.orange[1]);
  P(x,X+12,FY-66,8,3,RAMP.wood[1]);P(x,X+18,FY-66,2,14,RAMP.silver[2]);
  P(x,X-26,FY-24,52,4,RAMP.wood[1]);P(x,X-24,FY-20,4,20,RAMP.wood[3]);P(x,X+20,FY-20,4,20,RAMP.wood[3]);P(x,X-10,FY-30,10,6,RAMP.silver[3]);P(x,X+4,FY-29,12,5,RAMP.brick[2])}
 // bảng nhiệm vụ
 {const X=208;P(x,X-22,FY-78,44,34,RAMP.wood[4]);P(x,X-20,FY-76,40,30,'#b8865a');for(let i=0;i<6;i++){const px=X-17+(i%3)*12,py=FY-73+Math.floor(i/3)*14;P(x,px,py,9,11,i%2?'#f4ecd0':'#f4d488');P(x,px+1,py+3,6,1,RAMP.wood[3]);P(x,px+1,py+6,5,1,RAMP.wood[3]);P(x,px+4,py-1,2,2,'#c8402a')}}
 // kệ sổ tay
 {const X=260;P(x,X-18,FY-70,36,70,RAMP.wood[3]);for(let j=0;j<3;j++){P(x,X-16,FY-68+j*22,32,20,RAMP.wood[4]);let bx=X-15;while(bx<X+14){const bw=2+(hash2(bx,j,41)*3|0),bh=12+(hash2(bx,j,42)*6|0),col=['#c8402a','#3a7a8a','#d8a850','#5a8a3a','#7a4ab0'][(hash2(bx,j,43)*5)|0];P(x,bx,FY-48+j*22-bh,bw,bh,col);P(x,bx,FY-48+j*22-bh,1,bh,'rgba(255,255,255,.25)');bx+=bw+1}P(x,X-16,FY-48+j*22,32,2,RAMP.wood[1])}}
 // chân bể cá
 {const X=330;P(x,X-34,FY-20,68,20,RAMP.wood[2]);P(x,X-36,FY-22,72,3,RAMP.wood[1]);for(let i=0;i<2;i++)P(x,X-28+i*36,FY-16,20,12,RAMP.wood[3])}
 // hải đồ
 {const X=398;P(x,X-24,FY-80,48,36,RAMP.wood[4]);P(x,X-22,FY-78,44,32,'#e8d8a8');x.strokeStyle='#8a6a3a';x.beginPath();x.moveTo(X-22,FY-60);for(let i=0;i<=44;i+=4)x.lineTo(X-22+i,FY-64+Math.sin(i*.4)*4);x.stroke();
  for(const[a,b]of[[-12,-56],[4,-52],[14,-62]]){P(x,X+a-1,FY+b-1,3,1,'#c8402a');P(x,X+a,FY+b-2,1,3,'#c8402a')}P(x,X-18,FY-74,6,6,'#5fd0f0');P(x,X+8,FY-72,10,4,'#5fd0f0');
  P(x,X-14,FY-28,28,28,RAMP.wood[2]);P(x,X-16,FY-30,32,3,RAMP.wood[1])}
 return c})}
function drawHall(x){const FY=VH-54,ox=Math.max(0,(VW-HALL.w)/2|0),hx=clamp(G.hall.x-VW/2,0,Math.max(0,HALL.w-VW))|0,cx=hx-ox;
 x.fillStyle='#1a1008';x.fillRect(0,0,VW,VH);x.drawImage(hallBg(),-cx,0);
 drawTank(x,330-32-cx,FY-22-TKH);
 // đèn treo ấm
 x.save();x.globalCompositeOperation='lighter';for(const lx of[60,180,300,410]){const g=x.createRadialGradient(lx-cx,22,0,lx-cx,22,70);g.addColorStop(0,'rgba(255,210,140,.16)');g.addColorStop(1,'rgba(255,210,140,0)');x.fillStyle=g;x.fillRect(lx-cx-70,0,140,VH)}x.restore();
 for(const lx of[60,180,300,410]){P(x,lx-cx,9,1,8,RAMP.dark[1]);P(x,lx-cx-3,17,7,4,RAMP.yellow[1]);P(x,lx-cx-2,21,5,1,'#fff4d0')}
 const s=hallNear();if(s){const ty=FY-(s.k==='door'?58:s.k==='map'?88:s.k==='miss'?86:s.k==='aq'?64:s.k==='up'?82:s.k==='book'?78:62);
  lbl(s.n,s.x-cx,ty,{c:'#f4d488',s:7,min:15,bg:'rgba(14,34,56,.9)'});
  const by=ty+4+Math.round(Math.sin(G.t*5));P(x,s.x-cx-2,by,5,1,'#f4d488');P(x,s.x-cx-1,by+1,3,1,'#f4d488');P(x,s.x-cx,by+2,1,1,'#f4d488')}
 const h=G.hall,HS=1.45,fx=h.x-cx,fy=FY+1+(h.y||0);x.save();x.translate(fx,fy);x.scale(HS,HS);x.translate(-fx,-fy);drawDiver(x,{x:h.x,y:FY-STAND+1+(h.y||0),vx:Math.hypot(h.vx,h.vy||0)*Math.sign(h.vx||1),vy:0,land:1,dir:h.dir,state:'swim'},cx,0,Math.max(0,netOn()?NT.mem.findIndex(m=>m.id===NT.id):0)%4,null);x.restore()}

// vệt ngắm của súng lao khi kéo nút Bắn
function drawAim(x,cx,cy){const[vx,vy]=AIM.v,X=D.x-cx,Y=D.y+(D.land?-4:1)-cy,L=150,ph=(G.t*40)%8;x.save();x.fillStyle='rgba(255,226,120,.9)';
 for(let d=12+ph;d<L;d+=8){x.globalAlpha=.3+.6*(1-d/L);x.fillRect(X+vx*d-1|0,Y+vy*d-1|0,2,2)}
 const ex=X+vx*L,ey=Y+vy*L;x.globalAlpha=.9;x.strokeStyle='#ffe278';x.lineWidth=1.5;x.beginPath();x.moveTo(ex-vx*6-vy*4,ey-vy*6+vx*4);x.lineTo(ex,ey);x.lineTo(ex-vx*6+vy*4,ey-vy*6-vx*4);x.stroke();x.restore()}
