'use strict';
// ================= VẼ KHUNG HÌNH =================
const cv=document.getElementById('cv'),ctx=cv.getContext('2d');let K=3,VW=0,VH=0,DPR=1;
function resize(){DPR=Math.min(2,window.devicePixelRatio||1);VW=innerWidth;VH=innerHeight;cv.width=VW*DPR|0;cv.height=VH*DPR|0;cv.style.width=VW+'px';cv.style.height=VH+'px';
 K=Math.max(2,Math.floor(Math.min(VW*DPR/(20*16),VH*DPR/(11*16))));ctx.imageSmoothingEnabled=false}
addEventListener('resize',resize);resize();
const PLOOK=()=>S.look;

function render(){const m=curMap();buildTiles(S.season);ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#1a1410';ctx.fillRect(0,0,cv.width,cv.height);
 const vw=cv.width/K,vh=cv.height/K;let cx=S.px*16-vw/2,cy=(S.py-.6)*16-vh/2;cx=Math.max(0,Math.min(m.w*16-vw,cx));cy=Math.max(0,Math.min(m.h*16-vh,cy));
 if(m.w*16<vw)cx=(m.w*16-vw)/2;if(m.h*16<vh)cy=(m.h*16-vh)/2;
 if(G.shake>0){cx+=(Math.random()-.5)*2;cy+=(Math.random()-.5)*2}
 cx=Math.round(cx*K)/K;cy=Math.round(cy*K)/K;G.cam=[cx,cy];
 ctx.setTransform(K,0,0,K,-cx*K,-cy*K);
 const x0=Math.max(0,Math.floor(cx/16)),y0=Math.max(0,Math.floor(cy/16)),x1=Math.min(m.w-1,Math.ceil((cx+vw)/16)),y1=Math.min(m.h-1,Math.ceil((cy+vh)/16)+3);
 const wf=(G.t*2|0)%3;
 // nền
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){let t=m.get(x,y);if(t==='T'||t==='A')t='G';const X=x*16,Y=y*16;
  if(t==='W'){ctx.drawImage(TILES['W'+((wf+x+y)%3)][0],X,Y);const nw=(a,b)=>{const q=m.get(a,b);return q!=='W'&&q!=='F'&&q!=='B'};const bk=S.season===3?['#b8c4d0','#d8e2ec']:['#6e4a2a','#9a6e44'];if(nw(x,y-1)){ctx.fillStyle=bk[0];ctx.fillRect(X,Y,16,4);ctx.fillStyle=bk[1];ctx.fillRect(X,Y,16,1);ctx.fillStyle='rgba(10,30,70,.35)';ctx.fillRect(X,Y+4,16,2)}if(nw(x-1,y)){ctx.fillStyle=bk[0];ctx.fillRect(X,Y,2,16);ctx.fillStyle='rgba(10,30,70,.3)';ctx.fillRect(X+2,Y,1,16)}if(nw(x+1,y)){ctx.fillStyle=bk[0];ctx.fillRect(X+14,Y,2,16)}if(nw(x,y+1)){ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(X,Y+14,16,1);ctx.fillStyle=bk[1];ctx.fillRect(X,Y+15,16,1)}continue}
  if(t==='B'){ctx.drawImage(TILES['W'+((wf+x+y)%3)][0],X,Y);drawCau(ctx,m,x,y,X,Y);continue}
  if(t==='F'){ctx.drawImage(TILES.W0[0],X,Y);ctx.drawImage(TILES.F[0],X+2,Y,12,16);continue}
  const T=TILES[t]||TILES.G;ctx.drawImage(T[(hash2(x,y)*T.length)|0],X,Y);if(t==='D'||t==='S'||t==='P'){const gr=(a,b)=>{const q=m.get(a,b);return q==='G'||q==='T'||q==='A'};if(gr(x,y-1))ctx.drawImage(TILES.E0[0],X,Y);if(gr(x,y+1))ctx.drawImage(TILES.E1[0],X,Y);if(gr(x-1,y))ctx.drawImage(TILES.E2[0],X,Y);if(gr(x+1,y))ctx.drawImage(TILES.E3[0],X,Y)}
  const s=m.soil[key(x,y)];if(s){ctx.drawImage((s.wet?TILES.wet:TILES.till)[(x+y)&1],X,Y);if(s.fert)ctx.drawImage(TILES.fert[0],X,Y)}}
 // vùng chọn trước mặt
 const it=selItem();if(!G.fish&&it&&!G.pause){const[tx,ty]=frontTile();const L=['cuoc','binh'].includes(it.id)?areaTiles(tx,ty,S.tools[it.id]):[[tx,ty]];ctx.strokeStyle='rgba(255,240,170,.85)';ctx.lineWidth=1;for(const[a,b]of L)ctx.strokeRect(a*16+.5,b*16+.5,15,15)}
 // vật thể cần xếp lớp theo chiều sâu
 const D=[];
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const tt=m.get(x,y);if(tt==='T'||tt==='A')D.push([y+1,1,x,y,tt]);const dc=m.deco[key(x,y)];if(dc)D.push([y+.85,7,x,y,dc]);const o=m.obj[key(x,y)];if(o)D.push([y+(o.k==='muong'?-.6:o.k==='weed'||o.k==='crop'||o.f&&!o.f.push||o.k==='egg'||o.k==='eggbig'?.5:.9),2,x,y,o])}
 for(const b of m.bld)D.push([b.y+b.h,3,b]);
 if(m.sites)for(const b of m.sites)D.push([b.y+BP[b.k].h+(BP[b.k].house?.1:-.05),8,b]);
 D.push([S.py,4]);
 for(const k in G.npc){const n=G.npc[k];if(!n.hid&&(n.map||'lang')===m.id)D.push([n.y,5,n])}
 if(m.id==='farm')for(const c of G.chk)D.push([c.y,6,c]);
 if(window.extraDraw)extraDraw(D,m);
 D.sort((a,b)=>a[0]-b[0]);
 for(const d of D){const k=d[1];
  if(k===1){if(window.bdrDraw&&bdrDraw(m,d[2],d[3],d[4]))continue;const v=d[4]==='A'?(S&&(S.season===1||S.season===2)&&typeof taoBare==='function'&&taoBare(d[2],d[3])?3:2):hash2(d[2],d[3],3)<.6?0:1;ctx.drawImage(TREES[v],d[2]*16-16,d[3]*16-48)}
  else if(k===7){drawObj(ctx,d[4].k,d[2]*16,d[3]*16,G.t,d[4].v%5)}
  else if(k===2){const o=d[4],X=d[2]*16,Y=d[3]*16;if(o.k==='crop')drawCrop(ctx,o.c,X,Y,G.t);else if(o.f&&!o.f.push){const sp=objSprite(o.k);ctx.save();ctx.translate(X+2,Y+3);ctx.scale(.75,.75);ctx.drawImage(sp.c,-1,-1);ctx.restore()}else if(o.k==='fence'){const fz=(a,b)=>{const q=m.obj[key(a,b)];return q&&q.k==='fence'?1:0};const sp=fenceSprite(fz(d[2]-1,d[3])|fz(d[2]+1,d[3])<<1|fz(d[2],d[3]-1)<<2|fz(d[2],d[3]+1)<<3);ctx.drawImage(sp.c,X+sp.ox,Y+sp.oy)}else drawObj(ctx,o.k,X,Y,G.t,o.v)}
  else if(k===3){const b=d[2],sp=bldSprite(b.k,S.season);ctx.drawImage(sp,b.x*16-5,(b.y-BLDDEF[b.k].roof)*16-11)}
  else if(k===4)drawPlayer();
  else if(k===5){const n=d[2];drawPerson(ctx,n.x*16,n.y*16,NPCS[n.k].look,n.dir,n.walk,0);if(Math.hypot(n.x-S.px,n.y-S.py)<2.2&&!G.pause){const R=S.rel[n.k];ctx.fillStyle=R.talk===S.days?'rgba(255,255,255,.5)':'#ffd23f';ctx.fillRect(n.x*16-1,n.y*16-34,3,5);ctx.fillRect(n.x*16-1,n.y*16-28,3,2)}}
  else if(k===8)drawSite(ctx,d[2]);
  else if(k===9)d[2](ctx);
  else if(k===6){const c=d[2];drawChicken(ctx,c.x*16,c.y*16,c.f,c.w,c.c.age>=3)}}
 drawBuildOverlay(ctx,m);
 // dây câu
 if(G.fish){const F=G.fish,hx=G.rodTip?G.rodTip[0]:S.px*16+(S.dir===2?-10:S.dir===3?10:4),hy=G.rodTip?G.rodTip[1]:S.py*16-22;const bx=F.x*16,by=F.y*16+(F.phase==='bite'?Math.sin(G.t*30)*2+3:(F.dip||0)+Math.sin(G.t*3));
  ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(hx,hy);ctx.quadraticCurveTo((hx+bx)/2,Math.max(hy,by)+6,bx,by);ctx.stroke();ctx.fillStyle='#e33';ctx.fillRect(bx-1.5,by-2,3,2);ctx.fillStyle='#fff';ctx.fillRect(bx-1.5,by,3,1.5)}
 // hiệu ứng
 for(const f of G.fx){const a=1-f.t/f.d;if(f.k==='spark'||f.k==='drop'){ctx.globalAlpha=a;ctx.fillStyle=f.k==='drop'?'#8fd0ff':f.c;ctx.fillRect(f.x*16-1,f.y*16-1,2,2)}
  else if(f.k==='ngring'){const k=f.t/f.d;ctx.globalAlpha=a*.9;ctx.strokeStyle=f.c;ctx.lineWidth=2;ctx.beginPath();ctx.arc(f.x*16,f.y*16,3+k*(f.big?16:10),0,7);ctx.stroke()}
  else if(f.k==='item'){ctx.globalAlpha=Math.min(1,a*2);drawIcon(ctx,f.id,f.x*16-7,f.y*16-14-f.t*18,14)}
  else if(f.k==='heart'){ctx.globalAlpha=a;drawHeart(ctx,f.x*16-4,f.y*16-6-f.t*10,8)}
  else if(f.k==='bang'){ctx.globalAlpha=1;ctx.fillStyle='#2a1e1a';ctx.fillRect(f.x*16-3,f.y*16-24,7,12);ctx.fillStyle='#ffd23f';ctx.fillRect(f.x*16-2,f.y*16-23,5,7);ctx.fillRect(f.x*16-2,f.y*16-15,5,2)}}
 ctx.globalAlpha=1;
 // thời tiết + ngày đêm (vẽ trong toạ độ màn hình)
 ctx.setTransform(1,0,0,1,0,0);
 if(S.weather==='mua'&&!m.indoor){ctx.strokeStyle='rgba(180,210,255,.55)';ctx.lineWidth=1.2*DPR;ctx.beginPath();for(let i=0;i<120;i++){const x=(i*97+G.t*260*(1+i%3*.2))%(cv.width+100)-50,y=(i*173+G.t*900)%(cv.height+60)-30;ctx.moveTo(x,y);ctx.lineTo(x-4*DPR,y+12*DPR)}ctx.stroke();ctx.fillStyle='rgba(40,60,90,.18)';ctx.fillRect(0,0,cv.width,cv.height)}
 if(S.weather==='tuyet'&&!m.indoor){ctx.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<90;i++){const x=(i*131+Math.sin(G.t+i)*30+G.t*20)%cv.width,y=(i*71+G.t*60*(1+i%3*.3))%cv.height;ctx.fillRect(x,y,2*DPR,2*DPR)}}
 const h=hour();let dark=m.cave?0:h<6.5?.35:h<17.5?0:h<21?(h-17.5)/3.5*.55:.55;if(m.inner)dark*=.35;
 if(dark>0){const LL=typeof lightList==='function'?lightList(m):[];
  if(LL.length){const oc=G.dkc||(G.dkc=document.createElement('canvas'));if(oc.width!==cv.width||oc.height!==cv.height){oc.width=cv.width;oc.height=cv.height}const o=oc.getContext('2d');o.globalCompositeOperation='copy';o.fillStyle=`rgba(20,24,70,${dark})`;o.fillRect(0,0,oc.width,oc.height);o.globalCompositeOperation='destination-out';
   for(const l of LL){const X=(l.x-G.cam[0])*K,Y=(l.y-G.cam[1])*K,R=l.r*K,g=o.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,'rgba(0,0,0,.92)');g.addColorStop(.55,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');o.fillStyle=g;o.fillRect(X-R,Y-R,2*R,2*R)}
   o.globalCompositeOperation='source-over';ctx.drawImage(oc,0,0);ctx.globalCompositeOperation='lighter';
   for(const l of LL){const X=(l.x-G.cam[0])*K,Y=(l.y-G.cam[1])*K,R=l.r*K*.8,g=ctx.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(255,160,70,${dark*(l.w?.5:.45)})`);g.addColorStop(1,'rgba(255,160,70,0)');ctx.fillStyle=g;ctx.fillRect(X-R,Y-R,2*R,2*R)}ctx.globalCompositeOperation='source-over'}
  else{ctx.fillStyle=`rgba(20,24,70,${dark})`;ctx.fillRect(0,0,cv.width,cv.height)}
  // ánh đèn cửa sổ khi tối
  ctx.globalCompositeOperation='lighter';for(const b of m.bld){const D=BLDDEF[b.k];for(const wx of D.win||[]){const X=((b.x+wx)*16+8-G.cam[0])*K,Y=((b.y)*16+16-G.cam[1])*K;const g=ctx.createRadialGradient(X,Y,0,X,Y,18*K);g.addColorStop(0,`rgba(255,190,90,${dark*.6})`);g.addColorStop(1,'rgba(255,190,90,0)');ctx.fillStyle=g;ctx.fillRect(X-18*K,Y-18*K,36*K,36*K)}}ctx.globalCompositeOperation='source-over'}
 if(G.fish&&G.fish.phase==='reel')drawReel()}

function drawPlayer(){const X=S.px*16,Y=S.py*16;const sw=G.swing>0?1:0;drawPerson(ctx,X,Y,PLOOK(),S.dir,G.moving?G.walk:0,sw);
 const it=selItem();if(it&&ITEMS[it.id]&&(G.swing>0||G.fish)){const p=G.fish?.5:1-G.swing/.28;const[dx,dy]=DIRV[S.dir];ctx.save();ctx.translate(X+dx*7,Y-12+dy*3-(1-p)*6);ctx.rotate((dx||1)*(p-.5)*1.4);drawIcon(ctx,it.id,-6,-10,12);ctx.restore()}}
function drawHeart(c,X,Y,s){c.save();c.translate(X,Y);c.scale(s/8,s/8);const p=(a,b,w,h,col)=>{c.fillStyle=col;c.fillRect(a,b,w,h)};p(1,1,2,1,'#e84a5a');p(5,1,2,1,'#e84a5a');p(0,2,8,2,'#e84a5a');p(1,4,6,1,'#e84a5a');p(2,5,4,1,'#e84a5a');p(3,6,2,1,'#e84a5a');p(1,2,1,1,'#ffb0b8');c.restore()}
// thanh kéo cá
function drawReel(){const F=G.fish,w=Math.min(cv.width*.7,520*DPR),h=34*DPR,x=(cv.width-w)/2,y=cv.height*.28;
 ctx.fillStyle='#3a2414';ctx.fillRect(x-8*DPR,y-30*DPR,w+16*DPR,h+46*DPR);ctx.fillStyle='#c89a5a';ctx.fillRect(x-5*DPR,y-27*DPR,w+10*DPR,h+40*DPR);
 ctx.fillStyle='#2a4a6a';ctx.fillRect(x,y,w,h);ctx.fillStyle='rgba(120,230,120,.85)';ctx.fillRect(x+(F.zc-F.zw/2)*w,y,F.zw*w,h);
 ctx.fillStyle='#fff';ctx.fillRect(x+F.pos*w-3*DPR,y-6*DPR,6*DPR,h+12*DPR);ctx.fillStyle='#e33';ctx.fillRect(x+F.pos*w-2*DPR,y-5*DPR,4*DPR,6*DPR);
 ctx.fillStyle='#3a2414';ctx.font=`800 ${13*DPR}px 'Be Vietnam Pro',sans-serif`;ctx.textAlign='center';ctx.fillText(F.need>1?`Bấm khi vạch trắng vào ô xanh (${F.hits}/${F.need})`:'Bấm khi vạch trắng vào ô xanh!',cv.width/2,y-10*DPR)}
