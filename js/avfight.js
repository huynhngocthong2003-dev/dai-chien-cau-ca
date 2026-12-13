'use strict';
// ================= NHÀ THÁM HIỂM ĐÁNH QUÁI THẬT + QUÁI ĐÁNH LẠI + THANH MÁU =================
// • Người một mình vẫn đi theo lộ trình chung (mọi máy thấy giống nhau), nhưng được rời lộ trình tối đa AVF_LEASH
//   để lao vào quái gần đó, đánh tới chết rồi quay về lộ trình.
// • Quái bị họ đánh sẽ quay sang đánh họ (nếu người chơi không đứng gần hơn); họ mất máu, máu thấp thì uống bình,
//   gục thì nằm một lúc rồi đứng dậy.
// • Chơi mạng: chỉ máy "chủ quái" gây sát thương thật (máu quái đồng bộ qua ảnh chụp); máy khác chỉ thấy động tác.
// • Thanh máu hiện trên đầu mọi người chơi trực tuyến và mọi nhà thám hiểm.
const AVF={px:null};
const AVF_LEASH=320;
const avfRng=a=>a.c==='archer'?300:a.c==='mage'||a.c==='cleric'?230:0;
const avfAlive=o=>o&&G&&G.av&&G.av.includes(o)&&!o.gone&&!(o.down>0)&&o.st!=='off';
function avfCanHit(f){return !f.mir&&!(typeof MF!=='undefined'&&MF.cli&&typeof mfOn==='function'&&mfOn())}
// máu nhà thám hiểm (0..100): đổi sát thương thật của quái sang % theo máu người chơi cùng cấp vùng
function avfHurt(o,dmg,src){if(!avfAlive(o)||avfNetOn(o))return;const a=AVM[o.id];
 let pct=dmg/Math.max(1,(typeof D!=='undefined'&&D.hp)||100)*100*(a.c==='knight'?.55:a.c==='barb'?.75:1);
 pct=clamp(pct,2,30);o.hp=Math.max(0,o.hp-pct);o.hurtT=G.t;o.fl=.12;
 if(Math.abs(o.x-P.x)<W)num(o.x+rand(-8,8),o.y-86,Math.max(1,Math.round(dmg)),'hurt');
 if(o.hp<=0){o.hp=0;o.down=9;o.atk=o.cast=null;o.vtg=null;if(!avParty.includes(o.id))avSay(o,avPick(AVL.down),1)}}
// quái quay sang đánh người đã đánh nó
{const _h=avHit;avHit=function(o,f,mul,inP){if(f&&!f.dead){if(f.avT!==o)f.acd=Math.min(f.acd||0,.5);f.avT=o;f.avTT=G.t+6}return _h(o,f,mul,inP)}}
{const _fu=fu;fu=function(f,dt){const o=f.avT;
 if(!o||f.dead||f.mir||G.t>f.avTT||!avfAlive(o)||(FOES[f.type]&&FOES[f.type].boss)){if(o&&(f.dead||G.t>f.avTT||!avfAlive(o)))f.avT=null;return _fu(f,dt)}
 // người chơi đứng gần hơn thì quái vẫn nhắm người chơi
 if(!P.dead&&Dd(f,P)<Dd(f,o)-30)return _fu(f,dt);
 const real=P,px=Object.create(real);px.x=o.x;px.y=o.y;px.dead=0;px.inv=0;px.hidden=0;px.atk=null;px.cast=null;px.avo=o;AVF.px=px;P=px;
 try{return _fu(f,dt)}finally{P=real;AVF.px=null}}}
{const _hp=hurtP;hurtP=function(dmg,src){if(AVF.px&&P===AVF.px){avfHurt(AVF.px.avo,dmg,src);return}return _hp(dmg,src)}}
// ---- điều khiển người một mình ----
{const _u=avU;avU=function(dt){
 if(!G||!G.av){return _u(dt)}
 const solo0=G.av.filter(o=>!avParty.includes(o.id));
 const keep=new Map();
 for(const o of solo0){keep.set(o,{hp:o.hp??100,down:o.down||0,atk:o.atk,cast:o.cast,face:o.face});
  // lộ trình chung chạy trên vị trí lộ trình, không tính đoạn lệch khi đánh quái
  if(o.px!=null){o.x=o.px;o.y=o.py}o.acd2=99}
 _u(dt);
 if(!G.av||!G.av.length)return;
 for(const o of G.av){if(avParty.includes(o.id)){avfProj(o);continue}
  const k=keep.get(o);o.px=o.x;o.py=o.y;o.ox=o.ox||0;o.oy=o.oy||0;
  if(k){o.hp=k.hp;o.down=k.down;o.atk=k.atk;o.cast=k.cast}else{o.hp=o.hp??100;o.down=0}
  avfSolo(o,dt,k)}}}
function avfProj(o){if(!avfAlive(o))return;for(const p of G.proj){if(!p.hostile||p.deco||p.life<=0||p.net&&!avfCanHit({}))continue;if(Math.abs(p.x-o.x)<(p.r||10)+14&&Math.abs(p.y-o.y)<26){p.life=0;avfHurt(o,p.dmg||5,p.src)}}}
function avfSolo(o,dt,k){const a=AVM[o.id];if(!a)return;
 if(avfNetOn(o)){avfApply(o,dt);return}
 if(o.down>0){o.down-=dt;o.mv=0;o.x=o.px+o.ox;o.y=o.py+o.oy;if(o.down<=0){o.hp=45;avSay(o,'Sống lại rồi nè!',1);sparkRise(o.x,o.y,'#9effc0',10)}return}
 if(o.leaving){o.vtg=null}
 // hồi máu ngoài giao tranh, uống bình khi máu thấp
 if(G.t-(o.hurtT||-99)>4)o.hp=Math.min(100,o.hp+dt*6);
 o.potT=(o.potT||0)-dt;if(o.hp<(o.potH||32)&&o.potT<=0){o.potT=rand(16,24);o.hp=Math.min(100,o.hp+45);if(Math.abs(o.x-P.x)<W){num(o.x,o.y-96,'+'+45+'%','heal');sparkRise(o.x,o.y,'#ff7a9a',8)}if(Math.random()<.4)avSay(o,'Uống bình máu cái đã…')}
 // tìm quái gần lộ trình
 const home={x:o.px,y:o.py};let f=o.vtg;
 if(f&&(f.dead||f.hp<=0||Dd(f,home)>(o.leash||AVF_LEASH)+120||(!f.mir&&f.pT>G.t-6&&f.avT!==o)))f=o.vtg=null;
 o.scan=(o.scan||0)-dt;
 if(!f&&!o.leaving&&o.scan<=0){o.scan=rand(.4,.9);
  const L=avFoesNear(home,o.leash||AVF_LEASH,1).filter(g=>!G.av.some(q=>q!==o&&q.vtg===g)&&!(Dd(g,P)<170&&!P.dead));
  f=o.vtg=L.sort((x,y)=>(Dd(x,o)-(o.pref&&o.pref(x)||0))-(Dd(y,o)-(o.pref&&o.pref(y)||0)))[0]||null}
 // muốn đứng ở đâu (lệch so với lộ trình)
 let gx=0,gy=0,stop=4;
 if(f){const r=avfRng(a);const side=Math.sign(o.x-f.x)||1;gx=f.x+side*(r||(46+f.r*.45))-o.px;gy=f.y+((o.seed|0)%3-1)*10-o.py;stop=r?40:10}
 const lim=f?(o.leash||AVF_LEASH)+60:0;gx=clamp(gx,-lim,lim);gy=clamp(gy,-180,180);
 const ex=gx-o.ox,ey=gy-o.oy,l=Math.hypot(ex,ey);let moved=0;
 const inR=f&&Dd(f,o)<(a.c==='archer'?340:a.c==='mage'||a.c==='cleric'?270:70+f.r*.5);
 const go=inR&&!o.ofw?false:o.ofw?l>stop:l>stop+(f?36:60);o.ofw=go;
 if(go){const sp=f?240:215,s=Math.min(l,sp*dt);o.ox+=ex/l*s;o.oy+=ey/l*s;moved=1;if(Math.abs(ex)>2)o.face=Math.sign(ex)}
 o.x=o.px+o.ox;o.y=clamp(o.py+o.oy,TOP+8,BOT-8);
 if(moved){o.mv=1;o.walk+=dt}
 else if(k&&o.mv===0&&k.face)o.face=k.face;
 // đánh
 o.acd3=(o.acd3??rand(.2,.8))-dt;o.scd3=(o.scd3??rand(3,8))-dt;
 if(f&&!f.dead){const d=Dd(f,o),far=a.c==='archer'?380:a.c==='mage'||a.c==='cleric'?300:84+f.r*.6;o.face=Math.sign(f.x-o.x)||o.face;
  if(d<far&&o.acd3<=0){o.acd3=rand(.8,1.15);o.atk={p0:0,t0:G.t,st:(o.ast=(o.ast||0)+1)%3};o.aseq=((o.aseq||0)+1)%1000;let mul=1;
   if(o.scd3<=0&&a.c!=='cleric'){o.scd3=rand(6,9);mul=2;try{avFx(o,f)}catch(e){}}
   if(a.c==='archer'||a.c==='mage'){if(Math.abs(o.x-P.x)<W)try{fx('boom',f.x,f.y,{r:26,col:CLASSES[a.c].col||'#fff',d:.25})}catch(e){}}
   if(avfCanHit(f))try{avHit(o,f,mul,false)}catch(e){}else{f.avT=o;f.avTT=G.t+6;if(Math.abs(f.x-P.x)<W)sparks(f.x,f.y-34,CLASSES[a.c].col||'#fff',3)}
   if(f.dead){o.vtg=null;if(Math.random()<.12)avSay(o,avPick(['Xong một con!','Dễ ợt!','Thêm con nữa nè','Ăn exp ngon lành']))}}}
 // máy khác (không làm chủ quái): quái đang vung đòn sát bên thì coi như trúng
 if(f&&!avfCanHit(f)&&f.atkT>0&&!f._avfH&&Dd(f,o)<(FOES[f.type].rng||60)+30){f._avfH=1;avfHurt(o,(FOES[f.type].dmg||8)*(f.elite?1.5:1),f)}
 if(f&&f.atkT<=0)f._avfH=0;
 avfProj(o)}
// ---- thanh máu ----
function avfBar(c,x,y,pct,mate){const w=46;c.fillStyle='rgba(10,6,18,.82)';c.fillRect(x-w/2-1,y-1,w+2,7);
 c.fillStyle=pct>50?(mate?'#5fe37a':'#4fd06a'):pct>25?'#ffc24a':'#ff5a5a';c.fillRect(x-w/2,y,w*clamp(pct,0,100)/100,5)}
{const _d=avDraw;avDraw=function(c,o){_d(c,o);if(!AVM[o.id]||o.st==='off'||avParty.includes(o.id))return;
 c.save();c.globalAlpha=o.down>0?.5:1;avfBar(c,o.x,o.y+(o.z||0)-113,o.hp??100,0);c.restore()}}
if(typeof mpDraw==='function'){const _d=mpDraw;mpDraw=function(c,o){_d(c,o);if(!o||!o.c)return;const mate=MP.party&&o.pt===MP.party.id;if(mate)return;
 const seat=o.r&&!o.d?14:0;c.save();c.globalAlpha=o.d?.5:1;avfBar(c,o.x,o.y-113-(seat?20:0),o.d?0:(o.h??100),0);c.restore()}}

// ---- đồng bộ: máy "chủ quái" quyết định máu, vị trí lệch và đòn đánh của nhà thám hiểm; máy khác chép theo ----
// → mọi người trong cùng vùng thấy cùng một thanh máu, cùng chỗ đứng, cùng lúc gục/đứng dậy.
const avfCli=()=>typeof MF!=='undefined'&&typeof mfOn==='function'&&mfOn()&&!!MF.cli;
const avfNetOn=o=>avfCli()&&o.netT&&performance.now()-o.netT<2500;
let avfSendT=0;
function avfSend(){if(avfCli()||typeof mfOn!=='function'||!mfOn()||!MP.ch||!G||!G.av)return;const now=performance.now();if(document.hidden||now-(MF.simT||0)>600)return;if(now-avfSendT<400)return;avfSendT=now;
 const L=G.av.filter(o=>!avParty.includes(o.id)&&!o.gone).map(o=>[o.id,Math.round(o.hp??100),Math.round((o.down||0)*10),Math.round(o.ox||0),Math.round(o.oy||0),o.aseq||0,o.face>0?1:-1,(o.vtg&&o.vtg.nid)||'']);
 if(!L.length)return;MP.ch.send({type:'broadcast',event:'avh',payload:{id:MP.pid,r:REG.id,L}}).catch(()=>{})}
function avfRecv(q){if(!q||!avfCli()||q.id!==MF.host||q.r!==REG.id||!Array.isArray(q.L)||!G||!G.av)return;const now=performance.now();
 for(const a of q.L.slice(0,12)){if(!Array.isArray(a)||typeof a[0]!=='string')continue;const o=G.av.find(x=>x.id===a[0]&&!avParty.includes(x.id));if(!o)continue;
  o.nhp=clamp(+a[1]||0,0,100);o.ndown=clamp(+a[2]||0,0,200)/10;o.nox=clamp(+a[3]||0,-500,500);o.noy=clamp(+a[4]||0,-300,300);o.nface=a[6]>0?1:-1;o.nt=String(a[7]||'').slice(0,40);
  const sq=+a[5]||0;if(o.netT&&sq!==o.naseq){o.atk={p0:0,t0:G.t,st:(o.ast=(o.ast||0)+1)%3};const f=o.nt&&G.foes.find(g=>g.nid===o.nt&&!g.dead);if(f&&Math.abs(f.x-P.x)<W)sparks(f.x,f.y-34,CLASSES[AVM[o.id].c].col||'#fff',3)}o.naseq=sq;
  if(o.down>0&&o.ndown<=0)sparkRise(o.x,o.y,'#9effc0',10);
  if((o.hp??100)-o.nhp>1.5&&o.ndown<=0&&Math.abs(o.x-P.x)<W)num(o.x+rand(-8,8),o.y-86,'-'+Math.round((o.hp??100)-o.nhp)+'%','hurt');
  o.netT=now}}
function avfApply(o,dt){const ex=(o.nox??0)-(o.ox||0),ey=(o.noy??0)-(o.oy||0),l=Math.hypot(ex,ey);
 // đi tới chỗ máy chủ báo với tốc độ chạy bình thường (không trôi lơ lửng); lệch quá xa thì đặt thẳng
 if(l>420){o.ox=o.nox;o.oy=o.noy}else if(l>3){const s=Math.min(l,250*dt);o.ox=(o.ox||0)+ex/l*s;o.oy=(o.oy||0)+ey/l*s}
 const ox=o.x;o.x=o.px+o.ox;o.y=clamp(o.py+o.oy,TOP+8,BOT-8);
 o.hp=o.nhp??o.hp;const wasDown=o.down>0;o.down=o.ndown||0;if(o.down>0){o.atk=null;o.mv=0}
 if(!wasDown&&o.down>0)avSay(o,avPick(AVL.down),1);
 if(Math.abs(o.x-ox)>.5&&o.down<=0){o.mv=1;o.walk+=dt;o.face=Math.sign(o.x-ox)}else if(o.nt){o.face=o.nface}}
{const _u=avU;avU=function(dt){_u(dt);try{avfSend()}catch(e){}}}
// ---- bước chân khớp tốc độ thật: nhịp chân tính theo quãng đường đã đi (như người chơi: 215px ứng với 1 nhịp) ----
{const _u=avU;avU=function(dt){const L=G&&G.av?G.av.map(o=>[o,o.x,o.y,o.walk||0]):[];_u(dt);if(!G||!G.av)return;
 for(const [o,x0,y0,w0] of L){if(!G.av.includes(o))continue;const d=Math.hypot(o.x-x0,(o.y-y0)*1.47);
  if(d>.25&&d<80&&!(o.down>0)){o.walk=w0+d/215;o.mv=1}else{o.walk=w0;o.mv=0}}}}
