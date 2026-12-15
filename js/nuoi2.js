'use strict';
// ================= AO VỊT & CHUỒNG THỎ =================
// Xây ở Bảng thiết kế (mục Trang trại). Mua vịt con, thỏ con ở tạp hóa Bà Tư, hoặc cầm Lồng tre bắt vịt trời, thỏ rừng ở Miền Hoang.
// Vịt lớn đẻ trứng vịt mỗi ngày, thỏ lớn cho lông thỏ 2 ngày một lần. Chạm con vật để nhặt / vuốt ve.
// Ban ngày ra sân trước chuồng (vịt bơi trong ao), 18:00 hoặc trời mưa thì tự về chuồng như gà.
const K2={
 vit:{n:'Vịt',bk:'aovit',adult:3,every:1,p:'trungvit',buy:400,cap:6,baby:'vitcon',spr:'vit',
  names:['Bầu','Xiêm','Cỏ','Mỏ','Lúa','Sen','Bèo','Mưa','Tép','Nhái','Cốm','Bông']},
 tho:{n:'Thỏ',bk:'chuongtho',adult:4,every:2,p:'longtho',buy:350,cap:6,baby:'thocon',spr:'tho',
  names:['Bông','Tai','Mochi','Sữa','Gòn','Xám','Đốm','Bơ','Mít','Na','Tuyết','Nâu']}};
Object.assign(BP,{
 aovit:{cat:1,n:'Ao vịt',d:'Nuôi vịt: đẻ trứng vịt mỗi ngày (6 con)',w:4,h:2,need:{go:60,da:40},gold:1200,days:2,spot:'vit',max:1},
 chuongtho:{cat:1,n:'Chuồng thỏ',d:'Nuôi thỏ: cho lông thỏ 2 ngày một lần (6 con)',w:3,h:2,need:{go:50,co:20},gold:900,days:2,spot:'tho',max:1}});
Object.assign(BLDDEF,{
 aovit:{w:4,h:2,roof:2,wall:'#d8c8a0',wt:'plank',roofc:'#c8a048',thatch:1,door:1,win:[3],doorc:'#7a5030'},
 chuongtho:{w:3,h:2,roof:2,wall:'#c89868',wt:'log',roofc:'#8a5a3a',door:1,win:[],doorc:'#6e4628'}});
Object.assign(ITEMS,{trungvit:{n:'Trứng vịt',t:'animal',price:95,e:30},longtho:{n:'Lông thỏ',t:'animal',price:180},
 vitcon:{n:'Vịt con',t:'chick',price:0},thocon:{n:'Thỏ con',t:'chick',price:0}});
// trong nhà
Object.assign(FROOM,{
 vit:{w:9,h:6,door:3,win:[2,6],fl:'h5',o:[['oga',1,2],['oga',2,2],['oga',3,2],['mangco',6,2],['chumnuoc',7,2],['rom',7,4]]},
 tho:{w:8,h:6,door:3,win:[5],fl:'h5',o:[['rom',1,2],['rom',2,2],['mangco',5,2],['mangco',6,2],['rom',1,4]]}});
Object.assign(FUSE,{vit:{oga:1,mangco:1,chumnuoc:1,rom:1},tho:{rom:1,mangco:1}});
Object.assign(FRNAME,{vit:'Ao vịt',tho:'Chuồng thỏ'});
GOALS.push({k:'vit',n:'Nuôi một con vịt',t:s=>s.pens&&s.pens.vit.length>0},{k:'tho',n:'Nuôi một con thỏ',t:s=>s.pens&&s.pens.tho.length>0});

const P2={vit:{out:[],in:[]},tho:{out:[],in:[]}};
const p2B=k=>(S.bld||[]).find(q=>q.k===K2[k].bk&&q.st==='done'&&!q.mv);
function p2Area(k){const b=p2B(k);if(!b)return null;const B=BP[K2[k].bk];return[b.x-1,b.y+B.h+.6,b.x+B.w+1,b.y+B.h+3.4]}
function p2Free(x,y){const m=G.maps.farm,X=Math.floor(x),Y=Math.floor(y);return!solidAt(m,X,Y)&&!m.obj[key(X,Y)]&&!m.soil[key(X,Y)]}
function p2Door(k){const m=G.maps.farm,sp=m&&m.spots.find(s=>s.k===k);return sp?[sp.x+.5,sp.y+.25]:null}
function p2Room(k){const m=G.maps.farm,sp=m&&m.spots.find(s=>s.k===k);return sp?frId(sp):'fr_'+k}
function p2RoomSpot(k){const R=FROOM[k],m=G.maps[p2Room(k)];for(let t=0;t<40;t++){const x=1.5+Math.random()*(R.w-3),y=2.9+Math.random()*(R.h-4.3);if(!m||!blocked(m,x,y))return[x,y]}return[R.door+1,R.h-2]}
function p2Pos(k){const A=p2Area(k);if(!A)return null;for(let t=0;t<30;t++){const x=A[0]+Math.random()*(A[2]-A[0]),y=A[1]+Math.random()*(A[3]-A[1]);if(p2Free(x,y))return[x,y]}return[(A[0]+A[2])/2,A[1]+.4]}
function p2Init(){if(!S)return;S.pens=S.pens||{vit:[],tho:[]};for(const k in K2){S.pens[k]=S.pens[k]||[];P2[k].out=[];P2[k].in=[];if(!p2B(k)||!G.maps.farm)continue;
 for(const a of S.pens[k]){const g={a,x:0,y:0,tx:null,ty:null,tt:Math.random()*3,f:1,w:0};if(penTime()){[g.x,g.y]=p2RoomSpot(k);P2[k].in.push(g)}else{[g.x,g.y]=p2Pos(k)||[0,0];P2[k].out.push(g)}}}}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S&&r!==false){S.pens=S.pens||{vit:[],tho:[]};try{p2Init()}catch(e){console.warn(e)}}return r}});
{const f=initChk;initChk=function(){f();try{p2Init()}catch(e){}}}
{const f=rebuildFarm;rebuildFarm=function(...a){const r=f.apply(this,a);try{p2Init()}catch(e){}return r}}

function p2U(dt){if(!S||!S.pens||!G.maps.farm)return;const night=penTime(),onFarm=S.map==='farm';
 for(const k in K2){const L=P2[k];if(!p2B(k))continue;const d=p2Door(k),A=p2Area(k);if(!d||!A)continue;const room=p2Room(k);
  if(night){for(const g of[...L.out]){if(!onFarm){L.out.splice(L.out.indexOf(g),1);[g.x,g.y]=p2RoomSpot(k);L.in.push(g);continue}
    g.home=1;const dx=d[0]-g.x,dy=d[1]-g.y,l=Math.hypot(dx,dy);if(l<.3){L.out.splice(L.out.indexOf(g),1);[g.x,g.y]=p2RoomSpot(k);g.home=0;g.tx=null;L.in.push(g);continue}
    const s=Math.min(l,1.4*dt);g.x+=dx/l*s;g.y+=dy/l*s;g.w+=dt;g.f=dx<0?-1:1}}
  else if(L.in.length&&S.map!==room&&(!onFarm||Math.random()<dt*3)){const g=L.in.shift();g.x=d[0];g.y=d[1]+.6;g.tx=null;g.tt=.5;g.home=0;L.out.push(g)}
  const list=S.map===room?L.in:onFarm?L.out:null;if(!list)continue;const m=curMap();
  for(const g of list){if(g.home)continue;g.tt-=dt;if(g.tt<=0){g.tt=2+Math.random()*4;if(Math.random()<.45)g.tx=null;else[g.tx,g.ty]=list===L.in?p2RoomSpot(k):(p2Pos(k)||[g.x,g.y])}
   if(g.tx==null){g.w=0;continue}const dx=g.tx-g.x,dy=g.ty-g.y,l=Math.hypot(dx,dy);if(l<.05){g.tx=null;g.w=0;continue}
   const s=Math.min(l,(k==='tho'?1.3:.8)*dt),nx=g.x+dx/l*s,ny=g.y+dy/l*s;const bad=list===L.in?blocked(m,nx,ny):!p2Free(nx,ny);
   if(bad||Math.hypot(nx-S.px,ny-S.py)<.6){g.tx=null;g.w=0;continue}g.x=nx;g.y=ny;g.w+=dt;g.f=dx<0?-1:1}}}
{const f=update;update=function(dt){if(mode==='play'&&!G.pause&&S)try{p2U(dt)}catch(e){console.warn(e)}f(dt)}}

// ---------- vẽ ----------
function p2Draw(x,k,g){const a=g.a,baby=a.age<K2[k].adult,s=baby?.65:1,sp=bstSprite(K2[k].spr,g.w?((g.w*7|0)%2):0);const swim=k==='vit'&&g.sw;
 x.save();x.translate(g.x*16|0,g.y*16|0);if(!swim){x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.ellipse(0,0,6*s,2*s,0,0,7);x.fill()}
 x.scale(g.f*s,s);
 // vòng nước ôm sát thân vịt ở mặt nước: nửa sau vẽ trước, nửa trước vẽ sau con vịt
 const rw=sp.width/2+1.5+Math.sin(G.t*3+g.x)*.6,ry=2.2,cx=-1,wy=-3;
 const ring=(a0,a1,al)=>{x.strokeStyle='rgba(255,255,255,'+al+')';x.lineWidth=1/s;x.beginPath();x.ellipse(cx,wy,rw,ry,0,a0,a1);x.stroke()};
 if(swim){x.fillStyle='rgba(20,60,110,.28)';x.beginPath();x.ellipse(cx,wy,rw-.5,ry-.4,0,0,7);x.fill();ring(Math.PI,Math.PI*2,.45);x.save();x.beginPath();x.rect(-sp.width,-sp.height-4,sp.width*2,sp.height+1);x.clip()}
 x.drawImage(sp,-sp.width/2,-sp.height+(swim?3:1));if(swim){x.restore();ring(0,Math.PI,.7)}x.restore();
 if(a.prod){const bx=g.x*16,by=g.y*16-16*s-Math.abs(Math.sin(G.t*3))*2;x.fillStyle='#2a1a10';x.fillRect(bx-6,by-7,12,10);x.fillStyle='#fff8e8';x.fillRect(bx-5,by-6,10,8);drawIcon(x,a.prod,bx-4,by-6,8)}
 else if(!a.pet&&Math.hypot(g.x-S.px,g.y-S.py)<2.5)drawHeart(x,g.x*16-3,g.y*16-15*s,6)}
function pondRect(){const A=p2Area('vit');if(!A)return null;return[A[0]+.6,A[1]+.4,A[2]-A[0]-1.2,A[3]-A[1]-.6]}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!S||!S.pens)return;
 if(m.id==='farm'){const R=p2B('vit')&&pondRect();if(R)D.push([R[1]-.6,9,x=>{const[X,Y,W,H]=R.map(v=>v*16),cx=X+W/2,cy=Y+H/2;
   x.fillStyle='#5a8a3a';x.beginPath();x.ellipse(cx,cy,W/2+3,H/2+3,0,0,7);x.fill();x.fillStyle='#3a7ab8';x.beginPath();x.ellipse(cx,cy,W/2,H/2,0,0,7);x.fill();
   x.fillStyle='#5a9ad0';x.beginPath();x.ellipse(cx-W*.12,cy-H*.15,W/3,H/4,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<3;i++){const t=(G.t*.3+i/3)%1;x.fillRect(cx-W/3+t*W*.6,cy-H/4+i*H/4,4,1)}
   x.fillStyle='#4a9a3a';for(const[a,b]of[[-.42,.2],[.4,-.25],[.3,.32]]){x.fillRect(cx+a*W-2,cy+b*H-1,4,2)}}]);
  for(const k in K2)for(const g of P2[k].out){if(k==='vit'&&R){const[X,Y,W,H]=R,cx=X+W/2,cy=Y+H/2;g.sw=((g.x-cx)/(W/2))**2+((g.y-cy)/(H/2))**2<.8}else g.sw=0;D.push([g.y,9,x=>p2Draw(x,k,g)])}}
 else if(m.froom&&K2[m.froom]&&m.id===p2Room(m.froom))for(const g of P2[m.froom].in){g.sw=0;D.push([g.y,9,x=>p2Draw(x,m.froom,g)])}}}

// ---------- chạm con vật ----------
function p2Front(){const m=curMap();if(!m)return null;const[tx,ty]=frontTile();const L=[];if(m.id==='farm')for(const k in K2)for(const g of P2[k].out)L.push([k,g]);
 else if(m.froom&&K2[m.froom])for(const g of P2[m.froom].in)L.push([m.froom,g]);
 let b=null,bd=1;for(const[k,g]of L){const d=Math.hypot(g.x-(tx+.5),g.y-(ty+.6));if(d<bd){bd=d;b=[k,g]}}return b}
{const f=act;act=function(){if(G.place||G.fish||G.pause)return f();const h=p2Front();if(!h)return f();const[k,g]=h,a=g.a;g.f=S.px<g.x?-1:1;g.tx=null;g.tt=2;
 if(a.prod){if(addItem(a.prod)){G.fx.push({k:'item',id:a.prod,x:g.x,y:g.y-1,t:0,d:1});a.prod=null;gainXp('farm',4);sfx('pick')}return}
 if(a.pet){toast(a.n+' đang vui.');return}a.pet=1;a.love=Math.min(1000,(a.love||0)+15);sfx('chick');G.fx.push({k:'heart',x:g.x,y:g.y-1.1,t:0,d:1})}}
setTimeout(()=>{if(typeof abKey==='function'){const f=abKey;abKey=function(){if(S&&mode==='play'&&!G.dlg&&p2Front())return'hand';return f()}}
 if(typeof nearObj==='function'){const f=nearObj;nearObj=function(){if(p2Front())return null;return f()}}
 if(typeof DOORSP!=='undefined'){DOORSP.add('vit');DOORSP.add('tho')}},0);

// ---------- mỗi sáng ----------
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);try{if(S.pens){const sum=S.summary;let eggs=0,fur=0;
 for(const k in K2){const T=K2[k];for(const x of S.pens[k]){x.age++;x.love=Math.max(0,Math.min(1000,(x.love||0)+(x.pet?5:-8)));x.pet=0;
  if(x.age>=T.adult&&!x.prod&&S.days%T.every===0&&p2B(k)){x.prod=typeof T.p==='function'?T.p():T.p;if(k==='vit')eggs++;else if(k==='tho')fur++;else if(T.note){T.cnt=(T.cnt||0)+1}}}}
 if(sum){if(eggs)sum.notes.push('Vịt đẻ '+eggs+' trứng.');if(fur)sum.notes.push('Thỏ ra '+fur+' túm lông.');for(const k in K2){const T=K2[k];if(T.cnt){sum.notes.push(T.note(T.cnt));T.cnt=0}}if(PN==='summary')ui.draw()}p2Init();save()}}catch(e){console.warn(e)}return r}}

// ---------- bảng xem đàn ----------
const P2IMG={};function p2Img(k,baby){const id=k+baby;if(P2IMG[id])return P2IMG[id];const sp=bstSprite(K2[k].spr,0);const[c,x]=mkCv(32,32);const s=Math.min(28/sp.width,28/sp.height)*(baby?.7:1);
 x.drawImage(sp,(32-sp.width*s)/2,32-sp.height*s,sp.width*s,sp.height*s);return P2IMG[id]=c.toDataURL()}
function p2Panel(k){const T=K2[k],L=S.pens[k].map(a=>{const baby=a.age<T.adult;return`<div class="sr"><img class="pi" src="${p2Img(k,baby?1:0)}"><div><b>${esc(a.n)}</b><small>${baby?'Con nhỏ · lớn sau '+(T.adult-a.age)+' ngày':a.prod?'Có '+ITEMS[a.prod].n.toLowerCase()+', chạm để lấy':T.pd||(k==='vit'?'Đẻ trứng mỗi sáng':'Cho lông 2 ngày một lần')}${a.pet?' · đã vuốt ve':''}</small></div><span>${Array.from({length:5},(_,j)=>img((a.love||0)>=j*200+100?'heart':'heart0','xs')).join('')}</span></div>`}).join('')
  ||`<p class="dim">${T.how||`Chưa có con nào. Mua ${k==='vit'?'vịt con':'thỏ con'} ở tạp hóa Bà Tư, hoặc cầm Lồng tre bắt ${k==='vit'?'vịt trời':'thỏ rừng'} ở Miền Hoang.`}</p>`;
 return[FRNAME[k]+' ('+S.pens[k].length+'/'+T.cap+')',`<div class="cols">${L}</div><p class="dim">Vuốt ve mỗi ngày cho thương bạn. Tối và trời mưa chúng tự về chuồng.</p>`,1]}
PANELS.vit=()=>p2Panel('vit');PANELS.tho=()=>p2Panel('tho');
{const f=useSpot;useSpot=function(sp){if(K2[sp.k]&&G.frUse)return ui.open(sp.k);return f(sp)}}

// ---------- mua ở tạp hóa ----------
{const f=PANELS.shop;PANELS.shop=()=>{const r=f();if(PNtab!==2)return r;let rows='',miss=[];
 for(const k in K2){const T=K2[k];if(!T.buy)continue;if(p2B(k))rows+=`<div class="sr">${img(T.baby)}<div><b>${ITEMS[T.baby].n}</b><small>Về chuồng (${S.pens[k].length}/${T.cap})</small></div><span>${img('coin','sm')}${fmt(T.buy)}</span><button class="sb" data-buyp2="${k}">Mua</button></div>`;else miss.push(FRNAME[k])}
 r[1]=r[1].replace(/(<div class="cols">[\s\S]*?)(<\/div><p|<\/div>$)/,(all,a,b)=>a+rows+b);
 if(miss.length)r[1]=r[1].replace(/Xây Chuồng bò dê thì (có thể mua |có )bê, dê con\./,'Xây Chuồng bò dê, '+miss.join(', ')+' thì có thêm con giống.');return r}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('[data-buyp2]');if(!t)return;const k=t.dataset.buyp2,T=K2[k];
 if(S.pens[k].length>=T.cap){toast('Chuồng đầy rồi.');return}if(S.gold<T.buy){toast('Không đủ tiền.');sfx('no');return}
 S.gold-=T.buy;const used=S.pens[k].map(a=>a.n);const n=T.names.find(x=>!used.includes(x))||T.names[0];S.pens[k].push({n,age:0,love:0,pet:0,prod:null});p2Init();sfx('coin');toast(ITEMS[T.baby].n+' "'+n+'" đã về '+FRNAME[k].toLowerCase()+'!','lv');ui.draw()});

// ---------- bắt ở Miền Hoang bằng Lồng tre ----------
function p2Catch(kind,n0){const k=kind==='vit'?'vit':'tho',T=K2[k];if(!p2B(k))return'Xây '+FRNAME[k]+' trong vườn trước đã, bắt về mới có chỗ nuôi.';
 if(S.pens[k].length>=T.cap)return FRNAME[k]+' đầy rồi.';return null}
function p2Add(k){const T=K2[k],used=S.pens[k].map(a=>a.n);const n=T.names.find(x=>!used.includes(x))||T.names[0];S.pens[k].push({n,age:T.adult,love:0,pet:0,prod:null,wild:1});p2Init();return n}

// ---------- hình ----------
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(!['trungvit','longtho','vitcon','thocon'].includes(k))return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);
 if(k==='trungvit'){p(5,3,6,10,'#c8dcd0');p(4,5,8,7,'#c8dcd0');p(5,4,3,3,'#e8f4ec');p(6,13,4,1,'#98b0a4')}
 else if(k==='longtho'){p(3,6,10,6,'#f0ece4');p(4,4,7,3,'#f8f6f0');p(2,8,3,3,'#e8e2d8');p(11,5,3,4,'#e8e2d8');p(5,11,6,2,'#d8d0c4');p(6,6,2,1,'#ffffff')}
 else if(k==='vitcon'){p(4,6,8,6,'#f0d040');p(9,3,4,4,'#f0d040');p(13,5,2,1,'#e88a20');p(11,4,1,1,'#1a1010');p(4,8,3,2,'#d8b830');p(6,12,1,2,'#e88a20');p(9,12,1,2,'#e88a20')}
 else{p(3,7,8,5,'#d8d0c4');p(9,4,4,5,'#d8d0c4');p(10,1,1,4,'#d8d0c4');p(12,1,1,4,'#c8c0b4');p(10,2,1,2,'#e8b0a0');p(12,6,1,1,'#1a1010');p(2,9,2,2,'#ffffff')}
 x.restore()}}
