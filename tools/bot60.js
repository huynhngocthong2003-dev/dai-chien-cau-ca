// Chạy thử tự động: bot tự lặn N lượt, ghi số liệu từng lượt
const {chromium}=require('playwright');const fs=require('fs');const N=+process.argv[2]||60;
(async()=>{const b=await chromium.launch();const E=[];const p=await (await b.newContext({viewport:{width:844,height:390}})).newPage();p.on('pageerror',e=>E.push(e.message));
await p.addInitScript(()=>{localStorage.setItem('dd_intro','1')});await p.goto('file:///home/user/deep-diver/index.html');await p.waitForTimeout(800);await p.click('[data-t=go]');await p.waitForTimeout(300);
await p.evaluate(()=>{window.requestAnimationFrame=()=>0;window.toast=()=>{};window.sfx=()=>{};
 window.BOT={dives:[],errs:[]};
 window.step=(dt)=>{G.t+=dt;playerUpdate(dt);actionUpdate(dt);if(isHost())crUpdate(dt);projUpdate(dt);fxUpdate(dt);inputEnd()};
 window.oneDive=()=>{const R={zone:W.zone,m0:S.money,t:0,catch:0,scan:0,chest:0,faint:0,stuck:0,maxDep:0,timeout:0,nan:0};
  const c0=Object.values(S.codex).reduce((a,c)=>a+c.caught,0),s0=Object.values(S.codex).reduce((a,c)=>a+c.scan,0),ch0=S.st.chest||0;
  const dt=1/30;let mode='dive',stuckT=0,lx=D.x,ly=D.y,wander=0,wa=0,tgt=null,path=null,pi=0,left=0;
  const go=(x,y)=>{const dx=x-D.x,dy=y-D.y,l=Math.hypot(dx,dy)||1;IN.x=dx/l;IN.y=dy/l};
  // rời mặt nước
  D.land=0;D.state='swim';
  while(R.t<420){R.t+=dt;IN.tap={};IN.hold.catch=0;IN.hold.scan=0;
   const tank=eqv('tank').v,cap=eqv('net').v,dep=depthM(D.y);R.maxDep=Math.max(R.maxDep,dep);
   if(!isFinite(D.x)||!isFinite(D.y)){R.nan++;break}
   if(D.state==='down'){IN.x=IN.y=0;const was=1;step(dt);if(D.state!=='down'){R.faint++;mode='home'}continue}
   if(mode==='dive'&&(D.o2<tank*.38||bagW()>=cap-1||dep>eqv('suit').v-1&&D.hp<eqv('suit').hp*.6))mode='up';
   if(mode==='dive'){
    if(wander>0){wander-=dt;IN.x=Math.cos(wa);IN.y=Math.sin(wa)}
    else{const n=nearInteract();
     if(n&&(n.k==='chest'||n.k==='oys'||n.k==='loose')&&bagW()+3<=cap){IN.x=IN.y=0;IN.hold.catch=1}
     else{const sz=eqv('net').sz;let best=null,bd=1e9;
      for(const c of W.cr){const C=CREA[c.k];if(C.big&&C.tag&&c.tagged)continue;if(C.sz>sz&&!C.tag)continue;if(c.s==='in'||c.hide>0)continue;
       const d=Math.hypot(c.x-D.x,c.y-D.y)+(depthM(c.y)>eqv('suit').v-2?1e5:0);if(d<bd){bd=d;best=c}}
      let ch=null;if(bd>200){for(const q of W.chests){if(G.sessSt.opened[q.id]||chestShut(q.id))continue;const d=Math.hypot(q.x*T+8-D.x,q.y*T+8-D.y);if(d<bd&&depthM(q.y*T)<eqv('suit').v-2){bd=d;ch=q}}}
      if(ch){go(ch.x*T+8,ch.y*T+4)}
      else if(best){const C=CREA[best.k],cd=cdx(best.k);const d=Math.hypot(best.x-D.x,best.y-D.y);
       if(C.big&&C.tag){go(best.x,best.y);if(d<80){IN.hold.scan=1;IN.x=(best.x-D.x)/d*.3;IN.y=(best.y-D.y)/d*.3}}
       else if(cd.scan<3&&d<75){IN.hold.scan=1;IN.x=(best.x-D.x)/d*.3;IN.y=(best.y-D.y)/d*.3}
       else if(best.stun>0||C.sz<=1&&C.hp<30){if(D.tool!=='net')IN.tap.tool=1;go(best.x,best.y);if(d<34){D.dir=best.x>D.x?1:-1;IN.tap.catch=1}}
       else{if(D.tool!=='gun')IN.tap.tool=1;go(best.x,best.y);if(d<110){IN.tap.catch=1}}}
      else{IN.x=1;IN.y=.3}}}}
   else if(mode==='up'){if(!path||pi>=path.length){path=pathToSurface(D.x,D.y);pi=0;if(!path){R.stuck++;break}if(!path.length){mode='home';continue}}
    const [px,py]=path[Math.min(pi,path.length-1)];go(px,py);if(Math.hypot(px-D.x,py-D.y)<10)pi+=2;if(atSurface())mode='home'}
   else if(mode==='home'){if(D.land){IN.x=-1;IN.y=0}else{IN.x=-1;IN.y=-.4}if(atBase())break}
   step(dt);
   stuckT+=dt;if(stuckT>2.5){if(Math.hypot(D.x-lx,D.y-ly)<12&&!IN.hold.scan&&!IN.hold.catch){R.stuck++;wander=1.2;wa=Math.random()*6.28;path=null}stuckT=0;lx=D.x;ly=D.y}}
  if(R.t>=420){R.timeout=1;D.x=13*T;D.y=WL*T+4;D.land=0}
  // về căn cứ: bán, nhận thưởng, nâng cấp
  const bagv=D.bag.reduce((a,x)=>a+priceOf(x.k)*x.n,0);if(D.bag.length)sellAll();
  for(const M of MISS){const st=S.miss[M.id];if(st&&st.p>=(M.n||1)&&!st.done)try{claimMiss(M.id)}catch(e){}}
  R.up=[];for(let k=0;k<6;k++){let cheap=null,cp=1e12;for(const q of EQK){const L=EQUIP[q].lv[S.eq[q]+1];if(L&&L.p<cp){cp=L.p;cheap=q}}if(cheap&&S.money>=cp){upgrade(cheap);R.up.push(cheap)}else break}
  D.o2=eqv('tank').v;D.hp=eqv('suit').hp;
  R.catch=Object.values(S.codex).reduce((a,c)=>a+c.caught,0)-c0;R.scan=Object.values(S.codex).reduce((a,c)=>a+c.scan,0)-s0;R.chest=(S.st.chest||0)-ch0;
  R.earn=S.money-R.m0+R.up.reduce((a,q)=>a+EQUIP[q].lv[S.eq[q]].p,0);R.money=S.money;R.eq=EQK.map(q=>S.eq[q]).join('');R.t=Math.round(R.t);R.maxDep=Math.round(R.maxDep);R.cr=W.cr.length;
  // sang vùng mới nhất đã mở
  const order=['reef','kelp','cave','wreck','jelly','abyss'];let nz=W.zone;for(const z of order)if(zoneOpen(z))nz=z;R.next=nz;
  if(nz!==W.zone){travel(nz);ui.close&&ui.close()}else{startDive(W.seed^0,(G.sess||0)+1,W.zone)}
  ui.close&&ui.close();G.hall=null;return R}});
const t0=Date.now();
for(let i=0;i<N;i++){let r;try{r=await p.evaluate(()=>oneDive())}catch(e){E.push('dive'+i+': '+e.message.slice(0,200));break}
 r.i=i+1;fs.appendFileSync(process.env.OUT||'bot60.jsonl',JSON.stringify(r)+'\n');
 console.log(`${r.i} ${r.zone} t=${r.t}s dep=${r.maxDep} bắt=${r.catch} quét=${r.scan} rương=${r.chest} ngất=${r.faint} kẹt=${r.stuck} hết_giờ=${r.timeout} kiếm=${r.earn} tiền=${r.money} eq=${r.eq} ${r.up.join(',')} -> ${r.next}`)}
// kiểm tra vẽ được sau chuỗi lặn
try{await p.evaluate(()=>{render();hudUpdate()})}catch(e){E.push('render: '+e.message)}
console.log('time',((Date.now()-t0)/1000).toFixed(0)+'s','errors',E);await b.close()})();
