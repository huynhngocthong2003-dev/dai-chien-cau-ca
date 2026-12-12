'use strict';
// ================= CHỨC NGHIỆP ĐA NHÁNH · CUNG THỦ =================
// 4 nhánh, mỗi nhánh một nguyên tố gốc:
//   Thợ Săn Hoang Dã (ranger) · Bẫy, khống chế  · Mộc  · cốt lõi Dây Leo
//   Thần Xạ (sniper)          · Một phát chí tử · Băng · cốt lõi Hàn Tâm
//   Phong Ảnh Xạ Thủ (phongxa)· Cơ động, bắn nhanh · Phong · cốt lõi Phong Tốc
//   Lôi Tiễn Thủ (loicung)    · Lan truyền sét  · Lôi  · cốt lõi Lôi Tiễn
// Hai chức cũ giữ nguyên mã, không mất tiến trình. Mộc và Lôi không ghép trực tiếp (sét thiêu rừng).
const AR_KEYS=['ranger','sniper','phongxa','loicung'];

Object.assign(JOBS,{
 phongxa:{base:'archer',n:'Phong Ảnh Xạ Thủ',role:'Cơ động · Bắn nhanh',col:'#7af0c8',rep:[1,'phongtien'],st:{spd:.12,atkP:.06,cdr:.06},
  sd:'+12% tốc chạy, +6% sát thương, +6% giảm hồi chiêu. Cốt lõi Phong Tốc. Điểm yếu: từng mũi tên nhẹ',
  d:'Mũi tên cưỡi gió. Mỗi phát trúng nạp Phong Tốc, đầy thì một quạt lưỡi gió xé toạc hàng địch.',
  req:s=>(s.ek||0)>=10,rq:'Hạ 10 quái Tinh anh.',core:'ph',ult:'cuongphong',aw:'Cuồng Phong Tiễn Thần'},
 loicung:{base:'archer',n:'Lôi Tiễn Thủ',role:'Tầm xa · Sét lan',col:'#6fd0ff',rep:[0,'loitien'],st:{atkP:.08,crit:.04,mpP:.08},
  sd:'+8% sát thương, +4% chí mạng, +8% năng lượng. Cốt lõi Lôi Tiễn. Điểm yếu: yếu khi đánh một mục tiêu',
  d:'Dây cung căng sấm. Cứ bốn mũi tên trúng đích thì sét bật ra, lan sang ba kẻ địch gần nhất.',
  req:s=>(s.kills||0)>=300,rq:'Hạ tổng cộng 300 quái vật.',core:'ct',ult:'loithan',aw:'Thiên Lôi Tiễn Thần'}});
Object.assign(JOBS.ranger,{role:'Bẫy · Khống chế, rừng xanh',
 sd:'+15% tốc chạy, +6% chí mạng. Cốt lõi Dây Leo. Điểm yếu: sát thương chậm',
 d:'Con của rừng. Mỗi đòn quấn một vòng dây leo, đủ ba vòng thì rễ cây trói chặt con mồi và tiếp sức cho bạn.',core:'cm',ult:'vanmoc',aw:'Vạn Mộc Liệp Thần'});
Object.assign(JOBS.sniper,{role:'Một phát · Băng giá',
 sd:'+35% sát thương chí mạng, +5% sát thương. Cốt lõi Hàn Tâm. Điểm yếu: chậm, cần đứng xa',
 d:'Mũi tên lạnh như tâm người bắn. Mỗi phát phủ hàn khí, kẻ bị đóng băng chịu đòn nặng hơn hẳn.',core:'cb',ult:'hanbang',aw:'Hàn Băng Thần Xạ'});
JUP.phongxa='phongbao';JUP.loicung='loivong';
for(const k of ['phongxa','loicung']){const J=JOBS[k];J.skills=CLASSES.archer.skills.slice();J.skills[J.rep[0]]=J.rep[1];J.up=[1-J.rep[0],JUP[k]];
 if(!J.rq0){const r=J.req;J.rq0=J.rq;J.req=s=>s.lv>=JT2_LV&&r(s)}}

// ---- kỹ năng ----
Object.assign(SKILLS,{
 phongtien:{n:'Phong Tiễn Liên Châu',mp:10,cd:3.5,ico:['dash','#7af0c8'],d:'Bắn liền ba mũi tên gió: mỗi mũi 120% sát thương, xuyên 2 kẻ địch. Lướt lùi nhẹ sau phát cuối.'},
 phongbao:{n:'Phong Bạo Luân',mp:16,cd:9,ico:['storm','#7af0c8'],d:'Thả một cơn lốc phía trước 2 giây: hút quái lại gần tâm, mỗi nhịp 50% sát thương.'},
 cuongphong:{n:'Cuồng Phong Vạn Tiễn',ult:1,cd:2,ico:['meteor','#a8ffe0'],d:'Tối thượng. Một cơn lốc khổng lồ 300% sát thương xuyên mọi kẻ địch, kèm năm đợt mưa tên gió, mỗi mũi 100%. Bất tử khi bắn.'},
 loitien:{n:'Lôi Quang Tiễn',mp:12,cd:4,ico:['storm','#6fd0ff'],d:'Một mũi tên sấm xuyên cả hàng: 220% sát thương, mỗi kẻ trúng bị sét đánh thêm 60% và choáng 0,4 giây.'},
 loivong:{n:'Lôi Võng Tiễn',mp:16,cd:8,ico:['shock','#6fd0ff'],d:'Mũi tên nổ thành lưới sét khi trúng: lan qua 5 kẻ địch gần, mỗi tia 80% sát thương, choáng 1 giây.'},
 loithan:{n:'Thiên Lôi Tiễn Vũ',ult:1,cd:2,ico:['meteor','#a8f0ff'],d:'Tối thượng. Mười hai mũi tên sét giáng từ trời xuống kẻ địch gần, mỗi mũi 120%, rồi một cột thiên lôi 300% tại cụm đông nhất.'},
 vanmoc:{n:'Vạn Mộc Liệp Trận',ult:1,cd:2,ico:['holy','#9dff7a'],d:'Tối thượng. Ba vòng rễ cây lan ra từ chỗ bạn, mỗi vòng 240% sát thương và trói chân 2 giây. Hồi 15% máu.'},
 hanbang:{n:'Hàn Băng Diệt Tiễn',ult:1,cd:2,ico:['frost','#bff0ff'],d:'Tối thượng. Một mũi tên băng khổng lồ 500% sát thương xuyên mọi kẻ địch, phủ 3 lớp Hàn Khí. Cuối đường nổ băng 200%.'}});
Object.assign(SKMUL,{phongtien:1.2,phongbao:.5,cuongphong:3,loitien:2.2,loivong:.8,loithan:3,vanmoc:2.4,hanbang:5});

// mũi tên có hiệu ứng riêng mỗi lần trúng (mượn cơ chế nổ của đạn)
function arShot(o,on){shoot(o);const p=G.proj[G.proj.length-1];if(p){p.explode={r:0,mul:0};p.arOn=on;p.arN=0}return p}
const _exAR=explode;explode=function(p){if(p&&p.arOn){if(p.hits.size>p.arN){p.arN=p.hits.size;p.arOn(p,0)}else if(p.life<=0)p.arOn(p,1);return}return _exAR(p)};
function arPull(x,y,r,s){for(const f of G.foes){if(f.dead||f.type==='dummy'||FOES[f.type].boss||Dd(f,{x,y})>r+f.r)continue;f.x+=(x-f.x)*s;f.y+=(y-f.y)*s*.6}}
const arBolt=(x,y,r=16)=>{fx('pillar',x,y,{col:'rgba(140,210,255,1)',d:.3,r});sparks(x,y-40,'#bfe8ff',6)};
function arChain(f0,n,mul,stun,R=320){const L=G.foes.filter(g=>g!==f0&&!g.dead&&g.type!=='dummy'&&Dd(g,f0)<R).sort((a,b)=>Dd(a,f0)-Dd(b,f0)).slice(0,n);
 L.forEach((g,i)=>later(i*.06,()=>{if(g.dead)return;arBolt(g.x,g.y,14);dmgFoe(g,0,{raw:D.atk*mul,dot:1,mbx:1});if(stun&&!FOES[g.type].boss){g.stun=Math.max(g.stun||0,stun);g.wind=0}}));return L.length}
Object.assign(SK,{
 phongtien(){pose('thrust',.42,.12,()=>{for(let i=0;i<3;i++)later(i*.09,()=>{if(!P||P.dead)return;shoot({k:'wind',mul:1.2,pierce:2,spd:1150,vy:(i-1)*30});sfx('hit')});
  later(.28,()=>{if(P&&!P.dead){P.dodge={t:0,dur:.18,vx:-P.face*520,vy:0,dash:new Set(),mul:0};P.inv=Math.max(P.inv||0,.2)}})})},
 phongbao(){pose('raise',.4,.15,()=>{const x=knArena(P.x+P.face*220),y=P.y;ring(x,y,160,'#7af0c8');sfx('cast');
  for(let i=0;i<8;i++)later(i*.25,()=>{if(!G)return;arPull(x,y,240,.22);aoe(x,y,150,.5,{});ring(x,y,150-i*8,'#a8ffe0');sparks(x+rand(-60,60),y-40,'#d8fff0',6);if(i%2===0)sfx('hit')})})},
 cuongphong(){P.inv=1.6;pose('thrust',1,.4,()=>{callout('CUỒNG PHONG VẠN TIỄN','#a8ffe0',P.x,P.y-160,1);sfx('ult');
  shoot({k:'gale',mul:3,pierce:99,spd:700,r:40,life:1.4});
  for(let w=0;w<5;w++)later(.12+w*.2,()=>{if(!P||P.dead)return;for(let k=-3;k<=3;k++)shoot({k:'wind',mul:1,pierce:2,spd:1100,vy:k*70});G.shake=Math.max(G.shake,6);sfx('crit')})})},
 loitien(){pose('thrust',.5,.25,()=>{arShot({k:'storm',mul:2.2,pierce:99,spd:1400,r:16,life:.8},(p,end)=>{if(end)return;const f=[...p.hits].pop();if(!f||f.dead)return;
   arBolt(f.x,f.y,16);dmgFoe(f,0,{raw:D.atk*.6,dot:1,mbx:1});if(!FOES[f.type].boss){f.stun=Math.max(f.stun||0,.4);f.wind=0}});G.shake=5;sfx('crit')})},
 loivong(){pose('thrust',.45,.2,()=>{arShot({k:'arrow',mul:.8,pierce:0,spd:1100,life:1},(p,end)=>{if(p.arD)return;p.arD=1;const x=p.x,y=p.y,f=end?null:[...p.hits].pop();
   ring(x,y,180,'#6fd0ff');fx('boom',x,y,{r:90,col:'#8fd0ff',d:.3});const src=f||{x,y};
   if(f&&!f.dead){arBolt(f.x,f.y,18);if(!FOES[f.type].boss){f.stun=Math.max(f.stun||0,1);f.wind=0}}
   arChain(src,5,.8,1,260);sfx('crit')});sfx('hit')})},
 loithan(){P.inv=1.4;pose('raise',.9,.35,()=>{callout('THIÊN LÔI TIỄN VŨ','#a8f0ff',P.x,P.y-160,1);sfx('ult');
  for(let i=0;i<12;i++)later(.1+i*.1,()=>{if(!P||P.dead)return;const L=jNear(6,640);const f=L.length?L[i%L.length]:null;const x=f?f.x+rand(-14,14):P.x+P.face*rand(100,500),y=f?f.y:clamp(P.y+rand(-80,80),TOP,BOT);
   arBolt(x,y,18);aoe(x,y,60,1.2,{stun:.3});if(i%3===0)sfx('crit')});
  later(1.45,()=>{if(!P||P.dead)return;const f=jNear(1,640)[0],x=f?f.x:P.x+P.face*240,y=f?f.y:P.y;aoe(x,y,200,3,{stun:1,stagM:3,kb:24});
   fx('pillar',x,y,{col:'rgba(160,230,255,1)',d:.6,r:60});ring(x,y,200,'#a8f0ff');for(let j=0;j<6;j++){const a=j/6*6.28;arBolt(x+Math.cos(a)*120,y+Math.sin(a)*40,20)}G.shake=16;sfx('boom')})})},
 vanmoc(){P.inv=1.2;pose('slam',.8,.35,()=>{callout('VẠN MỘC LIỆP TRẬN','#c8ffb0',P.x,P.y-160,1);sfx('ult');jHeal(.15);sparkRise(P.x,P.y,'#c8ffb0',20);
  for(let w=0;w<3;w++)later(w*.3,()=>{if(!P)return;const r=170+w*90;aoe(P.x,P.y,r,2.4,{stun:2,stagM:2});ring(P.x,P.y,r,'#6ad060');
   for(let i=0;i<8;i++){const a=i/8*6.28+w*.4;fx('spike',P.x+Math.cos(a)*r*.75,P.y+Math.sin(a)*r*.28,{d:.9,r:40,col:'#6ad060'})}G.shake=Math.max(G.shake,10);sfx('boom')})})},
 hanbang(){P.inv=1;pose('thrust',.9,.5,()=>{P.critNext=1;callout('HÀN BĂNG DIỆT TIỄN','#dff8ff',P.x,P.y-160,1);sfx('ult');
  arShot({k:'storm',mul:5,pierce:99,spd:1300,r:28,life:.9},(p,end)=>{if(!end){const f=[...p.hits].pop();if(f)mbChill(f,3);return}
   aoe(p.x,p.y,180,2,{frz:1.2});fx('ice',p.x,p.y,{d:1,r:180});ring(p.x,p.y,180,'#bff0ff');G.shake=Math.max(G.shake,12);sfx('boom')});G.shake=10})}});

// ---- cơ chế cốt lõi ----
// cm · Dây Leo: đòn đánh quấn dây (tối đa 3 vòng); đủ 3 thì rễ trói chân 1,2 giây (trùm bị khựng), hồi 2% máu
// cb · Hàn Tâm: đòn đánh phủ Hàn Khí; kẻ bị đóng băng chịu thêm 30%, mỗi lớp Hàn Khí thêm 5%
// ph · Phong Tốc: đòn đánh nạp gió, đầy thì quạt 5 lưỡi gió xuyên hàng
// ct · Lôi Tiễn: cứ 4 đòn trúng thì sét lan sang 3 kẻ địch gần
MB_HOOK.hit.push((W,f,a,m)=>{
 if(W.cm&&!(f.vineI>G.t)&&G.t>(f.vineH||0)){f.vineH=G.t+.15;f.vine=Math.min(3,(f.vine||0)+W.cm);f.vineT=G.t+5;if(f.vine>=3){f.vine=0;f.vineI=G.t+3;const x=f.x,y=f.y;
  later(.05,()=>{if(f.dead)return;dmgFoe(f,0,{raw:D.atk*1*Math.max(1,W.cm),dot:1,mbx:1,stagM:2});if(!FOES[f.type].boss&&f.type!=='dummy'){f.stun=Math.max(f.stun||0,1.2);f.wind=0;f.lunge=0}
   for(let i=0;i<4;i++)fx('spike',x+rand(-30,30),y+rand(-10,10),{d:.8,r:36,col:'#6ad060'});ring(x,y,60,'#9dff7a')});
  if(P.hp<D.hp)P.hp=Math.min(D.hp,P.hp+D.hp*.02*Math.min(1,W.cm));callout('DÂY LEO','#9dff7a',x,y-150)}}
 if(W.cb)mbChill(f,.5*W.cb);
 if(W.ph&&G.t>(m.phH||0)&&!(m.phL>G.t)){m.phH=G.t+.1;m.ph=Math.min(100,(m.ph||0)+8*W.ph);if(m.ph>=100){m.ph=0;m.phL=G.t+1;
  for(let k=-2;k<=2;k++)shoot({k:'wind',mul:.8*Math.max(1,W.ph),pierce:3,spd:1050,vy:k*90});callout('PHONG TỐC','#a8ffe0',P.x,P.y-150);sfx('crit')}}
 if(W.ct&&G.t>(m.ctH||0)){m.ctH=G.t+.08;m.ct=(m.ct||0)+1;if(m.ct>=4){m.ct=0;arBolt(f.x,f.y,16);arChain(f,3,.9*Math.max(1,W.ct),.3);sfx('crit')}}});
MB_HOOK.dmg.push((W,f)=>{if(!W.cb)return 1;const s=Math.min(1,W.cb);if(f.frz>0)return 1+.3*s;return f.chT>G.t?1+.05*(f.ch||0)*s:1});
MB_HOOK.upd.push((dt,J,W,m)=>{if(W.ph&&(m.ph||0)>0&&G.t>(m.phH||0)+5)m.ph=Math.max(0,m.ph-dt*10)});
Object.assign(MB_BAR,{
 cm:()=>{let b=0;for(const f of G.foes)if(!f.dead&&f.vineT>G.t)b=Math.max(b,f.vine||0);return[b/3,'Dây Leo '+Math.floor(b)+'/3']},
 cb:()=>{let b=0,z=0;for(const f of G.foes)if(!f.dead){if(f.frz>0)z=1;if(f.chT>G.t)b=Math.max(b,f.ch||0)}return[z?1:b/5,z?'Hàn Tâm · Đóng băng ✦':'Hàn Tâm '+Math.floor(b)+'/5']},
 ph:m=>[(m.ph||0)/100,'Phong Tốc '+Math.round(m.ph||0)+'%'],
 ct:m=>[(m.ct||0)/4,'Lôi Tiễn '+(m.ct||0)+'/4']});

// ---- nguyên tố Cung Thủ + dung hợp ----
Object.assign(MB_EL,{ranger:'moc',sniper:'bang',phongxa:'phong',loicung:'loi'});
Object.assign(EL_CORE,{phong:'ph',bang:'bang'});
EL_POOL.archer=['phong','moc','bang','loi'];
Object.assign(EL_N,{phong:{n:'Phong',col:'#7af0c8'},bang:{n:'Băng',col:'#bff0ff'}});
Object.assign(EL_CD,{phong:'Phong Tốc: đòn đánh nạp gió, đầy thì quạt lưỡi gió xuyên hàng địch',bang:'Hàn Khí: phủ lớp băng, đủ 5 lớp thì đóng băng (trùm bị phá giáp)'});
Object.assign(EL_ICO,{phong:'dash',bang:'frost'});
Object.assign(EL_FX,{
 phong:{a(x,y,r){arPull(x,y,r+80,.5);aoe(x,y,r,.4,{stun:.5});ring(x,y,r,'#7af0c8');sparks(x,y-40,'#d8fff0',10)},b(x,y,r,m){aoe(x,y,r,m,{kb:44});ring(x,y,r,'#a8ffe0');ring(x,y,r*.6,'#d8fff0');fx('boom',x,y,{r,col:'#7af0c8',d:.4})}},
 bang:EL_FX.thuy});
Object.assign(MB_PAIR,{
 'moc+phong':{cls:'archer',n:'Phong Lâm Xạ Thủ',sk:'Phong Diệp Loạn Tiễn',d:'Rễ cây trói chân kẻ địch, rồi cơn lốc lá cuốn tung cả bầy',a:'moc',b:'phong'},
 'bang+phong':{cls:'archer',n:'Băng Phong Xạ Thủ',sk:'Hàn Phong Bão Tuyết',d:'Bão tuyết đóng băng vùng phía trước, rồi gió lạnh thổi tung mọi thứ',a:'bang',b:'phong'},
 'loi+phong':{cls:'archer',n:'Phong Lôi Xạ Thủ',sk:'Phong Lôi Tiễn Bạo',d:'Cơn lốc gom kẻ địch lại một chỗ, rồi sét giáng xuống lan qua cả bầy',a:'phong',b:'loi'},
 'bang+loi':{cls:'archer',n:'Băng Lôi Xạ Thủ',sk:'Băng Lôi Liệt Tiễn',d:'Mưa băng phủ Hàn Khí, rồi sét đánh vỡ lớp băng',a:'bang',b:'loi'},
 'bang+moc':{cls:'archer',n:'Hàn Lâm Xạ Thủ',sk:'Băng Mộc Hàn Lâm',d:'Rễ cây trói chân, rồi cả khu rừng đóng băng',a:'moc',b:'bang'}});
for(const k of ['moc+phong','bang+phong','loi+phong','bang+loi','bang+moc'])mbPairMake(k);
Object.assign(MB_TRI,{'bang+moc+phong':'Tứ Quý Thiên Xạ','loi+moc+phong':'Phong Lôi Lâm Thần','bang+loi+moc':'Hàn Lôi Lâm Xạ Tôn','bang+loi+phong':'Bão Tuyết Lôi Tiễn Thần'});

// ---- tối thượng biến hình theo Đạo Thiên Mệnh ----
if(typeof UF!=='undefined'){Object.assign(UF,{
 vanmoc:{motif:'flame',col:'#6ad060',c2:'#e0ffd0',names:['Vạn Mộc Phá Địa','Vạn Mộc Kết Giới','Vạn Diệp Thiên Vũ']},
 hanbang:{motif:'arrow',col:'#bff0ff',c2:'#ffffff',names:['Hàn Băng Đoạn Thiên','Hàn Băng Kết Giới','Vạn Băng Tiễn Vũ']},
 cuongphong:{motif:'arrow',col:'#7af0c8',c2:'#ffffff',names:['Cuồng Phong Phá Trận','Phong Bích Hộ Thân','Cuồng Phong Tiễn Vũ']},
 loithan:{motif:'arrow',col:'#6fd0ff',c2:'#e0f6ff',names:['Thiên Lôi Phá Thiên','Lôi Võng Hộ Thân','Thiên Lôi Tiễn Vũ']}});
 for(const u of ['vanmoc','hanbang','cuongphong','loithan'])UF_TM.forEach((tm,i)=>{const id=ufId(u,tm),B=SKILLS[u];
  SKILLS[id]={...B,n:UF[u].names[i],ult:1,uf:{u,tm},get d(){return ufDesc[tm](ufG())}};SK[id]=()=>ufCast(u,tm);
  Object.defineProperty(SKMUL,id,{get:()=>tm==='pha'?[0,7.5,9.75,12][ufG()]:tm==='bat'?.9:1.6,configurable:true})})}

// ---- lời đồn nghề ẩn ----
MB_RUM.archer=`<div class="mbrum"><b>LỜI ĐỒN · NGHỀ ẨN CỦA CUNG THỦ</b>
 <p>✦ <b>Phong Linh Sứ</b>: đã có, ẩn sau những ngọn gió.</p>
 <p>? <b>Tinh Xạ Thủ</b>: "Mũi tên bắn lên đỉnh Tháp Sao chưa từng rơi xuống."</p>
 <p>? <b>Thú Vương</b>: "Con sói trắng ở Rừng Sương chỉ đi theo người không mang bẫy."</p></div>`;

// ---- Chân Danh và ngoại hình cho 2 nhánh mới ----
if(typeof CDJ!=='undefined'&&typeof CD_MT!=='undefined'){
 const mk=(k,m,n,ico,d,alt)=>{const T=CD_MT[m];CDJ[k]={br:k,m,n,ico,role:T.role,col:JOBS[k].col,col2:m==='meteor'?JOBS[k].col:undefined,s5:T.s5,d,core:T.core,ms:T.ms};
  alt.forEach(([m2,n2,i2],i)=>{const T2=CD_MT[m2];CDJ[k+'#'+(i+2)]={br:k,m:m2,n:n2,ico:i2,role:T2.role,col:T2.col,col2:m2==='meteor'?T2.col:undefined,s5:T2.s5,d:T2.d,core:T2.core,ms:T2.ms}})};
 mk('phongxa','shadow','Phong Ảnh Vô Tung','≈','Chân Danh hóa vào gió. Không ai thấy người bắn, chỉ nghe tiếng tên rít qua.',[['wave','Phong Triều Liên Tiễn','≋'],['star','Thiên Phong Tinh Tiễn','✶']]);
 mk('loicung','star','Lôi Tinh Tiễn Ấn','⚡','Chân Danh khắc lên dây cung. Mỗi lần buông tay, trời đáp lại bằng sấm.',[['meteor','Lôi Tinh Trụy Thiên','☄'],['rage','Lôi Nộ Liên Tiễn','✹']])}
if(typeof JLOOK!=='undefined'){Object.assign(JLOOK,{
 phongxa:{p:{body:'#3a8a74',body2:'#24604e',pad:'#7af0c8',trim:'#d8fff0',leg:'#1e3e34'},cape:'#2a6a5a',scarf:'#7af0c8',hd:'leafband',hc:'#a8ffe0',bk:'windring'},
 loicung:{p:{body:'#2a4a7a',body2:'#1a3056',pad:'#6fd0ff',trim:'#bfe8ff',leg:'#182a48'},cape:'#1e3a6a',scarf:'#6fd0ff',hd:'sparks',hc:'#6fd0ff',bk:'blades'}});
 // Thần Xạ mang sắc băng
 if(JLOOK.sniper)Object.assign(JLOOK.sniper.p,{trim:'#bff0ff'}),JLOOK.sniper.hc='#bff0ff'}
if(JOBS.sniper)JOBS.sniper.col='#bff0ff';

// ---- bản cũ: Cung Thủ đã có chức Bậc II được đổi nhánh miễn phí một lần ----
function arMig(){if(!S||S.arMig)return;S.arMig=1;const t2=jT2();if(t2==='ranger'||t2==='sniper'){if(!S.mbRe){S.mbRe=1;S.mbReK=t2}
 later(2.4,()=>ui.sys('<span class="enc">▓▓ Chức nghiệp đa nhánh ▓▓</span><br><b>Cung Thủ có 4 nhánh</b>','Thêm Phong Ảnh Xạ Thủ (Phong) và Lôi Tiễn Thủ (Lôi). Hệ Thống (C) → Chuyển Chức để đổi nhánh một lần miễn phí.','secret'))}save()}
const _bpAR=beginPlay;beginPlay=function(){const r=_bpAR.apply(this,arguments);try{arMig()}catch(e){}return r};
