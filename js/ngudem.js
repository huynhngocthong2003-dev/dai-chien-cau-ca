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
G.kx=[];let kxT=0,kxMap='';
// độ khó tăng theo số ngày đã sống ở vườn: mỗi 7 ngày lên một bậc (chơi thong thả thì tăng chậm hơn nửa)
const kxLv=()=>{if(!S)return 0;const l=Math.min(12,Math.floor(S.days/7));return S.pace==='thong'?l>>1:l};
const kxNight=()=>S&&S.min>=20*60-Math.min(60,kxLv()*10);
const KX_LIGHT=['den','duoc','denlong','longden'];
function kxLit(m,x,y,r){for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const o=m.obj[key(x+a,y+b)];if(o&&KX_LIGHT.includes(o.k))return true}return false}
function kxSpawn(m){for(let t=0;t<14;t++){const a=Math.random()*6.283,d=11+Math.random()*4,x=S.px+Math.cos(a)*d,y=S.py+Math.sin(a)*d;
  if(x<1||y<1||(!m.wild&&(x>m.w-2||y>m.h-2)))continue;if(blocked(m,x,y)||m.get(Math.floor(x),Math.floor(y))==='W')continue;if(kxLit(m,Math.floor(x),Math.floor(y),5))continue;
  const lv=kxLv(),r=Math.random();const k=KX.matna&&S.bm&&S.bm.mn&&lv>=2&&r<Math.min(.35,.08+lv*.03)?'matna':S.days>=4&&r<Math.min(.7,.4+lv*.03)?'condo':'trom';const K=KX[k],hp=Math.round(K.hp*(1+lv*.12));
  G.kx.push({k,x,y,hp,mx:hp,sp:K.sp+Math.min(.5,lv*.04),t:0,dir:0,walk:0,st:'come',cd:0,loot:[],gold:0,fl:0,life:0});return}}
function kxSteal(q){const L=S.inv.map((s,i)=>[s,i]).filter(([s,i])=>s&&ITEMS[s.id]&&!['tool','special','weapon'].includes(ITEMS[s.id].t)&&i!==S.sel);
 if(L.length){const[s]=L[Math.random()*L.length|0];const n=Math.min(s.n,1+(Math.random()*4|0));takeItem(s.id,n);q.loot.push([s.id,n]);toast(KX[q.k].n+' giật mất '+n+' '+ITEMS[s.id].n+'! Đuổi theo đánh để lấy lại.');}
 else{const g=Math.min(150,Math.floor(S.gold*.05));if(g<=0)return false;S.gold-=g;q.gold=g;toast('Kẻ trộm móc túi mất '+g+'đ! Đuổi theo đánh để lấy lại.')}
 sfx('no');q.st='flee';q.life=0;return true}
function kxMove(q,m,tx,ty,sp,dt){const dx=tx-q.x,dy=ty-q.y,l=Math.hypot(dx,dy)||1;let nx=q.x+dx/l*sp*dt,ny=q.y+dy/l*sp*dt;
 if(!blocked(m,nx,q.y))q.x=nx;else{const s=Math.sign(dy)||1;if(!blocked(m,q.x,q.y+s*sp*dt))q.y+=s*sp*dt}
 if(!blocked(m,q.x,ny))q.y=ny;else{const s=Math.sign(dx)||1;if(!blocked(m,q.x+s*sp*dt,q.y))q.x+=s*sp*dt}
 q.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);q.walk+=dt}
{const f=update;update=function(dt){f(dt);if(!S||mode!=='play')return;const m=curMap();if(!m)return;
 if(kxMap!==S.map){kxMap=S.map;G.kx=[]}
 const ok=['farm','lang','hoang'].includes(S.map)&&!G.zz;if(!ok||G.pause){return}
 kxT-=dt;if(kxT<=0){kxT=1;if(kxNight()&&S.days>=1&&G.kx.length<(S.map==='hoang'?3:2)+Math.floor(kxLv()/3)&&Math.random()<(S.pace==='thong'?1/70:1/40)*(1+kxLv()*.25))kxSpawn(m)}
 for(const q of G.kx){const K=KX[q.k];q.t+=dt;q.life+=dt;if(q.fl>0)q.fl-=dt;if(q.cd>0)q.cd-=dt;if(q.kb>0){q.kb-=dt;const nx=q.x+q.kx2*dt,ny=q.y+q.ky2*dt;if(!blocked(m,nx,ny)){q.x=nx;q.y=ny}continue}
  const d=Math.hypot(S.px-q.x,S.py-q.y);
  if(!kxNight()&&q.st!=='flee'){q.st='flee';q.life=0}
  if(q.st==='flee'){kxMove(q,m,q.x+(q.x-S.px),q.y+(q.y-S.py),(q.sp||K.sp)*1.15,dt);if(d>17||q.life>12)q.gone=1;continue}
  if(d>22){q.gone=1;continue}
  kxMove(q,m,S.px,S.py,q.sp||K.sp,dt);
  if(d<.75&&q.cd<=0&&S.hp>0){if(q.k==='trom'){if(!kxSteal(q)){q.st='flee'}}else{q.cd=1.3;if(typeof hurt==='function')hurt(Math.round(K.dmg*(1+kxLv()*.1))+(Math.random()*4|0),q)}}}
 G.kx=G.kx.filter(q=>!q.gone&&q.hp>0)}}
// đánh trả
const KX_TOOL={cuoc:4,riu:5,xeng:4,liem:3};
function kxHit(q,dmg){q.hp-=dmg;q.fl=.18;sfx('hit');const a=Math.atan2(q.y-S.py,q.x-S.px);q.kb=.15;q.kx2=Math.cos(a)*6;q.ky2=Math.sin(a)*6;
 if(typeof MFX!=='undefined')MFX.push({k:'num',x:q.x,y:q.y-1.6,n:dmg,c:'#fff',t:0,d:.7});
 if(q.k==='trom'&&q.st!=='flee'){q.st='flee';q.life=0}
 if(q.hp<=0){sfx('die');let back=0;for(const[id,n]of q.loot)if(addItem(id,n))back+=n;if(q.gold){S.gold+=q.gold}
  if(KX[q.k].win){KX[q.k].win(q)}
  else if(q.k==='condo'){const g=30+(Math.random()*50|0);S.gold+=g;toast('Đánh đuổi côn đồ! Nhặt được '+g+'đ.','lv')}
  else toast(back||q.gold?'Bắt được kẻ trộm, lấy lại đồ!':'Đuổi được kẻ trộm!','lv');S.st.kx=(S.st.kx||0)+1;gainXp('forage',10)}}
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
 if(q.loot.length||q.gold){x.fillStyle='#8a6a3a';x.fillRect(X+3,Y-14,6,6);x.fillStyle='#c8a060';x.fillRect(X+4,Y-13,4,2)}// bao tải đồ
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
