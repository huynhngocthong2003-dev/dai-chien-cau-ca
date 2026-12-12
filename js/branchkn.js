'use strict';
// ================= CHỨC NGHIỆP ĐA NHÁNH · HIỆP SĨ =================
// 4 nhánh, mỗi nhánh một nguyên tố gốc:
//   Hộ Vệ Thành Trì (kguard) · Đỡ đòn        · Thổ         · cốt lõi Thành Lũy
//   Thập Tự Kỵ Sĩ (kcrus)    · Xung phong     · Thánh Quang · cốt lõi Thánh Quang
//   Thiết Kiếm Kỵ Sĩ (kkim)  · Cận chiến DPS  · Kim         · cốt lõi Phá Giáp
//   Lôi Kỵ Sĩ (kloi)         · Cơ động DPS    · Lôi         · cốt lõi Lôi Tốc
// Hai chức cũ giữ nguyên mã, không mất tiến trình. Thổ và Lôi không ghép trực tiếp (đất nuốt sét).
const KN_KEYS=['kguard','kcrus','kkim','kloi'];

Object.assign(JOBS,{
 kkim:{base:'knight',n:'Thiết Kiếm Kỵ Sĩ',role:'Cận chiến DPS · Phá giáp',col:'#e8e0b0',rep:[0,'kimphong'],st:{atkP:.1,crit:.04,hpP:.06},
  sd:'+10% sát thương, +4% chí mạng, +6% máu tối đa. Cốt lõi Phá Giáp. Điểm yếu: ít khống chế',
  d:'Kiếm thép xé giáp. Mỗi nhát chém bóc một lớp giáp kẻ địch, đủ năm lớp thì một đòn phá giáp giáng xuống.',
  req:s=>(s.ek||0)>=10,rq:'Hạ 10 quái Tinh anh.',core:'kk',ult:'thienkim',aw:'Thiên Kim Kiếm Thánh'},
 kloi:{base:'knight',n:'Lôi Kỵ Sĩ',role:'Cơ động DPS · Xung phong sấm sét',col:'#6fd0ff',rep:[1,'loithuong'],st:{atkP:.08,spd:.12,cdr:.05,hpP:-.05},
  sd:'+8% sát thương, +12% tốc chạy, +5% giảm hồi chiêu, −5% máu tối đa. Cốt lõi Lôi Tốc. Điểm yếu: giáp mỏng hơn',
  d:'Kỵ sĩ cưỡi sấm. Mỗi đòn nạp điện vào ngọn thương, đầy điện thì sét đánh xuống mọi kẻ địch quanh mình.',
  req:s=>(s.kills||0)>=300,rq:'Hạ tổng cộng 300 quái vật.',core:'kl',ult:'loiky',aw:'Thiên Lôi Kỵ Thần'}});
Object.assign(JOBS.kguard,{role:'Đỡ đòn · Khiêu chiến, đất đá',
 sd:'+20% máu tối đa, +6% giảm sát thương. Cốt lõi Thành Lũy. Điểm yếu: sát thương thấp',
 d:'Bức tường đất đá. Càng bị đánh càng vững, đủ năm tầng Thành Lũy thì kỹ năng kế tiếp làm rung chuyển mặt đất.',core:'kt',ult:'sonha',aw:'Sơn Hà Thủ Hộ Thần'});
Object.assign(JOBS.kcrus,{role:'Xung phong · Thánh quang',
 sd:'+10% sát thương, +3% chí mạng. Cốt lõi Thánh Quang. Điểm yếu: hồi máu ít',
 d:'Kỵ sĩ thề nguyện với ánh sáng. Mỗi đòn tích Thánh Quang, đầy thì cột sáng phán xét giáng xuống và hồi máu cả đội.',core:'kq',ult:'thienquang',aw:'Thiên Quang Thánh Kỵ Vương'});
JUP.kkim='thietbich';JUP.kloi='loitran';
for(const k of ['kkim','kloi']){const J=JOBS[k];J.skills=CLASSES.knight.skills.slice();J.skills[J.rep[0]]=J.rep[1];J.up=[1-J.rep[0],JUP[k]];
 if(!J.rq0){const r=J.req;J.rq0=J.rq;J.req=s=>s.lv>=JT2_LV&&r(s)}}

// ---- kỹ năng ----
Object.assign(SKILLS,{
 kimphong:{n:'Kim Phong Trảm',mp:12,cd:4,ico:['iai','#e8e0b0'],d:'Chém một vòng kiếm thép rộng trước mặt: 200% sát thương, bóc 2 lớp giáp.'},
 thietbich:{n:'Thiết Bích Phản Kích',mp:14,cd:8,ico:['aegis','#e8e0b0'],d:'Thủ thế 1,2 giây với lá chắn 15% máu. Đòn đánh trúng bạn bị chặn và phản lại 160% sát thương. Hết thế thủ thì chém ra một nhát 160%.'},
 thienkim:{n:'Thiên Kim Đoạn Nhạc',ult:1,cd:2,ico:['heaven','#fff6c0'],d:'Tối thượng. Một thanh cự kiếm từ trời cắm xuống: 500% sát thương, phá giáp trùm cực mạnh, bóc sạch giáp mọi kẻ trúng. Sáu thanh kiếm nhỏ rơi theo, mỗi thanh 100%.'},
 loithuong:{n:'Lôi Thương Xung Kích',mp:14,cd:5,ico:['dash','#6fd0ff'],d:'Phóng thương lao thẳng xuyên hàng địch: 180% sát thương chắc chắn chí mạng, sét đánh dọc đường, choáng 0,5 giây ở cuối đường.'},
 loitran:{n:'Lôi Trận',mp:16,cd:9,ico:['storm','#6fd0ff'],d:'Dựng trận sét quanh mình 4 giây: mỗi nửa giây sét đánh 3 kẻ địch gần, mỗi tia 60% sát thương. Trận đi theo bạn.'},
 loiky:{n:'Thiên Lôi Kỵ Binh',ult:1,cd:2,ico:['meteor','#6fd0ff'],d:'Tối thượng. Xung phong ba lần qua lại, mỗi lần 220% sát thương chí mạng, rồi giáng thiên lôi 300% quanh mình, choáng 1 giây. Bất tử khi xung phong.'},
 sonha:{n:'Sơn Hà Thành Lũy',ult:1,cd:2,ico:['aegis','#d0a060'],d:'Tối thượng. Dựng lá chắn 50% máu, kéo mọi quái quanh mình, ba đợt địa chấn mỗi đợt 250% sát thương, choáng 1,5 giây. 8 giây sau đó giảm 40% sát thương nhận vào.'},
 thienquang:{n:'Thiên Quang Thánh Kỵ',ult:1,cd:2,ico:['judge','#fff0b0'],d:'Tối thượng. Lao thẳng 300% sát thương chí mạng, năm cột thánh quang giáng dọc đường mỗi cột 150%, choáng. Hồi 20% máu cho bạn và đồng đội gần.'}});
Object.assign(SKMUL,{kimphong:2,thietbich:1.6,thienkim:5,loithuong:1.8*1.7,loitran:.6,loiky:3,sonha:2.5,thienquang:3*1.7});

const knArena=x=>G.arena?clamp(x,ARENA[0]+30,ARENA[1]-30):clamp(x,30,WORLD-30);
const knBolt=(x,y,r=16)=>{fx('pillar',x,y,{col:'rgba(140,210,255,1)',d:.3,r});sparks(x,y-40,'#bfe8ff',6)};
function knDash(v,dur,mul){P.dodge={t:0,dur,vx:P.face*v,vy:(P.aimT>0?P.aimY||0:0)*v*.5,dash:new Set(),mul}}
function knPg(f,n){if(!f||f.dead)return;f.pg=Math.min(5,(f.pg||0)+n);f.pgT=G.t+6}
Object.assign(SK,{
 kimphong(){pose('thrust',.4,.16,()=>{const x=P.x+P.face*90;for(const f of G.foes){if(f.dead||Dd(f,{x,y:P.y})>130+f.r*.6)continue;dmgFoe(f,2,{kb:20,stagM:1.5});knPg(f,2)}
  fx('slashx',x,P.y,{d:.28,face:P.face,col:'#fff6c0',r:130});ring(x,P.y,120,'#e8e0b0');sfx('crit')})},
 thietbich(){pose('guard',.35,.1,()=>{G.knPar=G.t+1.2;G.knParN=0;P.shield=Math.max(P.shield||0,Math.round(D.hp*.15));ring(P.x,P.y,90,'#e8e0b0');callout('THIẾT BÍCH','#e8e0b0',P.x,P.y-140);sfx('ui');
  later(1.2,()=>{if(!P||P.dead||G.knParN)return;const x=P.x+P.face*80;aoe(x,P.y,140,1.6,{kb:30,stagM:2});fx('slashx',x,P.y,{d:.3,face:P.face,col:'#fff6c0',r:140});sfx('crit')})})},
 thienkim(){P.inv=1.3;pose('slam',.9,.4,()=>{const x=P.x+P.face*160,y=P.y;tele(x,y,180,.35,()=>{
   for(const f of G.foes){if(f.dead||Dd(f,{x,y})>180+f.r*.6)continue;dmgFoe(f,5,{kb:40,stagM:4});knPg(f,5)}
   fx('sword',x,y,{d:.9});fx('pillar',x,y,{col:'rgba(255,246,192,1)',d:.6,r:60});ring(x,y,180,'#fff6c0');fx('crack',x,y,{d:1,r:120});dustRing(x,y);G.shake=18;sfx('boom');
   for(let i=0;i<6;i++){const sx=x+rand(-170,170),sy=clamp(y+rand(-60,60),TOP,BOT);later(.15+i*.08,()=>{fx('sword',sx,sy,{d:.5});aoe(sx,sy,60,1,{stagM:2});sparks(sx,sy-30,'#fff6c0',6)})}},'#fff6c0',1);
  callout('THIÊN KIM ĐOẠN NHẠC','#fff6c0',P.x,P.y-160,1)})},
 loithuong(){P.inv=.45;const x0=P.x;knDash(1400,.3,1.8);sfx('dodge');
  later(.3,()=>{if(!P)return;for(let i=0;i<=5;i++)knBolt(x0+(P.x-x0)*i/5,P.y,14);aoe(P.x+P.face*30,P.y,90,.6,{stun:.5});sfx('crit')})},
 loitran(){pose('raise',.4,.15,()=>{ring(P.x,P.y,260,'#6fd0ff');for(let i=0;i<8;i++)later(i*.5,()=>{if(!P||P.dead)return;ring(P.x,P.y,260,'#6fd0ff');
  for(const f of jNear(3,260)){dmgFoe(f,.6,{stun:.2});knBolt(f.x,f.y)}if(i%2===0)sfx('crit')});sfx('cast')})},
 loiky(){P.inv=2.2;callout('THIÊN LÔI KỴ BINH','#a8f0ff',P.x,P.y-160,1);sfx('ult');
  for(let i=0;i<3;i++)later(i*.38,()=>{if(!P||P.dead)return;if(i)P.face=-P.face;const x0=P.x;knDash(1500,.3,2.2);later(.3,()=>{if(P)for(let j=0;j<=4;j++)knBolt(x0+(P.x-x0)*j/4,P.y,16)});sfx('dodge')});
  later(1.25,()=>{if(!P||P.dead)return;aoe(P.x,P.y,220,3,{stun:1,stagM:3,kb:30});for(let j=0;j<6;j++){const a=j/6*6.28;knBolt(P.x+Math.cos(a)*140,P.y+Math.sin(a)*50,22)}
   fx('pillar',P.x,P.y,{col:'rgba(160,230,255,1)',d:.5,r:50});ring(P.x,P.y,220,'#a8f0ff');G.shake=16;sfx('boom')})},
 sonha(){P.inv=1;pose('slam',.9,.35,()=>{P.shield=Math.max(P.shield||0,Math.round(D.hp*.5));G.knFort=G.t+8;P.tauntT=4;
  for(const f of G.foes){if(f.dead||f.type==='dummy'||Dd(f,P)>420+f.r)continue;f.aggro=8;if(!FOES[f.type].boss){f.kb=Math.sign(P.x-f.x)*Math.min(240,Math.abs(P.x-f.x))*5}}
  for(let w=0;w<3;w++)later(w*.3,()=>{if(!P)return;const r=170+w*80;aoe(P.x,P.y,r,2.5,{stun:1.5,kb:20,stagM:2});ring(P.x,P.y,r,'#d0a060');
   for(let i=0;i<6;i++){const a=i/6*6.28;fx('crack',P.x+Math.cos(a)*r*.7,P.y+Math.sin(a)*r*.25,{d:1,r:56})}dustRing(P.x,P.y);G.shake=Math.max(G.shake,12);sfx('boom')});
  callout('SƠN HÀ THÀNH LŨY','#e0b070',P.x,P.y-160,1)})},
 thienquang(){P.inv=1.2;const x0=P.x;knDash(1500,.4,3);sfx('dodge');callout('THIÊN QUANG THÁNH KỴ','#fff0b0',P.x,P.y-160,1);
  later(.42,()=>{if(!P)return;for(let i=0;i<5;i++){const x=x0+(P.x-x0)*(i+.5)/5,y=P.y;later(i*.08,()=>{aoe(x,y,80,1.5,{stun:.6,stagM:2});fx('pillar',x,y,{col:'rgba(255,240,180,1)',d:.5,r:34});ring(x,y,80,'#fff0b0')})}
   jHeal(.2);clBc('gr');sparkRise(P.x,P.y,'#fff1c1',24);G.shake=12;sfx('boom')})}});

// ---- cơ chế cốt lõi ----
// kt · Thành Lũy: bị đánh thì tích tầng (tối đa 5), mỗi tầng giảm 5% sát thương nhận vào; đủ 5 thì kỹ năng kế tiếp gây địa chấn, lá chắn và khiêu khích
// kq · Thánh Quang: đòn đánh tích ánh sáng, đầy thì cột sáng phán xét giáng xuống và hồi máu cả đội; trên nửa thanh thì giảm 10% sát thương nhận vào
// kk · Phá Giáp: đòn đánh bóc giáp (tối đa 5 lớp), mỗi lớp kẻ địch chịu thêm 5% sát thương; đủ 5 lớp thì đòn phá giáp
// kl · Lôi Tốc: đòn đánh nạp điện, đầy thì sét đánh 5 kẻ địch quanh mình và hồi năng lượng
MB_HOOK.hit.push((W,f,a,m)=>{
 if(W.kt&&G.t>(m.ktH||0)){m.ktH=G.t+.3;m.kt=Math.min(5,(m.kt||0)+.25);m.ktT=G.t}
 if(W.kq&&G.t>(m.kqH||0)){m.kqH=G.t+.15;m.kq=Math.min(100,(m.kq||0)+10*W.kq);if(m.kq>=100){m.kq=0;const x=f.x,y=f.y;
  later(.05,()=>{aoe(x,y,120,0,{raw:D.atk*2.4*Math.max(1,W.kq),dot:1,mbx:1,stagM:2,stun:.5});fx('pillar',x,y,{col:'rgba(255,240,180,1)',d:.5,r:40});ring(x,y,120,'#fff0b0')});
  jHeal(.06);clBc('sy');callout('THÁNH PHÁN','#fff0b0',x,y-150)}}
 if(W.kk&&!(f.pgI>G.t)&&G.t>(f.pgH||0)){f.pgH=G.t+.15;knPg(f,W.kk);if(f.pg>=5){f.pg=0;f.pgI=G.t+1.5;const x=f.x,y=f.y;
  later(.05,()=>{if(f.dead)return;dmgFoe(f,0,{raw:D.atk*1.8*Math.max(1,W.kk),dot:1,mbx:1,stagM:3,kb:16});fx('slashx',x,y,{d:.3,col:'#fff6c0',r:110});fx('sword',x,y,{d:.5});sparks(x,y-40,'#fff6c0',10)});
  callout('PHÁ GIÁP','#fff6c0',x,y-150);sfx('crit')}}
 if(W.kl&&G.t>(m.klH||0)){m.klH=G.t+.12;m.kl=Math.min(100,(m.kl||0)+9*W.kl);if(m.kl>=100){m.kl=0;const L=jNear(5,300);
  L.forEach((g,i)=>later(i*.06,()=>{if(g.dead)return;knBolt(g.x,g.y,18);dmgFoe(g,0,{raw:D.atk*1.1*Math.max(1,W.kl),dot:1,mbx:1});if(!FOES[g.type].boss&&g.type!=='dummy'){g.stun=Math.max(g.stun||0,.5);g.wind=0}}));
  P.mp=Math.min(D.mp,P.mp+10);callout('LÔI TỐC','#a8f0ff',P.x,P.y-150);sfx('crit')}}});
MB_HOOK.dmg.push((W,f)=>W.kk&&f.pgT>G.t?1+.05*Math.floor(f.pg||0):1);
MB_HOOK.cast.push((W,m)=>{if(!W.kt||(m.kt||0)<5)return;m.kt=0;const x=P.x,y=P.y;
 later(.05,()=>{aoe(x,y,200,0,{raw:D.atk*2.2*Math.max(1,W.kt),dot:1,mbx:1,stun:1.2,kb:30,stagM:2});fx('crack',x,y,{d:1,r:140});dustRing(x,y);ring(x,y,200,'#d0a060')});
 P.shield=Math.max(P.shield||0,Math.round(D.hp*.12*W.kt));for(const f of G.foes)if(!f.dead&&f.type!=='dummy'&&Dd(f,P)<300)f.aggro=4;
 G.shake=Math.max(G.shake,10);callout('THÀNH LŨY CHẤN','#e0b070',P.x,P.y-150);sfx('boom')});
MB_HOOK.hurt.push((W,dmg)=>{const m=mbS();
 if(W.kt){if(dmg>0&&G.t>(m.ktH2||0)){m.ktH2=G.t+.35;m.kt=Math.min(5,(m.kt||0)+1);m.ktT=G.t}dmg*=1-.05*Math.floor(m.kt||0)*Math.min(1,W.kt)}
 if(W.kq&&(m.kq||0)>=50)dmg*=1-.1*Math.min(1,W.kq);return dmg});
MB_HOOK.upd.push((dt,J,W,m)=>{if(W.kt&&(m.kt||0)>0&&G.t>(m.ktT||0)+6)m.kt=Math.max(0,m.kt-dt*.5)});
// Thiết Bích (chặn và phản đòn) và Sơn Hà (giảm sát thương) dùng cho mọi nhánh có kỹ năng này
const _hurtKN=hurtP;hurtP=function(dmg,src){if(G&&P&&!P.dead){
 if(G.knPar>G.t){if(G.t>(G.knParC||0)){G.knParC=G.t+.3;G.knParN=(G.knParN||0)+1;const x=P.x+P.face*60;aoe(x,P.y,150,1.6,{kb:30,stagM:2});fx('slashx',x,P.y,{d:.3,face:P.face,col:'#fff6c0',r:150});
  sparks(P.x,P.y-40,'#fff6c0',10);callout('PHẢN KÍCH','#fff6c0',P.x,P.y-140);sfx('crit')}return}
 if(G.knFort>G.t)dmg*=.6}return _hurtKN(dmg,src)};
Object.assign(MB_BAR,{
 kt:m=>[Math.floor(m.kt||0)/5,'Thành Lũy '+Math.floor(m.kt||0)+'/5'+((m.kt||0)>=5?' ✦':'')],
 kq:m=>[(m.kq||0)/100,'Thánh Quang '+Math.round(m.kq||0)+'%'],
 kk:()=>{let b=0;for(const f of G.foes)if(!f.dead&&f.pgT>G.t)b=Math.max(b,f.pg||0);return[b/5,'Phá Giáp '+Math.floor(b)+'/5']},
 kl:m=>[(m.kl||0)/100,'Lôi Tốc '+Math.round(m.kl||0)+'%']});

// ---- nguyên tố Hiệp Sĩ + dung hợp ----
Object.assign(MB_EL,{kguard:'tho',kcrus:'quang',kkim:'kim',kloi:'loi'});
EL_POOL.knight=['quang','kim','tho','loi'];
Object.assign(MB_PAIR,{
 'kim+quang':{cls:'knight',n:'Thánh Kiếm Kỵ Sĩ',sk:'Thánh Kim Phán Kiếm',d:'Kiếm thép cắm quanh mục tiêu phá giáp, rồi ánh sáng giáng xuống theo kiếm',a:'kim',b:'quang'},
 'quang+tho':{cls:'knight',n:'Thánh Thành Kỵ Sĩ',sk:'Thánh Địa Kết Giới',d:'Mặt đất nứt làm choáng kẻ địch, rồi thánh quang bừng lên tiếp sức cả đội',a:'tho',b:'quang'},
 'loi+quang':{cls:'knight',n:'Thiên Phạt Kỵ Sĩ',sk:'Thiên Lôi Thánh Phạt',d:'Sét đánh xuống làm tê liệt, rồi cột thánh quang phán xét cả vùng',a:'loi',b:'quang'},
 'kim+tho':{cls:'knight',n:'Thiết Sơn Kỵ Sĩ',sk:'Thiết Sơn Phá',d:'Núi đá trồi lên choáng kẻ địch, rồi kiếm thép chém xuyên giáp',a:'tho',b:'kim'}});
for(const k of ['kim+quang','quang+tho','loi+quang','kim+tho'])mbPairMake(k);
// cặp Kim + Lôi đã có ở Pháp sư: Hiệp Sĩ mang tên riêng
{const Q=MB_PAIR['kim+loi'],n0=Q.n;Object.defineProperty(Q,'n',{get:()=>jBase()==='knight'?'Lôi Kim Kỵ Sĩ':n0,configurable:true})}
// cặp chỉ dành cho một nghề thì nghề khác không ghép được
{const _nx=mbNext;mbNext=function(L){return _nx(L).filter(y=>L.some(x=>{const Q=MB_PAIR[mbPK(x,y)];return Q&&(!Q.cls||[].concat(Q.cls).includes(jBase()))}))}}
for(const [k,n] of [['kim+quang+tho','Thánh Thiết Thành Vương'],['kim+loi+quang','Thiên Lôi Thánh Kiếm Vương'],['kim+loi+tho','Lôi Sơn Thiết Kỵ Vương'],['loi+quang+tho','Thiên Địa Thánh Kỵ Tôn']]){
 const n0=MB_TRI[k];Object.defineProperty(MB_TRI,k,{get:()=>jBase()==='knight'?n:n0,enumerable:true,configurable:true})}

// ---- tối thượng biến hình theo Đạo Thiên Mệnh ----
if(typeof UF!=='undefined'){Object.assign(UF,{
 sonha:{motif:'axe',col:'#d0a060',c2:'#fff0c0',names:['Sơn Hà Phá Địa','Sơn Hà Bất Động','Lạc Thạch Thành Vũ']},
 thienquang:{motif:'sword',col:'#ffd27a',c2:'#ffffff',names:['Thiên Quang Đoạn Ác','Thiên Quang Hộ Trận','Thánh Quang Thiên Vũ']},
 thienkim:{motif:'sword',col:'#e8e0b0',c2:'#ffffff',names:['Thiên Kim Đoạn Thiên','Thiết Bích Kiếm Trận','Thiên Kim Kiếm Vũ']},
 loiky:{motif:'arrow',col:'#6fd0ff',c2:'#e0f6ff',names:['Lôi Kỵ Phá Trận','Lôi Kỵ Hộ Thân','Thiên Lôi Thương Vũ']}});
 for(const u of ['sonha','thienquang','thienkim','loiky'])UF_TM.forEach((tm,i)=>{const id=ufId(u,tm),B=SKILLS[u];
  SKILLS[id]={...B,n:UF[u].names[i],ult:1,uf:{u,tm},get d(){return ufDesc[tm](ufG())}};SK[id]=()=>ufCast(u,tm);
  Object.defineProperty(SKMUL,id,{get:()=>tm==='pha'?[0,7.5,9.75,12][ufG()]:tm==='bat'?.9:1.6,configurable:true})})}

// ---- lời đồn nghề ẩn ----
MB_RUM.knight=`<div class="mbrum"><b>LỜI ĐỒN · NGHỀ ẨN CỦA HIỆP SĨ</b>
 <p>✦ <b>Kiếm Thánh</b> và <b>Long Kỵ Sĩ</b>: đã có, rẽ ra ở cấp 50.</p>
 <p>? <b>Hắc Kỵ Sĩ</b>: "Lời thề bị phá vỡ ở Thánh Điện vẫn còn vang trong bộ giáp bỏ lại."</p>
 <p>? <b>Thần Thuẫn</b>: "Chiếc khiên chưa từng bị xuyên thủng nằm dưới đáy Hồ Gương."</p></div>`;

// ---- Chân Danh và ngoại hình cho 2 nhánh mới ----
if(typeof CDJ!=='undefined'&&typeof CD_MT!=='undefined'){
 const mk=(k,m,n,ico,d,alt)=>{const T=CD_MT[m];CDJ[k]={br:k,m,n,ico,role:T.role,col:JOBS[k].col,col2:m==='meteor'?JOBS[k].col:undefined,s5:T.s5,d,core:T.core,ms:T.ms};
  alt.forEach(([m2,n2,i2],i)=>{const T2=CD_MT[m2];CDJ[k+'#'+(i+2)]={br:k,m:m2,n:n2,ico:i2,role:T2.role,col:T2.col,col2:m2==='meteor'?T2.col:undefined,s5:T2.s5,d:T2.d,core:T2.core,ms:T2.ms}})};
 mk('kkim','rage','Thiết Kiếm Phá Quân','⚔','Chân Danh rèn vào lưỡi kiếm. Càng chém lâu, kiếm càng nặng, giáp nào cũng vỡ.',[['shield','Thiết Bích Kim Thành','⛨'],['shadow','Kim Ảnh Truy Phong','◐']]);
 mk('kloi','star','Thiên Lôi Kỵ Ấn','⚡','Chân Danh hóa thành tia sét theo vó ngựa. Mỗi lần xung phong, trời đáp lại bằng sấm.',[['wave','Lôi Triều Thiết Kỵ','≋'],['rage','Lôi Nộ Phá Trận','✹']])}
if(typeof JLOOK!=='undefined')Object.assign(JLOOK,{
 kkim:{p:{body:'#b8b8c0',body2:'#80808c',pad:'#e8e0b0',arm:'#a0a0aa',trim:'#fff6c0',leg:'#4a4a54'},cape:'#6a6a78',hd:'plume',hc:'#fff6c0',bk:'sheath'},
 kloi:{p:{body:'#2a4a7a',body2:'#1a3056',pad:'#6fd0ff',arm:'#3a5a8a',trim:'#bfe8ff',leg:'#182a48'},cape:'#1e3a6a',hd:'sparks',hc:'#6fd0ff',bk:'blades'}});

// ---- bản cũ: Hiệp Sĩ đã có chức Bậc II được đổi nhánh miễn phí một lần ----
function knMig(){if(!S||S.knMig)return;S.knMig=1;const t2=jT2();if(t2==='kguard'||t2==='kcrus'){if(!S.mbRe){S.mbRe=1;S.mbReK=t2}
 later(2.4,()=>ui.sys('<span class="enc">▓▓ Chức nghiệp đa nhánh ▓▓</span><br><b>Hiệp Sĩ có 4 nhánh</b>','Thêm Thiết Kiếm Kỵ Sĩ (Kim) và Lôi Kỵ Sĩ (Lôi). Hệ Thống (C) → Chuyển Chức để đổi nhánh một lần miễn phí.','secret'))}save()}
const _bpKN=beginPlay;beginPlay=function(){const r=_bpKN.apply(this,arguments);try{knMig()}catch(e){}return r};
