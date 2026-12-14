'use strict';
// ================= VẼ THẾ GIỚI =================
function render(){
 const c=ctx;c.setTransform(dpr,0,0,dpr,0,0);c.imageSmoothingQuality='high';
 const sky=G.sky,night=sky.d;
 const sx=G.shake>0?rand(-1,1)*G.shake:0,sy=G.shake>0?rand(-1,1)*G.shake*.7:0;
 c.save();c.translate(sx,sy);
 const CY=G.camY||0;c.save();c.translate(0,-CY);if(IMG.bg_field)drawBackdrop(c,G.cam,sky);else{drawSky(c,G.cam,G.t,sky);drawLayers(c,G.cam,sky)}
 {const hz=c.createLinearGradient(0,-60,0,200);hz.addColorStop(0,'rgba(0,0,0,0)');hz.addColorStop(1,sky.d>.3?'rgba(30,40,80,.35)':'rgba(220,235,245,.28)');c.fillStyle=hz;c.fillRect(0,-200,W,400)}c.restore();
 c.save();c.translate(-G.cam,-CY);
 drawGround(c,G.cam,sky);drawTreeWall(c,G.cam);
 const vis=(x,m=260)=>x>G.cam-m&&x<G.cam+W+m;
 for(const p of PROPS)if(!p.mid&&!p.front&&vis(p.x))drawProp(c,p,G.t,night);
 if(G.arena)drawBarrier(c);
 drawTele(c);
 // bóng đổ
 const sa=.26*(1-night*.5);c.fillStyle=`rgba(20,20,40,${sa})`;
 const sh=(x,y,r)=>{c.beginPath();c.ellipse(x,y,r,r*.3,0,0,7);c.fill()};
 if(!P.hidden&&!P.dead)sh(P.x,P.y,18);for(const n of G.npcs)if(vis(n.x))sh(n.x,n.y,16*(n.sc||1));
 for(const f of G.foes)if(!f.dead&&vis(f.x)&&f.type!=='ghost')sh(f.x,f.y,f.r*1.1*Math.max(.3,1-(f.air||0)/(FOES[f.type].boss?260:80)));
 const L=[];
 for(const p of PROPS)if(p.mid&&vis(p.x))L.push([p.y,()=>drawProp(c,p,G.t,night)]);
 for(const f of G.foes)if(vis(f.x,FOES[f.type]&&FOES[f.type].boss?320:190))L.push([f.y,()=>drawFoe(c,f)]);
 for(const n of G.npcs)if(vis(n.x))L.push([n.y,()=>drawNpc(c,n)]);
 if(vis(STONE.x)&&P&&!P.hidden){const a=S.ev.stone?1:clamp(1-(Dd(P,STONE)-(70+D.s.per*3))/70,0,1);if(a>0)L.push([STONE.y,()=>drawStone(c,STONE.x,STONE.y,G.t,a,S.ev.stone)])}
 for(const ch of CHESTS){if(!vis(ch.x))continue;const see=!ch.per||(D.s.per>=ch.per);if(see)L.push([ch.y,()=>drawChest(c,ch.x,ch.y,G.t,!chestReady(ch),ch.seal)]);else if(Dd(P,ch)<260&&Math.random()<.05)part({x:ch.x+rand(-16,16),y:ch.y,z:-rand(0,30),vz:-40,d:.8,s:2.5,col:'#ffd8a0',add:1})}
 for(const m of G.wild||[])if(vis(m.x))L.push([m.y,()=>drawWild(c,m)]);
 L.push([P.y,()=>drawPlayer(c)]);
 L.sort((a,b)=>a[0]-b[0]);for(const e of L)e[1]();
 drawProj(c);drawFx(c);drawParts(c,0);
 c.save();c.translate(G.cam*-.2,0);for(const p of PROPS)if(p.front&&p.x-G.cam*.2>G.cam-200&&p.x-G.cam*.2<G.cam+W+200)drawProp(c,p,G.t,night);c.restore();
 c.restore();
 // ánh sáng ngày đêm
 if(night>.02){c.globalCompositeOperation='multiply';c.fillStyle=sky.amb;c.fillRect(-30,-30,W+60,H+60);c.globalCompositeOperation='lighter';c.save();c.translate(-G.cam,-CY);
  for(const l of PLIGHTS)if(vis(l[0]))glow(c,l[0],l[1],l[2]*(1+Math.sin(G.t*3+l[0])*.05),l[3],night*1.1);
  if(!P.hidden)glow(c,P.x,P.y-40,150,'rgba(255,225,180,.55)',night*.7);
  if(bossDone()&&vis(GATE_X))glow(c,GATE_X,80,200,'rgba(255,170,110,.8)',night);
  c.restore();c.globalCompositeOperation='source-over'}
 c.save();c.translate(-G.cam,-CY);c.globalCompositeOperation='lighter';drawParts(c,1);drawGlows(c);c.globalCompositeOperation='source-over';drawNums(c);c.restore();
 c.restore();
 drawNav(c);drawAim(c);drawFade(c);
 // viền tối & cảnh báo máu thấp
 const vg=c.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,H*.95);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(10,5,20,.45)');c.fillStyle=vg;c.fillRect(0,0,W,H);
 if(P&&!P.hidden&&D&&P.hp<D.hp*.3&&!P.dead){const a=.25+.2*Math.sin(G.t*6);const rg=c.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.9);rg.addColorStop(0,'rgba(0,0,0,0)');rg.addColorStop(1,`rgba(200,0,20,${a})`);c.fillStyle=rg;c.fillRect(0,0,W,H)}
 if(G.cut){const ct=G.cut.t*1.05/CUT_T,k=Math.min(1,ct*6)*(ct>.9?1-(ct-.9)/.15:1);c.fillStyle=`rgba(5,8,20,${.55*k})`;c.fillRect(0,0,W,H)}
 if(G.slow>0){c.fillStyle=`rgba(120,200,255,${Math.min(.12,G.slow*.15)})`;c.fillRect(0,0,W,H)}
}
function drawBarrier(c){for(const x of ARENA){const g=c.createLinearGradient(x-14,0,x+14,0);g.addColorStop(0,'rgba(255,80,60,0)');g.addColorStop(.5,`rgba(255,90,60,${.45+.2*Math.sin(G.t*6)})`);g.addColorStop(1,'rgba(255,80,60,0)');c.fillStyle=g;c.fillRect(x-14,TOP-80,28,BOT-TOP+100);
 c.fillStyle='#ffb4a0';for(let i=0;i<6;i++){const y=TOP-60+((G.t*60+i*40)%(BOT-TOP+80));c.fillRect(x-1.5,y,3,10)}}}
function drawTele(c){
 const b=G.boss;if(b&&b.mode==='charge'&&b.cwind>0){const x2=b.face>0?ARENA[1]:ARENA[0];const k=1-b.cwind/.9;c.fillStyle=`rgba(255,40,40,${.12+.18*k})`;c.fillRect(Math.min(b.x,x2),b.ty-34,Math.abs(x2-b.x),68);c.strokeStyle='rgba(255,70,60,.8)';c.lineWidth=2;c.strokeRect(Math.min(b.x,x2),b.ty-34,Math.abs(x2-b.x),68);
  c.fillStyle='rgba(255,120,100,.8)';for(let i=0;i<5;i++){const ax=b.x+b.face*(80+((G.t*300+i*90)%Math.max(1,Math.abs(x2-b.x)-80)));c.beginPath();c.moveTo(ax+b.face*14,b.ty);c.lineTo(ax,b.ty-10);c.lineTo(ax,b.ty+10);c.fill()}}
 for(const t of G.tele){const p=Math.min(1,t.t/t.delay);c.save();c.translate(t.x,t.y);c.scale(1,.55);
  c.fillStyle=t.own?'rgba(255,220,120,.16)':'rgba(255,40,40,.16)';c.beginPath();c.arc(0,0,t.r,0,7);c.fill();
  c.fillStyle=t.own?'rgba(255,200,90,.3)':'rgba(255,50,40,.32)';c.beginPath();c.arc(0,0,t.r*p,0,7);c.fill();
  c.strokeStyle=t.col;c.lineWidth=3;c.setLineDash(t.own?[10,8]:[]);c.lineDashOffset=-G.t*40;c.beginPath();c.arc(0,0,t.r,0,7);c.stroke();c.setLineDash([]);c.restore();
  if(t.kind==='meteor'&&IMG.fx_meteor){const k=1-p;const mx=t.x+k*150,my=t.y-36-k*440;spr(c,'fx_meteor',mx-30,my-34,150,150,1,0,-1);c.save();c.globalCompositeOperation='lighter';glow(c,mx,my,46,'rgba(255,170,80,1)');c.restore()}
  else if(t.kind==='meteor'){const k=1-p;const mx=t.x+k*150,my=t.y-36-k*440;c.save();c.globalCompositeOperation='lighter';const g=c.createLinearGradient(mx,my,mx+80,my-200);g.addColorStop(0,'rgba(255,180,80,.9)');g.addColorStop(1,'rgba(255,60,20,0)');c.strokeStyle=g;c.lineWidth=18;c.lineCap='round';c.beginPath();c.moveTo(mx,my);c.lineTo(mx+70,my-200);c.stroke();glow(c,mx,my,40,'rgba(255,170,80,1)');c.restore();
   c.fillStyle='#5a2a1a';c.strokeStyle=OL;c.lineWidth=2;c.beginPath();c.arc(mx,my,16,0,7);c.fill();c.stroke();c.fillStyle='#ff8a3d';c.beginPath();c.arc(mx-4,my+4,6,0,7);c.fill()}}
}
// ===== Viền đen dày kiểu hoạt hình: vẽ nhân vật vào bộ đệm, tạo bóng đen dịch 4 hướng rồi vẽ đè =====
const OLA=document.createElement('canvas'),OLB=document.createElement('canvas');const ola=OLA.getContext('2d'),olb=OLB.getContext('2d');
const CSC=1.22;
const OLD=document.createElement('canvas');const OLC_DT=1/12;
// quái thường: hình có viền được dùng lại dù quái đang di chuyển, chỉ vẽ lại vài lần mỗi giây (đỡ nóng máy rất nhiều)
const OLC_F=()=>typeof PQ!=='undefined'&&PQ>=1?1/10:1/15;
// vẽ nhân vật kèm viền tối; key: lưu ảnh ghép lại ~12 lần/giây cho vật đứng yên (NPC)
const OLFAST=typeof MOB!=='undefined'&&MOB;
let OLQ=0;const OLPIX=()=>OLQ?Math.min(PIX,OLQ):PIX;
// ----- Vẽ quái liền khối: viền đậm chỉ ở mép ngoài, đường nối bên trong mờ đi -----
const OLDARK={};function isEdgeCol(v){if(typeof v!=='string')return false;let r=OLDARK[v];if(r!==undefined)return r;let h=v.trim();r=false;
 if(h[0]==='#'){if(h.length===4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];const n=parseInt(h.slice(1,7),16);if(!isNaN(n)){const R=(n>>16)&255,G2=(n>>8)&255,B=n&255;r=(.3*R+.59*G2+.11*B)<52}}
 return OLDARK[v]=r}
function seamPass(c,fn,edge){const P0=CanvasRenderingContext2D.prototype,st=P0.stroke,keep={};const noop=function(){};
 const M=edge?['fill','fillRect','fillText','strokeText','drawImage']:[];for(const m of M){keep[m]=c[m];c[m]=noop}
 c.stroke=function(...a){const ss=this.strokeStyle;if(isEdgeCol(ss)){const lw=this.lineWidth,ga=this.globalAlpha;if(edge){this.lineWidth=lw*1.7+1.6;st.apply(this,a)}else{this.globalAlpha=ga*.28;this.lineWidth=lw*.75;st.apply(this,a)}this.lineWidth=lw;this.globalAlpha=ga}else if(!edge)st.apply(this,a)};
 try{fn(c)}finally{delete c.stroke;for(const m of M)delete c[m]}}
const SEAMT=new Set(['slime','wolf','swolf','spider','golem','boar','salam','yeti','wisp','warden','starling','meteor','nightking','shade','eclipse','abyss','crab','jelly','rootlord','shroom','beetle','moth','treant','seraph','cloudling','harpy','storm','chronos','scarab','gearling','sandwraith','sphinx','devourer','voidling','voideye','riftbeast']);
function seamless(c,fn){if(OLFAST){c.save();seamPass(c,fn,1);c.restore()}seamPass(c,fn,0)}
function olDraw(c,x,y,R,up,dn,fn,key,keep){if(OLFAST&&!keep&&(!key||(PQ>=1&&key.type&&FOES[key.type]&&!FOES[key.type].boss))){fn(c);return}const PIX=OLPIX();const bw=Math.ceil(R*2*PIX),bh=Math.ceil((up+dn)*PIX),sx=x-R,sy=y-up,k=1/PIX;
 if(key&&key._olc&&G.t>=key._olt&&G.t-key._olt<(key.type?OLC_F():OLC_DT)&&(key.type||Math.abs(key._olx-x)<.5&&Math.abs(key._oly-y)<.5)&&key._olw===bw){olOut(c,key._olc,bw,bh,sx,sy,k,key._olq);return}
 if(OLA.width<bw||OLA.height<bh){OLA.width=OLB.width=Math.max(OLA.width,bw);OLA.height=OLB.height=Math.max(OLA.height,bh)}
 ola.setTransform(1,0,0,1,0,0);ola.globalAlpha=1;ola.globalCompositeOperation='source-over';ola.clearRect(0,0,bw+2,bh+2);
 ola.setTransform(PIX,0,0,PIX,(R-x)*PIX,(up-y)*PIX);ola.imageSmoothingQuality='high';
 GLOWQ={c:ola,q:[]};try{fn(ola)}finally{var Q=GLOWQ.q;GLOWQ=null}
 olb.setTransform(1,0,0,1,0,0);olb.globalCompositeOperation='source-over';olb.clearRect(0,0,bw+2,bh+2);olb.drawImage(OLA,0,0);olb.globalCompositeOperation='source-in';olb.fillStyle='#120a14';olb.fillRect(0,0,bw,bh);
 const D=key?(key._olc||(key._olc=document.createElement('canvas'))):OLD;if(D.width<bw||D.height<bh){D.width=Math.max(D.width,bw);D.height=Math.max(D.height,bh)}
 const d=D.getContext('2d');d.setTransform(1,0,0,1,0,0);d.globalCompositeOperation='source-over';d.clearRect(0,0,bw+2,bh+2);
 const o=1.3*PIX,q=o*.72;for(const [dx,dy] of (OLFAST||OLQ?[[-o,0],[o,0],[0,-o],[0,o]]:[[-o,0],[o,0],[0,-o],[0,o],[-q,-q],[q,-q],[-q,q],[q,q]]))d.drawImage(OLB,0,0,bw,bh,dx,dy,bw,bh);d.drawImage(OLA,0,0,bw,bh,0,0,bw,bh);
 if(key){key._olt=G.t-(key._olt==null&&key.type?Math.random()*OLC_F():0);key._olx=x;key._oly=y;key._olw=bw;key._olq=Q}
 olOut(c,D,bw,bh,sx,sy,k,Q)}
function olOut(c,D,bw,bh,sx,sy,k,Q){c.drawImage(D,0,0,bw,bh,sx,sy,bw*k,bh*k);
 if(Q.length){const M0=c.getTransform().multiply(new DOMMatrix().translate(sx,sy).scale(k));c.save();for(const [T,a,g,gx,gy,r,col,ga] of Q){c.setTransform(M0.multiply(T));c.globalAlpha=a;c.globalCompositeOperation=g;glow(c,gx,gy,r,col,ga)}c.restore()}}
function drawPlayer(c){if(P.hidden)return;const p=P;const k=S.cls;
 const o={x:p.x,y:p.y,face:p.face,t:G.t,walk:p.walk,mv:p.mv,flash:p.hurt>.2,hurt:p.hurt>0?p.hurt/.3:0,fem:S.sex==='f',eq:visEq()};
 if(p.atk)o.atk={p:p.atk.t/p.atk.dur,step:p.atk.step};if(p.cast)o.cast={p:p.cast.t/p.cast.dur,type:p.cast.type};
 if(p.dodge&&!p.dodge.dash)o.dodge=p.dodge.flip?-(p.dodge.t/p.dodge.dur):p.dodge.t/p.dodge.dur;
 if(p.spin>0)o.spin=p.spinA;if(p.dead)o.dead=p.dead;if(p.multi)o.alpha=.35;
 if(p.inv>0&&!p.dodge&&!p.multi&&Math.floor(G.t*20)%2)o.alpha=.6;
 if(p.dead){o.alpha=Math.max(.3,1-p.dead*.3)}
 if(p.shield>0&&!p.dead){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.35+.15*Math.sin(G.t*5);c.strokeStyle='#bff4ff';c.lineWidth=2.5;c.beginPath();c.ellipse(p.x,p.y-42,40,52,0,0,7);c.stroke();c.restore()}
 // vòng phép dưới chân khi tung chiêu
 const col=CLASSES[k].col;
 if(p.cast||G.cut){const pr=p.cast?Math.min(1,p.cast.t/p.cast.dur*2):Math.min(1,(G.cut?.t||0)*2);c.save();c.translate(p.x,p.y);c.scale(1,.42);c.rotate(G.t*1.6);c.globalAlpha=.9*(p.cast?1-Math.max(0,(p.cast.t/p.cast.dur-.7)/.3):1);c.strokeStyle=col;c.lineWidth=3;c.shadowColor=col;c.shadowBlur=12;
  const R=46*pr+10;c.shadowBlur=0;c.globalAlpha*=.55;c.beginPath();c.arc(0,0,R,0,7);c.stroke();c.beginPath();c.arc(0,0,R*.72,0,7);c.stroke();c.lineWidth=2;for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(Math.cos(a)*R*.72,Math.sin(a)*R*.72);c.lineTo(Math.cos(a+.6)*R,Math.sin(a+.6)*R);c.stroke()}
  c.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3*2;c.lineTo(Math.cos(a)*R*.72,Math.sin(a)*R*.72)}c.closePath();c.stroke();c.restore()}
 if(p.cast||G.cut){const pr=p.cast?Math.min(1,p.cast.t/p.cast.dur*2.2):Math.min(1,(G.cut?.t||0)*2);const a=p.cast?1-Math.max(0,(p.cast.t/p.cast.dur-.75)/.25):1;const R=(60*pr+16)*2.3;c.save();c.translate(p.x,p.y);c.scale(1,.42);spr(c,'fx_circle',0,0,R,R,a,G.t*1.4);c.restore();spr(c,'fx_circle',p.x,p.y-56,40,40,a*.5,-G.t*2)}
 if(p.buffs.fury){c.save();c.globalCompositeOperation='lighter';glow(c,p.x,p.y-34,60+Math.sin(G.t*10)*6,'rgba(255,70,40,.9)',.6);c.restore();if(Math.random()<.4)part({x:p.x+rand(-14,14),y:p.y,z:-rand(0,50),vz:-rand(60,120),d:.5,s:rand(3,5),col:'#ff6a3a',add:1})}
 if(p.buffs.angel&&IMG.fx_wings){const fl=1+Math.sin(G.t*4)*.06;spr(c,'fx_wings',p.x,p.y-56,170*fl,128,.9)}
 else if(p.buffs.angel){c.save();c.translate(p.x,p.y-40);c.globalAlpha=.85;const fl=Math.sin(G.t*4)*.12;for(const s of [-1,1]){c.save();c.scale(s,1);c.rotate(fl*s);const g=c.createLinearGradient(0,0,70,-40);g.addColorStop(0,'rgba(255,250,230,.95)');g.addColorStop(1,'rgba(255,230,160,.2)');c.fillStyle=g;c.beginPath();c.moveTo(4,0);c.quadraticCurveTo(50,-70,82,-38);c.quadraticCurveTo(62,-30,70,-12);c.quadraticCurveTo(48,-12,52,6);c.quadraticCurveTo(26,0,4,10);c.closePath();c.fill();c.restore()}c.restore()}
 {const st=eqSet();if(st&&!p.dead){const col=RAR[st].c;c.save();c.translate(p.x,p.y);c.scale(1,.38);c.globalCompositeOperation='lighter';glow(c,0,0,70,col,.5);c.strokeStyle=col;c.lineWidth=2.5;c.globalAlpha=.8;c.rotate(G.t*.8);c.beginPath();c.arc(0,0,48,0,7);c.stroke();c.beginPath();c.arc(0,0,38,0,7);c.stroke();
   for(let i=0;i<12;i++){const a=i*Math.PI/6;c.beginPath();c.moveTo(Math.cos(a)*38,Math.sin(a)*38);c.lineTo(Math.cos(a+.3)*48,Math.sin(a+.3)*48);c.stroke()}if(st>=5){c.rotate(-G.t*1.8);c.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3*2+.2;c.lineTo(Math.cos(a)*44,Math.sin(a)*44)}c.closePath();c.stroke()}c.restore()}
  for(const sl of SLOTS){const r=+S.eq[sl][1];if(r>=3&&!p.dead&&Math.random()<(r-2)*.06){const col=r===6?(Math.random()<.5?UNQ[S.cls].c1:UNQ[S.cls].c2):RAR[r].c;part({x:p.x+rand(-22,22),y:p.y+rand(-4,4),z:-rand(10,70),vz:-rand(30,80),d:rand(.6,1),s:rand(1.8,3.2),col,add:1})}}}
 o.sc=CSC;olDraw(c,p.x,p.y,140,220,50,b=>drawChar(b,k,o),null,!(OLFAST&&typeof PQ!=='undefined'&&PQ>=1));
 if(p.buffs.aegis){c.save();c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,228,138,${.6+.3*Math.sin(G.t*8)})`;c.lineWidth=3;c.beginPath();c.ellipse(p.x,p.y-36,32,46,0,0,7);c.stroke();glow(c,p.x,p.y-36,50,'rgba(255,220,120,.35)');c.restore()}
 if(p.spin>0&&IMG.fx_whirl){spr(c,'fx_whirl',p.x,p.y-44,170,150,.85,Math.sin(G.t*20)*.08,Math.floor(G.t*16)%2?1:-1)}
 if(p.spin>0){c.save();c.globalCompositeOperation='lighter';c.translate(p.x,p.y-30);const wf=p===P&&typeof wReachF==='function'?wReachF():1;c.scale(wf,.5*wf);for(let i=0;i<3;i++){c.strokeStyle=`rgba(255,${200-i*40},140,${.7-i*.2})`;c.lineWidth=8-i*2;c.beginPath();c.arc(0,0,70+i*16,p.spinA+i,p.spinA+i+2.4);c.stroke()}c.restore()}
}
function drawNpc(c,n){olDraw(c,n.x,n.y,90,170,30,b=>drawChar(b,n.look,{x:n.x,y:n.y,face:n.face,t:G.t+n.x,walk:n.walk,mv:n.mv,sc:(n.sc||1)*CSC}),n.mv?null:n);
 if(G.near===n&&mode==='play'){const y=n.y-(n.sc||1)*92+Math.sin(G.t*4)*3;c.fillStyle='#ffd166';c.strokeStyle=OL;c.lineWidth=2;rr(c,n.x-12,y-14,24,20,6);c.fill();c.stroke();c.fillStyle=OL;c.font='800 14px "Baloo 2",sans-serif';c.textAlign='center';c.fillText('E',n.x,y+1)}
 else if(n.id==='elder'&&MAINQ[S.q]&&['talk'].includes(MAINQ[S.q].id)){const y=n.y-100+Math.sin(G.t*4)*3;c.fillStyle='#ffd166';c.strokeStyle=OL;c.lineWidth=3;c.font='800 30px "Baloo 2",sans-serif';c.textAlign='center';c.strokeText('!',n.x,y);c.fillText('!',n.x,y)}}
function drawFoe(c,f){const F=FOES[f.type];const fl=f.flash>0;
 c.save();if(f.dead){c.globalAlpha=Math.max(0,1-f.deadT/1.2)}
 if(f.elite&&!f.dead){c.save();c.globalCompositeOperation='lighter';glow(c,f.x,f.y-30,64+Math.sin(G.t*6)*6,G.sky.d>.38?'rgba(190,110,255,1)':'rgba(255,200,80,1)',.55);c.restore();if(Math.random()<.25)part({x:f.x+rand(-18,18),y:f.y,z:-rand(0,50),vz:-rand(40,90),d:.6,s:rand(2,3.5),col:'#ffd166',add:1})}
 const B=F.boss?[250,330,60]:[160,240,56];const SM=SEAMT.has(f.type);olDraw(c,f.x,f.y,B[0],B[1],B[2],c=>(SM?seamless:(c,fn)=>fn(c))(c,c=>{const ks=F.boss?1.08:CSC*(f.elite?1.18:1);if(f.enraged&&!f.dead){c.save();c.globalCompositeOperation='lighter';glow(c,f.x,f.y-80,150,'rgba(255,40,40,.9)',.4);c.restore()}c.translate(f.x,f.y);c.scale(ks,ks);c.translate(-f.x,-f.y);
 if(f.type==='slime')drawSlime(c,f,G.t,fl);
 else if(f.type==='wolf')drawWolf(c,{...f,face:f.face},G.t,fl);
 else if(f.type==='boar'){drawBoar(c,f,G.t,fl);if(f.mode==='idle'){c.fillStyle='#fff';c.font='800 18px "Baloo 2",sans-serif';c.textAlign='center';for(let i=0;i<3;i++){const k=(G.t*.6+i/3)%1;c.globalAlpha=(1-k);c.fillText('Z',f.x+60+k*30,f.y-130-k*50)}c.globalAlpha=1}}
 else if(f.type==='spider')drawSpider(c,f,G.t,fl);
 else if(f.type==='golem')drawGolem(c,f,G.t,fl);
 else if(f.type==='salam')drawSalam(c,f,G.t,fl);
 else if(f.type==='yeti')drawYeti(c,f,G.t,fl);
 else if(f.type==='warden')drawWarden(c,f,G.t,fl);
 else if(f.type==='nightking')drawNightKing(c,f,G.t,fl);
 else if(f.type==='abyss')drawAbyss(c,f,G.t,fl);
 else if(f.type==='rootlord')drawRootlord(c,f,G.t,fl);
 else if(f.type==='seraph')drawSeraph(c,f,G.t,fl);
 else if(f.type==='chronos')drawChronos(c,f,G.t,fl);
 else if(f.type==='scarab')drawScarab(c,f,G.t,fl);
 else if(f.type==='gearling')drawGearling(c,f,G.t,fl);
 else if(f.type==='sandwraith')drawSandWraith(c,f,G.t,fl);
 else if(f.type==='sphinx')drawSphinx(c,f,G.t,fl);
 else if(f.type==='devourer')drawDevourer(c,f,G.t,fl);
 else if(f.type==='voidling')drawVoidling(c,f,G.t,fl);
 else if(f.type==='voideye')drawVoidEye(c,f,G.t,fl);
 else if(f.type==='riftbeast')drawRiftBeast(c,f,G.t,fl);
 else if(f.type==='cloudling')drawCloudling(c,f,G.t,fl);
 else if(f.type==='harpy')drawHarpy(c,f,G.t,fl);
 else if(f.type==='storm')drawStorm(c,f,G.t,fl);
 else if(f.type==='shroom')drawShroom(c,f,G.t,fl);
 else if(f.type==='beetle')drawBeetle(c,f,G.t,fl);
 else if(f.type==='moth')drawMoth(c,f,G.t,fl);
 else if(f.type==='treant')drawTreant(c,f,G.t,fl);
 else if(f.type==='crab')drawCrab(c,f,G.t,fl);
 else if(f.type==='jelly')drawJelly(c,f,G.t,fl);
 else if(f.type==='shade')drawShade(c,f,G.t,fl);
 else if(f.type==='eclipse')drawEclipse(c,f,G.t,fl);
 else if(f.type==='starling')drawStarling(c,f,G.t,fl);
 else if(f.type==='meteor')drawMeteor(c,f,G.t,fl);
 else if(f.type==='wisp')drawWisp(c,f,G.t,fl);
 else if(f.type==='swolf')drawSnowWolf(c,{...f,face:f.face},G.t,fl);
 else if(f.type==='ghost')drawGhost(c,{...f,flash:fl},G.t);
 else if(f.type==='dummy')drawDummy(c,f,G.t);
 else{const o={x:f.x,y:f.y,face:f.face,t:G.t+f.home,walk:f.walk,mv:f.mv,flash:fl,hurt:f.hurt>0&&!f.wind?f.hurt/.28:0};if(f.wind>0)o.wind=1;if(f.atkT>0)o.atk={p:1-f.atkT/.25*.5,step:0};if(f.dead)o.dead=f.deadT;if(f.type==='mirror')drawMirror(c,f,o);else drawChar(c,f.type,o)}}),OLFAST?null:f);
 c.restore();if(f.dead)return;
 const top=(f.elite?1.18:1)*(F.boss?150:f.type==='slime'?40:f.type==='wolf'||f.type==='spider'||f.type==='swolf'?52:f.type==='starling'?80:f.type==='shade'?84:f.type==='crab'?60:f.type==='shroom'?74:f.type==='cloudling'?70:f.type==='scarab'?56:f.type==='gearling'?96:f.type==='sandwraith'?120:f.type==='sphinx'?120:f.type==='voidling'?64:f.type==='voideye'?120:f.type==='riftbeast'?110:f.type==='harpy'?120:f.type==='storm'?120:f.type==='beetle'?64:f.type==='moth'?118:f.type==='treant'?140:f.type==='jelly'?110:f.type==='eclipse'?110:f.type==='meteor'?96:f.type==='wisp'?96:f.type==='golem'?124:f.type==='dummy'?80:80)*(F.boss?1.08:CSC);
 if(f.frz>0){c.save();c.globalAlpha=.55;c.fillStyle='#bfe8ff';c.strokeStyle='#e8f8ff';c.lineWidth=2;rr(c,f.x-f.r-6,f.y-top+6,f.r*2+12,top-4,8);c.fill();c.stroke();c.restore()}
 if(f.stun>0&&!F.boss){c.fillStyle='#ffe14d';for(let i=0;i<3;i++){const a=G.t*5+i*2.1;c.beginPath();c.arc(f.x+Math.cos(a)*16,f.y-top-6+Math.sin(a)*4,3.2,0,7);c.fill()}}
 if(f.wind>0&&!F.boss){c.fillStyle='#ff3b30';c.strokeStyle='#fff';c.lineWidth=3;c.font='800 26px "Baloo 2",sans-serif';c.textAlign='center';c.strokeText('!',f.x,f.y-top-8);c.fillText('!',f.x,f.y-top-8);
  if(f.type==='wolf'||f.type==='slime'||f.type==='spider'||f.type==='swolf'||f.type==='starling'||f.type==='shade'){c.fillStyle='rgba(255,50,40,.18)';const len=f.type==='slime'?130:210;c.fillRect(f.face>0?f.x:f.x-len,f.y-14,len,28)}}
 if(f.elite&&!f.hb&&!f.hbH){c.font='800 12px "Baloo 2",sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#2a1408';c.fillStyle='#ffd166';icTextC(c,'★ Tinh anh',f.x,f.y-top-10,1);icTextC(c,'★ Tinh anh',f.x,f.y-top-10)}
 if(!F.boss&&!f.hb&&!f.hbH&&f.type!=='dummy'&&(f.hp<f.max||f.elite)){const w=40,x=f.x-w/2,y=f.y-top-2;c.fillStyle='rgba(20,10,15,.75)';rr(c,x-1,y-1,w+2,7,3);c.fill();c.fillStyle=f.type==='ghost'?'#9be7ff':'#e5383b';rr(c,x,y,w*Math.max(0,f.hp/f.max),5,2);c.fill();
  c.fillStyle='#fff';c.font='700 10px "Be Vietnam Pro",sans-serif';c.textAlign='right';c.fillText('Lv'+F.lv,x-3,y+6)}}
function drawProj(c){for(const p of G.proj){
 if(p.k==='spikeArc'){const k=p.t/p.dur,x=lerp(p.sx,p.tx,k),y=lerp(p.sy,p.ty,k),z=-60-Math.sin(k*Math.PI)*260;c.save();c.translate(x,y+z);c.rotate(k*8);if(p.lava||p.ice||p.star||p.night||p.sea||p.root||p.sky||p.clock||p.void){c.globalCompositeOperation='lighter';glow(c,0,0,26,p.void?'rgba(150,80,255,1)':p.clock?'rgba(255,210,120,1)':p.sky?'rgba(255,230,120,1)':p.root?'rgba(160,230,90,1)':p.sea?'rgba(80,220,220,1)':p.night?'rgba(170,70,230,1)':p.star?'rgba(200,150,255,1)':p.ice?'rgba(120,210,255,1)':'rgba(255,120,30,1)');c.globalCompositeOperation='source-over'}c.fillStyle=p.void?'#2a1a4a':p.clock?'#c89a3a':p.sky?'#fff6c0':p.root?'#6a4a2a':p.sea?'#2a8a9a':p.night?'#3a1050':p.star?'#fff0a0':p.ice?'#cfefff':p.lava?'#ff7a2a':'#b8c0ca';c.strokeStyle=OL;c.lineWidth=2;c.beginPath();c.moveTo(-5,8);c.lineTo(0,-16);c.lineTo(5,8);c.closePath();c.fill();c.stroke();c.restore();continue}
 const x=p.x,y=p.y+p.z;const dir=Math.sign(p.vx)||1;c.save();c.translate(x,y);
 c.fillStyle='rgba(20,20,40,.2)';c.beginPath();c.ellipse(0,-p.z,p.r,p.r*.3,0,0,7);c.fill();
 c.rotate(Math.atan2(p.vy*.6,p.vx));
 switch(p.k){
 case 'wind':case 'gale':{c.globalCompositeOperation='lighter';if(p.k==='gale'){glow(c,0,0,60,'rgba(120,255,220,.8)');for(let i=0;i<4;i++){c.strokeStyle=`rgba(200,255,240,${.7-i*.14})`;c.lineWidth=3;c.beginPath();c.ellipse(-6*i,0,14+i*6,34-i*4,0,G.t*12+i,G.t*12+i+4.6);c.stroke()}}
  else{glow(c,0,0,20,'rgba(110,255,215,.8)');c.strokeStyle='rgba(190,255,235,.55)';c.lineWidth=2;c.beginPath();c.moveTo(-44,-3);c.quadraticCurveTo(-24,4,-12,0);c.moveTo(-40,4);c.quadraticCurveTo(-22,-4,-12,0);c.stroke();c.strokeStyle='#e8fff8';c.lineWidth=2.6;c.beginPath();c.moveTo(-14,0);c.lineTo(10,0);c.stroke();c.fillStyle='#7affd8';c.beginPath();c.moveTo(20,0);c.lineTo(9,-5);c.lineTo(9,5);c.fill()}break}
 case 'arrow':c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.beginPath();c.moveTo(-40,0);c.lineTo(-14,0);c.stroke();c.strokeStyle='#8a5a2b';c.lineWidth=2.5;c.beginPath();c.moveTo(-14,0);c.lineTo(12,0);c.stroke();c.fillStyle='#dfe6ee';c.beginPath();c.moveTo(19,0);c.lineTo(10,-4);c.lineTo(10,4);c.fill();c.fillStyle='#d64545';c.fillRect(-16,-3,6,6);break;
 case 'storm':c.globalCompositeOperation='lighter';glow(c,0,0,70,'rgba(170,240,255,.9)');for(let i=0;i<4;i++){c.strokeStyle=`rgba(220,250,255,${.6-i*.12})`;c.lineWidth=3;c.beginPath();c.ellipse(-20-i*22,0,12,30-i*5,0,G.t*10+i,G.t*10+i+4.5);c.stroke()}c.strokeStyle='#fff';c.lineWidth=7;c.beginPath();c.moveTo(-60,0);c.lineTo(30,0);c.stroke();c.fillStyle='#fff';c.beginPath();c.moveTo(50,0);c.lineTo(26,-14);c.lineTo(26,14);c.fill();break;
 case 'nbolt':c.globalCompositeOperation='lighter';glow(c,0,0,22,'rgba(120,255,100,1)');c.fillStyle='#f0ffe8';c.beginPath();c.arc(0,0,5,0,7);c.fill();break;
 case 'norb':c.globalCompositeOperation='lighter';glow(c,0,0,38,'rgba(110,255,90,1)');c.globalCompositeOperation='source-over';c.fillStyle='#e8e2d0';c.strokeStyle=OL;c.lineWidth=2;c.beginPath();c.arc(0,0,10,0,7);c.fill();c.stroke();c.fillStyle='#120a10';c.beginPath();c.arc(3,-2,2.6,0,7);c.arc(-3,-2,2.6,0,7);c.fill();c.fillStyle='#8dff6a';c.beginPath();c.arc(3,-2,1.1,0,7);c.arc(-3,-2,1.1,0,7);c.fill();break;
 case 'bone':{c.globalCompositeOperation='lighter';glow(c,-10,0,40,'rgba(120,255,100,.8)');c.globalCompositeOperation='source-over';c.fillStyle='#efe8d6';c.strokeStyle=OL;c.lineWidth=2.4;c.beginPath();c.moveTo(-34,-3.5);c.lineTo(18,-3.5);c.lineTo(34,0);c.lineTo(18,3.5);c.lineTo(-34,3.5);c.closePath();c.fill();c.stroke();for(const x of [-36]){c.beginPath();c.arc(x,-4.5,4.5,0,7);c.arc(x,4.5,4.5,0,7);c.fill();c.stroke()}c.strokeStyle='rgba(140,130,110,.7)';c.lineWidth=1.2;c.beginPath();c.moveTo(-28,0);c.lineTo(16,0);c.stroke();break}
 case 'wave':{const a=Math.min(1,p.life/p.max*1.6);c.globalCompositeOperation='lighter';c.globalAlpha=a;glow(c,0,0,56,'rgba(255,110,150,.7)');const g=c.createLinearGradient(0,-44,0,44);g.addColorStop(0,'rgba(255,200,220,0)');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'rgba(255,200,220,0)');c.fillStyle=g;c.beginPath();c.arc(-14,0,46,-1.15,1.15);c.arc(-28,0,40,1.05,-1.05,true);c.closePath();c.fill();c.fillStyle='rgba(255,120,160,.6)';c.beginPath();c.arc(-20,0,44,-1.1,1.1);c.arc(-34,0,40,1.0,-1.0,true);c.closePath();c.fill();break}
 case 'dragon':{if(dir<0)c.scale(1,-1);const tt=G.t*12;c.globalCompositeOperation='lighter';glow(c,-40,0,110,'rgba(255,110,30,.9)');c.globalCompositeOperation='source-over';
  for(let i=9;i>=1;i--){const x=-i*17,y=Math.sin(tt-i*.8)*12,r=26-i*1.9;c.fillStyle=i%2?'#c8301a':'#e85a1a';c.strokeStyle=OL;c.lineWidth=2.5;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke();c.fillStyle='#ffd04a';c.beginPath();c.moveTo(x-4,y-r);c.lineTo(x,y-r-8);c.lineTo(x+4,y-r);c.fill()}
  c.fillStyle='#ff6a2a';c.strokeStyle=OL;c.lineWidth=3;c.beginPath();c.moveTo(-14,-22);c.quadraticCurveTo(24,-28,44,-8);c.lineTo(26,-2);c.lineTo(44,8);c.quadraticCurveTo(20,24,-14,20);c.closePath();c.fill();c.stroke();
  c.fillStyle='#e0a030';for(const s of [-1,1]){c.beginPath();c.moveTo(-6,-18*s);c.quadraticCurveTo(-24,-34*s,-40,-36*s);c.quadraticCurveTo(-22,-24*s,-16,-12*s);c.closePath();c.fill();c.stroke()}
  c.fillStyle='#fff6c2';c.beginPath();c.ellipse(12,-10,5,3,0,0,7);c.fill();c.fillStyle='#3a0a0a';c.fillRect(13,-12,2,4);c.fillStyle='#fff';for(let i=0;i<3;i++){c.beginPath();c.moveTo(28+i*5,-3);c.lineTo(30+i*5,3);c.lineTo(32+i*5,-3);c.fill()}
  c.globalCompositeOperation='lighter';glow(c,46,0,30,'rgba(255,220,120,.9)');break}
 case 'frost':c.globalCompositeOperation='lighter';glow(c,0,0,34,'rgba(110,200,255,1)');c.globalCompositeOperation='source-over';c.rotate(G.t*8);c.fillStyle='#e8f8ff';c.strokeStyle='#2a6a9a';c.lineWidth=2;c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?4:11;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();c.stroke();break;
 case 'star':c.globalCompositeOperation='lighter';glow(c,0,0,36,'rgba(190,140,255,1)');c.globalCompositeOperation='source-over';c.rotate(G.t*6);c.fillStyle='#fff0a0';c.strokeStyle='#4a2a7a';c.lineWidth=2;c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?5:12;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();c.stroke();break;
 case 'hex':c.globalCompositeOperation='lighter';glow(c,0,0,34,'rgba(170,60,230,1)');c.globalCompositeOperation='source-over';c.rotate(G.t*5);c.strokeStyle='#e0a0ff';c.lineWidth=3;c.beginPath();c.arc(0,0,10,0,7);c.stroke();c.beginPath();for(let i=0;i<5;i++){const a=i*Math.PI*.8-Math.PI/2;c.lineTo(Math.cos(a)*10,Math.sin(a)*10)}c.closePath();c.stroke();c.fillStyle='#1a0628';c.beginPath();c.arc(0,0,4,0,7);c.fill();break;
 case 'sand':c.globalCompositeOperation='lighter';glow(c,0,0,26,'rgba(255,210,120,1)',.5);c.globalCompositeOperation='source-over';c.fillStyle='#e8c878';c.strokeStyle='#6a4a1a';c.lineWidth=1.5;for(let i=0;i<6;i++){const a=G.t*8+i*1.05,r=4+i%3*3;c.beginPath();c.arc(Math.cos(a)*r,Math.sin(a)*r,3,0,7);c.fill();c.stroke()}break;
 case 'voidbolt':c.globalCompositeOperation='lighter';glow(c,0,0,30,'rgba(150,80,255,1)',.7);c.globalCompositeOperation='source-over';c.fillStyle='#120820';c.strokeStyle='#c8a0ff';c.lineWidth=2.5;c.beginPath();c.arc(0,0,11,0,7);c.fill();c.stroke();c.fillStyle='#ffd27a';c.beginPath();c.arc(0,0,3,0,7);c.fill();break;
 case 'bolt':{c.rotate(Math.atan2(p.vy*.6,p.vx));c.globalCompositeOperation='lighter';glow(c,0,0,30,'rgba(255,230,120,1)',.7);c.strokeStyle='#fff6c0';c.lineWidth=3;c.beginPath();c.moveTo(-18,0);for(let i=1;i<=6;i++)c.lineTo(-18+i*6,(i%2?-1:1)*(4+Math.random()*3));c.stroke();c.globalCompositeOperation='source-over';break}
 case 'spore':c.globalCompositeOperation='lighter';glow(c,0,0,28,'rgba(170,255,120,1)',.6);c.globalCompositeOperation='source-over';c.fillStyle='#c8ff8a';c.strokeStyle='#2a4a10';c.lineWidth=2;for(let i=0;i<5;i++){const a=G.t*6+i*1.26;c.beginPath();c.arc(Math.cos(a)*6,Math.sin(a)*6,4,0,7);c.fill();c.stroke()}break;
 case 'bubble':c.rotate(-Math.atan2(p.vy*.6,p.vx));c.globalCompositeOperation='lighter';glow(c,0,0,30,'rgba(120,230,255,1)',.6);c.globalCompositeOperation='source-over';c.fillStyle='rgba(180,240,255,.45)';c.strokeStyle='#e8ffff';c.lineWidth=2;c.beginPath();c.arc(0,0,13+Math.sin(G.t*12)*1.5,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(-4,-5,3,0,7);c.fill();break;
 case 'ember':c.globalCompositeOperation='lighter';glow(c,0,0,34,'rgba(255,110,30,1)');c.fillStyle='#fff0c0';c.beginPath();c.arc(0,0,7,0,7);c.fill();c.fillStyle='rgba(255,140,40,.8)';c.beginPath();c.moveTo(-26,0);c.lineTo(-4,-6);c.lineTo(-4,6);c.closePath();c.fill();break;
 case 'sand':c.globalCompositeOperation='lighter';glow(c,0,0,26,'rgba(255,210,120,1)',.5);c.globalCompositeOperation='source-over';c.fillStyle='#e8c878';c.strokeStyle='#6a4a1a';c.lineWidth=1.5;for(let i=0;i<6;i++){const a=G.t*8+i*1.05,r=4+i%3*3;c.beginPath();c.arc(Math.cos(a)*r,Math.sin(a)*r,3,0,7);c.fill();c.stroke()}break;
 case 'voidbolt':c.globalCompositeOperation='lighter';glow(c,0,0,30,'rgba(150,80,255,1)',.7);c.globalCompositeOperation='source-over';c.fillStyle='#120820';c.strokeStyle='#c8a0ff';c.lineWidth=2.5;c.beginPath();c.arc(0,0,11,0,7);c.fill();c.stroke();c.fillStyle='#ffd27a';c.beginPath();c.arc(0,0,3,0,7);c.fill();break;
 case 'bolt':c.globalCompositeOperation='lighter';glow(c,0,0,22,'rgba(140,210,255,1)');c.fillStyle='#fff';c.beginPath();c.arc(0,0,5,0,7);c.fill();break;
 case 'orb':c.globalCompositeOperation='lighter';glow(c,0,0,36,'rgba(140,200,255,1)');c.fillStyle='#e8f8ff';c.beginPath();c.arc(0,0,10,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.beginPath();c.arc(0,0,16,G.t*12,G.t*12+2);c.stroke();break;
 case 'fire':spr(c,'fx_fire',0,0,64,64,.9,G.t*8);c.globalCompositeOperation='lighter';glow(c,0,0,48,'rgba(255,140,50,1)');{const g=c.createRadialGradient(4,-2,2,0,0,18);g.addColorStop(0,'#fff6c2');g.addColorStop(.5,'#ffb347');g.addColorStop(1,'#e8461e');c.fillStyle=g;c.beginPath();c.arc(0,0,17,0,7);c.fill()}break;
 case 'knife':c.rotate(p.a);c.fillStyle='#d9ffcc';c.strokeStyle=OL;c.lineWidth=1.5;c.beginPath();c.moveTo(-3,6);c.lineTo(0,-12);c.lineTo(3,6);c.closePath();c.fill();c.stroke();break;
 case 'light':c.globalCompositeOperation='lighter';glow(c,0,0,26,'rgba(255,225,120,1)');c.fillStyle='#fffbe6';c.beginPath();c.arc(0,0,5.5,0,7);c.fill();c.rotate(G.t*8);c.fillStyle='rgba(255,240,180,.9)';c.fillRect(-1,-11,2,22);c.fillRect(-11,-1,22,2);break;
 case 'lorb':c.globalCompositeOperation='lighter';glow(c,0,0,46,'rgba(255,215,110,1)');c.fillStyle='#fffbe6';c.beginPath();c.arc(0,0,10,0,7);c.fill();c.rotate(G.t*5);c.strokeStyle='rgba(255,240,170,.85)';c.lineWidth=2;for(let i=0;i<8;i++){c.rotate(Math.PI/4);c.beginPath();c.moveTo(13,0);c.lineTo(22+Math.sin(G.t*20+i)*4,0);c.stroke()}break;
 case 'dawn':{c.globalCompositeOperation='lighter';const U=UNQ[S.cls],hue=0;glow(c,0,0,60,U.c1==='#241c34'?'#ffc53d':U.c1,.8);glow(c,-30*Math.sign(p.vx),0,40,U.c2,.6);c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.ellipse(0,0,30,6,0,0,7);c.fill();c.strokeStyle=U.c2;c.lineWidth=2;c.beginPath();c.ellipse(-14*Math.sign(p.vx),0,44,12,0,0,7);c.stroke();break}
 case 'cross':c.globalCompositeOperation='lighter';glow(c,0,0,46,'rgba(255,220,120,.95)');c.rotate(p.a);c.fillStyle='rgba(255,235,160,.55)';rr(c,-6,-22,12,44,4);c.fill();rr(c,-16,-12,32,11,4);c.fill();c.fillStyle='#fffbe6';rr(c,-3,-18,6,36,2);c.fill();rr(c,-12,-9,24,5,2);c.fill();break;
 case 'hammer':c.globalCompositeOperation='lighter';glow(c,0,0,40,'rgba(255,220,120,.9)');c.globalCompositeOperation='source-over';c.rotate(p.a);c.fillStyle='#8a5a2b';c.fillRect(-2,-2,5,22);c.fillStyle='#ffd166';c.strokeStyle=OL;c.lineWidth=2;rr(c,-13,-16,26,14,3);c.fill();c.stroke();break;
 }
 c.restore()}}
// bóng ảo (afterimage): vẽ nhân vật MỘT lần vào ảnh đệm rồi chỉ dán lại, thay vì vẽ lại cả bộ đồ + hào quang mỗi khung hình
const GH_W=240,GH_H=270,GH_OX=120,GH_OY=205,GH_POOL=[];
function ghostBake(c,e){try{const m=c.getTransform(),sc=Math.min(2.5,Math.max(.5,Math.hypot(m.a,m.b))),w=Math.ceil(GH_W*sc),h=Math.ceil(GH_H*sc);
 let g=GH_POOL.find(q=>!q.own||q.own.t>=q.own.d||!G.fx.includes(q.own));if(!g){if(GH_POOL.length>=12)return null;g={cv:document.createElement('canvas'),own:null};GH_POOL.push(g)}
 if(g.cv.width<w)g.cv.width=w;if(g.cv.height<h)g.cv.height=h;const x=g.cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,g.cv.width,g.cv.height);
 x.setTransform(sc,0,0,sc,GH_OX*sc,GH_OY*sc);const o={...e.snap,flash:0,x:0,y:0};drawChar(x,S.cls,o);g.own=e;g.w=w;g.h=h;return g}catch(er){return null}}
function drawFx(c){for(const e of G.fx){const p=e.t/e.d;c.save();
 switch(e.k){
 case 'slash':{const big=e.step===2;const w=(big?170:120)*(e.sz||1)*(.8+.35*ease(p));const rot=[-.35,.45,0][e.step||0];spr(c,'fx_slash',e.x+e.face*10*p,e.y,w,w,(1-p)*1.2,rot*e.face,-e.face,e.step===1?-1:1);break}
 case 'fsw':{const fall=Math.min(1,p/.33);const y=e.y-20-(1-easeIn(fall))*360;c.translate(e.x,y);c.globalAlpha=p>.7?(1-p)/.3:1;c.globalCompositeOperation='lighter';glow(c,0,-40,60,'rgba(255,150,190,.8)');c.globalCompositeOperation='source-over';
  c.fillStyle='#fff0f4';c.strokeStyle='#b0405a';c.lineWidth=2;c.beginPath();c.moveTo(-5,-80);c.lineTo(5,-80);c.lineTo(5,-6);c.lineTo(0,10);c.lineTo(-5,-6);c.closePath();c.fill();c.stroke();c.fillStyle='#2a2a30';c.beginPath();c.ellipse(0,-82,11,4,0,0,7);c.fill();c.fillStyle='#1a1420';c.fillRect(-3,-104,6,20);c.fillStyle='#d8203e';c.fillRect(-3,-100,6,3);c.fillRect(-3,-92,6,3);
  if(p>.33){c.globalCompositeOperation='lighter';c.globalAlpha=1-p;c.scale(1,.4);c.strokeStyle='#ffc0d4';c.lineWidth=4;c.beginPath();c.arc(0,25,60*ease((p-.33)/.67),0,7);c.stroke()}break}
 case 'scythe':{c.translate(e.x,e.y-34);c.scale(e.face||1,.62);c.globalCompositeOperation='lighter';const a0=-2.4+ease(p)*3.4;c.globalAlpha=1-p*p;
  const g=c.createRadialGradient(0,0,e.r*.4,0,0,e.r);g.addColorStop(0,'rgba(140,255,110,0)');g.addColorStop(.75,'rgba(140,255,110,.7)');g.addColorStop(1,'#f0ffe8');c.fillStyle=g;c.beginPath();c.arc(0,0,e.r,a0-1.6,a0);c.arc(0,0,e.r*.55,a0,a0-1.6,true);c.closePath();c.fill();
  c.globalCompositeOperation='source-over';c.save();c.rotate(a0);c.translate(e.r*.95,0);c.fillStyle='#d8dce6';c.strokeStyle=OL;c.lineWidth=3;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-10,-50,-60,-70);c.quadraticCurveTo(-24,-40,-14,0);c.closePath();c.fill();c.stroke();c.restore();break}
 case 'iai':{c.globalCompositeOperation='lighter';c.globalAlpha=1-p;const y=e.y-36;const g=c.createLinearGradient(e.x,y,e.x2,y);g.addColorStop(0,'rgba(255,120,160,0)');g.addColorStop(.6,'rgba(255,200,215,.9)');g.addColorStop(1,'#ffffff');c.strokeStyle=g;c.lineWidth=14*(1-p)+2;c.beginPath();c.moveTo(e.x,y);c.lineTo(e.x2,y);c.stroke();c.strokeStyle='#fff';c.lineWidth=3*(1-p)+1;c.stroke();break}
 case 'hit':spr(c,'fx_hit',e.x,e.y,e.r*(.5+.7*ease(p)),e.r*(.5+.7*ease(p)),1-p,e.rot);break;
 case 'poison':spr(c,'fx_poison',e.x,e.y,e.r*(.6+.5*ease(p)),e.r*(.6+.5*ease(p)),(1-p)*.9,p*.6);break;
 case 'ring':c.translate(e.x,e.y);c.scale(1,.5);c.strokeStyle=e.col;c.globalAlpha=1-p;c.lineWidth=10*(1-p)+1;c.shadowColor=e.col;c.shadowBlur=10;c.beginPath();c.arc(0,0,e.r*ease(p),0,7);c.stroke();break;
 case 'boom':{const k=/8fd0ff/.test(e.col)?'fx_frost':/ffe48a/i.test(e.col)?'fx_hit':'fx_fire';const s=e.r*2.3*(.55+.6*ease(p));spr(c,k,e.x,e.y-28,s,s*.9,(1-p*p)*1.1,p*.4);c.translate(e.x,e.y-20);c.globalCompositeOperation='lighter';const r=e.r*(.5+.6*ease(p));const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(255,255,240,${1-p})`);g.addColorStop(.4,e.col);g.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=1-p;c.fillStyle=g;c.scale(1,.75);c.beginPath();c.arc(0,0,r,0,7);c.fill();break}
 case 'pillar':{spr(c,'fx_holy',e.x,e.y-170,e.r*2.2,400,(1-p)*1.2);c.globalCompositeOperation='lighter';const w=e.r*(1-p*.6);const g=c.createLinearGradient(e.x-w,0,e.x+w,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,e.col);g.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=(1-p)*.9;c.fillStyle=g;c.fillRect(e.x-w,-20,w*2,e.y+20);c.translate(e.x,e.y);c.scale(1,.4);glow(c,0,0,e.r*2,e.col,1-p);break}
 case 'sword':{const fall=Math.min(1,p/.33);const y=e.y-30-(1-easeIn(fall))*460;c.translate(e.x,y);c.globalAlpha=p>.75?(1-p)/.25:1;c.globalCompositeOperation='lighter';glow(c,0,-60,110,'rgba(255,240,170,.9)');c.globalCompositeOperation='source-over';
  const g=c.createLinearGradient(-16,0,16,0);g.addColorStop(0,'#fff6d0');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#e8d48a');c.fillStyle=g;c.strokeStyle='#b8902a';c.lineWidth=3;c.beginPath();c.moveTo(-14,-150);c.lineTo(14,-150);c.lineTo(14,-10);c.lineTo(0,20);c.lineTo(-14,-10);c.closePath();c.fill();c.stroke();c.fillStyle='#ffd166';rr(c,-40,-168,80,16,6);c.fill();c.stroke();c.fillStyle='#8a5a2b';rr(c,-7,-220,14,54,4);c.fill();c.stroke();c.fillStyle='#ffd166';c.beginPath();c.arc(0,-226,10,0,7);c.fill();c.stroke();break}
 case 'crack':{c.translate(e.x,e.y);c.globalAlpha=1-p;c.strokeStyle='#3a2210';c.lineWidth=5;c.beginPath();for(let i=0;i<7;i++){const a=i/7*6.28+e.x;c.moveTo(0,0);c.lineTo(Math.cos(a)*e.r*.9,Math.sin(a)*e.r*.4)}c.stroke();c.globalCompositeOperation='lighter';c.strokeStyle='#ffb347';c.lineWidth=2;c.stroke();
  for(let i=0;i<4;i++){c.fillStyle='#8a6a4a';const a=i*1.6+e.x;c.fillRect(Math.cos(a)*20,-p*60-Math.sin(a)*10-10,8,8)}break}
 case 'ice':{spr(c,'fx_frost',e.x,e.y-30,e.r*2.4*Math.min(1,p*4),e.r*2*Math.min(1,p*4),p>.6?(1-p)/.4:1,p*.3);c.translate(e.x,e.y);c.globalAlpha=p>.7?(1-p)/.3:1;const gr=Math.min(1,p*5);for(let i=0;i<14;i++){const a=i/14*6.28;const rx=Math.cos(a)*e.r*.75,ry=Math.sin(a)*e.r*.35;const h=(30+hash(i)*40)*gr;c.save();c.translate(rx,ry);const g=c.createLinearGradient(0,-h,0,0);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#7fc8ff');c.fillStyle=g;c.strokeStyle='#e8f8ff';c.lineWidth=1.5;c.beginPath();c.moveTo(-8,0);c.lineTo(-2,-h);c.lineTo(8,0);c.closePath();c.fill();c.stroke();c.restore()}break}
 case 'slashx':{spr(c,'fx_slash',e.x,e.y-36,130,130,1-p,.8,1);spr(c,'fx_slash',e.x,e.y-36,130,130,1-p,-.8,-1);c.translate(e.x,e.y-36);c.globalCompositeOperation='lighter';c.globalAlpha=1-p;c.strokeStyle='#fff';c.lineWidth=5*(1-p)+1;const r=50*ease(p)+10;c.beginPath();c.moveTo(-r,-r*.6);c.lineTo(r,r*.6);c.moveTo(-r,r*.6);c.lineTo(r,-r*.6);c.stroke();c.strokeStyle='#c59bff';c.lineWidth=12*(1-p);c.globalAlpha=(1-p)*.4;c.stroke();break}
 case 'spike':{c.translate(e.x,e.y);const h=p<.2?p/.2:p>.7?(1-p)/.3:1;c.fillStyle='#aab3bd';c.strokeStyle=OL;c.lineWidth=2;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(i*12-7,0);c.lineTo(i*12,-(46-Math.abs(i)*14)*h);c.lineTo(i*12+7,0);c.closePath();c.fill();c.stroke()}break}
 case 'lance':{c.translate(e.x,e.y);c.scale(e.face,1);const L=e.len,k=Math.min(1,p*3),a=1-p,w=e.step===2?16:10;c.globalCompositeOperation='lighter';c.globalAlpha=a*.55;c.fillStyle='#ff6a2a';c.beginPath();c.moveTo(20,-w);c.lineTo(20+L*k,0);c.lineTo(20,w);c.closePath();c.fill();c.globalAlpha=a;c.strokeStyle=e.col||'#ffd8b8';c.lineWidth=e.step===2?6:4;c.beginPath();c.moveTo(24,0);c.lineTo(20+L*k,0);c.stroke();c.fillStyle='#fff6e0';c.beginPath();c.arc(20+L*k,0,e.step===2?9:6,0,7);c.fill();break}
 case 'thrust':{c.translate(e.x,e.y-34);c.scale(e.face,1);c.globalAlpha=1-p;c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.moveTo(-30,0);c.lineTo(30,0);c.stroke();break}
 case 'lvl':{c.globalCompositeOperation='lighter';const w=60*(1-p*.5);const g=c.createLinearGradient(e.x-w,0,e.x+w,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(255,210,100,.9)');g.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=1-p;c.fillStyle=g;c.fillRect(e.x-w,-20,w*2,e.y+20);
  c.translate(e.x,e.y);c.scale(1,.45);for(let i=0;i<3;i++){c.strokeStyle='rgba(255,220,120,.9)';c.lineWidth=3;c.beginPath();c.arc(0,0,40+((p*2+i*.33)%1)*80,0,7);c.stroke()}break}
 case 'ghost':{if(e.img===undefined)e.img=ghostBake(c,e);c.globalAlpha=.4*(1-p);if(e.img){const g=e.img;c.drawImage(g.cv,0,0,g.w,g.h,e.x-GH_OX,e.y-GH_OY,GH_W,GH_H)}else{const o={...e.snap,flash:0};drawChar(c,S.cls,o)}break}
 }
 c.restore()}}
function drawParts(c,add){for(const p of G.parts){if(!!p.add!==!!add)continue;const k=p.t/p.d;const a=p.k==='fly'?Math.sin(k*Math.PI)*(.6+.4*Math.sin(G.t*8+p.x)):1-k;c.globalAlpha=Math.max(0,a);
 if(p.k==='spark'){c.strokeStyle=p.col;c.lineWidth=p.s;c.beginPath();c.moveTo(p.x,p.y+p.z);c.lineTo(p.x-p.vx*.04,p.y+p.z-p.vz*.04);c.stroke()}
 else if(p.k==='puff'||p.k==='smoke'){c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y+p.z,p.s*(1+k*1.4),0,7);c.fill()}
 else if(p.k==='leaf'){c.fillStyle=p.col;c.save();c.translate(p.x,p.y+p.z);c.rotate(G.t*3+p.y);c.beginPath();c.ellipse(0,0,p.s,p.s*.5,0,0,7);c.fill();c.restore()}
 else if(p.k==='fly'){glow(c,p.x,p.y+p.z,8,'rgba(230,255,150,1)');c.fillStyle='#fff';c.fillRect(p.x-1,p.y+p.z-1,2,2)}
 else{c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y+p.z,p.s*(add?1-k*.5:1),0,7);c.fill()}}c.globalAlpha=1}
function drawGlows(c){if(P.hidden)return;if(P.cast||G.cut){glow(c,P.x+P.face*18,P.y-60,60,CLASSES[S.cls].col,.5)}if(S.cls==='mage'&&!P.dead)glow(c,P.x+P.face*14,P.y-80,24,'rgba(120,200,255,.6)',.6)}
function drawNums(c){c.textAlign='center';c.lineJoin='round';for(const n of G.nums){const t=n.t;
 if(n.k==='call'){const pop=t<.12?1.5-t/.12*.5:1;const a=t>1?1-(t-1)/.3:1;c.globalAlpha=Math.max(0,a);c.save();c.translate(n.x,n.y-t*20);c.scale(pop,pop);c.font=`800 ${n.big?30:20}px "Baloo 2",sans-serif`;c.lineWidth=n.big?7:5;c.strokeStyle='rgba(20,10,30,.85)';c.strokeText(n.v,0,0);c.fillStyle=n.col||'#fff';c.fillText(n.v,0,0);c.restore();continue}
 const pop=t<.1?1.6-t/.1*.6:1;const a=t>.65?1-(t-.65)/.3:1;c.globalAlpha=Math.max(0,a);
 const size={n:20,crit:30,hurt:22,heal:22,gold:15,dot:15}[n.k]||18;const col={n:'#ffffff',crit:'#ffd166',hurt:'#ff5a5a',heal:'#7dff9a',gold:'#ffe08a',dot:'#a8f07a'}[n.k];
 c.save();c.translate(n.x+(n.k==='crit'?Math.sin(t*30)*2:0),n.y-t*50);c.scale(pop,pop);c.font=`800 ${size}px "Baloo 2",sans-serif`;c.lineWidth=5;c.strokeStyle='rgba(30,10,20,.9)';const txt=n.k==='crit'?n.v+'!':n.k==='heal'||n.k==='gold'?n.v:String(n.v);
 if(n.k==='crit'){c.font='800 12px "Baloo 2",sans-serif';c.strokeText('CHÍ MẠNG',0,-24);c.fillStyle='#ff9a3d';c.fillText('CHÍ MẠNG',0,-24);c.font=`800 ${size}px "Baloo 2",sans-serif`}
 c.strokeText(txt,0,0);c.fillStyle=col;c.fillText(txt,0,0);c.restore()}c.globalAlpha=1}

function drawNav(c){if(!G.nav||G.navQ!==S.q||P.hidden||P.dead||mode==='title')return;const t=navTarget();if(!t)return;
 const CY=G.camY||0,dx=t.x-P.x,dy=t.y-P.y,dist=Math.hypot(dx,dy*1.4);if(dist<t.r&&!t.foe){G.nav=0;ui.cache.qk='';callout('Đã đến nơi','#7dff9a',P.x,P.y-120);sfx('ting');return}
 const pulse=(G.t*1.6)%1,ang=Math.atan2(dy*.6,dx);
 // mũi tên dưới chân
 c.save();c.translate(P.x-G.cam,P.y-CY);c.scale(1,.5);c.rotate(ang);c.globalCompositeOperation='lighter';
 c.globalCompositeOperation='source-over';for(let i=0;i<3;i++){const k=(pulse+i/3)%1;c.globalAlpha=Math.sin(k*Math.PI);const x=36+k*70;c.fillStyle='#7dff9a';c.strokeStyle='#0d2a14';c.lineWidth=3;c.beginPath();c.moveTo(x+22,0);c.lineTo(x-6,-20);c.lineTo(x+2,0);c.lineTo(x-6,20);c.closePath();c.stroke();c.fill()}c.restore();
 // điểm đến
 const sx=t.x-G.cam,sy=t.y-CY-(t.foe?95:70)-Math.abs(Math.sin(G.t*4))*8;
 if(sx>20&&sx<W-20&&sy>20&&sy<H){c.save();c.globalCompositeOperation='lighter';glow(c,sx,sy,26,'rgba(125,255,154,.9)',.7);c.restore();c.fillStyle='#7dff9a';c.strokeStyle='#0d2a14';c.lineWidth=3;c.beginPath();c.moveTo(sx,sy+14);c.lineTo(sx-11,sy-2);c.lineTo(sx-4,sy-2);c.lineTo(sx-4,sy-14);c.lineTo(sx+4,sy-14);c.lineTo(sx+4,sy-2);c.lineTo(sx+11,sy-2);c.closePath();c.stroke();c.fill();
  if(!t.foe){c.save();c.translate(t.x-G.cam,t.y-CY);c.scale(1,.4);c.strokeStyle='rgba(125,255,154,'+(1-pulse)+')';c.lineWidth=4;c.beginPath();c.arc(0,0,20+pulse*40,0,7);c.stroke();c.restore()}}
 else{const ex=Math.max(50,Math.min(W-50,sx)),ey=Math.max(250,Math.min(H-200,sy));c.save();c.translate(ex,ey);c.scale(1+Math.sin(G.t*6)*.08,1+Math.sin(G.t*6)*.08);c.rotate(Math.atan2(sy-ey,sx-ex));c.fillStyle='rgba(13,42,20,.85)';c.strokeStyle='#7dff9a';c.lineWidth=2.5;c.beginPath();c.arc(0,0,24,0,7);c.fill();c.stroke();c.fillStyle='#7dff9a';c.beginPath();c.moveTo(16,0);c.lineTo(-8,-11);c.lineTo(-3,0);c.lineTo(-8,11);c.closePath();c.fill();c.restore();
  c.font='800 13px "Be Vietnam Pro",sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#0d2a14';c.fillStyle='#7dff9a';const m=Math.round(dist/10)+'m';c.strokeText(m,ex,ey+40);c.fillText(m,ex,ey+40)}}

// trùm nhảy vồ: nâng hình lên theo độ cao
const _drawFoeAir=drawFoe;drawFoe=function(c,f){if(f.air&&FOES[f.type]&&FOES[f.type].boss){c.save();c.translate(0,-f.air);try{_drawFoeAir(c,f)}finally{c.restore()}}else _drawFoeAir(c,f)};
