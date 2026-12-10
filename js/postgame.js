'use strict';
// hậu phá đảo (Chu Kỳ, Tháp, hầm ngục) tính theo 10 vùng gốc; Thượng Giới (vùng 11–20, js/ascend.js) không làm đổi điều kiện
const BASE_N=10;
// ================= HẬU PHÁ ĐẢO: THÁP VÔ TẬN · HẦM NGỤC HẰNG NGÀY · CHU KỲ =================
// Phòng đấu riêng dựng ở cuối bãi săn của vùng hiện tại, có rào ánh sáng hai đầu.
const PG_X0=4880,PG_X1=5860;
const ROMAN=['0','I','II','III','IV','V','VI','VII','VIII','IX','X'];
const CYC_MAX=7;
function pgS(){S.tw=S.tw||{best:0,runs:0};S.dg=S.dg||{last:'',streak:0,total:0};if(S.cyc==null)S.cyc=0;if(S.cycMax==null)S.cycMax=0;S.cycB=S.cycB||{};return S}
const bossesBeaten=()=>REGIONS.slice(0,BASE_N).filter(r=>S[r.bk]).length;
const pgFinal=()=>!!S[REGIONS[BASE_N-1].bk];
const regPool=i=>{const R=REGIONS[Math.max(0,Math.min(BASE_N-1,i))];const t=[];for(const s of R.spawns||[])for(const k of s.t)if(k!=='ghost'&&FOES[k]&&!t.includes(k))t.push(k);return t.length?t:['slime']};
const regName=i=>{const R=REGIONS[i];return R&&R.zones?R.zones.field[0]:'Vùng '+(i+1)};
function dayKey(d=new Date()){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function seeded(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}
 return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}}

// ----- Hộ vệ (dùng chung bộ tuyệt kỹ của Ẩn Vương, nhẹ tay hơn) -----
const GUARD_LOOK=[
 {n:'Hộ Vệ Tháp',col:'#5fe3ff',rgb:'95,227,255',flt:'grayscale(1) sepia(1) hue-rotate(150deg) saturate(2.4) brightness(1.1)'},
 {n:'Hộ Vệ Lửa Đỏ',col:'#ff7a3a',rgb:'255,122,58',flt:'grayscale(1) sepia(1) hue-rotate(-20deg) saturate(4) brightness(.95)'},
 {n:'Hộ Vệ Lục Bảo',col:'#6aff9a',rgb:'106,255,154',flt:'grayscale(1) sepia(1) hue-rotate(80deg) saturate(3) brightness(1)'},
 {n:'Hộ Vệ Hoàng Kim',col:'#ffd27a',rgb:'255,210,122',flt:'grayscale(1) sepia(1) hue-rotate(5deg) saturate(3) brightness(1.1)'},
 {n:'Hộ Vệ Tử Tinh',col:'#c88aff',rgb:'200,138,255',flt:'grayscale(1) sepia(1) hue-rotate(230deg) saturate(3) brightness(.95)'}];
function mkGuard(type,x,y,hp,name,look,sk,hbM,rnd=Math.random){const f=mkFoe(type,x,y,x);f.hp=f.max=Math.round(hp);f.elite=1;
 f.hbH={...look,n:name,sk,sc:1.15};f.hbM=hbM;f.gT=3;f.aggro=9;f.inst=1;f.guard=1;return f}
function guardU(f,dt){f.stun=Math.min(f.stun,.25);f.frz=Math.min(f.frz||0,.25);f.kb*=.3;
 if(!f.rage&&f.hp<f.max*.5){f.rage=1;ring(f.x,f.y,240,'#ff3030');callout('CUỒNG BẠO!','#ff4040',f.x,f.y-190,1);G.shake=12;sfx('ult')}
 if(P.dead||Dd(f,P)>820)return;f.gT-=dt;if(f.gT>0)return;const H=f.hbH,k=H.sk[Math.floor(Math.random()*H.sk.length)];
 f.gT=f.rage?rand(3,4):rand(4.8,6.2);callout(HB_SKN[k],H.col,f.x,f.y-180,1);HB_SK[k](f,H)}

// ----- Phiên phòng đấu -----
let PG_PEND=null;
function pgCanEnter(){if(mode!=='play'&&mode!=='sys')return'Hãy vào trận trước.';if(!G||P.dead)return'Bạn đang gục.';if(G.inst)return'Bạn đang ở trong một thử thách.';if(G.arena||G.boss)return'Đang đánh trùm.';if(G.fade)return'Đang dịch chuyển.';return''}
function pgEnter(cfg){const why=pgCanEnter();if(why){callout(why,'#ff8a8a');sfx('nope');return}
 if(typeof closeSys==='function'&&mode==='sys')closeSys();PG_PEND=cfg;travel(REG.id,PG_X0+140,(TOP+BOT)/2)}
const _arrivePG=arrive;
arrive=function(fr,to){_arrivePG(fr,to);if(PG_PEND){const c=PG_PEND;PG_PEND=null;pgStart(c)}};
function pgStart(c){G.inst={...c,state:'rest',t:1.4,wave:0,kills:0,t0:G.t};G.foes=[];G.spawners=[];G.wild=[];G.wildT=1e9;G.ghostT=1e9;G.hbT=1e9;G.hbF=null;G.hbHole=null;G.arena=0;G.boss=null;
 P.hp=D.hp;P.mp=D.mp;P.x=PG_X0+140;P.y=(TOP+BOT)/2;P.face=1;G.cam=clamp(P.x-W/2,0,WORLD-W);
 if(c.kind==='tower'){pgS().tw.runs++;ui.sys('<span class="enc">▓▓ Tháp Vô Tận ▓▓</span><br><b>Tầng '+c.floor+'</b>','Mỗi tầng một đợt quái, 5 tầng một Hộ Vệ. Leo càng cao thưởng càng lớn. Rời tháp: Hệ Thống (C) → Thử Thách.','secret')}
 else ui.sys('<span class="enc">▓▓ Hầm Ngục Hằng Ngày ▓▓</span><br><b>'+esc(c.name)+'</b>','Biến thể hôm nay: '+c.mods.map(m=>DG_MOD[m].n).join(' · ')+'. 5 đợt quái rồi Hộ Vệ Hầm.','secret');
 sfx('ult');ring(P.x,P.y,200,'#5fe3ff');pgHud()}
function pgLeave(win){const I=G.inst;if(!I)return;G.inst=null;pgHud();travel(REG.id,REG.id?560:620,420)}

// ----- Sinh quái mỗi đợt -----
function pgSpawn(type,mulH,mulD,eliteP){const f=mkFoe(type,rand(PG_X0+80,PG_X1-80),rand(TOP+20,BOT-20),P.x);f.hp=f.max=Math.round(f.max*mulH);f.dmM=(f.dmM||1)*mulD;
 if(Math.random()<eliteP){f.elite=1;f.max=f.hp=Math.round(f.max*3.2);f.r=Math.round(f.r*1.15)}f.inst=1;f.aggro=9;G.foes.push(f);sparkRise(f.x,f.y,'#5fe3ff',8);return f}
function towerMul(fl){const base=1+((fl-1)%5)*.12;const over=fl>50?Math.pow(1.09,fl-50):1;return{h:base*over,d:(1+((fl-1)%5)*.06)*(fl>50?Math.pow(1.05,fl-50):1)}}
function towerWave(I){const fl=I.floor,ri=Math.min(BASE_N-1,Math.floor((fl-1)/5)),pool=regPool(ri),m=towerMul(fl);
 if(fl%5===0){const bt=pool[pool.length-1],BF=FOES[REGIONS[ri].boss]||FOES.boar,L=GUARD_LOOK[(fl/5-1)%GUARD_LOOK.length];
  const all=Object.keys(HB_SKN).filter(k=>fl>=15||k!=='howl'),sk=[];while(sk.length<3){const k=all[Math.floor(Math.random()*all.length)];if(!sk.includes(k))sk.push(k)}
  const g=mkGuard(bt,PG_X1-200,(TOP+BOT)/2,BF.hp*.75*m.h,L.n+' · Tầng '+fl,L,sk,Math.min(.85,.35+fl*.01));g.dmM=(g.dmM||1)*m.d;G.foes.push(g);G.shake=14;sfx('roar');ring(g.x,g.y,260,L.col);sparkRise(g.x,g.y,L.col,30);
  for(let i=0;i<2;i++)pgSpawn(pool[i%pool.length],m.h,m.d,0);return}
 const n=Math.min(12,3+Math.floor(fl/3));for(let i=0;i<n;i++)pgSpawn(pool[Math.floor(Math.random()*pool.length)],m.h,m.d,Math.min(.4,.08+fl*.006))}

// ----- Hầm ngục hằng ngày -----
const DG_MOD={
 giap:{n:'Giáp Thép',d:'Quái +70% máu',bad:1},cuong:{n:'Cuồng Nộ',d:'Quái +50% sát thương',bad:1},tinh:{n:'Bầy Tinh Anh',d:'35% quái là Tinh anh',bad:1},
 no:{n:'Xác Nổ',d:'Quái chết sẽ phát nổ sau 0,8 giây',bad:1},dong:{n:'Đông Nghịt',d:'Mỗi đợt nhiều quái hơn 60%',bad:1},kho:{n:'Khô Cạn',d:'Không dùng được Bình Máu',bad:1},
 hoi:{n:'Tái Sinh',d:'Quái hồi 2% máu mỗi giây',bad:1},
 hut:{n:'Hút Hồn',d:'Hạ quái hồi 4% máu',bad:0},vang:{n:'Mưa Vàng',d:'Thưởng vàng ×2,5',bad:0},notrao:{n:'Nộ Trào',d:'Hạ quái +12 Nộ',bad:0},satthu:{n:'Sát Thủ',d:'+20% tỉ lệ chí mạng',bad:0}};
function dgToday(){const k=dayKey(),r=seeded('hd-'+k),nb=Math.max(1,Math.min(BASE_N,bossesBeaten()+1)),ri=Math.floor(r()*nb);
 const bad=Object.keys(DG_MOD).filter(m=>DG_MOD[m].bad),good=Object.keys(DG_MOD).filter(m=>!DG_MOD[m].bad),mods=[];
 while(mods.length<2){const m=bad[Math.floor(r()*bad.length)];if(!mods.includes(m))mods.push(m)}mods.push(good[Math.floor(r()*good.length)]);
 const L=GUARD_LOOK[Math.floor(r()*GUARD_LOOK.length)],all=Object.keys(HB_SKN),sk=[];while(sk.length<3){const s=all[Math.floor(r()*all.length)];if(!sk.includes(s))sk.push(s)}
 const nm=['Hầm','Hang','Mê Cung','Địa Cung','Mật Thất'][Math.floor(r()*5)]+' '+['Tro Tàn','Gió Lặng','Trăng Vỡ','Thủy Tinh','Bóng Đổ','Rễ Cổ','Sao Chìm','Kim Giờ'][Math.floor(r()*8)];
 return{key:k,ri,mods,L,sk,name:nm+' · '+regName(ri)}}
function dgWave(I){const pool=regPool(I.ri),has=m=>I.mods.includes(m),h=1.35*(has('giap')?1.7:1),d=1.25*(has('cuong')?1.5:1),ep=has('tinh')?.35:.08;
 if(I.wave===6){const bt=pool[pool.length-1],BF=FOES[REGIONS[I.ri].boss]||FOES.boar;const g=mkGuard(bt,PG_X1-200,(TOP+BOT)/2,BF.hp*1.1*h,'Hộ Vệ Hầm · '+I.L.n.replace('Hộ Vệ ',''),I.L,I.sk,.7);g.dmM=(g.dmM||1)*d;G.foes.push(g);G.shake=14;sfx('roar');ring(g.x,g.y,260,I.L.col);return}
 const n=Math.round((4+I.wave)*(has('dong')?1.6:1));for(let i=0;i<n;i++)pgSpawn(pool[Math.floor(Math.random()*pool.length)],h,d,ep)}
function dgWin(I){const s=pgS(),k=I.key,first=s.dg.last!==k;const B=FOES[REGIONS[I.ri].boss]||FOES.boar;
 if(!first){ui.sys('<b>Hầm ngục đã hoàn thành</b>','Bạn đã nhận thưởng hôm nay. Lần này chỉ để luyện tay. Quay lại vào ngày mai!','quest');return}
 const y=dayKey(new Date(Date.now()-864e5));s.dg.streak=s.dg.last===y?s.dg.streak+1:1;s.dg.last=k;s.dg.total++;
 const g=Math.round((B.gold?B.gold[1]:200)*6*(I.mods.includes('vang')?2.5:1)*(1+(S.cyc||0)*.5));S.gold+=g;gainXP((B.xp||300)*2);gainMat('cry',4,P.x,P.y);gainMat('core',1,P.x,P.y-30);S.pot+=3;
 const myth=s.dg.streak%7===0;grantItem(myth?SLOTS[Math.floor(Math.random()*SLOTS.length)]+'5b':pickOf(Math.random()<.35?4:3)||pickOf(3));
 ui.sys('<span class="enc">▓▓ Chinh phục Hầm Ngục ▓▓</span><br><b>'+esc(I.name)+'</b>','+'+fmt(g)+' vàng, +3 Bình Máu, nguyên liệu và 1 trang bị '+(myth?'<b>Thần thoại</b> (chuỗi 7 ngày!)':'Huyền thoại')+'. Chuỗi ngày: '+s.dg.streak+'.','secret');save()}

// ----- Vòng lặp phòng đấu -----
function instU(dt){const I=G.inst;if(!I)return;
 const alive=G.foes.filter(f=>!f.dead&&f.type!=='dummy');for(const f of alive){f.aggro=Math.max(f.aggro,4);if(f.guard)guardU(f,dt);if(I.mods&&I.mods.includes('hoi')&&f.hp<f.max)f.hp=Math.min(f.max,f.hp+f.max*.02*dt)}
 if(P.dead)return;
 if(I.state==='rest'){I.t-=dt;if(I.t<=0){I.state='fight';if(I.kind==='tower'){callout('TẦNG '+I.floor,'#5fe3ff',P.x,P.y-150,1);towerWave(I)}else{I.wave++;callout(I.wave===6?'HỘ VỆ HẦM!':'ĐỢT '+I.wave+'/5','#ffb13d',P.x,P.y-150,1);dgWave(I)}sfx('ting');pgHud()}return}
 if(I.state==='fight'&&!alive.length){
  if(I.kind==='tower'){const s=pgS(),fl=I.floor;const nb=fl>s.tw.best;if(nb)s.tw.best=fl;
   const g=Math.round(40*fl*(1+(S.cyc||0)*.5));S.gold+=g;callout('Hoàn thành tầng '+fl+' · +'+fmt(g)+' vàng','#ffd166',P.x,P.y-170,1);gainXP(60*fl);
   if(fl%5===0){gainMat('cry',1+Math.floor(fl/10),P.x,P.y);if(nb)grantItem(pickOf(Math.min(4,1+Math.floor(fl/12)))||pickOf(3))}
   if(fl%25===0&&nb)later(1,()=>grantItem(SLOTS[Math.floor(Math.random()*SLOTS.length)]+(fl>=50?'5b':'4b')));
   if(fl>=25&&!S.titles.includes('climber'))grantTitle('climber');if(fl>=50&&!S.titles.includes('towerlord'))grantTitle('towerlord');
   P.hp=Math.min(D.hp,P.hp+D.hp*.2);P.mp=Math.min(D.mp,P.mp+D.mp*.3);I.floor++;I.state='rest';I.t=3;sfx('lvl');save();pgHud()}
  else if(I.wave<6){I.state='rest';I.t=1.8;P.hp=Math.min(D.hp,P.hp+D.hp*.08);pgHud()}
  else{I.state='done';dgWin(I);later(4,()=>{if(G.inst===I)pgLeave(1)});pgHud()}}}

// ----- Chu Kỳ: độ khó thế giới -----
const cycHP=c=>1+.7*c,cycDM=c=>1+.4*c,cycRW=c=>1+.5*c;
const _mkFoePG=mkFoe;
mkFoe=function(type,x,y,home){const f=_mkFoePG(type,x,y,home);const c=(typeof S!=='undefined'&&S&&S.cyc)||0;if(c&&type!=='dummy'){f.hp=f.max=Math.round(f.max*cycHP(c));f.dmM=(f.dmM||1)*cycDM(c)}return f};
const _hurtPPG=hurtP;
hurtP=function(d,src){if(src&&src.dmM&&!G._nodm)d*=src.dmM;return _hurtPPG(d,src)};
const _killFoePG=killFoe;
killFoe=function(f){const F=FOES[f.type];_killFoePG(f);const c=S.cyc||0;
 if(c&&f.type!=='dummy'&&!F.boss){const em=f.elite?3:1,g=Math.round((F.gold?(F.gold[0]+F.gold[1])/2:5)*em*(cycRW(c)-1));S.gold+=g;gainXP(F.xp*em*(cycRW(c)-1))}
 const I=G.inst;if(I&&f.inst){I.kills++;const has=m=>I.mods&&I.mods.includes(m);
  if(has('hut')&&!P.dead){const h=Math.round(D.hp*.04);P.hp=Math.min(D.hp,P.hp+h);num(P.x,P.y-96,'+'+h,'heal')}
  if(has('notrao'))P.rage=Math.min(100,P.rage+12);
  if(has('no')){const x=f.x,y=f.y;tele(x,y,85,.8,()=>{if(Dd(P,{x,y})<88){G._nodm=1;try{hurtP(D.hp*.1/Math.max(.4,1-D.def),null)}finally{G._nodm=0}}fx('boom',x,y,{r:85,col:'#ff7a3a',d:.4});sfx('boom')},'#ff7a3a')}
  pgHud()}};
const _bossKilledPG=bossKilled;
bossKilled=function(f){_bossKilledPG(f);pgS();if(pgFinal()&&!S.cycMax){S.cycMax=1;later(5,()=>ui.sys('<span class="enc">▓▓ Chu Kỳ đã mở ▓▓</span><br><b>Thế giới bắt đầu lặp lại</b>','Mở Hệ Thống (C) → Thử Thách để bước vào Chu Kỳ I: quái mạnh hơn, thưởng lớn hơn.','secret'))}
 const c=S.cyc||0;if(!c||FOES[f.type].asc)return;const B=S.cycB[c]=S.cycB[c]||{};if(B[f.type])return;B[f.type]=1;const F=FOES[f.type];
 const g=Math.round((F.gold?F.gold[1]:200)*5*c);S.gold+=g;later(2,()=>{callout('+'+fmt(g)+' vàng Chu Kỳ','#ffd166',P.x,P.y-170,1);grantItem(SLOTS[Math.floor(Math.random()*SLOTS.length)]+(Math.random()<.06+.03*c?'5b':'4b'))});
 const n=Object.keys(B).length;later(3,()=>ui.sys('<b>Chu Kỳ '+ROMAN[c]+' · '+n+'/'+BASE_N+' trùm</b>',n>=BASE_N?'Đã phá vòng lặp này!':'Hạ đủ '+BASE_N+' trùm trong Chu Kỳ này để mở Chu Kỳ kế tiếp.','quest'));
 if(n>=BASE_N){if(S.cycMax<Math.min(CYC_MAX,c+1)){S.cycMax=c+1;later(5,()=>ui.sys('<span class="enc">▓▓ Mở Chu Kỳ '+ROMAN[c+1]+' ▓▓</span>','Thế giới lại sâu thêm một tầng. Chọn trong Hệ Thống → Thử Thách.','secret'))}if(!S.titles.includes('cycler'))later(6,()=>grantTitle('cycler'))}save()};
function cycSet(c){c=Math.max(0,Math.min(S.cycMax||0,c));if(c===S.cyc)return;if(G&&(G.arena||G.boss||G.inst)){callout('Không thể đổi lúc này','#ff8a8a');sfx('nope');return}
 S.cyc=c;save();ui.sys(c?'<b>Chu Kỳ '+ROMAN[c]+'</b>':'<b>Thế giới gốc</b>',c?'Quái +'+Math.round((cycHP(c)-1)*100)+'% máu, +'+Math.round((cycDM(c)-1)*100)+'% sát thương. Vàng & kinh nghiệm +'+Math.round((cycRW(c)-1)*100)+'%. Áp dụng cho quái mới xuất hiện.':'Độ khó trở về như ban đầu.','secret');
 if(!G.inst){if(mode==='sys')closeSys();travel(REG.id,REG.id?560:620,420)}}

// ----- Chặn & móc nối -----
const _puPG=pu;
pu=function(dt){_puPG(dt);if(G.inst){P.x=clamp(P.x,PG_X0+20,PG_X1-20)}};
const _secretsUPG=secretsU;
secretsU=function(dt){_secretsUPG(dt);instU(dt)};
const _respawnPG=respawn;
respawn=function(){const I=G.inst;if(I){G.inst=null;pgHud();if(I.kind==='tower')later(.2,()=>ui.sys('<b>Ngã xuống ở tầng '+I.floor+'</b>','Kỷ lục: tầng '+pgS().tw.best+'. Mỗi mốc 5 tầng là một điểm xuất phát mới.','quest'));else later(.2,()=>ui.sys('<b>Thất bại ở Hầm Ngục</b>','Biến thể vẫn giữ nguyên tới hết hôm nay. Thử lại khi sẵn sàng.','quest'))}
 _respawnPG();if(I)travel(REG.id,P.x,P.y)};
const _drinkPG=drink;
drink=function(){if(G.inst&&G.inst.mods&&G.inst.mods.includes('kho')){callout('Khô Cạn: không thể uống','#ff8a8a');sfx('nope');return}return _drinkPG()};
const _derivePG=derive;
derive=function(){const d=_derivePG();if(typeof G!=='undefined'&&G&&G.inst&&G.inst.mods&&G.inst.mods.includes('satthu'))d.crit=Math.min(.95,d.crit+.2);return d};
const _drawGlowsPG=drawGlows;
drawGlows=function(c){_drawGlowsPG(c);if(!G.inst)return;for(const x of [PG_X0,PG_X1]){const a=.55+Math.sin(G.t*4+x)*.15;
 const g=c.createLinearGradient(x-26,0,x+26,0);g.addColorStop(0,'rgba(95,227,255,0)');g.addColorStop(.5,`rgba(95,227,255,${a})`);g.addColorStop(1,'rgba(95,227,255,0)');c.fillStyle=g;c.fillRect(x-26,TOP-160,52,BOT-TOP+220);
 if(Math.random()<.4)part({x:x+rand(-8,8),y:rand(TOP,BOT),z:-rand(0,120),vz:-rand(20,60),d:.8,s:3,col:'#bff4ff',add:1})}};

// ----- HUD -----
let pgHudEl=null,pgHudTxt='';
function pgHud(){if(!pgHudEl){pgHudEl=document.createElement('div');pgHudEl.id='pghud';document.body.appendChild(pgHudEl)}
 const I=G&&G.inst;let t='';if(I){const left=G.foes.filter(f=>!f.dead&&f.type!=='dummy').length;
  t=I.kind==='tower'?`<b>THÁP VÔ TẬN</b> · Tầng ${I.floor} · Kỷ lục ${pgS().tw.best}${I.state==='fight'?' · Còn '+left+' quái':' · Chuẩn bị...'}`:`<b>${esc(I.name)}</b> · ${I.wave>=6?'Hộ Vệ':'Đợt '+Math.max(1,I.wave)+'/5'}${I.state==='fight'?' · Còn '+left+' quái':''}<br><small>${I.mods.map(m=>DG_MOD[m].n).join(' · ')}</small>`}
 else if(S&&S.cyc)t=`<b>CHU KỲ ${ROMAN[S.cyc]}</b>`;
 if(t!==pgHudTxt){pgHudTxt=t;pgHudEl.innerHTML=t;pgHudEl.hidden=!t||mode==='title'}}
setInterval(()=>{try{if(typeof G!=='undefined'&&G&&S)pgHud();if(pgHudEl){const h=!pgHudTxt||mode==='title';if(pgHudEl.hidden!==h)pgHudEl.hidden=h}}catch(e){}},400);

// ----- Danh hiệu, thành tựu -----
Object.assign(TITLES,{climber:{n:'Kẻ Leo Tháp',d:'+6% sát thương, +6% máu',b:{dmgP:.06,hpP:.06}},towerlord:{n:'Chủ Nhân Tháp',d:'+12% sát thương lên trùm, +10% máu',b:{bossP:.12,hpP:.1}},
 cycler:{n:'Kẻ Phá Vòng Lặp',d:'+10% sát thương',b:{dmgP:.1}}});
if(typeof ACH!=='undefined'){ACH.push(
 {id:'tw10',n:'Bậc Thang Đầu Tiên',d:'Đạt tầng 10 Tháp Vô Tận.',v:()=>(S.tw||{}).best||0,g:10,r:{gold:3000}},
 {id:'tw50',n:'Chạm Mây',d:'Đạt tầng 50 Tháp Vô Tận.',v:()=>(S.tw||{}).best||0,g:50,r:{gold:30000,aura:'void'}},
 {id:'dg1',n:'Thám Hầm',d:'Chinh phục 1 Hầm Ngục Hằng Ngày.',v:()=>(S.dg||{}).total||0,g:1,r:{gold:1500}},
 {id:'dg7',n:'Bảy Ngày Không Nghỉ',d:'Chuỗi 7 ngày chinh phục Hầm Ngục.',v:()=>(S.dg||{}).streak||0,g:7,r:{gold:12000}},
 {id:'cy1',n:'Vòng Lặp Thứ Hai',d:'Phá trọn Chu Kỳ I.',v:()=>Object.keys((S.cycB||{})[1]||{}).length,g:10,r:{gold:25000}});for(const a of ACH)ACHM[a.id]=a}

// ----- Bảng "Thử Thách" -----
function pgPanel(){const s=pgS(),I=G&&G.inst,why=pgCanEnter();let h='';
 if(I)h+=`<div class="qi cur"><span class="mk">⚔</span><div><b>Đang ở ${I.kind==='tower'?'Tháp Vô Tận · tầng '+I.floor:esc(I.name)}</b><small>Rời đi bây giờ sẽ không nhận thưởng của lượt này.</small></div><button class="sbtn" data-pg="leave">Rời khỏi</button></div>`;
 // Tháp
 const tOk=S.lv>=10,cp=Math.floor(s.tw.best/5)*5+1;
 h+=`<h4>THÁP VÔ TẬN</h4><div class="ql"><div class="qi ${tOk?'done':'lock'}"><span class="mk">♜</span><div><b>${tOk?'Kỷ lục: tầng '+s.tw.best:'Mở ở cấp 10'}</b><small>Mỗi tầng một đợt quái, mỗi 5 tầng một Hộ Vệ mang tuyệt kỹ Ẩn Vương. Quái lấy theo từng vùng và mạnh dần không giới hạn. Mốc 25/50: trang bị Huyền thoại/Thần thoại và danh hiệu.</small></div>
 ${tOk&&!I?`<div class="pgb"><button class="sbtn" data-pg="t1">Từ tầng 1</button>${cp>1?`<button class="sbtn on" data-pg="tc">Từ tầng ${cp}</button>`:''}</div>`:''}</div></div>`;
 // Hầm ngục
 const dOk=S.lv>=8,T=dgToday(),done=s.dg.last===T.key;
 h+=`<h4>HẦM NGỤC HẰNG NGÀY · ${T.key}</h4><div class="ql"><div class="qi ${dOk?(done?'done':'cur'):'lock'}"><span class="mk">${done?'✓':'⛩'}</span><div><b>${dOk?esc(T.name):'Mở ở cấp 8'}</b><small>${T.mods.map(m=>`<span class="${DG_MOD[m].bad?'pgbad':'pggood'}">${DG_MOD[m].n}</span>: ${DG_MOD[m].d}`).join(' · ')}<br>5 đợt quái + ${esc(T.L.n.replace('Hộ Vệ','Hộ Vệ Hầm'))} (${T.sk.map(k=>HB_SKN[k]).join(', ')}). Thưởng mỗi ngày một lần: vàng, nguyên liệu, trang bị Huyền thoại; chuỗi 7 ngày: Thần thoại. Chuỗi hiện tại: ${s.dg.streak}.</small></div>
 ${dOk&&!I?`<div class="pgb"><button class="sbtn ${done?'':'on'}" data-pg="dg">${done?'Luyện tập':'Vào hầm'}</button></div>`:''}</div></div>`;
 // Chu kỳ
 h+=`<h4>CHU KỲ · ĐỘ KHÓ THẾ GIỚI</h4><div class="ql">`;
 if(!s.cycMax)h+=`<div class="qi lock"><span class="mk">∞</span><div><b>Chưa mở</b><small>Hạ trùm cuối cùng của câu chuyện để thế giới bước vào vòng lặp mới.</small></div></div>`;
 else{const c=S.cyc,B=c?Object.keys(S.cycB[c]||{}).length:0;
  h+=`<div class="qi cur"><span class="mk">∞</span><div><b>${c?'Đang ở Chu Kỳ '+ROMAN[c]:'Đang ở thế giới gốc'}</b><small>${c?`Quái +${Math.round((cycHP(c)-1)*100)}% máu, +${Math.round((cycDM(c)-1)*100)}% sát thương · Vàng/kinh nghiệm +${Math.round((cycRW(c)-1)*100)}% · Mỗi trùm hạ lần đầu trong chu kỳ: nhiều vàng + đồ Huyền thoại/Thần thoại. Tiến độ: ${B}/${BASE_N} trùm.`:'Chọn một Chu Kỳ để tăng độ khó và phần thưởng. Giữ nguyên cấp, đồ và cốt truyện.'}</small></div></div>
  <div class="cxs"><span>Chọn</span>${Array.from({length:s.cycMax+1},(_,i)=>`<button class="sbtn ${i===c?'on':''}" data-cyc="${i}">${i?'Chu Kỳ '+ROMAN[i]:'Gốc'}</button>`).join('')}</div>`}
 h+='</div>';if(why&&!I)h+=`<p class="pgnote">${esc(why)}</p>`;return h}
EXTRA_P.pg=pgPanel;
const _extraTabsPG=extraTabs;
extraTabs=function(){return[..._extraTabsPG(),['pg','Thử Thách']]};
$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-pg],[data-cyc]');if(!b)return;sfx('ui');
 if(b.dataset.cyc!=null){cycSet(+b.dataset.cyc);if(mode==="sys")renderSys();return}
 const a=b.dataset.pg;if(a==='leave'){closeSys();pgLeave(0);return}
 if(a==='t1'||a==='tc'){const s=pgS();pgEnter({kind:'tower',floor:a==='t1'?1:Math.floor(s.tw.best/5)*5+1})}
 if(a==='dg'){const T=dgToday();pgEnter({kind:'dg',...T,wave:0})}
 if(mode==='sys')renderSys()});
{const st=document.createElement('style');st.textContent=`#pghud{position:fixed;top:58px;left:50%;transform:translateX(-50%);z-index:30;background:rgba(10,14,30,.78);border:1px solid #5fe3ff66;border-radius:12px;padding:5px 14px;color:#dff6ff;font:600 13px "Baloo 2",sans-serif;text-align:center;pointer-events:none;box-shadow:0 0 18px #5fe3ff33;line-height:1.3}
#pghud b{color:#5fe3ff;letter-spacing:.5px}#pghud small{color:#ffb13d}.pgb{display:flex;flex-direction:column;gap:6px}.pggood{color:#7dff9a;font-weight:700}.pgbad{color:#ff8a7a;font-weight:700}.pgnote{color:#ff9a8a;font-size:12px;margin:4px 0}`;document.head.appendChild(st)}
