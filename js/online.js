// Chơi chung trực tuyến (Supabase Realtime, kênh broadcast công khai bằng khóa công khai):
//  - Thấy nhau: mỗi vùng là một kênh; gửi vị trí/động tác khi CÓ người khác cùng vùng (đứng yên thì chỉ báo thưa).
//  - Tổ đội tối đa 4 người: mời qua bảng 👥, khung máu đồng đội, chat nhanh soạn sẵn.
//  - Đánh trùm chung: mỗi máy tự chạy trùm của mình nhưng MÁU TRÙM DÙNG CHUNG – sát thương của đồng đội cùng vùng
//    được trừ vào trùm trên máy mình; trùm gục thì ai cũng nhận thưởng. Trùm thêm máu theo số đồng đội cùng vùng.
const MP_CHAT=['Chào mọi người! 👋','Theo mình nhé!','Đợi mình chút','Đánh trùm thôi!','Cứu với! 🆘','Cảm ơn nhé! 🙏','Giỏi quá! 👍','Tạm biệt 👋'];
const MP_MAXP=4,MP_SHOW=12;
const MP={ch:null,key:'',ok:0,n:0,others:new Map(),party:null,pch:null,inv:null,sent:0,last:'',eqT:0,stT:0,bd:{},bdT:0,quiet:0};
MP.pid=(()=>{let d=localStorage.getItem('hd_pid');if(!d){d=Math.random().toString(36).slice(2,10);try{localStorage.setItem('hd_pid',d)}catch(e){}}return d+Math.random().toString(36).slice(2,5)})();
const mpOnline=()=>!!CL_CFG&&SET.online!==false;
const mpReg=i=>(typeof CX_REG!=='undefined'&&CX_REG[i])||'Vùng '+(i+1);
const mpNum=(v,a,b)=>{v=+v;return isFinite(v)?Math.max(a,Math.min(b,v)):a};
const mpStr=(v,n)=>String(v==null?'':v).replace(/[\u0000-\u001f<>]/g,'').slice(0,n);
function mpWhere(){return typeof mode!=='undefined'&&['play','pause','sys'].includes(mode)&&S&&P&&G&&!G.inst&&!G.fade?'hd-map-'+REG.id:''}

// ----- kênh theo vùng -----
async function mpJoin(key){mpLeave();MP.key=key;if(!key)return;await clLoad();if(!sb||MP.key!==key)return;
 const ch=sb.channel(key,{config:{broadcast:{self:false},presence:{key:MP.pid}}});MP.ch=ch;MP.ok=0;MP.n=0;
 ch.on('broadcast',{event:'p'},({payload})=>mpRecv(payload));
 ch.on('broadcast',{event:'hi'},()=>{MP.last='';mpSend(1)});
 ch.on('broadcast',{event:'bye'},({payload})=>{payload&&MP.others.delete(payload.id);mpPanelR()});
 ch.on('broadcast',{event:'sk'},({payload})=>mpSkFx(payload));
 ch.on('broadcast',{event:'q'},({payload})=>{const o=payload&&MP.others.get(payload.id);if(o&&MP_CHAT[payload.i]){o.chat=MP_CHAT[payload.i];o.chatT=performance.now()}});
 ch.on('broadcast',{event:'m'},({payload})=>{if(typeof mpGotMsg==='function')mpGotMsg(payload,0)});ch.on('broadcast',{event:'avh'},({payload})=>{try{if(typeof avfRecv==='function')avfRecv(payload)}catch(e){}});
 ch.on('broadcast',{event:'inv'},({payload})=>{if(payload&&payload.to===MP.pid)mpGotInv(payload)});
 ch.on('presence',{event:'sync'},()=>{MP.n=Math.max(0,Object.keys(ch.presenceState()).length-1);mpPanelR()});
 if(typeof mfBind==='function')mfBind(ch);
 ch.subscribe(st=>{if(st==='SUBSCRIBED'&&MP.ch===ch){MP.ok=1;ch.track({at:Date.now()}).catch(()=>{});ch.send({type:'broadcast',event:'hi',payload:{}}).catch(()=>{});MP.last='';mpSend(1);mpPanelR()}})}
function mpLeave(){const ch=MP.ch;MP.ch=null;MP.ok=0;MP.n=0;MP.others.clear();if(ch){try{ch.send({type:'broadcast',event:'bye',payload:{id:MP.pid}})}catch(e){}try{sb.removeChannel(ch)}catch(e){}}MP.key=''}
function mpState(full){const p=P,o={id:MP.pid,x:Math.round(p.x),y:Math.round(p.y),f:p.face>0?1:-1,m:p.mv?1:0,h:Math.round(100*Math.max(0,p.hp)/Math.max(1,D.hp))};
 if(p.atk)o.a=[+(p.atk.t/p.atk.dur).toFixed(2),p.atk.step];if(p.cast)o.k=[+(p.cast.t/p.cast.dur).toFixed(2),p.cast.type];if(p.dead)o.d=1;if(p.ride&&!p.dead)o.r=p.ride;
 if(full){o.n=mpStr(S.name,16);o.c=S.cls;o.s=S.sex;o.l=S.lv;o.e=visEq();o.j=S.job||'';o.ju=(S.jobUp?1:0)+(S.jobM?2:0);o.pt=MP.party?MP.party.id:''}return o}
function mpSend(full){if(!MP.ch||!MP.ok||!P)return;const now=performance.now();
 if(!MP.n&&!full){return}                                   // không có ai cùng vùng → không tốn tin nhắn
 const o=mpState(full||now-MP.eqT>4000),k=JSON.stringify([o.x,o.y,o.f,o.m,o.a,o.k,o.d,o.h,o.r]);
 const moving=k!==MP.last;if(!full&&!o.n&&!moving&&now-MP.sent<3000)return;if(!full&&now-MP.sent<(moving?240:3000))return;
 if(o.n)MP.eqT=now;MP.last=k;MP.sent=now;MP.ch.send({type:'broadcast',event:'p',payload:o}).catch(()=>{})}
function mpRecv(q){if(!q||typeof q.id!=='string'||q.id===MP.pid)return;let o=MP.others.get(q.id);const now=performance.now();
 if(!o){if(!q.c)return;o={id:q.id,x:+q.x||0,y:+q.y||0,walk:0,seed:Math.random()*9};MP.others.set(q.id,o);mpPanelR()}
 if(q.c&&CLASSES[q.c]){o.c=q.c;o.n=mpStr(q.n,16)||'?';o.s=q.s==='f'?'f':'m';o.l=mpNum(q.l,1,999)|0;o.pt=mpStr(q.pt,40);o.j=typeof JOBS!=='undefined'&&JOBS[q.j]?q.j:null;o.ju=mpNum(q.ju,0,3)|0;if(q.e&&typeof q.e==='object'){const e={};for(const s of SLOTS)if(typeof q.e[s]==='string')e[s]=q.e[s].slice(0,3);o.e=e}}
 o.tx=mpNum(q.x,-500,20000);o.ty=mpNum(q.y,-500,3000);o.f=q.f<0?-1:1;o.m=!!q.m;o.h=mpNum(q.h,0,100);o.d=!!q.d;o.r=typeof q.r==='string'&&typeof MOUNTS!=='undefined'&&MOUNTS[q.r]?q.r:null;o.t=now;
 if(Array.isArray(q.a)){const p0=mpNum(q.a[0],0,1),st=q.a[1]|0;if(!o.atk||o.atk.st!==st||p0<o.atk.p0){o.atk={st,p0,t0:now};try{mpAtkFx(o,st)}catch(e){}}}
 if(Array.isArray(q.k)){const p0=mpNum(q.k[0],0,1);if(!o.cast||p0<o.cast.p0)o.cast={ty:mpStr(q.k[1],20),p0,t0:now}}
 if(Math.abs(o.x-o.tx)>600){o.x=o.tx;o.y=o.ty}}

// ----- đòn đánh thường của người khác: chỉ hiện hình (vệt chém, tên, cầu phép), không gây sát thương ở máy mình -----
function mpAtkFx(o,step){if(!o.c||!CLASSES[o.c]||mode==='title'||o.d||Math.abs(o.x-(G.cam+W/2))>W*.75)return;const C=CLASSES[o.c],f=o.f,x=o.x,y=o.y;
 const pj=(k,spd,r,o2={})=>G.proj.push({x:x+f*30,y:y,z:-36,vx:f*spd,vy:o2.vy||0,k,vis:1,mul:0,pierce:0,life:o2.life||.9,max:o2.life||.9,hits:new Set(),r,a:0,spin:0});
 if(C.kind==='melee'){if(o.c==='dragoon')fx('lance',x,y-34,{d:step===2?.28:.2,face:f,step,len:C.rng*(step===2?1.15:1),col:C.slash});else fx('slash',x+f*(30+step*6),y-34,{d:step===2?.26:.2,face:f,step,col:C.slash||'#fff'});sfx('swing')}
 else if(C.kind==='bow'){if(o.c==='windsage'){if(step===2)for(const v of [-120,0,120])pj('wind',1000,10,{vy:v});else pj('wind',960,10)}else pj('arrow',step===2?980:800,10)}
 else if(C.kind==='holy'){const tx=x+f*200;fx('pillar',tx,y,{col:step===2?'rgba(255,226,130,1)':'rgba(255,240,190,1)',d:step===2?.45:.28,r:step===2?46:22});later(.07,()=>ring(tx,y,step===2?92:44,'#ffe48a'))}
 else{const nc=o.c==='necro';if(step===1&&!nc){for(const v of [-150,0,150])pj('bolt',660,9,{vy:v})}else pj(step===2?(nc?'norb':'orb'):(nc?'nbolt':'bolt'),step===2?470:640,step===2?16:10)}}
// ra đòn thường: gửi trạng thái ngay để người khác thấy đủ từng nhát
const _startAtkMP=startAtk;startAtk=function(){const r=_startAtkMP.apply(this,arguments);MP.sent=0;return r};
// ----- chiêu của người khác: chỉ hiện hiệu ứng hình, không gây sát thương ở máy mình -----
const _castMP=cast;cast=function(i){const id=skl()[i],c0=P&&P.cd?P.cd[i]:0;_castMP(i);
 try{if(P&&SKILLS[id]&&P.cd[i]>(c0||0)+.01&&MP.ch&&MP.ok&&MP.n>0)MP.ch.send({type:'broadcast',event:'sk',payload:{id:MP.pid,s:id}}).catch(()=>{})}catch(e){}};
function mpSkFx(q){const o=q&&typeof q.id==='string'&&MP.others.get(q.id),sk=q&&typeof q.s==='string'&&SKILLS[q.s];if(!o||!sk||!o.c||!CLASSES[o.c]||mode==='title')return;
 if(!o.cast)o.cast={ty:sk.ult?'raise':'thrust',p0:0,t0:performance.now()};if(Math.abs(o.x-(G.cam+W/2))>W)return;
 const col=CLASSES[o.c].col||'#ffffff',f=o.f,x=o.x,y=o.y,fx2=x+f*(sk.ult?150:90);callout(sk.n,col,x,y-150);
 if(sk.ult){ring(fx2,y,190,col);ring(fx2,y,120,'#ffffff');fx('boom',fx2,y,{r:190,col,d:.7});sparkRise(fx2,y,col,24);G.shake=Math.max(G.shake,5);sfx('boom')}
 else{ring(fx2,y,140,col);ring(fx2,y,90,'#ffffff');fx('boom',fx2,y,{r:130,col,d:.65});sparks(fx2,y-30,col,16);sparkRise(fx2,y,col,10)}
 for(let i=0;i<6;i++)part({x:x+f*20,y:y+rand(-14,14),z:-rand(30,70),vx:f*rand(500,900),vz:rand(-30,30),d:.3,s:rand(2.5,4),col,add:1})}
// ----- vẽ người chơi khác (chen vào danh sách vẽ theo chiều sâu qua G.wild) -----
let mpLastR=performance.now();
function mpStep(){const now=performance.now(),dt=Math.min(.1,(now-mpLastR)/1000);mpLastR=now;
 for(const [id,o] of MP.others){if(now-o.t>9000){MP.others.delete(id);mpPanelR();continue}
  const k=Math.min(1,dt*9);const ox=o.x;o.x+=(o.tx-o.x)*k;o.y+=(o.ty-o.y)*k;const mv=o.m||Math.abs(o.x-ox)>.6;if(mv)o.walk+=dt;o.mvv=mv}}
function mpDraw(c,o){const now=performance.now();if(!o.c)return;
 const fr={x:o.x,y:o.y,face:o.f,t:G.t+o.seed,walk:o.walk,mv:o.mvv,fem:o.s==='f',eq:o.e,job:o.j?o.j+(o.ju?'|'+o.ju:''):null};
 if(o.atk){const p=o.atk.p0+(now-o.atk.t0)/330;if(p<1)fr.atk={p,step:o.atk.st};else o.atk=null}
 if(o.cast){const p=o.cast.p0+(now-o.cast.t0)/500;if(p<1)fr.cast={p,type:o.cast.ty};else o.cast=null}
 if(o.d){fr.dead=1;fr.alpha=.45}
 let seat=0;if(o.r&&!o.d&&typeof drawMount==='function'){c.save();try{seat=drawMount(c,o.r,o.x,o.y,o.f,G.t+o.seed,o.mvv,1)}catch(e){}c.restore();fr.y=o.y-seat+14;fr.mv=0}
 else{c.save();c.fillStyle='rgba(20,20,40,.22)';c.beginPath();c.ellipse(o.x,o.y,18,5.4,0,0,7);c.fill();c.restore()}
 c.save();try{drawChar(c,o.c,fr)}catch(e){}c.restore();
 const mate=MP.party&&o.pt===MP.party.id,ty=o.y-118-(seat?seat-14:0);
 c.save();c.textAlign='center';c.font="800 13px 'Be Vietnam Pro',sans-serif";c.lineWidth=3;c.strokeStyle='rgba(10,6,18,.85)';
 const lab=(mate?'⚑ ':'')+o.n+'  Lv'+o.l;c.strokeText(lab,o.x,ty);c.fillStyle=mate?'#8fe3a8':'#e8e2ff';c.fillText(lab,o.x,ty);
 if(mate){c.fillStyle='rgba(10,6,18,.8)';c.fillRect(o.x-24,ty+5,48,5);c.fillStyle=o.h>35?'#5fe37a':'#ff5a5a';c.fillRect(o.x-24,ty+5,48*o.h/100,5)}
 if(o.chat&&now-o.chatT<4500){c.font="700 13px 'Be Vietnam Pro',sans-serif";const w=c.measureText(o.chat).width+16,by=ty-34;c.globalAlpha=Math.min(1,(4500-(now-o.chatT))/400);
  c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.roundRect?c.roundRect(o.x-w/2,by,w,24,10):c.rect(o.x-w/2,by,w,24);c.fill();c.beginPath();c.moveTo(o.x-5,by+24);c.lineTo(o.x+5,by+24);c.lineTo(o.x,by+30);c.fill();
  c.fillStyle='#2a1838';c.fillText(o.chat,o.x,by+17)}
 c.restore()}
const _drawWildMP=drawWild;drawWild=function(c,m){if(m&&m.rp){mpDraw(c,m.rp);return}return _drawWildMP(c,m)};
const _renderMP=render;
render=function(){if(!G||!MP.others.size||!P)return _renderMP();mpStep();G.wild=G.wild||[];
 const L=[...MP.others.values()].filter(o=>o.c).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x)).slice(0,MP_SHOW).map(o=>({rp:o,x:o.x,y:o.y}));
 const n0=G.wild.length;G.wild.push(...L);try{return _renderMP()}finally{G.wild.splice(n0,L.length)}};

// ----- tổ đội -----
function mpPartyJoin(id,lead){mpPartyLeave(1);const P0={id,lead,mem:{},jt:Date.now()};MP.party=P0;try{sessionStorage.setItem('hd_party',id)}catch(e){}
 clLoad().then(()=>{if(!sb||MP.party!==P0)return;const ch=sb.channel('hd-pt-'+id,{config:{broadcast:{self:false}}});MP.pch=ch;
  ch.on('broadcast',{event:'st'},({payload})=>mpPst(payload));
  ch.on('broadcast',{event:'bye'},({payload})=>{if(payload&&MP.party&&MP.party.mem[payload.id]){const n=MP.party.mem[payload.id].n;delete MP.party.mem[payload.id];ui.sys('<b>Tổ đội</b>',esc(n)+' đã rời tổ.');mpPanelR();mpHud()}});
  ch.on('broadcast',{event:'bd'},({payload})=>mpBossDmg(payload));
  ch.on('broadcast',{event:'bk'},({payload})=>mpTeamWin(payload));
  ch.on('broadcast',{event:'lt'},({payload})=>{if(typeof tlGot==='function')tlGot(payload)});
  ch.on('broadcast',{event:'lp'},({payload})=>{if(typeof tlPick==='function')tlPick(payload)});
  ch.on('broadcast',{event:'bf'},({payload})=>mpBuffGot(payload));
  ch.on('broadcast',{event:'bv'},({payload})=>mpBvGot(payload));
  ch.on('broadcast',{event:'bva'},({payload})=>payload&&mpBvAns(payload));
  ch.on('broadcast',{event:'bvx'},({payload})=>{if(payload&&MP.bv&&MP.bv.vid===payload.vid)mpBvEnd(esc(mpStr(payload.why,60)))});
  ch.on('broadcast',{event:'bin'},({payload})=>{const W=MP.bwait;if(payload&&W&&W.vid===payload.vid&&W.need.includes(payload.id))W.got[payload.id]=1});
  ch.on('broadcast',{event:'bxx'},({payload})=>{const W=MP.bwait;if(payload&&W&&W.vid===payload.vid)mpBxEnd(esc(mpStr(payload.why,80)))});
  ch.on('broadcast',{event:'bgo'},({payload})=>{if(payload&&MP.bv&&MP.bv.vid===payload.vid)mpBvGo(payload)});
  ch.on('broadcast',{event:'m'},({payload})=>{if(typeof mpGotMsg==='function')mpGotMsg(payload,1)});
  ch.on('broadcast',{event:'q'},({payload})=>{const m=payload&&MP.party&&MP.party.mem[payload.id];if(m&&MP_CHAT[payload.i]&&m.r!==REG.id)ui.sys('<b>Tổ · '+esc(m.n)+'</b>',esc(MP_CHAT[payload.i]))});
  ch.subscribe(st=>{if(st==='SUBSCRIBED'){MP.stT=0;mpPstSend()}})});mpPanelR();mpHud()}
function mpPartyLeave(silent){const ch=MP.pch;MP.pch=null;if(ch){try{ch.send({type:'broadcast',event:'bye',payload:{id:MP.pid}})}catch(e){}try{sb.removeChannel(ch)}catch(e){}}
 const had=MP.party;MP.party=null;try{sessionStorage.removeItem('hd_party')}catch(e){}if(had&&!silent)ui.sys('<b>Tổ đội</b>','Bạn đã rời tổ.');MP.last='';mpSend(1);mpPanelR();mpHud()}
function mpPstSend(){if(!MP.pch||!S||!P||!D)return;MP.pch.send({type:'broadcast',event:'st',payload:{id:MP.pid,n:mpStr(S.name,16),c:S.cls,l:S.lv,h:Math.round(100*Math.max(0,P.hp)/Math.max(1,D.hp)),r:REG.id,jt:MP.party.jt,inst:G&&G.inst?1:0}}).catch(()=>{})}
function mpPst(q){if(!q||!MP.party||typeof q.id!=='string'||q.id===MP.pid)return;const M=MP.party.mem,isNew=!M[q.id];
 M[q.id]={n:mpStr(q.n,16)||'?',c:CLASSES[q.c]?q.c:'knight',l:mpNum(q.l,1,999)|0,h:mpNum(q.h,0,100),r:mpNum(q.r,0,99)|0,jt:+q.jt||0,inst:!!q.inst,t:Date.now()};
 if(isNew){ui.sys('<b>Tổ đội</b>',esc(M[q.id].n)+' đã vào tổ.');MP.stT=0;mpPstSend()}
 // quá 4 người: người vào sau cùng tự rời
 const all=[[MP.pid,MP.party.jt],...Object.entries(M).map(([k,v])=>[k,v.jt])].sort((a,b)=>a[1]-b[1]||(a[0]<b[0]?-1:1));
 if(all.length>MP_MAXP&&all.slice(MP_MAXP).some(a=>a[0]===MP.pid)){mpPartyLeave(1);ui.sys('<b>Tổ đội</b>','Tổ đã đủ '+MP_MAXP+' người.');return}
 mpPanelR();mpHud()}
const mpMates=()=>MP.party?Object.values(MP.party.mem).filter(m=>Date.now()-m.t<12000):[];
const mpMatesHere=()=>mpMates().filter(m=>m.r===REG.id&&!m.inst);
function mpInvite(id){const o=MP.others.get(id);if(!o||!MP.ch)return;if(!MP.party)mpPartyJoin(MP.pid+Date.now().toString(36),MP.pid);
 if(Object.keys(MP.party.mem).length+1>=MP_MAXP){callout('Tổ đã đủ người','#ff9a9a');return}
 MP.ch.send({type:'broadcast',event:'inv',payload:{to:id,from:MP.pid,n:mpStr(S.name,16),pt:MP.party.id,lead:MP.party.lead}}).catch(()=>{});o.invT=Date.now();callout('Đã mời '+o.n,'#8fe3a8');mpPanelR()}
function mpGotInv(q){if(!q.pt||(MP.party&&MP.party.id===q.pt))return;MP.inv={pt:mpStr(q.pt,40),n:mpStr(q.n,16),lead:mpStr(q.lead,40),t:Date.now()};sfx('ting');mpInvR()}
function mpInvR(){let el=$('#mpinv');if(!el){el=document.createElement('div');el.id='mpinv';el.className='pe';document.getElementById('hud').appendChild(el)}
 const I=MP.inv;if(!I||Date.now()-I.t>20000){el.hidden=true;el._k='';MP.inv=null;return}el.hidden=false;const k=I.pt+I.t+!!MP.party;if(el._k===k)return;el._k=k;
 el.innerHTML=`<span>👥 <b>${esc(I.n)}</b> mời bạn vào tổ đội${MP.party?' (sẽ rời tổ hiện tại)':''}</span><button class="sbtn" data-mi="y">Vào tổ</button><button class="sbtn alt" data-mi="n">Từ chối</button>`}
document.addEventListener('click',e=>{const b=e.target.closest('#mpinv [data-mi]');if(!b)return;sfx('ui');const I=MP.inv;MP.inv=null;if(b.dataset.mi==='y'&&I)mpPartyJoin(I.pt,I.lead);mpInvR()});

// ----- trùm chung máu -----
const _dmgFoeMP=dmgFoe;
dmgFoe=function(f,mul,o){const a=_dmgFoeMP(f,mul,o);if(a>0&&MP.pch&&f&&FOES[f.type]&&FOES[f.type].boss&&!G.inst&&mpMatesHere().length)MP.bd[f.type]=(MP.bd[f.type]||0)+a;return a};
function mpBdFlush(){if(!MP.pch)return;for(const t in MP.bd){const a=MP.bd[t];if(a>0)MP.pch.send({type:'broadcast',event:'bd',payload:{id:MP.pid,r:REG.id,t,a:Math.round(a)}}).catch(()=>{})}MP.bd={}}
function mpBossDmg(q){if(!q||!G||G.inst||mode==='title'||q.r!==REG.id||!FOES[q.t]||!FOES[q.t].boss)return;const f=G.foes.find(g=>g.type===q.t&&!g.dead);if(!f)return;
 const a=mpNum(q.a,0,5e7);if(!a)return;mpScaleBoss(f);f.hp-=a;f.flash=Math.max(f.flash||0,.05);const m=MP.party&&MP.party.mem[q.id];
 num(f.x+rand(-30,30),f.y-(150+rand(0,30)),a,'dot');if(m&&Math.random()<.15)callout(m.n,'#8fe3a8',f.x+rand(-60,60),f.y-200);
 if(f.hp<=0&&!f.dead){f.hp=0;killFoe(f)}}
// trùm thêm máu theo số đồng đội cùng vùng khi bắt đầu trận
const _startBossMP=startBoss;
function mpScaleBoss(f){if(f.mpS)return;f.mpS=1;bossHpUp(f);const n=mpBossAllowed()?Math.max(0,(MP.bok.n||1)-1):mpMatesHere().length;if(n>0){const k=1+.6*n;f.max=Math.round(f.max*k);f.hp=Math.round(f.hp*k);callout('Tổ đội '+(n+1)+' người · trùm mạnh hơn','#8fe3a8',f.x,f.y-230)}}
startBoss=function(f){const was=f&&f.mode;_startBossMP(f);if(was==='idle'&&f.mode!=='idle')mpScaleBoss(f)};
// ----- vào trùm cùng tổ: cả tổ phải đồng ý, đồng ý xong cả tổ được dịch chuyển vào đấu trường -----
MP.bv=null;MP.bok=null;MP.goBoss=null;MP.bwait=null;
const mpGateOn=()=>!!(MP.pch&&MP.party&&mpMates().length&&G&&!G.inst);
const mpBossAllowed=()=>!!(MP.bok&&MP.bok.r===REG.id&&Date.now()-MP.bok.t<15*60000);
const mpRegOk=i=>i===0||!!(i===1?S.gate:S['gate'+i]);
// lý do người này không được vào phòng trùm của vùng r (giống khoá trùm ở balance.js: cấp trùm, nhiệm vụ ải)
function mpBossWhy(r){const R=REGIONS[r];if(!R||!S)return'';const F=FOES[R.boss];
 if(!S[R.bk]&&typeof balBossQ==='function'){const bi=balBossQ(r);if(bi>=0&&S.q<bi){const left=MAINQ.filter((q,i)=>i>=S.q&&i<bi&&(q.reg||0)===r).length;if(left)return'còn '+left+' nhiệm vụ của ải chưa xong'}}
 if(F&&F.lv&&S.lv<F.lv)return'cần cấp '+F.lv+', mới cấp '+S.lv;return''}
function mpBvSend(ev,pl){if(MP.pch)MP.pch.send({type:'broadcast',event:ev,payload:{...pl,id:MP.pid}}).catch(()=>{})}
function mpBossAsk(f){P.x=Math.min(P.x,ARENA[0]-30);if(MP.bv)return;if(MP.askT&&Date.now()-MP.askT<2500)return;MP.askT=Date.now();
 MP.bv={st:'ask',b:(typeof ASW!=='undefined'&&ASW)||f.type,r:REG.id,t:Date.now()};sfx('ting');mpBvR()}
function mpBvStart(){const B=MP.bv;if(!B||B.st!=='ask')return;const mem=mpMates().map(m=>Object.keys(MP.party.mem).find(k=>MP.party.mem[k]===m));
 Object.assign(B,{st:'wait',lead:1,vid:MP.pid+Date.now().toString(36),mem,votes:{},t:Date.now()});mpBvSend('bv',{vid:B.vid,n:mpStr(S.name,16),r:B.r,b:B.b});mpBvR()}
function mpBvGot(q){if(!q||!q.vid||!FOES[q.b]||!MP.party)return;const r=mpNum(q.r,0,99)|0;let why='';
 if(G.inst)why='đang trong thử thách';else if(P.dead)why='đang gục';else if(!mpRegOk(r))why='chưa mở vùng này';else if(mode==='title')why='chưa vào game';else why=mpBossWhy(r);
 if(why){mpBvSend('bva',{vid:q.vid,ok:0,why});return}
 MP.bv={st:'vote',vid:q.vid,from:mpStr(q.n,16),b:q.b,r,t:Date.now()};sfx('ting');mpBvR()}
function mpBvAns(q){const B=MP.bv;if(!B||!B.lead||B.st!=='wait'||q.vid!==B.vid)return;const n=(MP.party.mem[q.id]||{}).n||'Đồng đội';
 if(!q.ok){mpBvSend('bvx',{vid:B.vid,why:n+' từ chối'+(q.why?' ('+mpStr(q.why,40)+')':'')});mpBvEnd(n+' từ chối'+(q.why?' ('+esc(mpStr(q.why,40))+')':''));return}
 B.votes[q.id]=1;mpBvR();if(B.mem.every(k=>B.votes[k])){const pl={vid:B.vid,r:B.r,b:B.b,n:B.mem.length+1,m:[MP.pid,...B.mem]};mpBvSend('bgo',pl);mpBvGo(pl)}}
function mpBxSend(why){const W=MP.bwait;if(!W)return;mpBvSend('bxx',{vid:W.vid,why});mpBxEnd(esc(why))}
function mpBxEnd(msg){MP.bwait=null;MP.bok=null;MP.goBoss=null;
if(P&&G&&!G.boss&&P.x>ARENA[0]-40)P.x=ARENA[0]-60;
 sfx('nope');ui.sys('<b>Không vào trùm</b>',msg+'. Cả tổ chưa thể vào đánh trùm.')}
function mpBvEnd(msg){MP.bv=null;mpBvR();if(msg)ui.sys('<b>Vào trùm cùng tổ</b>','Đã huỷ: '+msg+'.')}
function mpBvGo(q){const r=mpNum(q.r,0,99)|0;MP.bv=null;mpBvR();MP.bok={r,n:mpNum(q.n,1,4)|0,t:Date.now()};MP.goBoss=r;
 // chờ cả tổ thật sự vào tới phòng trùm rồi mới mở trận; ai không vào được thì huỷ cho cả tổ
 const need=Array.isArray(q.m)?q.m.filter(x=>typeof x==='string').slice(0,4):[];MP.bwait=need.length?{vid:q.vid,r,need,got:{},t:Date.now()}:null;
 const bad=G.inst?'đang trong thử thách':P.dead?'đang gục':!mpRegOk(r)?'chưa mở vùng này':G.fade&&G.fade.to!==r?'đang dịch chuyển':mpBossWhy(r);
 if(bad&&MP.bwait){mpBxSend(mpStr(S.name,16)+' không vào được phòng trùm ('+bad+')');return}
 const R=REGIONS[r];if(!R)return;const x=R.arena[0]+130+rand(0,90),y=(TOP+BOT)/2+rand(-40,40);callout('Cả tổ vào đấu trường!','#8fe3a8');
 if(r===REG.id){P.x=x;P.y=y;dustRing(P.x,P.y);sfx('dodge')}else travel(r,x,y)}
function mpBvTick(){const B=MP.bv,age=B?Date.now()-B.t:0;
 if(!B);else if(B.st==='wait'&&age>20000){mpBvSend('bvx',{vid:B.vid,why:'quá thời gian chờ'});mpBvEnd('có người chưa trả lời')}
 else if(B.st==='vote'&&age>20000){mpBvSend('bva',{vid:B.vid,ok:0,why:'không trả lời'});mpBvEnd('')}
 else if((B.st==='ask'||B.st==='solo')&&age>20000)mpBvEnd('');
 if(MP.goBoss!=null&&G&&!G.fade&&REG.id===MP.goBoss&&mode!=='title'){const f=G.foes.find(g=>g.type===REG.boss&&!g.dead);MP.goBoss=null;
  if(MP.bwait){const why=mpBossWhy(REG.id);if(why)mpBxSend(mpStr(S.name,16)+' không vào được phòng trùm ('+why+')');else{if(P.x<ARENA[0]+40)P.x=ARENA[0]+130;MP.bwait.got[MP.pid]=1;mpBvSend('bin',{vid:MP.bwait.vid})}}
  else if(f&&f.mode==='idle'){if(P.x<ARENA[0]+40)P.x=ARENA[0]+130;startBoss(f)}}
 const W=MP.bwait;if(W){
  if(W.need.every(k=>W.got[k])){W.ok=1;MP.bwait=null;if(REG.id===W.r&&G&&!G.fade){const f=G.foes.find(g=>g.type===REG.boss&&!g.dead);if(f&&f.mode==='idle'){if(P.x<ARENA[0]+40)P.x=ARENA[0]+130;startBoss(f)}}}
  else if(Date.now()-W.t>25000){const miss=W.need.filter(k=>!W.got[k]).map(k=>k===MP.pid?S.name:((MP.party&&MP.party.mem[k])||{}).n||'Đồng đội');mpBxSend(miss.map(n=>mpStr(n,16)).join(', ')+' không vào được phòng trùm')}}
 mpBvR(1)}
function mpBvR(tick){let el=$('#mpbv');if(!el){el=document.createElement('div');el.id='mpbv';el.className='pe';document.getElementById('hud').appendChild(el)}
 const B=MP.bv;if(!B){el.hidden=true;el._k='';return}el.hidden=false;const left=Math.max(0,20-Math.floor((Date.now()-B.t)/1000));const F=FOES[B.b],bn=F?F.n:'trùm';
 const k=B.st+(B.votes?Object.keys(B.votes).length:0)+'|'+left;if(el._k===k)return;el._k=k;
 if(B.st==='solo'){el.innerHTML=`<b>⚔ ${esc(bn)}</b><span>Phía trước là <b>đấu trường trùm</b>. Vào rồi sẽ bị khoá trong đấu trường cho tới khi hạ trùm hoặc gục ngã. Bạn có muốn vào không? (${left}s)</span><div><button class="sbtn" data-bv="solo">Vào đánh</button><button class="sbtn alt" data-bv="no">Để sau</button></div>`}
 else if(B.st==='ask'){const n=mpMates().length+1;el.innerHTML=`<b>⚔ ${esc(bn)}</b><span>Bạn đang trong tổ ${n} người. Vào đánh trùm cần <b>cả tổ đồng ý</b>, sau đó mọi người sẽ được dịch chuyển vào đấu trường cùng lúc.</span><div><button class="sbtn" data-bv="go">Hỏi cả tổ</button><button class="sbtn alt" data-bv="no">Để sau</button></div>`}
 else if(B.st==='wait'){el.innerHTML=`<b>⚔ ${esc(bn)}</b><span>Đang chờ cả tổ đồng ý… (${left}s)</span><div class="bvl">${B.mem.map(k=>{const m=MP.party.mem[k]||{n:'?'};return`<i class="${B.votes[k]?'ok':''}">${B.votes[k]?'✓':'…'} ${esc(m.n)}</i>`}).join('')}</div><div><button class="sbtn alt" data-bv="cancel">Huỷ</button></div>`}
 else el.innerHTML=`<b>⚔ ${esc(bn)}</b><span><b>${esc(B.from)}</b> muốn cả tổ vào đánh trùm ở <b>${esc(mpReg(B.r))}</b>. Đồng ý thì bạn sẽ được dịch chuyển vào đấu trường. (${left}s)</span><div><button class="sbtn" data-bv="yes">Đồng ý</button><button class="sbtn alt" data-bv="nay">Từ chối</button></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('#mpbv [data-bv]');if(!b)return;sfx('ui');const B=MP.bv;if(!B)return;const a=b.dataset.bv;
 if(a==='solo')mpSoloGo();else if(a==='go')mpBvStart();else if(a==='no')mpBvEnd('');else if(a==='cancel'){mpBvSend('bvx',{vid:B.vid,why:'người hỏi đã huỷ'});mpBvEnd('')}
 else if(a==='yes'){mpBvSend('bva',{vid:B.vid,ok:1});B.st='sent';el_wait(B)}else if(a==='nay'){mpBvSend('bva',{vid:B.vid,ok:0});mpBvEnd('')}});
function el_wait(B){const el=$('#mpbv');if(el){el._k='';el.innerHTML=`<b>⚔ ${esc(FOES[B.b]?FOES[B.b].n:'')}</b><span>Đã đồng ý. Đang chờ những người khác…</span>`}}
const _bossKilledBV=bossKilled;bossKilled=function(f){MP.bok=null;const r=REG.id,t=f&&f.type;
 if(MP.pch&&MP.party&&t&&!G.inst&&!f.hb&&!MP.tkGive)mpBvSend('bk',{r,t});MP.tk=null;MP.tkWin=null;return _bossKilledBV(f)};
// ----- thắng chung tổ: gục giữa trận nhưng đồng đội hạ được trùm thì vẫn tính là thắng -----
MP.tk=null;MP.tkWin=null;
function mpTkTick(){if(!G||typeof mode==='undefined'||mode==='title'||G.inst)return;
 if(P&&P.dead&&G.boss&&MP.party&&!MP.tk&&(mpBossAllowed()||mpMatesHere().length))MP.tk={r:REG.id,t:G.boss.type,ts:Date.now()};
 if(MP.tk&&Date.now()-MP.tk.ts>20*60000)MP.tk=null;
 const W=MP.tkWin;if(W&&REG.id===W.r&&!G.fade){const f=G.foes.find(g=>g.type===W.t&&!g.dead);MP.tkWin=null;if(f)mpTkGive(f)}}
function mpTkGive(f){MP.tk=null;MP.tkWin=null;f.hp=0;MP.tkGive=1;try{killFoe(f)}finally{MP.tkGive=0}
 ui.sys('<b>Tổ đội chiến thắng!</b>','Đồng đội đã hạ <b>'+esc(FOES[f.type].n)+'</b>. Bạn gục giữa trận nhưng vẫn được tính là đã thắng trùm.')}
function mpTeamWin(q){if(!q||!G||!MP.party||!MP.party.mem[q.id]||!FOES[q.t]||!FOES[q.t].boss)return;const r=mpNum(q.r,0,99)|0;
 const K=MP.tk,inFight=G.boss&&G.boss.type===q.t&&r===REG.id;
 if(!inFight&&!(K&&K.r===r&&K.t===q.t))return;
 if(r!==REG.id||G.fade||mode==='title'||G.inst){MP.tkWin={r,t:q.t};return}
 const f=G.foes.find(g=>g.type===q.t&&!g.dead);if(f)mpTkGive(f);else MP.tk=null}
const _startBossBV=startBoss;
const mpNeedAsk=f=>f&&f.mode==='idle'&&FOES[f.type]&&FOES[f.type].boss&&!f.hb&&!G.inst&&(mpGateOn()?!mpBossAllowed():!MP.soloOk);
function mpSoloAsk(f){P.x=Math.min(P.x,ARENA[0]-30);if(MP.bv)return;if(MP.askT&&Date.now()-MP.askT<2500)return;MP.askT=Date.now();
 MP.bv={st:'solo',b:(typeof ASW!=='undefined'&&ASW)||f.type,r:REG.id,t:Date.now()};sfx('ting');mpBvR()}
function mpSoloGo(){const B=MP.bv;MP.bv=null;mpBvR();if(!B||B.r!==REG.id)return;const f=G.foes.find(g=>g.type===REG.boss&&!g.dead);if(!f||f.mode!=='idle')return;
 MP.soloOk=1;P.x=ARENA[0]+130;dustRing(P.x,P.y);sfx('dodge');startBoss(f);MP.soloOk=0}
const mpWaitHold=f=>{if(!MP.bwait||!f||f.mode!=='idle'||!FOES[f.type]||!FOES[f.type].boss)return 0;const W=MP.bwait,n=W.need.filter(k=>W.got[k]).length;if(!MP.holdT||Date.now()-MP.holdT>2500){MP.holdT=Date.now();callout('Chờ cả tổ vào phòng trùm… '+n+'/'+W.need.length,'#8fe3a8',P.x,P.y-140)}return 1};
startBoss=function(f){if(mpWaitHold(f))return;if(mpNeedAsk(f)){mpGateOn()?mpBossAsk(f):mpSoloAsk(f);return}return _startBossBV(f)};
const _dmgFoeBV=dmgFoe;
dmgFoe=function(f,mul,o){if(mpWaitHold(f))return 0;if(mpNeedAsk(f)){mpGateOn()?mpBossAsk(f):mpSoloAsk(f);return 0}return _dmgFoeBV(f,mul,o)};
// ----- chiêu hỗ trợ của Mục sư có tác dụng lên đồng đội cùng tổ -----
const MP_BUFF={holy:1,angel:1,sanct:1};
const _castBF=cast;cast=function(i){const id=skl()[i],c0=P&&P.cd?P.cd[i]:0;_castBF(i);
 try{if(MP_BUFF[id]&&P.cd[i]>(c0||0)+.01&&MP.pch&&mpMatesHere().length)MP.pch.send({type:'broadcast',event:'bf',payload:{id:MP.pid,k:id,x:Math.round(P.x),y:Math.round(P.y),r:REG.id,n:mpStr(S.name,16)}}).catch(()=>{})}catch(e){}};
MP.sanct=[];
function mpBuffGot(q){if(!q||!MP_BUFF[q.k]||!G||!P||P.dead||G.inst||mode==='title'||(mpNum(q.r,0,99)|0)!==REG.id)return;
 const x=mpNum(q.x,-500,20000),y=mpNum(q.y,-500,3000),d=Math.hypot(P.x-x,(P.y-y)*1.6),n=mpStr(q.n,16)||'Mục sư';
 if(q.k==='holy'&&d<340){const h=Math.round(D.hp*.3);P.hp=Math.min(D.hp,P.hp+h);num(P.x,P.y-96,'+'+h,'heal');sparkRise(P.x,P.y,'#ffe48a',14);callout(n+' · Ánh Sáng Thánh','#ffe48a',P.x,P.y-130);sfx('heal')}
 else if(q.k==='angel'&&d<700){P.buffs.allyAngel=8;sparkRise(P.x,P.y,'#fff1c1',20);callout(n+' · Thiên Thần Giáng','#fff1c1',P.x,P.y-130);sfx('heal')}
 else if(q.k==='sanct'){MP.sanct.push({x,y,t:5,k:0});fx('pillar',x,y,{col:'rgba(255,243,196,1)',d:.6,r:50})}}
let mpBfLast=performance.now();
function mpBuffTick(){const now=performance.now(),dt=Math.min(.5,(now-mpBfLast)/1000);mpBfLast=now;if(!G||!P||P.dead||mode!=='play')return;
 if(P.buffs.allyAngel&&P.hp<D.hp)P.hp=Math.min(D.hp,P.hp+D.hp*.04*dt);
 for(const z of MP.sanct){z.t-=dt;z.k-=dt;if(z.k<=0){z.k=.5;ring(z.x,z.y,150,'#fff3c4');if(Dd(P,z)<160&&P.hp<D.hp){const h=Math.round(D.hp*.02);P.hp=Math.min(D.hp,P.hp+h);num(P.x,P.y-90,'+'+h,'heal')}}}
 MP.sanct=MP.sanct.filter(z=>z.t>0)}
// cánh thiên thần do đồng đội ban: chỉ hồi máu, vẫn hiện đôi cánh
const _drawPlayerBF=drawPlayer;drawPlayer=function(c){const a=P.buffs.allyAngel&&!P.buffs.angel;if(a)P.buffs.angel=P.buffs.allyAngel;try{return _drawPlayerBF(c)}finally{if(a)delete P.buffs.angel}};
// đi cùng đồng đội trong vùng: +10% kinh nghiệm
const _gainXPMP=gainXP;gainXP=function(n){return _gainXPMP(n*(mpMatesHere().length?1.1:1))};

// ----- HUD tổ đội + nút 👥 -----
function mpHud(){let el=$('#mpparty');if(!el){el=document.createElement('div');el.id='mpparty';document.getElementById('hud').appendChild(el)}
 const M=MP.party?Object.entries(MP.party.mem):[];if(!M.length){el.hidden=true;return}el.hidden=false;
 el.innerHTML=M.map(([k,m])=>{const off=Date.now()-m.t>12000,here=m.r===REG.id&&!m.inst;return`<div class="mpm ${off?'off':''}"><b>${esc(m.n)}</b><small>Lv${m.l} · ${off?'mất kết nối':m.inst?'đang thử thách':here?'cùng vùng':esc(mpReg(m.r))}</small><i style="width:${off?0:m.h}%" class="${m.h<35?'lo':''}"></i></div>`}).join('')}
const mpb=document.createElement('div');mpb.id='mpbtn';mpb.className='pe';mpb.title='Người chơi / Tổ đội (P)';mpb.innerHTML='👥<b></b>';document.getElementById('hud').appendChild(mpb);
mpb.addEventListener('click',()=>{sfx('ui');mpOpen()});
let mpBP=0;function mpBtnPos(){const nw=Date.now();if(nw-mpBP<600)return;mpBP=nw;const tm=document.querySelector('#t-sgl')||document.querySelector('#t-sys'),mini=$('#mini'),anchor=tm&&tm.offsetParent?tm:mini;if(!anchor||!anchor.offsetParent)return;
 const r=anchor.getBoundingClientRect(),h=$('#hud').getBoundingClientRect(),w=mpb.offsetWidth||40;mpb.style.left=(r.left-h.left-w-8)+'px';mpb.style.top=(r.top-h.top+(anchor===mini?0:(r.height-mpb.offsetHeight)/2))+'px';
 const pf=$('#pf'),pp=$('#mpparty');if(pf&&pp&&!pp.hidden){const q=pf.getBoundingClientRect();if(G&&G.boss){pp.style.left=(q.left-h.left)+'px';pp.style.top=(q.bottom-h.top+6)+'px';pp.style.width=Math.max(160,q.width)+'px'}else{pp.style.left=(q.right-h.left+10)+'px';pp.style.top=(q.top-h.top+4)+'px';pp.style.width=Math.max(90,parseFloat(mpb.style.left)-(q.right-h.left)-24)+'px'}}
 const n=MP.n,b=mpb.querySelector('b'),nt=n?String(n):'';if(b.textContent!==nt)b.textContent=nt;if(b.hidden!==!n)b.hidden=!n;mpb.classList.toggle('pt',!!MP.party);mpb.classList.toggle('off',!mpOnline())}

// ----- bảng 👥 -----
const mpw=document.createElement('div');mpw.id='mpw';mpw.className='ly ov';mpw.hidden=true;document.querySelector('#title').parentNode.appendChild(mpw);
function mpPanel(){const on=mpOnline(),here=MP.ok;const list=[...MP.others.values()].filter(o=>o.c).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x));
 const M=MP.party?Object.entries(MP.party.mem):[];const full=MP.party&&M.length+1>=MP_MAXP;
 mpw.innerHTML=`<div class="panel mpp"><div class="bkh"><h2>👥 Chơi chung</h2><small>${!CL_CFG?'Bản game này chưa gắn máy chủ':!on?'Đang tắt trực tuyến':G&&G.inst?'Đang trong Thử Thách (chơi riêng)':here?esc(mpReg(REG.id))+' · '+(MP.n?MP.n+' người chơi khác':'chưa có ai khác'):'Đang kết nối…'}</small></div>
 <div class="mp-cols"><div class="mp-col"><h4>NGƯỜI CHƠI CÙNG VÙNG</h4><div class="mp-l">${!on?'<p class="dim">Bật "Chơi trực tuyến" ở dưới để thấy người khác.</p>':list.length?list.map(o=>{const mate=MP.party&&o.pt===MP.party.id;
  return`<div class="mp-r"><span><b>${esc(o.n)}</b><small>${esc(CLASSES[o.c]?CLASSES[o.c].n:'')} · Lv${o.l}${o.pt&&!mate?' · đã có tổ':''}</small></span>${mate?'<em>Đồng đội</em>':`<button class="sbtn" data-mp="inv" data-id="${esc(o.id)}" ${full||(o.invT&&Date.now()-o.invT<8000)?'disabled':''}>${o.invT&&Date.now()-o.invT<8000?'Đã mời':'Mời tổ đội'}</button>`}</div>`}).join(''):'<p class="dim">Chưa thấy ai trong vùng này. Rủ bạn bè vào cùng vùng nhé!</p>'}</div></div>
 <div class="mp-col"><h4>TỔ ĐỘI ${MP.party?'('+(M.length+1)+'/'+MP_MAXP+')':''}</h4><div class="mp-l">${MP.party?`<div class="mp-r me"><span><b>${esc(S.name)} (bạn)</b><small>Lv${S.lv} · ${esc(mpReg(REG.id))}</small></span></div>`+M.map(([k,m])=>`<div class="mp-r"><span><b>${esc(m.n)}</b><small>Lv${m.l} · ${Date.now()-m.t>12000?'mất kết nối':esc(mpReg(m.r))}</small></span></div>`).join(''):'<p class="dim">Chưa có tổ. Bấm "Mời tổ đội" bên cạnh một người chơi.<br>Cùng vùng với đồng đội: <b>+10% kinh nghiệm</b> và <b>máu trùm dùng chung</b> – ai đánh cũng trừ, trùm gục thì cả tổ nhận thưởng.</p>'}</div>
  ${MP.party?'<button class="sbtn alt" data-mp="leave">Rời tổ</button>':''}</div></div>
 <h4>CHAT NHANH</h4><div class="mp-chat">${MP_CHAT.map((t,i)=>`<button class="sbtn alt" data-mp="q" data-i="${i}" ${!here?'disabled':''}>${t}</button>`).join('')}</div>
 <label class="acc-auto"><input type="checkbox" id="mpon" ${on?'checked':''} ${CL_CFG?'':'disabled'}> Chơi trực tuyến (thấy người chơi khác)</label>
 <button data-a="close" hidden></button></div>`}
let mpPT=0;function mpPanelR(){if(mpw.hidden||mpPT)return;mpPT=setTimeout(()=>{mpPT=0;if(!mpw.hidden)mpPanel()},150)}
function mpOpen(){if(typeof mode!=='undefined'&&mode==='title')return;mpPanel();mpw.hidden=false}
mpw.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;sfx('ui');if(b.dataset.a==='close'){mpw.hidden=true;return}
 const a=b.dataset.mp;if(a==='inv')mpInvite(b.dataset.id);else if(a==='leave')mpPartyLeave();
 else if(a==='q'){const i=+b.dataset.i;if(MP.ch)MP.ch.send({type:'broadcast',event:'q',payload:{id:MP.pid,i}}).catch(()=>{});if(MP.pch)MP.pch.send({type:'broadcast',event:'q',payload:{id:MP.pid,i}}).catch(()=>{});callout(MP_CHAT[i],'#ffffff');mpw.hidden=true}
 mpPanelR()});
mpw.addEventListener('change',e=>{if(e.target.id==='mpon'){SET.online=e.target.checked;saveSet();if(!SET.online){mpLeave();mpPartyLeave(1)}mpPanel()}});
if(typeof XMAP!=='undefined')XMAP.mpw='[data-a=close]';
addEventListener('keydown',e=>{if(e.code==='KeyP'&&!e.repeat&&typeof mode!=='undefined'&&mode==='play'&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName||'')){if(mpw.hidden)mpOpen();else mpw.hidden=true}});

// ----- vòng lặp mạng -----
setInterval(()=>{const want=mpOnline()?mpWhere():'';
 if(want!==MP.key&&!(want===''&&MP.key&&typeof mode!=='undefined'&&mode!=='title'&&G&&G.fade)){if(want)mpJoin(want);else mpLeave()}
 if(MP.ok)mpSend(0);
 const now=Date.now();if(MP.pch&&now-MP.stT>2500){MP.stT=now;mpPstSend();mpHud()}
 if(now-MP.bdT>250){MP.bdT=now;mpBdFlush()}
 try{mpBvTick()}catch(e){}
 try{mpTkTick()}catch(e){}
 try{mpBuffTick()}catch(e){}
 if(MP.inv)mpInvR();mpBtnPos();
 if(typeof mode!=='undefined'&&mode==='title'&&MP.party&&!mpOnline())mpPartyLeave(1);
},120);
addEventListener('pagehide',()=>{mpLeave();if(MP.pch)try{MP.pch.send({type:'broadcast',event:'bye',payload:{id:MP.pid}})}catch(e){}});
// tải lại trang trong lúc đang có tổ → vào lại tổ cũ
{const id=(()=>{try{return sessionStorage.getItem('hd_party')}catch(e){return null}})();if(id&&CL_CFG){const _bp=beginPlay;let done=0;beginPlay=function(...a){const r=_bp(...a);if(!done&&mpOnline()){done=1;mpPartyJoin(id,'')}return r}}}
{const st=document.createElement('style');st.textContent=`#mpw{z-index:94}
#mpbtn{position:absolute;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;font-size:20px;background:#0b0710b8;border:1px solid #ffd16655;cursor:pointer;z-index:6}
#mpbtn:hover{border-color:#ffd166}#mpbtn.pt{border-color:#8fe3a8}#mpbtn.off{opacity:.55}
#mpbtn b{position:absolute;right:-6px;top:-6px;min-width:18px;height:18px;border-radius:9px;background:#4fd27a;color:#0b1a10;font:800 11px/18px 'Be Vietnam Pro';text-align:center;padding:0 4px}
#mpparty{position:absolute;display:flex;gap:6px;z-index:4;pointer-events:none}
.mpm{position:relative;flex:0 1 150px;min-width:84px;padding:4px 8px 7px;border-radius:9px;background:#0b0710c0;border:1px solid #8fe3a855;overflow:hidden}
.mpm b{display:block;font:800 12px 'Be Vietnam Pro';color:#d9ffe5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mpm small{display:block;font:600 10px 'Be Vietnam Pro';color:#9fb3c9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mpm i{position:absolute;left:0;bottom:0;height:3px;background:#5fe37a}.mpm i.lo{background:#ff5a5a}.mpm.off{opacity:.55}
#mpbv{position:absolute;left:50%;top:calc(9*var(--u));transform:translateX(-50%);width:min(440px,86%);display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 14px;border-radius:14px;background:#140c22f2;border:1px solid #ffb13d;z-index:21;font:600 13px 'Be Vietnam Pro';color:#fff;box-shadow:0 8px 24px #0008;text-align:center}#mpbv>b{font:800 17px 'Baloo 2';color:#ffd27a}#mpbv div{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}#mpbv .bvl i{font-style:normal;padding:2px 8px;border-radius:99px;background:#ffffff14;color:#c8d6e8}#mpbv .bvl i.ok{background:#2f6a3f;color:#d9ffe5}
#mpinv{position:absolute;left:50%;top:calc(9*var(--u));transform:translateX(-50%);display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:12px;background:#140c22ee;border:1px solid #8fe3a8;z-index:20;font:600 14px 'Be Vietnam Pro';color:#fff;box-shadow:0 8px 24px #0008}
#mpinv .sbtn{min-height:30px;padding:3px 12px;font-size:13px}
.mpp{width:min(760px,calc(100cqw - 20px));max-height:calc(100cqh - 16px);overflow:hidden!important;padding:12px 16px 10px;text-align:left;display:flex;flex-direction:column;gap:7px}
.mpp h4{margin:0!important;font-size:12px!important;letter-spacing:.12em;color:#ffd27a!important}
.mp-cols{display:grid;grid-template-columns:1.25fr 1fr;gap:10px;min-height:0}.mp-col{display:flex;flex-direction:column;gap:5px;min-height:0}.mp-col>.sbtn{align-self:flex-start;min-height:28px;padding:2px 12px;font-size:12px}
.mp-l{display:flex;flex-direction:column;gap:4px;max-height:min(200px,calc(100cqh - 230px));overflow-y:auto;scrollbar-width:thin;scrollbar-color:#ffb13d55 transparent;padding-right:3px}
.mp-r{display:flex;align-items:center;gap:8px;padding:5px 9px;border-radius:10px;background:#141b2c;border:1px solid #2a3550}.mp-r.me{border-color:#8fe3a866}
.mp-r span{flex:1;min-width:0;display:flex;flex-direction:column}.mp-r b{font-size:13px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mp-r small{font-size:11px;color:#9fb3c9}
.mp-r .sbtn{min-height:28px;padding:2px 10px;font-size:12px;white-space:nowrap}.mp-r em{font-style:normal;font-size:12px;color:#8fe3a8}
.mpp .dim{font-size:12px!important;color:#8ea0b8!important;margin:4px 0!important;line-height:1.45}
.mp-chat{display:flex;flex-wrap:wrap;gap:5px}.mp-chat .sbtn{min-height:28px;padding:2px 10px;font-size:12px}
@container (max-height:420px){.mpp{gap:4px;padding:8px 12px 6px}.mpp .bkh small{font-size:11px}.mp-l{max-height:calc(100cqh - 205px)}.mp-chat .sbtn{min-height:24px;font-size:11px;padding:1px 8px}}
@container (max-width:600px){.mp-cols{grid-template-columns:1fr}}`;document.head.appendChild(st)}
