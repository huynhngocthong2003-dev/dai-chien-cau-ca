'use strict';
// ================= CHỨC NGHIỆP ẨN =================
// Chỉ nghề gốc phù hợp mới kích hoạt được. Mỗi nhân vật chọn tối đa MỘT chức nghiệp ẩn, không thể hoàn tác.
// - Nghề ẩn trọn vẹn (Kiếm Thánh, Tử Linh Sư, Long Kỵ Sĩ): đổi hẳn nghề, ngoại hình và bộ kỹ năng (HID_FROM trong data.js).
// - Chức nghiệp ẩn theo nghề gốc: giữ ngoại hình và đòn thường, nhận kỹ năng đặc trưng mới + nội tại riêng.
const JOBS={
 kguard:{base:'knight',n:'Hộ Vệ Thành Trì',role:'Phòng thủ · Khiêu chiến',col:'#7fb2ff',rep:[0,'taunt'],st:{hpP:.2,def:.06},sd:'+20% máu tối đa, +6% giảm sát thương',
  d:'Bức tường thép đứng trước mọi người. Kéo quái về phía mình và chịu đòn thay cả đội.',req:s=>s.lv>=20&&!!s.boss2,rq:'Đạt cấp 20 và hạ Kỳ Nhông Dung Nham.'},
 kcrus:{base:'knight',n:'Thập Tự Kỵ Sĩ',role:'Xung phong · Thánh quang',col:'#ffd27a',rep:[1,'crusade'],st:{atkP:.1,crit:.03},sd:'+10% sát thương, +3% chí mạng',
  d:'Kỵ sĩ thề nguyện với ánh sáng. Xông thẳng vào hàng địch, để lại vệt lửa thánh.',req:s=>hxS().g.length>=3,rq:'Tìm 3 Ấn Ký Hừng Đông.'},
 ranger:{base:'archer',n:'Thợ Săn Hoang Dã',role:'Bẫy · Cơ động',col:'#7ad957',rep:[1,'trap'],st:{spd:.15,crit:.06},sd:'+15% tốc chạy, +6% chí mạng',
  d:'Kẻ sống giữa rừng sâu. Rải bẫy nổ rồi rút lui, để con mồi tự lao vào chỗ chết.',req:s=>s.kills>=300,rq:'Hạ tổng cộng 300 quái vật.'},
 sniper:{base:'archer',n:'Thần Xạ',role:'Một phát · Chí mạng',col:'#ffe14d',rep:[0,'snipe'],st:{critdmg:.35,atkP:.05},sd:'+35% sát thương chí mạng, +5% sát thương',
  d:'Chỉ cần một mũi tên. Ngắm thật lâu, bắn một lần, xuyên qua mọi thứ.',req:s=>s.best>=60,rq:'Đạt chuỗi combo 60.'},
 berserk:{base:'barb',n:'Huyết Chiến Sĩ',role:'Hiến máu · Hút máu',col:'#ff2d4a',rep:[1,'bloodrage'],st:{atkP:.12,leech:.04},sd:'+12% sát thương, hút 4% sát thương thành máu',
  d:'Máu của mình hay của địch đều là nhiên liệu. Càng đổ máu càng mạnh.',req:s=>(s.nk||0)>=100,rq:'Hạ 100 quái vật vào ban đêm.'},
 warlord:{base:'barb',n:'Thủ Lĩnh Bộ Tộc',role:'Chiến hống · Bền bỉ',col:'#ffb13d',rep:[0,'warcry'],st:{hpP:.15,def:.08},sd:'+15% máu tối đa, +8% giảm sát thương',
  d:'Tiếng gầm của thủ lĩnh làm quái vật run rẩy và khiến đồng đội đứng dậy.',req:s=>(s.ek||0)>=15,rq:'Hạ 15 quái Tinh anh.'},
 shadow:{base:'rogue',n:'Ảnh Sát',role:'Tàng hình · Né tránh',col:'#8a8aa8',rep:[1,'smoke'],st:{crit:.06,spd:.1,evade:.08},sd:'+6% chí mạng, +10% tốc chạy, 8% né tránh đòn đánh',
  d:'Không ai thấy hắn đến, không ai thấy hắn đi. Chỉ còn làn khói và những kẻ đã ngã.',req:s=>(s.nk||0)>=80,rq:'Hạ 80 quái vật vào ban đêm.'},
 poisoner:{base:'rogue',n:'Độc Sư',role:'Độc tố · Hao mòn',col:'#5dff7a',rep:[0,'plague'],st:{bleed:.35,atkP:.05},sd:'Mỗi đòn gây độc thêm 35%, +5% sát thương',
  d:'Bậc thầy độc dược. Một làn sương xanh là đủ để cả bầy quái gục dần.',req:s=>s.kills>=400,rq:'Hạ tổng cộng 400 quái vật.'},
 tempest:{base:'mage',n:'Lôi Pháp Sư',role:'Sấm sét · Lan truyền',col:'#6fd0ff',rep:[0,'thunder'],st:{cdr:.1,chain:.3},sd:'+10% giảm hồi chiêu, đòn đánh có 30% phóng điện sang kẻ địch gần',
  d:'Pháp sư gọi sấm. Mỗi tia sét nhảy từ kẻ địch này sang kẻ địch khác.',req:s=>s.lv>=25&&!!s.boss3,rq:'Đạt cấp 25 và hạ Bạch Mao Vương.'},
 arcanist:{base:'mage',n:'Huyễn Thuật Sư',role:'Dịch chuyển · Bí thuật',col:'#c8a0ff',rep:[1,'blink'],st:{mpP:.3,cdr:.06,atkP:.06},sd:'+30% năng lượng, +6% giảm hồi chiêu, +6% sát thương',
  d:'Kẻ bẻ cong không gian. Biến mất khỏi chỗ đứng, để lại một vụ nổ bí thuật.',req:s=>hxS().g.length>=3,rq:'Tìm 3 Ấn Ký Hừng Đông.'},
 inquis:{base:'cleric',n:'Phán Quan',role:'Thánh phạt · Tấn công',col:'#ffe48a',rep:[1,'smite'],st:{atkP:.1,crit:.04},sd:'+10% sát thương, +4% chí mạng',
  d:'Tu sĩ cầm luật của ánh sáng. Không hồi máu cho ai, chỉ phán xét.',req:s=>!!s.boss5,rq:'Hạ Vua Bóng Đêm.'},
 warden:{base:'cleric',n:'Hộ Pháp Thánh Vực',role:'Thánh vực · Hồi phục',col:'#fff3c4',rep:[0,'sanct'],st:{hpP:.15,regen:.01},sd:'+15% máu tối đa, tự hồi 1% máu mỗi giây',
  d:'Nơi người này đứng là đất thánh. Đứng trong vòng sáng, vết thương tự lành.',req:s=>(s.titles||[]).includes('keeper'),rq:'Hoàn thành nhiệm vụ hằng ngày một lần (danh hiệu Người Giữ Lời).'}};
for(const k in JOBS){const J=JOBS[k];J.skills=CLASSES[J.base].skills.slice();J.skills[J.rep[0]]=J.rep[1]}

Object.assign(SKILLS,{
 taunt:{n:'Khiêu Chiến',mp:14,cd:7,ico:['shock','#ff7a3d'],d:'Gầm lên thách thức: kéo mọi quái trong tầm về trước mặt, choáng 1,2 giây, rồi dựng Thánh Giáp 3 giây.'},
 crusade:{n:'Thánh Chiến Xung Phong',mp:14,cd:5,ico:['judge','#ffd27a'],d:'Lao thẳng xuyên hàng địch: 180% sát thương chắc chắn chí mạng, cuối đường nổ lửa thánh 120%.'},
 trap:{n:'Bẫy Nổ',mp:12,cd:6,ico:['rain','#7ad957'],d:'Rải 3 bẫy phía trước, nổ sau 1 giây: mỗi bẫy 220% sát thương và choáng 1,6 giây.'},
 snipe:{n:'Phát Bắn Xuyên Tâm',mp:16,cd:6,ico:['storm','#ffe14d'],d:'Ngắm 0,5 giây rồi bắn một mũi tên xuyên mọi kẻ địch: 340% sát thương, chắc chắn chí mạng.'},
 bloodrage:{n:'Huyết Trảm',mp:10,cd:6,ico:['slam','#ff2d4a'],d:'Hiến 10% máu hiện tại, bổ một nhát máu phía trước: 260% sát thương, hồi lại 30% sát thương gây ra.'},
 warcry:{n:'Chiến Hống',mp:16,cd:10,ico:['fury','#ffb13d'],d:'Tiếng gầm choáng quái xung quanh 1,5 giây, hồi 15% máu và nhận khiên bằng 20% máu tối đa.'},
 smoke:{n:'Bom Khói',mp:12,cd:7,ico:['dash','#9a9ab8'],d:'Ném bom khói dưới chân: 80% sát thương, quái mất dấu 1,6 giây, bạn bất tử 1,2 giây.'},
 plague:{n:'Đám Mây Độc',mp:14,cd:6,ico:['venom','#5dff7a'],d:'Thả làn sương độc phía trước: 60% sát thương và gây độc 220% trong 4 giây cho cả bầy.'},
 thunder:{n:'Lôi Kiếp',mp:18,cd:6,ico:['meteor','#6fd0ff'],d:'Gọi 6 tia sét giáng xuống kẻ địch gần nhất: mỗi tia 130% sát thương, choáng 0,5 giây.'},
 blink:{n:'Dịch Chuyển Bí Thuật',mp:12,cd:4,ico:['frost','#c8a0ff'],d:'Biến mất và hiện ra phía trước 260px, để lại vụ nổ bí thuật 160% sát thương ở chỗ cũ.'},
 smite:{n:'Thánh Phạt',mp:14,cd:5,ico:['hammer','#ffe48a'],d:'Ba cột thánh quang lần lượt giáng xuống phía trước: mỗi cột 125% sát thương.'},
 sanct:{n:'Thánh Vực',mp:20,cd:12,ico:['holy','#fff3c4'],d:'Dựng thánh vực 5 giây tại chỗ: mỗi nửa giây gây 40% sát thương lên quái trong vùng và hồi 2% máu nếu bạn đứng trong đó.'}});
Object.assign(SKMUL,{taunt:0,crusade:1.8*1.7,trap:2.2,snipe:3.4*1.7,bloodrage:2.6,warcry:.6,smoke:.8,plague:.6,thunder:1.3,blink:1.6,smite:1.25,sanct:.4});
Object.assign(SK,{
 taunt(){pose('raise',.5,.2,()=>{const tx=P.x+P.face*60;for(const f of G.foes){if(f.dead||f.type==='dummy'||Dd(f,P)>270+f.r)continue;f.aggro=6;if(!FOES[f.type].boss){f.kb=Math.sign(tx-f.x)*Math.min(240,Math.abs(tx-f.x))*6.2;f.stun=Math.max(f.stun,1.2);f.wind=0;f.lunge=0}sparks(f.x,f.y-40,'#ff9a5a',5)}
  P.buffs.aegis=3;ring(P.x,P.y,270,'#ff9a5a');ring(P.x,P.y,90,'#ffe48a');G.shake=8;sfx('boom')})},
 crusade(){P.inv=.45;P.dodge={t:0,dur:.26,vx:P.face*1300,vy:(P.aimT>0?P.aimY||0:0)*700,dash:new Set(),mul:1.8};sfx('dodge');
  later(.27,()=>{ring(P.x,P.y,110,'#ffd27a');aoe(P.x,P.y,110,1.2,{kb:20});fx('pillar',P.x,P.y,{col:'rgba(255,210,120,1)',d:.4,r:30});sparkRise(P.x,P.y,'#ffd27a',12)})},
 trap(){pose('thrust',.35,.1,()=>{for(let i=0;i<3;i++){const x=P.x+P.face*(90+i*80),y=P.y;sparks(x,y-6,'#7ad957',4);tele(x,y,70,1+i*.15,()=>{aoe(x,y,70,2.2,{stun:1.6,kb:12});fx('boom',x,y,{r:70,col:'#9dff7a',d:.45});dustRing(x,y);sfx('boom')},'#7ad957',1)}})},
 snipe(){pose('thrust',.75,.5,()=>{P.critNext=1;shoot({k:'storm',mul:3.4,pierce:99,spd:1500,r:20,life:.8});G.shake=7;sfx('crit')})},
 bloodrage(){const c=Math.round(P.hp*.1);if(c>0){P.hp=Math.max(1,P.hp-c);num(P.x,P.y-86,c,'hurt')}pose('slam',.55,.3,()=>{const x=P.x+P.face*70;let n=0;for(const f of G.foes){if(f.dead||Dd(f,{x,y:P.y})>140+f.r*.6)continue;n+=dmgFoe(f,2.6,{kb:30})||0}
  hitTrees(t=>Dd(t,{x,y:P.y})<150,x);fx('boom',x,P.y,{r:140,col:'#ff3a3a',d:.5});ring(x,P.y,140,'#ff4a4a');G.shake=10;sfx('boom');const h=Math.round(Math.min(D.hp*.3,n*.3));if(h>0){P.hp=Math.min(D.hp,P.hp+h);num(P.x,P.y-96,'+'+h,'heal')}})},
 warcry(){pose('raise',.55,.22,()=>{aoe(P.x,P.y,220,.6,{stun:1.5,kb:30});ring(P.x,P.y,220,'#ffb13d');ring(P.x,P.y,150,'#ffffff');const h=Math.round(D.hp*.15);P.hp=Math.min(D.hp,P.hp+h);num(P.x,P.y-96,'+'+h,'heal');P.shield=Math.round(D.hp*.2);G.shake=10;sfx('ult')})},
 smoke(){pose('thrust',.3,.1,()=>{aoe(P.x,P.y,140,.8,{stun:1.6});for(let i=0;i<22;i++)part({x:P.x+rand(-100,100),y:P.y+rand(-30,30),z:-rand(0,60),vz:-rand(10,40),d:rand(.9,1.5),s:rand(10,16),col:'rgba(110,100,130,.45)'});P.inv=1.2;afterimage();sfx('dodge')})},
 plague(){pose('thrust',.4,.15,()=>{const x=P.x+P.face*150,y=P.y;fx('poison',x,y,{d:1.2,r:150});aoe(x,y,150,.6,{poison:2.2});sfx('cast')})},
 thunder(){pose('raise',.6,.2,()=>{const tg=G.foes.filter(f=>!f.dead&&f.type!=='dummy'&&Math.abs(f.x-P.x)<560);for(let i=0;i<6;i++){const f=tg.length?tg[i%tg.length]:null;const x=f?f.x+rand(-20,20):P.x+P.face*(120+i*70),y=f?f.y:P.y;
  later(i*.12,()=>{aoe(x,y,70,1.3,{stun:.5});fx('pillar',x,y,{col:'rgba(140,210,255,1)',d:.3,r:18});sparks(x,y-40,'#bfe8ff',10);G.shake=Math.max(G.shake,5);sfx('crit')})}})},
 blink(){const x0=P.x,y0=P.y;let nx=clamp(P.x+P.face*260,30,WORLD-30);if(G.arena)nx=clamp(nx,ARENA[0]+30,ARENA[1]-30);ring(x0,y0,110,'#c8a0ff');sparkRise(x0,y0,'#c8a0ff',12);
  later(.05,()=>{aoe(x0,y0,110,1.6,{kb:20});fx('boom',x0,y0,{r:110,col:'#c8a0ff',d:.45})});P.x=nx;P.inv=.4;later(0,()=>sparkRise(P.x,P.y,'#c8a0ff',16));sfx('dodge')},
 smite(){pose('raise',.5,.2,()=>{for(let i=0;i<3;i++){const x=P.x+P.face*(90+i*95),y=P.y;later(i*.14,()=>{fx('pillar',x,y,{col:'rgba(255,230,150,1)',d:.4,r:30});aoe(x,y,64,1.25,{kb:10});sparkRise(x,y,'#ffe48a',8);sfx('hit')})}})},
 sanct(){pose('raise',.5,.2,()=>{const x=P.x,y=P.y;for(let i=0;i<10;i++)later(i*.5,()=>{ring(x,y,150,'#fff3c4');sparkRise(x,y,'#fff3c4',6);aoe(x,y,150,.4,{});if(Dd(P,{x,y})<160&&P.hp<D.hp){const h=Math.round(D.hp*.02);P.hp=Math.min(D.hp,P.hp+h);num(P.x,P.y-90,'+'+h,'heal')}});fx('pillar',x,y,{col:'rgba(255,243,196,1)',d:.6,r:50})})}});

// biểu tượng kỹ năng mới: vẽ biểu tượng gốc rồi nhuộm màu riêng + dấu sao
const _drawIcon=drawIcon,ICO_C=document.createElement('canvas');
drawIcon=function(c,id,s){const a=SKILLS[id]&&SKILLS[id].ico;if(!a)return _drawIcon(c,id,s);ICO_C.width=ICO_C.height=s;const o=ICO_C.getContext('2d');_drawIcon(o,a[0],s);
 o.save();o.globalCompositeOperation='source-atop';o.fillStyle=a[1];o.globalAlpha=.42;o.fillRect(0,0,s,s);o.restore();
 o.save();o.translate(s*.8,s*.2);o.fillStyle='#fff';o.strokeStyle='#140a12';o.lineWidth=s*.025;o.beginPath();for(let i=0;i<8;i++){const an=i*Math.PI/4-Math.PI/2,r=i%2?s*.045:s*.11;o.lineTo(Math.cos(an)*r,Math.sin(an)*r)}o.closePath();o.fill();o.stroke();o.restore();
 c.clearRect(0,0,s,s);c.drawImage(ICO_C,0,0)};

// chỉ số & nội tại
const _deriveJ=derive;
derive=function(){const d=_deriveJ();const J=curJob();if(!J)return d;const t=J.st;
 if(t.hpP)d.hp=Math.round(d.hp*(1+t.hpP));if(t.atkP)d.atk=Math.round(d.atk*(1+t.atkP));if(t.mpP)d.mp=Math.round(d.mp*(1+t.mpP));
 if(t.crit)d.crit=Math.min(.8,d.crit+t.crit);if(t.def)d.def=Math.min(.7,d.def+t.def);if(t.cdr)d.cdr=Math.min(.5,d.cdr+t.cdr);if(t.spd)d.spd+=t.spd;
 for(const k of ['critdmg','leech','bleed','chain','regen','evade'])if(t[k])d.sk[k]=(d.sk[k]||0)+t[k];return d};

// mở khóa: chỉ chức nghiệp hợp với nghề gốc
const _checkUnlocksJ=checkUnlocks;
checkUnlocks=function(){_checkUnlocksJ();if(!S||!S.ev||S.job||S.fromCls)return;S.jobs=S.jobs||{};
 for(const k in JOBS){const J=JOBS[k];if(J.base!==S.cls||S.jobs[k])continue;let ok=0;try{ok=J.req(S)}catch(e){}if(!ok)continue;S.jobs[k]=1;
  if(typeof mode!=='undefined'&&mode!=='title'&&G)later(.8,()=>{ui.sys('<span class="enc">▓▓ Chức nghiệp ẩn thức tỉnh ▓▓</span><br><b>'+J.n+'</b>','Hợp với nghề '+CLASSES[S.cls].n+' của bạn. Mở Hệ Thống (C) → Bí Ẩn để chuyển chức.','secret');sfx('ting')})}};

function jobList(){if(!S)return[];if(S.job||S.fromCls||CLASSES[S.cls].hidden)return[];
 return[...CK.filter(k=>CLASSES[k].hidden&&(HID_FROM[k]||[]).includes(S.cls)),...Object.keys(JOBS).filter(k=>JOBS[k].base===S.cls)]}
const jobInfo=k=>JOBS[k]?{n:JOBS[k].n,role:JOBS[k].role,d:JOBS[k].d+' Kỹ năng mới: '+SKILLS[JOBS[k].rep[1]].n+'. Nội tại: '+JOBS[k].sd+'.',lock:'Điều kiện: '+JOBS[k].rq,full:0}:{n:CLASSES[k].n,role:CLASSES[k].role,d:CLASSES[k].d+' Đổi hẳn nghề: ngoại hình, đòn thường và cả bộ kỹ năng.',lock:CLASSES[k].lock,full:1};
function jobPanel(){const done=S.job?JOBS[S.job].n:S.fromCls?CLASSES[S.cls].n:null;
 if(done)return`<h4>CHỨC NGHIỆP ẨN</h4><div class="ql"><div class="qi done"><span class="mk">✓</span><div><b>${esc(done)}</b><small>Đã chuyển chức từ ${esc(CLASSES[S.fromCls||S.cls].n)}.${S.job?' Nội tại: '+esc(JOBS[S.job].sd)+'.':''}</small></div><small></small></div></div>`;
 const L=jobList();if(!L.length)return'';const J=S.jobs||{};
 return`<h4>CHỨC NGHIỆP ẨN · HỢP VỚI ${esc(CLASSES[S.cls].n.toUpperCase())} · ${L.filter(k=>J[k]).length}/${L.length}</h4><div class="ql">`+L.map(k=>{const I=jobInfo(k),ok=!!J[k];return`<div class="qi ${ok?'cur':'lock'}"><span class="mk">${ok?'!':'?'}</span><div><b>${ok?esc(I.n)+' · '+esc(I.role):'??? · '+esc(I.role)}</b><small>${esc(ok?I.d:I.lock)}</small></div>${ok?`<button class="sbtn" data-job="${k}">${G.jobAsk===k?'Bấm lần nữa để xác nhận':'Chuyển chức'}</button>`:'<small>Chưa thức tỉnh</small>'}</div>`}).join('')+
  `</div><p style="color:#8fb3c9;margin:4px 0 8px">Mỗi nhân vật chỉ chọn được một chức nghiệp ẩn và không thể hoàn tác. Giữ nguyên cấp, chỉ số, trang bị, danh hiệu, Linh Vũ và Ẩn Đạo.</p>`}
function changeJob(k){if(!jobList().includes(k)||!(S.jobs||{})[k])return;const from=S.cls;if(JOBS[k])S.job=k;else{S.fromCls=from;S.cls=k}G.jobAsk=null;
 refresh();P.hp=D.hp;P.mp=D.mp;P.rage=0;P.cd=[0,0,0];buildSkills();ui.cache={};closeSys();const col=JOBS[k]?JOBS[k].col:CLASSES[k].col;
 G.slow=1.6;G.shake=16;fx('pillar',P.x,P.y,{col:'rgba(255,170,220,1)',d:1.4,r:52});for(let i=0;i<3;i++)later(i*.2,()=>ring(P.x,P.y,90+i*50,col));sparkRise(P.x,P.y,col,30);sfx('ult');
 later(.6,()=>ui.sys('<span class="enc">▓▓ Chuyển chức ẩn ▓▓</span><br><b>'+CLASSES[from].n+' → '+clsN()+'</b>',jobInfo(k).d,'secret'));save()}
$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-job]');if(!b)return;const k=b.dataset.job;if(G.jobAsk===k)changeJob(k);else{G.jobAsk=k;sfx('ui');renderSys()}});
// hào quang nhỏ dưới chân theo màu chức nghiệp ẩn
const _drawTeleJ=drawTele;
drawTele=function(c){const J=curJob();if(J&&!P.hidden&&!P.dead&&mode!=='title'){c.save();c.globalCompositeOperation='lighter';c.translate(P.x,P.y);c.scale(1,.3);c.fillStyle=J.col;c.globalAlpha=.12+.05*Math.sin(G.t*2.5);c.beginPath();c.arc(0,0,30,0,7);c.fill();c.restore()}_drawTeleJ(c)};
