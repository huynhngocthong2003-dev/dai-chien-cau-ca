'use strict';
// ================= CHỨC NGHIỆP ĐA NHÁNH · MỤC SƯ =================
// 5 nhánh, mỗi nhánh một vai trò và một nguyên tố gốc:
//   Thánh Y (warden)        · Hồi phục       · Sinh Mệnh  · cốt lõi Ân Sủng
//   Đại Tư Tế (daitute)     · Hỗ trợ         · Ánh Sáng   · cốt lõi Thánh Ca
//   Thánh Chiến Sĩ (thanhchien) · Cận chiến DPS · Ánh Sáng · cốt lõi Thánh Lực
//   Hắc Tế Sư (hacte)       · Hắc thuật DPS  · Bóng Tối   · cốt lõi Hắc Chú
//   Thẩm Phán (inquis)      · DPS + khống chế · Thánh Hỏa · cốt lõi Phán Xét
// Hai chức cũ (Hộ Pháp Thánh Vực, Phán Quan) giữ nguyên mã → thành Thánh Y và Thẩm Phán, không mất tiến trình.
// Dung hợp: Ánh Sáng, Sinh Mệnh, Bóng Tối, Thánh Hỏa (+ Mộc cho hướng Tự Nhiên). Ánh Sáng và Bóng Tối là cặp nghịch:
// không ghép trực tiếp, chỉ gặp nhau ở tam nguyên tố qua cầu nối Thánh Hỏa.
const CL_KEYS=['warden','daitute','thanhchien','hacte','inquis'];

Object.assign(JOBS,{
 daitute:{base:'cleric',n:'Đại Tư Tế',role:'Hỗ trợ · Buff, lá chắn',col:'#ffe9a8',rep:[1,'thanhca'],st:{mpP:.25,cdr:.08,hpP:.08,atkP:-.06},
  sd:'+25% năng lượng, +8% giảm hồi chiêu, +8% máu tối đa, −6% sát thương. Cốt lõi Thánh Ca. Điểm yếu: sát thương cá nhân thấp',
  d:'Người cất lời ca của ánh sáng. Mỗi lần thi triển, cả đội được tiếp sức và che chắn. Mạnh nhất khi đi tổ đội.',
  req:s=>(s.kills||0)>=300,rq:'Hạ tổng cộng 300 quái vật.',core:'tt',ult:'thienkhuc',aw:'Thiên Khúc Thánh Tư Tế'},
 thanhchien:{base:'cleric',n:'Thánh Chiến Sĩ',role:'Cận chiến DPS · Thánh kiếm',col:'#ffd27a',rep:[1,'thanhkiem'],st:{hpP:.25,def:.06,atkP:.06},melee:1,
  sd:'+25% máu tối đa, +6% giảm sát thương, +6% sát thương. Đòn thường cận chiến. Cốt lõi Thánh Lực. Điểm yếu: phải áp sát, ít hồi máu',
  d:'Tu sĩ cầm kiếm. Mỗi nhát chém tích Thánh Lực, đủ năm tầng thì một thập tự ánh sáng nổ tung trước mặt.',
  req:s=>(s.best||0)>=40,rq:'Đạt chuỗi combo 40.',core:'tc',ult:'thaptu',aw:'Thập Tự Thánh Kiếm Vương'},
 hacte:{base:'cleric',n:'Hắc Tế Sư',role:'Hắc thuật DPS · Nguyền rủa, hút máu',col:'#b07aff',rep:[1,'hacchu'],st:{atkP:.1,hpP:-.06,regen:.004},
  sd:'+10% sát thương, −6% máu tối đa, hồi 0,4% máu mỗi giây. Cốt lõi Hắc Chú. Điểm yếu: không hồi máu cho đồng đội',
  d:'Kẻ quay lưng với Thánh Điện. Nguyền rủa kẻ địch để chúng chịu thêm sát thương, rồi hút sinh lực từ chính lời nguyền ấy.',
  req:s=>(s.nk||0)>=60,rq:'Hạ 60 quái vật vào ban đêm.',core:'am',ult:'vuctham',aw:'Vực Thẳm Ma Tế'}});
Object.assign(JOBS.warden,{n:'Thánh Y',role:'Hồi phục · Giải hiệu ứng, cứu đồng đội',
 sd:'+15% máu tối đa, tự hồi 1% máu mỗi giây. Cốt lõi Ân Sủng. Điểm yếu: sát thương thấp',
 d:'Thầy thuốc của Thánh Điện. Mỗi lần thi triển đều hồi máu cho mình và đồng đội gần. Khi nguy kịch, ánh sáng tự che chở.',core:'sy',ult:'sinhmenh',aw:'Sinh Mệnh Thánh Y'});
Object.assign(JOBS.inquis,{n:'Thẩm Phán',role:'DPS · Khống chế, thiêu đốt',
 sd:'+10% sát thương, +4% chí mạng. Cốt lõi Phán Xét. Điểm yếu: không hồi máu cho ai',
 d:'Người cầm luật của ánh sáng. Mỗi đòn khắc một dấu phán xét, đủ bốn dấu thì thánh hỏa bùng lên thiêu đốt và trói kẻ có tội.',core:'th',ult:'thanhhoapx',aw:'Thánh Hỏa Đại Thẩm Phán'});
JUP.daitute='thanhthuan';JUP.thanhchien='thanhbo';JUP.hacte='huthon';
for(const k of ['daitute','thanhchien','hacte']){const J=JOBS[k];J.skills=CLASSES.cleric.skills.slice();J.skills[J.rep[0]]=J.rep[1];J.up=[1-J.rep[0],JUP[k]];
 if(!J.rq0){const r=J.req;J.rq0=J.rq;J.req=s=>s.lv>=JT2_LV&&r(s)}}

// ---- tổ đội: hồi máu, buff, lá chắn truyền sang đồng đội gần ----
function clBc(k){try{if(typeof MP==='undefined'||!MP.pch||!mpMatesHere().length)return;MP.pch.send({type:'broadcast',event:'bf',payload:{id:MP.pid,k:'cl'+k,x:Math.round(P.x),y:Math.round(P.y),r:REG.id,n:mpStr(S.name,16)}}).catch(()=>{})}catch(e){}}
const clCleanse=()=>{if(!P)return;P.chillT=0;P.rootT=0;if(P.poison)P.poison=0};
const clShield=p=>{P.shield=Math.max(P.shield||0,Math.round(D.hp*p))};
const clSong=(t,m)=>{const on=(G.clTT||0)>G.t;G.clTTm=Math.max(on&&G.clTTm?G.clTTm:1,m);G.clTT=Math.max(on?G.clTT:0,G.t+t)};
// k: [tầm, tác dụng, tên]
const CL_GOT={sy:[420,()=>jHeal(.05),'Ân Sủng'],hl:[720,()=>{jHeal(.45);clCleanse();P.inv=Math.max(P.inv||0,1)},'Sinh Mệnh Chi Thủ'],
 tt:[520,()=>{clSong(5,1.12);clShield(.06)},'Thánh Ca'],ca:[520,()=>clSong(6,1.2),'Thánh Ca'],
 th:[520,()=>{clShield(.25);clCleanse()},'Thánh Thuẫn'],vk:[820,()=>{clSong(10,1.35);G.clDR=G.t+10},'Thiên Khúc Vĩnh Hằng'],gr:[420,()=>jHeal(.15),'Ân Điển']};
if(typeof MP_BUFF!=='undefined')for(const k in CL_GOT)MP_BUFF['cl'+k]=1;
if(typeof mpBuffGot==='function'){const _mbCL=mpBuffGot;mpBuffGot=function(q){if(q&&/^cl/.test(q.k||'')){try{if(!G||!P||P.dead||G.inst||mode==='title'||(mpNum(q.r,0,99)|0)!==REG.id)return;
 const E=CL_GOT[q.k.slice(2)];if(!E)return;const x=mpNum(q.x,-500,20000),y=mpNum(q.y,-500,3000),d=Math.hypot(P.x-x,(P.y-y)*1.6);if(d>E[0])return;
 E[1]();sparkRise(P.x,P.y,'#fff1c1',14);callout((mpStr(q.n,16)||'Mục sư')+' · '+E[2],'#fff1c1',P.x,P.y-130);sfx('heal')}catch(e){}return}return _mbCL(q)}}
// Thánh Ca và Thiên Khúc tác dụng lên mọi nghề (kể cả đồng đội nhận buff)
const _dmgCL=dmgFoe;dmgFoe=function(f,mul,o={}){if(G&&G.clTT>G.t&&!o.raw)mul*=G.clTTm||1.12;return _dmgCL(f,mul,o)};
const _hurtCL=hurtP;hurtP=function(dmg,src){if(G&&G.clDR>G.t)dmg*=.75;return _hurtCL(dmg,src)};

// ---- kỹ năng ----
Object.assign(SKILLS,{
 sinhmenh:{n:'Sinh Mệnh Chi Thủ',ult:1,cd:2,ico:['holy','#9dff9a'],d:'Tối thượng. Bàn tay sinh mệnh hồi 60% máu cho bạn, 45% cho đồng đội gần, giải mọi hiệu ứng xấu, bất tử 1 giây và gây 250% sát thương quanh mình.'},
 thanhca:{n:'Thánh Ca',mp:18,cd:10,ico:['holy','#ffe9a8'],d:'Cất lời ca 6 giây: bạn và đồng đội gần +20% sát thương; mỗi giây một vòng sáng gây 50% sát thương và hồi 2% máu.'},
 thanhthuan:{n:'Thánh Thuẫn',mp:20,cd:12,ico:['aegis','#ffe9a8'],d:'Lá chắn ánh sáng bằng 30% máu tối đa cho bạn (đồng đội gần 25%), giải hiệu ứng khống chế, đẩy lùi kẻ địch quanh mình (120% sát thương).'},
 thienkhuc:{n:'Thiên Khúc Vĩnh Hằng',ult:1,cd:2,ico:['heaven','#ffe9a8'],d:'Tối thượng. 10 giây: cả đội +35% sát thương và −25% sát thương nhận vào. Ba làn sóng thánh ca lan rộng, mỗi làn 300% sát thương.'},
 thanhkiem:{n:'Thánh Kiếm',mp:14,cd:5,ico:['iai','#ffd27a'],d:'Chém một nhát thánh kiếm 220% sát thương, phóng theo vầng sáng xuyên thẳng 120%. +1 Thánh Lực.'},
 thanhbo:{n:'Thánh Bộ',mp:14,cd:6,ico:['dash','#ffd27a'],d:'Lướt tới kẻ địch gần nhất, chém liền 3 nhát mỗi nhát 120% sát thương. Bất tử khi lướt. +2 Thánh Lực.'},
 thaptu:{n:'Thập Tự Trảm',ult:1,cd:2,ico:['slam','#fff0b0'],d:'Tối thượng. Hai nhát chém dọc và ngang tạo thập tự khổng lồ: 450% sát thương, phá giáp trùm. Nhận Thiên Hộ: lá chắn 30% máu tối đa.'},
 hacchu:{n:'Hắc Chú',mp:14,cd:5,ico:['shock','#b07aff'],d:'Phóng một quả cầu nguyền rủa xuyên 3 kẻ địch: 150% sát thương, nguyền rủa 5 kẻ địch gần nhất.'},
 huthon:{n:'Hút Hồn',mp:18,cd:9,ico:['drain','#b07aff'],d:'Rút linh hồn tối đa 4 kẻ địch quanh mình trong 1 giây: 3 nhịp, mỗi nhịp 80% sát thương, mỗi kẻ trúng hồi 1,5% máu.'},
 vuctham:{n:'Vực Thẳm',ult:1,cd:2,ico:['heaven','#7a40d0'],d:'Tối thượng. Mở vực thẳm tại cụm kẻ địch 5 giây: hút quái vào giữa, mỗi nửa giây 60% sát thương; khép lại nổ 400%, hồi 10% máu.'},
 thanhhoapx:{n:'Thánh Hỏa Phán Xét',ult:1,cd:2,ico:['meteor','#ffb040'],d:'Tối thượng. 6 cột thánh hỏa giáng xuống các kẻ địch gần, mỗi cột 300% sát thương, thiêu đốt, choáng 1 giây (trùm bị phá giáp).'}});
Object.assign(SKMUL,{sinhmenh:2.5,thanhca:.5,thanhthuan:1.2,thienkhuc:3,thanhkiem:2.2,thanhbo:1.2,thaptu:4.5,hacchu:1.5,huthon:.8,vuctham:4,thanhhoapx:3});
const clCurse=f=>{if(!f||f.dead)return;f.cur=G.t+6};
Object.assign(SK,{
 sinhmenh(){P.inv=1;pose('raise',.8,.3,()=>{jHeal(.6);clCleanse();aoe(P.x,P.y,260,2.5,{kb:30});fx('pillar',P.x,P.y,{col:'rgba(160,255,160,1)',d:1,r:80});ring(P.x,P.y,260,'#9dff9a');ring(P.x,P.y,180,'#ffffff');
  sparkRise(P.x,P.y,'#c8ffb0',40);clBc('hl');G.shake=8;sfx('heal')})},
 thanhca(){pose('raise',.55,.22,()=>{clSong(6,1.2);clBc('ca');for(let i=0;i<6;i++)later(i,()=>{if(!P||P.dead)return;ring(P.x,P.y,220,'#ffe9a8');aoe(P.x,P.y,220,.5,{});if(P.hp<D.hp)P.hp=Math.min(D.hp,P.hp+D.hp*.02);sparkRise(P.x,P.y,'#ffe9a8',6)});
  callout('THÁNH CA','#ffe9a8',P.x,P.y-150);sfx('heal')})},
 thanhthuan(){pose('guard',.5,.22,()=>{clShield(.3);clCleanse();aoe(P.x,P.y,180,1.2,{kb:40});ring(P.x,P.y,180,'#ffe9a8');fx('pillar',P.x,P.y,{col:'rgba(255,240,180,1)',d:.6,r:50});clBc('th');sfx('heal')})},
 thienkhuc(){P.inv=1.2;pose('raise',.85,.3,()=>{clSong(10,1.35);G.clDR=G.t+10;clBc('vk');callout('THIÊN KHÚC VĨNH HẰNG','#fff0b0',P.x,P.y-160,1);
  for(let w=0;w<3;w++)later(w*.45,()=>{const r=220+w*80;aoe(P.x,P.y,r,3,{kb:24,stagM:2});ring(P.x,P.y,r,'#ffe9a8');ring(P.x,P.y,r-30,'#ffffff');sparkRise(P.x,P.y,'#fff1c1',16);G.shake=Math.max(G.shake,10);sfx('boom')})})},
 thanhkiem(){pose('thrust',.4,.16,()=>{const x=P.x+P.face*95;aoe(x,P.y,120,2.2,{kb:22,stagM:2});fx('slashx',x,P.y,{d:.28,face:P.face,col:'#fff0b0',r:120});shoot({k:'wave',mul:1.2,pierce:99,spd:950,r:24,life:.55});
  const m=mbS();m.tc=Math.min(5,(m.tc||0)+1);sfx('crit')})},
 thanhbo(){const f=jNear(1,460)[0];sparkRise(P.x,P.y,'#ffd27a',10);afterimage();P.inv=.7;const m=mbS();m.tc=Math.min(5,(m.tc||0)+2);
  if(!f){P.x=clamp(P.x+P.face*220,30,WORLD-30);if(G.arena)P.x=clamp(P.x,ARENA[0]+30,ARENA[1]-30);return}
  const s=Math.sign(f.x-P.x)||P.face;P.x=clamp(f.x-s*60,30,WORLD-30);if(G.arena)P.x=clamp(P.x,ARENA[0]+30,ARENA[1]-30);P.y=f.y;P.face=s;
  for(let i=0;i<3;i++)later(.08+i*.14,()=>{if(f.dead||!P||P.dead)return;dmgFoe(f,1.2,{kb:8});fx('slash',f.x,f.y-34,{d:.18,face:P.face,step:i,col:'#ffd27a'});sparks(f.x,f.y-40,'#fff0b0',8);sfx('hit')})},
 thaptu(){P.inv=1.2;pose('slam',.9,.4,()=>{const cx=P.x+P.face*150;for(let i=0;i<7;i++){const x=P.x+P.face*(40+i*45);later(i*.03,()=>{aoe(x,P.y,70,4.5/3,{kb:14});fx('slashx',x,P.y,{d:.3,face:P.face,col:'#fff0b0',r:80})})}
  later(.3,()=>{aoe(cx,P.y,160,4.5*2/3,{kb:36,stagM:3});fx('pillar',cx,P.y,{col:'rgba(255,240,180,1)',d:.6,r:60});fx('sword',cx,P.y,{d:.8});ring(cx,P.y,160,'#fff0b0');G.shake=16;sfx('boom')});
  clShield(.3);callout('THẬP TỰ TRẢM','#fff0b0',P.x,P.y-160,1)})},
 hacchu(){pose('thrust',.42,.18,()=>{shoot({k:'hex',mul:1.5,pierce:3,spd:760,r:16});for(const f of jNear(5,520)){clCurse(f);fx('ghost',f.x,f.y,{d:.6})}sfx('cast')})},
 huthon(){pose('raise',.5,.2,()=>{const L=jNear(4,420);for(let t=0;t<3;t++)later(t*.33,()=>{if(!P||P.dead)return;let n=0;for(const f of L){if(f.dead)continue;dmgFoe(f,.8,{});clCurse(f);sparkRise(f.x,f.y,'#b07aff',5);n++}
  if(n&&P.hp<D.hp)P.hp=Math.min(D.hp,P.hp+D.hp*.015*n);ring(P.x,P.y,90,'#b07aff')});sfx('cast')})},
 vuctham(){pose('raise',.85,.25,()=>{const c=mbFace(),x=c.x,y=c.y,r=200;fx('pillar',x,y,{col:'rgba(120,60,200,1)',d:.8,r:60});
  for(let i=0;i<10;i++)later(i*.5,()=>{if(!P||P.dead)return;ring(x,y,r,'#7a40d0');for(const f of G.foes){if(f.dead||Dd(f,{x,y})>r+f.r*.6)continue;dmgFoe(f,.6,{dot:1});clCurse(f);if(!FOES[f.type].boss&&f.type!=='dummy'){f.x+=(x-f.x)*.15;f.y+=(y-f.y)*.15}}
   sparkRise(x,y,'#b07aff',6)});
  later(5,()=>{if(!P||P.dead)return;aoe(x,y,r+20,4,{kb:40,stagM:3});fx('boom',x,y,{r:r+20,col:'#7a40d0',d:.6});jHeal(.1);G.shake=14;sfx('boom')});sfx('ult')})},
 thanhhoapx(){pose('raise',.8,.25,()=>{const tg=jNear(6,620);for(let i=0;i<6;i++){const f=tg.length?tg[i%tg.length]:null,x=f?f.x:P.x+P.face*(100+i*70),y=f?f.y:P.y;
  tele(x,y,90,.3+i*.15,()=>{aoe(x,y,90,3,{poison:1.2,stun:1,stagM:2,kb:12});fx('pillar',x,y,{col:'rgba(255,170,60,1)',d:.5,r:34});fx('boom',x,y,{r:90,col:'#ffb040',d:.4});G.shake=Math.max(G.shake,7);sfx('boom')},'#ffb040',1)}})}});

// ---- cơ chế cốt lõi ----
// sy · Ân Sủng: mỗi lần dùng kỹ năng hồi máu mình và đồng đội gần; máu dưới 30% thì tự nhận lá chắn (hồi 20 giây)
// tt · Thánh Ca: mỗi lần dùng kỹ năng, cả đội +sát thương 5 giây và một lớp lá chắn mỏng
// tc · Thánh Lực: đòn thường cận chiến tích tầng (tối đa 5), đủ thì thập tự ánh sáng nổ; mỗi tầng giảm 3% sát thương nhận vào
// am · Hắc Chú: đòn đánh nguyền rủa; kẻ bị nguyền chịu thêm sát thương và mỗi đòn lên chúng hút máu
// th · Phán Xét: đòn đánh khắc dấu, đủ 4 dấu thì thánh hỏa bùng nổ, thiêu đốt, choáng (trùm bị phá giáp)
MB_HOOK.cast.push((W,m)=>{
 if(W.sy){jHeal(.05*W.sy);if(W.sy>=1)clBc('sy');sparkRise(P.x,P.y,'#9dff9a',6)}
 if(W.tt){clSong(5,1+.12*W.tt);clShield(.06*W.tt);if(W.tt>=1)clBc('tt');ring(P.x,P.y,120,'#ffe9a8')}
 if(W.am)for(const f of jNear(3,480))clCurse(f)});
MB_HOOK.hit.push((W,f,a,m)=>{
 if(W.am){clCurse(f);if(G.t>(m.amT||0)&&P.hp<D.hp){m.amT=G.t+.2;P.hp=Math.min(D.hp,P.hp+D.hp*.008*W.am)}}
 if(W.th&&!(f.thI>G.t)){f.th=(f.th||0)+W.th;f.thT=G.t+6;if(f.th>=4){f.th=0;f.thI=G.t+2.5;const boss=FOES[f.type]&&FOES[f.type].boss;
  later(.05,()=>{aoe(f.x,f.y,100,0,{raw:D.atk*1.6,dot:1,mbx:1,poison:1,stagM:boss?3:1});if(!boss&&f.type!=='dummy'&&!f.dead){f.stun=Math.max(f.stun||0,1);f.wind=0}
   fx('pillar',f.x,f.y,{col:'rgba(255,170,60,1)',d:.4,r:30});ring(f.x,f.y,100,'#ffb040')});callout('PHÁN XÉT','#ffb040',f.x,f.y-150)}}});
MB_HOOK.dmg.push((W,f)=>W.am&&f.cur>G.t?1+.15*W.am:1);
MB_HOOK.melee.push((step,hit,W,m)=>{if(!W.tc)return;m.tc=Math.min(5,(m.tc||0)+(step===2?2:1));
 if(m.tc>=5){m.tc=0;const x=P.x+P.face*90,y=P.y;later(.05,()=>{aoe(x,y,130,0,{raw:D.atk*2*W.tc,dot:1,mbx:1,kb:24,stagM:2});fx('pillar',x,y,{col:'rgba(255,240,180,1)',d:.4,r:30});fx('slashx',x,y,{d:.3,col:'#fff0b0',r:120});ring(x,y,130,'#ffd27a')});
  clShield(.06);callout('THẬP TỰ QUANG','#ffd27a',P.x,P.y-150)}});
MB_HOOK.hurt.push((W,dmg)=>W.tc?dmg*(1-.03*Math.floor(mbS().tc||0)*W.tc):dmg);
MB_HOOK.upd.push((dt,J,W,m)=>{if(!W.sy)return;m.syC=Math.max(0,(m.syC||0)-dt);if(m.syC<=0&&P.hp<D.hp*.3&&!P.dead){m.syC=20;clShield(.25*W.sy);clCleanse();ring(P.x,P.y,120,'#9dff9a');callout('HỘ MỆNH','#9dff9a',P.x,P.y-150)}});
Object.assign(MB_BAR,{
 sy:m=>[(m.syC||0)>0?1-m.syC/20:1,(m.syC||0)>0?'Hộ Mệnh '+Math.ceil(m.syC)+'s':'Ân Sủng · Hộ Mệnh ✦'],
 tt:()=>{const t=Math.max(0,(G.clTT||0)-G.t);return[Math.min(1,t/6),t>0?'Thánh Ca '+Math.ceil(t)+'s':'Thánh Ca']},
 tc:m=>[(m.tc||0)/5,'Thánh Lực '+Math.floor(m.tc||0)+'/5'+((m.tc||0)>=4?' ✦':'')],
 am:()=>{const n=G.foes.filter(f=>!f.dead&&f.cur>G.t).length;return[Math.min(1,n/6),'Hắc Chú ×'+n]},
 th:()=>{let b=0;for(const f of G.foes)if(!f.dead&&f.thT>G.t)b=Math.max(b,f.th||0);return[b/4,'Phán Xét '+Math.floor(b)+'/4']}});

// ---- nguyên tố Mục sư + dung hợp ----
Object.assign(MB_EL,{warden:'sinh',daitute:'quang',thanhchien:'quang',hacte:'am',inquis:'thanhhoa'});
Object.assign(EL_CORE,{sinh:'sy',quang:'tt',am:'am',thanhhoa:'th'});
EL_POOL.cleric=['quang','sinh','am','thanhhoa','moc'];
Object.assign(EL_N,{quang:{n:'Ánh Sáng',col:'#fff0b0'},sinh:{n:'Sinh Mệnh',col:'#9dff9a'},am:{n:'Bóng Tối',col:'#b07aff'},thanhhoa:{n:'Thánh Hỏa',col:'#ffb040'}});
Object.assign(EL_CD,{quang:'Thánh Ca: dùng kỹ năng thì cả đội thêm sát thương và lá chắn mỏng',sinh:'Ân Sủng: dùng kỹ năng thì hồi máu mình và đồng đội, nguy kịch thì tự che chắn',
 am:'Hắc Chú: nguyền rủa kẻ địch, chúng chịu thêm sát thương và bị hút máu',thanhhoa:'Phán Xét: khắc dấu, đủ 4 dấu thì thánh hỏa bùng nổ và choáng'});
Object.assign(EL_ICO,{quang:'heaven',sinh:'holy',am:'shock',thanhhoa:'meteor'});
Object.assign(EL_FX,{
 quang:{a(x,y,r){aoe(x,y,r,.5,{stun:.8});fx('pillar',x,y,{col:'rgba(255,240,180,1)',d:.5,r:40})},b(x,y,r,m){aoe(x,y,r,m,{kb:20,stagM:2});fx('pillar',x,y,{col:'rgba(255,250,210,1)',d:.5,r:60});ring(x,y,r,'#fff0b0');clSong(5,1.15);clBc('tt')}},
 sinh:{a(x,y,r){aoe(x,y,r,.4,{stun:.6});ring(x,y,r,'#9dff9a');jHeal(.06)},b(x,y,r,m){aoe(x,y,r,m,{kb:12});sparkRise(x,y,'#c8ffb0',18);jHeal(.12);clBc('sy')}},
 am:{a(x,y,r){aoe(x,y,r,.5,{});for(const f of G.foes)if(!f.dead&&Dd(f,{x,y})<r+f.r*.6)clCurse(f);fx('ghost',x,y,{d:.7})},b(x,y,r,m){aoe(x,y,r,m,{stagM:2});fx('boom',x,y,{r,col:'#7a40d0',d:.5});jHeal(.06)}},
 thanhhoa:{a(x,y,r){aoe(x,y,r,.5,{poison:.8,stun:.6});fx('boom',x,y,{r,col:'#ffb040',d:.4})},b(x,y,r,m){aoe(x,y,r,m,{poison:1.2,stun:1,stagM:2,kb:14});fx('pillar',x,y,{col:'rgba(255,170,60,1)',d:.5,r:50});fx('boom',x,y,{r,col:'#ff9a30',d:.5})}}});
Object.assign(MB_PAIR,{
 'quang+thanhhoa':{n:'Thánh Hỏa Thẩm Phán',sk:'Thánh Hỏa Phán Quyết',d:'Cột sáng trói kẻ có tội tại chỗ, rồi thánh hỏa giáng xuống thiêu rụi',a:'quang',b:'thanhhoa'},
 'quang+sinh':{n:'Thiên Quang Hộ Mệnh Sư',sk:'Thiên Quang Hộ Mệnh',d:'Ánh sáng sinh mệnh hồi máu cả đội, rồi bừng lên thành thánh ca tiếp sức',a:'sinh',b:'quang'},
 'moc+sinh':{n:'Đại Tự Nhiên Tế Sư',sk:'Vạn Mộc Hồi Sinh',d:'Rễ cây trói chân kẻ địch, rồi hoa sinh mệnh nở rộ hồi máu cho bạn và đồng đội',a:'moc',b:'sinh'},
 'am+thanhhoa':{n:'Ma Thần Tế Sư',sk:'U Hỏa Luyện Ngục',d:'Lời nguyền phủ lên cả vùng, rồi ngọn lửa u minh thiêu đốt kẻ bị nguyền',a:'am',b:'thanhhoa'},
 'sinh+thanhhoa':{n:'Phượng Hoàng Tế Sư',sk:'Phượng Hoàng Niết Bàn',d:'Lửa thánh thiêu đốt và trói kẻ địch, rồi phượng hoàng tái sinh hồi máu cho cả đội',a:'thanhhoa',b:'sinh'},
 'am+sinh':{n:'Tử Sinh Tế Sư',sk:'Tử Sinh Luân Chuyển',d:'Lời nguyền rút sinh lực kẻ địch, rồi chuyển thành sự sống cho bạn và đồng đội',a:'am',b:'sinh'}});
for(const k of ['quang+thanhhoa','quang+sinh','moc+sinh','am+thanhhoa','sinh+thanhhoa','am+sinh'])mbPairMake(k);
Object.assign(MB_TRI,{'quang+sinh+thanhhoa':'Thiên Quang Phượng Hoàng Tế Tôn','moc+quang+sinh':'Sinh Mệnh Chúa Tể','am+sinh+thanhhoa':'Luân Hồi Ma Tế',
 'am+moc+sinh':'Hủ Mộc Tử Sinh Sư','moc+sinh+thanhhoa':'Phượng Mộc Trường Sinh Sư','am+quang+thanhhoa':'Âm Dương Thánh Hỏa Tôn'});

// ---- tối thượng biến hình theo Đạo Thiên Mệnh ----
if(typeof UF!=='undefined'){Object.assign(UF,{
 sinhmenh:{motif:'flame',col:'#9dff9a',c2:'#ffffff',names:['Sinh Mệnh Phá Ách','Sinh Mệnh Kết Giới','Sinh Mệnh Hoa Vũ']},
 thienkhuc:{motif:'arrow',col:'#ffe9a8',c2:'#ffffff',names:['Thánh Ca Phá Thiên','Thánh Ca Kết Giới','Thánh Âm Thiên Vũ']},
 thaptu:{motif:'sword',col:'#ffd27a',c2:'#ffffff',names:['Thập Tự Đoạn Thiên','Thập Tự Hộ Trận','Thập Tự Kiếm Vũ']},
 vuctham:{motif:'flame',col:'#7a40d0',c2:'#e0c8ff',names:['Vực Thẳm Diệt Hồn','Vực Thẳm Kết Giới','U Minh Hồn Vũ']},
 thanhhoapx:{motif:'flame',col:'#ffb040',c2:'#fff0c0',names:['Thánh Hỏa Diệt Tội','Thánh Hỏa Kết Giới','Thánh Hỏa Lưu Tinh']}});
 for(const u of ['sinhmenh','thienkhuc','thaptu','vuctham','thanhhoapx'])UF_TM.forEach((tm,i)=>{const id=ufId(u,tm),B=SKILLS[u];
  SKILLS[id]={...B,n:UF[u].names[i],ult:1,uf:{u,tm},get d(){return ufDesc[tm](ufG())}};SK[id]=()=>ufCast(u,tm);
  Object.defineProperty(SKMUL,id,{get:()=>tm==='pha'?[0,7.5,9.75,12][ufG()]:tm==='bat'?.9:1.6,configurable:true})})}

// ---- lời đồn nghề ẩn ----
MB_RUM.cleric=`<div class="mbrum"><b>LỜI ĐỒN · NGHỀ ẨN CỦA MỤC SƯ</b>
 <p>✦ <b>Đại Giáo Chủ Thiên Quang</b>: đã có, rẽ ra ở cấp 50.</p>
 <p>? <b>Linh Hồn Tế Sư</b>: "Ai nghe được tiếng người đã khuất ở Rừng Sương, người ấy sẽ được dạy cách gọi họ về."</p>
 <p>? <b>Thời Gian Thánh Giả</b>: "Chiếc đồng hồ cát trong tháp chuông chảy ngược một lần mỗi trăm năm."</p></div>`;

// ---- Chân Danh và ngoại hình ----
if(typeof CDJ!=='undefined'&&typeof CD_MT!=='undefined'){
 const mk=(k,m,n,ico,d,alt)=>{const T=CD_MT[m];CDJ[k]={br:k,m,n,ico,role:T.role,col:JOBS[k].col,col2:m==='meteor'?JOBS[k].col:undefined,s5:T.s5,d,core:T.core,ms:T.ms};
  alt.forEach(([m2,n2,i2],i)=>{const T2=CD_MT[m2];CDJ[k+'#'+(i+2)]={br:k,m:m2,n:n2,ico:i2,role:T2.role,col:T2.col,col2:m2==='meteor'?T2.col:undefined,s5:T2.s5,d:T2.d,core:T2.core,ms:T2.ms}})};
 mk('daitute','holy','Thiên Khúc Chân Ngôn','♫','Chân Danh hóa thành lời ca không dứt. Ánh sáng tự hồi máu theo nhịp, cả đội đứng vững quanh người hát.',[['shield','Thánh Âm Kết Giới','⛨'],['star','Tinh Ca Lưu Quang','✶']]);
 mk('thanhchien','rage','Thánh Kiếm Nộ Quang','✠','Chân Danh khắc lên lưỡi thánh kiếm. Càng chiến lâu, ánh sáng càng giận dữ.',[['shield','Thiên Hộ Thánh Giáp','⛨'],['wave','Thập Tự Quang Triều','✝']]);
 mk('hacte','leech','Vực Thẳm Thực Hồn','☾','Chân Danh nuốt linh hồn kẻ thù. Mỗi đòn đánh trả lại sinh lực cho người nguyền rủa.',[['shadow','U Ảnh Ma Tế','◐'],['meteor','Hắc Tinh Trụy Lạc','✦']])}
if(typeof JLOOK!=='undefined')Object.assign(JLOOK,{
 daitute:{p:{body:'#fff6dc',body2:'#e8d49a',trim:'#ffe9a8',leg:'#a08a50'},cape:'#e8c870',hd:'circlet',hc:'#ffe9a8',bk:'wings'},
 thanhchien:{p:{body:'#d8d0b8',body2:'#a89a70',pad:'#ffd27a',trim:'#fff0b0',leg:'#5a4a2a'},cape:'#b8302a',hd:'crown',hc:'#ffd27a',bk:'cross'},
 hacte:{p:{body:'#3a2050',body2:'#24123a',trim:'#b07aff',leg:'#1a0e28'},cape:'#2a1040',hd:'horns',hc:'#b07aff',bk:'souls'}});

// ---- bản cũ: Mục sư đã có chức Bậc II được đổi nhánh miễn phí một lần (nghề có thêm 3 nhánh) ----
function clMig(){if(!S||S.clMig)return;S.clMig=1;const t2=jT2();if(t2==='warden'||t2==='inquis'){if(!S.mbRe){S.mbRe=1;S.mbReK=t2}
 later(2.4,()=>ui.sys('<span class="enc">▓▓ Chức nghiệp đa nhánh ▓▓</span><br><b>Mục sư có 5 nhánh</b>',(t2==='warden'?'Hộ Pháp Thánh Vực trở thành Thánh Y.':'Phán Quan trở thành Thẩm Phán.')+' Thêm 3 nhánh mới: Đại Tư Tế, Thánh Chiến Sĩ, Hắc Tế Sư. Nếu muốn, mở Hệ Thống (C) → Chuyển Chức để đổi nhánh một lần miễn phí.','secret'))}save()}
const _bpCL=beginPlay;beginPlay=function(){const r=_bpCL.apply(this,arguments);try{clMig()}catch(e){}return r};
