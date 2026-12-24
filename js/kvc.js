'use strict';
// ================= KHU VUI CHƠI (làng, phía nam đường lớn) =================
// Lều hội chợ + vòng đu quay. 3 trò: Ném vòng cổ chai, Đập chuột đồng, Bắn bóng bay. Chơi được vé, đổi quà.
const KVC={x:LX(23),y:LY(19),w:6,wh:LP([29,19]),cost:30,open:[8,22]};
const kvcOpen=()=>hour()>=KVC.open[0]&&hour()<KVC.open[1];
const KG_LIST=[
 {k:'vong',n:'Ném vòng cổ chai',d:'Canh chai chạy tới dấu rồi ném. Chai vàng 3 điểm.',ve:s=>s},
 {k:'chuot',n:'Đập chuột đồng',d:'Chạm chuột thò đầu lên. Đừng đập mèo!',ve:s=>Math.floor(s/2)},
 {k:'bong',n:'Bắn bóng bay',d:'Chạm bóng đang bay lên. Bóng vàng 3 điểm.',ve:s=>Math.floor(s/3)}];
const KVC_QUA=[['chuhe',1,150],['moi',5,6],['phan',5,8],['xoi',1,6],['h_dautay',3,20],['chongchong',1,25],['longden',1,40],['gaubong',1,60]];
Object.assign(ITEMS,{chongchong:{n:'Chong chóng tre',t:'place',price:40},gaubong:{n:'Gấu bông',t:'place',price:120}});
function kvcS(){S.kvc=S.kvc||{ve:0,best:{},n:0};return S.kvc}
// ---- bản đồ làng: chặn chân lều, đu quay; điểm chơi trước cửa lều
{const f=genLang;genLang=function(){const m=f();
 for(let a=KVC.x;a<KVC.x+KVC.w;a++)for(let b=KVC.y;b<KVC.y+2;b++){m.solidB.add(key(a,b));delete m.deco[key(a,b)];delete m.obj[key(a,b)]}
 for(let a=KVC.wh[0];a<KVC.wh[0]+2;a++)for(let b=KVC.wh[1];b<KVC.wh[1]+2;b++){m.solidB.add(key(a,b));delete m.deco[key(a,b)];delete m.obj[key(a,b)]}
 for(let a=KVC.x-1;a<=KVC.wh[0]+2;a++)for(const b of[KVC.y+2,KVC.y+3]){if(m.get(a,b)==='T')m.set(a,b,'G');if(b===KVC.y+2){const k=key(a,b);if(m.deco[k]&&SOLID_OBJ[m.deco[k].k])delete m.deco[k]}}
 for(const a of[KVC.x+2,KVC.x+3]){const k=key(a,KVC.y+2);delete m.deco[k];delete m.obj[k];m.spots.push({x:a,y:KVC.y+1,k:'kvc'})}return m}}
{const f=useSpot;useSpot=function(sp){if(sp.k==='kvc'){if(!kvcOpen()){toast('Khu vui chơi mở '+KVC.open[0]+':00–'+KVC.open[1]+':00.');return}return ui.open('kvc')}return f(sp)}}
// ---- vẽ lều + đu quay
function drawKvc(x){const X=KVC.x*16,Y=(KVC.y+2)*16,W=KVC.w*16;
 // thân lều
 P(x,X+2,Y-30,W-4,30,'#f4e4c0');for(let i=0;i<W-4;i+=8)P(x,X+2+i,Y-30,4,30,'#e8384a');P(x,X+2,Y-2,W-4,2,'#8a4a2a');
 // cửa
 P(x,X+W/2-12,Y-22,24,22,'#3a1e0c');P(x,X+W/2-10,Y-20,20,20,'#5a2e14');P(x,X+W/2-10,Y-20,20,3,'#ffd23f');
 // mái nhọn
 x.fillStyle='#c8202a';x.beginPath();x.moveTo(X-2,Y-28);x.lineTo(X+W/2,Y-58);x.lineTo(X+W+2,Y-28);x.fill();
 x.fillStyle='#fff4dc';for(let i=0;i<6;i++){const a=X-2+i*(W+4)/6,b=a+(W+4)/12;x.beginPath();x.moveTo(a,Y-28);x.lineTo(X+W/2,Y-58);x.lineTo(b,Y-28);x.fill()}
 for(let i=0;i<12;i++){const a=X-2+i*(W+4)/12;x.fillStyle=i%2?'#ffd23f':'#3a82c8';x.beginPath();x.moveTo(a,Y-28);x.lineTo(a+(W+4)/24,Y-23);x.lineTo(a+(W+4)/12,Y-28);x.fill()}
 P(x,X+W/2-1,Y-68,2,11,'#6e4628');const fl=Math.sin(G.t*4)*2;x.fillStyle='#ffd23f';x.beginPath();x.moveTo(X+W/2+1,Y-68);x.lineTo(X+W/2+12,Y-65+fl);x.lineTo(X+W/2+1,Y-62);x.fill();
 // biển hiệu
 P(x,X+8,Y-42,W-16,10,'#5a3418');P(x,X+9,Y-41,W-18,8,'#ffe8a0');x.fillStyle='#8a2a1a';x.font='bold 7px sans-serif';x.textAlign='center';x.fillText('KHU VUI CHƠI',X+W/2,Y-34.5);x.textAlign='left';
 // dây cờ
 for(let i=0;i<9;i++){const a=X+4+i*10.5,b=Y-27+Math.abs(4-i)*.6;x.fillStyle=['#e8384a','#3a82c8','#ffd23f','#5aa83c'][i%4];x.beginPath();x.moveTo(a,b);x.lineTo(a+6,b);x.lineTo(a+3,b+5);x.fill()}
 // quầy đổi quà: gấu bông, chong chóng trước lều
 P(x,X+4,Y-12,14,10,'#8a5a32');P(x,X+4,Y-12,14,2,'#b07a46');kvcBear(x,X+8,Y-21);P(x,X+W-18,Y-12,14,10,'#8a5a32');P(x,X+W-18,Y-12,14,2,'#b07a46');kvcWind(x,X+W-11,Y-18,G.t*5)}
function kvcBear(x,a,b){P(x,a,b+3,7,6,'#b8743a');P(x,a+1,b,5,4,'#c8844a');P(x,a,b-1,2,2,'#b8743a');P(x,a+5,b-1,2,2,'#b8743a');P(x,a+2,b+1,1,1,'#2a1a10');P(x,a+4,b+1,1,1,'#2a1a10');P(x,a+3,b+2,1,1,'#5a2a14');P(x,a+2,b+5,3,3,'#e8c89a')}
function kvcWind(x,cx,cy,r){P(x,cx-.5|0,cy,1,10,'#c8a060');const C=['#e8384a','#3a82c8','#ffd23f','#5aa83c'];for(let i=0;i<4;i++){const a=r+i*Math.PI/2;x.fillStyle=C[i];x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*5,cy+Math.sin(a)*5);x.lineTo(cx+Math.cos(a+.7)*4,cy+Math.sin(a+.7)*4);x.fill()}P(x,cx-1,cy-1,2,2,'#fff')}
function drawWheel(x){const bx=KVC.wh[0]*16+16,by=(KVC.wh[1]+2)*16,cy=by-34,R=24,a0=G.t*.5;
 x.strokeStyle='#6e4628';x.lineWidth=3;x.beginPath();x.moveTo(bx-14,by-2);x.lineTo(bx,cy);x.lineTo(bx+14,by-2);x.stroke();P(x,bx-17,by-3,34,3,'#5a3418');
 x.strokeStyle='#d8d0c0';x.lineWidth=1.5;x.beginPath();x.arc(bx,cy,R,0,7);x.stroke();x.lineWidth=1;
 const C=['#e8384a','#3a82c8','#ffd23f','#5aa83c','#c84ab8','#f08a1a'];for(let i=0;i<6;i++){const a=a0+i*Math.PI/3,ex=bx+Math.cos(a)*R,ey=cy+Math.sin(a)*R;x.strokeStyle='#d8d0c0';x.beginPath();x.moveTo(bx,cy);x.lineTo(ex,ey);x.stroke();P(x,ex-4|0,ey|0,8,6,C[i]);P(x,ex-4|0,ey|0,8,1,'#ffffff88');P(x,ex-.5|0,ey-2|0,1,2,'#8a8a8a')}
 P(x,bx-2,cy-2,4,4,'#ffd23f')}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(m.id!=='lang')return;D.push([KVC.y+1.9,9,drawKvc]);D.push([KVC.wh[1]+1.9,9,drawWheel])}}
// ---- đồ trang trí mới
{const f=objSprite;objSprite=function(k,v=0){if(k!=='chongchong'&&k!=='gaubong')return f(k,v);const id=k+'|'+v;if(OBJC[id])return OBJC[id];let c,x,H;
 if(k==='gaubong'){H=16;[c,x]=mkCv(16,H);P(x,3,6,10,9,'#b8743a');P(x,4,1,8,7,'#c8844a');P(x,3,0,3,3,'#b8743a');P(x,10,0,3,3,'#b8743a');P(x,6,3,1,1,'#2a1a10');P(x,9,3,1,1,'#2a1a10');P(x,7,5,2,1,'#5a2a14');P(x,6,9,4,4,'#e8c89a');P(x,2,8,2,4,'#a8642a');P(x,12,8,2,4,'#a8642a');P(x,6,7,4,1,'#e8384a')}
 else{H=24;[c,x]=mkCv(16,H);P(x,7,8,2,16,'#c8a060');P(x,7,8,1,16,'#e0c080');kvcWind(x,8,8,v)}
 return OBJC[id]={c:outline(c),ox:-1,oy:-(H-16)-1}}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(k==='gaubong'||k==='chongchong'){x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);if(k==='gaubong'){P(x,3,6,10,9,'#b8743a');P(x,4,1,8,7,'#c8844a');P(x,3,0,3,3,'#b8743a');P(x,10,0,3,3,'#b8743a');P(x,6,3,1,1,'#2a1a10');P(x,9,3,1,1,'#2a1a10');P(x,6,9,4,4,'#e8c89a');P(x,6,7,4,1,'#e8384a')}else{P(x,7,7,2,9,'#c8a060');kvcWind(x,8,6,.3)}x.restore();return}return f(x,k,X,Y,Sz)}}
{const f=useItem;useItem=function(it,m,tx,ty,o){if(it&&it.id==='riu'&&o&&(o.k==='gaubong'||o.k==='chongchong')){delete m.obj[key(tx,ty)];addItem(o.k,1);sfx('chop');G.swing=.28;return}return f(it,m,tx,ty,o)}}
UIICON.ve=x=>{const Q=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};Q(3,9,26,14,'#c8202a');Q(4,10,24,12,'#ffd23f');Q(4,10,24,2,'#fff0a0');Q(10,10,1,12,'#c8202a');for(let i=0;i<4;i++)Q(10,11+i*3,1,1,'#ffd23f');Q(15,13,9,2,'#c8202a');Q(15,17,7,2,'#c8202a');Q(5,14,3,3,'#e8384a')};
UIICON.kvc=x=>{const Q=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};x.fillStyle='#c8202a';x.beginPath();x.moveTo(3,16);x.lineTo(16,3);x.lineTo(29,16);x.fill();Q(5,16,22,13,'#f4e4c0');for(let i=0;i<22;i+=6)Q(5+i,16,3,13,'#e8384a');Q(13,20,6,9,'#3a1e0c')};
// ---- trò chơi
function kgNew(k){const g={g:k,t:0,score:0,end:0,fx:[]};
 if(k==='vong'){g.rings=6;g.off=0;g.v=34;g.fly=0;g.bottles=Array.from({length:9},(_,i)=>({x:i*44,c:Math.random()<.2?3:Math.random()<.45?2:1}));g.dur=0}
 else if(k==='chuot'){g.dur=20;g.holes=Array.from({length:9},()=>({on:0,cat:0,hit:0}));g.sp=.4}
 else{g.dur=20;g.b=[];g.sp=0}
 return g}
function kgTick(){if(PN!=='kvc'||!G.kg){G.kgRaf=0;return}const g=G.kg,dt=1/60;if(!g.end){g.t+=dt;
 if(g.g==='vong'){g.off=(g.off+g.v*dt)%44;if(g.fly>0){g.fly-=dt;if(g.fly<=0){g.fly=0;const W=360,mx=W/2;let hit=null;for(const b of g.bottles){const bx=((b.x+g.off)%396)-18;if(Math.abs(bx-mx)<8)hit=b}
   if(hit){g.score+=hit.c;sfx('pick');g.fx.push({x:mx,y:52,s:'+'+hit.c,t:0})}else{sfx('no');g.fx.push({x:mx,y:52,s:'Trượt',t:0})}g.v*=1.12;if(g.rings<=0)kgEnd()}}}
 else if(g.g==='chuot'){g.sp-=dt;for(const h of g.holes)if(h.on>0){h.on-=dt;if(h.on<=0)h.on=0}
  if(g.sp<=0){const free=g.holes.filter(h=>!h.on);if(free.length){const h=free[Math.random()*free.length|0];h.on=Math.max(.55,.95-g.t*.015);h.cat=Math.random()<.16;h.hit=0}g.sp=Math.max(.38,.75-g.t*.018)}
  if(g.t>=g.dur)kgEnd()}
 else{g.sp-=dt;if(g.sp<=0){g.b.push({x:20+Math.random()*320,y:165,v:34+Math.random()*30+g.t*1.6,c:Math.random()<.12?3:1,h:Math.random()*4|0});g.sp=Math.max(.22,.42-g.t*.008)}
  for(const b of g.b)b.y-=b.v*dt;g.b=g.b.filter(b=>b.y>-20&&!b.pop);if(g.t>=g.dur)kgEnd()}}
 for(const f of g.fx)f.t+=dt;g.fx=g.fx.filter(f=>f.t<.8);
 kgDraw();G.kgRaf=requestAnimationFrame(kgTick)}
function kgDraw(){const c=document.getElementById('kcv');if(!c||!G.kg)return;const x=c.getContext('2d'),W=c.width,H=c.height,g=G.kg;x.imageSmoothingEnabled=false;
 if(g.g==='vong'){P(x,0,0,W,H,'#3a2a4a');for(let i=0;i<W;i+=24)P(x,i,0,12,H,'#44325a');P(x,0,78,W,10,'#8a5a32');P(x,0,78,W,2,'#b07a46');P(x,0,88,W,62,'#5a3a22');
  for(const b of g.bottles){const bx=((b.x+g.off)%396)-18;const col=b.c===3?'#ffd23f':b.c===2?'#e8384a':'#4aa83a';P(x,bx-5,52,10,26,col);P(x,bx-2,42,4,10,col);P(x,bx-3,40,6,3,'#f4ece0');P(x,bx-4,54,2,20,'#ffffff55')}
  P(x,W/2-1,30,2,8,'#ffffff');x.fillStyle='#fff';x.beginPath();x.moveTo(W/2-5,28);x.lineTo(W/2+5,28);x.lineTo(W/2,34);x.fill();
  if(g.fly>0){const t=1-g.fly/.45,ry=140-(140-46)*t-Math.sin(t*Math.PI)*30,rr=9-t*4;x.strokeStyle='#ffd23f';x.lineWidth=3;x.beginPath();x.ellipse(W/2,ry,rr+3,rr*.5+1,0,0,7);x.stroke();x.lineWidth=1}
  for(let i=0;i<g.rings;i++){x.strokeStyle='#ffd23f';x.lineWidth=2;x.beginPath();x.ellipse(20+i*16,136,6,3,0,0,7);x.stroke()}x.lineWidth=1}
 else if(g.g==='chuot'){P(x,0,0,W,H,'#7a9a3a');for(let i=0;i<30;i++)P(x,(i*61)%W,(i*37)%H,2,3,'#5a7a2a');
  g.holes.forEach((h,i)=>{const hx=72+(i%3)*108,hy=34+(i/3|0)*44;x.fillStyle='#3a2414';x.beginPath();x.ellipse(hx,hy+8,20,7,0,0,7);x.fill();
   if(h.on>0){const up=Math.min(1,(1-Math.abs(h.on-.5)*.6))*12;x.save();x.beginPath();x.rect(hx-22,hy-30,44,38);x.clip();
    if(h.cat){P(x,hx-8,hy-up+2,16,14,'#f0a040');P(x,hx-8,hy-up-1,4,4,'#f0a040');P(x,hx+4,hy-up-1,4,4,'#f0a040');P(x,hx-5,hy-up+5,3,2,'#2a6a2a');P(x,hx+2,hy-up+5,3,2,'#2a6a2a');P(x,hx-1,hy-up+8,2,1,'#e86a8a');P(x,hx-8,hy-up+6,16,1,'#d08030')}
    else{P(x,hx-7,hy-up+2,14,14,h.hit?'#b0a090':'#8a7a6a');P(x,hx-8,hy-up,4,4,'#8a7a6a');P(x,hx+4,hy-up,4,4,'#8a7a6a');P(x,hx-7,hy-up,2,2,'#e8a8a8');P(x,hx+5,hy-up,2,2,'#e8a8a8');P(x,hx-4,hy-up+5,2,2,h.hit?'#fff':'#1a1010');P(x,hx+2,hy-up+5,2,2,h.hit?'#fff':'#1a1010');P(x,hx-1,hy-up+8,2,2,'#e86a8a')}
    x.restore()}P(x,hx-20,hy+8,40,3,'#5a7a2a')})}
 else{const sky=x.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#6ab8e8');sky.addColorStop(1,'#c8ecff');x.fillStyle=sky;x.fillRect(0,0,W,H);for(let i=0;i<4;i++){const cx=(i*110+g.t*8)%(W+60)-30;P(x,cx,20+i*9%30,30,8,'#ffffffcc');P(x,cx+6,15+i*9%30,18,6,'#ffffffcc')}
  for(const b of g.b){const col=b.c===3?'#ffd23f':['#e8384a','#3a82c8','#5aa83c','#c84ab8'][b.h];x.strokeStyle='#ffffff99';x.beginPath();x.moveTo(b.x,b.y+11);x.lineTo(b.x+Math.sin(b.y*.1)*2,b.y+24);x.stroke();x.fillStyle=col;x.beginPath();x.ellipse(b.x,b.y,9,11,0,0,7);x.fill();P(x,b.x-4,b.y-6,2,4,'#ffffff88');P(x,b.x-1,b.y+10,2,2,col)}}
 for(const f of g.fx){x.globalAlpha=1-f.t/.8;x.fillStyle=f.s[0]==='-'||f.s==='Trượt'?'#ff6a6a':'#fff';x.font='bold 13px sans-serif';x.textAlign='center';x.fillText(f.s,f.x,f.y-f.t*20);x.globalAlpha=1}
 // điểm + giờ
 x.fillStyle='#00000088';x.fillRect(4,4,g.dur?110:86,18);x.fillStyle='#fff';x.font='bold 12px sans-serif';x.textAlign='left';x.fillText('Điểm '+g.score+(g.dur?' · '+Math.max(0,Math.ceil(g.dur-g.t))+'s':''),9,17)}
function kgTap(cx,cy){const g=G.kg;if(!g||g.end)return;
 if(g.g==='vong'){if(g.fly>0||g.rings<=0)return;g.rings--;g.fly=.45;sfx('ui');return}
 if(g.g==='chuot'){g.holes.forEach((h,i)=>{const hx=72+(i%3)*108,hy=34+(i/3|0)*44;if(h.on>0&&!h.hit&&Math.abs(cx-hx)<26&&cy>hy-28&&cy<hy+16){h.hit=1;h.on=Math.min(h.on,.18);if(h.cat){g.score=Math.max(0,g.score-2);sfx('no');g.fx.push({x:hx,y:hy-16,s:'-2',t:0})}else{g.score++;sfx('pick');g.fx.push({x:hx,y:hy-16,s:'+1',t:0})}}});return}
 let best=null,bd=1e9;for(const b of g.b){const d=Math.hypot(b.x-cx,(b.y-cy)*.9);if(d<18&&d<bd){bd=d;best=b}}if(best){best.pop=1;g.score+=best.c;sfx('pick');g.fx.push({x:best.x,y:best.y,s:'+'+best.c,t:0})}}
function kgEnd(){const g=G.kg;if(g.end)return;g.end=1;const K=kvcS(),L=KG_LIST.find(q=>q.k===g.g),ve=L.ve(g.score);K.ve+=ve;K.n++;const nb=g.score>(K.best[g.g]||0);if(nb)K.best[g.g]=g.score;g.res={ve,nb};sfx('lv');save();setTimeout(()=>{if(PN==='kvc')ui.draw()},350)}
PANELS.kvc=()=>{const K=kvcS(),tabs=`<div class="tabs"><button class="${PNtab?'':'on'}" data-tab="0">Trò chơi</button><button class="${PNtab===1?'on':''}" data-tab="1">Đổi quà</button><span class="kvve" style="margin-left:auto;align-self:center;white-space:nowrap">${img('ve','sm')}<b>${K.ve}</b> vé</span></div>`;
 if(PNtab===1){G.kg=null;const rows=KVC_QUA.map(([id,n,p])=>{const own=id==='chuhe'&&(S.ao||[]).includes('chuhe');return`<div class="sr">${img(id)}<div><b>${esc(id==='chuhe'?'Bộ đồ chú hề':ITEMS[id].n)}${n>1?' ×'+n:''}</b></div>${own?'<span class="dim">Đã có</span>':`<span>${img('ve','sm')}${p}</span><button class="sb" data-kq="${id}"${K.ve<p?' disabled':''}>Đổi</button>`}</div>`}).join('');
  return['Khu vui chơi',tabs+`<div class="cols">${rows}</div>`,1]}
 const g=G.kg;
 if(g){const L=KG_LIST.find(q=>q.k===g.g);let foot;
  if(g.res)foot=`<div class="row c"><b>${g.score} điểm</b>${g.res.nb?'<span class="dim">Kỷ lục mới!</span>':''}<span style="white-space:nowrap">+${img('ve','sm')}<b>${g.res.ve}</b> vé</span><button class="sb" data-kplay="${g.g}">Chơi lại · ${KVC.cost}đ</button><button class="sb alt" data-kback>Trò khác</button></div>`;
  else foot=`<div class="row c"><span class="dim">${esc(L.d)}</span>${g.g==='vong'?'<button class="sb big" data-ktap>Ném</button>':''}</div>`;
  if(!G.kgRaf)G.kgRaf=requestAnimationFrame(kgTick);setTimeout(kgDraw,0);
  return[L.n,`<canvas id="kcv" width="360" height="150" class="fcv" style="touch-action:none"></canvas>${foot}`,1]}
 const rows=KG_LIST.map(q=>`<div class="rc"><img src="${iconURL('kvc')}" class="pi" alt=""><div><b>${esc(q.n)}</b><small>${esc(q.d)}${K.best[q.k]?' · Kỷ lục '+K.best[q.k]:''}</small></div><button class="sb" data-kplay="${q.k}"${S.gold<KVC.cost?' disabled':''}>Chơi · ${KVC.cost}đ</button></div>`).join('');
 return['Khu vui chơi',tabs+`<div class="cols ck">${rows}</div><p class="dim">Điểm đổi ra vé. Vé đổi quà ở thẻ bên cạnh.</p>`,1]};
$('#pn').addEventListener('click',e=>{if(PN!=='kvc')return;const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.kplay){if(S.gold<KVC.cost){toast('Không đủ tiền.');sfx('no');return}S.gold-=KVC.cost;sfx('coin');G.kg=kgNew(d.kplay);if(G.kgRaf){cancelAnimationFrame(G.kgRaf);G.kgRaf=0}ui.draw();return}
 if('kback' in d){G.kg=null;ui.draw();return}
 if('ktap' in d){kgTap(0,0);return}
 if(d.kq){const r=KVC_QUA.find(q=>q[0]===d.kq),K=kvcS();if(!r||K.ve<r[2])return;if(r[0]==='chuhe'){S.ao=S.ao||[];if(S.ao.includes('chuhe'))return;K.ve-=r[2];S.ao.push('chuhe');S.look.out='chuhe';sfx('lv');toast('Đã đổi Bộ đồ chú hề! Mặc hoặc cởi ở Tiệm may Cô Thoa.','lv');save();ui.draw();return}if(!addItem(r[0],r[1])){toast('Túi đầy rồi.');return}K.ve-=r[2];sfx('coin');toast('Đổi được '+ITEMS[r[0]].n+(r[1]>1?' ×'+r[1]:'')+'.');save();ui.draw()}});
$('#pn').addEventListener('pointerdown',e=>{if(PN!=='kvc'||e.target.id!=='kcv')return;e.preventDefault();const c=e.target,R=c.getBoundingClientRect();kgTap((e.clientX-R.left)*c.width/R.width,(e.clientY-R.top)*c.height/R.height)});
addEventListener('keydown',e=>{if(PN==='kvc'&&G.kg&&!G.kg.end&&(e.key===' '||e.key==='Enter')){e.preventDefault();e.stopImmediatePropagation();kgTap(0,0)}},true);
{const f=ui.close.bind(ui);ui.close=function(){if(PN==='kvc'){G.kg=null;if(G.kgRaf)cancelAnimationFrame(G.kgRaf);G.kgRaf=0}return f()}}
GOALS.push({k:'kvc',n:'Chơi một trò ở Khu vui chơi trong làng',t:s=>s.kvc&&s.kvc.n>0});

// ---- bộ đồ chú hề (chỉ đổi bằng vé)
AO.chuhe={n:'Đồ chú hề',p:99999,sh:'#f4f4f0',pn:'#e8384a',ve:150};AOK.push('chuhe');
AOD.chuhe=function(x,d,ph){
 if(!ph){if(d!==0){P(x,0,3,4,7,'#f05a2a');P(x,14,3,4,7,'#f05a2a');P(x,1,4,2,4,'#ff8a3a');P(x,15,4,2,4,'#ff8a3a')}return}
 // tóc xù hai bên + mũ chóp nhỏ
 const H=['#f05a2a','#ff8a3a','#ffb03a'];for(const a of[0,14]){P(x,a,3,4,7,H[0]);P(x,a+1,2,2,9,H[1]);px(x,a+1,4,H[2]);px(x,a+2,7,H[2])}
 if(d!==1){P(x,0,3,2,5,H[0]);P(x,16,3,2,5,H[0])}
 x.fillStyle='#3a82c8';x.beginPath();x.moveTo(6,3);x.lineTo(9,-3);x.lineTo(12,3);x.fill();P(x,6,2,6,1,'#ffd23f');P(x,8,-4,2,2,'#ffd23f');
 // mũi đỏ, má hồng
 if(d===0){P(x,8,8,2,2,'#e8202a');px(x,8,8,'#ff8a8a');px(x,5,10,'#ff9ab0');px(x,12,10,'#ff9ab0')}else if(d>=2){const a=d===2?4:13;P(x,a,8,2,2,'#e8202a')}
 // cổ bèo nhiều màu
 const C=['#e8384a','#ffd23f','#3a82c8','#5aa83c'];for(let i=0;i<7;i++)P(x,2+i*2,13,2,2,C[i%4]);P(x,3,15,12,1,'#ffffff');
 // chấm bi + nút bông
 if(d===0){px(x,5,17,'#3a82c8');px(x,12,18,'#5aa83c');px(x,6,20,'#ffd23f');px(x,11,21,'#e8384a');P(x,8,16,2,2,'#e8384a');P(x,8,19,2,2,'#3a82c8')}else{px(x,6,17,'#3a82c8');px(x,11,19,'#ffd23f');px(x,7,21,'#5aa83c')}
 // giày to
 if(d===0||d===1){P(x,2,27,6,3,'#ffd23f');P(x,10,27,6,3,'#ffd23f');P(x,2,29,6,1,'#c89a2a');P(x,10,29,6,1,'#c89a2a')}else{const a=d===2?1:5;P(x,a,27,12,3,'#ffd23f');P(x,a,29,12,1,'#c89a2a')}};
UIICON.chuhe=x=>{x.imageSmoothingEnabled=false;drawPerson(x,16,31,{skin:'#f0c8a8',hair:'#2a1a1a',shirt:'#fff',pants:'#e8384a',out:'chuhe'},0,0,0)};
// tiệm may: bộ chú hề không bán bằng tiền
{const f=PANELS.aoquan;PANELS.aoquan=()=>{const r=f();r[1]=r[1].replace(/<button class="sb" data-aob="chuhe"[^>]*>[\s\S]*?<\/button>/,'<button class="sb" disabled>150 vé</button>');return r}}
// ================= ĐUA VỊT TRÊN SÔNG SEN (cược bằng vé, tối đa 5 lượt/ngày) =================
const VIT={n:5,max:5,bets:[5,10,20],names:['Vàng','Trắng','Xám','Nâu','Đốm'],col:[['#ffd23f','#e8a820'],['#f8f8f0','#c8c8c0'],['#9aa0a8','#6a7078'],['#a8703e','#7a4a24'],['#f8f8f0','#2a2a2a']]};
const vitLeft=()=>{const K=kvcS();if(K.vd!==S.days){K.vd=S.days;K.vn=0}return VIT.max-K.vn};
function vitNew(){const w=[5,4,3,2,1].sort(()=>Math.random()-.5),sum=15;
 return{g:'vit',t:0,score:0,end:0,fx:[],dur:0,pick:-1,bet:VIT.bets[0],run:0,w,odds:w.map(v=>Math.max(1.5,Math.floor(.9*sum/v*2)/2)),x:[0,0,0,0,0],T:[],ph:w.map(()=>Math.random()*6)}}
function vitStart(){const g=G.kg,K=kvcS();if(g.run||g.pick<0)return;if(vitLeft()<=0){toast('Hôm nay đua đủ '+VIT.max+' lượt rồi.');return}if(K.ve<g.bet){toast('Không đủ vé.');sfx('no');return}
 K.ve-=g.bet;K.vn++;let r=Math.random()*15,win=0;for(let i=0;i<5;i++){r-=g.w[i];if(r<0){win=i;break}}g.win=win;const Tw=7+Math.random()*.8;
 g.T=g.w.map((_,i)=>i===win?Tw:Tw*(1.06+Math.random()*.22));g.run=1;g.t=0;sfx('ui');save();ui.draw()}
function vitTick(dt){const g=G.kg;if(!g.run||g.end)return;g.t+=dt;
 for(let i=0;i<5;i++){const u=Math.min(1,g.t/g.T[i]);g.x[i]=Math.min(1,u+.06*Math.sin(g.t*1.7+g.ph[i])*u*(1-u)*4)}
 if(g.t>=g.T[g.win]){g.x[g.win]=1;g.end=1;const K=kvcS(),hit=g.pick===g.win,won=hit?Math.floor(g.bet*g.odds[g.pick]):0;K.ve+=won;K.n++;if(hit){K.vwin=(K.vwin||0)+1;sfx('lv')}else sfx('no');g.res={hit,won};save();setTimeout(()=>{if(PN==='kvc')ui.draw()},500)}}
function vitDuck(x,X,Y,i,fr){const[c,d]=VIT.col[i];const b=Math.sin(fr)*1;P(x,X-7,Y-4+b,12,7,c);P(x,X-7,Y+2+b,12,1,d);P(x,X+2,Y-9+b,6,6,c);P(x,X+7,Y-6+b,4,2,'#f08a1a');px(x,X+5,Y-7+b,'#1a1a1a');P(x,X-9,Y-3+b,3,3,c);if(i===4){px(x,X-3,Y-2+b,'#2a2a2a');px(x,X,Y-1+b,'#2a2a2a');px(x,X+4,Y-8+b,'#2a2a2a')}
 P(x,X-6,Y+3+b,10,1,'#ffffff66')}
function vitDraw(){const c=document.getElementById('kcv');if(!c||!G.kg)return;const x=c.getContext('2d'),W=c.width,H=c.height,g=G.kg;x.imageSmoothingEnabled=false;
 P(x,0,0,W,H,'#2e6cb4');P(x,0,0,W,8,'#5aa83c');P(x,0,H-6,W,6,'#5aa83c');for(let i=0;i<24;i++)P(x,(i*53+G.t*20)%W,10+(i*29)%(H-20),7,1,'#4a8ad0');
 const L=(H-16)/5;for(let i=1;i<5;i++)for(let a=0;a<W;a+=12)P(x,a,8+i*L,6,1,'#ffffff44');
 const fx=W-22;for(let j=0;j<(H-14)/4;j++)P(x,fx+(j%2)*4,8+j*4,4,4,'#fff'),P(x,fx+((j+1)%2)*4,8+j*4,4,4,'#1a1a1a');P(x,26,8,2,H-14,'#ffffffaa');
 for(let i=0;i<5;i++){const X=30+g.x[i]*(fx-38),Y=8+L*i+L/2+3;vitDuck(x,X,Y,i,G.t*6+i);x.fillStyle=i===g.pick?'#ffd23f':'#ffffffcc';x.font='bold 9px sans-serif';x.textAlign='left';x.fillText(i+1,4,Y);if(i===g.pick){P(x,13,Y-7,2,8,'#ffd23f')}}
 if(g.end&&g.res){x.fillStyle='#00000099';x.fillRect(W/2-90,H/2-14,180,26);x.fillStyle=g.res.hit?'#ffd23f':'#fff';x.font='bold 13px sans-serif';x.textAlign='center';x.fillText('Vịt '+VIT.names[g.win]+' về nhất!',W/2,H/2+4)}}
{const f=kgTick;kgTick=function(){if(PN==='kvc'&&G.kg&&G.kg.g==='vit'){vitTick(1/60);vitDraw();G.kgRaf=requestAnimationFrame(kgTick);return}return f()}}
{const f=kgDraw;kgDraw=function(){if(G.kg&&G.kg.g==='vit')return vitDraw();return f()}}
{const f=kgTap;kgTap=function(a,b){if(G.kg&&G.kg.g==='vit')return;return f(a,b)}}
{const f=PANELS.kvc;PANELS.kvc=()=>{const g=G.kg;if(PNtab===0&&g&&g.g==='vit'){const K=kvcS(),left=vitLeft();let foot;
  if(g.end&&g.res)foot=`<div class="row c"><b>${g.res.hit?'Trúng! +':'Trượt rồi'}</b>${g.res.hit?`<span style="white-space:nowrap">${img('ve','sm')}<b>${g.res.won}</b> vé</span>`:''}<span class="dim">Còn ${left} lượt · ${K.ve} vé</span><button class="sb" data-kvit${left>0?'':' disabled'}>Đua tiếp</button><button class="sb alt" data-kback>Trò khác</button></div>`;
  else if(g.run)foot=`<div class="row c"><span class="dim">Cược ${g.bet} vé vào vịt ${VIT.names[g.pick]} (×${g.odds[g.pick]})...</span></div>`;
  else foot=`<div class="row c">${VIT.names.map((n,i)=>`<button class="sb${g.pick===i?'':' alt'}" data-vpick="${i}" style="padding:2px 7px">${i+1}. ${n} ×${g.odds[i]}</button>`).join('')}</div><div class="row c"><span class="dim">Cược</span>${VIT.bets.map(b=>`<button class="sb${g.bet===b?'':' alt'}" data-vbet="${b}" style="padding:2px 8px">${b} vé</button>`).join('')}<button class="sb" data-vrun${g.pick<0||K.ve<g.bet||left<=0?' disabled':''}>Chạy</button><span class="dim" style="white-space:nowrap;display:inline-flex;align-items:center;gap:3px">${img('ve','sm')}${K.ve} · còn ${left} lượt</span></div>`;
  if(!G.kgRaf)G.kgRaf=requestAnimationFrame(kgTick);setTimeout(vitDraw,0);
  return['Đua vịt trên sông Sen',`<canvas id="kcv" width="360" height="118" class="fcv" style="touch-action:none"></canvas>${foot}`,1]}
 const r=f();if(PNtab===0&&!g)r[1]=r[1].replace('</div><p class="dim">Điểm đổi',`<div class="rc"><img src="${iconURL('vit')}" class="pi" alt=""><div><b>Đua vịt trên sông Sen</b><small>Chọn vịt, cược vé. Trúng nhân vé theo tỉ lệ. ${vitLeft()}/${VIT.max} lượt hôm nay</small></div><button class="sb" data-kvit>Đặt cược</button></div></div><p class="dim">Điểm đổi`);return r}}
UIICON.vit=x=>{x.save();x.scale(2,2);vitDuck(x,8,12,0,0);x.restore()};
$('#pn').addEventListener('click',e=>{if(PN!=='kvc')return;const t=e.target.closest('button');if(!t||t.disabled)return;const d=t.dataset;
 if('kvit' in d){G.kg=vitNew();if(G.kgRaf){cancelAnimationFrame(G.kgRaf);G.kgRaf=0}ui.draw();return}
 const g=G.kg;if(!g||g.g!=='vit'||g.run)return;
 if(d.vpick!=null){g.pick=+d.vpick;sfx('ui');ui.draw();return}
 if(d.vbet){g.bet=+d.vbet;sfx('ui');ui.draw();return}
 if('vrun' in d)vitStart()});
GOALS.push({k:'vit',n:'Đoán trúng vịt về nhất ở Khu vui chơi',t:s=>s.kvc&&s.kvc.vwin>0});
