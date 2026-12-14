'use strict';
// ================= CHỨC NGHIỆP ĐA NHÁNH · PHÁP SƯ =================
// Nghề gốc không quyết định vai trò. Pháp sư có 6 nhánh chuyên môn: Hỏa Ma Đạo, Băng Sương, Đại Địa,
// Kim Kiếm, Lôi Điện, Ma Kiếm Sư. Mỗi nhánh có cơ chế cốt lõi, điểm mạnh và điểm yếu riêng.
// Nhánh gắn vào lộ trình chuyển chức sẵn có, mỗi mốc mở thêm một phần:
//   Cấp 20 (Bậc II · Chọn chuyên môn): một kỹ năng của nhánh + cơ chế cốt lõi.
//   Cấp 50 (Thăng Hoa · Tinh thông): kỹ năng đặc trưng thứ hai, nội tại mạnh hơn.
//   Cấp 100 (Tinh Thông · Đại thức tỉnh): tối thượng riêng của nhánh và danh hiệu thức tỉnh.
//   Bậc IV, V (Cực hạn): Thiên Mệnh và Chân Danh của nhánh.
// Đã chọn thì theo đến cùng. Trước khi chọn, người chơi phải vượt Thí Luyện của nhánh tại Làng (vùng 1),
// đồng thời là nơi thử bộ kỹ năng trên hình nộm.
// điểm móc cho nhánh của các nghề khác (branchcl.js…)
const MB_HOOK={hit:[],melee:[],cast:[],hurt:[],dmg:[],upd:[]},MB_BAR={},MB_RUM={},EL_POOL={mage:['hoa','thuy','moc','tho','kim','loi']};
const MB_KEYS=['hoama','bangsuong','daidia','kimkiem','tempest','arcanist'];

Object.assign(JOBS,{
 hoama:{base:'mage',n:'Hỏa Ma Đạo',role:'Pháp DPS · Thiêu đốt, bùng nổ',col:'#ff7a2a',rep:[1,'liediem'],st:{atkP:.12,hpP:-.08},
  sd:'+12% sát thương, −8% máu tối đa. Cốt lõi Hỏa Chủng. Điểm yếu: cần thời gian tích tụ',
  d:'Mỗi đòn lửa nhóm thêm một Hỏa Chủng. Tích đủ thì kỹ năng kế tiếp bùng nổ. Mạnh nhất trong trận đánh trùm kéo dài.',
  req:s=>(s.kills||0)>=250,rq:'Hạ tổng cộng 250 quái vật.',core:'hoa',ult:'thienhoa',aw:'Phần Thiên Ma Tôn'},
 bangsuong:{base:'mage',n:'Băng Sương Pháp Sư',role:'Pháp DPS · Khống chế',col:'#8fe0ff',rep:[0,'bangtruy'],st:{cdr:.08,mpP:.15,atkP:-.05},
  sd:'+8% giảm hồi chiêu, +15% năng lượng, −5% sát thương. Cốt lõi Hàn Khí. Điểm yếu: sát thương thô thấp',
  d:'Mỗi đòn phủ thêm một lớp Hàn Khí lên kẻ địch. Đủ 5 lớp thì đóng băng, trùm thì bị phá giáp. Mạnh khi cần kiểm soát bầy quái.',
  req:s=>(s.nk||0)>=60,rq:'Hạ 60 quái vật vào ban đêm.',core:'bang',ult:'bangha',aw:'Băng Hà Đế Quân'},
 daidia:{base:'mage',n:'Đại Địa Pháp Sư',role:'Đỡ đòn · Khống chế',col:'#d0a060',rep:[0,'thachthuan'],st:{hpP:.35,def:.08,atkP:-.12},
  sd:'+35% máu tối đa, +8% giảm sát thương, −12% sát thương. Cốt lõi Bàn Thạch. Điểm yếu: phải đứng yên mới vững',
  d:'Pháp sư lấy đất đá làm giáp. Đứng vững một chỗ thì giáp đá dày dần, kéo quái về phía mình và chịu đòn thay cả đội.',
  req:s=>(s.ek||0)>=10,rq:'Hạ 10 quái Tinh anh.',core:'tho',ult:'daidiasup',aw:'Sơn Hà Thạch Thánh'},
 kimkiem:{base:'mage',n:'Kim Kiếm Pháp Sư',role:'Cận chiến DPS · Phá giáp',col:'#e8e0b0',rep:[0,'kimtram'],st:{hpP:.22,def:.05,crit:.05},melee:1,
  sd:'+22% máu tối đa, +5% giảm sát thương, +5% chí mạng. Đòn thường cận chiến. Cốt lõi Kiếm Khí. Điểm yếu: phải áp sát',
  d:'Luyện kim loại thành kiếm khí. Bỏ lối đứng xa, xông vào chém bằng kiếm phép; mỗi nhát tích Kiếm Khí rồi phóng ra xuyên giáp trùm.',
  req:s=>(s.best||0)>=40,rq:'Đạt chuỗi combo 40.',core:'kim',ult:'vankiemqt',aw:'Vạn Kiếm Kim Tiên'}});
// hai chức cũ trở thành nhánh Lôi Điện và Ma Kiếm Sư (giữ nguyên mã để không mất tiến trình)
Object.assign(JOBS.tempest,{n:'Lôi Điện Pháp Sư',role:'DPS cơ động · Liên kích',st:{cdr:.1,chain:.3,hpP:-.06},
 sd:'+10% giảm hồi chiêu, 30% đòn phóng điện sang kẻ địch gần, −6% máu tối đa. Cốt lõi Tích Điện. Điểm yếu: máu mỏng',
 d:'Pháp sư gọi sấm. Mỗi đòn tích điện, đầy điện thì phóng một chuỗi sét qua nhiều kẻ địch. Mạnh khi cần sát thương liên tục.',core:'loi',ult:'cuuthien',aw:'Cửu Tiêu Lôi Đế'});
Object.assign(JOBS.arcanist,{n:'Ma Kiếm Sư',role:'Cận chiến DPS · Ma thuật + kiếm',col:'#c8a0ff',rep:[0,'makiem'],st:{hpP:.22,def:.06,atkP:.06,mpP:.2},melee:1,
 sd:'+22% máu tối đa, +6% giảm sát thương, +6% sát thương, +20% năng lượng. Đòn thường cận chiến. Cốt lõi Ma Lực Kiếm. Điểm yếu: phải áp sát, phụ thuộc năng lượng',
 d:'Hấp thụ ma lực vào lưỡi kiếm: mỗi đòn thường nổ thêm phép thuật, còn nhiều năng lượng thì có Ma Giáp che thân.',core:'mk',ult:'thienma',aw:'Thiên Ma Kiếm Tôn'});
JUP.hoama='hoalong';JUP.bangsuong='bangvuc';JUP.daidia='diachan';JUP.kimkiem='vankiem';JUP.arcanist='loibo';
for(const k of MB_KEYS){const J=JOBS[k];J.skills=CLASSES.mage.skills.slice();J.skills[J.rep[0]]=J.rep[1];J.up=[1-J.rep[0],JUP[k]];
 if(!J.rq0){const r=J.req;J.rq0=J.rq;J.req=s=>s.lv>=JT2_LV&&r(s)}}

Object.assign(SKILLS,{
 liediem:{n:'Liệt Diễm',mp:16,cd:7,ico:['fireball','#ff5a1a'],d:'Đốt một vùng lửa phía trước trong 4 giây: mỗi nửa giây 45% sát thương, mỗi nhịp nhóm thêm Hỏa Chủng.'},
 hoalong:{n:'Hỏa Long',mp:18,cd:8,ico:['breath','#ff7a2a'],d:'Triệu hồi rồng lửa lao thẳng xuyên mọi kẻ địch: 260% sát thương và thiêu đốt.'},
 thienhoa:{n:'Thiên Hỏa Diệt Thế',ult:1,cd:2,ico:['meteor','#ff4a1a'],d:'Tối thượng. 10 khối thiên hỏa giáng xuống quanh kẻ địch gần nhất, mỗi khối 260% sát thương diện rộng và thiêu đốt. Nạp đầy Hỏa Chủng.'},
 bangtruy:{n:'Băng Trùy',mp:14,cd:4,ico:['frost','#8fe0ff'],d:'Phóng 5 mũi băng trùy hình quạt, mỗi mũi xuyên 2 kẻ địch: 100% sát thương và phủ Hàn Khí.'},
 bangvuc:{n:'Băng Vực',mp:20,cd:10,ico:['frost','#bff0ff'],d:'Phủ một vùng băng phía trước 4 giây: mỗi nửa giây 30% sát thương và thêm một lớp Hàn Khí.'},
 bangha:{n:'Băng Hà Phong Ấn',ult:1,cd:2,ico:['frost','#e0faff'],d:'Tối thượng. Sông băng bùng lên quanh mình: 420% sát thương, đóng băng quái 3 giây, trùm bị phá giáp mạnh.'},
 thachthuan:{n:'Thạch Thuẫn',mp:16,cd:9,ico:['aegis','#d0a060'],d:'Dựng giáp đá bằng 25% máu tối đa, 8 gai đá trồi lên quanh mình (130% sát thương), kéo quái và khiêu khích trùm 4 giây.'},
 diachan:{n:'Địa Chấn',mp:18,cd:8,ico:['slam','#d0a060'],d:'Đập đất tạo vết nứt 6 đoạn lao về phía trước: mỗi đoạn 150% sát thương, choáng 1 giây.'},
 daidiasup:{n:'Đại Địa Sụp Đổ',ult:1,cd:2,ico:['shock','#e0b070'],d:'Tối thượng. Ba đợt sụp đất lan rộng quanh mình, mỗi đợt 300% sát thương, choáng 2 giây. Nhận giáp đá 40% máu tối đa.'},
 kimtram:{n:'Kim Trảm',mp:12,cd:4,ico:['iai','#e8e0b0'],d:'Chém một nhát kiếm phép 160% sát thương trước mặt, phóng theo vầng kiếm khí xuyên thẳng 200% sát thương.'},
 vankiem:{n:'Vạn Kiếm',mp:16,cd:7,ico:['heaven','#e8e0b0'],d:'Phóng 7 thanh phi kiếm hình quạt, mỗi thanh 110% sát thương, xuyên một kẻ địch.'},
 vankiemqt:{n:'Vạn Kiếm Quy Tông',ult:1,cd:2,ico:['heaven','#fff6c0'],d:'Tối thượng. 14 thanh kiếm từ trời cắm xuống các kẻ địch quanh mình, mỗi thanh 230% sát thương, phá giáp trùm gấp đôi.'},
 cuuthien:{n:'Cửu Thiên Lôi Kiếp',ult:1,cd:2,ico:['meteor','#6fd0ff'],d:'Tối thượng. 9 tia thiên lôi lần lượt giáng xuống kẻ địch gần, mỗi tia 280% sát thương, choáng 0,6 giây và nạp đầy Tích Điện.'},
 makiem:{n:'Ma Kiếm Trảm',mp:14,cd:4,ico:['iai','#c8a0ff'],d:'Chém một đường kiếm năng lượng rộng phía trước: 230% sát thương, đẩy lùi.'},
 loibo:{n:'Lôi Bộ',mp:14,cd:5,ico:['dash','#c8a0ff'],d:'Dịch chuyển tới sau lưng kẻ địch gần nhất và chém liền 3 nhát, mỗi nhát 110% sát thương. Bất tử khi lướt.'},
 thienma:{n:'Thiên Ma Kiếm',ult:1,cd:2,ico:['heaven','#a070ff'],d:'Tối thượng. Dồn toàn bộ năng lượng vào một nhát chém dài: 300% sát thương, cộng thêm tới 400% tuỳ lượng năng lượng đã dồn.'}});
Object.assign(SKMUL,{liediem:.45,hoalong:2.6,thienhoa:2.6,bangtruy:1,bangvuc:.3,bangha:4.2,thachthuan:1.3,diachan:1.5,daidiasup:3,kimtram:2,vankiem:1.1,vankiemqt:2.3,cuuthien:2.8,makiem:2.3,loibo:1.1,thienma:5});

const mbS=()=>(G.mb=G.mb||{h:0,k:0,l:0,t:0,still:0});
const mbFace=()=>{const f=jNear(1,560)[0];return f?{x:f.x,y:f.y}:{x:P.x+P.face*200,y:P.y}};
Object.assign(SK,{
 liediem(){pose('raise',.45,.2,()=>{const x=P.x+P.face*170,y=P.y;fx('boom',x,y,{r:120,col:'#ff6a1a',d:.5});for(let i=0;i<8;i++)later(i*.5,()=>{if(!P||P.dead)return;ring(x,y,120,'#ff7a2a');
  for(let j=0;j<4;j++)part({x:x+rand(-90,90),y:y+rand(-25,25),z:-rand(0,20),vz:-rand(60,140),d:rand(.4,.8),s:rand(4,7),col:Math.random()<.5?'#ff7a2a':'#ffd060'});
  let n=0;for(const f of G.foes)if(!f.dead&&Dd(f,{x,y})<120+f.r*.6){dmgFoe(f,.45,{dot:1});n++}if(n)mbH(1)});sfx('cast')})},
 hoalong(){pose('thrust',.5,.22,()=>{shoot({k:'dragon',mul:2.6,pierce:99,spd:720,r:30,life:1.1,poison:1.2});G.shake=6;sfx('boom')})},
 thienhoa(){pose('raise',.85,.25,()=>{const c=mbFace();for(let i=0;i<10;i++){const x=c.x+rand(-200,200),y=clamp(c.y+rand(-90,90),TOP,BOT);
  tele(x,y,100,.35+i*.18,()=>{aoe(x,y,100,2.6,{kb:16,poison:1});fx('boom',x,y,{r:100,col:'#ff5a1a',d:.5});fx('pillar',x,y,{col:'rgba(255,120,40,1)',d:.35,r:30});G.shake=Math.max(G.shake,7);sfx('boom')},'#ff7a2a',1)}
  mbS().h=12})},
 bangtruy(){pose('thrust',.42,.18,()=>{for(let k=-2;k<=2;k++)shoot({k:'frost',mul:1,pierce:2,spd:900,vy:k*70,r:12});sfx('cast')})},
 bangvuc(){pose('raise',.5,.2,()=>{const x=P.x+P.face*200,y=P.y;fx('ice',x,y,{d:4,r:170});for(let i=0;i<8;i++)later(i*.5,()=>{if(!P||P.dead)return;ring(x,y,170,'#bff0ff');
  for(const f of G.foes)if(!f.dead&&Dd(f,{x,y})<170+f.r*.6){dmgFoe(f,.3,{dot:1});mbChill(f)}});sfx('cast')})},
 bangha(){pose('slam',.8,.3,()=>{aoe(P.x,P.y,290,4.2,{frz:3,stagM:3,kb:20});fx('ice',P.x,P.y,{d:1.4,r:290});ring(P.x,P.y,290,'#e0faff');ring(P.x,P.y,200,'#ffffff');G.shake=14;sfx('boom')})},
 thachthuan(){pose('guard',.5,.22,()=>{P.shield=Math.max(P.shield||0,Math.round(D.hp*.25));P.tauntT=4;for(const f of G.foes){if(f.dead||f.type==='dummy'||Dd(f,P)>300)continue;f.aggro=6}
  for(let i=0;i<8;i++){const a=i/8*6.28,x=P.x+Math.cos(a)*120,y=clamp(P.y+Math.sin(a)*45,TOP,BOT);later(i*.04,()=>{aoe(x,y,60,1.3,{kb:24});fx('spike',x,y,{d:.5,r:40,col:'#d0a060'});dustRing(x,y)})}
  ring(P.x,P.y,160,'#d0a060');callout('KHIÊU KHÍCH!','#ffb060',P.x,P.y-140);G.shake=8;sfx('boom')})},
 diachan(){pose('slam',.6,.3,()=>{G.shake=10;sfx('boom');for(let i=0;i<6;i++){const x=P.x+P.face*(60+i*65),y=P.y;later(i*.07,()=>{aoe(x,y,64,1.5,{stun:1,kb:18});fx('crack',x,y,{d:1,r:66});dustRing(x,y)})}})},
 daidiasup(){P.inv=1.5;pose('slam',.9,.4,()=>{P.shield=Math.max(P.shield||0,Math.round(D.hp*.4));for(let w=0;w<3;w++)later(w*.3,()=>{const r=170+w*90;aoe(P.x,P.y,r,3,{stun:2,kb:40,stagM:2});ring(P.x,P.y,r,'#e0b070');
  for(let i=0;i<6;i++){const a=i/6*6.28;fx('crack',P.x+Math.cos(a)*r*.7,P.y+Math.sin(a)*r*.25,{d:1,r:60})}dustRing(P.x,P.y);G.shake=Math.max(G.shake,12);sfx('boom')})})},
 kimtram(){pose('thrust',.4,.16,()=>{const x=P.x+P.face*80;aoe(x,P.y,110,1.6,{kb:20,stagM:1.5});fx('slashx',x,P.y,{d:.25,face:P.face,col:'#fff6c0',r:110});shoot({k:'wave',mul:2,pierce:99,spd:950,r:26,life:.6});sfx('crit')})},
 vankiem(){pose('thrust',.45,.18,()=>{for(let k=-3;k<=3;k++)shoot({k:'knife',mul:1.1,pierce:1,spd:950,vy:k*50});mbS().k=Math.min(8,mbS().k+2);sfx('dodge')})},
 vankiemqt(){pose('raise',.85,.25,()=>{const tg=jNear(14,620);for(let i=0;i<14;i++){const f=tg.length?tg[i%tg.length]:null,x=f?f.x+rand(-25,25):P.x+P.face*rand(80,520),y=f?f.y:clamp(P.y+rand(-80,80),TOP,BOT);
  later(.2+i*.09,()=>{fx('sword',x,y,{d:.5});aoe(x,y,70,2.3,{kb:10,stagM:2});sparks(x,y-30,'#fff6c0',8);if(i%3===0)sfx('crit')})}G.shake=10})},
 cuuthien(){pose('raise',.8,.2,()=>{const tg=jNear(9,620);for(let i=0;i<9;i++){const f=tg.length?tg[i%tg.length]:null,x=f?f.x+rand(-15,15):P.x+P.face*(100+i*55),y=f?f.y:P.y;
  later(i*.13,()=>{aoe(x,y,80,2.8,{stun:.6});fx('pillar',x,y,{col:'rgba(140,210,255,1)',d:.35,r:22});sparks(x,y-40,'#bfe8ff',10);G.shake=Math.max(G.shake,6);sfx('crit')})}mbS().l=100})},
 makiem(){pose('thrust',.42,.16,()=>{const x=P.x+P.face*95;aoe(x,P.y,130,2.3,{kb:34});fx('slashx',x,P.y,{d:.3,face:P.face,col:'#c8a0ff',r:130});ring(x,P.y,120,'#c8a0ff');G.shake=7;sfx('crit')})},
 loibo(){const f=jNear(1,460)[0];if(!f){SK.blink();return}const s=Math.sign(f.x-P.x)||P.face;sparkRise(P.x,P.y,'#c8a0ff',10);afterimage();P.x=clamp(f.x+s*55,30,WORLD-30);if(G.arena)P.x=clamp(P.x,ARENA[0]+30,ARENA[1]-30);P.y=f.y;P.face=-s;P.inv=.7;
  for(let i=0;i<3;i++)later(.08+i*.14,()=>{if(f.dead||!P||P.dead)return;dmgFoe(f,1.1,{kb:8});fx('slash',f.x,f.y-34,{d:.18,face:P.face,step:i,col:'#c8a0ff'});sparks(f.x,f.y-40,'#e0d0ff',8);sfx('hit')})},
 thienma(){const sp=P.mp,k=D.mp>0?sp/D.mp:0;P.mp=0;P.inv=1.2;pose('slam',.9,.45,()=>{const mul=3+4*k;for(let i=0;i<7;i++){const x=P.x+P.face*(60+i*75);later(i*.04,()=>{aoe(x,P.y,80,mul,{kb:30,stagM:2});fx('slashx',x,P.y,{d:.3,face:P.face,col:'#a070ff',r:90})})}
  callout('THIÊN MA · '+Math.round(mul*100)+'%','#c8a0ff',P.x,P.y-150,1);G.shake=16;sfx('boom')})}});

// ---- nhánh đang theo (hoặc đang thí luyện) ----
function mbJ(){if(!S||!P)return null;const T=G&&G.mbTry;if(T)return JOBS[T.k];const J=curJob();return J&&J.core&&!S.fromCls?J:null}
// ---- nguyên tố: mỗi nhánh một nguyên tố gốc; Thăng Hoa và Tinh Thông có thể dung hợp thêm (tối đa 3) ----
const MB_EL={hoama:'hoa',bangsuong:'thuy',daidia:'tho',kimkiem:'kim',tempest:'loi',arcanist:'mk'};
const EL_CORE={hoa:'hoa',thuy:'bang',tho:'tho',kim:'kim',loi:'loi',moc:'moc',mk:'mk'};
function mbElsOf(J){if(!J)return[];const T=G&&G.mbTry;if(T)return[MB_EL[T.k]];const e0=MB_EL[Object.keys(JOBS).find(k=>JOBS[k]===J)];const L=(S.mbEl&&S.mbEl[0]===e0)?S.mbEl.slice(0,3):[e0];return L}
const mbPure=()=>{const J=curJob();return !!J&&J.core&&mbElsOf(J).length===1};
// sức mạnh từng cơ chế: nguyên tố gốc 1 (chuyên tinh: 1,4 khi Thăng Hoa, 1,8 khi Tinh Thông), nguyên tố thứ hai 0,5, thứ ba 0,35
function mbW(){const J=mbJ();if(!J)return{};const L=mbElsOf(J),W={};const pure=L.length===1&&!(G&&G.mbTry);
 L.forEach((e,i)=>{const c=i===0?J.core:EL_CORE[e];W[c]=Math.max(W[c]||0,i===0?1+(pure?(S.jobUp?.4:0)+(S.jobM?.4:0):0):i===1?.5:.35)});return W}
function mbSet(J,full){const a=J.skills.slice(),L=full?[]:mbElsOf(J);if(full||S.jobUp)a[J.up[0]]=L.length>=2?mbPairId(L[0],L[1]):J.up[1];
 if(full||S.jobM){let u=L.length>=3?'tamnguyen':J.ult;if(!full&&S.tm&&typeof UF_TM!=='undefined'&&UF_TM.includes(S.tm)&&UF[u])u=ufId(u,S.tm);a[2]=u}return a}
const _sklMB=skl;skl=function(){const T=G&&G.mbTry;if(T&&JOBS[T.k])return mbSet(JOBS[T.k],1);const J=mbJ();if(J&&(S.jobM||(S.jobUp&&mbElsOf(J).length>=2)))return mbSet(J);return _sklMB()};
// tên: chuyên tinh tới Tinh Thông thì mang danh hiệu thức tỉnh; dung hợp thì mang tên hệ phái
function mbName(J){const L=mbElsOf(J);if(L.length>=3)return mbTriName(L);if(L.length===2)return MB_PAIR[mbPK(L[0],L[1])].n;return S.jobM?J.aw:null}
const _clsNMB=clsN;clsN=function(){const J=curJob();if(J&&J.core&&!(typeof cdJ==='function'&&cdJ())){const n=mbName(J);if(n)return n}return _clsNMB()};
// tối thượng của nhánh cũng biến hình theo Đạo Thiên Mệnh
if(typeof UF!=='undefined'){Object.assign(UF,{
 thienhoa:{motif:'flame',col:'#ff6a1a',c2:'#ffd27a',names:['Phần Thiên Diệt Hỏa','Hỏa Ngục Kết Giới','Thiên Hỏa Lưu Tinh']},
 bangha:{motif:'arrow',col:'#8fe0ff',c2:'#ffffff',names:['Băng Phong Diệt Thế','Băng Thành Kết Giới','Vạn Băng Trùy Vũ']},
 daidiasup:{motif:'axe',col:'#d0a060',c2:'#fff0c0',names:['Sơn Băng Nhất Kích','Thạch Thành Bất Động','Lạc Thạch Thiên Vũ']},
 vankiemqt:{motif:'sword',col:'#e8e0b0',c2:'#ffffff',names:['Nhất Kiếm Đoạn Kim','Kim Kiếm Hộ Trận','Vạn Kiếm Quy Nhất']},
 cuuthien:{motif:'arrow',col:'#6fd0ff',c2:'#e0f6ff',names:['Lôi Đình Diệt Thế','Lôi Trận Hộ Thân','Cửu Tiêu Lôi Vũ']},
 thienma:{motif:'sword',col:'#a070ff',c2:'#e8d8ff',names:['Thiên Ma Đoạn Hồn','Ma Kiếm Kết Giới','Thiên Ma Kiếm Vũ']},
 tamnguyen:{motif:'flame',col:'#ffd27a',c2:'#ffffff',names:['Tam Nguyên Diệt Thế','Tam Nguyên Kết Giới','Tam Nguyên Thiên Vũ']}});
 SKILLS.tamnguyen={n:'Tam Nguyên Cộng Hưởng',ult:1,cd:2,ico:['meteor','#ffd27a'],d:'Tối thượng. Ba nguyên tố lần lượt bùng nổ tại cụm kẻ địch gần nhất: nguyên tố thứ nhất khống chế, hai nguyên tố sau mỗi đợt 320% sát thương kèm hiệu ứng riêng.'};
 SKMUL.tamnguyen=3.2;
 for(const u of ['thienhoa','bangha','daidiasup','vankiemqt','cuuthien','thienma','tamnguyen'])UF_TM.forEach((tm,i)=>{const id=ufId(u,tm),B=SKILLS[u];
  SKILLS[id]={...B,n:UF[u].names[i],ult:1,uf:{u,tm},get d(){return ufDesc[tm](ufG())}};SK[id]=()=>ufCast(u,tm);
  Object.defineProperty(SKMUL,id,{get:()=>tm==='pha'?[0,7.5,9.75,12][ufG()]:tm==='bat'?.9:1.6,configurable:true})})}

// ---- cơ chế cốt lõi (chạy cùng lúc mọi nguyên tố đang có, theo sức mạnh từng cái) ----
function mbH(n){const m=mbS();m.h=Math.min(12,m.h+n);m.hT=G.t+5}
function mbChill(f,w=1){if(!f||f.dead||f.type==='dummy'&&!G.mbTry)return;if(f.chImm>G.t)return;f.ch=(f.ch||0)+w;f.chT=G.t+6;
 if(f.ch>=5){f.ch=0;f.chImm=G.t+5;const F=FOES[f.type];ring(f.x,f.y,70,'#bff0ff');fx('ice',f.x,f.y,{d:.8,r:80});
  if(F&&F.boss){dmgFoe(f,0,{raw:D.atk*1.2,dot:1,stagM:3,mbx:1});callout('BĂNG PHONG','#bff0ff',f.x,f.y-170)}else{f.frz=Math.max(f.frz||0,1.6);f.wind=0;f.lunge=0;callout('ĐÓNG BĂNG','#bff0ff',f.x,f.y-110)}}}
function mbChain(f){const L=G.foes.filter(g=>g!==f&&!g.dead&&g.type!=='dummy'&&Dd(g,f)<320).sort((a,b)=>Dd(a,f)-Dd(b,f)).slice(0,4);
 L.forEach((g,i)=>later(i*.06,()=>{if(g.dead)return;fx('pillar',g.x,g.y,{col:'rgba(140,210,255,1)',d:.25,r:14});sparks(g.x,g.y-40,'#bfe8ff',8);dmgFoe(g,0,{raw:D.atk*1.2,dot:1,mbx:1})}));
 callout('PHÓNG ĐIỆN','#6fd0ff',f.x,f.y-150);sfx('crit')}
function mbOnHit(W,f,a){const m=mbS();
 if(W.hoa){mbH(W.hoa);if(G.mbBoostT>G.t){f.poison=4;f.poisonD=Math.max(f.poisonD||0,D.atk*.12)}}
 if(W.bang)mbChill(f,W.bang);
 if(W.loi){m.l=Math.min(100,m.l+8*W.loi);if(m.l>=100){m.l=0;mbChain(f)}}
 if(W.kim&&!mbJ().melee)m.k=Math.min(8,m.k+.5*W.kim);
 if(W.moc){if(!FOES[f.type].boss&&f.type!=='dummy'&&Math.random()<.15*W.moc){f.stun=Math.max(f.stun||0,.8);f.wind=0;fx('spike',f.x,f.y,{d:.5,r:30,col:'#6ad060'})}
  if(G.t>(m.mT||0)&&P.hp<D.hp){m.mT=G.t+.25;P.hp=Math.min(D.hp,P.hp+D.hp*.004*W.moc)}}
 for(const h of MB_HOOK.hit)h(W,f,a,m)}
const _dmgMB=dmgFoe;
dmgFoe=function(f,mul,o={}){const J=mbJ();if(!J||!f||f.dead)return _dmgMB(f,mul,o);const W=mbW();
 if(!o.raw){if(G.mbBoostT>G.t)mul*=G.mbBoostM||1.5;if(W.bang&&f.frz>0)mul*=1+.2*Math.min(1,W.bang);for(const h of MB_HOOK.dmg)mul*=h(W,f)}
 const a=_dmgMB(f,mul,o);
 if(G.mbTry&&f.type==='dummy'&&a)mbTryHit(a);
 if(a&&!o.dot&&!o.mbx)mbOnHit(W,f,a);return a};
// đòn thường cận chiến cho Kim Kiếm và Ma Kiếm Sư
const _resMB=resolveAtk;
resolveAtk=function(step){const J=mbJ();if(!J||!J.melee)return _resMB(step);const p=P,mul=[1,1.1,1.75][step]*1.05,rng=[115,120,155][step];
 fx('slash',p.x+p.face*(34+step*6),p.y-34,{d:step===2?.26:.2,face:p.face,step,col:J.col,sz:1.25});let hit=0;
 for(const f of G.foes){if(f.dead)continue;const dx=(f.x-p.x)*p.face;if(dx>-16&&dx<rng+f.r*.5&&Math.abs(f.y-p.y)<34+(f.r>40?26:0)){dmgFoe(f,mul,{kb:step===2?40:12});hit++}}
 hitTrees(t=>{const dx=(t.x-p.x)*p.face;return dx>-16&&dx<rng+12&&Math.abs(t.y-p.y)<30},p.x);
 if(!hit)return;const m=mbS(),W=mbW();
 if(W.kim){m.k=Math.min(8,m.k+1);if(step===2)sparks(p.x+p.face*60,p.y-40,'#fff6c0',6)}
 if(W.mk&&P.mp>=2){P.mp-=2;const x=p.x+p.face*70;later(.05,()=>{aoe(x,p.y,70,0,{raw:D.atk*.4*W.mk,dot:1,mbx:1});fx('boom',x,p.y,{r:60,col:'#a070ff',d:.3})})}
 for(const h of MB_HOOK.melee)h(step,hit,W,m)};
const _saMB=startAtk;startAtk=function(){_saMB();const J=mbJ();if(J&&J.melee&&P)P.x=clamp(P.x+P.face*10,30,WORLD-30)};
// dùng kỹ năng: Hỏa Chủng bùng nổ, Kiếm Khí phóng ra
const _castMB=cast;
cast=function(i){const c0=P&&P.cd?P.cd[i]:0,r0=P?P.rage:0;const r=_castMB.apply(this,arguments);const J=mbJ();if(!J||!P||!P.cd)return r;
 const sk=SKILLS[skl()[i]],used=P.cd[i]>c0+.01||(sk&&sk.ult&&r0>=100&&P.rage<r0);if(!used)return r;const m=mbS(),W=mbW();
 if(W.hoa&&m.h>=8){m.h=0;G.mbBoostT=G.t+1.5;G.mbBoostM=1+.5*Math.min(1.8,W.hoa);callout('HỎA CHỦNG BÙNG NỔ','#ff7a2a',P.x,P.y-150);fx('boom',P.x,P.y,{r:90,col:'#ff7a2a',d:.4});sfx('ult')}
 if(W.kim&&m.k>=1){const n=Math.floor(m.k);m.k=0;const L=jNear(3,600);if(L.length)for(let j=0;j<n;j++)later(.1+j*.07,()=>{const f=L[j%L.length];if(!f||f.dead)return;
  const bm=FOES[f.type]&&FOES[f.type].boss?1.3:1;fx('sword',f.x+rand(-12,12),f.y,{d:.35});dmgFoe(f,0,{raw:D.atk*.45*bm*Math.max(1,W.kim),dot:1,stagM:2,mbx:1})});if(n>=4)callout('KIẾM KHÍ ×'+n,'#fff6c0',P.x,P.y-150)}
 for(const h of MB_HOOK.cast)h(W,m,sk);
 return r};
// chịu đòn: Bàn Thạch và Ma Giáp
const _hurtMB=hurtP;
hurtP=function(dmg,src){const J=mbJ();if(J&&P&&!P.dead){const W=mbW();if(W.tho)dmg*=1-Math.min(.4,.06*W.tho*Math.floor(mbS().t));if(W.mk&&P.mp>D.mp*.5)dmg*=1-.12*W.mk;for(const h of MB_HOOK.hurt)dmg=h(W,dmg)}return _hurtMB(dmg,src)};
const _updMB=update;
update=function(rdt){_updMB(rdt);if(!S||!P||typeof mode==='undefined'||mode!=='play')return;const dt=Math.min(.1,rdt||0),J=mbJ(),m=mbS(),W=J?mbW():{};
 if(m.h>0&&G.t>(m.hT||0))m.h=Math.max(0,m.h-dt*3);
 if(W.tho){if(P.mv||P.dodge){m.still=0;m.t=Math.max(0,m.t-dt*2)}else{m.still+=dt;if(m.still>.5)m.t=Math.min(5,m.t+dt*1.25)}}else m.t=0;
 for(const h of MB_HOOK.upd)h(dt,J,W,m);
 if(G.mbTry)mbTryU(dt)};
// chuyên tinh: dồn hết vào một nguyên tố thì sát thương cao hơn
const _derMB=derive;derive=function(){const d=_derMB();try{if(S&&!S.fromCls&&mbPure()&&S.jobUp){const k=1+(S.jobUp?.08:0)+(S.jobM?.08:0);d.atk=Math.round(d.atk*k)}}catch(e){}return d};

// ---- Thí Luyện: thử bộ kỹ năng của nhánh trên hình nộm, đồng thời là thử thách thức tỉnh ----
const MB_TRY_T=60,MB_TRY_GOAL=60; // sát thương mục tiêu = 60 × sức công
const mbTried=k=>!!(S&&S.mbTry&&S.mbTry[k]);
function mbTryCan(){return REG&&REG.id===0&&!G.arena&&!G.inst&&P&&!P.dead}
function mbTryStart(k){if(!JOBS[k]||!JOBS[k].core)return;if(!mbTryCan()){callout('Thí Luyện chỉ mở ở Làng, cạnh hình nộm luyện tập','#ff9a9a');sfx('nope');return}
 G.mbTry={k,t:MB_TRY_T,dmg:0,need:Math.round(D.atk*MB_TRY_GOAL)};G.mb={h:0,k:0,l:0,t:0,still:0};closeSys();P.x=980;P.y=438;P.face=1;P.cd=[0,0,0];P.mp=D.mp;P.rage=100;buildSkills();
 fx('pillar',P.x,P.y,{col:'rgba(200,160,255,1)',d:1,r:44});sparkRise(P.x,P.y,JOBS[k].col,20);sfx('ult');
 ui.sys('<span class="enc">▓▓ Thí Luyện ▓▓</span><br><b>'+esc(JOBS[k].n)+'</b>','Trong '+MB_TRY_T+' giây, dùng bộ kỹ năng đầy đủ của nhánh (kể cả tối thượng) gây '+fmt(G.mbTry.need)+' sát thương lên hình nộm. Vượt qua để mở điều kiện thức tỉnh nhánh này.','secret')}
function mbTryHit(a){const T=G.mbTry;T.dmg+=a;if(T.dmg>=T.need&&!T.ok){T.ok=1;S.mbTry=S.mbTry||{};const first=!S.mbTry[T.k];S.mbTry[T.k]=1;
 callout('THÍ LUYỆN HOÀN THÀNH','#ffd166',P.x,P.y-160,1);sparkRise(P.x,P.y,'#ffd166',24);sfx('lvl');if(first)later(.6,()=>ui.sys('<b>Vượt Thí Luyện · '+esc(JOBS[T.k].n)+'</b>','Đã mở điều kiện thức tỉnh của nhánh. Còn lại bao nhiêu giây thì cứ thử tiếp.','secret'));checkUnlocks();save()}}
function mbTryEnd(msg){const T=G.mbTry;G.mbTry=null;G.mb={h:0,k:0,l:0,t:0,still:0};if(!P)return;P.cd=[0,0,0];P.rage=0;buildSkills();refresh();if(msg)callout(msg,'#c8a0ff',P.x,P.y-150)}
function mbTryU(dt){const T=G.mbTry;T.t-=dt;if(T.t<=0||!REG||REG.id!==0||G.arena||G.inst||P.dead)mbTryEnd(T.ok?'Kết thúc Thí Luyện':'Hết giờ Thí Luyện')}

// ---- điều kiện thức tỉnh: thêm Thí Luyện cho mọi nhánh Pháp sư ----
const _jReqMB=jReq;
jReq=function(k){const R=_jReqMB(k);if(JOBS[k]&&JOBS[k].core&&!JOBS[k].t3)R.push(['Vượt Thí Luyện của nhánh (ở Làng, cạnh hình nộm)',mbTried(k)]);return R};

// ---- cây chuyển chức: nút Thí Luyện + lời đồn nghề ẩn ----
const _jtdMB=jtDetail;
jtDetail=function(id){let h=_jtdMB(id);const [kind,k]=id.split(':');const J=JOBS[k];if(kind!=='t2'||!J||!J.core)return h;
 const t=jTier(),set=mbSet(J,1);
 h+=`<div class="mbbox"><b>Bộ kỹ năng đầy đủ của nhánh</b><div class="jsk">${set.map((s,i)=>`<span title="${esc(SKILLS[s].d)}"><canvas width="64" height="64" data-ji="${s}"></canvas><small>${['Cấp 20','Thăng Hoa','Tinh Thông'][i===J.rep[0]?0:i===2?2:1]} · ${esc(SKILLS[s].n)}</small></span>`).join('')}</div>
 <p>Đại thức tỉnh: <b>${esc(J.aw)}</b></p>`;
 if(t===1){const tb=`<div class="mbtb"><button class="sbtn${mbTried(k)?' alt':''}" data-mbtry="${k}">${mbTried(k)?'✓ Đã vượt · thử lại':'⚔ Vào Thí Luyện ('+MB_TRY_T+' giây)'}</button><span>${mbTryCan()?'Đánh hình nộm bằng bộ kỹ năng nhánh':'Về Làng Sương Mai để vào'}</span></div>`;
  // đặt nút ngay dưới danh sách điều kiện (không phải cuộn xuống mới thấy)
  const m=h.search(/<span class="jtag|<button class="sbtn jbtn/);if(m>=0)h=h.slice(0,m)+tb+h.slice(m);else h+=tb}
 const rk=S.mbReK||'arcanist';if(S.mbRe&&jT2()===rk&&k!==rk&&JOBS[rk]&&JOBS[rk].base===J.base&&t>=2)h+=`<button class="sbtn" data-mbre="${k}">${G.jobAsk==='re:'+k?'Bấm lần nữa để xác nhận':'Đổi sang nhánh này (miễn phí 1 lần)'}</button><small>${rk==='arcanist'?'Chức Huyễn Thuật Sư cũ đã thành Ma Kiếm Sư. ':'Nghề đã có thêm nhánh mới. '}Bạn được đổi nhánh một lần, giữ nguyên Thăng Hoa và Tinh Thông.</small>`;
 return h+'</div>'};
const _jtpMB=jobTreePanel3;
const mbRumor=()=>MB_RUM[jBase()]||'';MB_RUM.mage=`<div class="mbrum"><b>LỜI ĐỒN · NGHỀ ẨN CỦA PHÁP SƯ</b>
 <p>✦ <b>Tử Linh Sư</b> (Hắc Ám Pháp Sư): đã có, rẽ ra ở cấp 50.</p>
 <p>? <b>Băng Hỏa Ma Đạo</b>: "Kẻ giữ được cả lửa và băng trong một bàn tay…"</p>
 <p>? <b>Thánh Quang Pháp Sư</b>: "Ánh sáng ở Thánh Điện chỉ đáp lại người không cầu xin."</p>
 <p>? <b>Nguyên Tố Chí Tôn</b>: "Sáu cổ vật nguyên tố, một trùm không ai thấy mặt."</p></div>`;
if(typeof EXTRA_P!=='undefined')EXTRA_P.job=function(){const h=_jtpMB(),i=h.indexOf('<div class="jtd">');if(i<0)return h;const j=h.lastIndexOf('</div>',i);return h.slice(0,j)+mbRumor()+h.slice(j)};
$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-mbtry],[data-mbre]');if(!b)return;e.stopPropagation();
 if(b.dataset.mbtry){if(!mbTryCan()&&typeof closeSys==='function')closeSys();mbTryStart(b.dataset.mbtry);return}
 const k=b.dataset.mbre,a='re:'+k;if(G.jobAsk!==a){G.jobAsk=a;sfx('ui');renderSys();return}
 const rk=S.mbReK||'arcanist';if(!S.mbRe||jT2()!==rk||!JOBS[k]||!JOBS[k].core||JOBS[k].base!==JOBS[rk].base)return;if(S.job===rk)S.job=k;else if(S.job2===rk)S.job2=k;S.jobs=S.jobs||{};S.jobs[k]=1;
 if(S.cd5&&CDJ[S.cd5]&&CDJ[S.cd5].br===rk)delete S.cd5;if(S.mbEl)delete S.mbEl;S.mbRe=0;delete S.mbReK;jAfter();jobCine(JOBS[k].base,k)});

// ---- Chân Danh và ngoại hình cho 4 nhánh mới ----
if(typeof CDJ!=='undefined'&&typeof CD_MT!=='undefined'){
 const mk=(k,m,n,ico,d,alt)=>{const T=CD_MT[m];CDJ[k]={br:k,m,n,ico,role:T.role,col:JOBS[k].col,col2:m==='meteor'?JOBS[k].col:undefined,s5:T.s5,d,core:T.core,ms:T.ms};
  alt.forEach(([m2,n2,i2],i)=>{const T2=CD_MT[m2];CDJ[k+'#'+(i+2)]={br:k,m:m2,n:n2,ico:i2,role:T2.role,col:T2.col,col2:m2==='meteor'?T2.col:undefined,s5:T2.s5,d:T2.d,core:T2.core,ms:T2.ms}})};
 mk('hoama','meteor','Phần Thiên Hỏa Đế','♨','Lửa trời nhận Chân Danh làm mồi. Mỗi câu thần chú kéo theo một khối thiên hỏa giáng xuống kẻ địch gần nhất.',[['rage','Hỏa Ma Cuồng Diễm','♨'],['star','Hỏa Tiễn Liên Châu','✹']]);
 mk('bangsuong','shield','Băng Hà Thủ Hộ','❄','Chân Danh đông thành băng giáp tự dựng lại theo nhịp. Đứng giữa bão tuyết vẫn không ngã.',[['meteor','Băng Tinh Thiên Giáng','❅'],['holy','Hàn Tuyền Sinh Mệnh','✻']]);
 mk('daidia','shield','Sơn Hà Bất Động','⛰','Chân Danh khắc vào núi đá. Lớp thuẫn đất tự dựng lại không ngừng, đứng trước trùm cho cả đội.',[['holy','Địa Mạch Sinh Tuyền','✚'],['rage','Thạch Nộ Phá Sơn','⛏']]);
 mk('kimkiem','shadow','Kim Kiếm Vô Ảnh','⚔','Kiếm khí theo Chân Danh lướt đi không dấu vết, lần xuất hiện sau là một nhát chí mạng.',[['rage','Kim Kiếm Cuồng Phong','⚡'],['leech','Huyết Kiếm Kim Tiên','♦']])}
if(typeof JLOOK!=='undefined')Object.assign(JLOOK,{
 hoama:{p:{body:'#8a2a10',body2:'#5a1a08',trim:'#ffb040',leg:'#3a1408'},cape:'#a0300c',hd:'sparks',hc:'#ff7a2a',bk:'embers'},
 bangsuong:{p:{body:'#3a7aa8',body2:'#24507a',trim:'#e0faff',leg:'#1a3048'},cape:'#5aa8d8',hd:'circlet',hc:'#bff0ff'},
 daidia:{p:{body:'#7a5a34',body2:'#5a3e22',pad:'#a08050',trim:'#e0c080',leg:'#3a2a18'},cape:'#5a4020',hd:'headdress',hc:'#d0a060'},
 kimkiem:{p:{body:'#c8c0a0',body2:'#8a8468',pad:'#e8e0b0',trim:'#fff6c0',leg:'#4a4638'},scarf:'#d8c070',hd:'plume',hc:'#fff6c0',bk:'sheath'},
 arcanist:{p:{body:'#4a2a7a',body2:'#2e1a50',trim:'#c8a0ff',leg:'#1e1236'},cape:'#2a1048',hd:'runes',hc:'#c8a0ff',bk:'blades'}});

// ---- chuyển đổi bản cũ: Huyễn Thuật Sư → Ma Kiếm Sư, được đổi nhánh miễn phí một lần ----
function mbMig(){if(!S||S.mbMig)return;S.mbMig=1;if(jT2()==='arcanist'){S.mbRe=1;later(2,()=>ui.sys('<span class="enc">▓▓ Chức nghiệp đa nhánh ▓▓</span><br><b>Huyễn Thuật Sư → Ma Kiếm Sư</b>','Pháp sư giờ có 6 nhánh. Chức của bạn trở thành Ma Kiếm Sư (cận chiến). Nếu muốn, mở Hệ Thống (C) → Chuyển Chức để đổi sang nhánh khác một lần miễn phí.','secret'))}save()}
const _bpMB=beginPlay;beginPlay=function(){const r=_bpMB.apply(this,arguments);try{mbMig()}catch(e){}return r};

// ---- hiển thị cơ chế cốt lõi trên đầu nhân vật ----
const _dfMB=drawFx;
drawFx=function(c){_dfMB(c);const J=mbJ();if(!J||!P||P.hidden||P.dead)return;const m=mbS(),x=P.x,y=P.y-128,E=mbElsOf(J);let txt='',col=J.col,pct=0;
 if(J.core==='hoa'){pct=m.h/12;txt='Hỏa Chủng '+Math.floor(m.h)+(m.h>=8?' ✦':'')}
 else if(J.core==='loi'){pct=m.l/100;txt='Tích Điện '+Math.round(m.l)+'%'}
 else if(J.core==='kim'){pct=m.k/8;txt='Kiếm Khí '+Math.floor(m.k)}
 else if(J.core==='tho'){pct=Math.floor(m.t)/5;txt='Bàn Thạch '+Math.floor(m.t)+'/5'}
 else if(J.core==='mk'){pct=D.mp?P.mp/D.mp:0;txt=P.mp>D.mp*.5?'Ma Giáp':'Ma lực thấp'}
 else if(MB_BAR[J.core]){const b=MB_BAR[J.core](m);pct=b[0];txt=b[1]}
 if(E.length>1)txt+=' · '+E.map(e=>EL_N[e].n).join('+');
 if(txt){c.save();c.globalAlpha=.9;c.fillStyle='#0008';c.fillRect(x-34,y,68,5);c.fillStyle=col;c.fillRect(x-34,y,68*Math.max(0,Math.min(1,pct)),5);c.font="700 11px 'Be Vietnam Pro'";c.textAlign='center';c.fillStyle=col;c.fillText(txt,x,y-3);c.restore()}
 if(J.core==='tho'&&m.t>=1){c.save();c.translate(x,P.y);c.scale(1,.3);c.strokeStyle='#d0a060';c.globalAlpha=.25+.1*Math.floor(m.t);c.lineWidth=3;c.beginPath();c.arc(0,0,40+Math.floor(m.t)*4,0,7);c.stroke();c.restore()}
 const T=G.mbTry;if(T){c.save();c.font="800 13px 'Be Vietnam Pro'";c.textAlign='center';c.fillStyle='#ffd166';c.fillText('THÍ LUYỆN · '+JOBS[T.k].n+' · '+Math.ceil(T.t)+'s · '+Math.min(100,Math.floor(T.dmg/T.need*100))+'%',x,y-20);c.restore()}};

{const st=document.createElement('style');st.textContent=`.mbbox{margin-top:8px;padding:8px;border-radius:10px;background:#ffffff08;border:1px solid #ffffff14;display:flex;flex-direction:column;gap:6px}.mbbox>b{font:800 12px 'Baloo 2';color:#ffe08a;letter-spacing:.06em}.mbbox p{margin:0;color:#cfd8ee}.mbbox small{color:#8fa3b9}
.jtwrap{overflow-x:auto;overflow-y:hidden}.jtg{grid-template-columns:62px repeat(var(--nc),minmax(58px,1fr))!important;gap:6px 5px!important}.jtp,.jtp canvas{width:40px;height:40px}
.mbrum{margin-top:8px;padding:8px 10px;border-radius:10px;background:#c8a0ff12;border:1px dashed #c8a0ff55}.mbrum b{color:#e0d0ff}.mbrum>b{font:800 12px 'Baloo 2';letter-spacing:.08em}.mbrum p{margin:3px 0;color:#b8b0d8;font-size:12px}`;document.head.appendChild(st)}

// ---- đã chọn hướng nào thì chỉ hiện hướng đó, ẩn các hướng còn lại ----
// Chọn chức Bậc II: ẩn các chức Bậc II khác (nghề huyền thoại vẫn hiện tới khi Thăng Hoa).
// Thăng Hoa hoặc lên nghề huyền thoại: chỉ còn đúng một con đường.
const _jtColsMB=jtCols;
jtCols=function(){const L=_jtColsMB();if(!S||S.mbRe)return L;const t=jTier(),t2c=jT2(),myT3=t===3?(S.fromCls?S.cls:S.job):null;
 if(myT3)return L.filter(c=>c.t==='t3'?c.k===myT3:c.k===t2c);
 if(t2c)return L.filter(c=>c.t==='t2'?c.k===t2c:!S.jobUp);
 return L};


// ================= DUNG HỢP NGUYÊN TỐ =================
// Thăng Hoa (cấp 50): chọn CHUYÊN TINH (giữ một nguyên tố, cơ chế cốt lõi ×1,4, +8% sát thương)
//   hoặc DUNG HỢP thêm một nguyên tố tương thích → hệ phái song nguyên tố + kỹ năng cộng hưởng riêng.
// Tinh Thông (cấp 100): chuyên tinh → tối thượng của nhánh, cốt lõi ×1,8, thêm +8% sát thương;
//   song nguyên tố → giữ nguyên, hoặc dung hợp nguyên tố thứ ba → tam nguyên tố + tối thượng Tam Nguyên Cộng Hưởng.
// Tối đa 3 nguyên tố. Chỉ ghép được các cặp tương thích. Đã chọn thì không đổi lại.
// Đơn nguyên tố mạnh về chuyên sâu; dung hợp mạnh về đa dạng (cơ chế phụ chỉ 50% và 35% sức mạnh).
const EL_N={hoa:{n:'Hỏa',col:'#ff7a2a'},thuy:{n:'Thủy',col:'#8fe0ff'},moc:{n:'Mộc',col:'#6ad060'},tho:{n:'Thổ',col:'#d0a060'},kim:{n:'Kim',col:'#e8e0b0'},loi:{n:'Lôi',col:'#6fd0ff'},mk:{n:'Ma Kiếm',col:'#c8a0ff'}};
const EL_CD={hoa:'Hỏa Chủng: đòn đánh tích tầng, đủ 8 tầng thì kỹ năng kế tiếp bùng nổ',thuy:'Hàn Khí: phủ lớp băng, đủ 5 lớp thì đóng băng (trùm bị phá giáp)',moc:'Sinh Trưởng: đòn đánh có thể trói chân quái, mỗi đòn hồi một ít máu',
 tho:'Bàn Thạch: đứng yên thì giảm sát thương nhận vào',kim:'Kiếm Khí: tích khí, dùng kỹ năng thì phóng phi kiếm xuyên giáp',loi:'Tích Điện: đầy điện thì phóng sét qua 4 kẻ địch',mk:'Ma Lực Kiếm: đòn thường nổ phép, nhiều năng lượng thì có Ma Giáp'};
const mbPK=(a,b)=>[a,b].sort().join('+');
const MB_PAIR={
 'hoa+moc':{n:'Viêm Mộc Pháp Sư',sk:'Hỏa Mộc Trường Sinh',d:'Rễ cây trồi lên quanh vùng phía trước trói chân kẻ địch, rồi bốc cháy thành biển lửa',a:'moc',b:'hoa'},
 'hoa+tho':{n:'Dung Nham Pháp Sư',sk:'Dung Nham Phún Trào',d:'Mặt đất nứt toác làm choáng kẻ địch, dung nham phun lên thiêu đốt cả vùng',a:'tho',b:'hoa'},
 'hoa+kim':{n:'Viêm Kim Pháp Sư',sk:'Nung Kim Liệt Kiếm',d:'Kiếm kim loại cắm xuống phá giáp, rồi nung đỏ và nổ tung',a:'kim',b:'hoa'},
 'moc+thuy':{n:'Sinh Mệnh Pháp Sư',sk:'Thủy Mộc Hồi Xuân',d:'Sương giá làm đông cứng kẻ địch, rồi rừng non mọc lên gây sát thương và hồi máu cho bạn',a:'thuy',b:'moc'},
 'thuy+tho':{n:'Băng Thạch Pháp Sư',sk:'Băng Thạch Phong Thành',d:'Đóng băng vùng phía trước, rồi núi đá trồi lên nghiền nát và dựng giáp cho bạn',a:'thuy',b:'tho'},
 'loi+thuy':{n:'Bão Tố Pháp Sư',sk:'Lôi Vũ Bão Tố',d:'Mưa băng phủ lớp Hàn Khí, rồi sét đánh xuống lan qua cả bầy',a:'thuy',b:'loi'},
 'kim+loi':{n:'Lôi Kiếm Pháp Sư',sk:'Lôi Kiếm Thiểm Không',d:'Phi kiếm cắm quanh mục tiêu làm cột thu lôi, sét giáng xuống theo kiếm',a:'kim',b:'loi'},
 'moc+tho':{n:'Đại Địa Sinh Mệnh Sư',sk:'Cổ Thụ Hóa Thạch',d:'Rễ cổ thụ trói chân kẻ địch rồi hóa đá, nổ tung và dựng giáp đá cho bạn',a:'moc',b:'tho'},
 'hoa+mk':{n:'Viêm Ma Kiếm Sư',sk:'Hỏa Ma Kiếm',d:'Châm lửa phía trước, rồi chém một đường ma kiếm bốc cháy',a:'hoa',b:'mk'},
 'loi+mk':{n:'Lôi Ma Kiếm Sư',sk:'Lôi Ma Thiểm Kiếm',d:'Sét đánh xuống làm tê liệt, rồi một nhát ma kiếm chém xuyên',a:'loi',b:'mk'}};
// tam nguyên tố có tên riêng; tổ hợp khác dùng tên ghép
const MB_TRI={'hoa+moc+tho':'Thiên Địa Dung Lâm Sư','moc+thuy+tho':'Vạn Vật Sinh Thạch Sư','hoa+kim+loi':'Lôi Hỏa Kim Thần','kim+loi+thuy':'Bão Kiếm Lôi Thần','hoa+kim+tho':'Luyện Kim Dung Sơn Sư','loi+moc+thuy':'Lôi Vũ Sinh Mệnh Sư'};
const mbTriName=L=>MB_TRI[L.slice().sort().join('+')]||((jBase()==='cleric'?'Tam Nguyên Tế Tôn · ':'Tam Nguyên Pháp Tôn · ')+L.map(e=>EL_N[e].n).join('·'));
const mbPairId=(a,b)=>'mbp_'+mbPK(a,b).replace('+','_');
// nguyên tố có thể dung hợp tiếp: tương thích với ít nhất một nguyên tố đang có, không trùng, Ma Kiếm không phải nguyên tố để thêm
function mbNext(L){if(L.length>=3)return[];const out=[];for(const k in MB_PAIR){const [a,b]=k.split('+');for(const [x,y] of [[a,b],[b,a]])if(L.includes(x)&&!L.includes(y)&&y!=='mk'&&(EL_POOL[jBase()]||[]).includes(y)&&!out.includes(y)&&(L.length===1?x===L[0]:true))out.push(y)}return out}
// hiệu ứng từng nguyên tố: mở đầu (khống chế) và bùng nổ (sát thương)
const EL_FX={
 hoa:{a(x,y,r){aoe(x,y,r,.5,{poison:.8});fx('boom',x,y,{r,col:'#ff6a1a',d:.4})},b(x,y,r,m){aoe(x,y,r,m,{poison:1.2,kb:16});fx('boom',x,y,{r,col:'#ff5a1a',d:.5});fx('pillar',x,y,{col:'rgba(255,120,40,1)',d:.4,r:34});mbH(2)}},
 thuy:{a(x,y,r){aoe(x,y,r,.4,{frz:1.4});fx('ice',x,y,{d:.9,r})},b(x,y,r,m){for(const f of G.foes)if(!f.dead&&Dd(f,{x,y})<r+f.r*.6)mbChill(f,2);aoe(x,y,r,m,{frz:1});fx('ice',x,y,{d:1,r})}},
 moc:{a(x,y,r){aoe(x,y,r,.4,{stun:1.3});for(let i=0;i<6;i++)fx('spike',x+rand(-r*.7,r*.7),y+rand(-r*.25,r*.25),{d:.8,r:34,col:'#6ad060'})},b(x,y,r,m){aoe(x,y,r,m,{stun:.5});ring(x,y,r,'#6ad060');sparkRise(x,y,'#9dff7a',14);jHeal(.08)}},
 tho:{a(x,y,r){aoe(x,y,r,.5,{stun:1});fx('crack',x,y,{d:1,r});dustRing(x,y)},b(x,y,r,m){aoe(x,y,r,m,{stun:1.2,stagM:2,kb:30});fx('crack',x,y,{d:1,r});dustRing(x,y);P.shield=Math.max(P.shield||0,Math.round(D.hp*.15))}},
 kim:{a(x,y,r){for(let i=0;i<5;i++)fx('sword',x+rand(-r*.6,r*.6),y+rand(-r*.2,r*.2),{d:.6});aoe(x,y,r,.5,{stagM:2})},b(x,y,r,m){aoe(x,y,r,m,{stagM:3,kb:12});fx('slashx',x,y,{d:.3,col:'#fff6c0',r})}},
 loi:{a(x,y,r){aoe(x,y,r,.5,{stun:.6});for(let i=0;i<3;i++)fx('pillar',x+rand(-r*.5,r*.5),y,{col:'rgba(140,210,255,1)',d:.3,r:16})},b(x,y,r,m){aoe(x,y,r,m,{stun:.4});fx('pillar',x,y,{col:'rgba(140,210,255,1)',d:.4,r:40});const f=G.foes.find(g=>!g.dead&&g.type!=='dummy'&&Dd(g,{x,y})<r);if(f)mbChain(f)}},
 mk:{a(x,y,r){aoe(x,y,r,.6,{kb:10});fx('slashx',x,y,{d:.25,col:'#c8a0ff',r})},b(x,y,r,m){aoe(x,y,r,m,{kb:34});fx('slashx',x,y,{d:.35,col:'#a070ff',r});ring(x,y,r,'#c8a0ff')}}};
const EL_ICO={hoa:'fireball',thuy:'frost',loi:'storm',tho:'slam',kim:'heaven',mk:'iai',moc:'holy'};
function mbPairMake(k){const Q=MB_PAIR[k],id=mbPairId(...k.split('+'));
 SKILLS[id]={n:Q.sk,mp:20,cd:8,ico:[EL_ICO[Q.b]||'holy',EL_N[Q.a].col],d:'Kỹ năng cộng hưởng '+EL_N[Q.a].n+' + '+EL_N[Q.b].n+'. '+Q.d+': 260% sát thương diện rộng.'};
 SKMUL[id]=2.6;
 SK[id]=()=>pose('raise',.55,.22,()=>{const near=jNear(1,520)[0],x=near?near.x:P.x+P.face*180,y=near?near.y:P.y,r=150;EL_FX[Q.a].a(x,y,r);ring(x,y,r,EL_N[Q.a].col);
  tele(x,y,r,.6,()=>{EL_FX[Q.b].b(x,y,r,2.6);G.shake=Math.max(G.shake,10);sfx('boom')},EL_N[Q.b].col,1)})}
for(const k in MB_PAIR)mbPairMake(k);
SK.tamnguyen=()=>pose('raise',.85,.25,()=>{const J=curJob(),L=J?mbElsOf(J):['hoa','tho','moc'],near=jNear(1,600)[0],x=near?near.x:P.x+P.face*200,y=near?near.y:P.y,r=210;P.inv=1.2;
 EL_FX[L[0]].a(x,y,r);ring(x,y,r,EL_N[L[0]].col);[1,2].forEach(i=>later(.45*i,()=>{EL_FX[L[i]||L[0]].b(x,y,r,3.2);ring(x,y,r+20*i,EL_N[L[i]||L[0]].col);G.shake=Math.max(G.shake,14);sfx('boom')}))});

// ---- chọn hướng ở Thăng Hoa và Tinh Thông ----
function mbFuseOpts(stage){const J=curJob();if(!J||!J.core||S.fromCls)return null;const L=mbElsOf(J);
 if(stage==='up'){if(S.jobUp||L.length!==1)return null;return mbNext(L)}
 if(stage==='m'){if(S.jobM||L.length!==2)return null;return mbNext(L)}return null}
const elChip=e=>`<span class="elc" style="--ec:${EL_N[e].col}">${EL_N[e].n}</span>`;
function mbFuseBox(stage){const J=curJob(),L=mbElsOf(J),O=mbFuseOpts(stage);if(!O)return'';const can=jCan(stage);
 const head=stage==='up'?'Chuyển chức lần 2 · chọn một con đường':'Chuyển chức lần 3 · chọn một con đường';
 const pure=stage==='up'?`<div class="mbopt"><b>Chuyên tinh ${elChip(L[0])}</b><small>Giữ một nguyên tố. Cơ chế cốt lõi ×1,4 (Tinh Thông ×1,8), +8% sát thương mỗi mốc, kỹ năng ${esc(SKILLS[J.up[1]].n)}. Dùng nút Thăng Hoa ở trên.</small></div>`
  :`<div class="mbopt"><b>Giữ song nguyên tố ${L.map(elChip).join('')}</b><small>Nhận tối thượng ${esc(SKILLS[J.ult].n)} của nhánh. Dùng nút Tinh Thông ở trên.</small></div>`;
 const opts=O.map(e=>{const nl=L.concat(e),nm=nl.length===2?MB_PAIR[mbPK(nl[0],nl[1])].n:mbTriName(nl),sk=nl.length===2?SKILLS[mbPairId(nl[0],nl[1])]:SKILLS.tamnguyen,a=stage+':'+e;
  return`<div class="mbopt fz"><b>Dung hợp ${nl.map(elChip).join('')} → ${esc(nm)}</b><small>Thêm cơ chế ${esc(EL_CD[e])} (${nl.length===2?'50%':'35%'} sức mạnh). Kỹ năng mới: <b>${esc(sk.n)}</b>.</small>
  ${can?`<button class="sbtn" data-mbfz="${a}">${G.jobAsk==='fz:'+a?'Bấm lần nữa để xác nhận':'Dung hợp '+EL_N[e].n}</button>`:''}</div>`}).join('');
 return`<div class="mbbox"><b>${head}</b>${pure}${opts}${can?'':'<small>Đạt đủ điều kiện ở trên để chọn.</small>'}<small>Tối đa 3 nguyên tố. Chỉ ghép các nguyên tố tương thích. Đã chọn thì không đổi lại.</small></div>`}
const _jtdFZ=jtDetail;
jtDetail=function(id){let h=_jtdFZ(id);const [kind,k]=id.split(':');const J=curJob();if(!J||!J.core||k!==jT2())return h;
 if(kind==='up'&&!S.jobUp)h=h.replace(/>Thăng Hoa<\/button>/,'>Thăng Hoa · Chuyên tinh</button>')+mbFuseBox('up');
 else if(kind==='m'&&!S.jobM&&mbElsOf(J).length===2)h=h.replace(/>Tinh Thông<\/button>/,'>Tinh Thông · Giữ song nguyên tố</button>')+mbFuseBox('m');
 const L=mbElsOf(J);if((kind==='up'&&S.jobUp)||(kind==='m'&&S.jobM))h+=`<div class="mbbox"><b>Hệ phái</b><p>${L.map(elChip).join('')} ${esc(mbName(J)||J.n)}</p><small>${L.map((e,i)=>esc(EL_CD[e])+(i?' ('+(i===1?'50%':'35%')+')':'')).join('<br>')}</small></div>`;
 return h};
const _jtnFZ=jtNodes;
jtNodes=function(){const R=_jtnFZ();const J=curJob(),t2c=jT2();if(J&&J.core&&t2c){const L=mbElsOf(J);for(const n of R.N){if(n.id==='up:'+t2c&&S.jobUp)n.n=L.length>=2?MB_PAIR[mbPK(L[0],L[1])].n:'Chuyên Tinh';if(n.id==='m:'+t2c&&S.jobM)n.n=L.length>=3?mbTriName(L):mbName(J)||'Tinh Thông'}}return R};
$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-mbfz]');if(!b)return;e.stopPropagation();const a=b.dataset.mbfz;if(G.jobAsk!=='fz:'+a){G.jobAsk='fz:'+a;sfx('ui');renderSys();return}
 const [stage,el]=a.split(':'),O=mbFuseOpts(stage);if(!O||!O.includes(el)||!jCan(stage))return;const J=curJob(),L=mbElsOf(J);S.mbEl=L.concat(el);jDo(stage);
 const nm=mbName(J);later(1.2,()=>ui.sys('<span class="enc">▓▓ Dung hợp nguyên tố ▓▓</span><br><b>'+esc(nm)+'</b>',S.mbEl.map(e=>EL_N[e].n).join(' + ')+'. Kỹ năng mới: '+esc(SKILLS[S.mbEl.length===2?mbPairId(S.mbEl[0],S.mbEl[1]):'tamnguyen'].n)+'.','secret'))});
// Thăng Hoa bằng nút thường = chuyên tinh: ghi lại nguyên tố gốc
const _jDoFZ=jDo;jDo=function(a){const J=curJob();if(J&&J.core&&(a==='up'||a==='m')&&!S.mbEl)S.mbEl=[MB_EL[S.job]];return _jDoFZ(a)};
{const st=document.createElement('style');st.textContent=`.elc{display:inline-block;padding:1px 7px;margin:0 2px;border-radius:99px;background:color-mix(in srgb,var(--ec) 25%,#0000);color:var(--ec);border:1px solid var(--ec);font:800 11px 'Be Vietnam Pro'}
.mbopt{padding:6px 8px;border-radius:8px;background:#ffffff06;border:1px solid #ffffff12;display:flex;flex-direction:column;gap:4px}.mbopt.fz{border-color:#ffd27a44}.mbopt>b{color:#fff2c8;font:700 12px 'Be Vietnam Pro'}.mbopt small{color:#a8b6cc}`;document.head.appendChild(st)}

(()=>{const st=document.createElement('style');st.textContent='.mbtb{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:6px 0}.mbtb .sbtn{background:linear-gradient(#ffe48a,#ffb83a);color:#2a1a00;font-weight:800}.mbtb .sbtn.alt{background:none;color:inherit}.mbtb span{font-size:12px;opacity:.8}';document.head.appendChild(st)})();
