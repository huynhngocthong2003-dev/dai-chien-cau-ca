'use strict';
// ================= LỘ TRÌNH CHUYỂN CHỨC =================
// Bậc I (nghề gốc) → cấp 20: Bậc II (một chức theo nghề gốc)
// → cấp 50: chọn MỘT trong hai: lên Bậc III (nghề huyền thoại riêng của nghề gốc) hoặc Thăng Hoa chức Bậc II (thêm kỹ năng mới)
// → cấp 100: Tinh Thông (nâng cấp kỹ năng của chức đang theo).
// Mỗi nghề gốc có đúng MỘT hướng Bậc III, bám sát vai trò ban đầu, không dùng chung với nghề khác.
HID_FROM.saint=['knight'];HID_FROM.necro=['mage'];HID_FROM.dragoon=['knight'];HID_FROM.windsage=['archer'];
const T3OF={knight:['saint','dragoon'],mage:'necro',archer:'windsage',barb:'titan',rogue:'nightblade',cleric:'hierarch'};
const t3L=b=>[].concat(T3OF[b]||[]);
const JT2_LV=20,JT3_LV=50,JM_LV=100;

// ---- Bậc II: cần thêm cấp 20 ----
for(const k in JOBS){const J=JOBS[k];const r=J.req;J.req=s=>s.lv>=JT2_LV&&r(s);J.rq0=J.rq}

// ---- Thăng Hoa (cấp 50): mỗi chức Bậc II thêm một kỹ năng mới vào ô kỹ năng còn lại ----
const JUP={kguard:'bulwark',kcrus:'hallow',ranger:'hawk',sniper:'volley',berserk:'bloodwhirl',warlord:'quake',shadow:'shadowstep',poisoner:'toxblade',tempest:'ballx',arcanist:'rift',inquis:'verdict',warden:'grace'};
for(const k in JUP){const J=JOBS[k];J.up=[1-J.rep[0],JUP[k]]}

// ---- Bậc III mới cho Chiến binh rìu, Sát thủ, Mục sư: giữ vũ khí và lối đánh gốc, thay cả bộ kỹ năng ----
Object.assign(JOBS,{
 titan:{base:'barb',t3:1,n:'Chiến Thần Phá Sơn',role:'Rìu khổng lồ · Địa chấn',col:'#ff6a2a',skills:['axequake','axestorm','ragnarok'],st:{atkP:.22,hpP:.2,leech:.04},sd:'+22% sát thương, +20% máu tối đa, hút 4% sát thương thành máu',
  d:'Chiến binh rìu đi tới tận cùng con đường sức mạnh. Mỗi nhát rìu xẻ đôi mặt đất, mỗi bước chân làm núi rung chuyển.'},
 nightblade:{base:'rogue',t3:1,n:'Dạ Ảnh Đoạt Mệnh',role:'Song dao · Ám sát',col:'#b06cff',skills:['knifefan','phantom','eclipse'],st:{crit:.1,critdmg:.4,evade:.1,spd:.12},sd:'+10% chí mạng, +40% sát thương chí mạng, 10% né tránh, +12% tốc chạy',
  d:'Sát thủ hoà làm một với bóng đêm. Đôi dao găm lướt qua như gió, kẻ địch ngã xuống trước khi kịp thấy bóng.'},
 hierarch:{base:'cleric',t3:1,n:'Đại Giáo Chủ Thiên Quang',role:'Thánh quang · Hồi sinh',col:'#fff0a8',skills:['lightlance','aura','genesis'],st:{hpP:.2,atkP:.12,regen:.015,cdr:.08},sd:'+20% máu tối đa, +12% sát thương, tự hồi 1,5% máu mỗi giây, +8% giảm hồi chiêu',
  d:'Mục sư được ánh sáng chọn làm người dẫn đường. Ánh sáng trong tay vừa chữa lành đồng đội vừa thiêu rụi bóng tối.'}});

Object.assign(SKILLS,{
 bulwark:{n:'Thành Lũy Thép',mp:16,cd:10,ico:['aegis','#7fb2ff'],d:'Dựng khiên bằng 35% máu tối đa, rồi 3 lần dội sóng chấn quanh mình, mỗi lần 70% sát thương và đẩy lùi.'},
 hallow:{n:'Thánh Kiếm Giáng Trần',mp:16,cd:7,ico:['judge','#ffd27a'],d:'Ba thanh thánh kiếm lần lượt cắm xuống phía trước: mỗi thanh 160% sát thương, choáng 0,6 giây.'},
 hawk:{n:'Ưng Săn Mồi',mp:14,cd:7,ico:['rain','#9be36f'],d:'Chim ưng lao xuống 5 kẻ địch gần nhất: mỗi cú 130% sát thương và làm choáng 0,5 giây.'},
 volley:{n:'Loạt Tên Xuyên Giáp',mp:14,cd:6,ico:['storm','#ffe14d'],d:'Bắn 5 mũi tên xuyên mọi kẻ địch theo hình quạt: mỗi mũi 150% sát thương.'},
 bloodwhirl:{n:'Lốc Huyết',mp:12,cd:7,ico:['slam','#ff2d4a'],d:'Xoay rìu 4 vòng quanh mình: mỗi vòng 100% sát thương và hồi 3% máu tối đa.'},
 quake:{n:'Dậm Đất Bộ Tộc',mp:16,cd:8,ico:['shock','#ffb13d'],d:'Dậm chân 3 lần, sóng chấn lan rộng dần: mỗi sóng 130% sát thương, đẩy lùi mạnh.'},
 shadowstep:{n:'Ảnh Bộ',mp:12,cd:5,ico:['dash','#8a8aa8'],d:'Hiện ra sau lưng kẻ địch gần nhất và đâm một nhát 300% sát thương, chắc chắn chí mạng.'},
 toxblade:{n:'Độc Nhận',mp:12,cd:5,ico:['venom','#5dff7a'],d:'Phóng 5 dao tẩm độc theo hình quạt: mỗi dao 80% sát thương và gây độc 180%.'},
 ballx:{n:'Cầu Sấm',mp:18,cd:7,ico:['meteor','#6fd0ff'],d:'Phóng quả cầu sấm bay chậm xuyên qua mọi kẻ địch: 200% sát thương, nổ tung ở cuối đường 150%.'},
 rift:{n:'Khe Nứt Hư Không',mp:16,cd:8,ico:['frost','#c8a0ff'],d:'Mở khe nứt phía trước hút quái vào giữa, 1 giây sau nổ tung: 240% sát thương.'},
 verdict:{n:'Phán Xét Tối Hậu',mp:18,cd:8,ico:['hammer','#ffe48a'],d:'Búa thánh khổng lồ giáng xuống trước mặt: 320% sát thương, choáng 1 giây.'},
 grace:{n:'Ân Điển',mp:20,cd:14,ico:['holy','#fff3c4'],d:'Hồi 30% máu tối đa và nhận Thánh Giáp 3 giây. Đồng đội ở gần cũng được ánh sáng chạm tới.'},
 axequake:{n:'Phá Sơn Trảm',mp:14,cd:5,ico:['slam','#ff6a2a'],d:'Bổ rìu xuống đất, vết nứt dài 8 đoạn lao về phía trước: mỗi đoạn 170% sát thương.'},
 axestorm:{n:'Lốc Rìu Cuồng Phong',mp:16,cd:8,ico:['fury','#ff8a3d'],d:'Xoay rìu như cơn lốc trong 2,4 giây, càng xoay càng mạnh, cuối cùng nổ tung 200% sát thương.'},
 ragnarok:{n:'Thiên Băng Địa Liệt',ult:1,cd:2,ico:['slam','#ff3a1a'],d:'Tối thượng. Nhảy vút lên rồi bổ rìu xuống: 3 đợt địa chấn liên tiếp, mỗi đợt 380% sát thương, choáng 2 giây.'},
 knifefan:{n:'Quạt Phi Đao',mp:12,cd:4,ico:['venom','#b06cff'],d:'Ném 9 phi đao toả ra như quạt: mỗi dao 95% sát thương, gây chảy máu.'},
 phantom:{n:'Ảnh Phân Thân',mp:14,cd:6,ico:['dash','#b06cff'],d:'Lướt xuyên hàng địch 3 lần liên tiếp, mỗi lần 160% sát thương chắc chắn chí mạng, bất tử khi lướt.'},
 eclipse:{n:'Nhật Thực Huyết Ảnh',ult:1,cd:2,ico:['dash','#7a2aff'],d:'Tối thượng. Bầu trời tối sầm, chém 16 nhát vào kẻ địch xung quanh, kết thúc bằng nhát xé bóng tối 400% sát thương.'},
 lightlance:{n:'Thương Thánh Quang',mp:12,cd:4,ico:['holy','#fff0a8'],d:'Phóng 3 ngọn thương ánh sáng xuyên mọi kẻ địch: mỗi ngọn 150% sát thương.'},
 aura:{n:'Hào Quang Phục Sinh',mp:20,cd:12,ico:['holy','#ffe48a'],d:'Hồi 25% máu tối đa. 4 giây sau đó, mỗi giây toả ánh sáng 90% sát thương quanh mình và hồi 3% máu.'},
 genesis:{n:'Thiên Đường Giáng Thế',ult:1,cd:2,ico:['judge','#fff0a8'],d:'Tối thượng. 12 cột thánh quang giáng xuống khắp xung quanh, mỗi cột 240% sát thương. Hồi 50% máu tối đa.'}});
Object.assign(SKMUL,{bulwark:.7,hallow:1.6,hawk:1.3,volley:1.5,bloodwhirl:1,quake:1.3,shadowstep:3,toxblade:.8,ballx:2,rift:2.4,verdict:3.2,grace:0,
 axequake:1.7,axestorm:2,ragnarok:3.8,knifefan:.95,phantom:1.6,eclipse:4,lightlance:1.5,aura:.9,genesis:2.4});
const jNear=(n,r=600)=>G.foes.filter(f=>!f.dead&&f.type!=='dummy'&&f.type!=='ghost'&&Math.abs(f.x-P.x)<r).sort((a,b)=>Dd(a,P)-Dd(b,P)).slice(0,n);
const jHeal=p=>{const h=Math.round(D.hp*p);P.hp=Math.min(D.hp,P.hp+h);num(P.x,P.y-96,'+'+h,'heal')};
Object.assign(SK,{
 bulwark(){pose('guard',.5,.2,()=>{P.shield=Math.max(P.shield||0,Math.round(D.hp*.35));ring(P.x,P.y,90,'#7fb2ff');sparkRise(P.x,P.y,'#bcd6ff',14);for(let i=0;i<3;i++)later(.15+i*.35,()=>{aoe(P.x,P.y,170,.7,{kb:34});ring(P.x,P.y,170,'#7fb2ff');G.shake=Math.max(G.shake,5);sfx('boom')})})},
 hallow(){pose('raise',.55,.2,()=>{for(let i=0;i<3;i++){const x=P.x+P.face*(100+i*110),y=P.y;later(i*.16,()=>{fx('sword',x,y,{d:.7});tele(x,y,80,.3,()=>{aoe(x,y,80,1.6,{stun:.6,kb:14});fx('pillar',x,y,{col:'rgba(255,215,130,1)',d:.4,r:34});sparkRise(x,y,'#ffd27a',8);sfx('boom')},'#ffd27a',1)})}})},
 hawk(){pose('thrust',.4,.15,()=>{const L=jNear(5);if(!L.length){callout('Không có con mồi','#9be36f');return}L.forEach((f,i)=>later(i*.13,()=>{if(f.dead)return;dmgFoe(f,1.3,{stun:.5,kb:12});sparks(f.x,f.y-50,'#d8ffb0',8);ring(f.x,f.y,50,'#9be36f');sfx('hit')}))})},
 volley(){pose('thrust',.5,.25,()=>{for(let k=-2;k<=2;k++)shoot({k:'arrow',mul:1.5,pierce:99,spd:1100,vy:k*60});G.shake=5;sfx('crit')})},
 bloodwhirl(){pose('slam',.9,.05,()=>{for(let i=0;i<4;i++)later(i*.2,()=>{aoe(P.x,P.y,150,1,{kb:16});ring(P.x,P.y,150,'#ff3a4a');jHeal(.03);sfx('hit')})})},
 quake(){pose('slam',.7,.3,()=>{for(let i=0;i<3;i++)later(i*.22,()=>{const r=120+i*70;aoe(P.x,P.y,r,1.3,{kb:40});ring(P.x,P.y,r,'#ffb13d');dustRing(P.x,P.y);G.shake=Math.max(G.shake,8);sfx('boom')})})},
 shadowstep(){const f=jNear(1,520)[0];if(!f){SK.dash();return}const s=Math.sign(f.x-P.x)||P.face;sparkRise(P.x,P.y,'#8a8aa8',10);afterimage();P.x=clamp(f.x+s*50,30,WORLD-30);if(G.arena)P.x=clamp(P.x,ARENA[0]+30,ARENA[1]-30);P.y=f.y;P.face=-s;P.inv=.4;
  pose('thrust',.35,.08,()=>{P.critNext=1;dmgFoe(f,3,{kb:20});sparks(f.x,f.y-50,'#e0e0ff',12);G.shake=7;sfx('crit')})},
 toxblade(){pose('thrust',.4,.15,()=>{for(let k=-2;k<=2;k++)shoot({k:'knife',mul:.8,spd:800,vy:k*60,poison:1.8,spin:1})})},
 ballx(){pose('raise',.5,.2,()=>{shoot({k:'storm',mul:2,pierce:99,spd:420,r:34,life:1.4});const x0=P.x,y0=P.y,f=P.face;later(1.35,()=>{const x=clamp(x0+f*560,30,WORLD-30);aoe(x,y0,130,1.5,{stun:.8});fx('boom',x,y0,{r:130,col:'#8fdcff',d:.5});fx('pillar',x,y0,{col:'rgba(140,210,255,1)',d:.4,r:30});G.shake=8;sfx('boom')})})},
 rift(){pose('raise',.5,.2,()=>{const x=P.x+P.face*200,y=P.y;ring(x,y,220,'#c8a0ff');fx('boom',x,y,{r:60,col:'#8a5cff',d:1});for(const f of G.foes){if(f.dead||f.type==='dummy'||Dd(f,{x,y})>240)continue;if(!FOES[f.type].boss){f.kb=(x-f.x)*5;f.y+=(y-f.y)*.5;f.stun=Math.max(f.stun,1)}}
  later(1,()=>{aoe(x,y,160,2.4,{kb:30});fx('boom',x,y,{r:160,col:'#c8a0ff',d:.55});ring(x,y,160,'#ffffff');G.shake=10;sfx('boom')})})},
 verdict(){pose('raise',.7,.3,()=>{const x=P.x+P.face*150,y=P.y;fx('sword',x,y,{d:.9});tele(x,y,150,.35,()=>{aoe(x,y,150,3.2,{stun:1,kb:36,stagM:2});fx('pillar',x,y,{col:'rgba(255,230,150,1)',d:.6,r:60});fx('boom',x,y,{r:150,col:'#ffe48a',d:.5});dustRing(x,y);G.shake=14;sfx('boom')},'#ffe48a',1)})},
 grace(){pose('raise',.5,.2,()=>{jHeal(.3);P.buffs.aegis=3;ring(P.x,P.y,140,'#fff3c4');fx('pillar',P.x,P.y,{col:'rgba(255,243,196,1)',d:.7,r:44});sparkRise(P.x,P.y,'#fff3c4',20);sfx('ult')})},
 axequake(){pose('slam',.6,.3,()=>{G.shake=11;sfx('boom');for(let i=0;i<8;i++){const x=P.x+P.face*(60+i*58),y=P.y;later(i*.05,()=>{aoe(x,y,62,1.7,{kb:20});fx('crack',x,y,{d:1,r:66});dustRing(x,y)})}})},
 axestorm(){P.spin=2.4;P.spinT=0;P.inv=Math.max(P.inv,.3);for(let i=0;i<4;i++)later(.4+i*.5,()=>{if(P.dead)return;aoe(P.x,P.y,150,.5+i*.15,{kb:14});ring(P.x,P.y,150,'#ff8a3d')});
  later(2.4,()=>{if(P.dead)return;aoe(P.x,P.y,190,2,{kb:40});fx('boom',P.x,P.y,{r:190,col:'#ff6a2a',d:.5});G.shake=10;sfx('boom')})},
 ragnarok(){P.inv=2;pose('slam',1,.55,()=>{G.shake=20;for(let w=0;w<3;w++)later(w*.3,()=>{const r=170+w*90;aoe(P.x,P.y,r,3.8,{stun:2,kb:50,stagM:3});ring(P.x,P.y,r,'#ff3a1a');fx('boom',P.x,P.y,{r,col:'#ff5a2a',d:.55});for(let i=0;i<6;i++){const a=i/6*6.28;fx('crack',P.x+Math.cos(a)*r*.7,P.y+Math.sin(a)*r*.25,{d:1,r:60})}dustRing(P.x,P.y);sfx('boom')})})},
 knifefan(){pose('thrust',.4,.15,()=>{for(let k=-4;k<=4;k++)shoot({k:'knife',mul:.95,spd:820,vy:k*48,poison:.6,spin:1});sfx('dodge')})},
 phantom(){P.inv=1.1;for(let i=0;i<3;i++)later(i*.3,()=>{if(P.dead)return;afterimage();P.dodge={t:0,dur:.22,vx:(i%2?-1:1)*P.face*1400,vy:0,dash:new Set(),mul:1.6};P.critNext=1;sfx('dodge')})},
 eclipse(){P.multi={n:16,t:.05};P.inv=3.5;later(1.3,()=>{const L=jNear(1,500);const x=L[0]?L[0].x:P.x+P.face*120,y=L[0]?L[0].y:P.y;aoe(x,y,170,4,{stun:1.5,kb:40,stagM:2});fx('boom',x,y,{r:170,col:'#7a2aff',d:.6});ring(x,y,170,'#d0a0ff');G.shake=16;sfx('boom')})},
 lightlance(){pose('thrust',.45,.2,()=>{for(let k=-1;k<=1;k++)shoot({k:'storm',mul:1.5,pierce:99,spd:1200,vy:k*50,r:16,life:.7});sparkRise(P.x,P.y,'#fff0a8',8);sfx('cast')})},
 aura(){pose('raise',.5,.2,()=>{jHeal(.25);fx('pillar',P.x,P.y,{col:'rgba(255,240,168,1)',d:.6,r:40});for(let i=1;i<=4;i++)later(i,()=>{if(P.dead)return;aoe(P.x,P.y,170,.9,{});ring(P.x,P.y,170,'#fff0a8');sparkRise(P.x,P.y,'#fff0a8',6);jHeal(.03)})})},
 genesis(){P.inv=1.5;pose('raise',.8,.3,()=>{jHeal(.5);for(let i=0;i<12;i++){const a=i/12*6.28,x=P.x+Math.cos(a)*rand(90,300),y=clamp(P.y+Math.sin(a)*rand(40,120),TOP,BOT);later(i*.09,()=>{aoe(x,y,80,2.4,{stun:.6,kb:10});fx('pillar',x,y,{col:'rgba(255,240,168,1)',d:.45,r:32});sparkRise(x,y,'#fff0a8',5);if(i%3===0)sfx('boom')})}G.shake=12})}});

// ---- trạng thái ----
function jBase(){return S.fromCls||(S.job?JOBS[S.job].base:S.cls)}
function jTier(){if(!S)return 1;if(S.fromCls||(S.job&&JOBS[S.job]&&JOBS[S.job].t3))return 3;return S.job?2:1}
function jT2(){return S.job&&JOBS[S.job]&&!JOBS[S.job].t3?S.job:S.job2||null}
skl=function(){const J=curJob();if(!J)return CLASSES[S.cls].skills;if(S.jobUp&&J.up){const a=J.skills.slice();a[J.up[0]]=J.up[1];return a}return J.skills};
const bN=b=>FOES[b]?FOES[b].n:'trùm';
function jReq(k){const s=S,t=jTier(),R=[];
 if(k==='up'){R.push(['Đã chuyển chức Bậc II',t>=2&&!!jT2()],['Đạt cấp '+JT3_LV,s.lv>=JT3_LV]);return R}
 if(k==='m'){R.push(['Đã chuyển chức Bậc II trở lên',t>=2],['Đạt cấp '+JM_LV,s.lv>=JM_LV]);return R}
 const J=JOBS[k];
 if(J&&!J.t3){R.push(['Đạt cấp '+JT2_LV,s.lv>=JT2_LV]);let ok=0;try{ok=J.req({...s,lv:999})}catch(e){}R.push([J.rq0,!!ok]);return R}
 R.push(['Đã chuyển chức Bậc II',t>=2&&!!jT2()],['Đạt cấp '+JT3_LV,s.lv>=JT3_LV],['Hạ '+bN('abyss'),!!s.boss6]);
 if(k==='saint')R.push(['Hạ tổng cộng 800 quái vật ('+Math.min(800,s.kills||0)+'/800)',(s.kills||0)>=800]);
 else if(k==='necro')R.push(['Hạ 3 hồn ma lang thang ban đêm',((s.ev&&s.ev.ghosts)||0)>=3],['Hạ '+bN('rootlord'),!!s.boss7]);
 else if(k==='dragoon')R.push(['Hạ '+bN('rootlord'),!!s.boss7],['Đã thuần phục một thú cưỡi hoang dã',(()=>{try{return !!CLASSES.windsage.ul({...s,lv:99})}catch(e){return false}})()]);
 else if(k==='windsage')R.push(['Đã thuần phục một thú cưỡi hoang dã',(()=>{try{return !!CLASSES.windsage.ul({...s,lv:99})}catch(e){return false}})()]);
 else if(k==='titan')R.push(['Hạ 40 quái Tinh anh ('+Math.min(40,s.ek||0)+'/40)',(s.ek||0)>=40]);
 else if(k==='nightblade')R.push(['Hạ 200 quái vật vào ban đêm ('+Math.min(200,s.nk||0)+'/200)',(s.nk||0)>=200]);
 else if(k==='hierarch')R.push(['Hạ '+bN('rootlord'),!!s.boss7]);
 return R}
const jOk=k=>jReq(k).every(r=>r[1]);
function jCan(k){const t=jTier();if(k==='up')return t===2&&!S.jobUp&&jOk('up');if(k==='m')return t>=2&&!S.jobM&&jOk('m');
 const J=JOBS[k];if(J&&!J.t3)return t===1&&J.base===S.cls&&jOk(k);return t===2&&!S.jobUp&&t3L(jBase()).includes(k)&&jOk(k)}

// ---- chỉ số: Thăng Hoa ×1,5 nội tại; Tinh Thông thêm ×1,5 nữa ----
const _deriveJ2=derive;
derive=function(){const d=_deriveJ2();if(!S)return d;const J=curJob(),m=(S.jobUp?.5:0)+(S.jobM?.5:0);
 if(J&&m){const t=J.st;if(t.hpP)d.hp=Math.round(d.hp*(1+t.hpP*m));if(t.atkP)d.atk=Math.round(d.atk*(1+t.atkP*m));if(t.mpP)d.mp=Math.round(d.mp*(1+t.mpP*m));
  if(t.crit)d.crit=Math.min(.85,d.crit+t.crit*m);if(t.def)d.def=Math.min(.72,d.def+t.def*m);if(t.cdr)d.cdr=Math.min(.55,d.cdr+t.cdr*m);if(t.spd)d.spd+=t.spd*m;
  for(const k of ['critdmg','leech','bleed','chain','regen','evade'])if(t[k])d.sk[k]=(d.sk[k]||0)+t[k]*m}
 else if(!J&&S.fromCls&&S.jobM){d.atk=Math.round(d.atk*1.15);d.hp=Math.round(d.hp*1.12);d.cdr=Math.min(.55,d.cdr+.06)}
 return d};
// ---- Tinh Thông: kỹ năng của chức hồi nhanh hơn 30%, tốn ít hơn 30% năng lượng, mạnh hơn 30% ----
function jSkSet(){const J=curJob();if(S.fromCls)return skl();if(!J)return[];if(J.t3)return J.skills;const a=[J.rep[1]];if(S.jobUp&&J.up)a.push(J.up[1]);return a}
const _castJ2=cast;
cast=function(i){const id=skl()[i],c0=P&&P.cd?P.cd[i]:0;_castJ2(i);if(!S||!S.jobM||!P||P.cd[i]<=c0||!jSkSet().includes(id))return;const sk=SKILLS[id];
 P.cd[i]*=.7;if(!sk.ult)P.mp=Math.min(D.mp,P.mp+Math.round(sk.mp*.3));G.jmT=G.t+(sk.ult?3.5:1.6)};
const _dmgFoeJ2=dmgFoe;
dmgFoe=function(f,mul,o){if(S&&S.jobM&&G.jmT>G.t&&!(P&&P.atk))mul*=1.3;return _dmgFoeJ2(f,mul,o)};

// ---- thông báo khi đủ điều kiện (mỗi mốc một lần) ----
checkUnlocks=function(){if(!S||!S.ev)return;S.jobs=S.jobs||{};S.jn=S.jn||{};const t=jTier();
 const say=(key,h,b)=>{if(S.jn[key])return;S.jn[key]=1;if(typeof mode!=='undefined'&&mode!=='title'&&G)later(.8,()=>{ui.sys('<span class="enc">▓▓ '+h+' ▓▓</span>',b+' Mở Hệ Thống (C) → Chuyển Chức.','secret');sfx('ting')})};
 if(t===1)for(const k in JOBS){const J=JOBS[k];if(J.t3||J.base!==S.cls||!jOk(k))continue;S.jobs[k]=1;say('2'+k,'Có thể chuyển chức Bậc II','<b>'+J.n+'</b> đã thức tỉnh.')}
 if(t===2&&!S.jobUp&&S.lv>=JT3_LV){say('up','Mốc cấp 50','Bạn có thể Thăng Hoa chức hiện tại để có kỹ năng mới.');for(const k3 of t3L(jBase()))if(jOk(k3))say('3'+k3,'Có thể chuyển chức Bậc III','<b>'+jName(k3)+'</b> đã sẵn sàng.')}
 if(t>=2&&!S.jobM&&S.lv>=JM_LV)say('m','Mốc cấp 100','Có thể Tinh Thông để nâng cấp kỹ năng của chức đang theo.')};

// ---- cây chức nghiệp mới ----
jTierOf=function(k){return k==='up'?2:k==='m'?3:JOBS[k]?(JOBS[k].t3?3:2):CLASSES[k]&&CLASSES[k].hidden?3:1};
jSkills=function(k){if(JOBS[k])return JOBS[k].t3?JOBS[k].skills.slice():[JOBS[k].rep[1],...(JOBS[k].up?[JOBS[k].up[1]]:[])];return(CLASSES[k].skills||[]).slice(0,3)};
JTIER[2].n='Bậc II · Chuyển Chức';JTIER[3].n='Bậc III · Huyền Thoại';
function jCard2(k,st,opt={}){const col=opt.col||jCol(k),tier=opt.tier||jTierOf(k),tr=JTIER[tier],locked=st==='lock';
 const R=opt.req||(k===jBase()?[]:jReq(k));
 const act=opt.act||k,ask=G.jobAsk===act;
 const btn=st==='ok'?`<button class="sbtn jbtn" data-j2="${act}">${ask?'Bấm lần nữa để xác nhận':opt.bt||'Chuyển chức'}</button>`:st==='cur'?`<span class="jtag on">${opt.curT||'Đang theo'}</span>`:st==='past'?'<span class="jtag">Đã trải qua</span>':st==='base'?'<span class="jtag">'+(jTier()>1?'Nghề gốc':'Nghề hiện tại')+'</span>':st==='other'?'<span class="jtag off">Đã chọn con đường khác</span>':'<span class="jtag off">Chưa đủ điều kiện</span>';
 const desc=opt.d||(JOBS[k]?JOBS[k].d:CLASSES[k].d),pas=opt.sd!=null?opt.sd:JOBS[k]?JOBS[k].sd:tier===3?'Đổi hẳn nghề: ngoại hình, đòn đánh và cả bộ kỹ năng':'';
 const rq=(st==='lock'||st==='ok')&&R.length?`<ul class="jrq">${R.map(r=>`<li class="${r[1]?'y':''}">${r[1]?'✓':'✗'} ${esc(r[0])}</li>`).join('')}</ul>`:'';
 const sks=opt.sk||jSkills(k);
 return`<div class="jc t${tier} ${st==='past'?'cur':st}" style="--jc:${col}"><div class="jpic"><canvas width="200" height="200" data-jp="${opt.pic||k}" data-lk="${locked&&!opt.pic?1:0}"></canvas><span class="jst">${opt.star||'★'.repeat(tr.st)}</span></div>
 <div class="jtx"><small class="jtr">${esc(opt.trn||tr.n)}</small><b>${esc(opt.n||jName(k))}</b><small class="jrole">${esc(opt.role||jRole(k))}</small><p>${esc(desc)}</p>${pas?`<p class="jp">✦ ${esc(pas)}</p>`:''}${rq}
 <div class="jsk">${sks.map(id=>`<span title="${esc(SKILLS[id]?SKILLS[id].d:'')}"><canvas width="64" height="64" data-ji="${id}"></canvas><small>${esc(SKILLS[id]?SKILLS[id].n:'')}</small></span>`).join('')}</div>${btn}</div></div>`}
function jobTreePanel2(){const base=jBase(),t=jTier(),t2c=jT2();
 const T2=Object.keys(JOBS).filter(k=>!JOBS[k].t3&&JOBS[k].base===base);
 const st2=k=>k===t2c?(t===2?'cur':'past'):t>=2?'other':jCan(k)?'ok':'lock';
 const K3=t3L(base).slice();if(S.fromCls&&!K3.includes(S.cls))K3.push(S.cls);const myT3=t===3?(S.fromCls?S.cls:S.job):null;
 const st3=k3=>k3===myT3?'cur':t===3||S.jobUp?'other':jCan(k3)?'ok':'lock';
 const J2=t2c?JOBS[t2c]:null;
 const upCard=J2?jCard2('up',S.jobUp?'cur':t===3?'other':jCan('up')?'ok':'lock',{act:'up',bt:'Thăng Hoa',tier:2,col:J2.col,pic:t2c,star:'★★✦',trn:'Thăng Hoa · Bậc II+',n:J2.n+' · Thăng Hoa',role:'Giữ chức Bậc II, thêm kỹ năng mới',
   d:'Không đổi nghề mà khai mở sức mạnh tiềm ẩn của '+J2.n+': nhận thêm một kỹ năng đặc trưng mới và nội tại mạnh hơn 50%.',sd:'Nội tại ×1,5: '+J2.sd,sk:[J2.up[1]],req:jReq('up')})
  :jCard2('up','lock',{act:'up',tier:2,col:'#7fd3ff',pic:base,star:'★★✦',trn:'Thăng Hoa · Bậc II+',n:'Thăng Hoa',role:'Giữ chức Bậc II, thêm kỹ năng mới',d:'Thay vì lên Bậc III, bạn có thể giữ chức Bậc II và khai mở thêm một kỹ năng đặc trưng mới, nội tại mạnh hơn 50%.',sd:'',sk:[],req:jReq('up')});
 const cur=S.fromCls?S.cls:S.job||base;
 const mCard=jCard2('m',S.jobM?'cur':jCan('m')?'ok':'lock',{act:'m',bt:'Tinh Thông',tier:3,col:'#ff7af0',pic:cur,star:'✦✦✦',trn:'Tinh Thông · Cấp 100',n:'Tinh Thông'+(t>=2?' · '+jName(cur):''),role:'Nâng cấp kỹ năng của chức đang theo',curT:'Đã Tinh Thông',
   d:'Đỉnh cao của con đường đã chọn. Các kỹ năng của chức hồi chiêu nhanh hơn 30%, tốn ít hơn 30% năng lượng, mạnh hơn 30%, và nội tại của chức tăng thêm.',sd:'',sk:t>=2?jSkSet():[],req:jReq('m')});
 return`<div class="jtree"><h4>LỘ TRÌNH CHUYỂN CHỨC · ${esc(CLASSES[base].n.toUpperCase())}</h4>
 <div class="jpath"><span class="${t>=1?'on':''}">Bậc I</span><i>›</i><span class="${t>=2?'on':''}">Cấp 20 · Bậc II</span><i>›</i><span class="${t===3||S.jobUp?'on':''}">Cấp 50 · Bậc III hoặc Thăng Hoa</span><i>›</i><span class="${S.jobM?'on':''}">Cấp 100 · Tinh Thông</span></div>
 <p class="jnote">Mỗi mốc chỉ chọn <b>một</b> con đường và không thể hoàn tác. Chuyển chức giữ nguyên cấp, chỉ số, trang bị và danh hiệu.</p>
 <div class="jrow"><div class="jlab">Bậc I</div><div class="jcs">${jCard2(base,'base')}</div></div>
 <div class="jarr">▼ cấp 20</div><div class="jrow"><div class="jlab">Bậc II</div><div class="jcs">${T2.map(k=>jCard2(k,st2(k))).join('')}</div></div>
 <div class="jarr">▼ cấp 50 · chọn một</div><div class="jrow"><div class="jlab l3">Cấp 50</div><div class="jcs">${K3.map(k3=>jCard2(k3,st3(k3))).join('')}${upCard}</div></div>
 <div class="jarr">▼ cấp 100</div><div class="jrow"><div class="jlab l3">Cấp 100</div><div class="jcs">${mCard}</div></div></div>`}
if(typeof EXTRA_P!=='undefined')EXTRA_P.job=jobTreePanel2;
extraTabs=(f=>function(){const L=f();return L.some(x=>x[0]==='job')?L:[['job','Chuyển Chức'],...L]})(extraTabs);
jobPanel=function(){const t=jTier();return`<h4>CHUYỂN CHỨC</h4><div class="ql"><div class="qi cur"><span class="mk">★</span><div><b>${esc(clsN())} · ${['','Bậc I','Bậc II','Bậc III'][t]}${S.jobUp?' · Thăng Hoa':''}${S.jobM?' · Tinh Thông':''}</b><small>Cấp 20 lên Bậc II · cấp 50 lên Bậc III hoặc Thăng Hoa · cấp 100 Tinh Thông.</small></div><button class="sbtn" data-t="job">Mở Chuyển Chức</button></div></div>`};
// jPaint: chức theo nghề gốc vẽ bằng ngoại hình nghề gốc
const _jPaint2=jPaint;jPaint=function(c,k,locked,t,nobg){if(JOBS[k]&&S.fromCls){const s=S.cls;S.cls=S.fromCls;try{return _jPaint2(c,k,locked,t,nobg)}finally{S.cls=s}}return _jPaint2(c,k,locked,t,nobg)};

function jAfter(){refresh();P.hp=D.hp;P.mp=D.mp;P.rage=0;P.cd=[0,0,0];buildSkills();ui.cache={};G.jobAsk=null;closeSys();save()}
function jDo(a){if(!S||!P||P.dead)return;const base=jBase();
 if(a==='up'){if(!jCan('up'))return;S.jobUp=1;jAfter();const J=curJob();jobCine(base,S.job);later(.6,()=>ui.sys('<span class="enc">▓▓ Thăng Hoa ▓▓</span><br><b>'+J.n+'</b>','Kỹ năng mới: '+SKILLS[J.up[1]].n+'. Nội tại mạnh hơn 50%.','secret'));return}
 if(a==='m'){if(!jCan('m'))return;S.jobM=1;jAfter();G.shake=14;fx('pillar',P.x,P.y,{col:'rgba(255,122,240,1)',d:1.4,r:52});sparkRise(P.x,P.y,'#ff7af0',30);sfx('ult');later(.4,()=>ui.sys('<span class="enc">▓▓ Tinh Thông ▓▓</span><br><b>'+esc(clsN())+'</b>','Kỹ năng của chức: hồi nhanh hơn 30%, tốn ít hơn 30% năng lượng, mạnh hơn 30%.','secret'));return}
 if(!jCan(a))return;const J=JOBS[a];
 if(J&&!J.t3){S.job=a;S.jobs[a]=1}
 else if(J&&J.t3){S.job2=jT2();S.job=a;S.jobs[a]=1}
 else{S.job2=jT2();S.job=null;S.fromCls=base;S.cls=a;S.jobs[a]=1}
 jAfter();jobCine(base,a)}
$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-j2]');if(!b)return;e.stopPropagation();const a=b.dataset.j2;if(G.jobAsk===a)jDo(a);else{G.jobAsk=a;sfx('ui');renderSys()}});
// màn chuyển chức: thêm dòng bậc cho Thăng Hoa
{const st=document.createElement('style');st.textContent=`.jpath{display:flex;flex-wrap:wrap;gap:4px;align-items:center;justify-content:center;margin:4px 0 6px}.jpath span{padding:3px 9px;border-radius:99px;background:#ffffff10;color:#8fa3b9;font:700 12px 'Be Vietnam Pro'}.jpath span.on{background:#ffd27a26;color:#ffd27a}.jpath i{color:#5a6a80;font-style:normal}
.jrq{list-style:none;margin:4px 0 6px;padding:0;color:#ff9a9a;text-align:left}.jrq li{margin:1px 0;font:600 12px 'Be Vietnam Pro'!important}.jrq li.y{color:#8fe3a8}`;document.head.appendChild(st)}
