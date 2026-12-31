'use strict';
// ================= TRÒ CHƠI: hồ sơ, chuyến lặn, thợ lặn, sinh vật, công cụ =================
// Chủ phòng (hoặc máy chơi một mình) là nơi duy nhất mô phỏng sinh vật và quyết định bắt được / mở rương.
// Mọi máy gửi yêu cầu qua hostReq(); một mình thì hostReq() xử lý ngay tại máy.
const SAVE_KEY='dd_save1';
let S=null;            // hồ sơ lưu lâu dài
let D=null;            // thợ lặn của mình trong chuyến hiện tại
const G={t:0,cam:{x:0,y:0},proj:[],fx:[],guide:null,guideT:0,ping:[],pingT:0,scanT:0,scanId:null,holdT:0,holdK:null,sess:1,sessSt:null,warn:{},lastHurt:0,msgT:0};

function newProfile(){return{v:1,name:'Thợ lặn',money:500,eq:{tank:0,suit:0,fins:0,gun:0,net:0},codex:{},miss:{},aq:{},xp:0,best:0,exp:[],chests:{},oys:{},sold:0,st:{chest:0},bag:[],col:0,seed:20261228,opt:{left:0}}}
function load(){try{const s=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');if(s&&s.v===1){S=Object.assign(newProfile(),s);S.aq=S.aq||{};S.eq=Object.assign(newProfile().eq,s.eq);return}}catch(e){}S=newProfile()}
function save(){try{S.bag=D?D.bag:S.bag;localStorage.setItem(SAVE_KEY,JSON.stringify(S))}catch(e){}}
const eqv=k=>EQUIP[k].lv[S.eq[k]];
const lvOf=xp=>{let l=1;while(xp>=Math.round(100*Math.pow(l,1.5)))xp-=Math.round(100*Math.pow(l,1.5)),l++;return l};
function gainXp(n){const l0=lvOf(S.xp);S.xp+=n;if(lvOf(S.xp)>l0){toast('Lên cấp thợ lặn '+lvOf(S.xp)+'!','lv');sfx('lv')}}
const cdx=k=>S.codex[k]||(S.codex[k]={seen:0,scan:0,caught:0});
const isNight=()=>((Date.now()/1000)%DAY_LEN)/DAY_LEN>NIGHT_FROM;
const bagW=()=>D.bag.reduce((a,b)=>a+itemW(b.k)*b.n,0);
function bagAdd(k,n=1){const it=D.bag.find(b=>b.k===k);if(it)it.n+=n;else D.bag.push({k,n})}
function missAdd(t,k,n=1){dailyAdd(t,k,n);for(const M of MISS){const st=S.miss[M.id]||(S.miss[M.id]={p:0});if(st.done||M.t!==t)continue;if(M.z&&t==='depth'&&W.zone!==M.z)continue;
 if(t==='depth'){st.p=Math.max(st.p,n|0)}else if(t==='scan'&&M.k==='all'){st.p=Object.values(S.codex).filter(c=>c.scan>0).length}
 else{const ok=M.k==null||M.k===k||(Array.isArray(M.k)&&M.k.includes(k));if(!ok)continue;st.p+=n}
 if(st.p>=M.n){st.done=1;toast('Xong nhiệm vụ: '+M.n0+'. Về căn cứ nhận thưởng.','lv')}}}

// ---------- chuyến lặn ----------
function startDive(seed,sess,zone){zone=ZONES[zone]&&!ZONES[zone].soon?zone:'reef';G.zone=zone;genWorld(zone==='reef'?seed:(seed^strSeed(zone))>>>0,zone);genLoose(sess);G.sess=sess;G.sessSt={opened:{},oys:{},loose:{},hatch:{}};
 D={x:13*T,y:WL*T+6,vx:0,vy:0,o2:eqv('tank').v,hp:eqv('suit').hp,dir:1,tool:'net',bag:D?D.bag:(S.bag||[]),state:'swim',land:0,downT:0,cd:0,fr:0,ft:0,act:null,actT:0};
 G.hall=null;W.cr=[];W.nextId=1;if(isHost())popInit();G.proj=[];G.fx=[];G.guide=null;
 W.expTotal=0;W.expSet=new Set(S.seed===seed&&zone==='reef'?S.exp:[]);G.curWarn=0;G.zbest=0;G.tagC=null;p2Place();for(let y=WL;y<W.h;y+=4)for(let x=0;x<W.w;x+=4)if(W.at(x,y)===0)W.expTotal++}
const atSurface=()=>D.y<WL*T+10;
const STAND=20;function gTop(px){const tx=clamp(Math.floor(px/T),0,W.w-1);let y=0;while(y<W.h&&!SOLID[W.at(tx,y)])y++;y*=T;return onPier(px)&&y>PIER_Y?PIER_Y:y}
// cầu tàu ở căn cứ (vẽ ở render.js drawBase): mặt ván đứng được, x 160..394
const PIER_Y=WL*T-5,onPier=px=>W.zone==='reef'&&px>=160&&px<394;
const atBase=()=>atSurface()&&D.x<24*T;
function playerUpdate(dt){if(G.hall){D.vx=D.vy=0;return}if(D.state==='down'){D.downT-=dt;D.vx*=.9;D.vy=lerp(D.vy,-12,dt);moveBody(D,dt);if(D.downT<=0)faintReturn();return}
 const sp=eqv('fins').v,ax=IN.x*sp,ay=IN.y*sp;
 D.vx=lerp(D.vx,ax,Math.min(1,dt*4));D.vy=lerp(D.vy,ay,Math.min(1,dt*4));
 if(Math.abs(IN.x)<.05&&Math.abs(IN.y)<.05)D.vy=lerp(D.vy,Math.sin(G.t*1.6)*4,dt*2);  // lơ lửng
 if(IN.x>.1)D.dir=1;else if(IN.x<-.1)D.dir=-1;
 if(D.land){const ws=46,nx=D.x+IN.x*ws*dt,g2=gTop(nx+Math.sign(IN.x)*4);D.vx=IN.x*ws;D.vy=0;
  if(g2>=D.y+STAND-T*1.05&&nx>T+6)D.x=nx;else D.vx=0;
  const g=gTop(D.x);let dropX=null;if(onPier(D.x)&&IN.y>.55&&g<=WL*T+4){for(let o=0;o<=80;o+=4){if(!solidAt(D.x+o,WL*T+8)&&!solidAt(D.x+o,WL*T+16)){dropX=D.x+o;break}}}
  if(g>WL*T+4||dropX!=null){D.land=0;if(dropX!=null)D.x=dropX;D.y=WL*T+(g>WL*T+4?2:6);D.vy=30;sfx('splash')}else D.y=g-STAND}
 else{if(solidAt(D.x,D.y))unstick(D);moveBody(D,dt);if(D.y<WL*T+2){D.y=WL*T+2;if(D.vy<0)D.vy=0}
  if(W.air)for(const a of W.air)if(D.x>a.x0&&D.x<a.x1&&D.y<a.y+2&&D.y>a.top){D.y=a.y+2;if(D.vy<0)D.vy=0}
  if(D.y<WL*T+12&&Math.abs(IN.x)>.3){const ah=D.x+Math.sign(IN.x)*9,g=gTop(ah);if(g<=WL*T+4&&g>=WL*T-T*1.3&&(!onPier(D.x)||IN.x<0)){D.land=1;D.x=ah;D.y=g-STAND;D.vy=0}}}
 const cu=current();if(cu.s===2&&!atSurface()){const ox=cu.v*dt;if(!solidAt(D.x+ox+Math.sign(ox)*6,D.y))D.x=clamp(D.x+ox,T+6,(W.w-1)*T-6)}
 if(cu.s===1&&G.curWarn<2&&!G.curW){G.curW=1;G.curWarn++;toast('Hải lưu sắp tới!')}else if(cu.s!==1)G.curW=0;
 const mv=Math.hypot(D.vx,D.vy);D.ft+=dt*(1.5+mv/22);D.fr=(D.ft|0)%4;
 // oxy
 const dep=depthM(D.y),tank=eqv('tank').v,hpM=eqv('suit').hp;
 const pk=inAir(D.x,D.y);if(pk&&!G.pkMsg){G.pkMsg=1;toast('Túi khí! Nạp lại oxy.','lv')}if(!pk)G.pkMsg=0;
 if(atSurface()||pk){D.o2=Math.min(tank,D.o2+40*dt);D.hp=Math.min(hpM,D.hp+8*dt);G.warn={}}
 else{const R=1+mv/sp*.35+dep*.006,mk=S.meal&&S.meal.t>0?S.meal.r:1;if(mk<1){S.meal.t-=dt;if(S.meal.t<=0){S.meal=null;toast('Hết no. Oxy tụt như thường.')}}D.o2-=R*dt*mk*(typeof newsO2==='function'?newsO2():1);const f=D.o2/tank;for(const w of[.5,.25,.1])if(f<w&&!G.warn[w]){G.warn[w]=1;toast('Oxy còn '+Math.round(w*100)+'%'+(w<=.1?'! Lên ngay!':''),'bad');sfx('warn')}}
 // áp suất
 const mx=eqv('suit').v;if(dep>mx){D.hp-=(dep-mx)*1.2*dt;if(!G.warn.p){G.warn.p=1;toast('Quá sâu cho bộ đồ lặn ('+mx+' m)! Áp suất đang ép.','bad');sfx('warn')}}else if(dep<mx-2)G.warn.p=0;
 if(dep>S.best){S.best=Math.floor(dep);missAdd('depth',null,S.best)}if(W.zone!=='reef'&&dep>=(G.zbest||0)+1){G.zbest=Math.floor(dep);missAdd('depth',null,G.zbest)}
 // khám phá
 const ek=((D.x/T/4)|0)+','+((D.y/T/4)|0);if(!W.expSet.has(ek)){W.expSet.add(ek);if(S.seed===W.seed&&W.zone==='reef')S.exp.push(ek)}
 if(D.o2<=0||D.hp<=0){D.o2=Math.max(0,D.o2);goDown()}
 D.cd=Math.max(0,D.cd-dt)}
function moveBody(b,dt){const r=5;const tx=b.x+b.vx*dt;if(!solidAt(tx+Math.sign(b.vx)*r,b.y-r+1)&&!solidAt(tx+Math.sign(b.vx)*r,b.y+r-1))b.x=tx;else b.vx=0;
 const ty=b.y+b.vy*dt;if(!solidAt(b.x-r+1,ty+Math.sign(b.vy)*r)&&!solidAt(b.x+r-1,ty+Math.sign(b.vy)*r))b.y=ty;else b.vy=0;
 b.x=clamp(b.x,T+6,(W.w-1)*T-6)}
function goDown(){if(D.state==='down')return;D.state='down';const mates=netMates();D.downT=mates?20:2.5;sfx('hurt');
 toast(mates?'Bạn ngất! Đồng đội có 20 giây để tới cứu.':'Bạn ngất đi...','bad');netEv({a:'down'})}
function faintReturn(){G.hall=null;const lost=[];for(const b of D.bag){const n=Math.floor(b.n/2+(Math.random()<.5&&b.n%2?1:0));if(n>0){b.n-=n;lost.push(n+' '+itemInfo(b.k).n)}}D.bag=D.bag.filter(b=>b.n>0);
 D.state='swim';D.land=0;D.x=13*T;D.y=WL*T+6;D.vx=D.vy=0;D.o2=eqv('tank').v;D.hp=eqv('suit').hp;G.warn={};
 toast('Được đưa về mặt nước.'+(lost.length?' Mất: '+lost.slice(0,3).join(', ')+'.':''),'bad');netEv({a:'up'});save()}
function revive(by){if(D.state!=='down')return;D.state='swim';D.o2=Math.max(D.o2,eqv('tank').v*.3);D.hp=Math.max(D.hp,eqv('suit').hp*.3);G.warn={};toast((by||'Đồng đội')+' đã cứu bạn!','lv');sfx('lv');netEv({a:'up'})}

// ---------- sinh vật (chỉ chủ phòng chạy AI) ----------
function popInit(){const r=rng(W.seed+G.sess*31);for(const k of CREK){if(zoneOf(k)!==W.zone)continue;const C=CREA[k];if(C.season!=null&&(C.season!==seasonNow()||r()>.4)){G.sessSt.rareGone=1;continue}const groups=C.big||C.rare?1:C.ai==='school'?4:C.ai==='shy'?2:3;for(let g=0;g<groups;g++)spawnGroup(k,r)}}
function spawnGroup(k,r=Math.random){const C=CREA[k],floor=['hide','walker','burrow','ambush','static'].includes(C.ai);let pt=null;
 if(C.ai==='cling'&&W.kelp.length){const L=W.kelp.filter(q=>{const d=q.y/T-WL;return d-q.len*.5>=C.d[0]-4&&d-q.len*.5<=C.d[1]});if(L.length){const q=L[(r()*L.length)|0],u=.25+r()*.4;pt=[q.x+2,q.y-q.len*T*u];}}
 if(k==='cahe'){const A=W.deco.filter(d=>d.k==='anem');if(A.length){const a=A[(r()*A.length)|0];pt=[a.x*T+8,a.y*T-6]}}
 if(!pt)pt=spawnPoint(r,C.d[0],Math.min(C.d[1],W.h-WL-3),floor);if(!pt)return;
 const n=C.ai==='school'?C.cnt:1,lead=W.nextId;
 for(let i=0;i<n;i++)W.cr.push({id:W.nextId++,k,x:pt[0]+(i?(r()-.5)*20:0),y:pt[1]+(i?(r()-.5)*12:0),vx:0,vy:0,dir:r()<.5?-1:1,st:C.hp,stun:0,s:'idle',t:r()*3,hx:pt[0],hy:pt[1],lead:i?lead:0,cd:0,fr:0})}
function nearestDiver(x,y){let b=null,bd=1e9;for(const p of allDivers()){if(p.state==='down')continue;const d=dist(x,y,p.x,p.y);if(d<bd){bd=d;b=p}}return[b,bd]}
function crMove(c,dt,tx,ty,sp){const dx=tx-c.x,dy=ty-c.y,l=Math.hypot(dx,dy)||1;c.vx=lerp(c.vx,dx/l*sp,Math.min(1,dt*3));c.vy=lerp(c.vy,dy/l*sp,Math.min(1,dt*3))}
function crUpdate(dt){const night=isNight();
 for(const c of W.cr){const C=CREA[c.k];c.t-=dt;c.cd=Math.max(0,c.cd-dt);c.fr=((G.t*(4+Math.hypot(c.vx,c.vy)/10)+c.id)|0)%2;
  if(c.stun>0){c.stun-=dt;c.vx*=.9;c.vy=lerp(c.vy,6,dt);if(c.stun<=0){c.st=Math.max(1,C.hp*.5);c.s='flee';c.t=3}crStep(c,dt);continue}
  const[p,pd0]=nearestDiver(c.x,c.y),pd=pd0*(1+.7*(G.murk||0));const sp=C.sp;  // nước đục: cá nhận ra thợ lặn muộn hơn
  const flee=()=>{if(!p)return;crMove(c,dt,c.x+(c.x-p.x)*3,c.y+(c.y-p.y)*2,sp*1.7)};
  const wander=(rx,ry)=>{if(c.t<=0||c.tx==null){c.tx=c.hx+(Math.random()-.5)*rx*2;c.ty=c.hy+(Math.random()-.5)*ry*2;c.t=2+Math.random()*3}crMove(c,dt,c.tx,c.ty,sp*.5)};
  switch(C.ai){
   case'school':{const L=c.lead&&W.cr.find(q=>q.id===c.lead);if(L&&L.k===c.k){crMove(c,dt,L.x-L.dir*8+Math.sin(c.id)*8,L.y+Math.cos(c.id*1.7)*7,sp*1.2);break}
    if(p&&pd<55){c.s='flee';flee();if(c.k==='cahe'&&pd<30){c.hide=1.5}}else{c.s='idle';wander(50,16)}break}
   case'shy':wander(120,30);break;
   case'cling':{const fast=p&&pd<46&&Math.hypot(p.vx||0,p.vy||0)>40;if(fast&&!(c.hide>0)){c.hide=2.5}c.vx=Math.sin(G.t*.8+c.id)*3;c.vy=(c.hy+Math.sin(G.t*.6+c.id)*3-c.y)*1.5;c.x=lerp(c.x,c.hx+Math.sin(G.t*.5+c.id)*3,dt);c.s=c.hide>0?'in':'idle';break}
   case'camo':if(p&&pd<32&&c.st>0){c.s='flee';flee();if(!c.inked){c.inked=1;fxInk(c.x,c.y)}}else if(c.s==='flee'&&p&&pd<100)flee();else{c.inked=0;c.s='hide';wander(70,20)}break;
   case'static':c.vx=c.vy=0;break;
   case'giant':{if(c.tagged&&c.t>0&&p){c.s='flee';crMove(c,dt,c.x+(c.x-p.x)*3,c.y-10,sp*2.2);break}
    c.gt=(c.gt??6)-dt;if(c.gt<=0&&c.s!=='bite'){c.s='bite';c.gt=1.1;for(const q of W.cr)if(q!==c&&CREA[q.k].sz===1&&dist(q.x,q.y,c.x+c.dir*26,c.y)<50){q.vx+=(c.x+c.dir*26-q.x)*2;q.vy+=(c.y-q.y)*2}}else if(c.s==='bite'&&c.gt<=0){c.s='idle';c.gt=6+Math.random()*4}
    if(c.s!=='bite')wander(140,26);else{c.vx*=.95;c.vy*=.95}
    const sc=c.scn?Object.keys(c.scn).filter(id=>G.t-c.scn[id]<.45):[];if(!c.tagged){if(sc.length){c.tagP=(c.tagP||0)+dt/(6/(1+(sc.length-1)*2/3));if(c.tagP>=1){c.tagP=1;c.tagged=1;c.t=4;hostEv({a:'tagged',cid:c.id,k:c.k,ids:sc,names:sc.map(id=>id===myId()?S.name:(NT.peers[id]||{}).name||'?')})}}else c.tagP=Math.max(0,(c.tagP||0)-dt/12)}break}
   case'guard':if(p&&pd<52){c.s='guard';c.dir=p.x>c.x?1:-1;crMove(c,dt,p.x,p.y,sp*(pd>22?.7:.1))}else{c.s='idle';wander(50,14)}break;
   case'patrol':if(p&&pd<(C.night?70:55)&&c.st>0){c.s='flee';flee();if(C.ink&&!c.inked){c.inked=1;fxInk(c.x,c.y)}}else{c.s='idle';c.inked=0;wander(80,24)}break;
   case'hide':if(c.s==='buried'){c.vx*=.8;c.vy*=.8;if(C.zap&&p&&pd<26&&c.cd<=0){c.cd=2;hurtDiver(p,C.dmg,C.n);fxZap(c.x,c.y)}if(p&&pd<32){c.s='flee';c.t=2}}else if(c.s==='flee'){flee();if(c.t<=0){c.s='settle';c.t=5}}else{wander(60,6);c.vy+=20*dt;if(c.t<=0){c.s='buried';c.t=999}}break;
   case'burrow':if(p&&pd<42){c.s='in';c.vx=c.vy=0;c.x=lerp(c.x,c.hx,dt*8);c.y=lerp(c.y,c.hy,dt*8)}else{c.s='out';if(c.t<=0){c.tx=c.hx+(Math.random()-.5)*50;c.ty=c.hy-Math.random()*8;c.t=1.5+Math.random()*2}crMove(c,dt,c.tx??c.hx,c.ty??c.hy,sp)}break;
   case'walker':c.vy+=40*dt;if(c.t<=0){c.dir=Math.random()<.5?-1:1;c.t=2+Math.random()*3}c.vx=c.dir*sp;if(Math.abs(c.x-c.hx)>60)c.dir=Math.sign(c.hx-c.x);break;
   case'drift':c.vx=Math.sin(G.t*.3+c.id)*C.sp;c.vy=Math.sin(G.t*.9+c.id*2)*C.sp*.8+(c.y>c.hy+30?-6:c.y<c.hy-30?6:0);break;
   case'puff':if(p&&pd<40){c.s='puff';c.t=4}if(c.s==='puff'){c.vx*=.9;c.vy*=.9;if(c.t<=0)c.s='idle'}else wander(50,16);break;
   case'ambush':if(c.k==='bachtuoc'){if(p&&pd<34){c.s='flee';flee();if(!c.inked){c.inked=1;fxInk(c.x,c.y)}}else if(c.s==='flee'&&pd<90)flee();else{c.s='hide';c.inked=0;crMove(c,dt,c.hx,c.hy,sp*.4)}}
    else{if(p&&pd<38&&c.cd<=0&&c.st>0){c.s='lunge';c.t=.5;c.cd=2.2}if(c.s==='lunge'&&p){crMove(c,dt,p.x,p.y,sp*2.2);if(c.t<=0)c.s='back'}else{c.s=c.s==='back'&&dist(c.x,c.y,c.hx,c.hy)>4?'back':'hide';crMove(c,dt,c.hx,c.hy,sp*.6)}}break;
   case'predator':case'apex':{const ag=C.ai==='apex'?120:90;if(p&&pd<ag&&c.st>C.hp*.35){c.s='chase';crMove(c,dt,p.x,p.y,sp*(c.cd>0?.6:1.25))}else if(c.st<=C.hp*.35&&p&&pd<140){c.s='flee';flee()}else{c.s='idle';wander(C.ai==='apex'?200:110,40)}break}}
  if(c.hide>0)c.hide-=dt;
  // cắn / chích khi chạm thợ lặn
  if(C.dmg&&p&&c.cd<=0&&pd<(C.len*.5+6)&&(C.ai!=='puff'||c.s==='puff')&&!(C.ai==='hide'&&c.s==='buried')){c.cd=C.ai==='apex'?2.5:1.6;hurtDiver(p,C.dmg,C.n)}
  crStep(c,dt)}
 // sinh lại cho đủ số, sinh vật đêm rút khi trời sáng
 G.popT=(G.popT||0)-dt;if(G.popT<=0){G.popT=4;for(const k of CREK){const C=CREA[k];if(C.big&&G.sessSt.bigGone&&G.sessSt.bigGone[k])continue;if(C.rare&&(C.season!==seasonNow()||G.sessSt.rareGone))continue;const want=C.big||C.rare?1:(C.ai==='school'?4*C.cnt:C.ai==='shy'?2:3);const have=W.cr.filter(c=>c.k===k).length;
  if(zoneOf(k)!==W.zone)continue;if(C.night&&!night){W.cr=W.cr.filter(c=>c.k!==k||onScreen(c.x,c.y));continue}if(have<want&&Math.random()<.35)spawnGroup(k)}}}
function crStep(c,dt){const C=CREA[c.k],cu=current();const cv=cu.s===2&&C.sz===1&&C.ai!=='static'&&C.ai!=='cling'?cu.v*.7:0;const nx=c.x+(c.vx+cv)*dt,ny=c.y+c.vy*dt;if(!solidAt(nx,c.y)&&nx>T*2&&nx<(W.w-2)*T)c.x=nx;else{c.vx=-c.vx*.5;c.tx=null}
 if(!solidAt(c.x,ny)&&ny>WL*T+6)c.y=ny;else{c.vy=-c.vy*.3;c.ty=null}if(Math.abs(c.vx)>3)c.dir=c.vx>0?1:-1}
function hurtDiver(p,dmg,src){if(p===D){if(D.state==='down')return;D.hp-=dmg;G.lastHurt=G.t;sfx('hurt');toast((src||'Sinh vật')+' tấn công! -'+dmg+' máu','bad');D.vx-=D.dir*60}else netSend('hurt',{to:p.id,d:dmg,s:src})}
function fxZap(x,y){for(let i=0;i<8;i++)G.fx.push({k:'zap',x,y,vx:(Math.random()-.5)*90,vy:(Math.random()-.5)*60,t:0,d:.35})}
function fxInk(x,y){for(let i=0;i<14;i++)G.fx.push({k:'ink',x,y,vx:(Math.random()-.5)*50,vy:(Math.random()-.5)*50,t:0,d:1.6+Math.random()})}
// lỡ kẹt trong đá/cát: đẩy ra chỗ nước gần nhất
function unstick(b){for(let r=4;r<=96;r+=4)for(let k=0;k<16;k++){const a=k/16*Math.PI*2,nx=b.x+Math.cos(a)*r,ny=Math.max(WL*T+2,b.y+Math.sin(a)*r);if(!solidAt(nx,ny)&&!solidAt(nx,ny+5)){b.x=nx;b.y=ny;b.vx=b.vy=0;return}}}
function crStunHit(c,dmg){const C=CREA[c.k];c.st-=dmg;c.s='flee';c.t=2;if(c.st<=0&&c.stun<=0){c.stun=C.big?9:6;c.st=0}}

// ---------- yêu cầu tới chủ phòng ----------
// a: catch | hit | chest | oys | loose | rescue. Chủ phòng trả kết quả bằng hostEv() (một mình thì áp dụng ngay).
function hostReq(a,o){if(isHost())return hostHandle(a,o,myId(),{x:D.x,y:D.y,name:S.name});netSend('req',Object.assign({a,px:Math.round(D.x),py:Math.round(D.y)},o))}
function hostHandle(a,o,from,pos){const ss=G.sessSt;if(!pos)return;
 if(a==='hit'){const c=W.cr.find(q=>q.id===o.cid);if(c&&dist(c.x,c.y,pos.x,pos.y)<200)crStunHit(c,clamp(+o.d||0,0,80));return}
 if(a==='tag'){const c=W.cr.find(q=>q.id===o.cid);if(!c||c.tagged||!CREA[c.k].tag||dist(c.x,c.y,pos.x,pos.y)>110)return;(c.scn||(c.scn={}))[from]=G.t;return}
 if(a==='catch'){const i=W.cr.findIndex(q=>q.id===o.cid);if(i<0)return hostEv({a:'nocatch',to:from,r:'Con vật đã thoát.'});const c=W.cr[i],C=CREA[c.k];
  if(dist(c.x,c.y,pos.x,pos.y)>(from===myId()?70:115))return hostEv({a:'nocatch',to:from,r:'Xa quá.'});
  if((o.sz|0)<C.sz)return hostEv({a:'nocatch',to:from,r:'Cần lưới cấp cao hơn để bắt '+C.n+'.'});
  if(C.hp>0&&c.stun<=0)return hostEv({a:'nocatch',to:from,r:C.n+' còn khỏe, bắn lao gây mê trước.'});
  if(c.hide>0||c.s==='in')return hostEv({a:'nocatch',to:from,r:C.n+' đã lẩn vào chỗ nấp.'});
  if(C.ai==='puff'&&c.s==='puff'&&c.stun<=0)return hostEv({a:'nocatch',to:from,r:'Cá nóc đang phồng gai, đợi nó xẹp.'});
  W.cr.splice(i,1);if(C.big)(ss.bigGone||(ss.bigGone={}))[c.k]=1;if(C.rare)ss.rareGone=1;return hostEv({a:'caught',to:from,k:c.k,cid:c.id,by:pos.name,x:c.x,y:c.y})}
 if(a==='hatch'){const q=W.hatch&&W.hatch.find(z=>z.id===o.id);if(!q||ss.hatch[q.id]||dist(q.cx,q.cy,pos.x,pos.y)>48)return;ss.hatch[q.id]=1;return hostEv({a:'hatch',id:q.id,to:from,by:pos.name})}
 if(a==='chest'){const ch=W.chests.find(q=>q.id===o.id);if(!ch||ss.opened[ch.id]||chestShut(ch.id)||dist(ch.x*T+8,ch.y*T+8,pos.x,pos.y)>48)return;ss.opened[ch.id]=1;
  const d=ch.y-WL,r=rng(W.seed+G.sess*13+strSeed(ch.id)),cand=TREK.filter(k=>TRES[k].src==='chest'&&tzone(k)===W.zone&&d>=TRES[k].d);for(let i=0;i<4;i++)r();
  const loot=ch.cap?['hopchau']:[cand[Math.floor(r()*cand.length)]||'labandong'];if(r()<.6)loot.push(W.zone==='kelp'?'xautien':W.zone==='cave'?'manhgom':W.zone==='wreck'?'xubac':W.zone==='jelly'?'ngocsang':W.zone==='abyss'?'thienthach':'xuvang');if(ch.wreck&&r()<.5)loot.push(cand[Math.floor(r()*cand.length)]);
  return hostEv({a:'chest',id:ch.id,to:from,by:pos.name,loot})}
 if(a==='oys'){const q=W.oys.find(z=>z.id===o.id);if(!q||ss.oys[q.id]||oysShut(q.id)||dist(q.x*T+8,q.y*T+8,pos.x,pos.y)>40)return;ss.oys[q.id]=1;
  return hostEv({a:'oys',id:q.id,to:from,k:Math.random()<.15?'ngocden':'ngoctrai'})}
 if(a==='loose'){const l=W.loose.find(z=>z.id===o.id);if(!l||ss.loose[l.id]||dist(l.x,l.y,pos.x,pos.y)>36)return;ss.loose[l.id]=1;return hostEv({a:'loose',id:l.id,to:from,k:l.k})}}
function hostEv(e){if(netOn())netSend('ev',e);applyEv(e)}
function applyEv(e){const mine=e.to===myId(),ss=G.sessSt;
 if(e.a==='caught'){W.cr=W.cr.filter(c=>c.id!==e.cid);fxCatch(e.x,e.y);if(!mine){toast(e.by+' bắt được '+CREA[e.k].n+'!');return}
  bagAdd(e.k);const c=cdx(e.k);c.caught++;c.seen=1;missAdd('catch',e.k);gainXp(CREA[e.k].big?120:10+CREA[e.k].sz*6);toast('Bắt được '+CREA[e.k].n+'!','lv');sfx('catch');save()}
 else if(e.a==='nocatch'){if(mine){toast(e.r);sfx('no')}}
 else if(e.a==='tagged'){const c=W.cr.find(q=>q.id===e.cid);if(c){c.tagged=1;c.tagP=1}fxCatch(c?c.x:D.x,c?c.y:D.y);const ids=e.ids||[];const tk=e.k||(c&&c.k)||'camukl';if(!ids.includes(myId())){toast((e.names||[]).join(', ')+' đã gắn thẻ '+CREA[tk].n+'!');return}
  const cd=cdx(tk),first=!cd.tag;cd.tag=(cd.tag||0)+1;cd.seen=1;cd.scan=3;const r=first?({bachtuockl:1800,suabom:2000,mucthan:2500}[tk]||1500):300;S.money+=r;S.badge=S.badge||{};S.badge[tk]=1;missAdd('tag',tk);gainXp(first?200:40);
  toast((first?'Gắn thẻ thành công! Huy hiệu '+CREA[tk].n+', +':'Gắn thẻ lại, +')+fmt(r)+' vàng.'+(ids.length>1?' Cùng '+(ids.length-1)+' bạn.':''),'lv');sfx('coin');save()}
 else if(e.a==='hatch'){openHatch(e.id);sfx('chest');if(!mine){toast(e.by+' đã cạy một cửa sập.');return}missAdd('hatch');gainXp(15);toast('Cửa sập đã mở!','lv');save()}
 else if(e.a==='chest'){ss.opened[e.id]=1;if(!netOn()||mine)S.chests[e.id]=Date.now();if(!mine){toast(e.by+' mở được rương kho báu!');return}
  for(const k of e.loot)bagAdd(k);S.st.chest++;missAdd('treasure','chest');for(const k of e.loot)missAdd('treasure',k);gainXp(30);toast('Rương có: '+e.loot.map(k=>TRES[k].n).join(', '),'lv');sfx('chest');save()}
 else if(e.a==='oys'){ss.oys[e.id]=1;S.oys[e.id]=Date.now();if(!mine)return;bagAdd(e.k);missAdd('treasure',e.k);gainXp(12);toast('Con trai có '+TRES[e.k].n+'!','lv');sfx('chest');save()}
 else if(e.a==='loose'){ss.loose[e.id]=1;if(!mine)return;bagAdd(e.k);missAdd('treasure',e.k);gainXp(6);toast('Nhặt được '+TRES[e.k].n+'.');sfx('pick');save()}}
const chestShut=id=>!netOn()&&S.chests[id]&&Date.now()-S.chests[id]<30*60000;   // rương đóng lại sau 30 phút
const oysShut=id=>!netOn()&&S.oys[id]&&Date.now()-S.oys[id]<5*60000;          // ngọc trai mọc lại sau 5 phút
function fxCatch(x,y){for(let i=0;i<10;i++)G.fx.push({k:'spark',x,y,vx:(Math.random()-.5)*60,vy:(Math.random()-.5)*60,t:0,d:.6})}

// ---------- hành động của thợ lặn ----------
// Nút Bắt: gần rương / con trai / đồ rơi / đồng đội ngất thì tương tác, không thì dùng công cụ đang cầm.
function nearInteract(){const px=D.x,py=D.y,ss=G.sessSt;
 for(const p of netPeersArr())if(p.state==='down'&&dist(p.x,p.y,px,py)<26)return{k:'rescue',p};
 if(W.hatch)for(const q of W.hatch)if(!ss.hatch[q.id]&&dist(q.cx,q.cy,px,py)<30)return{k:'hatch',o:q};
 for(const ch of W.chests)if(!ss.opened[ch.id]&&!chestShut(ch.id)&&dist(ch.x*T+8,ch.y*T+10,px,py)<26)return{k:'chest',o:ch};
 for(const q of W.oys)if(!ss.oys[q.id]&&!oysShut(q.id)&&dist(q.x*T+8,q.y*T+12,px,py)<22)return{k:'oys',o:q};
 for(const l of W.loose)if(!ss.loose[l.id]&&dist(l.x,l.y,px,py)<20)return{k:'loose',o:l};return null}
// ---- sảnh căn cứ: vào nhà, đi tới từng quầy ----
const HALL={w:430,door:46,st:[{x:28,k:'door',lb:'Ra',n:'Cửa ra'},{x:84,k:'sell',lb:'Bán',tab:0,n:'Quầy thu mua'},{x:150,k:'up',lb:'Nâng cấp',tab:1,n:'Xưởng thiết bị'},{x:208,k:'miss',lb:'Nhiệm vụ',tab:2,n:'Bảng nhiệm vụ'},{x:260,k:'book',lb:'Sổ tay',tab:3,n:'Kệ sổ tay'},{x:330,k:'aq',lb:'Hồ cá',tab:5,n:'Bể cá trưng bày'},{x:398,k:'map',lb:'Ra khơi',tab:4,n:'Hải đồ'}]};
const atDoor=()=>D.land&&W.zone==='reef'&&Math.abs(D.x-HALL.door)<14;
function hallNear(){if(!G.hall)return null;let b=null;for(const s of HALL.st){const d=Math.abs(s.x-G.hall.x);if(d<24&&(!b||d<Math.abs(b.x-G.hall.x)))b=s}return b}
function enterHall(){G.hall={x:40,y:4,vx:0,vy:0,dir:1};D.vx=D.vy=0;sfx('ui')}
function exitHall(){G.hall=null;D.land=1;D.x=HALL.door;D.dir=1;sfx('ui')}
function hallUpdate(dt){const h=G.hall;h.vx=lerp(h.vx,IN.x*52,Math.min(1,dt*10));h.x=clamp(h.x+h.vx*dt,14,HALL.w-14);h.vy=lerp(h.vy||0,IN.y*36,Math.min(1,dt*10));h.y=clamp((h.y||0)+h.vy*dt,2,50);if(IN.x>.1)h.dir=1;else if(IN.x<-.1)h.dir=-1;
 D.o2=eqv('tank').v;D.hp=eqv('suit').hp;
 if(IN.tap.catch){const s=hallNear();if(s){if(s.k==='door')exitHall();else ui.open('base',s.tab)}}
 if(IN.tap.surface)ui.open('base');if(IN.tap.bag)ui.open('bag')}
function actLabel(){if(!D||D.state==='down')return'...';if(G.hall){const s=hallNear();return s?s.lb:'...'}if(atDoor())return'Vào';if(atBase()&&W.zone!=='reef')return'Ghe';const n=nearInteract();if(n)return{rescue:'Cứu',chest:'Mở',oys:'Cạy',hatch:'Cạy',loose:'Nhặt'}[n.k];return D.tool==='net'?'Lưới':'Bắn'}
function actionUpdate(dt){if(D.state==='down'){G.holdT=0;return}
 if(G.hall){hallUpdate(dt);return}
 if(IN.tap.catch&&atDoor()){enterHall();return}
 if(IN.tap.catch&&atBase()&&W.zone!=='reef'){ui.open('base');return}
 if(IN.tap.tool){D.tool=D.tool==='net'?'gun':'net';toast(D.tool==='net'?'Cầm lưới: bắt sinh vật đã bị gây mê hoặc cá nhỏ.':'Cầm súng lao gây mê: bắn cho sinh vật ngất.');sfx('ui')}
 const n=nearInteract();
 // giữ nút để mở rương, cạy trai, cứu đồng đội
 if(n&&IN.hold.catch){const need=n.k==='loose'?0:n.k==='hatch'?1.6:n.k==='rescue'?1.4:n.k==='chest'?.9:.6;if(G.holdK!==n.k){G.holdK=n.k;G.holdT=0}G.holdT+=dt;D.act='collect';
  if(G.holdT>=need){G.holdT=0;G.holdK=null;IN.hold.catch=0;const W2=n.o;
   if(n.k==='rescue'){D.o2-=eqv('tank').v*.15;netSend('rescue',{to:n.p.id,by:S.name});toast('Đã chia oxy cứu '+n.p.name+'.','lv');gainXp(25)}
   else if(n.k==='hatch')hostReq('hatch',{id:W2.id});
   else{const add=n.k==='chest'?3:1;if(bagW()+add>eqv('net').v+bagX()+(typeof boatCap==='function'?boatCap():0)){toast('Túi đầy! Về căn cứ bán bớt.','bad');sfx('no');return}hostReq(n.k,{id:W2.id})}}
  return}
 G.holdT=0;G.holdK=null;
 if(IN.tap.catch&&D.cd<=0){if(D.tool==='gun'){const g=eqv('gun');D.cd=g.cd;D.act='attack';D.actT=.25;const AV=IN.aimShot,mvA=!AV&&Math.hypot(IN.x,IN.y)>.25&&!D.land,an=AV?Math.atan2(AV[1],AV[0]):mvA?Math.atan2(IN.y,IN.x):(D.dir>0?0:Math.PI);if(AV&&Math.abs(AV[0])>.1)D.dir=AV[0]>0?1:-1;if(mvA&&Math.abs(IN.x)>.1)D.dir=IN.x>0?1:-1;
  const ca=Math.cos(an),sa=Math.sin(an);D.aimA=an;G.proj.push({x:D.x+ca*10,y:D.y+(D.land?-4:1)+sa*10,vx:ca*280+D.vx*.3,vy:sa*280+D.vy*.3,t:0,own:1,dmg:g.v});sfx('shoot')}
  else{D.cd=.6;D.act='catch';D.actT=.35;sfx('net');const c=frontCreature(46);G.fx.push({k:'net',x:D.x+D.dir*22,y:D.y,t:0,d:.35,dir:D.dir});
   if(c){const C=CREA[c.k];if(bagW()+C.w>eqv('net').v+bagX()+(typeof boatCap==='function'?boatCap():0)){toast('Túi đầy! Về căn cứ bán bớt.','bad');return}hostReq('catch',{cid:c.id,sz:eqv('net').sz})}}}
 // quét: giữ nút Quét gần sinh vật
 if(IN.hold.scan){const mvS=Math.hypot(IN.x,IN.y)>.25;D.scanA=mvS?Math.atan2(IN.y,IN.x):(D.dir>0?0:Math.PI);if(mvS&&Math.abs(IN.x)>.1)D.dir=IN.x>0?1:-1;const c=frontCreature(80,1,D.scanA);if(IN.tap.scan){G.pingT=4;G.ping=[...W.chests.filter(q=>!G.sessSt.opened[q.id]&&!chestShut(q.id)),...W.oys.filter(q=>!G.sessSt.oys[q.id]&&!oysShut(q.id))].map(q=>[q.x*T+8,q.y*T+8]).concat(W.loose.filter(l=>!G.sessSt.loose[l.id]).map(l=>[l.x,l.y])).filter(([x,y])=>dist(x,y,D.x,D.y)<190);sfx('scan')}
  D.act='scan';if(c&&CREA[c.k].tag){G.scanId=null;G.tagC=c.tagged?null:c;cdx(c.k).seen=1;G.tagT=(G.tagT||0)-dt;if(G.tagT<=0&&!c.tagged){G.tagT=.2;hostReq('tag',{cid:c.id})}}else if(c){G.tagC=null;if(G.scanId!==c.id){G.scanId=c.id;G.scanT=0}G.scanT+=dt;if(G.scanT>=1.1){G.scanT=0;G.scanId=null;IN.hold.scan=0;const cd=cdx(c.k);cd.seen=1;
   if(cd.scan<3){cd.scan++;gainXp(15+CREA[c.k].sz*10);toast('Quét '+CREA[c.k].n+' ('+cd.scan+'/3): '+(cd.scan===3?CREA[c.k].tip:'giá bán '+fmt(CREA[c.k].price||0)+' vàng'),'lv')}else toast(CREA[c.k].n+': đã nghiên cứu đủ.');
   missAdd('scan',c.k);missAdd('scan','all');sfx('lv');save()}}else{G.scanT=0;G.scanId=null;G.tagC=null}}else{G.scanT=0;G.scanId=null;G.tagC=null;if(D.act==='scan')D.act=null}
 if(D.actT>0){D.actT-=dt;if(D.actT<=0&&D.act!=='scan')D.act=null}else if(D.act==='collect')D.act=null
 // đường về
 if(IN.tap.surface){if(atBase()){ui.open('base');return}const p=pathToSurface(D.x,D.y);if(p){G.guide=p;G.guideT=14;toast(atSurface()?'Bơi sang trái về căn cứ.':'Theo vệt sáng để lên mặt nước.')}else toast('Không tìm được đường lên!','bad')}
 if(IN.tap.bag)ui.open('bag')}
function frontCreature(r,any,ang){let b=null,bd=1e9;for(const c of W.cr){const dx=c.x-D.x,dy=c.y-D.y,d=Math.hypot(dx,dy)-(CREA[c.k].big&&any?CREA[c.k].len*.4:0);if(d>r)continue;if(!any&&dx*D.dir<-6)continue;
  let s=d-(dx*D.dir>0?10:0);if(ang!=null){let da=Math.abs(Math.atan2(dy,dx)-ang);if(da>Math.PI)da=Math.PI*2-da;if(da>.6&&d>18)continue;s=d+da*40}if(s<bd){bd=s;b=c}}
 if(b)cdx(b.k).seen=1;return b}
function projUpdate(dt){for(const q of G.proj){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(solidAt(q.x,q.y)||q.t>.55){q.dead=1;continue}
 for(const c of W.cr){const C=CREA[c.k];if(Math.abs(c.x-q.x)<C.len*.5+3&&Math.abs(c.y-q.y)<8){q.dead=1;if(q.own){hostReq('hit',{cid:c.id,d:q.dmg});sfx('hit')}break}}}
 G.proj=G.proj.filter(q=>!q.dead)}
function fxUpdate(dt){for(const f of G.fx){f.t+=dt;if(f.vx!=null){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.96;f.vy*=.96}if(f.k==='bub')f.vy-=10*dt}G.fx=G.fx.filter(f=>f.t<f.d&&!(f.k==='bub'&&f.y<WL*T));
 G.bubT=(G.bubT||0)-dt;if(G.bubT<=0&&!atSurface()){G.bubT=.5+Math.random()*.6;G.fx.push({k:'bub',x:D.x+D.dir*8,y:D.y-4,vx:(Math.random()-.5)*6,vy:-18,t:0,d:6})}
 for(const d of W.deco)if(d.k==='vent'&&Math.random()<dt*1.2&&onScreen(d.x*T,d.y*T))G.fx.push({k:'bub',x:d.x*T+8+(Math.random()-.5)*4,y:d.y*T-2,vx:0,vy:-22,t:0,d:5});
 const cu=current();if(cu.s&&Math.random()<dt*(cu.s===2?40:14)){const L=G.cam.x-VW/2,Tp=Math.max(WL*T+8,G.cam.y-VH/2);if(cu.s===2||Math.random()<.5)G.fx.push({k:'cur',x:cu.dir>0?L-10+Math.random()*VW*.5:L+VW*.5+Math.random()*VW*.5,y:Tp+Math.random()*VH,vx:cu.dir*(cu.s===2?160:70),vy:0,t:0,d:1,l:6+Math.random()*10|0});else G.fx.push({k:'sand',x:L+Math.random()*VW,y:Tp+VH*(.5+Math.random()*.5),vx:cu.dir*50,vy:-8,t:0,d:1.2})}
 if(G.guideT>0){G.guideT-=dt;if(G.guideT<=0||atSurface())G.guide=atSurface()&&G.guideT>0?G.guide:null}if(G.pingT>0)G.pingT-=dt}
const onScreen=(x,y)=>Math.abs(x-G.cam.x)<(VW/2+40)&&Math.abs(y-G.cam.y)<(VH/2+40);

// ---------- bán, nâng cấp, nhiệm vụ ----------
const priceOf=k=>Math.round(((itemInfo(k)||{}).price||0)*(typeof newsPrice==='function'?newsPrice(k):1)*(typeof boatPr==='function'?boatPr(k):1)*(typeof vilPr==='function'?vilPr(k):1));
function sellAll(){if(!D.bag.length){toast('Túi trống.');return}let v=0;for(const b of D.bag)v+=priceOf(b.k)*b.n;D.bag=[];S.sold+=v;missAdd('sell',null,v);
 const share=netShare(v);S.money+=share;toast('Bán được '+fmt(v)+' vàng'+(share!==v?' (chia đều, phần bạn '+fmt(share)+')':'')+'.','lv');sfx('coin');save()}
function toAq(k){if(!CREA[k])return;const it=D.bag.find(b=>b.k===k);if(!it)return;S.aq[k]=(S.aq[k]||0)+it.n;D.bag=D.bag.filter(b=>b!==it);toast('Đã thả '+it.n+' '+CREA[k].n+' vào hồ.','lv');sfx('catch');save()}
function sellAq(k){if(!S.aq[k])return;S.aq[k]--;if(!S.aq[k])delete S.aq[k];const v=priceOf(k);S.money+=v;toast('Bán 1 '+CREA[k].n+' trong hồ: '+fmt(v)+' vàng.','lv');sfx('coin');save()}
function upgrade(k){const L=EQUIP[k].lv,n=S.eq[k]+1;if(n>=L.length)return;if(S.money<L[n].p){toast('Chưa đủ vàng.','bad');sfx('no');return}
 S.money-=L[n].p;S.eq[k]=n;if(k==='tank')D.o2=L[n].v;if(k==='suit')D.hp=L[n].hp;toast(EQUIP[k].n+' lên cấp '+(n+1)+'!','lv');sfx('lv');save()}
function claimMiss(id){const M=MISS.find(m=>m.id===id),st=S.miss[id];if(!M||!st||!st.done||st.claimed)return;st.claimed=1;S.money+=M.r;gainXp(M.r/5|0);toast('Nhận '+fmt(M.r)+' vàng.','lv');sfx('coin');save()}
