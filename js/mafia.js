'use strict';
// ================= ĐỘ KHÓ TĂNG THEO NGÀY · BĂNG RẮN ĐEN TỚI PHÁ VƯỜN =================
// Càng nhiều ngày trôi qua, thú hoang, quái trong hang và Bóng Đêm càng trâu, đánh càng đau.
// Ngày 70: băng Rắn Đen mang súng tới vườn lúc 20h, bắn phá nhà và cây. Đánh lui được thì cảnh sát thưởng.
// Đi vắng hoặc thua: nhà bị bắn hỏng (tốn tiền sửa), cây bị phá. Sau đó cứ 30 ngày chúng quay lại, đông hơn.
const dKho=()=>1+Math.min(2,Math.max(0,((S&&S.days)||0)-10)/60);// ngày 10: 1 · ngày 70: 2 · ngày 130+: 3
const dTier=()=>Math.floor(((S&&S.days)||0)/10);
// ---- độ khó: thú, quái, Bóng Đêm
{const f=bstNew;bstNew=function(...a){const q=f.apply(this,a);const k=dKho();q.hp=Math.round(q.hp*k);q.mx=Math.round(q.mx*k);q.dmg=Math.round(q.dmg*(1+(k-1)*.6));return q}}
{const f=hurt;hurt=function(n,from){const k=from&&from.thug?1:1+(dKho()-1)*.5;return f(Math.max(1,Math.round(n*k)),from)}}
{const f=hitMon;hitMon=function(q,dmg){return f(q,dmg/Math.sqrt(dKho()))}}
if(typeof BD!=='undefined'){const h=BD.hp;Object.defineProperty(BD,'hp',{get:()=>Math.round(h*dKho()),configurable:true})}
{const f=sleep;sleep=function(...a){const t0=dTier(),r=f.apply(this,a);try{const t1=dTier();if(t1>t0&&t1>=2&&S.summary)S.summary.notes.push('Ngày '+(S.days+1)+': thú hoang và quái vật mạnh hơn trước (độ khó ×'+dKho().toFixed(1)+').')}catch(e){}return r}}

// ---- băng Rắn Đen
const MF_DAY=70,MF_EVERY=30,MF_H=[20,23];
const MF={on:0,thugs:[],shots:[],nha:100,t:0};
const mfS=()=>(S.mf=S.mf||{next:MF_DAY,n:0,warn:-1,done:-1});
const mfToday=()=>S.days+1>=mfS().next;
const THUG_LOOK=[{skin:'#e8b896',hair:'#111',shirt:'#1a1a1e',pants:'#141418'},{skin:'#c89068',hair:'#222',shirt:'#2a1a1a',pants:'#141418',hat:1},{skin:'#b8845a',hair:'#111',shirt:'#1a1a2a',pants:'#1a1a1a'}];
function mfStart(){const M=mfS(),n=4+M.n,k=dKho();MF.on=1;MF.nha=100;MF.shots=[];MF.thugs=[];MF.t=0;
 for(let i=0;i<n;i++)MF.thugs.push({thug:1,ox:Math.cos(i*2.4)*2.2,oy:Math.sin(i*2.4)*1.6+1,x:38.5,y:14.2+(i%2)*.8,tx:0,ty:0,hp:Math.round(70*k),mx:Math.round(70*k),cd:1+Math.random()*2,fl:0,kb:0,kx:0,ky:0,dir:2,walk:0,path:null,look:THUG_LOOK[i%3],t:Math.random()*3,stun:0});
 if(S.map==='farm'){toast('Băng Rắn Đen tới rồi! Cầm vũ khí đuổi chúng đi!','lv');G.shake=.3}}
function mfEnd(lost){const M=mfS(),F=G.maps.farm,alive=MF.thugs.filter(q=>q.hp>0).length;let crops=0,repair=0;
 if(lost||alive){const L=Object.keys(F.obj).filter(k=>F.obj[k].k==='crop');const nk=Math.min(L.length,(lost?alive+2:alive)*3);
  for(let i=0;i<nk;i++){const k=L.splice(Math.random()*L.length|0,1)[0];delete F.obj[k];crops++}
  if(lost)MF.nha=Math.min(MF.nha,40);repair=Math.round((100-MF.nha)*25*(1+M.n*.3));const pay=Math.min(Math.floor(S.gold*.5),repair);S.gold-=pay;
  const msg='Băng Rắn Đen phá vườn: '+crops+' cây bị nhổ, sửa nhà hết '+fmt(pay)+'đ.';toast(msg);if(S.summary)S.summary.notes.push(msg)}
 else{const g=1500+M.n*800;S.gold+=g;S.earn=(S.earn||0)+g;const msg='Đánh lui băng Rắn Đen! Cảnh sát Phú An thưởng '+fmt(g)+'đ.'+(MF.nha<100?' Nhà bị bắn hỏng '+(100-MF.nha)+'%, đã sửa xong.':'');toast(msg,'lv');sfx('lv');if(S.summary)S.summary.notes.push(msg)}
 M.done=S.days;M.n++;M.next=S.days+1+MF_EVERY;MF.on=0;MF.thugs=[];MF.shots=[];save()}
// cảnh báo buổi sáng
{const f=update;update=function(dt){f(dt);try{if(mode!=='play'||!S||!G.maps||!G.maps.farm)return;const M=mfS(),h=hour();
 if(mfToday()&&M.warn!==S.days&&h>=6&&!G.pause){M.warn=S.days;toast('Tin dữ: tối nay 20h băng Rắn Đen sẽ tới phá vườn nhà bạn. Chuẩn bị vũ khí!','lv');sfx('no')}
 if(!MF.on&&mfToday()&&M.done!==S.days&&h>=MF_H[0]&&h<MF_H[1])mfStart();
 if(MF.on&&(h>=MF_H[1]||h<6)){toast('Còi cảnh sát hú vang, băng Rắn Đen bỏ chạy.');mfEnd(0)}
 if(MF.on&&!G.pause)mfTick(dt)}catch(e){console.error(e)}}}
const HOUSE=[7,7.2];// cửa nhà ở vườn
function mfTick(dt){const m=G.maps.farm,here=S.map==='farm';MF.t+=dt;
 for(const q of MF.thugs){if(q.hp<=0)continue;if(q.fl>0)q.fl-=dt;q.cd-=dt;if(q.stun>0){q.stun-=dt;continue}
  if(q.kb>0){q.kb-=dt;const nx=q.x+q.kx*dt,ny=q.y+q.ky*dt;if(!blocked(m,nx,ny)){q.x=nx;q.y=ny}continue}
  const pd=here?Math.hypot(S.px-q.x,S.py-q.y):99,tgt=pd<7?[S.px,S.py]:HOUSE,td=Math.hypot(tgt[0]-q.x,tgt[1]-q.y),range=pd<7?4.5:5.5;
  q.dir=Math.abs(tgt[0]-q.x)>Math.abs(tgt[1]-q.y)?(tgt[0]<q.x?2:3):(tgt[1]<q.y?1:0);
  if(td>range){q.t-=dt;if(!q.path||!q.path.length||q.t<=0){q.t=1.2;q.path=bfs(m,Math.floor(q.x),Math.floor(q.y),Math.floor(tgt[0]+q.ox),Math.floor(tgt[1]+q.oy))||[]}
   const nx0=q.path[0];if(nx0){const tx=nx0[0]+.5,ty=nx0[1]+.6,dx=tx-q.x,dy=ty-q.y,d=Math.hypot(dx,dy),sp=(here?3:4)*dt;if(d<=sp){q.x=tx;q.y=ty;q.path.shift()}else{q.x+=dx/d*sp;q.y+=dy/d*sp}q.walk+=dt*1.15}
   // đi qua cây trồng thì đạp nát
   const k=key(Math.floor(q.x),Math.floor(q.y)),o=m.obj[k];if(o&&o.k==='crop'&&Math.random()<dt*.5){delete m.obj[k];if(here)pop(Math.floor(q.x),Math.floor(q.y),'#7a5a2a')}}
  else{q.walk=0;if(q.cd<=0){q.cd=1.3+Math.random()*.8;const a=Math.atan2(tgt[1]-.4-(q.y-.6),tgt[0]-q.x);MF.shots.push({x:q.x,y:q.y-.6,vx:Math.cos(a)*11,vy:Math.sin(a)*11,left:8,toNha:pd>=7});if(here){sfx('hit');G.fx.push({k:'spark',x:q.x+Math.cos(a)*.5,y:q.y-.6+Math.sin(a)*.5,vx:0,vy:0,t:0,d:.12,c:'#ffd23f'})}
    if(!here&&pd>=7)MF.nha=Math.max(0,MF.nha-2)}}}
 // đạn
 for(let i=MF.shots.length-1;i>=0;i--){const s=MF.shots[i];const st=Math.hypot(s.vx,s.vy)*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.left-=st;
  if(s.toNha&&Math.hypot(s.x-HOUSE[0],s.y-HOUSE[1]+1)<1.6){MF.nha=Math.max(0,MF.nha-2);if(here){G.fx.push({k:'spark',x:s.x,y:s.y,vx:0,vy:-1,t:0,d:.3,c:'#c8b8a0'})}MF.shots.splice(i,1);continue}
  if(here&&Math.hypot(s.x-S.px,s.y-(S.py-.5))<.5){hurt(Math.round(9*(1+mfS().n*.15)),{thug:1,x:s.x,y:s.y});MF.shots.splice(i,1);continue}
  if(s.left<=0||solidAt(m,Math.floor(s.x),Math.floor(s.y+.3))&&!s.toNha)MF.shots.splice(i,1)}
 if(MF.nha<=0||MF.thugs.every(q=>q.hp<=0))mfEnd(MF.nha<=0)}
// ---- người chơi đánh trả: kiếm (cận chiến), cung và phép (qua ngTargets)
function mfHit(q,dmg,mag){if(q.hp<=0)return;let d=Math.max(1,Math.round(dmg*(.85+Math.random()*.3)));q.hp-=d;q.fl=.18;q.stun=.25;sfx('hit');MFX.push({k:'num',x:q.x,y:q.y-1.6,n:d,c:'#fff',t:0,d:.7});
 const a=Math.atan2(q.y-S.py,q.x-S.px);q.kb=.15;q.kx=Math.cos(a)*6;q.ky=Math.sin(a)*6;
 if(q.hp<=0){sfx('die');for(let i=0;i<12;i++)G.fx.push({k:'spark',x:q.x,y:q.y-.6,vx:(Math.random()-.5)*4,vy:-Math.random()*3,t:0,d:.5,c:'#3a3a3a'});toast('Hạ một tên Rắn Đen! Còn '+MF.thugs.filter(t=>t.hp>0).length+' tên.')}}
{const f=ngTargets;ngTargets=function(){const L=f();return MF.on&&S.map==='farm'?[...L,...MF.thugs.filter(q=>q.hp>0)]:L}}
{const f=ngHit;ngHit=function(q,dmg){if(q&&q.thug){mfHit(q,dmg);if(typeof ngXp==='function'&&S.nghe)ngXp(q.hp<=0?8:2);return}return f(q,dmg)}}
{const f=act;act=function(){if(!MF.on||S.map!=='farm'||G.pause||G.fish||G.place)return f();const it=selItem(),W=it&&WEAP[it.id];if(!W)return f();
 if(G.atk>0)return;G.atk=W.cd;G.swing=.28;sfx('cut');const[dx,dy]=DIRV[S.dir],hx=S.px+dx*.85,hy=S.py-.4+dy*.75;MFX.push({k:'slash',x:hx,y:hy,dir:S.dir,t:0,d:.16});
 for(const q of MF.thugs)if(q.hp>0&&Math.hypot(q.x-hx,q.y-.5-hy)<1.2)mfHit(q,W.dmg+skLv('mine')*.5)}}
{const f=faint;faint=function(){if(MF.on&&S.map==='farm'){G.mfFaint=1;mfEnd(1)}return f()}}
{const f=toast;toast=function(t,...a){if(G.mfFaint&&typeof t==='string'&&t.startsWith('Bạn ngất trong hang')){G.mfFaint=0;t='Bạn trúng đạn ngất xỉu... Hàng xóm đưa bạn vào nhà.'}return f(t,...a)}}
{const f=sleep;sleep=function(...a){if(MF.on)mfEnd(0);return f.apply(this,a)}}
// ---- vẽ
function mfDraw(x,q){const X=q.x*16,Y=q.y*16;x.save();if(q.fl>0)x.filter='brightness(2.2)';drawPerson(x,X,Y,q.look,q.dir,q.walk,0);x.filter='none';
 // kính đen + súng
 if(q.dir!==1)P(x,X-4,Y-21,8,2,'#000');const gx=q.dir===2?X-10:q.dir===3?X+4:X+3,gy=Y-12;P(x,gx,gy,7,2,'#3a3a40');P(x,gx+(q.dir===2?0:5),gy+2,2,3,'#2a2a2e');
 if(q.hp<q.mx){x.fillStyle='#000';x.fillRect(X-9,Y-30,18,3);x.fillStyle='#e8384a';x.fillRect(X-8,Y-29,16*q.hp/q.mx,1)}x.restore()}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);try{if(!MF.on||m.id!=='farm')return;for(const q of MF.thugs)if(q.hp>0)D.push([q.y,9,x=>mfDraw(x,q)]);
 D.push([99,9,x=>{x.fillStyle='#ffe066';for(const s of MF.shots){x.fillRect(s.x*16-1.5,s.y*16-1,3,2)}
  // thanh độ bền nhà
  const X=HOUSE[0]*16,Y=(HOUSE[1]-1.6)*16;x.fillStyle='#000';x.fillRect(X-26,Y-4,52,7);x.fillStyle=MF.nha>50?'#5aa83c':MF.nha>25?'#e8a030':'#d8302a';x.fillRect(X-25,Y-3,50*MF.nha/100,5);
  x.font='bold 7px sans-serif';x.textAlign='center';x.fillStyle='#fff';x.fillText('Nhà '+MF.nha+'%',X,Y-6)}])}catch(e){}}}

// ================= NGÀY 150: NGƯỜI NGOÀI HÀNH TINH TRỘM BÒ =================
// Đêm ngày 150 (rồi cứ 40 ngày), đĩa bay lơ lửng trên chuồng bò, chiếu tia hút bò lên. Chỉ thợ săn (cung) hoặc pháp sư (phép) mới bắn được.
// Vắng nhà hay không cản kịp: mất tối đa 2 con bò (không có bò thì bắt dê). Đuổi được thì nhặt Mảnh kim loại lạ, bán rất đắt.
ITEMS.kimloaila={n:'Mảnh kim loại lạ',t:'gem',price:6000,d:'Rơi ra từ đĩa bay. Không ai biết là gì, nhưng tiệm vàng trả giá rất cao.'};
const UF_DAY=150,UF_EVERY=40,UF_H=21;
const UF={on:0,x:0,y:0,hp:0,mx:0,tg:null,pr:0,took:0,fl:0,t:0,stun:0};
const ufS=()=>(S.uf=S.uf||{next:UF_DAY,n:0,warn:-1,done:-1});
const ufToday=()=>S.days+1>=ufS().next;
const ufAll=()=>[...(typeof GA!=='undefined'?GA:[]),...(typeof GAin!=='undefined'?GAin:[])];
const ufPos=g=>{if(typeof GA!=='undefined'&&GA.includes(g))return[g.x,g.y];const b=barnB();return b?[b.x+BLDDEF[b.k].w/2,b.y+BLDDEF[b.k].h-.2]:[g.x||20,g.y||20]};
const ufPick=()=>{const A=ufAll(),L=A.filter(g=>g.a.t==='bo'),D=A.filter(g=>g.a.t!=='bo');return L.length?L[Math.random()*L.length|0]:D.length?D[Math.random()*D.length|0]:null};
function ufStart(){const k=dKho();UF.on=1;UF.hp=UF.mx=Math.round(110*k);UF.pr=0;UF.took=0;UF.tg=ufPick();UF.x=40;UF.y=4;UF.t=0;UF.stun=0;if(!UF.tg){UF.on=0;ufS().done=S.days;ufS().next=S.days+1+UF_EVERY;if(S.map==='farm')toast('Một đĩa bay lượn quanh vườn, không thấy bò nên bỏ đi.');return}
 if(S.map==='farm'){toast('Một đĩa bay sáng rực bay tới chuồng bò!','lv');G.shake=.3}}
function ufEnd(win){const U=ufS();if(win){addItem('kimloaila',1);const g=1000+U.n*500;S.gold+=g;const msg='Đuổi được đĩa bay! Nhặt được Mảnh kim loại lạ và '+fmt(g)+'đ tiền thưởng của làng.';toast(msg,'lv');sfx('lv');if(S.summary)S.summary.notes.push(msg)}
 else if(UF.took){const msg='Đêm qua người ngoài hành tinh bắt mất '+UF.took+' con vật trong chuồng.';toast(msg);if(S.summary)S.summary.notes.push(msg)}
 U.done=S.days;U.n++;U.next=S.days+1+UF_EVERY;UF.on=0;UF.tg=null;save()}
{const f=update;update=function(dt){f(dt);try{if(mode!=='play'||!S||!G.maps||!G.maps.farm)return;const U=ufS(),h=hour();
 if(ufToday()&&U.warn!==S.days&&h>=6&&!G.pause){U.warn=S.days;toast('Đêm nay trên trời có ánh sáng lạ. Bà con đồn người ngoài hành tinh đi bắt bò. '+(S.nghe?'Mang cung hoặc đũa phép ra canh chuồng!':'Chỉ thợ săn hoặc pháp sư mới bắn được nó.'),'lv')}
 if(!UF.on&&ufToday()&&U.done!==S.days&&h>=UF_H&&h<24)ufStart();
 if(UF.on&&h>=2&&h<6)ufEnd(0);
 if(UF.on&&!G.pause)ufTick(dt)}catch(e){console.error(e)}}}
function ufTick(dt){const here=S.map==='farm';UF.t+=dt;if(UF.fl>0)UF.fl-=dt;
 if(!UF.tg||!ufAll().includes(UF.tg)){UF.tg=UF.took<2?ufPick():null;UF.pr=0;if(!UF.tg){UF.y-=dt*6;if(UF.y<-6)ufEnd(0);return}}
 const g=UF.tg,gp=ufPos(g),tx=gp[0],ty=gp[1]-3.2,dx=tx-UF.x,dy=ty-UF.y,d=Math.hypot(dx,dy),sp=4*dt;
 if(d>sp){UF.x+=dx/d*sp;UF.y+=dy/d*sp;return}UF.x=tx;UF.y=ty;
 if(UF.stun>0){UF.stun-=dt;UF.pr=Math.max(0,UF.pr-dt*.05);return}
 UF.pr+=dt/(here?22:6);g.tx=null;
 if(UF.pr>=1){const i=S.ani.indexOf(g.a);if(i>=0)S.ani.splice(i,1);for(const L of[GA,typeof GAin!=='undefined'?GAin:[]]){const j=L.indexOf(g);if(j>=0)L.splice(j,1)}UF.took++;UF.pr=0;UF.tg=null;if(here){toast('Đĩa bay hút mất '+(ANI[g.a.t]?ANI[g.a.t].n.toLowerCase():'con vật')+' '+g.a.n+'!');sfx('no')}}}
function ufHit(dmg){if(!UF.on)return;const d=Math.max(1,Math.round(dmg*(.85+Math.random()*.3)));UF.hp-=d;UF.fl=.15;UF.stun=.6;UF.pr=Math.max(0,UF.pr-.08);sfx('hit');MFX.push({k:'num',x:UF.x,y:UF.y-.5,n:d,c:'#9affb0',t:0,d:.7});
 if(UF.hp<=0){for(let i=0;i<30;i++)G.fx.push({k:'spark',x:UF.x,y:UF.y,vx:(Math.random()-.5)*6,vy:(Math.random()-.5)*6,t:0,d:.7,c:i%2?'#9affb0':'#c8ccd8'});ufEnd(1)}}
// mục tiêu cho cung/phép: lấy bóng dưới đĩa bay
const UFT={ufo:1,get x(){return UF.x},get y(){return UF.y+3.2},get hp(){return UF.hp},set hp(v){},mx:1};
{const f=ngTargets;ngTargets=function(){const L=f();return UF.on&&S.map==='farm'&&UF.hp>0?[...L,UFT]:L}}
{const f=ngHit;ngHit=function(q,dmg){if(q&&q.ufo){ufHit(dmg);if(S.nghe&&typeof ngXp==='function')ngXp(2);return}return f(q,dmg)}}
{const f=act;act=function(){if(!UF.on||S.map!=='farm'||G.pause||G.fish||G.place)return f();const it=selItem(),W=it&&WEAP[it.id];if(!W)return f();if(G.atk>0)return;
 G.atk=W.cd;G.swing=.28;sfx('cut');const[dx,dy]=DIRV[S.dir],hx=S.px+dx*.85,hy=S.py-.4+dy*.75;MFX.push({k:'slash',x:hx,y:hy,dir:S.dir,t:0,d:.16});if(Math.hypot(UF.x-hx,UF.y+3.2-hy)<2.2&&!(G.ufTip>G.t)){G.ufTip=G.t+4;toast(S.nghe?'Đĩa bay ở trên cao, dùng cung hoặc phép để bắn.':'Đĩa bay ở trên cao, chém không tới. Phải là thợ săn hoặc pháp sư mới bắn được.')}}}
{const f=sleep;sleep=function(...a){if(UF.on)ufEnd(0);return f.apply(this,a)}}
function ufDraw(x){const X=UF.x*16,Y=UF.y*16,t=UF.t,g=UF.tg;x.save();
 const gp=g&&ufPos(g);if(g&&Math.hypot(UF.x-gp[0],UF.y+3.2-gp[1])<.3&&UF.stun<=0){x.globalAlpha=.28+Math.sin(t*8)*.08;const gr=x.createLinearGradient(0,Y,0,gp[1]*16);gr.addColorStop(0,'#c8ffd8');gr.addColorStop(1,'rgba(160,255,190,.2)');x.fillStyle=gr;x.beginPath();x.moveTo(X-8,Y+4);x.lineTo(X+8,Y+4);x.lineTo(X+20,gp[1]*16+2);x.lineTo(X-20,gp[1]*16+2);x.fill()}
 x.globalAlpha=.25;x.fillStyle='#000';x.beginPath();x.ellipse(X,(UF.y+3.2)*16,18,4,0,0,7);x.fill();x.globalAlpha=1;
 const bob=Math.sin(t*2)*2;x.translate(0,bob);if(UF.fl>0)x.filter='brightness(2)';
 x.fillStyle='#9ad8ff';x.globalAlpha=.85;x.beginPath();x.ellipse(X,Y-6,9,8,0,Math.PI,0);x.fill();x.globalAlpha=1;
 // người ngoài hành tinh trong vòm kính
 x.fillStyle='#6ad86a';x.beginPath();x.ellipse(X,Y-8,4,4.5,0,0,7);x.fill();x.fillStyle='#000';x.fillRect(X-3,Y-9,2,2);x.fillRect(X+1,Y-9,2,2);P(x,X-1,Y-14,1,3,'#6ad86a');P(x,X+1,Y-14,1,3,'#6ad86a');
 x.fillStyle='#8a92a8';x.beginPath();x.ellipse(X,Y-2,22,6,0,0,7);x.fill();x.fillStyle='#c8ccd8';x.beginPath();x.ellipse(X,Y-3,22,4,0,0,7);x.fill();
 for(let i=0;i<6;i++){x.fillStyle=((t*6|0)+i)%2?'#ffe066':'#ff6a6a';x.fillRect(X-17+i*7,Y-3,2,2)}x.filter='none';
 x.fillStyle='#000';x.fillRect(X-16,Y-24,32,4);x.fillStyle='#9affb0';x.fillRect(X-15,Y-23,30*Math.max(0,UF.hp)/UF.mx,2);
 if(UF.pr>0){x.fillStyle='#000';x.fillRect(X-16,Y-19,32,3);x.fillStyle='#ff6a6a';x.fillRect(X-15,Y-18,30*UF.pr,1)}
 x.restore()}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);try{if(UF.on&&m.id==='farm')D.push([99,9,ufDraw])}catch(e){}}}
// con bò đang bị hút: nhấc lên dần
{const f=drawAni;drawAni=function(x,g){if(UF.on&&UF.tg===g&&UF.pr>0){x.save();x.translate(0,-UF.pr*40);f(x,g);x.restore();return}return f(x,g)}}
