'use strict';
// ================= VẼ: 5 lớp (nền xa, vật xa, lớp chơi, tiền cảnh, hiệu ứng) + ánh sáng theo độ sâu =================
let CV,CX,VW=320,VH=180,ZOOM=2,DARK,DX;
function renderInit(){CV=$('#cv');CX=CV.getContext('2d');resize();addEventListener('resize',resize);[DARK,DX]=mkCv(VW,VH)}
function resize(){const h=innerHeight,w=innerWidth;ZOOM=Math.max(1,Math.round(h/(13*T)));VW=Math.ceil(w/ZOOM);VH=Math.ceil(h/ZOOM);CV.width=VW;CV.height=VH;CX.imageSmoothingEnabled=false;if(DARK){DARK.width=VW;DARK.height=VH}}
const LIGHTC={};
function lightSprite(r){return LIGHTC[r]||(LIGHTC[r]=(()=>{const[c,x]=mkCv(r*2,r*2);const g=x.createRadialGradient(r,r,0,r,r,r);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.55,'rgba(0,0,0,.75)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,r*2,r*2);return c})())}
function render(){const x=CX,cx=Math.round(G.cam.x-VW/2),cy=Math.round(G.cam.y-VH/2),night=isNight();
 const sy=WL*T-cy;                                  // mặt nước trên màn hình
 // ---- lớp 1: nền xa (màu nước đổi theo độ sâu, bầu trời) ----
 const camD=depthM(G.cam.y),g=x.createLinearGradient(0,0,0,VH);const top=Math.max(0,camD-VH/2/T),bot=camD+VH/2/T;
 const wc=d=>{const k=clamp(d/75,0,1);const a=night?[16,50,92]:[40,140,190],b=[4,10,30];return`rgb(${lerp(a[0],b[0],k)|0},${lerp(a[1],b[1],k)|0},${lerp(a[2],b[2],k)|0})`};
 g.addColorStop(0,wc(top));g.addColorStop(1,wc(bot));x.fillStyle=g;x.fillRect(0,0,VW,VH);
 if(sy>0){const sg=x.createLinearGradient(0,0,0,sy);sg.addColorStop(0,night?'#0a1430':'#7ac8f0');sg.addColorStop(1,night?'#1a2a50':'#c8ecff');x.fillStyle=sg;x.fillRect(0,0,VW,sy);
  if(!night){x.fillStyle='#fff8d0';x.fillRect(VW*.75-cx*.02|0,sy*.25|0,8,8)}else{x.fillStyle='#e8eef8';x.fillRect(VW*.7|0,sy*.25|0,6,6);x.fillStyle=night?'#1a2a50':'#c8ecff';x.fillRect(VW*.7+2|0,sy*.25-1|0,5,5)}}
 // ---- lớp 2: vật xa (núi đá, tia nắng, đàn cá xa) – cuộn chậm ----
 x.save();x.globalAlpha=.35;for(let i=-1;i<VW/24+2;i++){const wx=Math.floor((cx*.35)/24)+i,h=40+noise1(wx*.4,9)*90+noise1(wx*.13,8)*80;const X=wx*24-cx*.35;const Y=WL*T+60+(1-noise1(wx*.2,7))*80-cy*.6;
  x.fillStyle=night?'#0a1a30':'#1a4a6a';x.fillRect(X|0,Y|0,25,VH*2)}x.restore();
 if(sy<VH&&camD<30&&!night){x.save();x.globalAlpha=.07*(1-camD/30);x.fillStyle='#fff8d0';for(let i=0;i<6;i++){const X=((i*97-cx*.5)%(VW+120)+VW+120)%(VW+120)-60+Math.sin(G.t*.3+i)*8;x.beginPath();x.moveTo(X,Math.max(0,sy));x.lineTo(X+18,Math.max(0,sy));x.lineTo(X+60,VH);x.lineTo(X+30,VH);x.fill()}x.restore()}
 x.fillStyle='rgba(180,220,255,.18)';for(let i=0;i<14;i++){const fx=((i*53+G.t*(6+i%3*3)-cx*.4)%(VW+40)+VW+40)%(VW+40)-20,fy=(i*37%VH+Math.sin(G.t+i)*4);if(fy>sy+8)x.fillRect(fx|0,fy|0,2,1)}
 // ---- lớp 3: lớp chơi ----
 const x0=Math.max(0,Math.floor(cx/T)),x1=Math.min(W.w-1,Math.ceil((cx+VW)/T)),y0=Math.max(0,Math.floor(cy/T)),y1=Math.min(W.h-1,Math.ceil((cy+VH)/T));
 for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){const v=W.at(tx,ty);if(!SOLID[v])continue;const X=tx*T-cx,Y=ty*T-cy;x.drawImage(tileSprite(v,(hash2(tx,ty,3)*4)|0),X,Y);
  const up=W.at(tx,ty-1);if(!SOLID[up]){x.fillStyle=v===1?'#6a6080':v===6?'#9a7a58':'#f4e4b8';x.fillRect(X,Y,T,2);if(v===1&&ty>WL&&ty-WL<30){x.fillStyle='#3a8a4a';for(let i=0;i<T;i+=3)if(hash2(tx*16+i,ty,4)<.4)x.fillRect(X+i,Y-1,2,2)}}
  if(!SOLID[W.at(tx,ty+1)]){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(X,Y+T-2,T,2)}if(!SOLID[W.at(tx-1,ty)]){x.fillStyle='rgba(255,255,255,.06)';x.fillRect(X,Y,1,T)}}
 // trang trí đáy
 for(const d of W.deco){const X=d.x*T-cx,Y=d.y*T-cy;if(X<-20||X>VW+20||Y<-80||Y>VH+20)continue;
  if(d.k==='coral'){const s=coralSprite(d.v,d.c);x.drawImage(s,X+8-s.width/2|0,Y-s.height+2)}
  else if(d.k==='weed')drawWeed(x,X+8,Y,d.v,d.ph,'#3a9a4a');
  else if(d.k==='anem'){for(let i=0;i<7;i++){const a=-1.3+i*.43+Math.sin(G.t*2+d.ph+i)*.15;x.strokeStyle=i%2?'#f070a0':'#f8a0c8';x.lineWidth=1;x.beginPath();x.moveTo(X+8,Y);x.lineTo(X+8+Math.sin(a)*7,Y-Math.cos(a)*7);x.stroke()}P(x,X+5,Y-2,7,2,'#c84a7a')}
  else if(d.k==='vent'){P(x,X+5,Y-4,6,4,'#3a3440');P(x,X+6,Y-5,4,1,'#ff8a3a')}
  else{const s=decoSprite(d.k,d.c||0);x.drawImage(s,X+8-s.width/2|0,Y-s.height+1)}}
 // rương, con trai, đồ rơi
 const ss=G.sessSt;
 for(const ch of W.chests){const op=ss.opened[ch.id]||chestShut(ch.id),s=decoSprite(op?'chesto':'chest',0);const X=ch.x*T+8-cx-s.width/2,Y=(ch.y+1)*T-cy-s.height;x.drawImage(s,X|0,Y|0);if(!op&&Math.sin(G.t*3+ch.x)>.7)P(x,X+5|0,Y-2|0,2,2,'#fff8c0')}
 for(const q of W.oys){const op=ss.oys[q.id]||oysShut(q.id),s=decoSprite(op?'oys':'oyso',0);x.drawImage(s,q.x*T+8-cx-s.width/2|0,(q.y+1)*T-cy-s.height|0)}
 for(const l of W.loose){if(ss.loose[l.id])continue;const s=iconSprite(l.k);x.drawImage(s,l.x-cx-6|0,l.y-cy-8+Math.sin(G.t*2+l.x)*1|0,12,12)}
 // sinh vật
 for(const c of W.cr){const X=c.x-cx,Y=c.y-cy;if(X<-50||X>VW+50||Y<-30||Y>VH+30)continue;const C=CREA[c.k];
  let st=c.k==='canoc'&&c.s==='puff'?'puff':c.k==='bachtuoc'&&c.s==='hide'?'hide':'';const s=creaSprite(c.k,c.stun>0?0:c.fr,st);
  x.save();if(c.s==='in'||c.hide>0)x.globalAlpha=.25;if(C.ai==='hide'&&c.s==='buried')x.globalAlpha=.35;x.translate(X|0,Y|0);if(c.dir<0&&C.ai!=='drift')x.scale(-1,1);x.drawImage(s,-s.width/2|0,-s.height/2|0);x.restore();
  if(c.stun>0){for(let i=0;i<3;i++){const a=G.t*4+i*2.1;P(x,X+Math.cos(a)*6|0,Y-s.height/2-3+Math.sin(a)*2|0,2,2,'#fff060')}}
  if(C.hp>0&&c.st<C.hp&&c.st>0&&c.stun<=0){P(x,X-8|0,Y-s.height/2-4|0,16,2,'#202030');P(x,X-8|0,Y-s.height/2-4|0,16*c.st/C.hp|0,2,'#f0c040')}}
 // thợ lặn khác rồi tới mình
 for(const p of netPeersArr())drawDiver(x,p,cx,cy,SUITC[(p.col|0)%4],p.name);
 drawDiver(x,D,cx,cy,SUITC[(netOn()?NT.mem.findIndex(m=>m.id===NT.id):0)%4|0]||SUITC[0],null);
 // đạn lao
 for(const q of G.proj){P(x,q.x-cx-4|0,q.y-cy|0,8,1,'#e8ecf0');P(x,q.x-cx+(q.vx>0?3:-4)|0,q.y-cy-1|0,1,3,'#ffffff')}
 // ---- lớp 4: tiền cảnh (rong gần máy quay) ----
 x.save();x.globalAlpha=.55;for(let i=-1;i<VW/70+2;i++){const wx=Math.floor((cx*1.25)/70)+i,X=wx*70-cx*1.25+20;if(hash2(wx,0,11)<.5)continue;const fl=W.fl[clamp(Math.floor((X+cx)/T),0,W.w-1)];
  const Y=fl*T-cy*1.0+10;if(Y<VH+40&&Y>-10)drawWeed(x,X,Y+8,6+(hash2(wx,1,11)*5|0),wx,'#1a5a2a')}x.restore();
 // ---- lớp 5: hiệu ứng ----
 for(const f of G.fx){const X=f.x-cx,Y=f.y-cy,k=f.t/f.d;
  if(f.k==='bub'){x.strokeStyle='rgba(220,240,255,.7)';x.strokeRect(X|0,Y|0,2,2)}
  else if(f.k==='ink'){x.fillStyle=`rgba(10,8,20,${.7*(1-k)})`;x.fillRect(X-3|0,Y-3|0,7,7)}
  else if(f.k==='spark'){P(x,X|0,Y|0,2,2,`rgba(255,240,120,${1-k})`)}
  else if(f.k==='net'){x.strokeStyle=`rgba(120,230,140,${1-k})`;x.lineWidth=1;const r=6+k*12;x.strokeRect(X-r|0,Y-r|0,r*2|0,r*2|0);x.beginPath();x.moveTo(X-r,Y);x.lineTo(X+r,Y);x.moveTo(X,Y-r);x.lineTo(X,Y+r);x.stroke()}}
 // vệt sáng đường về
 if(G.guide){x.fillStyle=`rgba(255,240,140,${.5+.3*Math.sin(G.t*5)})`;G.guide.forEach(([gx,gy],i)=>{if(i%2===0)x.fillRect(gx-cx-1|0,gy-cy-1|0,2,2)})}
 // chấm báo kho báu sau khi quét
 if(G.pingT>0)for(const[px,py]of G.ping){const a=Math.min(1,G.pingT);x.strokeStyle=`rgba(255,220,90,${a})`;const r=4+((G.t*8)%6);x.strokeRect(px-cx-r|0,py-cy-r|0,r*2|0,r*2|0)}
 // mặt nước
 if(sy>-4&&sy<VH){for(let i=0;i<VW;i+=2){const h=Math.sin((i+cx)*.08+G.t*2)*1.2;P(x,i,sy+h|0,2,1,'rgba(230,248,255,.7)')}x.fillStyle='rgba(120,200,240,.12)';x.fillRect(0,sy+2,VW,4)}
 drawBase(x,cx,cy,sy);
 // ---- ánh sáng: tối dần theo độ sâu, đèn lặn soi sáng ----
 const amb=clamp(1-depthM(G.cam.y)/62,.06,1)*(night?.45:1);if(amb<.98){DX.globalCompositeOperation='source-over';DX.clearRect(0,0,VW,VH);DX.fillStyle=`rgba(2,5,16,${(1-amb)*.94})`;DX.fillRect(0,Math.max(0,sy),VW,VH);
  DX.globalCompositeOperation='destination-out';const lr=eqv('suit').lamp;for(const p of allDivers()){const L=lightSprite(p===D?lr:90);DX.drawImage(L,p.x-cx-L.width/2+(p.dir||1)*14,p.y-cy-L.height/2)}
  for(const c of W.cr)if(CREA[c.k].glow){const L=lightSprite(22);DX.drawImage(L,c.x-cx-22,c.y-cy-22)}for(const d of W.deco)if(d.k==='vent'){const L=lightSprite(14);DX.drawImage(L,d.x*T+8-cx-14,d.y*T-cy-18)}
  x.drawImage(DARK,0,0);for(const c of W.cr)if(CREA[c.k].glow&&onScreen(c.x,c.y)){x.fillStyle='rgba(180,220,255,.25)';x.fillRect(c.x-cx-4|0,c.y-cy-5|0,9,4)}}
 // cảnh báo áp suất / oxy thấp: viền đỏ
 const o2f=D.o2/eqv('tank').v,pr=depthM(D.y)>eqv('suit').v;if((o2f<.25&&!atSurface())||pr||G.t-G.lastHurt<.3){x.strokeStyle=`rgba(240,60,60,${.35+.25*Math.sin(G.t*8)})`;x.lineWidth=4;x.strokeRect(2,2,VW-4,VH-4)}}
function drawWeed(x,X,Y,h,ph,col){for(let i=0;i<h;i++){const s=Math.sin(G.t*1.4+ph+i*.5)*(i*.6);P(x,X+s|0,Y-i*5-5|0,2,6,i%2?col:shade(col,.2));if(i%2)P(x,X+s+2|0,Y-i*5-3|0,2,2,shade(col,.1))}}
function drawDiver(x,p,cx,cy,col,label){const X=p.x-cx,Y=p.y-cy;if(X<-40||X>VW+40||Y<-40||Y>VH+40)return;
 const mv=Math.hypot(p.vx||0,p.vy||0),down=p.state==='down';const s=diverSprite(col,mv>8?(p.fr|0)%4:0,p===D&&G.t-G.lastHurt<.25);
 let ang=mv>8?Math.atan2(p.vy||0,Math.abs(p.vx||0)+1)*.7:-.55+Math.sin(G.t*1.6)*.05;if(down)ang=1.4;
 x.save();x.translate(X|0,Y|0);if((p.dir||1)<0)x.scale(-1,1);x.rotate(ang);x.drawImage(s,-16,-9);
 if(!down){const tk=p.act==='scan'?'scan':p.tool||'net';const t=toolSprite(tk);x.drawImage(t,9,-1);if(p.act==='scan'){x.fillStyle=`rgba(255,230,90,${.25+.15*Math.sin(G.t*12)})`;x.beginPath();x.moveTo(22,2);x.lineTo(70,-14);x.lineTo(70,18);x.fill()}}
 x.restore();
 if(down){x.fillStyle='#f04040';x.font='6px monospace';x.fillText('CỨU!',X-8|0,Y-12|0)}
 if(label){x.font='5px sans-serif';x.textAlign='center';x.fillStyle='rgba(0,0,0,.5)';x.fillText(label,X+1|0,Y-13|0);x.fillStyle='#fff';x.fillText(label,X|0,Y-14|0);x.textAlign='left'}}
// căn cứ ven biển: nhà gỗ, cầu tàu, thuyền
function drawBase(x,cx,cy,sy){const gy=3*T-cy,wy=WL*T-cy;if(-cx>VW)return;const p=(a,b,w,h,c)=>P(x,a-cx|0,b|0,w,h,c);
 // nhà gỗ trên bãi cát
 const hy=gy;p(14,hy-34,64,34,'#8a5a32');p(14,hy-34,64,3,'#a8703a');for(let i=0;i<64;i+=6)p(14+i,hy-31,1,31,'#6a4220');
 p(8,hy-46,76,12,'#c84a2a');p(12,hy-50,68,5,'#e86a3a');p(40,hy-22,12,22,'#3a2414');p(42,hy-12,2,2,'#f0c040');p(20,hy-26,13,9,'#9ad8f0');p(60,hy-26,13,9,'#9ad8f0');p(21,hy-25,5,3,'#e8f8ff');
 p(28,hy-62,40,11,'#e8dcc0');p(28,hy-62,40,1,'#fff4dc');x.fillStyle='#3a2414';x.font='bold 7px sans-serif';x.fillText('CĂN CỨ',29-cx|0,hy-53|0);
 // bể sinh vật, thùng hàng
 p(90,hy-14,18,14,'#2a6a9a');p(91,hy-13,16,9,'#5ac8f0');p(95,hy-10,4,2,'#f07a1a');p(112,hy-10,10,10,'#a8703a');p(112,hy-10,10,2,'#c8904a');
 // cầu tàu ra mặt nước
 p(130,wy-6,250,4,'#8a6038');p(130,wy-6,250,1,'#b8884a');for(let i=134;i<380;i+=22)p(i,wy-2,3,26,'#5a3a20');
 const bob=Math.sin(G.t*1.5)*1.5;p(300,wy-14+bob,60,10,'#2a6aa8');p(304,wy-6+bob,52,4,'#1a4a7a');p(320,wy-30+bob,3,16,'#6a4a30');p(323,wy-30+bob,16,12,'#f0f0e8');
 if(atBase()){x.fillStyle=`rgba(255,240,140,${.6+.3*Math.sin(G.t*5)})`;x.font='bold 6px sans-serif';x.fillText('Bấm nút Căn cứ',190-cx|0,wy-12|0)}}
