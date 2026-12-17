'use strict';
// ================= THÚ NUÔI ĐỒNG HÀNH =================
// Chó con Anh Khoa cho (khi đã thân), hoặc sói thuần hóa (đánh yếu rồi cho ăn thịt). Đi theo khắp nơi, giúp cắn thú ở Miền Hoang.
const PETK={cho:{n:'Mực',dmg:5},soi:{n:'Xám',dmg:9}};
const PE={x:0,y:0,map:'',dir:0,f:1,walk:0,t:0,cd:0,sit:0,tg:null};
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S){S.pet=S.pet||null;PE.map=''}return r}});
GOALS.push({k:'pet',n:'Có một chú chó hoặc sói đi theo',t:s=>!!s.pet},{k:'petlove',n:'Thú nuôi thương bạn hết mực (10 tim)',t:s=>s.pet&&s.pet.love>=1000});
const ptHearts=()=>S.pet?Math.floor(S.pet.love/100):0;
function ptGet(k){S.pet={k,n:PETK[k].n,love:k==='soi'?100:200,d:-1,fd:-1};PE.map='';toast((k==='soi'?'Sói Xám':'Chó Mực')+' sẽ đi theo bạn!','lv');sfx('lv')}

// ---- di chuyển theo người chơi, giúp cắn thú
// ---- ở nhà: quanh quẩn trước cửa, giữ nhà ban đêm
function ptSpot(){const f=G.maps.farm,d=typeof homeDoor==='function'&&homeDoor();let x=d?d.x+2.2:8.5,y=d?d.y+1.6:9.2;
 if(f&&blocked(f,x,y))for(let r=1;r<6;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)if(!blocked(f,x+dx,y+dy)){return[x+dx,y+dy]}return[x,y]}
const ptGuard=()=>!!(S&&S.pet&&S.pet.home);
function ptHome(dt){const f=G.maps.farm;if(!f)return;PE.t+=dt;if(PE.map!=='farm'){const[x,y]=ptSpot();PE.map='farm';PE.x=x;PE.y=y;PE.tg=null;PE.hx=x;PE.hy=y;PE.wt=0}
 if(S.map!=='farm')return;PE.wt=(PE.wt||0)-dt;const pd=Math.hypot(S.px-PE.x,S.py-PE.y);
 if(pd<3.5){PE.gx=S.px+(S.px<PE.x?1.1:-1.1);PE.gy=S.py+.2}else if(PE.wt<=0||PE.gx==null){PE.wt=3+Math.random()*4;PE.gx=PE.hx+(Math.random()*5-2.5);PE.gy=PE.hy+(Math.random()*3-1)}
 const dx=PE.gx-PE.x,dy=PE.gy-PE.y,l=Math.hypot(dx,dy);
 if(l>.4&&!(pd<1.3)){const s=Math.min(l,(pd<3.5?3.2:1.6)*dt),nx=PE.x+dx/l*s,ny=PE.y+dy/l*s;let mv=0;if(!blocked(f,nx,PE.y)){PE.x=nx;mv=1}if(!blocked(f,PE.x,ny)){PE.y=ny;mv=1}
  if(!mv)PE.wt=0,PE.gx=null;PE.walk+=dt;PE.sit=0;if(Math.abs(dx)>.05)PE.f=dx<0?-1:1}else{PE.walk=0;PE.sit+=dt;if(pd<3.5)PE.f=S.px<PE.x?-1:1}}
// ---- lệnh: đi theo / ngồi đây / ở nhà giữ vườn
function ptCmd(c){const P=S.pet;if(!P)return;const m=curMap();delete P.st;
 if(c==='home'){P.home=1;PE.map='';toast(S.map==='farm'?P.n+' nằm trước cửa giữ nhà.':P.n+' chạy về nhà giữ vườn.')}
 else if(c==='stay'){if(S.map==='hang'||!m){toast(P.n+' không vào hang được.');return}P.home=0;
  if(PE.map!==S.map||Math.hypot(PE.x-S.px,PE.y-S.py)>9){PE.map=S.map;PE.x=S.px+(S.dir===2?1:-1);PE.y=S.py+.3}P.st={map:S.map,x:PE.x,y:PE.y};PE.tg=null;PE.walk=0;toast(P.n+' ngồi yên chờ bạn.')}
 else{P.home=0;if(PE.map!==S.map)PE.map='';toast(P.n+' mừng quýnh, chạy theo bạn.')}sfx('chick')}
const ptMode=()=>!S.pet?'':S.pet.home?'home':S.pet.st?'stay':'go';
PANELS.pet=()=>{const P=S.pet;if(!P)return['Thú nuôi','<p class="dim">Chưa có thú nuôi.</p>'];const md=ptMode(),hs=ptHearts();
 const B=[['go','Đi theo'],['stay','Ngồi đây'],['home','Ở nhà giữ vườn']].map(([k,n])=>`<button class="sb${md===k?'':' alt'}" data-ptc="${k}">${n}</button>`).join('');
 return['Thú nuôi',`<p><b>${esc(P.n)}</b> · ${hs} tim${P.fd===S.days?' · đã no':''}</p><div class="row c">${B}</div>`]};
$('#pn').addEventListener('click',e=>{const t=e.target.closest('[data-ptc]');if(!t||PN!=='pet')return;ptCmd(t.dataset.ptc);ui.close()});
UIICON.pet=x=>{const s=ptSprite(S&&S.pet?S.pet.k:'cho',0);x.imageSmoothingEnabled=false;x.drawImage(s,(32-s.width*1.5)/2,(32-s.height*1.5)/2+2,s.width*1.5,s.height*1.5)};
{const f=buildHud;buildHud=function(){f();$('#hbtn').insertAdjacentHTML('beforeend',`<button class="wb" data-o="pet" id="petb" title="Thú nuôi" hidden>${img('pet')}</button>`)}}
{const f=update;update=function(dt){f(dt);const b=$('#petb');if(b){const h=!(S&&S.pet);if(b.hidden!==h){b.hidden=h;if(!h){delete ICO.pet;b.innerHTML=img('pet')}}}}}
function ptStay(dt){const P=S.pet,st=P.st;if(S.map!==st.map){if(PE.map!==st.map){PE.map=st.map;PE.x=st.x;PE.y=st.y}return}
 if(PE.map!==st.map){PE.map=st.map;PE.x=st.x;PE.y=st.y}PE.t+=dt;PE.walk=0;PE.sit+=dt;if(Math.hypot(S.px-PE.x,S.py-PE.y)<4)PE.f=S.px<PE.x?-1:1}
function ptU(dt){if(!S.pet||mode!=='play')return;if(S.pet.home)return ptHome(dt);if(S.pet.st)return ptStay(dt);const m=curMap();if(!m)return;const here=S.map!=='hang';
 if(!here){PE.map='';return}if(PE.map!==S.map||Math.hypot(PE.x-S.px,PE.y-S.py)>9){PE.map=S.map;PE.x=S.px-.8;PE.y=S.py+.3;PE.tg=null}
 PE.t+=dt;PE.cd-=dt;let gx=S.px+(S.dir===2?1.25:-1.25),gy=S.py+.25,sp=S.pet.k==='soi'?4.4:4;
 if(m.wild&&G.bst){if(PE.tg&&(PE.tg.hp<=0||!G.bst.includes(PE.tg)||Math.hypot(PE.tg.x-S.px,PE.tg.y-S.py)>7))PE.tg=null;
  if(!PE.tg){let bd=6;for(const q of G.bst){if(q.hp<=0||!(q.mad>0||!BEAST[q.k].calm&&Math.hypot(q.x-S.px,q.y-S.py)<3))continue;const d=Math.hypot(q.x-PE.x,q.y-PE.y);if(d<bd){bd=d;PE.tg=q}}}
  if(PE.tg){gx=PE.tg.x;gy=PE.tg.y;sp*=1.25;if(Math.hypot(gx-PE.x,gy-PE.y)<.9&&PE.cd<=0){PE.cd=1;const d=PETK[S.pet.k].dmg+Math.floor(S.pet.love/150);bstHit(PE.tg,d);sfx('hit');PE.f=gx<PE.x?-1:1}}}
 const dx=gx-PE.x,dy=gy-PE.y,l=Math.hypot(dx,dy);
 if(l>(PE.tg?.7:1.1)){const s=Math.min(l,sp*dt*(l>3?1.6:1)),nx=PE.x+dx/l*s,ny=PE.y+dy/l*s;if(!blocked(m,nx,PE.y)||l>4)PE.x=nx;if(!blocked(m,PE.x,ny)||l>4)PE.y=ny;PE.walk+=dt;PE.sit=0;if(Math.abs(dx)>.05)PE.f=dx<0?-1:1}
 else{PE.walk=0;PE.sit+=dt}}
{const f=update;update=function(dt){f(dt);if(S&&!G.pause)ptU(dt)}}

// ---- vuốt ve, cho ăn, thuần hóa sói
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const it=selItem(),I=it&&ITEMS[it.id];const[dx,dy]=DIRV[S.dir],hx=S.px+dx*.8,hy=S.py-.2+dy*.8;
 if(S.pet&&PE.map===S.map&&Math.hypot(PE.x-hx,PE.y-hy)<1){const P=S.pet;G.fx.push({k:'heart',x:PE.x,y:PE.y-.8,t:0,d:1});sfx('chick');
  if(I&&I.t==='meat'){if(P.fd===S.days){toast(P.n+' no rồi, mai cho ăn tiếp.');return}takeItem(it.id,1);P.fd=S.days;P.love=Math.min(1000,P.love+30);toast(P.n+' ăn ngon lành.');return}
  if(P.d!==S.days){P.d=S.days;P.love=Math.min(1000,P.love+15);toast(P.n+' vẫy đuôi mừng rỡ · '+ptHearts()+' tim');if(!S.petTip){S.petTip=1;setTimeout(()=>toast('Nút hình '+P.n+' ở góc trên: cho đi theo, ngồi đây hay ở nhà.'),1600)}}else ui.open('pet');return}
 if(I&&I.t==='meat'&&S.map==='hoang'&&G.bstRole!=='peer'){const q=G.bst.find(q=>q.k==='soi'&&q.hp>0&&Math.hypot(q.x-hx,q.y-.3-hy)<1.2);
  if(q){if(S.pet){toast('Bạn đã có thú nuôi rồi.');return}if(q.hp>q.mx*.35){toast('Sói còn hung lắm, đánh cho nó yếu bớt đã.');return}
   takeItem(it.id,1);if(Math.random()<.5){toast('Sói gầm gừ, giật miếng thịt rồi bỏ chạy.');q.hp=0;return}q.hp=0;G.bst=G.bst.filter(o=>o!==q);ptGet('soi');S.pet.love=100;PE.map=S.map;PE.x=q.x;PE.y=q.y;return}}
 return f()}}
// Anh Khoa cho chó con khi đã thân (3 tim) từ ngày thứ 3
{const f=talkNpc;talkNpc=function(n){if(n.k==='anhkhoa'&&!S.pet&&(S.petAsk==null||S.days-S.petAsk>=7)&&hearts('anhkhoa')>=3&&S.days>=3&&S.rel.anhkhoa.talk!==S.days){S.petAsk=S.days;S.rel.anhkhoa.talk=S.days;S.rel.anhkhoa.pts+=10;
  G.dlgAfter=()=>ui.confirm('Nhận nuôi chó con Mực?',()=>ptGet('cho'));return ui.say('anhkhoa',['Nè, con chó nhà tui mới đẻ một bầy, đen thui, lanh lắm.','Bạn ở vườn một mình, nuôi một con cho vui nha? Nó còn biết giữ nhà, đi rừng cắn thú nữa.'],'happy')}return f(n)}}

// ---- vẽ
const PTC={};
function ptSprite(k,fr){const id=k+fr;if(PTC[id])return PTC[id];const[c,x]=mkCv(18,14);const p=(a,b,w,h,cl)=>P(x,a,b,w,h,cl);
 const C=k==='soi'?['#7a7a80','#8e8e94','#c8c8cc','#5a5a60']:['#2a2420','#3e3630','#5a4e44','#1a1410'];
 if(fr===2){p(4,5,9,6,C[0]);p(4,4,8,1,C[1]);p(11,1,5,5,C[0]);p(15,3,3,2,C[3]);p(17,3,1,1,'#1a1010');p(11,0,2,2,C[3]);p(14,0,1,2,C[3]);p(13,2,1,1,k==='soi'?'#ffd23f':'#e8e0d0');p(5,11,3,2,C[3]);p(10,10,2,3,C[3]);p(1,8,4,2,C[1]);p(12,7,3,2,k==='soi'?C[2]:'#c8402a')}
 else{const L=fr?1:0;p(3,4,11,5,C[0]);p(4,3,9,1,C[1]);p(5,8,7,1,C[2]);p(12,1,5,5,C[0]);p(16,3,2,2,C[3]);p(17,3,1,1,'#1a1010');p(12,0,2,2,C[3]);p(15,0,1,2,C[3]);p(14,2,1,1,k==='soi'?'#ffd23f':'#e8e0d0');
  p(0,2,4,2,C[1]);p(0,1,1,1,C[1]);p(4,9,2,5-L,C[3]);p(7,9,2,4+L,C[3]);p(10,9,2,5-L,C[3]);p(12,9,2,4+L,C[3]);if(k==='cho')p(12,5,3,1,'#c8402a')}
 return PTC[id]=outline(c)}
function ptDraw(x,k,X,Y,f,fr){const s=ptSprite(k,fr);x.save();x.translate(Math.round(X),Math.round(Y));x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,1,5,1.8,0,0,7);x.fill();x.scale(f,1);x.drawImage(s,-s.width/2,-s.height+2);x.restore()}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(S.pet&&PE.map===m.id){const fr=PE.walk>0?((PE.t*9)|0)%2:PE.sit>1.5?2:0;D.push([PE.y,9,x=>{ptDraw(x,S.pet.k,PE.x*16,PE.y*16,PE.f,fr);}])}
 if(m.wild&&typeof NET!=='undefined'&&NET.on)for(const id in NET.peers){const P=NET.peers[id];if(P.map==='hoang'&&P.pt&&PETK[P.pt[2]])D.push([P.pt[1],9,x=>ptDraw(x,P.pt[2],P.pt[0]*16,P.pt[1]*16,P.pt[3]||1,P.mv?((G.t*9)|0)%2:0)])}}}
