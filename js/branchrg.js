'use strict';
// ================= CHỨC NGHIỆP ĐA NHÁNH · SÁT THỦ =================
// 4 nhánh, mỗi nhánh một nguyên tố gốc:
//   Ảnh Sát (shadow)           · Tàng hình, chí mạng · Bóng Tối · cốt lõi Ám Ảnh
//   Độc Sư (poisoner)          · Độc tố, hao mòn    · Độc      · cốt lõi Độc Cổ
//   Phong Ảnh Sát Thủ (phongsat)· Lướt, chém liên hoàn · Phong · cốt lõi Phong Ảnh
//   Lôi Ảnh Sát Thủ (loisat)   · Chớp nhoáng, tê liệt · Lôi    · cốt lõi Lôi Ấn
// Hai chức cũ giữ nguyên mã, không mất tiến trình. Độc và Lôi không ghép trực tiếp (sét đốt tan độc).
const RG_KEYS=['shadow','poisoner','phongsat','loisat'];

Object.assign(JOBS,{
 phongsat:{base:'rogue',n:'Phong Ảnh Sát Thủ',role:'Lướt · Chém liên hoàn',col:'#7af0c8',rep:[0,'phongtrao'],st:{spd:.12,crit:.04,cdr:.06},
  sd:'+12% tốc chạy, +4% chí mạng, +6% giảm hồi chiêu. Cốt lõi Phong Ảnh. Điểm yếu: máu mỏng',
  d:'Lưỡi dao theo gió. Mỗi nhát chém nạp Phong Ảnh, đầy thì bóng gió lướt qua chém bốn kẻ địch gần nhất.',
  req:s=>(s.ek||0)>=10,rq:'Hạ 10 quái Tinh anh.',core:'rp',ult:'vanphong',aw:'Vạn Phong Ảnh Thần'},
 loisat:{base:'rogue',n:'Lôi Ảnh Sát Thủ',role:'Chớp nhoáng · Tê liệt',col:'#6fd0ff',rep:[1,'loithiem'],st:{atkP:.08,crit:.05,mpP:.06},
  sd:'+8% sát thương, +5% chí mạng, +6% năng lượng. Cốt lõi Lôi Ấn. Điểm yếu: ít né tránh',
  d:'Nhanh như chớp. Mỗi nhát dao khắc một Lôi Ấn, đủ ba ấn thì sét nổ trên người kẻ địch và lan sang bên cạnh.',
  req:s=>(s.kills||0)>=300,rq:'Hạ tổng cộng 300 quái vật.',core:'rl',ult:'loiansat',aw:'Thiên Lôi Ảnh Sát'}});
Object.assign(JOBS.shadow,{role:'Tàng hình · Bóng tối, chí mạng',
 sd:'+6% chí mạng, +10% tốc chạy, 8% né tránh đòn đánh. Cốt lõi Ám Ảnh. Điểm yếu: đánh lâu yếu dần',
 d:'Không ai thấy hắn đến. Mỗi nhát chém tích Ám Ảnh, đầy thì nhát kế tiếp chắc chắn chí mạng gấp bội và hắn tan vào bóng tối.',core:'ra',ult:'amdiet',aw:'Ám Diệt Vô Ảnh Thần'});
Object.assign(JOBS.poisoner,{role:'Độc tố · Hao mòn, lan độc',
 sd:'Mỗi đòn gây độc thêm 35%, +5% sát thương. Cốt lõi Độc Cổ. Điểm yếu: sát thương chậm',
 d:'Bậc thầy độc dược. Mỗi nhát thấm một lớp Độc Cổ, đủ năm lớp thì độc nổ tung và lan sang cả bầy.',core:'rd',ult:'vandoc',aw:'Vạn Độc Thiên Tôn'});
JUP.phongsat='phongnhan';JUP.loisat='loicham';
for(const k of ['phongsat','loisat']){const J=JOBS[k];J.skills=CLASSES.rogue.skills.slice();J.skills[J.rep[0]]=J.rep[1];J.up=[1-J.rep[0],JUP[k]];
 if(!J.rq0){const r=J.req;J.rq0=J.rq;J.req=s=>s.lv>=JT2_LV&&r(s)}}

// ---- kỹ năng ----
Object.assign(SKILLS,{
 phongtrao:{n:'Phong Trảo Thiểm',mp:10,cd:3.5,ico:['dash','#7af0c8'],d:'Lướt theo gió xuyên qua hàng địch, chém mọi kẻ trên đường 160% sát thương. Để lại một lưỡi gió chém thêm 60%.'},
 phongnhan:{n:'Phong Nhận Loạn Vũ',mp:14,cd:7,ico:['storm','#7af0c8'],d:'Phóng năm lưỡi gió hình quạt, mỗi lưỡi 110% xuyên 3 kẻ địch, rồi một cơn lốc nhỏ kéo quái lại trước mặt.'},
 vanphong:{n:'Vạn Phong Ảnh Sát',ult:1,cd:2,ico:['thousand','#a8ffe0'],d:'Tối thượng. Hóa thành gió, lướt qua lại tám lần giữa các kẻ địch gần, mỗi lần 150% chí mạng, rồi bão gió 300% quanh mình. Bất tử khi lướt.'},
 loithiem:{n:'Lôi Thiểm',mp:12,cd:4,ico:['dash','#6fd0ff'],d:'Lướt như chớp: 180% sát thương chắc chắn chí mạng, sét đánh dọc đường, choáng 0,5 giây ở cuối đường. Mỗi kẻ trúng nhận 1 Lôi Ấn.'},
 loicham:{n:'Lôi Châm',mp:14,cd:7,ico:['shock','#6fd0ff'],d:'Phóng ba cây kim sấm: mỗi cây 90% sát thương, sét đánh thêm 60%, choáng 0,3 giây và khắc 1 Lôi Ấn.'},
 loiansat:{n:'Lôi Ảnh Thiên Sát',ult:1,cd:2,ico:['meteor','#a8f0ff'],d:'Tối thượng. Sáu lần chớp đến kẻ địch gần, mỗi nhát 180% chí mạng kèm sét, rồi một tia thiên lôi 300% tại chỗ đứng. Bất tử khi chớp.'},
 amdiet:{n:'Ám Diệt Vô Ảnh',ult:1,cd:2,ico:['shadowstep','#b07aff'],d:'Tối thượng. Tan vào bóng tối 1 giây, đánh dấu 5 kẻ địch gần, rồi xuất hiện chém mỗi kẻ 250% chí mạng. Kẻ dưới 30% máu chịu gấp đôi.'},
 vandoc:{n:'Vạn Độc Thiên La',ult:1,cd:2,ico:['plague','#5dff7a'],d:'Tối thượng. Trải lưới độc lớn 4 giây: mỗi nửa giây 60% sát thương và 1 lớp Độc Cổ. Hết thời gian thì độc nổ 300%.'}});
Object.assign(SKMUL,{phongtrao:1.6,phongnhan:1.1,vanphong:1.5,loithiem:1.8*1.7,loicham:.9,loiansat:1.8,amdiet:2.5*1.7,vandoc:3});

const rgBolt=(x,y,r=16)=>{fx('pillar',x,y,{col:'rgba(140,210,255,1)',d:.3,r});sparks(x,y-40,'#bfe8ff',6)};
function rgTo(f,side){const s=side||(Math.sign(P.x-f.x)||-P.face);afterimage();P.x=clamp(f.x+s*46,30,WORLD-30);if(G.arena)P.x=clamp(P.x,ARENA[0]+30,ARENA[1]-30);P.y=f.y;P.face=-s}
// Lôi Ấn: đủ 3 ấn thì nổ (dùng cho cốt lõi và kỹ năng)
function rgSt(f,n,W){if(!f||f.dead||f.stI>G.t)return;f.st=Math.min(3,(f.st||0)+n);f.stT=G.t+6;if(f.st>=3){f.st=0;f.stI=G.t+.8;const w=Math.max(1,W||1),x=f.x,y=f.y;
 later(.05,()=>{if(f.dead)return;rgBolt(x,y,22);dmgFoe(f,0,{raw:D.atk*1.3*w,dot:1,mbx:1,stagM:2});if(!FOES[f.type].boss&&f.type!=='dummy'){f.stun=Math.max(f.stun||0,.6);f.wind=0}
  G.foes.filter(g=>g!==f&&!g.dead&&g.type!=='dummy'&&Dd(g,f)<260).slice(0,2).forEach(g=>{rgBolt(g.x,g.y,14);dmgFoe(g,0,{raw:D.atk*.6*w,dot:1,mbx:1})})});
 callout('LÔI ẤN','#a8f0ff',x,y-150);sfx('crit')}}
// Độc Cổ: tối đa 5 lớp, mỗi lớp tăng độc; đủ 5 thì nổ và lan
function rgTx(f,n,W){if(!f||f.dead||f.txI>G.t)return;f.tx=Math.min(5,(f.tx||0)+n);f.txT=G.t+6;f.poison=Math.max(f.poison||0,4);f.poisonD=Math.max(f.poisonD||0,D.atk*.05*f.tx);
 if(f.tx>=5){f.tx=0;f.txI=G.t+1;const w=Math.max(1,W||1),x=f.x,y=f.y;later(.05,()=>{aoe(x,y,140,0,{raw:D.atk*1.5*w,dot:1,mbx:1});fx('poison',x,y,{d:1,r:140});ring(x,y,140,'#5dff7a');
  for(const g of G.foes)if(g!==f&&!g.dead&&g.type!=='dummy'&&Dd(g,{x,y})<200){g.tx=Math.min(4,(g.tx||0)+2);g.txT=G.t+6;g.poison=Math.max(g.poison||0,4);g.poisonD=Math.max(g.poisonD||0,D.atk*.1)}});
  callout('ĐỘC BẠO','#9dff7a',x,y-150);sfx('boom')}}
Object.assign(SK,{
 phongtrao(){P.inv=.45;const x0=P.x;knDash(1300,.26,1.6);sfx('dodge');
  later(.27,()=>{if(!P)return;const x=(x0+P.x)/2;aoe(x,P.y,Math.abs(P.x-x0)/2+40,.6,{});fx('slashx',x,P.y,{d:.3,face:P.face,col:'#a8ffe0',r:120});ring(x,P.y,90,'#7af0c8')})},
 phongnhan(){pose('thrust',.4,.15,()=>{for(let k=-2;k<=2;k++)shoot({k:'wind',mul:1.1,pierce:3,spd:1000,vy:k*80});sfx('hit');
  later(.35,()=>{if(!P)return;const x=knArena(P.x+P.face*160);arPull(x,P.y,220,.45);ring(x,P.y,140,'#a8ffe0');sparks(x,P.y-40,'#d8fff0',10)})})},
 vanphong(){P.inv=2;callout('VẠN PHONG ẢNH SÁT','#a8ffe0',P.x,P.y-160,1);sfx('ult');
  for(let i=0;i<8;i++)later(i*.14,()=>{if(!P||P.dead)return;const L=jNear(4,520);const f=L.length?L[i%L.length]:null;if(f){rgTo(f,i%2?1:-1);dmgFoe(f,1.5,{crit:1,kb:8});fx('slashx',f.x,f.y,{d:.2,col:'#a8ffe0',r:90})}else knDash(1200,.12,1);sfx('hit')});
  later(1.2,()=>{if(!P||P.dead)return;aoe(P.x,P.y,220,3,{kb:40,stagM:2});ring(P.x,P.y,220,'#a8ffe0');ring(P.x,P.y,140,'#d8fff0');fx('boom',P.x,P.y,{r:220,col:'#7af0c8',d:.5});G.shake=14;sfx('boom')})},
 loithiem(){P.inv=.45;P.critNext=1;const x0=P.x;knDash(1400,.28,1.8);sfx('dodge');
  later(.29,()=>{if(!P)return;for(let i=0;i<=5;i++)rgBolt(x0+(P.x-x0)*i/5,P.y,14);const lo=Math.min(x0,P.x)-30,hi=Math.max(x0,P.x)+30;
   for(const f of G.foes)if(!f.dead&&f.type!=='dummy'&&f.x>lo&&f.x<hi&&Math.abs(f.y-P.y)<60)rgSt(f,1,mbW().rl);aoe(P.x+P.face*30,P.y,90,.5,{stun:.5});sfx('crit')})},
 loicham(){pose('thrust',.4,.15,()=>{for(let k=-1;k<=1;k++)arShot({k:'knife',mul:.9,spd:900,vy:k*70,spin:1,life:1},(p,end)=>{if(end)return;const f=[...p.hits].pop();if(!f||f.dead)return;
   rgBolt(f.x,f.y,14);dmgFoe(f,0,{raw:D.atk*.6,dot:1,mbx:1});if(!FOES[f.type].boss){f.stun=Math.max(f.stun||0,.3);f.wind=0}rgSt(f,1,mbW().rl)});sfx('hit')})},
 loiansat(){P.inv=1.6;callout('LÔI ẢNH THIÊN SÁT','#a8f0ff',P.x,P.y-160,1);sfx('ult');
  for(let i=0;i<6;i++)later(i*.16,()=>{if(!P||P.dead)return;const L=jNear(6,560);const f=L.length?L[i%L.length]:null;if(!f)return;rgTo(f,i%2?1:-1);dmgFoe(f,1.8,{crit:1,kb:6});rgBolt(f.x,f.y,18);sfx('crit')});
  later(1.05,()=>{if(!P||P.dead)return;aoe(P.x,P.y,200,3,{stun:1,stagM:3,kb:24});fx('pillar',P.x,P.y,{col:'rgba(160,230,255,1)',d:.6,r:56});ring(P.x,P.y,200,'#a8f0ff');
   for(let j=0;j<6;j++){const a=j/6*6.28;rgBolt(P.x+Math.cos(a)*120,P.y+Math.sin(a)*40,18)}G.shake=16;sfx('boom')})},
 amdiet(){P.inv=2.2;afterimage();sparkRise(P.x,P.y,'#b07aff',20);callout('ÁM DIỆT VÔ ẢNH','#d0b0ff',P.x,P.y-160,1);sfx('ult');const L=jNear(5,600);
  L.forEach(f=>{f.rgMk=G.t+1.2;ring(f.x,f.y,50,'#b07aff')});
  L.forEach((f,i)=>later(1+i*.15,()=>{if(!P||P.dead||f.dead)return;rgTo(f);const ex=f.hp<f.max*.3&&!FOES[f.type].boss;dmgFoe(f,ex?5:2.5,{crit:1,kb:10,stagM:2});fx('slashx',f.x,f.y,{d:.3,col:'#b07aff',r:100});sfx('crit')}));
  if(!L.length)later(1,()=>{if(P)aoe(P.x+P.face*80,P.y,120,2.5,{crit:1})})},
 vandoc(){pose('raise',.6,.25,()=>{const f=jNear(1,520)[0],x=f?f.x:knArena(P.x+P.face*200),y=f?f.y:P.y;callout('VẠN ĐỘC THIÊN LA','#9dff7a',P.x,P.y-160,1);sfx('ult');
  for(let i=0;i<8;i++)later(i*.5,()=>{if(!G)return;fx('poison',x,y,{d:.9,r:230});for(const g of G.foes)if(!g.dead&&Dd(g,{x,y})<230+g.r*.6)rgTx(g,1,mbW().rd);aoe(x,y,230,.6,{});ring(x,y,230,'#5dff7a')});
  later(4.1,()=>{if(!G)return;aoe(x,y,240,3,{kb:30,stagM:3,poison:2});fx('boom',x,y,{r:240,col:'#5dff7a',d:.6});ring(x,y,240,'#c8ffb0');G.shake=14;sfx('boom')})})}});

// ---- cơ chế cốt lõi ----
// ra · Ám Ảnh: đòn đánh tích bóng tối, đầy thì nhát kế tiếp chí mạng +150% và tan vào bóng 0,6 giây
// rd · Độc Cổ: đòn đánh thấm độc (tối đa 5 lớp, mỗi lớp kẻ địch chịu thêm 4%); đủ 5 thì độc nổ và lan
// rp · Phong Ảnh: đòn đánh nạp gió, đầy thì bóng gió chém 4 kẻ địch gần
// rl · Lôi Ấn: đòn đánh khắc ấn (tối đa 3); đủ 3 thì sét nổ, choáng và lan sang 2 kẻ bên cạnh
MB_HOOK.hit.push((W,f,a,m)=>{
 if(W.ra){if(m.raR){m.raR=0;const x=f.x,y=f.y;later(.02,()=>{if(f.dead)return;dmgFoe(f,0,{raw:a*1.5*Math.max(1,W.ra),dot:1,mbx:1,stagM:2});fx('slashx',x,y,{d:.3,col:'#b07aff',r:110});sparks(x,y-40,'#d0b0ff',10)});
   P.inv=Math.max(P.inv||0,.6);afterimage();callout('ÁM SÁT','#d0b0ff',x,y-150);sfx('crit')}
  else if(G.t>(m.raH||0)){m.raH=G.t+.12;m.ra=Math.min(100,(m.ra||0)+9*W.ra);if(m.ra>=100){m.ra=0;m.raR=1;sparkRise(P.x,P.y,'#b07aff',10)}}}
 if(W.rd&&G.t>(f.txH||0)){f.txH=G.t+.15;rgTx(f,W.rd,W.rd)}
 if(W.rp&&G.t>(m.rpH||0)&&!(m.rpL>G.t)){m.rpH=G.t+.1;m.rp=Math.min(100,(m.rp||0)+9*W.rp);if(m.rp>=100){m.rp=0;m.rpL=G.t+1;const L=jNear(4,380);
  L.forEach((g,i)=>later(i*.08,()=>{if(g.dead)return;fx('slashx',g.x,g.y,{d:.22,col:'#a8ffe0',r:80});dmgFoe(g,0,{raw:D.atk*1.2*Math.max(1,W.rp),dot:1,mbx:1,kb:10});sparks(g.x,g.y-40,'#d8fff0',6)}));
  afterimage();callout('PHONG ẢNH','#a8ffe0',P.x,P.y-150);sfx('crit')}}
 if(W.rl&&G.t>(f.stH||0)){f.stH=G.t+.15;rgSt(f,W.rl>=1?1:W.rl,W.rl)}});
MB_HOOK.dmg.push((W,f)=>W.rd&&f.txT>G.t?1+.04*Math.floor(f.tx||0)*Math.min(1,W.rd):1);
Object.assign(MB_BAR,{
 ra:m=>m.raR?[1,'Ám Ảnh · Ám Sát ✦']:[(m.ra||0)/100,'Ám Ảnh '+Math.round(m.ra||0)+'%'],
 rd:()=>{let b=0;for(const f of G.foes)if(!f.dead&&f.txT>G.t)b=Math.max(b,f.tx||0);return[b/5,'Độc Cổ '+Math.floor(b)+'/5']},
 rp:m=>[(m.rp||0)/100,'Phong Ảnh '+Math.round(m.rp||0)+'%'],
 rl:()=>{let b=0;for(const f of G.foes)if(!f.dead&&f.stT>G.t)b=Math.max(b,f.st||0);return[b/3,'Lôi Ấn '+Math.floor(b)+'/3']}});

// ---- nguyên tố Sát Thủ + dung hợp ----
Object.assign(MB_EL,{shadow:'am',poisoner:'doc',phongsat:'phong',loisat:'loi'});
Object.assign(EL_CORE,{doc:'rd'});
EL_POOL.rogue=['am','doc','phong','loi'];
Object.assign(EL_N,{doc:{n:'Độc',col:'#5dff7a'}});
Object.assign(EL_CD,{doc:'Độc Cổ: đòn đánh thấm độc, đủ 5 lớp thì độc nổ và lan sang cả bầy'});
Object.assign(EL_ICO,{doc:'plague'});
Object.assign(EL_FX,{doc:{a(x,y,r){aoe(x,y,r,.4,{stun:.5,poison:1});fx('poison',x,y,{d:1,r})},
 b(x,y,r,m){for(const f of G.foes)if(!f.dead&&Dd(f,{x,y})<r+f.r*.6)rgTx(f,2);aoe(x,y,r,m,{kb:16,poison:1.5});fx('boom',x,y,{r,col:'#5dff7a',d:.5})}}});
Object.assign(MB_PAIR,{
 'am+doc':{cls:'rogue',n:'U Độc Sát Thủ',sk:'U Minh Độc Vụ',d:'Bóng tối nguyền rủa kẻ địch, rồi sương độc bùng lên ăn mòn cả vùng',a:'am',b:'doc'},
 'am+phong':{cls:'rogue',n:'Ám Phong Sát Thủ',sk:'Ám Phong Liệt Ảnh',d:'Cơn lốc gom kẻ địch lại, rồi bóng tối nuốt chửng cả bầy',a:'phong',b:'am'},
 'am+loi':{cls:'rogue',n:'Ám Lôi Sát Thủ',sk:'Hắc Lôi Diệt Ảnh',d:'Sét đánh làm tê liệt, rồi bóng tối nổ tung tại chỗ',a:'loi',b:'am'},
 'doc+phong':{cls:'rogue',n:'Độc Phong Sát Thủ',sk:'Độc Phong Mê Vụ',d:'Gió cuốn kẻ địch vào giữa, rồi sương độc nổ tung lan khắp nơi',a:'phong',b:'doc'}});
for(const k of ['am+doc','am+phong','am+loi','doc+phong'])mbPairMake(k);
{const Q=MB_PAIR['loi+phong'];if(Q&&Q.cls)Q.cls=[].concat(Q.cls,'rogue');
 if(Q){const d=Object.getOwnPropertyDescriptor(Q,'n'),g=d.get||(()=>d.value);Object.defineProperty(Q,'n',{get:()=>jBase()==='rogue'?'Phong Lôi Sát Thủ':g(),configurable:true})}}
Object.assign(MB_TRI,{'am+doc+phong':'U Độc Phong Ảnh Vương','am+loi+phong':'Ám Lôi Phong Sát Thần','am+doc+loi':'U Lôi Độc Ma','doc+loi+phong':'Phong Lôi Độc Sát Vương'});

// ---- tối thượng biến hình theo Đạo Thiên Mệnh ----
if(typeof UF!=='undefined'){Object.assign(UF,{
 amdiet:{motif:'sword',col:'#a070ff',c2:'#e8d8ff',names:['Ám Diệt Đoạn Hồn','Ám Ảnh Hộ Thân','Ám Diệt Ảnh Vũ']},
 vandoc:{motif:'flame',col:'#5dff7a',c2:'#e0ffd0',names:['Vạn Độc Diệt Sinh','Độc La Kết Giới','Vạn Độc Thiên Vũ']},
 vanphong:{motif:'arrow',col:'#7af0c8',c2:'#ffffff',names:['Vạn Phong Phá Trận','Phong Ảnh Hộ Thân','Vạn Phong Nhận Vũ']},
 loiansat:{motif:'arrow',col:'#6fd0ff',c2:'#e0f6ff',names:['Lôi Ảnh Phá Thiên','Lôi Ảnh Hộ Thân','Thiên Lôi Ảnh Vũ']}});
 for(const u of ['amdiet','vandoc','vanphong','loiansat'])UF_TM.forEach((tm,i)=>{const id=ufId(u,tm),B=SKILLS[u];
  SKILLS[id]={...B,n:UF[u].names[i],ult:1,uf:{u,tm},get d(){return ufDesc[tm](ufG())}};SK[id]=()=>ufCast(u,tm);
  Object.defineProperty(SKMUL,id,{get:()=>tm==='pha'?[0,7.5,9.75,12][ufG()]:tm==='bat'?.9:1.6,configurable:true})})}

// ---- lời đồn nghề ẩn ----
MB_RUM.rogue=`<div class="mbrum"><b>LỜI ĐỒN · NGHỀ ẨN CỦA SÁT THỦ</b>
 <p>✦ <b>Kiếm Thánh</b> và <b>Dạ Ảnh Đoạt Mệnh</b>: đã có, rẽ ra ở cấp 50.</p>
 <p>? <b>Bách Độc Long Sư</b>: "Con rắn chín đầu ở Đầm Lầy Xám chỉ cắn người đã uống đủ trăm loại độc."</p>
 <p>? <b>Huyễn Thuật Sư</b>: "Chiếc mặt nạ trong gánh xiếc bỏ hoang vẫn còn cười."</p></div>`;

// ---- Chân Danh và ngoại hình cho 2 nhánh mới ----
if(typeof CDJ!=='undefined'&&typeof CD_MT!=='undefined'){
 const mk=(k,m,n,ico,d,alt)=>{const T=CD_MT[m];CDJ[k]={br:k,m,n,ico,role:T.role,col:JOBS[k].col,col2:m==='meteor'?JOBS[k].col:undefined,s5:T.s5,d,core:T.core,ms:T.ms};
  alt.forEach(([m2,n2,i2],i)=>{const T2=CD_MT[m2];CDJ[k+'#'+(i+2)]={br:k,m:m2,n:n2,ico:i2,role:T2.role,col:T2.col,col2:m2==='meteor'?T2.col:undefined,s5:T2.s5,d:T2.d,core:T2.core,ms:T2.ms}})};
 mk('phongsat','wave','Phong Ảnh Vô Tung','≈','Chân Danh tan vào gió. Không còn bóng, chỉ còn vết chém.',[['shadow','Phong Ảnh Ẩn Sát','◐'],['rage','Cuồng Phong Liên Trảm','✹']]);
 mk('loisat','star','Lôi Ảnh Chân Ấn','⚡','Chân Danh khắc thành Lôi Ấn. Kẻ bị đánh dấu chưa kịp nghe tiếng sấm đã ngã.',[['shadow','Hắc Lôi Ẩn Ảnh','◐'],['meteor','Lôi Tinh Trụy Sát','☄']])}
if(typeof JLOOK!=='undefined'){Object.assign(JLOOK,{
 phongsat:{p:{body:'#2a5a4e',body2:'#1a3e34',pad:'#3a6a5a',arm:'#2a5a4e',trim:'#7af0c8',leg:'#142a24'},scarf:'#7af0c8',hd:'mask',hc:'#a8ffe0',bk:'windring'},
 loisat:{p:{body:'#1e2e50',body2:'#141e38',pad:'#2a3e66',arm:'#1e2e50',trim:'#6fd0ff',leg:'#0e1628'},scarf:'#6fd0ff',hd:'sparks',hc:'#6fd0ff',bk:'blades'}});
 if(JLOOK.shadow)Object.assign(JLOOK.shadow.p,{trim:'#b07aff'}),JLOOK.shadow.hc='#b07aff'}

// ---- bản cũ: Sát Thủ đã có chức Bậc II được đổi nhánh miễn phí một lần ----
function rgMig(){if(!S||S.rgMig)return;S.rgMig=1;const t2=jT2();if(t2==='shadow'||t2==='poisoner'){if(!S.mbRe){S.mbRe=1;S.mbReK=t2}
 later(2.4,()=>ui.sys('<span class="enc">▓▓ Chức nghiệp đa nhánh ▓▓</span><br><b>Sát Thủ có 4 nhánh</b>','Thêm Phong Ảnh Sát Thủ (Phong) và Lôi Ảnh Sát Thủ (Lôi). Hệ Thống (C) → Chuyển Chức để đổi nhánh một lần miễn phí.','secret'))}save()}
const _bpRG=beginPlay;beginPlay=function(){const r=_bpRG.apply(this,arguments);try{rgMig()}catch(e){}return r};
