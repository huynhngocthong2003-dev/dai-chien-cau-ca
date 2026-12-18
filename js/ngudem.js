'use strict';
// ================= GIẤC NGỦ & KẺ XẤU BAN ĐÊM =================
// Ngủ từ 18:00 mới sang ngày. Ngủ ban ngày chỉ chợp mắt 4 tiếng.
// Thế giới chung: giờ chạy theo một người (người vào sớm nhất theo id), và phải TẤT CẢ cùng ngủ mới sang ngày.
// 20:00–4:00: kẻ trộm giật đồ rồi chạy, côn đồ đánh người. Cầm vũ khí, cuốc, rìu, xẻng, liềm để đánh trả. Đèn gần đó làm chúng ngại tới.
const NIGHT_SLEEP=18*60,NAP=240;
const zzOn=()=>typeof NET!=='undefined'&&NET.on&&NET.ch;
const zzPeers=()=>zzOn()?Object.values(NET.peers).filter(P=>performance.now()-P.seen<8000):[];
// ---- ngủ
{const f=sleep;sleep=function(passed,lost){if(passed||!S||G.zzForce)return f(passed,lost);
 if(S.min<NIGHT_SLEEP){// chợp mắt
  const add=Math.min(NAP,26*60-10-S.min);S.min+=add;S.energy=Math.min(S.emax,S.energy+Math.round(S.emax*.3));if(S.hmax)S.hp=Math.min(S.hmax,(S.hp||0)+Math.round(S.hmax*.25));
  if(typeof ui.fadeMap==='function')ui.fadeMap();toast('Chợp mắt '+(add/60|0)+' tiếng. Bây giờ là '+timeStr()+'. Tối (từ 18:00) ngủ mới sang ngày.');save();return}
 if(zzOn()&&zzPeers().length){zzStart(()=>{G.zzForce=1;try{sleep(0)}finally{G.zzForce=0}});return}
 return f(passed,lost)}}
// lời hỏi khi lên giường
{const f=ui.confirm.bind(ui);ui.confirm=function(q,yes){if(typeof q==='string'&&q.startsWith('Đi ngủ?')&&S){
  if(S.min<NIGHT_SLEEP)q='Còn sớm. Chợp mắt 4 tiếng?';else if(zzOn()&&zzPeers().length)q='Đi ngủ? Mọi người trên máy chủ cùng ngủ thì mới sang ngày mới.'}return f(q,yes)}}
// ---- chờ mọi người cùng ngủ
const zzEl=document.createElement('div');zzEl.id='zzc';zzEl.className='wood';zzEl.hidden=true;document.body.appendChild(zzEl);
{const st=document.createElement('style');st.textContent=`#zzc{position:fixed;left:50%;top:38%;transform:translate(-50%,-50%);padding:10px 16px;z-index:7;text-align:center;color:#3a1e0c;font-size:14px;min-width:220px}
#zzc b{display:block;font-size:16px;margin-bottom:3px}#zzc button{margin-top:7px}#zzdim{position:fixed;inset:0;background:rgba(10,14,40,.55);z-index:5;pointer-events:none}`;document.head.appendChild(st)}
const zzDim=document.createElement('div');zzDim.id='zzdim';zzDim.hidden=true;document.body.appendChild(zzDim);
function zzStart(go){G.zz={go,t:0};zzDim.hidden=false;zzEl.hidden=false;zzCard();if(typeof netPos==='function')netPos(1);toast('Bạn đã lên giường. Chờ mọi người cùng ngủ...')}
function zzStop(msg){G.zz=null;zzDim.hidden=true;zzEl.hidden=true;if(typeof netPos==='function')netPos(1);if(msg)toast(msg)}
function zzCard(){const ps=zzPeers(),n=ps.filter(P=>P.z).length+1,tot=ps.length+1,wait=ps.filter(P=>!P.z).map(P=>P.n||'?').slice(0,3);
 zzEl.innerHTML=`<b>Đang ngủ · ${n}/${tot}</b>${wait.length?'Chờ: '+esc(wait.join(', '))+(ps.filter(P=>!P.z).length>3?'…':''):'Mọi người đã ngủ'}<div class="dim" style="font-size:12px">2:00 sáng ai chưa ngủ sẽ ngủ gục.</div><button class="sb alt" data-zzx>Dậy</button>`}
zzEl.addEventListener('click',e=>{if(e.target.closest('[data-zzx]')){sfx('ui');zzStop('Bạn đã dậy.')}});
{const f=movePlayer;movePlayer=function(dt){if(G.zz){G.moving=0;G.walk=0;return}return f(dt)}}
{const f=act;act=function(){if(G.zz)return;return f()}}
{const f=update;update=function(dt){f(dt);if(!G.zz)return;if(!zzOn()||mode!=='play'){const go=G.zz.go;zzStop();go();return}
 G.zz.t+=dt;if(G.zz.t>.5){G.zz.t=0;zzCard()}const ps=zzPeers();if(ps.every(P=>P.z)){const go=G.zz.go;zzStop();go()}}}
// tới 2:00 ngủ gục thì bỏ chờ
{const f=passOut;passOut=function(){if(G.zz){const go=G.zz.go;zzStop();return go()}return f()}}
// ---- giờ chung trong Thế giới chung
function zzLeader(){if(!zzOn())return true;const me=NET.user&&NET.user.id;const ids=[me,...Object.keys(NET.peers).filter(id=>performance.now()-NET.peers[id].seen<8000)].filter(Boolean).sort();return ids[0]===me}
function tmGot(q){if(!q||!S||!zzOn()||typeof q.min!=='number')return;const ids=[NET.user.id,q.id].sort();if(ids[0]===NET.user.id&&q.id!==NET.user.id&&zzLeader())return;
 const m=Math.max(360,Math.min(26*60-10,Math.round(q.min/10)*10));if(Math.abs(m-S.min)>=20){S.min=m}}
let tmT=0;{const f=update;update=function(dt){f(dt);if(!zzOn()||mode!=='play'||!S)return;tmT+=dt;if(tmT<2)return;tmT=0;
 if(zzLeader())try{NET.ch.send({type:'broadcast',event:'tm',payload:{id:NET.user.id,min:S.min}})}catch(e){}}}
// người khác đang ngủ: vẽ chữ Z bay lên
{const f=peerDraw;peerDraw=function(P){f(P);if(!P.z)return;const X=P.x*16,Y=P.y*16-26,t=G.t;ctx.fillStyle='#e8f0ff';
 for(let i=0;i<2;i++){const k=((t*.8+i*.5)%1),x=X+4+k*6,y=Y-k*10,s=i?2:3;ctx.globalAlpha=1-k;ctx.fillRect(x,y,s*2,1);ctx.fillRect(x+s*2-1-1,y+1,1,1);ctx.fillRect(x+s-1,y+2,1,1);ctx.fillRect(x,y+s,s*2,1)}ctx.globalAlpha=1}}

// =============== KẺ XẤU ===============
const KX={trom:{n:'Kẻ trộm',hp:16,sp:3.1,L:{skin:'#d8a070',hair:'#141414',shirt:'#2a2a38',pants:'#16161e',hat:1}},
 condo:{n:'Côn đồ',hp:34,sp:2.5,dmg:8,L:{skin:'#c88a58',hair:'#3a2418',shirt:'#8a2a2a',pants:'#26262a'}}};
G.kx=[];let kxT=0,kxMap='',KXID=0,kxNT=0;G.kxRole=null;G.kxHost=null;G.kxLoot={};
// Thế giới chung (làng, Miền Hoang): máy có mã nhỏ nhất trên cùng bản đồ làm "chủ" — sinh kẻ xấu, cho chúng đuổi người gần nhất, gửi vị trí 5 lần/giây.
// Người khác chém thì gửi cú chém về chủ. Ai bị giật đồ thì máy người đó giữ sổ; kẻ trộm bị hạ thì ai cũng nhận lại đồ của mình.
const kxMe=()=>typeof NET!=='undefined'&&NET.user?NET.user.id:'me';
const KX_NET=['lang','hoang'];
function kxSend(ev,payload){try{if(NET.ch)NET.ch.send({type:'broadcast',event:ev,payload})}catch(e){}}
function kxPeers(){const L=[];if(!zzOn()||!KX_NET.includes(S.map))return L;const now=performance.now();for(const id in NET.peers){const P=NET.peers[id];if(P&&P.map===S.map&&now-(P.seen||0)<6000&&Math.hypot(P.x-S.px,P.y-S.py)<40)L.push({id,x:P.x,y:P.y})}return L}
function kxRoleNow(){if(!zzOn()||!NET.user||!KX_NET.includes(S.map))return null;const me=NET.user.id;let h=me;for(const p of kxPeers())if(p.id<h)h=p.id;G.kxHost=h;return h===me?'host':'peer'}
// độ khó tăng theo số ngày đã sống ở vườn: mỗi 7 ngày lên một bậc (chơi thong thả thì tăng chậm hơn nửa)
const kxLv=()=>{if(!S)return 0;const l=Math.min(12,Math.floor(S.days/7));return S.pace==='thong'?l>>1:l};
const kxNight=()=>S&&S.min>=20*60-Math.min(60,kxLv()*10);
const KX_LIGHT=['den','duoc','denlong','longden'];
function kxLit(m,x,y,r){for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const o=m.obj[key(x+a,y+b)];if(o&&KX_LIGHT.includes(o.k))return true}return false}
function kxSpawn(m,cx=S.px,cy=S.py){for(let t=0;t<14;t++){const a=Math.random()*6.283,d=11+Math.random()*4,x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d;
  if(x<1||y<1||(!m.wild&&(x>m.w-2||y>m.h-2)))continue;if(blocked(m,x,y)||m.get(Math.floor(x),Math.floor(y))==='W')continue;if(kxLit(m,Math.floor(x),Math.floor(y),5))continue;
  const lv=kxLv(),r=Math.random();const k=KX.matna&&S.bm&&S.bm.mn&&lv>=2&&r<Math.min(.35,.08+lv*.03)?'matna':S.days>=4&&r<Math.min(.7,.4+lv*.03)?'condo':'trom';const K=KX[k],hp=Math.round(K.hp*(1+lv*.12));
  G.kx.push({k,x,y,hp,mx:hp,sp:K.sp+Math.min(.5,lv*.04),t:0,dir:0,walk:0,st:'come',cd:0,loot:[],gold:0,fl:0,life:0});return}}
function kxStealMe(i,k){const B=G.kxLoot[i]||(G.kxLoot[i]={l:[],g:0});const L=S.inv.map((s,j)=>[s,j]).filter(([s,j])=>s&&ITEMS[s.id]&&!['tool','special','weapon'].includes(ITEMS[s.id].t)&&j!==S.sel);
 if(L.length){const[s]=L[Math.random()*L.length|0];const n=Math.min(s.n,1+(Math.random()*4|0));takeItem(s.id,n);B.l.push([s.id,n]);toast(KX[k].n+' giật mất '+n+' '+ITEMS[s.id].n+'! Đuổi theo đánh để lấy lại.');}
 else{const g=Math.min(150,Math.floor(S.gold*.05));if(g<=0)return false;S.gold-=g;B.g+=g;toast('Kẻ trộm móc túi mất '+g+'đ! Đuổi theo đánh để lấy lại.')}
 sfx('no');return true}
function kxSteal(q){if(!kxStealMe(q.i,q.k))return false;q.bag=1;q.st='flee';q.life=0;return true}
function kxMove(q,m,tx,ty,sp,dt){const dx=tx-q.x,dy=ty-q.y,l=Math.hypot(dx,dy)||1;let nx=q.x+dx/l*sp*dt,ny=q.y+dy/l*sp*dt;
 if(!blocked(m,nx,q.y))q.x=nx;else{const s=Math.sign(dy)||1;if(!blocked(m,q.x,q.y+s*sp*dt))q.y+=s*sp*dt}
 if(!blocked(m,q.x,ny))q.y=ny;else{const s=Math.sign(dx)||1;if(!blocked(m,q.x+s*sp*dt,q.y))q.x+=s*sp*dt}
 q.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);q.walk+=dt}
{const f=update;update=function(dt){f(dt);if(!S||mode!=='play')return;const m=curMap();if(!m)return;
 if(kxMap!==S.map){kxMap=S.map;G.kx=[]}
 const ok=['farm','lang','hoang'].includes(S.map)&&!G.zz;if(!ok||G.pause){return}
 const role=kxRoleNow();if(role!==G.kxRole){if(role==='peer'||G.kxRole==='peer')G.kx=[];G.kxRole=role}
 if(role==='peer'){const now=performance.now();for(const q of G.kx){q.life+=dt;if(q.fl>0)q.fl-=dt;const k=Math.min(1,dt*10),dx=q.tx-q.x,dy=q.ty-q.y;q.x+=dx*k;q.y+=dy*k;if(Math.abs(dx)+Math.abs(dy)>.03)q.walk+=dt}
  G.kx=G.kx.filter(q=>now-q.seen<1500&&q.hp>0);return}
 const pl=[{id:'me',x:S.px,y:S.py}].concat(role==='host'?kxPeers():[]),np=pl.length-1;
 kxT-=dt;if(kxT<=0){kxT=1;if(kxNight()&&S.days>=1&&G.kx.length<(S.map==='hoang'?3:2)+Math.floor(kxLv()/3)+Math.min(3,np)&&Math.random()<(S.pace==='thong'?1/70:1/40)*(1+kxLv()*.25)*(1+np*.5)){const c=pl[Math.random()*pl.length|0];kxSpawn(m,c.x,c.y)}}
 for(const q of G.kx){if(!q.i)q.i=kxMe().slice(0,6)+'.'+(++KXID);const K=KX[q.k];q.t+=dt;q.life+=dt;if(q.fl>0)q.fl-=dt;if(q.cd>0)q.cd-=dt;if(q.kb>0){q.kb-=dt;const nx=q.x+q.kx2*dt,ny=q.y+q.ky2*dt;if(!blocked(m,nx,ny)){q.x=nx;q.y=ny}continue}
  let tg=pl[0],d=1e9;for(const p of pl){const e=Math.hypot(p.x-q.x,p.y-q.y);if(e<d){d=e;tg=p}}
  if(!kxNight()&&q.st!=='flee'){q.st='flee';q.life=0}
  if(q.st==='flee'){kxMove(q,m,q.x+(q.x-tg.x),q.y+(q.y-tg.y),(q.sp||K.sp)*1.15,dt);if(d>17||q.life>12)q.gone=1;continue}
  if(d>22){q.gone=1;continue}
  kxMove(q,m,tg.x,tg.y,q.sp||K.sp,dt);
  if(d<.75&&q.cd<=0){const dmg=Math.round((K.dmg||0)*(1+kxLv()*.1))+(Math.random()*4|0);
   if(tg.id==='me'){if(S.hp>0){if(q.k==='trom'){if(!kxSteal(q)){q.st='flee'}}else{q.cd=1.3;if(typeof hurt==='function')hurt(dmg,q)}}}
   else if(q.k==='trom'){q.bag=1;q.st='flee';q.life=0;kxSend('kxs',{to:tg.id,i:q.i,k:q.k})}
   else{q.cd=1.3;kxSend('kxa',{to:tg.id,d:dmg,x:+q.x.toFixed(2),y:+q.y.toFixed(2)})}}}
 G.kx=G.kx.filter(q=>!q.gone&&q.hp>0);
 if(role==='host'&&np>0){kxNT-=dt;if(kxNT<=0){kxNT=.2;kxSend('kx',{h:NET.user.id,map:S.map,L:G.kx.slice(0,12).map(q=>[q.i,q.k,+q.x.toFixed(2),+q.y.toFixed(2),Math.max(0,Math.round(q.hp)),q.mx||KX[q.k].hp,q.dir|0,q.bag||(q.loot&&q.loot.length)||q.gold?1:0])})}}}}
// đánh trả
const KX_TOOL={cuoc:4,riu:5,xeng:4,liem:3};
function kxHit(q,dmg,by,ax,ay){if(typeof MFX!=='undefined')MFX.push({k:'num',x:q.x,y:q.y-1.6,n:dmg,c:'#fff',t:0,d:.7});
 if(G.kxRole==='peer'){q.fl=.18;sfx('hit');kxSend('kxh',{i:q.i,d:dmg,by:kxMe(),ax:+S.px.toFixed(2),ay:+S.py.toFixed(2)});return}
 by=by||kxMe();q.hp-=dmg;q.fl=.18;sfx('hit');const a=Math.atan2(q.y-(isFinite(ay)?ay:S.py),q.x-(isFinite(ax)?ax:S.px));q.kb=.15;q.kx2=Math.cos(a)*6;q.ky2=Math.sin(a)*6;
 if(q.k==='trom'&&q.st!=='flee'){q.st='flee';q.life=0}
 if(q.hp<=0){sfx('die');if(G.kxRole==='host'&&q.i)kxSend('kxd',{i:q.i,k:q.k,by});kxDead(q.i,q.k,by,q)}}
// kẻ xấu bị hạ: ai bị giật đồ thì nhận lại; người ra đòn cuối nhận thưởng
function kxDead(i,k,by,q){let back=0,gold=0;const B=i&&G.kxLoot[i];if(B){for(const[id,n]of B.l)if(addItem(id,n))back+=n;if(B.g){S.gold+=B.g;gold=B.g}delete G.kxLoot[i]}
 if(q){for(const[id,n]of(q.loot||[]))if(addItem(id,n))back+=n;if(q.gold){S.gold+=q.gold;gold+=q.gold}}
 if(!KX[k])return;
 if(by!==kxMe()){if(back||gold)toast('Có người hạ '+KX[k].n.toLowerCase()+', bạn lấy lại được đồ!','lv');return}
 if(KX[k].win){KX[k].win(q||{k})}
 else if(k==='condo'){const g=30+(Math.random()*50|0);S.gold+=g;toast('Đánh đuổi côn đồ! Nhặt được '+g+'đ.','lv')}
 else toast(back||gold?'Bắt được kẻ trộm, lấy lại đồ!':'Đuổi được kẻ trộm!','lv');S.st.kx=(S.st.kx||0)+1;gainXp('forage',10)}
function kxNetMsg(ev,q){if(!q||!S||typeof NET==='undefined'||!NET.user||mode!=='play')return;const me=NET.user.id;
 if(ev==='kx'){if(G.kxRole!=='peer'||q.h!==G.kxHost||q.map!==S.map||!Array.isArray(q.L))return;const now=performance.now(),old={};for(const o of G.kx)old[o.i]=o;const L=[];
  for(const r of q.L.slice(0,12)){if(!Array.isArray(r))continue;const[i,k,x,y,hp,mx,dir,bag]=r;if(!KX[k]||!isFinite(x)||!isFinite(y)||typeof i!=='string')continue;
   const o=old[i]||{i,k,x,y,t:0,walk:0,fl:0,life:0,loot:[],gold:0,st:'come'};Object.assign(o,{k,tx:x,ty:y,hp:+hp||0,mx:+mx||1,dir:dir&3,bag:bag?1:0,seen:now});if(Math.hypot(o.x-x,o.y-y)>4){o.x=x;o.y=y}L.push(o)}G.kx=L}
 else if(ev==='kxh'){if(G.kxRole!=='host')return;const t=G.kx.find(o=>o.i===q.i);if(t&&t.hp>0)kxHit(t,Math.max(1,Math.min(80,+q.d||1)),String(q.by||''),+q.ax,+q.ay)}
 else if(ev==='kxd'){if(typeof q.i!=='string'||!KX[q.k])return;const t=G.kx.find(o=>o.i===q.i);if(t)t.hp=0;kxDead(q.i,q.k,String(q.by||''),t&&G.kxRole!=='peer'?t:null)}
 else if(ev==='kxa'){if(q.to===me&&S.hp>0&&KX_NET.includes(S.map)&&typeof hurt==='function')hurt(Math.max(1,Math.min(60,+q.d||1)),{x:+q.x||S.px,y:+q.y||S.py})}
 else if(ev==='kxs'){if(q.to===me&&KX[q.k]&&typeof q.i==='string'&&KX_NET.includes(S.map))kxStealMe(q.i,q.k)}}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){G.kx=[];G.kxRole=null;G.kxLoot={};return f.apply(this,a)}});
{const f=act;act=function(){if(G.fish||G.pause||G.place||!G.kx.length)return f();const it=selItem();const W=it&&typeof WEAP!=='undefined'&&WEAP[it.id];const td=it&&KX_TOOL[it.id];if(!W&&!td)return f();
 const[dx,dy]=DIRV[S.dir],hx=S.px+dx*.85,hy=S.py-.4+dy*.75;const tg=G.kx.filter(q=>q.hp>0&&Math.hypot(q.x-hx,q.y-.4-hy)<1.2);if(!tg.length)return f();
 if(G.atk>0)return;G.atk=W?W.cd:.45;G.swing=.28;sfx('cut');const dmg=W?W.dmg+(typeof skLv==='function'?skLv('mine')*.5:0):td;for(const q of tg)kxHit(q,Math.max(1,Math.round(dmg*(.85+Math.random()*.3))))}}
// ngất vì côn đồ
{const f=toast;toast=function(t,...a){if(G.kxFaint&&typeof t==='string'&&t.startsWith('Bạn ngất')){G.kxFaint=0;t='Bạn bị côn đồ đánh ngất... dân làng khiêng bạn về nhà.'}return f(t,...a)}}
{const f=faint;faint=function(){if(G.kx.some(q=>q.k==='condo'))G.kxFaint=1;G.kx=[];return f()}}
// vẽ
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!S||m.id!==S.map)return;for(const q of G.kx){D.push([q.y,9,x=>{const K=KX[q.k],X=q.x*16,Y=q.y*16;
 if(q.fl>0&&((q.fl*30|0)%2))x.filter='brightness(2.5)';drawPerson(x,X,Y,K.L,q.dir,q.walk,0);x.filter='none';
 if(q.k==='trom'&&q.dir!==1){x.fillStyle='#0a0a0e';x.fillRect(X-5,Y-21,10,3)}// khăn bịt mặt
 if(q.k==='condo'){x.fillStyle='#e8402a';x.fillRect(X-5,Y-26,10,2)}// băng đỏ trên trán
 if(q.bag||(q.loot&&q.loot.length)||q.gold){x.fillStyle='#8a6a3a';x.fillRect(X+3,Y-14,6,6);x.fillStyle='#c8a060';x.fillRect(X+4,Y-13,4,2)}// bao tải đồ
 const mx=q.mx||KX[q.k].hp;if(q.hp<mx){x.fillStyle='#200';x.fillRect(X-7,Y-31,14,2);x.fillStyle='#e84a3a';x.fillRect(X-7,Y-31,14*q.hp/mx,2)}
 if(KX[q.k].draw)KX[q.k].draw(x,X,Y,q);
 if(typeof netTag==='function')netTag(x,X,Y-33,K.n,'')}])}}}
// ---- trộm vườn ban đêm khi bạn ngủ
{const f=sleep;sleep=function(passed,lost){const d0=S&&S.days;const r=f(passed,lost);try{const F=G.maps.farm;if(!S||!F||S.days<2||S.days===d0)return r;
 if(Math.random()>Math.min(.7,(S.pace==='thong'?.15:.3)+kxLv()*.04))return r;const ripe=Object.keys(F.obj).filter(k=>{const o=F.obj[k];if(!o||o.k!=='crop'||!o.c||!o.c.ripe)return false;const[x,y]=k.split(',').map(Number);return!kxLit(F,x,y,6)});
 if(!ripe.length)return r;if(S.pet){if(S.summary)S.summary.notes.push('Đêm qua chó sủa đuổi kẻ trộm khỏi vườn.');return r}
 const n=Math.min(ripe.length,1+(Math.random()*(3+kxLv()/2)|0));const names=[];for(let i=0;i<n;i++){const k=ripe.splice(Math.random()*ripe.length|0,1)[0];names.push(CROPS[F.obj[k].c.k].n);delete F.obj[k]}
 if(S.summary)S.summary.notes.push('Đêm qua kẻ trộm hái trộm '+n+' cây ('+[...new Set(names)].join(', ')+'). Đặt đèn gần ruộng hoặc nuôi chó để giữ vườn.')}catch(e){console.warn(e)}return r}}
GOALS.push({k:'kx',n:'Đánh đuổi một kẻ xấu ban đêm',t:s=>s.st&&s.st.kx>=1});
