'use strict';
// ================= CHỨC NGHIỆP ĐA NHÁNH · CHIẾN BINH RÌU =================
// 4 nhánh, mỗi nhánh một nguyên tố gốc:
//   Huyết Chiến Sĩ (berserk)     · Hiến máu, hút máu · Huyết · cốt lõi Huyết Nộ
//   Thủ Lĩnh Bộ Tộc (warlord)    · Bền bỉ, chiến hống · Thổ  · cốt lõi Đại Địa
//   Viêm Phủ Chiến Sĩ (viemchien)· Thiêu đốt diện rộng · Hỏa · cốt lõi Liệt Hỏa
//   Thiết Phủ Chiến Sĩ (kimchien)· Rìu thép, phi rìu  · Kim  · cốt lõi Kim Thân
// Hai chức cũ giữ nguyên mã, không mất tiến trình. Huyết và Thổ không ghép trực tiếp (máu thấm vào đất).
const BB_KEYS=['berserk','warlord','viemchien','kimchien'];

Object.assign(JOBS,{
 viemchien:{base:'barb',n:'Viêm Phủ Chiến Sĩ',role:'Diện rộng · Thiêu đốt',col:'#ff7a2a',rep:[0,'hoaluan'],st:{atkP:.1,crit:.03,hpP:.05},
  sd:'+10% sát thương, +3% chí mạng, +5% máu tối đa. Cốt lõi Liệt Hỏa. Điểm yếu: chậm hạ một mục tiêu',
  d:'Lưỡi rìu nung đỏ. Mỗi nhát chém châm lửa, đầy Liệt Hỏa thì một vòng lửa nổ tung quanh mình.',
  req:s=>(s.kills||0)>=300,rq:'Hạ tổng cộng 300 quái vật.',core:'bf',ult:'viemvuong',aw:'Viêm Phủ Chiến Thần'},
 kimchien:{base:'barb',n:'Thiết Phủ Chiến Sĩ',role:'Cận chiến · Phi rìu',col:'#e8e0b0',rep:[1,'thietphu'],st:{atkP:.08,def:.06,hpP:.08},
  sd:'+8% sát thương, +6% giảm sát thương, +8% máu tối đa. Cốt lõi Kim Thân. Điểm yếu: ít khống chế',
  d:'Da thép, rìu thép. Mỗi nhát chém tôi luyện Kim Thân, đầy thì ba lưỡi rìu xoay bay ra rồi quay về tay.',
  req:s=>(s.ek||0)>=10,rq:'Hạ 10 quái Tinh anh.',core:'bk',ult:'vanphu',aw:'Thiết Phủ Chiến Thần'}});
Object.assign(JOBS.berserk,{role:'Hiến máu · Huyết nộ',
 sd:'+12% sát thương, hút 4% sát thương thành máu. Cốt lõi Huyết Nộ. Điểm yếu: tự mất máu',
 d:'Máu của mình hay của địch đều là nhiên liệu. Càng mất máu càng đánh mạnh, đầy Huyết Nộ thì máu bùng nổ và chảy ngược về.',core:'bh',ult:'huyetma',aw:'Huyết Ma Chiến Thần'});
Object.assign(JOBS.warlord,{role:'Chiến hống · Đất đá, bền bỉ',
 sd:'+15% máu tối đa, +8% giảm sát thương. Cốt lõi Đại Địa. Điểm yếu: chậm',
 d:'Tiếng gầm làm đất rung. Đánh và bị đánh đều tích Đại Địa, đủ năm tầng thì nhát kế tiếp xé toạc mặt đất.',core:'bt',ult:'sonbang',aw:'Đại Địa Hãn Vương'});
JUP.viemchien='hoason';JUP.kimchien='kimcuong';
for(const k of ['viemchien','kimchien']){const J=JOBS[k];J.skills=CLASSES.barb.skills.slice();J.skills[J.rep[0]]=J.rep[1];J.up=[1-J.rep[0],JUP[k]];
 if(!J.rq0){const r=J.req;J.rq0=J.rq;J.req=s=>s.lv>=JT2_LV&&r(s)}}

// ---- kỹ năng ----
Object.assign(SKILLS,{
 hoaluan:{n:'Hỏa Luân Phủ',mp:12,cd:5,ico:['spin','#ff7a2a'],d:'Xoay rìu lửa 1,2 giây: 5 nhịp, mỗi nhịp 70% sát thương quanh mình và thiêu đốt.'},
 hoason:{n:'Hỏa Sơn Trảm',mp:16,cd:8,ico:['slam','#ff7a2a'],d:'Bổ rìu xuống phía trước: 240% sát thương, choáng 0,6 giây, để lại vũng dung nham 3 giây (mỗi nhịp 40%, thiêu đốt).'},
 viemvuong:{n:'Viêm Vương Thiên Phủ',ult:1,cd:2,ico:['meteor','#ffb040'],d:'Tối thượng. Ba thiên thạch lửa rơi phía trước, mỗi viên 200%, rồi một vòng lửa 400% quanh mình. Thiêu đốt mọi kẻ trúng.'},
 thietphu:{n:'Thiết Phủ Hồi Toàn',mp:12,cd:5,ico:['axe','#e8e0b0'],d:'Ném một lưỡi rìu thép xoay: 200% sát thương xuyên hàng, bay ra rồi quay về, trúng thêm lần nữa.'},
 kimcuong:{n:'Kim Cương Bất Hoại',mp:16,cd:10,ico:['aegis','#e8e0b0'],d:'Hóa thép 4 giây: giảm 50% sát thương nhận vào, lá chắn 15% máu, kéo quái gần. Hết thời gian thì nện xuống 180%.'},
 vanphu:{n:'Vạn Phủ Quy Tông',ult:1,cd:2,ico:['heaven','#fff6c0'],d:'Tối thượng. Tám lưỡi rìu thép rơi quanh mình, mỗi lưỡi 120%, rồi một cự phủ bổ xuống 500%, phá giáp trùm cực mạnh.'},
 huyetma:{n:'Huyết Ma Cuồng Trảm',ult:1,cd:2,ico:['bloodwhirl','#ff2d4a'],d:'Tối thượng. Hiến 15% máu, xoay rìu máu 6 nhịp, mỗi nhịp 160% quanh mình, rồi chém dọc 400%. Hồi 30% máu. Bất tử khi xoay.'},
 sonbang:{n:'Sơn Băng Địa Liệt',ult:1,cd:2,ico:['slam','#d0a060'],d:'Tối thượng. Gầm lên dựng lá chắn 30% máu, năm vệt nứt toác ra mọi hướng, mỗi vệt 220%, choáng 1,5 giây. Hồi 10% máu cho đồng đội gần.'}});
Object.assign(SKMUL,{hoaluan:.7,hoason:2.4,viemvuong:4,thietphu:2,kimcuong:1.8,vanphu:5,huyetma:1.6,sonbang:2.2});

const bbBurn=(f,k=1)=>{if(!f||f.dead)return;f.poison=Math.max(f.poison||0,3);f.poisonD=Math.max(f.poisonD||0,D.atk*.1*k)};
function bbAoeBurn(x,y,r,mul,o={},k=1){for(const f of G.foes)if(!f.dead&&Dd(f,{x,y})<r+f.r*.6)bbBurn(f,k);aoe(x,y,r,mul,o)}
function bbFissure(x0,y0,ang,n,mul,stun){for(let i=1;i<=n;i++)later(i*.06,()=>{const x=x0+Math.cos(ang)*i*62,y=clamp(y0+Math.sin(ang)*i*26,TOP,BOT);if(mul)aoe(x,y,60,mul,{stun,kb:14,stagM:1.5});fx('crack',x,y,{d:.9,r:60});dustRing(x,y)})}
Object.assign(SK,{
 hoaluan(){P.inv=Math.max(P.inv||0,.3);sfx('cast');for(let i=0;i<5;i++)later(i*.24,()=>{if(!P||P.dead)return;bbAoeBurn(P.x,P.y,150,.7,{kb:12});ring(P.x,P.y,150,'#ff7a2a');fx('slash',P.x+(i%2?-1:1)*40,P.y-34,{d:.2,face:i%2?-1:1,step:2,col:'#ffb040',sz:1.4});sparkRise(P.x,P.y,'#ffb040',6);sfx('hit')})},
 hoason(){pose('slam',.6,.3,()=>{const x=knArena(P.x+P.face*120),y=P.y;bbAoeBurn(x,y,130,2.4,{stun:.6,kb:30,stagM:2});fx('boom',x,y,{r:130,col:'#ff5a1a',d:.5});fx('crack',x,y,{d:1,r:110});G.shake=12;sfx('boom');
  for(let i=1;i<=6;i++)later(i*.5,()=>{if(!G)return;bbAoeBurn(x,y,110,.4,{});ring(x,y,110,'#ff6a1a');sparkRise(x,y,'#ffb040',6)})})},
 viemvuong(){P.inv=1.6;pose('raise',.9,.35,()=>{callout('VIÊM VƯƠNG THIÊN PHỦ','#ffd27a',P.x,P.y-160,1);sfx('ult');
  for(let i=0;i<3;i++){const x=knArena(P.x+P.face*(140+i*130)),y=P.y+(i-1)*30;tele(x,y,120,.3+i*.2,()=>{bbAoeBurn(x,y,120,2,{kb:24,stagM:2},1.5);fx('boom',x,y,{r:120,col:'#ff5a1a',d:.5});fx('pillar',x,y,{col:'rgba(255,120,40,1)',d:.4,r:40});G.shake=Math.max(G.shake,10);sfx('boom')},'#ff7a2a',1)}
  later(1.1,()=>{if(!P||P.dead)return;bbAoeBurn(P.x,P.y,230,4,{kb:40,stun:.8,stagM:3},2);ring(P.x,P.y,230,'#ffb040');fx('boom',P.x,P.y,{r:230,col:'#ff7a2a',d:.6});sparkRise(P.x,P.y,'#ffd27a',30);G.shake=16;sfx('boom')})})},
 thietphu(){pose('thrust',.45,.2,()=>{shoot({k:'hammer',mul:2,pierce:99,spd:900,life:1.1,ret:1,spin:1,r:22});sfx('hit')})},
 kimcuong(){pose('guard',.35,.1,()=>{G.bbFort=G.t+4;P.shield=Math.max(P.shield||0,Math.round(D.hp*.15));P.tauntT=3;ring(P.x,P.y,120,'#e8e0b0');callout('KIM CƯƠNG','#fff6c0',P.x,P.y-140);sfx('ui');
  for(const f of G.foes)if(!f.dead&&f.type!=='dummy'&&Dd(f,P)<320){f.aggro=4;if(!FOES[f.type].boss)f.kb=Math.sign(P.x-f.x)*Math.min(200,Math.abs(P.x-f.x))*4}
  later(4,()=>{if(!P||P.dead)return;aoe(P.x,P.y,170,1.8,{kb:30,stagM:2,stun:.5});fx('crack',P.x,P.y,{d:1,r:130});ring(P.x,P.y,170,'#fff6c0');dustRing(P.x,P.y);G.shake=10;sfx('boom')})})},
 vanphu(){P.inv=1.5;pose('slam',1,.4,()=>{callout('VẠN PHỦ QUY TÔNG','#fff6c0',P.x,P.y-160,1);sfx('ult');
  for(let i=0;i<8;i++){const a=i/8*6.28,x=P.x+Math.cos(a)*170,y=clamp(P.y+Math.sin(a)*60,TOP,BOT);later(.1+i*.07,()=>{aoe(x,y,70,1.2,{stagM:2,kb:10});fx('sword',x,y,{d:.5});sparks(x,y-30,'#fff6c0',6)})}
  const x=knArena(P.x+P.face*120),y=P.y;tele(x,y,170,.8,()=>{for(const f of G.foes){if(f.dead||Dd(f,{x,y})>170+f.r*.6)continue;dmgFoe(f,5,{kb:40,stagM:4})}
   fx('sword',x,y,{d:.9});fx('crack',x,y,{d:1,r:140});ring(x,y,170,'#fff6c0');dustRing(x,y);G.shake=18;sfx('boom')},'#fff6c0',1)})},
 huyetma(){const c=Math.round(P.hp*.15);if(c>0){P.hp=Math.max(1,P.hp-c);num(P.x,P.y-86,c,'hurt')}P.inv=1.8;callout('HUYẾT MA CUỒNG TRẢM','#ff6070',P.x,P.y-160,1);sfx('ult');
  for(let i=0;i<6;i++)later(i*.2,()=>{if(!P||P.dead)return;aoe(P.x,P.y,170,1.6,{kb:14});ring(P.x,P.y,170,'#ff2d4a');fx('slash',P.x+(i%2?-1:1)*40,P.y-34,{d:.2,face:i%2?-1:1,step:2,col:'#ff3a4a',sz:1.5});sfx('hit')});
  later(1.3,()=>{if(!P||P.dead)return;const x=P.x+P.face*100;aoe(x,P.y,150,4,{kb:40,stagM:3});fx('slashx',x,P.y,{d:.35,face:P.face,col:'#ff3a4a',r:150});jHeal(.3);sparkRise(P.x,P.y,'#ff6070',24);G.shake=16;sfx('boom')})},
 sonbang(){P.inv=1;pose('slam',.9,.35,()=>{P.shield=Math.max(P.shield||0,Math.round(D.hp*.3));jHeal(.1);callout('SƠN BĂNG ĐỊA LIỆT','#e0b070',P.x,P.y-160,1);ring(P.x,P.y,200,'#d0a060');
  for(let i=0;i<5;i++)bbFissure(P.x,P.y,i/5*6.283+(P.face>0?0:Math.PI),6,2.2,1.5);G.shake=16;sfx('boom')})}});

// ---- cơ chế cốt lõi ----
// bh · Huyết Nộ: đòn đánh tích máu, đầy thì Huyết Bạo quanh mình và hồi máu; càng mất máu càng mạnh (tối đa +30%)
// bt · Đại Địa: đánh và bị đánh tích tầng (tối đa 5), mỗi tầng +3% sát thương, −4% sát thương nhận vào; đủ 5 thì nhát kế tiếp xé đất
// bf · Liệt Hỏa: đòn đánh thiêu đốt, đầy thì vòng lửa nổ quanh mình
// bk · Kim Thân: đòn đánh tôi thép, trên nửa thanh giảm 10% sát thương nhận vào; đầy thì ba lưỡi rìu xoay bay ra
MB_HOOK.hit.push((W,f,a,m)=>{
 if(W.bh&&G.t>(m.bhH||0)){m.bhH=G.t+.12;m.bh=Math.min(100,(m.bh||0)+8*W.bh);if(m.bh>=100){m.bh=0;const x=P.x,y=P.y;
  later(.05,()=>{aoe(x,y,170,0,{raw:D.atk*2*Math.max(1,W.bh),dot:1,mbx:1,kb:20,stagM:2});fx('boom',x,y,{r:170,col:'#ff2d4a',d:.5});ring(x,y,170,'#ff6070')});
  jHeal(.08*Math.min(1,W.bh));callout('HUYẾT BẠO','#ff6070',P.x,P.y-150);sfx('boom')}}
 if(W.bt){if((m.bt||0)>=5){m.bt=0;const ang=P.face>0?0:Math.PI;bbFissure(P.x,P.y,ang,5,0,0);const x0=P.x,y0=P.y;
   later(.05,()=>{for(let i=1;i<=5;i++){const x=x0+Math.cos(ang)*i*62;aoe(x,y0,60,0,{raw:D.atk*1.8*Math.max(1,W.bt),dot:1,mbx:1,stun:1,stagM:2})}});callout('ĐỊA LIỆT','#e0b070',P.x,P.y-150);G.shake=Math.max(G.shake,10);sfx('boom')}
  else if(G.t>(m.btH||0)){m.btH=G.t+.3;m.bt=Math.min(5,(m.bt||0)+.34);m.btT=G.t}}
 if(W.bf){bbBurn(f,Math.min(1,W.bf));if(G.t>(m.bfH||0)){m.bfH=G.t+.12;m.bf=Math.min(100,(m.bf||0)+8*W.bf);if(m.bf>=100){m.bf=0;const x=P.x,y=P.y;
  later(.05,()=>{for(const g of G.foes)if(!g.dead&&Dd(g,{x,y})<200+g.r*.6)bbBurn(g,1.5);aoe(x,y,200,0,{raw:D.atk*1.6*Math.max(1,W.bf),dot:1,mbx:1,kb:24});fx('boom',x,y,{r:200,col:'#ff6a1a',d:.5});ring(x,y,200,'#ffb040')});
  callout('LIỆT HỎA','#ffb040',P.x,P.y-150);sfx('boom')}}}
 if(W.bk&&G.t>(m.bkH||0)&&!(m.bkL>G.t)){m.bkH=G.t+.12;m.bk=Math.min(100,(m.bk||0)+10*W.bk);if(m.bk>=100){m.bk=0;m.bkL=G.t+1.2;
  for(const v of [-110,0,110])shoot({k:'hammer',mul:1.2*Math.max(1,W.bk),pierce:99,spd:820,vy:v,life:1,ret:1,spin:1,r:20});callout('KIM THÂN','#fff6c0',P.x,P.y-150);sfx('crit')}}});
MB_HOOK.dmg.push(W=>{let r=1;if(W.bh)r*=1+Math.min(.3,(1-P.hp/D.hp)*.4)*Math.min(1,W.bh);if(W.bt)r*=1+.03*Math.floor(mbS().bt||0)*Math.min(1,W.bt);return r});
MB_HOOK.hurt.push((W,dmg)=>{const m=mbS();
 if(W.bt){if(dmg>0&&G.t>(m.btH2||0)){m.btH2=G.t+.35;m.bt=Math.min(5,(m.bt||0)+1);m.btT=G.t}dmg*=1-.04*Math.floor(m.bt||0)*Math.min(1,W.bt)}
 if(W.bk&&(m.bk||0)>=50)dmg*=1-.1*Math.min(1,W.bk);return dmg});
MB_HOOK.upd.push((dt,J,W,m)=>{if(W.bt&&(m.bt||0)>0&&G.t>(m.btT||0)+6)m.bt=Math.max(0,m.bt-dt*.5)});
const _hurtBB=hurtP;hurtP=function(dmg,src){if(G&&P&&!P.dead&&G.bbFort>G.t)dmg*=.5;return _hurtBB(dmg,src)};
Object.assign(MB_BAR,{
 bh:m=>[(m.bh||0)/100,'Huyết Nộ '+Math.round(m.bh||0)+'%'],
 bt:m=>[Math.floor(m.bt||0)/5,'Đại Địa '+Math.floor(m.bt||0)+'/5'+((m.bt||0)>=5?' ✦':'')],
 bf:m=>[(m.bf||0)/100,'Liệt Hỏa '+Math.round(m.bf||0)+'%'],
 bk:m=>[(m.bk||0)/100,'Kim Thân '+Math.round(m.bk||0)+'%']});

// ---- nguyên tố Chiến Binh Rìu + dung hợp ----
Object.assign(MB_EL,{berserk:'huyet',warlord:'tho',viemchien:'hoa',kimchien:'kim'});
Object.assign(EL_CORE,{huyet:'bh'});
EL_POOL.barb=['hoa','tho','kim','huyet'];
Object.assign(EL_N,{huyet:{n:'Huyết',col:'#ff2d4a'}});
Object.assign(EL_CD,{huyet:'Huyết Nộ: đòn đánh tích máu, đầy thì nổ máu quanh mình và hồi máu; càng mất máu càng mạnh'});
Object.assign(EL_ICO,{huyet:'bloodwhirl'});
Object.assign(EL_FX,{huyet:{a(x,y,r){aoe(x,y,r,.5,{stun:.6});fx('boom',x,y,{r,col:'#a01828',d:.4});ring(x,y,r,'#ff2d4a')},
 b(x,y,r,m){aoe(x,y,r,m,{kb:20,stagM:2});fx('boom',x,y,{r,col:'#ff2d4a',d:.5});sparkRise(x,y,'#ff6070',14);jHeal(.08)}}});
Object.assign(MB_PAIR,{
 'hoa+huyet':{cls:'barb',n:'Huyết Viêm Chiến Sĩ',sk:'Huyết Hỏa Cuồng Bạo',d:'Máu sôi làm kẻ địch khựng lại, rồi bốc cháy thành biển lửa',a:'huyet',b:'hoa'},
 'huyet+kim':{cls:'barb',n:'Huyết Phủ Chiến Sĩ',sk:'Huyết Kim Đoạn Hồn',d:'Rìu thép cắm quanh mục tiêu phá giáp, rồi máu nổ tung và chảy về bạn',a:'kim',b:'huyet'}});
for(const k of ['hoa+huyet','huyet+kim'])mbPairMake(k);
// cặp đã có ở nghề khác: Chiến Binh Rìu dùng chung kỹ năng, mang tên riêng
{const Q=MB_PAIR['kim+tho'];if(Q&&Q.cls)Q.cls=[].concat(Q.cls,'barb')}
for(const [k,n] of [['hoa+tho','Dung Nham Chiến Sĩ'],['hoa+kim','Hỏa Luyện Chiến Sĩ'],['kim+tho','Thiết Sơn Chiến Sĩ']]){const Q=MB_PAIR[k];if(!Q)continue;
 const d=Object.getOwnPropertyDescriptor(Q,'n'),g=d.get||(()=>d.value);Object.defineProperty(Q,'n',{get:()=>jBase()==='barb'?n:g(),configurable:true})}
for(const [k,n] of [['hoa+kim+tho','Dung Kim Sơn Hãn']]){const d=Object.getOwnPropertyDescriptor(MB_TRI,k),g=d?(d.get||(()=>d.value)):()=>undefined;
 Object.defineProperty(MB_TRI,k,{get:()=>jBase()==='barb'?n:g(),enumerable:true,configurable:true})}
Object.assign(MB_TRI,{'hoa+huyet+kim':'Huyết Viêm Thiết Phủ Vương','hoa+huyet+tho':'Huyết Hỏa Địa Ngục Vương','huyet+kim+tho':'Huyết Thạch Kim Cương Vương'});

// ---- tối thượng biến hình theo Đạo Thiên Mệnh ----
if(typeof UF!=='undefined'){Object.assign(UF,{
 huyetma:{motif:'axe',col:'#ff2d4a',c2:'#ffd0d4',names:['Huyết Ma Phá Thiên','Huyết Ma Bất Tử','Huyết Vũ Cuồng Phủ']},
 sonbang:{motif:'axe',col:'#d0a060',c2:'#fff0c0',names:['Sơn Băng Phá Địa','Sơn Băng Bất Động','Lạc Thạch Phủ Vũ']},
 viemvuong:{motif:'flame',col:'#ff7a2a',c2:'#ffd27a',names:['Viêm Vương Diệt Thế','Viêm Vương Kết Giới','Viêm Vương Lưu Tinh']},
 vanphu:{motif:'axe',col:'#e8e0b0',c2:'#ffffff',names:['Vạn Phủ Đoạn Thiên','Thiết Phủ Hộ Trận','Vạn Phủ Thiên Vũ']}});
 for(const u of ['huyetma','sonbang','viemvuong','vanphu'])UF_TM.forEach((tm,i)=>{const id=ufId(u,tm),B=SKILLS[u];
  SKILLS[id]={...B,n:UF[u].names[i],ult:1,uf:{u,tm},get d(){return ufDesc[tm](ufG())}};SK[id]=()=>ufCast(u,tm);
  Object.defineProperty(SKMUL,id,{get:()=>tm==='pha'?[0,7.5,9.75,12][ufG()]:tm==='bat'?.9:1.6,configurable:true})})}

// ---- lời đồn nghề ẩn ----
MB_RUM.barb=`<div class="mbrum"><b>LỜI ĐỒN · NGHỀ ẨN CỦA CHIẾN BINH RÌU</b>
 <p>✦ <b>Long Kỵ Sĩ</b>: đã có, rẽ ra ở cấp 50.</p>
 <p>? <b>Cự Nhân</b>: "Bộ xương khổng lồ dưới Hẻm Đá vẫn còn nắm chặt cán rìu."</p>
 <p>? <b>Thú Hồn Chiến Sĩ</b>: "Ai thắng con gấu trắng bằng tay không sẽ được nó nhập hồn."</p></div>`;

// ---- Chân Danh và ngoại hình cho 2 nhánh mới ----
if(typeof CDJ!=='undefined'&&typeof CD_MT!=='undefined'){
 const mk=(k,m,n,ico,d,alt)=>{const T=CD_MT[m];CDJ[k]={br:k,m,n,ico,role:T.role,col:JOBS[k].col,col2:m==='meteor'?JOBS[k].col:undefined,s5:T.s5,d,core:T.core,ms:T.ms};
  alt.forEach(([m2,n2,i2],i)=>{const T2=CD_MT[m2];CDJ[k+'#'+(i+2)]={br:k,m:m2,n:n2,ico:i2,role:T2.role,col:T2.col,col2:m2==='meteor'?T2.col:undefined,s5:T2.s5,d:T2.d,core:T2.core,ms:T2.ms}})};
 mk('viemchien','meteor','Viêm Phủ Lưu Tinh','☄','Chân Danh nung trong lò núi lửa. Mỗi nhát rìu là một ngôi sao lửa rơi xuống.',[['rage','Liệt Hỏa Cuồng Chiến','✹'],['wave','Hỏa Triều Phủ Vũ','≋']]);
 mk('kimchien','shield','Thiết Phủ Kim Thân','⛨','Chân Danh tôi vào da thịt. Thân như thép, rìu như núi.',[['rage','Kim Phủ Phá Quân','⚔'],['star','Tinh Thiết Phi Phủ','✶']])}
if(typeof JLOOK!=='undefined'){Object.assign(JLOOK,{
 viemchien:{p:{body:'#8a2a10',body2:'#5a1a08',pad:'#ff7a2a',trim:'#ffd27a',leg:'#3a1408',fur:'#4a2a1a'},cape:'#a0300a',hd:'bighorns',hc:'#ff7a2a',bk:'embers'},
 kimchien:{p:{body:'#8a8a94',body2:'#5a5a66',pad:'#e8e0b0',arm:'#a0a0aa',trim:'#fff6c0',leg:'#3a3a44',fur:'#c8c0a0'},cape:'#5a5a68',hd:'bighorns',hc:'#e8e0b0',bk:'blades'}});
 if(JLOOK.warlord)Object.assign(JLOOK.warlord.p,{trim:'#d0a060'})}

// ---- bản cũ: Chiến Binh Rìu đã có chức Bậc II được đổi nhánh miễn phí một lần ----
function bbMig(){if(!S||S.bbMig)return;S.bbMig=1;const t2=jT2();if(t2==='berserk'||t2==='warlord'){if(!S.mbRe){S.mbRe=1;S.mbReK=t2}
 later(2.4,()=>ui.sys('<span class="enc">▓▓ Chức nghiệp đa nhánh ▓▓</span><br><b>Chiến Binh Rìu có 4 nhánh</b>','Thêm Viêm Phủ Chiến Sĩ (Hỏa) và Thiết Phủ Chiến Sĩ (Kim). Hệ Thống (C) → Chuyển Chức để đổi nhánh một lần miễn phí.','secret'))}save()}
const _bpBB=beginPlay;beginPlay=function(){const r=_bpBB.apply(this,arguments);try{bbMig()}catch(e){}return r};
