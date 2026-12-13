'use strict';
// ================= 10 NHÀ THÁM HIỂM ẢO =================
// Mười "người chơi" do máy điều khiển, sống cùng thế giới với người chơi: dạo làng, ra bãi farm, khám phá,
// về nghỉ, có giờ online riêng, nhớ người chơi, tự lên cấp, thỉnh thoảng rủ lập tổ đội.
// Chỉ dùng chức nghiệp cơ bản (không chức nghiệp ẩn, không Thần Thoại, không thú chiến).
// 8 trạng thái: off (ngoại tuyến) · town (dạo làng) · travel (ra bãi) · farm (đánh quái) · explore (khám phá)
//               rest (về nghỉ) · party (đi cùng người chơi) · boss (đánh trùm cùng tổ đội)
// 7 giới hạn để không phá kinh tế / trải nghiệm:
//  1. Không rơi đồ, không vàng, không giao dịch.  2. Đi một mình thì không đánh quái người chơi vừa đụng, và không tính thưởng cho ai.
//  3. Trong tổ đội: sát thương chỉ ~20% ATK người chơi mỗi đòn.  4. Không vào đấu trường trùm nếu không ở trong tổ đội.
//  5. Tối đa 3 người cùng xuất hiện ở một vùng, tổ đội tối đa theo cài đặt (1–3).
//  6. Không chức nghiệp ẩn / Thần Thoại / thú chiến.  7. Cấp không vượt người chơi quá 10; lên cấp lúc vắng mặt tối đa 3 cấp/ngày.

const AV=[
 {id:'banhbao',n:'Bánh Bao Bay Màu',c:'mage',s:'m',p:'loi',hrs:[[7,23]],lo:-1,soc:.8},
 {id:'tisun',n:'Tí Sún Lì Đòn',c:'knight',s:'m',p:'hang',hrs:[[5,13],[17,22]],lo:1,soc:.6},
 {id:'meomap',n:'Mèo Mập Lạc Trôi',c:'rogue',s:'f',p:'loi',hrs:[[10,26]],lo:0,soc:.7},
 {id:'bodau',n:'Bơ Đậu Hổ Báo',c:'barb',s:'m',p:'hang',hrs:[[12,28]],lo:2,soc:.5},
 {id:'susu',n:'Su Su Sợ Ma',c:'cleric',s:'f',p:'nhat',hrs:[[6,19]],lo:-2,soc:.75},
 {id:'gaubong',n:'Gấu Bông Bắn Tỉa',c:'archer',s:'f',p:'ngau',hrs:[[8,14],[19,27]],lo:3,soc:.35},
 {id:'khoailang',n:'Khoai Lang Ngáo Ngơ',c:'archer',s:'m',p:'loi',hrs:[[9,21]],lo:-3,soc:.85},
 {id:'mituot',n:'Mít Ướt Pro Max',c:'cleric',s:'m',p:'tot',hrs:[[16,30]],lo:0,soc:.9},
 {id:'cutun',n:'Cu Tũn Lầy Lội',c:'barb',s:'m',p:'loi',hrs:[[11,24]],lo:-1,soc:.8},
 {id:'chethai',n:'Chè Thái Nhạt Nhẽo',c:'mage',s:'f',p:'ngau',hrs:[[20,32]],lo:4,soc:.3}];
const AVM={};for(const a of AV)AVM[a.id]=a;
// lời thoại theo tính cách: loi (lầy lội) · hang (hăng máu) · nhat (nhát) · ngau (ngầu) · tot (tốt bụng)
const AVL={
 greet:{loi:['Ê bồ ơi, đi farm hông?','Hế lô! Hôm nay nhìn bảnh dữ ha!','Ủa, bồ cũng online hả? Định mệnh rồi!'],hang:['Quái đâu? Quái đâu?!','Ngứa tay quá, có ai đánh nhau không?'],nhat:['Á! À… chào…','Đừng hù tui nha…'],ngau:['…','Ờ.','Lại gặp.'],tot:['Chào bạn nha! Có cần máu không?','Ăn cơm chưa đó?']},
 invite:{loi:['Lập team hông? Tui gánh còng lưng luôn!','Đi chung cho vui, tui hứa không phá… lắm.'],hang:['Vô team, quẩy banh nóc!','Đi săn không? Tui ngứa tay rồi!'],nhat:['Đi… đi chung được không? Một mình sợ quá…','Cho tui núp sau lưng với…'],ngau:['Đi chung. Đừng làm vướng chân.','Team?'],tot:['Mình đi chung nhé, mình lo máu cho!','Vào tổ đội đi, có mình chăm!']},
 join:['Vô rồi nè!','Lên đường thôi!','Team mình số dzách!','Đội hình trong mơ!'],
 no:{loi:['Thôi kệ, buồn xíu xiu thôi…','Bị từ chối, đau như bị điểm kém…'],hang:['Hứ! Để tui solo!'],nhat:['Ờ… không sao…'],ngau:['Tùy.'],tot:['Không sao, lần sau nha!']},
 busy:['Đang bận farm dở, lát nha!','Tui sắp off rồi, mai nha!','Bồ mạnh quá, tui ngại…'],
 leave:['Mẹ kêu về ăn cơm rồi, bye!','Hết pin điện thoại, té đây!','Tui đi ngủ đây, mai chiến tiếp!','Đi học thêm rồi, pp!','Mạng nhà tui lag quá, out xíu!'],
 win:['Ăn mừng! Trà sữa đi!','Trùm gì mà yếu xìu!','Tui gánh đó nha, nhớ đó!','Chụp hình sống ảo cái!'],
 low:['Cứu! Máu tui đỏ lè rồi!','Hồi máu giùm với!!','Tui sắp bay màu!'],
 down:['Tui gục rồi… đợi xíu…','Ôi trời ơi tui xỉu…'],
 heal:['Hồi máu nè!','Đứng yên cho mình buff!','Có mình đây rồi!'],
 idle:{loi:['Có ai thấy cái dép tui đâu không?','Farm hoài không ra đồ, đời bể dâu…','Ai cho tui mượn 5 vàng mua trà đá?'],hang:['Quái ít quá, chán!','Chưa đủ đô!'],nhat:['Hình như có tiếng gì sau bụi cây…','Trời tối là tui về liền á.'],ngau:['…','Gió hôm nay hơi ồn.'],tot:['Nhớ uống nước nha mọi người!','Ai bị thương ghé mình nha!']},
 night:['Tối rồi, ma ra đó…','Đêm nay farm xuyên màn!','Buồn ngủ díp mắt…'],
 back:['Lại gặp bồ nè!','Ủa bồ! Lâu quá không gặp!','Tui nhớ bồ ghê!'],
 boss:['Trùm kìa! Xông lên!','Đội hình chuẩn bị!','Đánh nhanh còn về ngủ!']};
const avPick=a=>a[Math.floor(Math.random()*a.length)];
const avLine=(k,a)=>{const L=AVL[k];return avPick(Array.isArray(L)?L:(L[a.p]||L.loi||Object.values(L)[0]))};

// ---- dữ liệu lưu ----
function avS(){if(!S.av||typeof S.av!=='object')S.av={};const o=S.av;o.set=o.set||{inv:1,max:2};o.m=o.m||{};
 for(const a of AV)if(!o.m[a.id])o.m[a.id]={lv:Math.max(1,(S.lv||1)+a.lo),xp:0,aff:0,met:0,dec:0,decD:'',pt:0,boss:0,mem:''};
 // lên cấp khi vắng mặt (tối đa 3 cấp/ngày, không vượt người chơi +10)
 const now=Date.now();if(o.t){const days=Math.min(30,(now-o.t)/864e5);if(days>=1)for(const a of AV){const m=o.m[a.id];m.lv=Math.min(avCap(a),m.lv+Math.floor(days*rand(1,3)))}}if(!o.t||now-o.t>=864e5)o.t=now;
 return o}
const avCap=a=>Math.max(1,Math.min(200,(S.lv||1)+10));
const avM=id=>avS().m[id];
const avOnline=a=>{const h=myHour();return a.hrs.some(([s,e])=>(h>=s&&h<e)||(h+24>=s&&h+24<e))};
function avEq(lv){const t=lv<10?['1a','1b']:lv<25?['2a','2b','2c']:lv<45?['3a','3b']:lv<70?['4a','4b']:['5a','5b'];const o={};for(const sl of SLOTS)o[sl]=sl+t[(sl.charCodeAt(0)+lv)%t.length];return o}
const avRegLv=()=>{try{const m=(REG.zones.field[1]||'').match(/(\d+)\D+(\d+)/);if(m)return[+m[1],+m[2]]}catch(e){}return[1,999]};

// ---- trạng thái chạy (không lưu) ----
let avParty=[],avSRef=null;let avInv=null,avInvT=0,avGT=60;
function avMk(a,town){const m=avM(a.id);const x=town?rand(260,Math.max(300,VEND-120)):rand(VEND+200,Math.min(ARENA[0]-260,VEND+2200));
 return{id:a.id,x,y:rand(TOP+30,BOT-30),face:Math.random()<.5?-1:1,st:town?'town':'farm',stT:rand(3,8),tx:x,ty:0,walk:0,mv:0,hp:100,atk:null,cast:null,tgt:null,acd:rand(.5,1.5),scd:rand(4,9),chat:'',chatT:-9,seed:rand(0,99),wait:rand(0,2),z:0,vz:0,down:0}}
// chọn người xuất hiện ở vùng hiện tại (tối đa 3 + người trong tổ đội)
function avPopulate(){if(!S||!G)return;avS();G.av=G.av||[];const keep=avParty.filter(id=>AVM[id]).map(id=>{const o=G.av.find(q=>q.id===id)||avMk(AVM[id],0);o.st='party';o.tgt=null;o.ptT=o.ptT&&o.ptT>G.t?o.ptT:G.t+rand(240,480);return o});const [l0,l1]=avRegLv();
 const cand=AV.filter(a=>!avParty.includes(a.id)&&avOnline(a)).sort((x,y)=>{const dx=Math.abs(avM(x.id).lv-(l0+l1)/2),dy=Math.abs(avM(y.id).lv-(l0+l1)/2);return dx-dy+rand(-6,6)});
 const n=Math.min(3,cand.length,Math.max(1,Math.round(rand(1,3.4))));G.av=keep.concat(cand.slice(0,n).map(a=>avMk(a,Math.random()<.4)));
 for(const o of keep){o.x=P.x-P.face*rand(80,160);o.y=clamp(P.y+rand(-30,30),TOP+10,BOT-10)}}
function avSay(o,t,force){if(!t)return;if(!force&&G.t-o.chatT<5)return;o.chat=t;o.chatT=G.t}

// ---- AI mỗi khung hình ----
function avFoesNear(o,r,solo){return G.foes.filter(f=>!f.dead&&f.hp>0&&f.type!=='dummy'&&!f.mir&&!(FOES[f.type].boss&&(solo||f.mode==='idle'))&&Dd(f,o)<r&&(!solo||!(f.pT>G.t-6)))}
function avU(dt){if(!G.av)G.av=[];const H=myHour(),field=x=>x>VEND+120&&x<ARENA[0]-140;
 // lịch online: hết giờ thì rời đi (trừ đang ở tổ đội thì xin phép về)
 for(const o of G.av){const a=AVM[o.id],m=avM(o.id);o.stT-=dt;o.acd-=dt;o.scd-=dt;if(o.down>0){o.down-=dt;if(o.down<=0){o.hp=50;avSay(o,'Sống lại rồi nè!',1)}continue}
  if(o.z<0||o.vz){o.vz+=900*dt;o.z+=o.vz*dt;if(o.z>=0){o.z=0;o.vz=0}}
  const inP=avParty.includes(o.id);
  if(!avOnline(a)&&o.st!=='off'){if(inP)avLeave(o.id,avPick(AVL.leave));else{o.st='off';o.stT=4}}
  if(o.st==='off'){o.tx=o.x+(o.x<VEND?-600:600);if(o.stT<=0)o.gone=1}
  if(inP)o.st=G.foes.some(f=>!f.dead&&FOES[f.type].boss&&f.mode!=='idle'&&Dd(f,P)<700)?'boss':'party';
  // máu: rơi khi đánh nhau, hồi khi nghỉ
  if(o.st==='rest'||P.x<VEND&&inP||o.st==='town')o.hp=Math.min(100,o.hp+12*dt);
  if(o.hp<30&&!o.lowSaid){o.lowSaid=1;avSay(o,avPick(AVL.low),1)}if(o.hp>60)o.lowSaid=0;
  if(o.hp<=0){o.hp=0;if(inP){o.down=12;avSay(o,avPick(AVL.down),1);continue}else{o.st='rest';o.hp=5}}
  // ---- quyết định ----
  if(o.st==='town'){if(o.stT<=0){o.stT=rand(3,7);if(Math.random()<.35&&a.p!=='nhat'||P.x>VEND&&Math.random()<.25){o.st='travel';o.tx=rand(VEND+200,Math.min(ARENA[0]-300,VEND+1800))}else o.tx=clamp(o.x+rand(-260,260),150,VEND-90);o.ty=rand(TOP+30,BOT-30);if(Math.random()<.25)avSay(o,avLine('idle',a))}}
  else if(o.st==='travel'){if(Math.abs(o.x-o.tx)<30){o.st=Math.random()<.3?'explore':'farm';o.stT=rand(20,50)}}
  else if(o.st==='farm'||o.st==='explore'){
   if(!o.tgt||o.tgt.dead||o.tgt.pT>G.t-6&&!inP)o.tgt=null;
   if(!o.tgt&&o.st==='farm'&&o.acd<=0){const L=avFoesNear(o,340,1).filter(f=>!G.av.some(q=>q!==o&&q.tgt===f));o.tgt=L.sort((x,y)=>Dd(x,o)-Dd(y,o))[0]||null}
   if(!o.tgt&&o.stT<=0){o.stT=rand(4,9);o.tx=clamp(o.x+rand(-420,420),VEND+160,ARENA[0]-260);o.ty=rand(TOP+30,BOT-30);
    if(o.st==='explore'&&Math.random()<.4){o.pick=1.2}
    if(Math.random()<.15)avSay(o,G.sky.d>.38?avPick(AVL.night):avLine('idle',a));
    if(Math.random()<.08)o.st=o.st==='farm'?'explore':'farm';if(o.hp<40)o.st='rest'}}
  else if(o.st==='rest'){o.tgt=null;o.tx=Math.min(o.x,VEND-150);if(o.x<VEND-100){if(o.hp>=100){o.st='town';o.stT=rand(2,5)}}}
  else if(o.st==='party'||o.st==='boss'){
   if(o.tgt&&(o.tgt.dead||Dd(o.tgt,P)>520))o.tgt=null;
   if(!o.tgt&&o.acd<=0){const lf=G.lastFoe&&!G.lastFoe.dead&&Dd(G.lastFoe,P)<420?G.lastFoe:null;const L=avFoesNear(P,380,0);o.tgt=lf||L.sort((x,y)=>Dd(x,o)-Dd(y,o))[0]||null}
   if(!o.tgt){if(o.stT<=0||Dd({x:o.tx,y:o.ty},P)>300){o.stT=rand(3,7);const side=Math.random()<.7?-P.face:P.face;o.tx=P.x+side*rand(110,240);o.ty=clamp(P.y+rand(-60,60),TOP+20,BOT-20)}
    // người trong làng: đứng chơi gần đó
    if(P.x<VEND&&Math.random()<dt*.05)avSay(o,avLine('idle',a))}
   // mục sư hồi máu cho chủ tổ đội
   if(a.c==='cleric'&&o.scd<=0&&P.hp<D.hp*.6&&!P.dead&&Dd(o,P)<420){o.scd=rand(9,12);const h=Math.round(D.hp*.06);P.hp=Math.min(D.hp,P.hp+h);num(P.x,P.y-96,'+'+h,'heal');sparkRise(P.x,P.y,'#fff1c1',14);o.cast={p0:0,t0:G.t,ty:'raise'};avSay(o,avPick(AVL.heal))}
   // bị bỏ xa thì chạy nhanh đuổi theo (không dịch chuyển)
   if(Dd(o,P)>600){o.tgt=null;o.tx=P.x-P.face*rand(140,220);o.ty=clamp(P.y+rand(-30,30),TOP+10,BOT-10)}}
  // ---- di chuyển kiểu người: có lúc dừng, có lúc chạy, không bám đuôi ----
  let gx=o.tx,gy=o.ty||o.y,stop=18;
  if(o.tgt){const f=o.tgt,rng=a.c==='archer'?rand(260,320):a.c==='mage'||a.c==='cleric'?220:52+f.r*.45;gx=f.x-(Math.sign(f.x-o.x)||1)*rng;gy=f.y+((o.seed|0)%3-1)*14;stop=a.c==='archer'||a.c==='mage'||a.c==='cleric'?60:16}
  if(o.pick>0){o.pick-=dt;o.mv=0;if(o.pick<=0)sparkRise(o.x,o.y,'#8fe05a',8);continue}
  if(o.wait>0){o.wait-=dt;o.mv=0}
  else{const dx=gx-o.x,dy=gy-o.y,l=Math.hypot(dx,dy);if(l>stop){const sp=(o.tgt?260:o.st==='party'||o.st==='boss'?(l>600?Math.min(620,l*.8):clamp(l/1.2,120,300)):o.st==='rest'||o.st==='travel'?220:130)*(.9+.2*Math.sin(G.t*.7+o.seed));const k=Math.min(l,sp*dt);o.x+=dx/l*k;o.y+=dy/l*k*.85;o.mv=1;o.walk+=dt;if(Math.abs(dx)>6)o.face=Math.sign(dx);
    if(!o.tgt&&Math.random()<dt*.08)o.wait=rand(.4,1.6);if(Math.random()<dt*.03&&!o.tgt)o.vz=-300}
   else{o.mv=0;if(o.tgt)o.face=Math.sign(o.tgt.x-o.x)||o.face}}
  if(!inP&&o.st!=='off'&&o.st!=='rest'&&o.st!=='town'){o.x=clamp(o.x,VEND+120,ARENA[0]-180)}
  o.y=clamp(o.y,TOP+8,BOT-8);
  // ---- đánh ----
  if(o.tgt&&!o.tgt.dead&&o.acd<=0){const f=o.tgt,d0=Dd(f,o),far=a.c==='archer'?380:a.c==='mage'||a.c==='cleric'?300:84+f.r*.6;
   if(d0<far){o.acd=rand(.75,1.1);o.atk={p0:0,t0:G.t,st:(o.ast=(o.ast||0)+1)%3};
    let mul=1;if(o.scd<=0&&a.c!=='cleric'){o.scd=rand(6,9);mul=2.2;avFx(o,f)}
    avHit(o,f,mul,inP);
    if(f.atkT>0||Math.random()<.18)o.hp-=rand(2,6)*(a.c==='knight'?.6:1)}}}
 G.av=G.av.filter(o=>!o.gone);
 // thêm người nếu vắng (theo giờ online)
 G.avT=(G.avT??20)-dt;if(G.avT<=0){G.avT=rand(25,50);const here=G.av.filter(o=>!avParty.includes(o.id)).length;if(here<3&&Math.random()<.5){const a=AV.filter(a=>avOnline(a)&&!G.av.some(o=>o.id===a.id))[0];if(a){const o=avMk(a,P.x<VEND);o.x=P.x<VEND?-60+G.cam:G.cam+W+60;o.st=P.x<VEND?'town':'travel';o.tx=P.x<VEND?rand(200,VEND-120):rand(VEND+300,ARENA[0]-400);G.av.push(o)}}}
 avInviteU(dt)}
// đòn đánh: ở trong tổ đội thì tính như đồng đội (thưởng chung), một mình thì không tính thưởng cho ai
function avHit(o,f,mul,inP){const a=AVM[o.id],m=avM(o.id);const lvk=clamp(1+(m.lv-S.lv)*.01,.85,1.1);
 if(inP){const raw=Math.max(1,Math.round(D.atk*.2*mul*lvk*rand(.9,1.1)*(FOES[f.type].boss?.8:1)));G.petAct=1;try{dmgFoe(f,0,{raw,dot:1,pet:1,av:1})}finally{G.petAct=0}if(f.dead)avGain(o,FOES[f.type].boss?25:2)}
 else{const F=FOES[f.type];const a0=Math.max(1,Math.round(f.max*rand(.12,.22)*mul));f.hp-=a0;f.flash=.1;f.hurt=.28;f.aggro=0;if(Math.abs(f.x-P.x)<W)num(f.x+rand(-10,10),f.y-70,a0,'dot');
  if(f.hp<=0){f.hp=0;f.dead=1;f.deadT=0;burst(f.x,f.y,10);o.tgt=null;avGain(o,1)}}
 sparks(f.x,f.y-34,CLASSES[a.c].col||'#ffffff',4)}
function avFx(o,f){const a=AVM[o.id],col=CLASSES[a.c].col||'#fff';o.cast={p0:0,t0:G.t,ty:a.c==='mage'||a.c==='cleric'?'raise':'thrust'};
 if(Math.abs(o.x-P.x)>W)return;ring(f.x,f.y,90,col);fx('boom',f.x,f.y,{r:80,col,d:.5});sparks(f.x,f.y-30,col,10)}
function avGain(o,x){const a=AVM[o.id],m=avM(o.id);m.xp+=x;const need=30+m.lv*5;if(m.xp>=need&&m.lv<avCap(a)){m.xp-=need;m.lv++;if(Math.abs(o.x-P.x)<W){callout(a.n+' Lv'+m.lv,'#ffe9a8',o.x,o.y-140);sparkRise(o.x,o.y,'#ffe9a8',12)}}}

// ---- lời mời lập tổ đội (chống spam) ----
// · mỗi người mời tối đa 1 lần / 10 phút; toàn cục 3 phút mới có 1 lời mời
// · bị từ chối: 20 phút không mời lại; từ chối 3 lần trong ngày: thôi mời hôm đó
// · không mời khi người chơi đang đánh trùm, đang trong làng, đã đủ người, hoặc đã tắt nhận lời mời
function avInviteU(dt){const s=avS().set;avGT-=dt;if(avInv){avInvT-=dt;if(avInvT<=0)avAnswer(0,1);return}
 if(!s.inv||avGT>0||P.dead||P.x<VEND+150||avParty.length>=s.max||G.foes.some(f=>!f.dead&&FOES[f.type].boss&&f.mode!=='idle'))return;
 const today=new Date().toDateString();
 for(const o of G.av){if(avParty.includes(o.id)||o.st==='off'||o.st==='rest'||Dd(o,P)>380)continue;const a=AVM[o.id],m=avM(o.id);
  if(m.decD===today&&m.dec>=3)continue;if(Date.now()-(m.li||0)<(m.ld?20:10)*6e4)continue;
  if(Math.random()>a.soc*.6)continue;
  m.li=Date.now();m.ld=0;avGT=180;avInv=o.id;avInvT=12;avSay(o,avLine('invite',a),1);avInvShow(o);sfx('ting');return}
 avGT=5}
const avinv=document.createElement('div');avinv.id='avinv';avinv.className='pe';avinv.hidden=true;$('#hud').appendChild(avinv);
function avInvShow(o){const a=AVM[o.id],m=avM(o.id);avinv.innerHTML=`<canvas width="96" height="96"></canvas><div><b>${esc(a.n)}</b><small>Lv${m.lv} · ${esc(CLASSES[a.c].n)}</small></div><button data-av="1" aria-label="Đồng ý">${icSvg('check','#7fe08a')}</button><button data-av="0" aria-label="Từ chối">${icSvg('x','#ff8a8a')}</button><u class="avb"></u>`;
 avPortrait(avinv.querySelector('canvas'),a);avinv.hidden=false;avinv.style.setProperty('--t','12s');const bar=avinv.querySelector('.avb');bar.style.animation='none';void bar.offsetWidth;bar.style.animation=''}
function avAnswer(yes,timeout){const id=avInv;avInv=null;avinv.hidden=true;if(!id)return;const o=G.av.find(q=>q.id===id),a=AVM[id],m=avM(id);if(!o)return;
 if(yes)avJoin(o);else if(!timeout){m.ld=1;const today=new Date().toDateString();if(m.decD!==today){m.decD=today;m.dec=0}m.dec++;m.aff=Math.max(0,m.aff-.5);avSay(o,avLine('no',a),1)}save()}
avinv.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-av]');if(!b)return;e.preventDefault();e.stopPropagation();avAnswer(b.dataset.av==='1');sfx('ui')});
function avJoin(o){const a=AVM[o.id],m=avM(o.id);if(avParty.includes(o.id))return;if(avParty.length>=avS().set.max){callout('Tổ đội đã đủ','#ffb0a0',P.x,P.y-120);return}
 avParty.push(o.id);o.st='party';o.tgt=null;o.ptT=G.t+rand(360,720);m.pt++;m.met++;avSay(o,m.aff>=4&&m.mem?avPick(AVL.back)+' '+m.mem:avPick(AVL.join),1);
 ui.sys('<b>'+esc(a.n)+'</b>','Đã vào tổ đội','new');avHudR()}
function avLeave(id,line){const i=avParty.indexOf(id);if(i<0)return;avParty.splice(i,1);const o=G.av.find(q=>q.id===id),m=avM(id);m.aff=Math.min(10,m.aff+1);
 if(o){o.st='off';o.stT=3;o.tgt=null;if(line)avSay(o,line,1)}avHudR();save()}
// rời tổ đội khi hết thời gian chơi cùng
function avPartyU(){for(const id of [...avParty]){const o=G.av.find(q=>q.id===id);if(!o){avParty.splice(avParty.indexOf(id),1);continue}if(o.ptT&&G.t>o.ptT&&!G.foes.some(f=>!f.dead&&FOES[f.type].boss&&f.mode!=='idle'))avLeave(id,avPick(AVL.leave))}}
// nhớ trận trùm đã đánh cùng
const _bossKilledAV=bossKilled;
bossKilled=function(f){const r=_bossKilledAV.apply(this,arguments);try{for(const id of avParty){const m=avM(id),o=G.av.find(q=>q.id===id);m.boss++;m.aff=Math.min(10,m.aff+2);m.mem='Lần trước mình hạ '+(FOES[f.type].n||'trùm')+' vui ghê!';if(o)later(rand(.5,2),()=>avSay(o,avPick(AVL.win),1))}}catch(e){}return r};
// người chơi đã đụng vào quái nào (để người ảo không cướp quái)
const _dmgFoeAV=dmgFoe;
dmgFoe=function(f,mul,o){if(f&&!(o&&o.pet))f.pT=G.t;return _dmgFoeAV(f,mul,o)};

// ---- vẽ ----
function avDraw(c,o){const a=AVM[o.id],m=avM(o.id);if(!a)return;const inP=avParty.includes(o.id);
 const fr={x:o.x,y:o.y+o.z,face:o.face,t:G.t+o.seed,walk:o.walk*1.6,mv:o.mv,fem:a.s==='f',eq:avEq(m.lv),job:null};
 if(o.atk){const p=(G.t-o.atk.t0)/.33;if(p<1)fr.atk={p,step:o.atk.st};else o.atk=null}
 if(o.cast){const p=(G.t-o.cast.t0)/.5;if(p<1)fr.cast={p,type:o.cast.ty};else o.cast=null}
 if(o.down>0){fr.dead=1;fr.alpha=.5}
 c.save();if(o.st==='off'){c.globalAlpha=clamp(o.stT/4,0,1)}c.fillStyle='rgba(20,20,40,.22)';c.beginPath();c.ellipse(o.x,o.y,18,5.4,0,0,7);c.fill();try{drawChar(c,a.c,fr)}catch(e){}c.restore();
 const ty=o.y+o.z-118;c.save();c.textAlign='center';c.font="800 12px 'Be Vietnam Pro',sans-serif";c.lineWidth=3;c.strokeStyle='rgba(10,6,18,.85)';
 const lab=a.n+'  Lv'+m.lv;c.strokeText(lab,o.x,ty);c.fillStyle=inP?'#8fe3a8':'#ffe0b0';c.fillText(lab,o.x,ty);
 if(inP){c.fillStyle='rgba(10,6,18,.8)';c.fillRect(o.x-24,ty+5,48,5);c.fillStyle=o.hp>35?'#5fe37a':'#ff5a5a';c.fillRect(o.x-24,ty+5,48*o.hp/100,5)}
 if(o.chat&&G.t-o.chatT<4.5){c.font="700 12px 'Be Vietnam Pro',sans-serif";const w=Math.min(260,c.measureText(o.chat).width+16),by=ty-32;c.globalAlpha=clamp((4.5-(G.t-o.chatT))/.4,0,1);
  c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.roundRect?c.roundRect(o.x-w/2,by,w,22,10):c.rect(o.x-w/2,by,w,22);c.fill();c.beginPath();c.moveTo(o.x-5,by+22);c.lineTo(o.x+5,by+22);c.lineTo(o.x,by+28);c.fill();
  c.fillStyle='#2a1838';c.fillText(o.chat,o.x,by+15,w-10)}
 c.restore()}
function avPortrait(cv,a){const c=cv.getContext('2d'),s=cv.width,m=avM(a.id);c.clearRect(0,0,s,s);c.save();c.translate(s/2,s*.98);const k=s/118;c.scale(k,k);try{drawChar(c,a.c,{x:0,y:0,face:1,t:0,walk:0,mv:0,fem:a.s==='f',eq:avEq(m.lv),job:null})}catch(e){}c.restore()}
const _renderAV=render;
render=function(){if(!G||!G.av||!G.av.length||!P)return _renderAV();G.wild=G.wild||[];const L=G.av.filter(o=>Math.abs(o.x-(G.cam+W/2))<W).map(o=>({avo:o,x:o.x,y:o.y}));const n0=G.wild.length;G.wild.push(...L);try{return _renderAV()}finally{for(const e of L){const i=G.wild.indexOf(e);if(i>=0)G.wild.splice(i,1)}}};
const _drawWildAV=drawWild;drawWild=function(c,m){if(m&&m.avo){avDraw(c,m.avo);return}return _drawWildAV(c,m)};

// ---- móc vào vòng lặp ----
const _secretsUAV=secretsU;
secretsU=function(dt){_secretsUAV(dt);if(mode!=='play'||!P||!S)return;if(avSRef!==S){avSRef=S;avParty=[]}if(!G.avInit){G.avInit=1;avInv=null;avinv.hidden=true;avPopulate()}try{avU(dt);avPartyU()}catch(e){console.error(e)}
 // gặp lần đầu trong phiên: chào
 for(const o of G.av)if(!o.hi&&Dd(o,P)<220&&o.st!=='off'&&!avParty.includes(o.id)){o.hi=1;const a=AVM[o.id],m=avM(o.id);if(Math.random()<.6)avSay(o,m.met&&m.aff>=3?avPick(AVL.back):avLine('greet',a));m.met=Math.max(m.met,1)}};
const _setRegionAV=setRegion;setRegion=function(i){_setRegionAV(i);if(typeof G!=='undefined'&&G&&S&&P){avInv=null;avinv.hidden=true;avPopulate()}};

// ================= BẢNG "BẠN ĐƯỜNG" (Hành Trình) =================
const avcss=document.createElement('style');avcss.textContent=`
#avinv{position:absolute;left:50%;top:calc(10*var(--u));transform:translateX(-50%);display:flex;align-items:center;gap:calc(.8*var(--u));padding:calc(.6*var(--u)) calc(1*var(--u));border-radius:calc(1.4*var(--u));background:linear-gradient(#1c1430f2,#0e0a1af2);box-shadow:0 0 0 1px #8fe3a866,0 calc(.4*var(--u)) calc(1.4*var(--u)) #000a;color:#e8dcff;font:700 calc(1.15*var(--u)) 'Be Vietnam Pro';z-index:6;overflow:hidden}
#avinv canvas{width:calc(4.6*var(--u));height:calc(4.6*var(--u));border-radius:50%;background:radial-gradient(#3a5a4a,#102018)}
#avinv b{display:block;color:#8fe3a8}#avinv small{display:block;color:#a898c8;font-size:calc(.95*var(--u))}
#avinv button{width:calc(4.4*var(--u));height:calc(4.4*var(--u));border:0;border-radius:calc(1*var(--u));background:#2a1c40;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}
#avinv button .gi svg{width:calc(2.4*var(--u))!important;height:calc(2.4*var(--u))!important}
#avinv .avb{position:absolute;text-decoration:none;left:0;bottom:0;height:3px;background:#8fe3a8;animation:avbar 12s linear forwards}@keyframes avbar{from{width:100%}to{width:0}}
.avw .avs{display:flex;gap:6px;align-items:center;margin-bottom:6px;flex-wrap:wrap}.avw .avs .sbtn{padding:3px 10px}.avw .avs .sbtn.on{background:#3a6a4a;color:#fff}
.avg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
.avr{display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:6px;align-items:center;background:#1a1230;border-radius:9px;padding:3px 6px;box-shadow:inset 0 0 0 1px #ffffff14}
.avr.pt{box-shadow:inset 0 0 0 2px #8fe3a8}.avr.off{opacity:.55}
.avr canvas{width:40px;height:40px;border-radius:8px;background:radial-gradient(#3a2a5a,#140c24)}
.avr b{display:block;font-size:12px;color:#ffe9c8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.avr small{display:flex;gap:5px;align-items:center;font-size:10px;color:#a898c8;white-space:nowrap}
.avr .sbtn{padding:3px 8px;min-width:0}.avr .avh{color:#ff8ab0}
`;document.head.appendChild(avcss);
const AV_ST={off:['moon','#8a7aa8'],town:['home','#ffd27a'],travel:['point','#9fdcff'],farm:['swords','#ff9a7a'],explore:['leaf','#8fe05a'],rest:['heart','#ff8ab0'],party:['users','#8fe3a8'],boss:['skull','#ff6a5a']};
function avPanel(){const s=avS().set;
 const rows=AV.map(a=>{const m=avM(a.id),o=G.av.find(q=>q.id===a.id),inP=avParty.includes(a.id),on=avOnline(a),st=inP?(o&&o.st)||'party':o?o.st:on?'travel':'off',I=AV_ST[st]||AV_ST.off;
  const btn=inP?`<button class="sbtn" data-avk="${a.id}">${icSvg('x')}</button>`:on&&!inP?`<button class="sbtn" data-avi="${a.id}">${icSvg('users')}</button>`:'';
  return`<div class="avr ${inP?'pt':''} ${on?'':'off'}"><canvas width="80" height="80" data-avp="${a.id}"></canvas><div><b>${esc(a.n)}</b><small>${icSvg(I[0],I[1])} Lv${m.lv} · ${esc(CLASSES[a.c].n)} <span class="avh">${icSvg('heart','#ff8ab0')}${Math.floor(m.aff)}</span></small></div>${btn}</div>`}).join('');
 return`<div class="avw"><div class="avs"><button class="sbtn ${s.inv?'on':''}" data-avs="inv">${icSvg(s.inv?'mail':'x')} Lời mời</button><button class="sbtn" data-avs="max">${icSvg('users')} ${avParty.length}/${s.max}</button></div><div class="avg">${rows}</div></div>`}
if(typeof EXTRA_P!=='undefined'){EXTRA_P.adv=avPanel;const _xtAV=extraTabs;extraTabs=function(){return[..._xtAV(),['adv','Bạn Đường']]}}
{const g=SG.find(g=>g.k==='jr');if(g&&!g.tabs.includes('adv'))g.tabs.push('adv')}
if(typeof FIT_ONE!=='undefined'&&!FIT_ONE.includes('adv'))FIT_ONE.push('adv');
const _renderSysAV=renderSys;renderSys=function(){const r=_renderSysAV.apply(this,arguments);if(sysTab==='adv')document.querySelectorAll('#sysc canvas[data-avp]').forEach(cv=>avPortrait(cv,AVM[cv.dataset.avp]));return r};
function avHudR(){if(typeof sysTab!=='undefined'&&sysTab==='adv'&&mode==='sys')renderSys()}
$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-avs],[data-avi],[data-avk]');if(!b)return;const s=avS().set;
 if(b.dataset.avs==='inv')s.inv=s.inv?0:1;
 else if(b.dataset.avs==='max')s.max=s.max>=3?1:s.max+1;
 else if(b.dataset.avk)avLeave(b.dataset.avk,'Ờ, vậy tui đi farm tiếp nha!');
 else if(b.dataset.avi){const id=b.dataset.avi,a=AVM[id],m=avM(id);let o=G.av.find(q=>q.id===id);
  const ok=avParty.length<s.max&&Math.abs(m.lv-S.lv)<=15&&Math.random()<.55+m.aff*.05+a.soc*.3;
  if(!o){o=avMk(a,P.x<VEND);o.x=P.x+(P.face>0?-1:1)*(W*.6+80);o.y=clamp(P.y+rand(-30,30),TOP+10,BOT-10);G.av.push(o)}
  if(avParty.length>=s.max)ui.sys('<b>Tổ đội đã đủ</b>','','quest');else if(ok)avJoin(o);else{avSay(o,avPick(AVL.busy),1);ui.sys('<b>'+esc(a.n)+'</b>',esc(o.chat),'quest')}}
 sfx('ui');save();renderSys()});
