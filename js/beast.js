'use strict';
// ================= THÚ HOANG & SĂN BẮT (Miền Hoang) =================
// Thú hiền (thỏ, gà rừng, vịt trời, nai) thấy người là chạy. Thú dữ (heo rừng, sói ban đêm, gấu núi) lao vào cắn.
// Hạ được thì rơi thịt, da, lông... Thịt đem về bếp nấu món mới, hoặc bỏ thùng bán.
const BEAST={
 tho:   {n:'Thỏ rừng',hp:8,sp:3.3,calm:1,bio:[0,5],minD:25,w:5,drop:[['thitho',1,1]]},
 garung:{n:'Gà rừng',hp:10,sp:2.7,calm:1,bio:[1,0],minD:25,w:4,drop:[['thitga',1,1],['longvu',.6,2]]},
 vit:   {n:'Vịt trời',hp:10,sp:2.3,calm:1,bio:[2],minD:25,w:6,drop:[['thitvit',1,1],['longvu',.5,1]]},
 nai:   {n:'Nai',hp:30,sp:3.7,calm:1,bio:[1,0,5],minD:60,w:2,drop:[['thitnai',1,2],['dathu',.5,1]]},
 heo:   {n:'Heo rừng',hp:46,dmg:10,sp:2.0,aggro:5,charge:1,bio:[1,3,5],minD:70,w:3,drop:[['thitheo',1,2],['nanhheo',.4,1]]},
 soi:   {n:'Sói',hp:36,dmg:9,sp:3.1,aggro:7,night:1,bio:[0,1,3,4,5],minD:50,w:4,pack:1,drop:[['dathu',.7,1]]},
 gau:   {n:'Gấu núi',hp:120,dmg:18,sp:1.8,aggro:4.5,bio:[4,3,1],minD:200,w:1,drop:[['mattong',1,2],['dathu',1,2]]}};
Object.assign(ITEMS,{thitho:{n:'Thịt thỏ',t:'meat',price:45},thitga:{n:'Thịt gà rừng',t:'meat',price:55},thitvit:{n:'Thịt vịt trời',t:'meat',price:60},
 thitnai:{n:'Thịt nai',t:'meat',price:110},thitheo:{n:'Thịt heo rừng',t:'meat',price:130},dathu:{n:'Da thú',t:'res',price:90},longvu:{n:'Lông vũ',t:'res',price:12},
 nanhheo:{n:'Nanh heo rừng',t:'res',price:75},mattong:{n:'Mật ong rừng',t:'food',price:140,e:60}});
const MEATDISH={
 thonuong:{n:'Thỏ nướng than',need:{thitho:1,go:1},e:120,c:['#a85a2a','#e8a050']},
 ganuong: {n:'Gà rừng nướng lá',need:{thitga:1,hanhla:1},e:140,buff:'sp',c:['#c8783a','#7fd36a']},
 vitmang: {n:'Vịt nấu măng',need:{thitvit:1,mang:1},e:150,buff:'fish',c:['#e8d8a0','#b8783a']},
 nainuong:{n:'Nai nướng ớt',need:{thitnai:1,ot:1},e:200,buff:'mine',c:['#8a2a1a','#e8402a']},
 heoxao:  {n:'Heo rừng xào lăn',need:{thitheo:1,ot:1,hanhla:1},e:230,buff:'mine',c:['#7a3a1a','#f0c040']},
 lauthu:  {n:'Lẩu rừng',need:{thitheo:1,thitnai:1,nammoi:1,raumuong:1},e:320,buff:'sp',c:['#c84a2a','#7fd36a']}};
for(const k in MEATDISH){const D=MEATDISH[k];DISH[k]=D;ITEMS[k]={n:D.n,t:'food',price:Math.round(Object.entries(D.need).reduce((a,[i,n])=>a+(ITEMS[i]?ITEMS[i].price:5)*n,0)*1.5+30),e:D.e,buff:D.buff}}
const MEAT_LEARN={thitho:'thonuong',thitga:'ganuong',thitvit:'vitmang',thitnai:'nainuong',thitheo:'heoxao'};
NPCS.chuba.like.push('thitheo','nanhheo');NPCS.anhkhoa.like.push('thitnai','dathu');NPCS.batu.like.push('mattong');NPCS.utmay.like.push('longvu');
COLL.splice(3,0,['Săn bắt',()=>['thitho','thitga','thitvit','thitnai','thitheo','dathu','longvu','nanhheo','mattong']]);
GOALS.push({k:'san',n:'Săn được một con thú ở Miền Hoang',t:s=>s.st&&s.st.hunt>=1},{k:'heorung',n:'Hạ một con heo rừng',t:s=>s.st&&s.st.hunt_heo>=1},{k:'gau',n:'Hạ gấu núi',t:s=>s.st&&s.st.hunt_gau>=1});

// học món khi có thịt lần đầu
{const f=addItem;addItem=function(id,n){const r=f(id,n);if(r&&S&&MEAT_LEARN[id]&&typeof learnDish==='function'){if(learnDish(MEAT_LEARN[id]))toast('Học được món: '+DISH[MEAT_LEARN[id]].n,'lv');
  if((id==='thitheo'||id==='thitnai')&&S.got&&S.got.thitheo&&S.got.thitnai&&learnDish('lauthu'))toast('Học được món: '+DISH.lauthu.n,'lv')}return r}}
// bếp: tách tab Món thịt cho gọn trên điện thoại
{const f=PANELS.bep;PANELS.bep=()=>{const keep={};for(const k in MEATDISH){keep[k]=DISH[k];delete DISH[k]}let r;try{r=f()}finally{Object.assign(DISH,keep)}
 const tabs=`<div class="tabs"><button class="${PNtab!==1?'on':''}" data-tab="0">Rau cá</button><button class="${PNtab===1?'on':''}" data-tab="1">Món thịt</button></div>`;
 if(PNtab!==1){r[1]=tabs+r[1];return r}
 const L=Object.keys(MEATDISH).map(k=>{const D=DISH[k],ok=S.rec.includes(k),can=ok&&Object.entries(D.need).every(([i,n])=>countItem(i)>=n);
  return`<div class="rc${ok?'':' lk'}">${img(ok?k:'lock')}<div><b>${ok?esc(D.n):'???'}</b><small>${ok?'+'+D.e+' sức'+(D.buff?' · '+BUFFN[D.buff]:''):'Săn thú để học món'}</small><div>${ok?needHTML(D.need):''}</div></div><button class="sb" data-cook="${k}" ${can?'':'disabled'}>Nấu</button></div>`}).join('');
 r[1]=tabs+`<div class="cols c3 ck">${L}</div><p class="dim hint">Săn thú ở Miền Hoang lấy thịt. Thịt sống bán được.</p>`;return r}}

// ---------- sinh / xoá thú quanh người chơi ----------
// Thế giới chung: trong một khu, máy có mã người chơi nhỏ nhất làm "chủ khu" — tính thú, gửi cho người xung quanh 5 lần/giây.
// Người khác chém thì gửi cú chém về chủ khu; ai hạ thú người đó nhận thịt.
G.bst=[];let BSTT=0,BSTN=0,BSTID=0;G.bstRole=null;G.bstHost=null;
const isNight=()=>{const h=hour();return h>=19||h<5};
const myId=()=>typeof NET!=='undefined'&&NET.user?NET.user.id:'me';
function bstNear(){const L=[];if(typeof NET==='undefined'||!NET.on)return L;const now=performance.now();for(const id in NET.peers){const P=NET.peers[id];if(P.map==='hoang'&&now-(P.seen||0)<6000&&Math.hypot(P.x-S.px,P.y-S.py)<40)L.push({id,x:P.x,y:P.y})}return L}
function bstRoleNow(){if(typeof NET==='undefined'||!NET.on||!NET.ch||!NET.user||S.map!=='hoang')return null;const me=NET.user.id;let h=me;for(const p of bstNear())if(p.id<h)h=p.id;G.bstHost=h;return h===me?'host':'peer'}
function bstNew(k,x,y,sc){const B=BEAST[k];return{i:myId().slice(0,6)+'.'+(++BSTID),k,x,y,tx:x,ty:y,hp:Math.round(B.hp*sc),mx:Math.round(B.hp*sc),dmg:Math.round((B.dmg||0)*sc),sc,t:Math.random()*9,f:1,wt:0,gx:0,gy:0,mad:0,fl:0,kb:0,ch:0,cd:1,hc:{}}}
function bstSpawn(m,cx,cy){const a=Math.random()*Math.PI*2,r=11+Math.random()*6,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r,X=Math.floor(x),Y=Math.floor(y);
 const d=Math.hypot(X-WO,Y-WO);if(d<22||blocked(m,x,y)||m.get(X,Y)==='W')return;
 for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const o=m.obj[key(X+i,Y+j)];if(o&&(o.pl||WALLK[o.k]))return}
 const b=wInfo(X,Y)[1],night=isNight();const C=[];for(const k in BEAST){const B=BEAST[k];if(!B.bio.includes(b)||d<B.minD)continue;if(B.night&&!night)continue;C.push([k,B.w*(B.night?2:1)*(B.calm&&night?.5:1)])}
 if(!C.length)return;let t=Math.random()*C.reduce((s,c)=>s+c[1],0),k=C[0][0];for(const[c,w]of C){t-=w;if(t<=0){k=c;break}}
 const B=BEAST[k],n=B.pack?2+(Math.random()*2|0):1,sc=Math.min(2.6,1+Math.max(0,d-B.minD)/350);
 for(let i=0;i<n;i++){const ox=x+(i?(Math.random()-.5)*2:0),oy=y+(i?(Math.random()-.5)*2:0);if(i&&blocked(m,ox,oy))continue;G.bst.push(bstNew(k,ox,oy,sc))}}
function bstMove(m,q,vx,vy,dt){const nx=q.x+vx*dt,ny=q.y+vy*dt;let ok=0;if(!blocked(m,nx,q.y)&&m.get(Math.floor(nx),Math.floor(q.y))!=='W'){q.x=nx;ok++}if(!blocked(m,q.x,ny)&&m.get(Math.floor(q.x),Math.floor(ny))!=='W'){q.y=ny;ok++}if(vx)q.f=vx<0?-1:1;return ok}
function bstSend(ev,payload){if(NET.ch)NET.ch.send({type:'broadcast',event:ev,payload})}
function bstU(dt){const m=curMap();if(!m||!m.wild){if(G.bst.length)G.bst=[];G.bstRole=null;return}
 const role=bstRoleNow();if(role!==G.bstRole){if(role==='peer')G.bst=[];else if(G.bstRole==='peer')G.bst=G.bst.filter(o=>BEAST[o.k]).map(o=>Object.assign(bstNew(o.k,o.x,o.y,o.sc||1),{i:o.i,hp:o.hp,mx:o.mx}));G.bstRole=role}
 if(role==='peer'){for(const q of G.bst){q.t+=dt;if(q.fl>0)q.fl-=dt;const k=Math.min(1,dt*10);q.x+=(q.tx-q.x)*k;q.y+=(q.ty-q.y)*k}
  G.bst=G.bst.filter(q=>performance.now()-q.seen<1500);return}
 const pl=[{id:'me',x:S.px,y:S.py}].concat(role==='host'?bstNear():[]);
 BSTT-=dt;if(BSTT<=0){BSTT=1.6;if(G.bst.length<Math.min(14,7+3*(pl.length-1))){const c=pl[Math.random()*pl.length|0];bstSpawn(m,c.x,c.y)}}
 G.bst=G.bst.filter(q=>q.hp>0&&pl.some(p=>Math.hypot(q.x-p.x,q.y-p.y)<28));
 for(const q of G.bst){const B=BEAST[q.k];q.t+=dt;if(q.fl>0)q.fl-=dt;q.mv=0;
  if(q.kb>0){q.kb-=dt;bstMove(m,q,q.kx,q.ky,dt);continue}
  let tg=pl[0],d=1e9;for(const p of pl){const e=Math.hypot(p.x-q.x,p.y-.2-q.y);if(e<d){d=e;tg=p}}d=d||1;const dx=tg.x-q.x,dy=tg.y-.2-q.y;
  if(B.calm){if(d<3.8||q.mad>0){q.mad=Math.max(0,q.mad-dt);const s=B.sp*(q.mad>0?1.15:1);q.mv=bstMove(m,q,-dx/d*s+Math.sin(q.t*3)*.6,-dy/d*s+Math.cos(q.t*2.6)*.6,dt);continue}}
  else{if(d<B.aggro*(isNight()?1.25:1)||q.mad>0)q.mad=d>15?0:Math.max(q.mad,1.5);
   if(q.mad>0){q.mad-=dt*.2;q.cd-=dt;
    if(B.charge&&q.ch<=0&&q.cd<=0&&d<4.5){q.ch=1.05;q.cx=dx/d;q.cy=dy/d;q.cd=2.6}
    if(q.ch>0){q.ch-=dt;if(q.ch>.55){q.mv=0}else q.mv=bstMove(m,q,q.cx*B.sp*3.2,q.cy*B.sp*3.2,dt)}
    else q.mv=bstMove(m,q,dx/d*B.sp,dy/d*B.sp,dt);
    if(d<.75){if(tg.id==='me'){if(G.inv<=0){hurt(q.dmg,q);q.kb=.2;q.kx=-dx/d*4;q.ky=-dy/d*4}}
     else if(!(q.hc[tg.id]>performance.now())){q.hc[tg.id]=performance.now()+1000;bstSend('bhu',{to:tg.id,d:q.dmg,x:+q.x.toFixed(2),y:+q.y.toFixed(2)});q.kb=.2;q.kx=-dx/d*4;q.ky=-dy/d*4}}continue}}
  q.wt-=dt;if(q.wt<=0){q.wt=1.5+Math.random()*3;const r=Math.random()<.45;q.gx=r?0:Math.random()-.5;q.gy=r?0:Math.random()-.5}
  if(q.gx||q.gy){const l=Math.hypot(q.gx,q.gy)||1;q.mv=bstMove(m,q,q.gx/l*B.sp*.32,q.gy/l*B.sp*.32,dt);if(!q.mv)q.wt=0}}
 if(role==='host'&&pl.length>1){BSTN-=dt;if(BSTN<=0){BSTN=.2;bstSend('b',{h:NET.user.id,L:G.bst.map(q=>[q.i,q.k,+q.x.toFixed(2),+q.y.toFixed(2),q.hp,q.mx,+q.sc.toFixed(2),q.f,q.mv?1:0,q.ch>.55?1:0])})}}}
// tin nhắn mạng về thú
function bstNetMsg(ev,q){if(!q||S.map!=='hoang')return;const me=myId();
 if(ev==='b'){if(G.bstRole!=='peer'||q.h!==G.bstHost||!Array.isArray(q.L))return;const now=performance.now(),old={};for(const o of G.bst)old[o.i]=o;const L=[];
  for(const r of q.L.slice(0,20)){const[i,k,x,y,hp,mx,sc,f,mv,ch]=r;if(!BEAST[k])continue;const o=old[i]||{i,k,x,y,t:Math.random()*9,fl:0,kb:0};Object.assign(o,{k,tx:x,ty:y,hp,mx,sc,f:f<0?-1:1,mv,ch:ch?1:0,seen:now});if(Math.hypot(o.x-x,o.y-y)>4){o.x=x;o.y=y}L.push(o)}G.bst=L}
 else if(ev==='bh'){if(G.bstRole!=='host')return;const t=G.bst.find(o=>o.i===q.i);if(t&&t.hp>0)bstDamage(t,Math.max(1,Math.min(80,+q.d||1)),!!q.c,q.by,+q.ax,+q.ay)}
 else if(ev==='bk'){if(q.by===me)bstLoot(q.k,+q.sc||1)}
 else if(ev==='bhu'){if(q.to===me&&G.inv<=0&&S.hp>0)hurt(Math.max(1,Math.min(80,+q.d||1)),{x:+q.x,y:+q.y})}}
{const f=update;update=function(dt){f(dt);if(mode==='play'&&!G.pause&&S)bstU(dt)}}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){G.bst=[];G.bstRole=null;return f.apply(this,a)}});

// ---------- đánh thú ----------
function bstLoot(k,sc){const B=BEAST[k];if(!B)return;S.st.hunt=(S.st.hunt||0)+1;S.st['hunt_'+k]=(S.st['hunt_'+k]||0)+1;gainXp('forage',(B.calm?5:12)+Math.round(B.hp*sc/6));
 for(const[id,p,n]of B.drop)if(Math.random()<p){const c=n+(id.startsWith('thit')&&sc>1.6?1:0);if(addItem(id,c))G.fx.push({k:'item',id,x:S.px,y:S.py-1.2,t:0,d:.9})}toast('Hạ được '+B.n.toLowerCase())}
function bstDamage(q,d,crit,by,ax,ay){const B=BEAST[q.k];q.hp-=d;q.fl=.18;q.mad=B.calm?3:4;sfx('hit');
 const a=Math.atan2(q.y-(isFinite(ay)?ay:S.py),q.x-(isFinite(ax)?ax:S.px));q.kb=.16;q.kx=Math.cos(a)*6;q.ky=Math.sin(a)*6;q.ch=0;MFX.push({k:'num',x:q.x,y:q.y-1,n:d,c:crit?'#ffd23f':'#fff',t:0,d:.7});
 if(q.hp<=0){sfx('die');for(let i=0;i<8;i++)G.fx.push({k:'spark',x:q.x,y:q.y-.3,vx:(Math.random()-.5)*4,vy:-Math.random()*3,t:0,d:.45,c:'#e8d8c0'});
  if(by===myId())bstLoot(q.k,q.sc);else bstSend('bk',{by,k:q.k,sc:q.sc})}}
function bstHit(q,dmg){let d=Math.max(1,Math.round(dmg*(.85+Math.random()*.3)));const crit=Math.random()<.1;if(crit)d*=2;
 if(G.bstRole==='peer'){bstSend('bh',{i:q.i,d,c:crit?1:0,by:myId(),ax:+S.px.toFixed(2),ay:+S.py.toFixed(2)});q.fl=.18;sfx('hit');MFX.push({k:'num',x:q.x,y:q.y-1,n:d,c:crit?'#ffd23f':'#fff',t:0,d:.7});return}
 bstDamage(q,d,crit,myId(),S.px,S.py)}
{const f=act;act=function(){if(G.fish||G.pause||G.place||S.map!=='hoang')return f();const it=selItem(),W=it&&WEAP[it.id];if(!W)return f();
 if(G.atk>0)return;G.atk=W.cd;G.swing=.28;sfx('cut');const[dx,dy]=DIRV[S.dir],hx=S.px+dx*.85,hy=S.py-.4+dy*.75;let hit=0;
 for(const q of G.bst)if(q.hp>0&&Math.hypot(q.x-hx,q.y-.3-hy)<1.15){bstHit(q,W.dmg+skLv('mine')*.5);hit=1}
 if(!hit){const[tx,ty]=frontTile(),o=curMap().obj[key(tx,ty)];if(o&&!o.pl)return f()}}}
// ngất ngoài Miền Hoang
{const f=toast;toast=function(t,...a){if(G.wildFaint&&typeof t==='string'&&t.startsWith('Bạn ngất trong hang')){G.wildFaint=0;t='Bạn bị thú dữ làm ngất... Anh Khoa đi săn ngang qua, cõng bạn về.'}return f(t,...a)}}
{const f=faint;faint=function(){if(S.map==='hoang')G.wildFaint=1;return f()}}

// ---------- vẽ thú ----------
const BSC={};
function bstSprite(k,fr){const id=k+fr;if(BSC[id])return BSC[id];let c,x;const p=(a,b,w,h,cl)=>P(x,a,b,w,h,cl);const L=fr?1:0;
 if(k==='tho'){[c,x]=mkCv(14,13);p(2,6,9,5,'#a8906a');p(3,5,7,1,'#b8a07a');p(9,3,4,5,'#a8906a');p(10,0,1,4,'#a8906a');p(12,0,1,4,'#98805a');p(10,1,1,2,'#e8b0a0');p(12,5,1,1,'#1a1010');p(13,6,1,1,'#e8a0a0');p(0,6,3,3,'#f4f0e8');
  p(3,11,2,2-L,'#8a7050');p(8,11,2,1+L,'#8a7050');p(4,9,5,2,'#c8b08a')}
 else if(k==='garung'){[c,x]=mkCv(14,14);p(3,5,8,5,'#c8501e');p(4,9,6,2,'#8a3a18');p(9,2,3,4,'#e8a030');p(10,0,2,2,'#e82020');p(12,3,2,1,'#e8c040');p(10,3,1,1,'#1a1010');p(11,5,1,2,'#e82020');
  p(0,1,4,3,'#1a4a3a');p(0,2,2,5,'#2a6a4a');p(1,0,2,2,'#2a6a4a');p(5,6,4,2,'#e8802a');p(5,11,1,3-L,'#d8a040');p(8,11,1,2+L,'#d8a040')}
 else if(k==='vit'){[c,x]=mkCv(15,12);p(2,5,9,5,'#8a6a4a');p(3,9,7,1,'#6a5038');p(4,6,5,2,'#a8886a');p(10,1,3,5,'#2a6a3a');p(10,5,3,1,'#f4f0e8');p(13,3,2,2,'#e8b030');p(11,2,1,1,'#1a1010');p(1,5,2,2,'#5a4030');p(5,7,4,1,'#3a5aa8');
  p(5,10,1,2-L,'#e8a030');p(8,10,1,1+L,'#e8a030')}
 else if(k==='nai'){[c,x]=mkCv(22,22);p(4,10,12,6,'#b8783a');p(5,9,10,1,'#c8884a');p(5,15,10,1,'#e8d0a8');for(const[a,b]of[[6,11],[9,12],[12,11],[8,10],[11,13]])p(a,b,1,1,'#f4e8d0');
  p(15,5,3,6,'#b8783a');p(16,3,4,4,'#b8783a');p(19,5,2,2,'#2a1a10');p(17,4,1,1,'#1a1010');p(15,2,1,2,'#b8783a');
  p(16,0,1,3,'#8a6a4a');p(14,0,2,1,'#8a6a4a');p(18,0,1,3,'#8a6a4a');p(19,0,2,1,'#8a6a4a');p(3,9,2,2,'#f4f0e8');
  p(5,16,2,5-L,'#8a5a2a');p(8,16,2,4+L,'#8a5a2a');p(12,16,2,5-L,'#8a5a2a');p(14,16,2,4+L,'#8a5a2a')}
 else if(k==='heo'){[c,x]=mkCv(20,15);p(2,4,14,7,'#4a3a2e');p(3,3,11,1,'#5a4a3a');for(let i=3;i<14;i+=2)p(i,2,1,2,'#2a2018');p(13,5,5,5,'#4a3a2e');p(17,7,3,3,'#8a6a5a');p(18,8,1,1,'#2a1a10');
  p(17,9,2,2,'#f4f0e8');p(14,6,1,1,'#e8c040');p(14,3,2,2,'#3a2a20');p(1,5,2,1,'#2a2018');p(3,11,2,4-L,'#2a2018');p(6,11,2,3+L,'#2a2018');p(11,11,2,4-L,'#2a2018');p(14,10,2,3+L,'#2a2018');p(4,9,9,1,'#3a2c22')}
 else if(k==='soi'){[c,x]=mkCv(21,15);p(3,5,12,5,'#7a7a80');p(4,4,10,1,'#8a8a90');p(5,9,8,1,'#c8c8cc');p(14,3,5,5,'#7a7a80');p(18,5,3,2,'#6a6a70');p(20,5,1,1,'#1a1010');p(14,1,2,2,'#5a5a60');p(17,1,1,2,'#5a5a60');
  p(16,4,1,1,'#ffd23f');p(0,4,4,2,'#6a6a70');p(0,3,2,1,'#8a8a90');p(4,10,2,5-L,'#5a5a60');p(7,10,2,4+L,'#5a5a60');p(11,10,2,5-L,'#5a5a60');p(13,10,2,4+L,'#5a5a60')}
 else{[c,x]=mkCv(26,21);p(3,5,17,11,'#3a2a22');p(4,4,14,1,'#4a3a30');p(6,3,8,1,'#4a3a30');p(17,4,7,8,'#3a2a22');p(22,8,4,4,'#8a6a5a');p(24,9,1,1,'#1a1010');p(18,3,2,2,'#2a1e18');p(22,3,2,2,'#2a1e18');
  p(20,6,1,1,'#ffd23f');p(15,10,4,3,'#e8d8b0');p(5,8,10,1,'#4a3a30');p(4,15,3,6-L,'#2a1e18');p(8,15,3,5+L,'#2a1e18');p(14,15,3,6-L,'#2a1e18');p(18,15,3,5+L,'#2a1e18')}
 return BSC[id]=outline(c)}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!m.wild)return;for(const q of G.bst){if(q.hp<=0)continue;D.push([q.y,9,x=>{const fr=q.mv?((q.t*8)|0)%2:0,sp=bstSprite(q.k,fr);
 x.save();x.translate(Math.round(q.x*16),Math.round(q.y*16));x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,1,sp.width*.32,2,0,0,7);x.fill();
 const sc=q.k==='gau'||q.k==='heo'?Math.min(1.25,.9+q.sc*.12):1;const sh=q.ch>.55?Math.sin(q.t*60):0;x.translate(sh,0);x.scale(q.f*sc,sc);if(q.fl>0&&((q.fl*30|0)%2))x.filter='brightness(3)';
 x.drawImage(sp,-sp.width/2,-sp.height+2);x.filter='none';x.restore();
 if(q.hp<q.mx){const w=14,X=q.x*16-w/2,Y=q.y*16-sp.height*sc-4;x.fillStyle='rgba(20,12,6,.7)';x.fillRect(X-1,Y-1,w+2,4);x.fillStyle=BEAST[q.k].calm?'#7fd36a':'#e84a3a';x.fillRect(X,Y,w*q.hp/q.mx,2)}}])}}}

// ---------- biểu tượng ----------
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const I=['thitho','thitga','thitvit','thitnai','thitheo','dathu','longvu','nanhheo','mattong'];if(!I.includes(k))return f(x,k,X,Y,Sz);
 x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);
 if(k==='thitga'){p(3,3,7,7,'#e8a088');p(4,2,5,1,'#f0b8a0');p(4,4,3,3,'#f4c8b0');p(8,9,3,3,'#e8a088');p(10,11,3,2,'#f4f0e8');p(12,10,2,2,'#f4f0e8');p(13,12,2,2,'#f4f0e8');p(3,9,6,1,'#c87860')}
 else if(k.startsWith('thit')){const C={thitho:['#e89890','#f4c0b8','#c87068'],thitvit:['#b84a42','#d87068','#8a2a24'],thitnai:['#a8302a','#c8504a','#7a1a14'],thitheo:['#d8584a','#e8786a','#a83a2e']}[k];
  p(2,4,12,8,C[0]);p(1,5,1,6,C[0]);p(14,5,1,5,C[0]);p(3,3,9,1,C[1]);p(3,5,5,2,C[1]);p(2,11,12,1,C[2]);p(5,7,6,1,'#f4e8e0');p(9,5,1,3,'#f4e8e0');p(4,9,3,1,'#f4e8e0');
  if(k==='thitheo'){p(2,3,12,1,'#f4e8e0');p(2,2,12,1,'#5a3a2a')}if(k==='thitnai'){p(12,6,3,2,'#f4f0e8');p(14,5,2,1,'#f4f0e8')}}
 else if(k==='dathu'){p(2,3,12,10,'#a8783a');p(1,4,1,8,'#a8783a');p(14,4,1,8,'#a8783a');p(3,4,10,8,'#c8985a');p(5,6,6,4,'#b8884a');p(2,3,2,2,'#8a5a2a');p(12,11,2,2,'#8a5a2a');p(1,12,3,1,'#8a5a2a')}
 else if(k==='longvu'){p(7,1,2,12,'#e8e0d0');p(5,2,2,8,'#3a8a6a');p(9,3,2,8,'#2a6a4a');p(4,4,1,5,'#4aa87a');p(11,5,1,5,'#1a5a3a');p(8,13,1,3,'#c8b8a0')}
 else if(k==='nanhheo'){p(3,11,3,3,'#e8d8b0');p(5,9,3,3,'#f4ecd0');p(7,6,3,3,'#f4ecd0');p(9,3,3,3,'#f8f4e8');p(11,1,2,2,'#ffffff');p(4,13,2,1,'#b8a880')}
 else{p(4,5,8,9,'#e8a020');p(3,7,10,6,'#e8a020');p(5,6,2,5,'#ffd870');p(4,3,8,2,'#a8783a');p(5,2,6,1,'#c8985a');p(3,13,10,1,'#b87810');p(8,9,3,2,'#f0c040')}
 x.restore()}}
