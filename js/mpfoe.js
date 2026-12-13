'use strict';
// ================= QUÁI DÙNG CHUNG KHI CHƠI TRỰC TUYẾN =================
// Trong mỗi vùng, một máy làm "chủ quái": chỉ máy đó sinh quái ngoài bãi và chạy AI. Chủ quái giữ vai cho tới khi thoát/mất tín hiệu
// (~2 giây không gửi ảnh chụp) thì máy còn lại tự nhận vai, giữ nguyên đàn quái đang thấy — không ai bị đứng.
// Máy chủ gửi ảnh chụp quái (vị trí, máu %, động tác) ~4 lần/giây; các máy khác vẽ lại đúng những con quái đó.
// Đánh trúng quái ở máy khác → gửi % sát thương về máy chủ. Quái đuổi theo người gần nhất (kể cả người chơi khác);
// đòn cận chiến trúng người chơi khác được gửi sang máy họ. Ai đã đánh trúng quái đều nhận thưởng khi quái gục.
// Trùm, lính trùm gọi ra, thử thách, hầm ngục: vẫn chạy riêng trên từng máy như trước.
const MF={pq:[],host:null,cli:0,seq:0,sent:0,dq:new Map(),dqT:0,tomb:new Map(),px:null,pxT:0,lastFs:{},lsince:{},gone:new Map(),bad:new Map(),since:0,joinT:0,pickT:0,hidT:0};
const mfField=f=>f&&FOES[f.type]&&!FOES[f.type].boss&&!f.summon&&!f.hb&&f.type!=='ghost'&&f.type!=='dummy'&&!f.inst;
function mfOn(){return !!(MP.ch&&MP.ok&&MP.n>0&&G&&!G.inst&&mode!=='title')}
function mfElect(){const now=performance.now();if(!MP.ch||!MP.ok){MF.host=MP.pid;MF.since=0;MF.joinT=0;return}
 if(!MF.joinT)MF.joinT=now;const h=MF.host;
 if(h===MP.pid&&MF.since)return; // đang làm chủ: giữ vai
 if(h&&h!==MP.pid&&!MF.gone.has(h)&&!MF.bad.has(h)){const lf=MF.lastFs[h]||0;
  if(now-lf<2000||(now-MF.pickT<2000&&lf<MF.pickT))return; // chủ còn sống, hoặc vừa chọn đang chờ
  MF.bad.set(h,now)} // chủ im lặng quá 2 giây → coi như đã rời
 // ưu tiên máy đang thật sự gửi ảnh chụp (lâu năm nhất)
 let live=null;for(const id in MF.lastFs)if(id!==MP.pid&&!MF.gone.has(id)&&!MF.bad.has(id)&&now-MF.lastFs[id]<1500&&(!live||(MF.lsince[id]||0)<(MF.lsince[live]||0)))live=id;
 if(live){MF.host=live;MF.pickT=now;return}
 if(now-MF.joinT<1500){MF.host=null;return} // vừa vào kênh: nghe ngóng chủ cũ trước
 let ks=[];try{ks=Object.keys(MP.ch.presenceState())}catch(e){}if(!ks.includes(MP.pid))ks.push(MP.pid);
 ks=ks.filter(k=>k===MP.pid||(!MF.gone.has(k)&&!MF.bad.has(k))).sort();
 if(ks[0]===MP.pid){MF.host=MP.pid;MF.since=Date.now()}else{MF.host=ks[0];MF.pickT=now}}
function mfSend(ev,pl){if(MP.ch&&MP.ok)MP.ch.send({type:'broadcast',event:ev,payload:pl}).catch(()=>{})}
// --- chuyển vai ---
function mfBecomeCli(){MF.cli=1;G.foes=G.foes.filter(f=>!mfField(f)||f.mir);for(const s of G.spawners){s.mem=[];s.timers=s.timers.map(()=>2)}}
function mfBecomeHost(){MF.cli=0;for(const f of G.foes){if(!f.mir)continue;f.mir=0;f.aggro=0;let best=null,bd=1e9;for(const s of G.spawners){const d=Math.abs(s.x-f.home);if(d<bd){bd=d;best=s}}
  if(best){const n=MOB?Math.max(1,Math.ceil(best.n*.7)):best.n;for(let i=0;i<n;i++)if(!best.mem[i]||best.mem[i].dead){best.mem[i]=f;break}}}}
function mfRole(){mfElect();if(MF.host===null)return;const cli=mfOn()&&MF.host!==MP.pid;if(cli&&!MF.cli)mfBecomeCli();else if(!cli&&MF.cli)mfBecomeHost()}
// --- máy chủ: gửi ảnh chụp quái ---
function mfSnap(){if(!mfOn()||MF.cli)return;const now=performance.now();
 // máy chủ đang mở bảng / ẩn tab thì quái của nó không chạy: ngừng gửi để máy khác lên thay (khỏi đứng yên cả vùng)
 if(document.hidden||now-(MF.simT||0)>600){MF.pz=1;return}
 if(MF.pz){MF.pz=0;MF.since=Date.now()} // quay lại sau khi tạm dừng: nhường máy đang giữ quái
 if(now-MF.sent<250)return;MF.sent=now;const L=[];
 for(const f of G.foes){if(!mfField(f))continue;if(!f.nid)f.nid=MP.pid.slice(0,4)+(++MF.seq).toString(36);
  L.push([f.nid,f.type,Math.round(f.x),Math.round(f.y),f.dead?0:Math.max(1,Math.round(f.hp/f.max*1000)),f.face>0?1:-1,(f.wind>0?1:0)|(f.atkT>0?2:0)|(f.stun>0?4:0)|(f.elite?8:0)|(f.mv?16:0),Math.round(f.air||0),Math.round(f.home)])}
 mfSend('fs',{id:MP.pid,r:REG.id,s:MF.since,n:MF.sn=(MF.sn||0)+1,L})}
// --- máy khác: nhận ảnh chụp ---
function mfRecvSnap(q){if(!q||typeof q.id!=='string'||q.r!==REG.id||!Array.isArray(q.L))return;const now=performance.now(),qs=+q.s||0;
 // gói đến trễ (mạng chập chờn đảo thứ tự): bỏ qua để quái không giật lùi
 const qn=+q.n||0;MF.ln=MF.ln||{};if(qn&&MF.ln[q.id]&&qn<=MF.ln[q.id]&&qn>MF.ln[q.id]-500)return;if(qn)MF.ln[q.id]=qn;
 MF.lastFs[q.id]=now;MF.lsince[q.id]=qs;MF.gone.delete(q.id);MF.bad.delete(q.id);
 if(q.id!==MF.host){
  if(MF.host===MP.pid){ // hai máy cùng làm chủ: máy nhận vai sau nhường
   if(qs&&(qs<MF.since||(qs===MF.since&&q.id<MP.pid))){MF.host=q.id;MF.since=0;MF.pickT=now;mfRole()}else return}
  else{const h=MF.host,hl=h?MF.lastFs[h]||0:0;if(!h||now-hl>1500||(qs&&qs<(MF.lsince[h]||9e15))){MF.host=q.id;MF.pickT=now;mfRole()}else return}}
 if(!MF.cli)return;const seen=new Set();
 for(const a of q.L.slice(0,80)){if(!Array.isArray(a)||typeof a[0]!=='string'||!FOES[a[1]]||FOES[a[1]].boss)continue;const nid=a[0];seen.add(nid);if(MF.tomb.has(nid))continue;
  let f=G.foes.find(g=>g.nid===nid);const hp=mpNum(a[4],0,1000)/1000,fl=a[6]|0;
  if(!f){if(!hp)continue;f=mkFoe(a[1],mpNum(a[2],0,WORLD),mpNum(a[3],TOP,BOT),mpNum(a[8],0,WORLD));f.nid=nid;f.mir=1;if(fl&8){f.elite=1;f.max=Math.round(f.max*3.2);f.r=Math.round(f.r*1.15)}f.hp=Math.round(f.max*hp);G.foes.push(f)}
  if(f.dead)continue;f.tx=mpNum(a[2],0,WORLD);f.ty=mpNum(a[3],TOP-40,BOT+40);f.face=a[5]<0?-1:1;f.wind=fl&1?.3:0;f.atkT=fl&2?.2:0;f.stun=fl&4?.3:0;f.mvH=!!(fl&16);f.air=mpNum(a[7],0,400);f.snT=now;
  if(!hp)mfMirDie(f);else f.hp=Math.min(f.hp,Math.round(f.max*hp))}
 for(const f of G.foes)if(f.mir&&!f.dead&&!seen.has(f.nid))mfMirDie(f)}
function mfMirDie(f){if(f.dead)return;MF.tomb.set(f.nid,Date.now());if(f.myHit&&Date.now()-f.myHit<15000){f.hp=0;killFoe(f)}else{f.dead=1;f.deadT=0;burst(f.x,f.y,10)}}
// --- sát thương từ máy khác ---
function mfFlushDmg(){if(!MF.dq.size)return;const L=[...MF.dq.entries()].map(([nid,v])=>[nid,+v.p.toFixed(4),Math.round(v.kb),+v.st.toFixed(2)]);MF.dq.clear();mfSend('fd',{id:MP.pid,r:REG.id,L})}
function mfRecvDmg(q){if(!q||MF.cli||q.r!==REG.id||!Array.isArray(q.L))return;
 for(const a of q.L.slice(0,40)){const f=G.foes.find(g=>g.nid===a[0]&&!g.dead);if(!f)continue;const p=mpNum(a[1],0,1);f.hp-=p*f.max;f.flash=.12;f.hurt=.2;
  f.kb=(f.kb||0)+mpNum(a[2],-2000,2000)*.6;const st=mpNum(a[3],0,3);if(st&&!FOES[f.type].boss)f.stun=Math.max(f.stun||0,st);
  const o=MP.others.get(q.id);if(o&&!o.d)f.aggro=Math.max(f.aggro||0,4);
  if(f.hp<=0){f.hp=0;f.dead=1;f.deadT=0;burst(f.x,f.y,12);sfx('hit')}}}
// --- đòn của quái trúng người chơi khác ---
function mfRecvHit(q){if(!q||q.to!==MP.pid||!P||P.dead||q.r!==REG.id)return;const f=G.foes.find(g=>g.nid===q.nid)||null;hurtP(mpNum(q.d,0,99999),f&&!f.dead?f:{type:FOES[q.t]?q.t:null,x:P.x+(q.dx||0),y:P.y})}

// ---- móc vào trò chơi ----
const _dmgFoeMF=dmgFoe;
dmgFoe=function(f,mul,o){if(!f||!f.mir)return _dmgFoeMF(f,mul,o);if(f.dead)return 0;const hp0=f.hp,kb0=f.kb||0,st0=f.stun||0;
 const r=_dmgFoeMF(f,mul,o);const d=Math.max(0,hp0-Math.max(0,f.hp));if(d>0||f.dead){f.myHit=Date.now();const q=MF.dq.get(f.nid)||{p:0,kb:0,st:0};q.p+=Math.max(d,f.dead?hp0:0)/f.max;q.kb+=(f.kb||0)-kb0;q.st=Math.max(q.st,(f.stun||0)-st0);MF.dq.set(f.nid,q)}
 if(f.dead)MF.tomb.set(f.nid,Date.now());return r};
// quái gương ở máy khác: chỉ trượt theo vị trí máy chủ, không tự chạy AI
const _fuMF=fu;
fu=function(f,dt){if(f.mir){if(f.dead){f.deadT+=dt;return}for(const k of ['flash','hurt'])if(f[k]>0)f[k]-=dt;if(f.kb){f.x+=f.kb*dt;f.kb*=Math.pow(.002,dt);if(Math.abs(f.kb)<6)f.kb=0}
  if(f.tx!=null){const k=Math.min(1,dt*7),ox=f.x;f.x+=(f.tx-f.x)*k;f.y+=(f.ty-f.y)*k;f.mv=f.mvH||Math.abs(f.x-ox)>.4;if(f.mv)f.walk=(f.walk||0)+dt}
  for(const k of ['wind','atkT','stun'])if(f[k]>0)f[k]-=dt*.3;if(f.snT&&performance.now()-f.snT>4000)mfMirDie(f);return}
 // máy chủ: quái nhắm người gần nhất, có thể là người chơi khác
 if(MF.cli||!mfOn()||!mfField(f)||f.dead)return _fuMF(f,dt)}
function mfFuHost(f,dt){
 let best=null,bd=Math.hypot(P.x-f.x,(P.y-f.y)*1.6);if(P.dead)bd=1e9;
 for(const o of MP.others.values()){if(o.d||!o.c)continue;const d=Math.hypot(o.x-f.x,(o.y-f.y)*1.6);if(d<bd-30){bd=d;best=o}}
 if(!best)return _fuMF(f,dt);
 const real=P,px=Object.create(real);px.x=best.x;px.y=best.y;px.dead=0;px.inv=0;px.hidden=0;px.mpo=best;MF.px=px;P=px;
 try{return _fuMF(f,dt)}finally{P=real;MF.px=null}};
const _fuMF2=fu;
fu=function(f,dt){if(f.mir||MF.cli||!mfOn()||!mfField(f)||f.dead)return _fuMF2(f,dt);const n0=G.proj.length;const r=mfFuHost(f,dt);
 for(let i=n0;i<G.proj.length;i++){const p=G.proj[i];if(p&&p.hostile&&!p.net&&!p.sent&&MF.pq.length<40){p.sent=1;MF.pq.push([p.k,Math.round(p.x),Math.round(p.y),Math.round(p.z||0),Math.round(p.vx),Math.round(p.vy),p.r|0,+(p.life||1).toFixed(2),Math.round(p.dmg||0),f.nid||'',f.type])}}return r};
function mfFlushProj(){if(!MF.pq.length)return;const L=MF.pq.splice(0,40);mfSend('fp',{id:MP.pid,r:REG.id,L})}
function mfRecvProj(q){if(!q||q.id!==MF.host||!MF.cli||q.r!==REG.id||!Array.isArray(q.L))return;
 for(const a of q.L.slice(0,40)){if(!Array.isArray(a)||typeof a[0]!=='string')continue;const src=G.foes.find(g=>g.nid===a[9])||(FOES[a[10]]?{type:a[10],x:mpNum(a[1],0,WORLD),y:mpNum(a[2],TOP,BOT)}:null);
  const life=mpNum(a[7],.1,5);G.proj.push({k:mpStr(a[0],12),x:mpNum(a[1],-500,WORLD+500),y:mpNum(a[2],TOP-100,BOT+100),z:mpNum(a[3],-200,50),vx:mpNum(a[4],-3000,3000),vy:mpNum(a[5],-3000,3000),r:mpNum(a[6],2,80),life,max:life,a:0,hostile:1,net:1,dmg:mpNum(a[8],0,99999),src,hits:new Set(),mul:0})}}
const _hurtPMF=hurtP;
hurtP=function(dmg,src){if(MF.px&&P===MF.px){const o=MF.px.mpo;if(o&&src&&src.nid)mfSend('fh',{to:o.id,r:REG.id,nid:src.nid,t:src.type,d:Math.round(dmg),dx:Math.round(src.x-o.x)});return}return _hurtPMF(dmg,src)};
// máy khác: không tự sinh quái ngoài bãi
const _spawnUMF=spawnU;spawnU=function(dt){if(MF.cli)return;return _spawnUMF(dt)};
// đổi vùng / vào thử thách: quay về chơi riêng
const _newWorldMF=newWorld;newWorld=function(){MF.cli=0;MF.host=null;MF.since=0;MF.joinT=0;MF.lastFs={};MF.tomb.clear();MF.dq.clear();return _newWorldMF.apply(this,arguments)};
function mfBind(ch){ch.on('broadcast',{event:'fs'},({payload})=>{try{mfRecvSnap(payload)}catch(e){}});
 ch.on('broadcast',{event:'fd'},({payload})=>{try{mfRecvDmg(payload)}catch(e){}});
 ch.on('broadcast',{event:'fp'},({payload})=>{try{mfRecvProj(payload)}catch(e){}});
 ch.on('broadcast',{event:'fh'},({payload})=>{try{mfRecvHit(payload)}catch(e){}});
 // người chơi thoát hẳn: nhận vai chủ ngay, không chờ
 ch.on('broadcast',{event:'bye'},({payload})=>{try{const id=payload&&payload.id;if(typeof id!=='string')return;MF.gone.set(id,Date.now());delete MF.lastFs[id];if(MF.host===id){MF.host=null;mfRole()}}catch(e){}})}
// máy chủ bị ẩn (chuyển ứng dụng) lâu: khi quay lại thì nhường vai cho máy đã thay mình
document.addEventListener('visibilitychange',()=>{const now=performance.now();if(document.hidden){MF.hidT=now;return}
 if(MF.hidT&&now-MF.hidT>1500&&MF.host===MP.pid&&MF.since)MF.since=Date.now();MF.hidT=0});
setInterval(()=>{try{if(typeof mode==='undefined'||mode==='title'||!G||!P)return;mfRole();mfSnap();const now=performance.now();if(now-MF.dqT>120){MF.dqT=now;mfFlushDmg()}mfFlushProj();
 const t=Date.now();for(const [k,v] of MF.tomb)if(t-v>60000)MF.tomb.delete(k);for(const [k,v] of MF.gone)if(t-v>20000)MF.gone.delete(k);for(const [k,v] of MF.bad)if(now-v>10000)MF.bad.delete(k)}catch(e){}},80);
{const _u=update;update=function(){MF.simT=performance.now();return _u.apply(this,arguments)}}
