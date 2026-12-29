'use strict';
// ================= CẢNH ĐI XE BUÝT: LÀNG ⇄ PHÚ AN =================
// Lên xe là thấy xe buýt rời bến, chạy qua đồng lúa, cầu sông, ngoại ô rồi vào phố (hoặc ngược lại). Chạm để bỏ qua.
function busRide(up,done){const el=document.createElement('div');el.id='busride';el.innerHTML='<canvas></canvas><div class="brt"></div><div class="brs">Chạm để bỏ qua</div>';document.body.appendChild(el);
 const c=el.querySelector('canvas'),x=c.getContext('2d'),txt=el.querySelector('.brt');G.pause=1;G.busRide=1;
 const D=7,K=3;const spd=p=>p<.12?Math.sin(p/.12*Math.PI/2):p>.84?Math.max(0,Math.sin((1-p)/.16*Math.PI/2)):1;let TOT=0;for(let q=0;q<D;q+=1/120)TOT+=spd(q/D)*90/120;let dist=0,t=0,last=performance.now(),end=0,raf=0;
 const fit=()=>{c.width=Math.ceil(innerWidth/K);c.height=Math.ceil(innerHeight/K)};fit();
 const h=typeof hour==='function'?hour():12,night=h>=19||h<5,dusk=!night&&(h>=17||h<7);
 const sky=night?['#141a3a','#2a2a5a']:dusk?['#f0905a','#f8d08a']:['#6ab8f0','#c8e8ff'];
 const L=S.look||{};const r=(i,s=1)=>{const v=Math.sin(i*127.1+s*311.7)*43758.5453;return v-Math.floor(v)};
 // vùng: 0..1 tiến trình hành trình; lên phố: làng → đồng → sông → ngoại ô → phố
 const zone=p=>{p=up?p:1-p;return p<.18?'lang':p<.42?'dong':p<.55?'song':p<.75?'ngoai':'pho'};
 const finish=()=>{if(end)return;end=1;cancelAnimationFrame(raf);el.remove();removeEventListener('resize',fit);G.pause=0;G.busRide=0;
  toast(up?'Xe buýt tới bến Phú An.':'Xe buýt về tới bến làng.');done&&done()};
 el.addEventListener('pointerdown',e=>{e.preventDefault();finish()});
 function bld(X,base,i,city){const w=city?18+r(i)*16|0:12+r(i)*6|0,hh=city?26+r(i,2)*40|0:10+r(i,2)*4|0,col=city?['#8a92a8','#b8a890','#6a7a8a','#c8b8a0','#5a6a7a'][i%5]:['#e8d8b8','#d8c8a0','#f0e0c0'][i%3];
  P(x,X,base-hh,w,hh,col);if(city){for(let yy=base-hh+4;yy<base-6;yy+=7)for(let xx=X+3;xx<X+w-3;xx+=6)P(x,xx,yy,3,4,night?(r(i+xx+yy)<.6?'#ffe08a':'#3a4050'):'#a8d0e8')}
  else{x.fillStyle=['#b8442a','#4a6a8a','#7a5a3a'][i%3];x.beginPath();x.moveTo(X-2,base-hh);x.lineTo(X+w/2,base-hh-7);x.lineTo(X+w+2,base-hh);x.fill();P(x,X+w/2-2,base-6,4,6,'#5a3a20');P(x,X+2,base-hh+3,3,3,night?'#ffe08a':'#a8d0e8')}}
 function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;const W=c.width,H=c.height,p=Math.min(1,t/D),gy=H*.66|0;
  // xe tăng tốc khi rời bến, chậm lại khi vào bến
  const sp=spd(p);dist+=sp*90*dt;
  const g=x.createLinearGradient(0,0,0,gy);g.addColorStop(0,sky[0]);g.addColorStop(1,sky[1]);x.fillStyle=g;x.fillRect(0,0,W,gy);
  if(night){for(let i=0;i<40;i++)P(x,r(i)*W|0,r(i,3)*gy*.6|0,1,1,'#fff');x.fillStyle='#f8f0c8';x.beginPath();x.arc(W*.8,gy*.2,6,0,7);x.fill()}else{x.fillStyle=dusk?'#ffb060':'#fff4b0';x.beginPath();x.arc(W*.8,gy*.22,8,0,7);x.fill()}
  // núi xa
  x.fillStyle=night?'#1e2848':'#7aa0b8';for(let i=-1;i<W/60+2;i++){const ox=((i*60-dist*.1)%(W+120)+W+120)%(W+120)-60;x.beginPath();x.moveTo(ox,gy-4);x.lineTo(ox+30,gy-28-r(i)*10);x.lineTo(ox+70,gy-4);x.fill()}
  // lớp giữa theo vùng
  const step=26,o1=dist*.45;for(let i=Math.floor(o1/step)-1;i<(o1+W)/step+1;i++){const X=i*step-o1,z=zone(Math.min(1,Math.max(0,p+(X-W/2)/(W*9))));
   if(z==='pho'||z==='ngoai'){if(z==='pho'||r(i,5)<.5)bld(X,gy-2,i+100,z==='pho')}
   else if(z==='lang'){if(r(i,6)<.6)bld(X,gy-2,i+200,0);else{P(x,X+6,gy-16,3,14,'#5a3a20');x.fillStyle='#3a7a2c';x.beginPath();x.arc(X+7,gy-18,7,0,7);x.fill()}}
   else{x.fillStyle=night?'#1e3a1e':'#3a7a2c';if(r(i,7)<.5){P(x,X+10,gy-14,3,12,'#5a3a20');x.beginPath();x.arc(X+11,gy-17,6,0,7);x.fill()}}}
  // mặt đất
  const zc=zone(p);P(x,0,gy,W,H-gy,zc==='pho'||zc==='ngoai'?'#8a8a8a':night?'#2a4a22':'#6aa848');
  if(zc==='dong'){for(let i=0;i<W;i+=4)P(x,(i-dist*1.0%4+W)%W,gy+2+(i%3),1,3,night?'#3a5a2a':'#a8c850')}
  // đường
  const ry=gy+8;P(x,0,ry,W,18,'#4a4a50');P(x,0,ry,W,1,'#2a2a30');for(let i=-1;i<W/24+2;i++)P(x,(i*24-dist%24),ry+8,12,2,'#e8e0b0');
  // cầu sông
  if(zc==='song'){P(x,0,ry+18,W,H-ry-18,night?'#1a3060':'#3a78b8');for(let i=0;i<W;i+=10)P(x,(i-dist*.8%10+W)%W,ry+22+(i%7),5,1,'#a8d0f0');P(x,0,ry-3,W,2,'#8a6a4a');for(let i=0;i<W/12+2;i++)P(x,i*12-dist%12,ry-6,2,5,'#8a6a4a')}
  // biển bến xe đầu/cuối
  const sign=(X,n)=>{P(x,X,ry-26,2,26,'#5a5a5a');P(x,X-18,ry-34,38,11,'#2a5aa8');P(x,X-17,ry-33,36,9,'#3a78d8');x.font='bold 6px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText(n,X+1,ry-28.5)};
  const n0=up?'Bến xe Làng':'Bến Phú An',n1=up?'Bến Phú An':'Bến xe Làng';
  sign(W*.5-dist+40,n0);sign(W*.5+(TOT-dist)+40,n1);
  // xe buýt
  const bx=W*.5-34,by=ry+11+(sp>.05?Math.round(Math.sin(t*22))*.5:0);
  P(x,bx-1,by-21,70,25,'#1a0c04');P(x,bx,by-20,68,22,'#e8a020');P(x,bx,by-20,68,3,'#ffd060');P(x,bx,by-4,68,3,'#b87010');P(x,bx,by-9,68,2,'#3a78d8');
  for(let i=0;i<6;i++){const wx=bx+4+i*10;P(x,wx,by-16,8,6,night?'#ffe8a0':'#bfe4f8');
   if(i===2){P(x,wx+2,by-15,4,4,L.skin||'#e8b896');P(x,wx+2,by-16,4,2,L.hair||'#2a2420')}else if(r(i,9)<.5){P(x,wx+2,by-14,4,3,['#c89068','#e8b896','#b8845a'][i%3]);P(x,wx+2,by-15,4,1,'#222')}}
  P(x,bx+60,by-16,6,12,'#5a8ac8');P(x,bx+65,by-12,3,3,'#fff4b0');P(x,bx+68,by-10,2,4,'#ffd060');
  for(const wx of[bx+12,bx+54]){x.fillStyle='#1a1a1a';x.beginPath();x.arc(wx,by+2,4.5,0,7);x.fill();x.fillStyle='#8a8a8a';x.beginPath();x.arc(wx,by+2,2,0,7);x.fill();const a=dist*.2;P(x,wx+Math.cos(a)*2-0.5|0,by+2+Math.sin(a)*2-0.5|0,1,1,'#1a1a1a')}
  
  // khói xe
  if(sp>.05)for(let i=0;i<3;i++){const k=(t*2+i/3)%1;x.globalAlpha=(1-k)*.4;x.fillStyle='#ccc';x.beginPath();x.arc(bx-4-k*14,by-1-k*6,1.5+k*3,0,7);x.fill()}x.globalAlpha=1;
  if(night){x.fillStyle='rgba(10,12,40,.25)';x.fillRect(0,0,W,H)}
  // mờ vào / mờ ra
  const fa=t<.35?1-t/.35:t>D-.4?(t-(D-.4))/.4:0;if(fa>0){x.fillStyle='rgba(0,0,0,'+fa+')';x.fillRect(0,0,W,H)}
  txt.textContent=p<.2?('Rời '+n0):p>.82?('Sắp tới '+n1):{dong:'Qua đồng lúa',song:'Qua cầu sông',ngoai:'Ngoại ô',pho:'Vào phố',lang:'Qua làng'}[zc];
  if(t>=D)return finish();raf=requestAnimationFrame(frame)}
 addEventListener('resize',fit);raf=requestAnimationFrame(frame)}
document.head.insertAdjacentHTML('beforeend',`<style>
#busride{position:fixed;inset:0;z-index:45;background:#0e2238;touch-action:none}
#busride canvas{width:100%;height:100%;image-rendering:pixelated;display:block}
#busride .brt{position:absolute;left:50%;top:14px;transform:translateX(-50%);background:#1e4670e8;border:2px solid #4a2e10;padding:3px 12px;font-weight:800;font-size:14px;color:#f4d488}
#busride .brs{position:absolute;right:12px;bottom:10px;font-size:11px;color:#fff;opacity:.7}
</style>`);
