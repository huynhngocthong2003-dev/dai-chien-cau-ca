'use strict';
// ================= BÍ ẨN: ẤN KÝ HỪNG ĐÔNG · LỮ KHÁCH KHÔNG TÊN · LINH VŨ · ẨN ĐẠO =================
// Mười Ấn Ký giấu ở mười vùng, mỗi Ấn chỉ hiện ra khi đúng điều kiện. Ấn Ký mở chuỗi sự kiện ẩn của Lữ Khách Không Tên,
// đánh thức linh hồn vũ khí (Linh Vũ) và mở con đường phát triển ẩn của nhân vật (Ẩn Đạo: Bình Minh / Hoàng Hôn).
const GLY=[
 {n:'Ấn Khởi Nguyên',x:2650,y:640,col:'255,214,120',k:'per',v:15,h:'Giữa đồng cỏ Sương Mai. Chỉ đôi mắt tinh tường (Tinh thần 15) mới thấy.',
  l:'“Ta sinh ra ở một ngôi làng có cái giếng biết lắng nghe. Ngày ta rời làng, mẹ gọi tên ta lần cuối.”'},
 {n:'Ấn Tro Tàn',x:3900,y:330,col:'255,130,60',k:'night',h:'Rừng Tro Tàn. Chỉ hiện ra khi trời tối.',
  l:'“Ngọn lửa đầu tiên ta dập tắt không phải của rồng. Đó là lửa thiêu ngôi làng của chính ta.”'},
 {n:'Ấn Băng Lặng',x:2300,y:560,col:'150,220,255',k:'still',v:5,h:'Băng Nguyên Gió Hú. Có người từng ngồi thiền ở đây. Hãy đứng yên đủ lâu.',
  l:'“Ta ngồi đây ba ngày ba đêm, chờ một người bạn không bao giờ quay lại.”'},
 {n:'Ấn Sao Rơi',x:4400,y:700,col:'200,170,255',k:'combo',v:25,h:'Thảo Nguyên Sao Rơi. Sao chỉ đáp lại một chuỗi đòn dài (combo 25) gần nơi chúng rơi.',
  l:'“Mỗi ngôi sao rơi là một điều ước chưa thành. Ta đã ước được quên.”'},
 {n:'Ấn Hoàng Hôn',x:3300,y:420,col:'255,120,170',k:'blood',h:'Đồi Nhập Nhoạng. Chỉ mở lòng cho kẻ đang rỉ máu (dưới nửa máu) khi đêm xuống.',
  l:'“Lúc mặt trời lặn, bóng ta dài nhất. Có lúc ta tưởng cái bóng mới là ta.”'},
 {n:'Ấn Thủy Triều',x:2050,y:600,col:'90,230,220',k:'pdodge',h:'Rạn San Hô Phát Sáng. Thủy triều nhường lối cho một cú né hoàn hảo.',
  l:'“Biển trả lại mọi thứ người ta ném xuống. Trừ cái tên của ta.”'},
 {n:'Ấn Cội Rễ',x:4700,y:360,col:'140,255,140',k:'per',v:40,h:'Rừng Nấm Phát Quang. Rễ cây chỉ thì thầm với người có Tinh thần 40.',
  l:'“Rễ cây nhớ mọi bước chân đi qua. Chúng nhớ cả ta, dù ta đã quên chính mình.”'},
 {n:'Ấn Thiên Khung',x:3000,y:520,col:'255,240,200',k:'stillnight',v:5,h:'Đảo Mây Lơ Lửng. Chờ đêm xuống rồi lặng yên.',
  l:'“Trên mây, ta gặp Hừng Đông. Nàng hỏi tên ta. Ta không trả lời được.”'},
 {n:'Ấn Kim Giờ',x:4100,y:450,col:'255,200,90',k:'noon',h:'Sa Mạc Thời Gian. Đồng hồ cát chảy ngược vào giờ chính ngọ (12:00–14:00).',
  l:'“Ta xin thời gian dừng lại. Thời gian đồng ý, với một cái giá.”'},
 {n:'Ấn Tâm Cổng',x:6260,y:480,col:'210,160,255',k:'last',h:'Mảnh cuối cùng. Chỉ người đã nghe trọn câu chuyện mới tìm thấy.',
  l:'“Cái giá là tên của ta. Và giờ, ngươi mang nó trở về.”'}];
const WS_CAP=[0,10,20,30,40],WS_ST=['Chưa thức tỉnh','Say Ngủ','Thì Thầm','Cộng Minh','Chân Danh'];
const WSN={knight:'Kiếm Sơ Minh',archer:'Cung Truy Nhật',barb:'Rìu Khai Thiên',rogue:'Song Đao Ảnh Nguyệt',mage:'Trượng Vạn Tinh',cleric:'Thánh Thư Sơ Minh',saint:'Kiếm Vô Ngã',necro:'Trượng Hồi Hồn',dragoon:'Thương Long Hồn'};
const PATHS={
 dawn:{n:'Đạo Bình Minh',col:'255,214,120',d:'Kẻ đứng vững, che chắn, không chịu gục ngã.',t:['+10% máu tối đa, +4% giảm sát thương','Dưới 40% máu: hồi 1,5% máu mỗi giây. Thêm +4% giảm sát thương','Bất Diệt: gục ngã thì đứng dậy với 30% máu (mỗi 90 giây). Thêm +15% máu tối đa']},
 dusk:{n:'Đạo Hoàng Hôn',col:'200,110,255',d:'Kẻ lao vào bóng tối, hút lấy sinh lực kẻ thù.',t:['+8% sát thương, +4% chí mạng','Hút 3% sát thương gây ra thành máu','Tận Diệt: +30% sát thương chí mạng, +25% sát thương lên kẻ địch dưới 30% máu']}};
// tên Ẩn Đạo theo nghề gốc: [Bình Minh, Hoàng Hôn]
const PNAME={knight:['Thánh Kỵ Sĩ','Hắc Kỵ Sĩ'],archer:['Xạ Thủ Rạng Đông','Thợ Săn Bóng Đêm'],barb:['Chiến Thần Bất Khuất','Cuồng Huyết Chiến Quỷ'],rogue:['Ảnh Vệ Bình Minh','Sát Thủ Hoàng Hôn'],
 mage:['Tinh Quang Pháp Sư','Hắc Ám Pháp Sư'],cleric:['Thánh Giả','Ẩn Tu Hoàng Hôn'],saint:['Kiếm Thánh Sơ Quang','Kiếm Ma'],necro:['Linh Mục Vong Hồn','Minh Vương'],dragoon:['Kim Long Kỵ','Hắc Long Kỵ']};
const pathN=k=>PATHS[k].n+' · '+(PNAME[S.cls]||PNAME.knight)[k==='dawn'?0:1];
Object.assign(TITLES,{
 reader:{n:'Kẻ Đọc Ấn',d:'+10 Tinh thần',b:{per:10}},
 mirror:{n:'Kẻ Đối Diện Chính Mình',d:'+6% sát thương, +6% máu tối đa',b:{dmgP:.06,hpP:.06}},
 named:{n:'Người Trả Lại Tên',d:'+4 mọi chỉ số, +10% sát thương lên trùm',b:{all:4,bossP:.1}}});
FOES.mirror={n:'Bóng Của Chính Ngươi',hp:1000,dmg:50,spd:150,rng:130,cd:1.05,xp:100,gold:[300,420],r:18,lv:1};
WIND.mirror=.35;
LOOK.nameless={skin:'#d9c2a8',hood:'#2c2f3c',body:'#3e4252',body2:'#22242e',trim:'#ffd27a',leg:'#22242e',boot:'#15161c',robe:1,eye:'#ffe6a8'};

function hxS(){if(!S)return null;if(!S.hx)S.hx={g:[],st:0,ws:{stage:0,lv:0,xp:0},path:null,pt:0,mirQ:0,mir:0};return S.hx}
const wsNeed=lv=>8+lv*3;
function wsName(){const h=hxS();if(h.ws.stage<4)return'Linh Vũ · '+WS_ST[h.ws.stage];return(WSN[S.cls]||'Linh Vũ')+(h.path?' · '+(h.path==='dawn'?'Bình Minh':'Hoàng Hôn'):'')}
function wsXP(n){const h=hxS(),w=h.ws;if(!w.stage)return;const cap=WS_CAP[w.stage];if(w.lv>=cap){w.xp=0;if(!G.wsCapN){G.wsCapN=1;callout('Linh Vũ đã chạm giới hạn. Cần một cơ duyên…','#c8a0ff')}return}
 w.xp+=n;let up=0;while(w.lv<cap&&w.xp>=wsNeed(w.lv)){w.xp-=wsNeed(w.lv);w.lv++;up=1}if(w.lv>=cap)w.xp=0;
 if(up){refresh();callout('Linh Vũ cấp '+w.lv,'#d9b8ff',P.x,P.y-130,1);sparkRise(P.x,P.y,'#c8a0ff',14);sfx('ting')}}
function soulCol(a=1){const h=hxS();const c=h.path?PATHS[h.path].col:'200,170,255';return`rgba(${c},${a})`}

// ---------- chỉ số ----------
const _derive=derive;
derive=function(){const d=_derive();const h=hxS();if(!h)return d;const w=h.ws;
 if(w.stage){d.atk=Math.round(d.atk*(1+w.lv*.012));if(w.stage>=3)d.sk.critdmg=(d.sk.critdmg||0)+.2;if(w.stage>=4)d.aspd+=.06}
 const t=h.pt;
 if(h.path==='dawn'){d.hp=Math.round(d.hp*(1+(t>=1?.1:0)+(t>=3?.15:0)));d.def=Math.min(.7,d.def+(t>=1?.04:0)+(t>=2?.04:0))}
 else if(h.path==='dusk'){if(t>=1){d.atk=Math.round(d.atk*1.08);d.crit=Math.min(.8,d.crit+.04)}if(t>=2)d.sk.leech=(d.sk.leech||0)+.03;if(t>=3){d.sk.critdmg=(d.sk.critdmg||0)+.3;d.sk.execute=(d.sk.execute||0)+.25}}
 return d};

// ---------- linh hồn vũ khí trong chiến đấu ----------
const _itemProc=itemProc;
itemProc=function(f,a,crit){_itemProc(f,a,crit);const h=hxS();if(!h||!h.ws.stage||f.type==='dummy')return;
 if(h.ws.stage>=2&&Math.random()<.15)later(.09,()=>{if(f.dead)return;sparks(f.x,f.y-40,soulCol(1),7);dmgFoe(f,0,{raw:a*.4,dot:1})});
 if(h.ws.stage>=4&&Math.random()<.1){ring(f.x,f.y,96,soulCol(1));sparkRise(f.x,f.y,soulCol(1),10);for(const g of G.foes)if(!g.dead&&g.type!=='dummy'&&Dd(g,f)<100+g.r*.5)dmgFoe(g,0,{raw:a*.8,dot:1})}};
const _killFoe=killFoe;
killFoe=function(f){_killFoe(f);if(f.type==='dummy')return;const F=FOES[f.type];wsXP(f.type==='mirror'?40:F.boss?30:f.elite?5:1);if(f.type==='mirror')mirrorDown(f)};
const _hurtP=hurtP;
hurtP=function(dmg,src){const was=P.dead;_hurtP(dmg,src);const h=hxS();
 if(!was&&P.dead&&h.path==='dawn'&&h.pt>=3&&G.t-(G.undyT||-999)>90){G.undyT=G.t;P.dead=0;P.hp=Math.round(D.hp*.3);P.inv=2;G.slow=.8;callout('BẤT DIỆT!','#ffe08a',P.x,P.y-120,1);fx('pillar',P.x,P.y,{col:'rgba(255,214,120,1)',d:1,r:40});sparkRise(P.x,P.y,'#ffe08a',20);sfx('ult')}};
const _daily=daily;
daily=function(id){if(id==='pdodge'&&G)G.pdT=G.t;return _daily(id)};

// ---------- ấn ký ----------
function glyphRev(g,i,dt){const night=G.sky.d>.38,d=Dd(P,g);
 if(G.gRev)return 1;
 switch(g.k){
  case'per':return D.s.per>=g.v;
  case'night':return night;
  case'noon':{const hr=((G.day%1)*24+6)%24;return hr>=12&&hr<14}
  case'last':{const h=hxS();return h.st>=4&&!!S.boss10&&GLY.every((_,j)=>j===9||h.g.includes(j))}
  case'still':case'stillnight':{if((g.k==='still'||night)&&d<48&&!P.mv&&!P.atk&&!P.dead){G.gStill=(G.gStill||0)+dt;if(Math.random()<.25)part({x:g.x+rand(-40,40),y:g.y+rand(-12,12),z:-4,vz:-rand(30,70),d:.9,s:2.5,col:`rgb(${g.col})`,add:1});if(G.gStill>g.v)G.gRev=1}else G.gStill=0;break}
  case'combo':if(G.combo>=g.v&&d<380)G.gRev=1;break;
  case'blood':if(night&&P.hp<D.hp*.5&&d<380)G.gRev=1;break;
  case'pdodge':if(G.t-(G.pdT??-9)<2.5&&d<260)G.gRev=1;break}
 return G.gRev||0}
function findGlyph(i){const h=hxS();if(h.g.includes(i))return;const g=GLY[i];h.g.push(i);S.pts+=2;G.glyph=null;
 G.shake=8;G.slow=1;fx('pillar',g.x,g.y,{col:`rgba(${g.col},1)`,d:1.2,r:46});ring(g.x,g.y,120,`rgb(${g.col})`);sparkRise(g.x,g.y,`rgb(${g.col})`,26);sfx('lvl');
 const n=h.g.length;
 if(i===9){finale();return}
 secret(g.n+' · '+n+'/10',`<i>${g.l}</i><br>+2 điểm chỉ số.${n===2&&h.st===0?'<br><span class="enc">Đêm nay, hãy về làng. Có người đang chờ.</span>':''}`);
 if(n>=5)later(2.5,()=>grantTitle('reader'));refresh()}

// ---------- Lữ Khách Không Tên ----------
const NL_N='Lữ Khách Không Tên';
function nlHere(){const h=hxS();if(!h)return 0;const night=G.sky.d>.38;
 if(h.st===5&&REG.id===9)return 1;if(!night)return 0;return h.st>0||h.g.length>=2}
function nlU(){const has=G.npcs.find(n=>n.id==='nameless');const want=nlHere();
 if(want&&!has){const n={id:'nameless',n:NL_N,look:'nameless',x:VEND-150,y:600,face:-1,walk:0,mv:0};G.npcs.push(n);
  for(let i=0;i<22;i++)part({x:n.x+rand(-24,24),y:n.y,z:-rand(0,90),vz:-rand(20,70),d:rand(.8,1.4),s:rand(2,4),col:'#ffe6a8',add:1});
  if(!G.nlAnn&&P.x<VEND+600){G.nlAnn=1;callout('Có ai đó đứng ở rìa làng…','#ffe6a8',n.x,n.y-120)}}
 else if(!want&&has&&!(ui.dlg&&ui.dlg.n===has)){G.npcs.splice(G.npcs.indexOf(has),1);for(let i=0;i<14;i++)part({x:has.x+rand(-20,20),y:has.y,z:-rand(0,80),vz:-rand(30,80),d:1,s:3,col:'#ffe6a8',add:1})}}
function nlTalk(){const h=hxS(),n=h.g.length,w=h.ws;
 if(h.st===0)return{lines:['…Ngươi nhìn thấy ta? Lạ thật. Đã lâu lắm rồi không ai nhìn thấy ta.','Ta không có tên. Đúng hơn là ta đã đánh mất nó. Ta xé nó thành mười Ấn Ký, giấu khắp những vùng đất mà Cổng chạm tới.','Ngươi đã chạm vào '+n+' mảnh. Ta nghe thấy chúng gọi.','Vũ khí trong tay ngươi đang ngủ. Thứ vũ khí nào đã nếm máu quái vật cũng có một linh hồn đang ngủ.','Để ta đánh thức nó. Từ nay, mỗi kẻ địch ngã xuống sẽ nuôi lớn nó.'],
  end:()=>{h.st=1;w.stage=1;refresh();G.slow=1;fx('pillar',P.x,P.y,{col:'rgba(200,170,255,1)',d:1,r:36});sfx('ult');ui.sys('<b>Linh Vũ đã thức tỉnh</b>','Linh hồn vũ khí lớn dần sau mỗi kẻ địch bị hạ: +1,2% sát thương mỗi cấp. Xem ở bảng Hệ Thống (C) → Bí Ẩn.','secret');save()}};
 if(h.st===1){if(n<4||w.lv<WS_CAP[1])return{lines:['Linh hồn vũ khí của ngươi còn non. Cho nó nếm thêm trận chiến.',`Khi nó chạm tới cấp ${WS_CAP[1]} (hiện ${w.lv}) và ngươi đã có 4 Ấn Ký (hiện ${n}), hãy tìm ta lúc đêm xuống.`]};
  return{lines:['Linh hồn vũ khí của ngươi đã chạm tới giới hạn của giấc ngủ đầu tiên.','Muốn đi xa hơn, ngươi phải chọn một con đường. Nghìn năm trước, ta cũng từng đứng ở chính ngã rẽ này.','Bình Minh là kẻ đứng vững, che chắn, không chịu gục ngã. Hoàng Hôn là kẻ lao vào bóng tối, hút lấy sinh lực kẻ thù.','Chọn đi. Con đường đã chọn sẽ không thể quay lại.'],
   choices:[...['dawn','dusk'].map(k=>({t:pathN(k)+' · '+PATHS[k].t[0],fn:()=>{closeDialog();choosePath(k)}})),{t:'Để ta suy nghĩ thêm',fn:()=>closeDialog()}]}}
 if(h.st===2){if(n<6)return{lines:['Con đường của ngươi đã mở. Nhưng nó còn hẹp.',`Tìm thêm Ấn Ký (${n}/6). Ta sẽ chờ.`]};
  if(!h.mirQ)return{lines:['Ngươi đi xa hơn ta tưởng. Nhưng còn một kẻ ngươi chưa từng đánh bại.','Chính ngươi.','Khi đêm xuống, hãy ra cánh đồng ngoài làng. Bóng của ngươi sẽ đứng dậy. Nó biết mọi đòn ngươi biết.','Hạ nó, con đường của ngươi sẽ mở thêm một bậc.'],end:()=>{h.mirQ=1;save()}};
  return{lines:['Bóng của ngươi đang chờ ngoài cánh đồng, khi đêm xuống. Đừng sợ nó. Nó chỉ mạnh bằng nỗi sợ của ngươi.']}}
 if(h.st===3){if(n<9||!S.boss10)return{lines:['Ngươi đã thắng chính mình. Hiếm ai làm được.',`Khi ngươi có chín Ấn Ký (hiện ${n}) và Kẻ Nuốt Bình Minh đã ngã, hãy tìm ta.`]};
  return{lines:['Kẻ Nuốt Bình Minh đã ngã. Ta thấy nhẹ hơn.','Ngươi muốn biết ta là ai? Nghìn năm trước, ta là Người Thức Tỉnh đầu tiên. Ta cũng đã đứng ở Tâm Cổng như ngươi.','Để khóa Đêm Dài, Cổng đòi một cái giá: tên của người khóa nó. Không có tên, ta không thể chết, cũng không thể về nhà.','Chín mảnh đã ở trong tay ngươi. Mảnh cuối cùng nằm ngay giữa Tâm Cổng, nơi ta đánh mất nó.','Hãy mang nó về. Ta muốn được nghe lại tên mình, một lần thôi.'],end:()=>{h.st=4;save();ui.sys('<b>Ấn Ký cuối cùng</b>','Mảnh cuối nằm giữa đấu trường Tâm Cổng.','secret')}}}
 if(h.st===4)return{lines:['Mảnh cuối cùng ở giữa Tâm Cổng. Đi đi.']};
 return{lines:['Tên ta là Sơ Minh. Cảm ơn ngươi đã nhớ giùm ta.','Linh hồn thanh vũ khí cũ của ta giờ ở trong vũ khí của ngươi. Hãy để nó được thấy bình minh mỗi ngày.']}}
function choosePath(k){const h=hxS();h.path=k;h.pt=1;h.st=2;h.ws.stage=2;G.wsCapN=0;refresh();P.hp=D.hp;G.slow=1.2;G.shake=10;
 fx('pillar',P.x,P.y,{col:`rgba(${PATHS[k].col},1)`,d:1.2,r:44});ring(P.x,P.y,140,`rgb(${PATHS[k].col})`);sparkRise(P.x,P.y,`rgb(${PATHS[k].col})`,30);sfx('ult');
 ui.sys('<span class="enc">▓▓ Ẩn Đạo đã mở ▓▓</span><br><b>'+pathN(k)+'</b>',PATHS[k].d+' Bậc 1: '+PATHS[k].t[0]+'. Linh Vũ thức tỉnh bậc 2: Thì Thầm.','secret');save()}

// ---------- Bóng Của Chính Ngươi ----------
function mirrorU(dt){const h=hxS();if(h.st!==2||!h.mirQ||h.mir)return;const night=G.sky.d>.38;
 if(!night||P.x<VEND+300||P.x>ARENA[0]-200||G.foes.some(f=>f.type==='mirror'&&!f.dead)){G.mirT=3;return}
 G.mirT=(G.mirT??3)-dt;if(G.mirT>0)return;G.mirT=99;
 const F=FOES.mirror;F.lv=S.lv;F.dmg=Math.round(D.hp*.085);F.xp=Math.round(need()*.25/(typeof lvBaseK==='function'?lvBaseK():1));const hp=Math.round(D.atk*42+D.hp*1.2);
 const x=clamp(P.x-P.face*200,VEND+80,ARENA[0]-80),f=mkFoe('mirror',x,P.y,x);f.max=f.hp=hp;f.face=Math.sign(P.x-x)||1;f.aggro=4;G.foes.push(f);
 for(let i=0;i<30;i++)part({x:x+rand(-20,20),y:P.y,z:-rand(0,90),vz:-rand(40,120),d:rand(.6,1.2),s:rand(2,4),col:'#9a6bff',add:1});
 G.shake=8;sfx('boom');callout('Bóng của bạn tách khỏi mặt đất…','#c8a0ff',x,P.y-130,1)}
const _fs10=foeStrike10;
foeStrike10=function(f,F){if(f.type!=='mirror')return _fs10(f,F);f.mc=(f.mc||0)+1;const dx=P.x-f.x;
 if(Math.abs(dx)>92||f.mc%4===0){const a=Math.atan2(P.y-f.y,dx);f.lunge=.3;f.lhit=0;f.lvx=Math.cos(a)*760;f.lvy=Math.sin(a)*420;sparks(f.x,f.y-30,'#9a6bff',8);sfx('swing');return 1}
 if(f.mc%3===0){const x=P.x,y=P.y,dm=F.dmg*1.4;tele(x,y,92,.65,()=>{if(Dd(P,{x,y})<96)hurtP(dm,f);ring(x,y,92,'#9a6bff');sparkRise(x,y,'#9a6bff',10);sfx('boom')},'#9a6bff');return 1}
 if(dx*f.face>-12&&dx*f.face<F.rng&&Math.abs(P.y-f.y)<32)hurtP(F.dmg,f);sfx('swing');return 1};
function mirrorDown(f){const h=hxS();if(h.mir)return;h.mir=1;h.st=3;h.pt=Math.max(h.pt,2);h.ws.stage=3;G.wsCapN=0;refresh();G.slow=1.4;
 later(1.2,()=>{secret('Bóng Của Chính Ngươi','Cái bóng tan vào chân bạn, và bạn thấy mình nhẹ hơn.<br>Ẩn Đạo lên bậc 2: '+PATHS[h.path].t[1]+'.<br>Linh Vũ thức tỉnh bậc 3: Cộng Minh (+20% sát thương chí mạng).');grantTitle('mirror')})}
function drawMirror(c,f,o){c.save();c.filter='brightness(.3) saturate(.4)';drawChar(c,S.cls,{...o,fem:S.sex==='f',eq:visEq()});c.restore();
 if(!f.dead){c.save();c.globalCompositeOperation='lighter';glow(c,f.x+f.face*6,f.y-64,22,'rgba(170,110,255,1)',.7);c.restore();
  if(Math.random()<.35)part({x:f.x+rand(-16,16),y:f.y,z:-rand(0,70),vz:-rand(30,70),d:.7,s:rand(2,3.5),col:'#9a6bff',add:1})}}

// ---------- kết thúc chuỗi ----------
function finale(){const h=hxS();h.st=5;h.ws.stage=4;h.ws.lv=Math.max(h.ws.lv,WS_CAP[3]);h.pt=3;G.wsCapN=0;refresh();P.hp=D.hp;
 G.slow=2;G.shake=20;fx('pillar',P.x,P.y,{col:'rgba(255,230,170,1)',d:2,r:60});for(let i=0;i<4;i++)later(i*.25,()=>ring(P.x,P.y,80+i*50,soulCol(1)));
 later(1.4,()=>{secret('Ấn Tâm Cổng · 10/10',`<i>${GLY[9].l}</i><br>Mười Ấn hợp làm một cái tên: <b>Sơ Minh</b>.<br>Linh hồn vũ khí của Người Thức Tỉnh đầu tiên nhập vào vũ khí của bạn: <b>${wsName()}</b>.<br>Ẩn Đạo bậc 3: ${PATHS[h.path||'dawn'].t[2]}.`);grantTitle('named')})}

// ---------- vòng lặp ----------
const _secretsU=secretsU;
secretsU=function(dt){_secretsU(dt);const h=hxS();G.glyph=null;
 const i=REG.id,g=GLY[i];
 if(g&&!h.g.includes(i)&&!P.dead){const rev=glyphRev(g,i,dt);g._a=rev?Math.min(1,(g._a||0)+dt*1.5):Math.max(0,(g._a||0)-dt*2);
  if(rev&&!G.gAnn&&Dd(P,g)<420){G.gAnn=1;callout('Một Ấn Ký hiện lên…',`rgb(${g.col})`,g.x,g.y-90,1);sfx('ting')}
  if(!rev&&D.s.per>=25&&Dd(P,g)<320&&Math.random()<.06)part({x:g.x+rand(-30,30),y:g.y+rand(-10,10),z:-rand(0,20),vz:-40,d:.8,s:2.5,col:`rgb(${g.col})`,add:1});
  if(rev&&Dd(P,g)<54&&!G.near&&!G.chest&&!G.portal){G.glyph=g;if(tap('talk')&&mode==='play')findGlyph(i)}}
 nlU();mirrorU(dt);
 if(h.path==='dawn'&&h.pt>=2&&!P.dead&&P.hp<D.hp*.4)P.hp=Math.min(D.hp,P.hp+D.hp*.015*dt);
 if(h.ws.stage>=2&&!P.dead&&!P.hidden&&Math.random()<(h.ws.stage>=4?.3:.12))part({x:P.x+P.face*18+rand(-10,10),y:P.y,z:-rand(30,70),vz:-rand(20,50),d:.8,s:rand(1.5,3),col:soulCol(1),add:1})};
function drawGlyph(c,g,t){const a=g._a||0,done=hxS().g.includes(GLY.indexOf(g));if(!done&&a<=.01)return;const A=done?.22:a,col=g.col;
 c.save();c.translate(g.x,g.y);c.globalCompositeOperation='lighter';if(!done)glow(c,0,0,90,`rgba(${col},1)`,.35*A);
 c.scale(1,.38);c.globalAlpha=A;c.strokeStyle=`rgba(${col},.95)`;c.lineWidth=3;c.beginPath();c.arc(0,0,48,0,7);c.stroke();c.lineWidth=2;c.beginPath();c.arc(0,0,32,0,7);c.stroke();
 c.save();c.rotate(t*.6);for(let i=0;i<8;i++){c.rotate(Math.PI/4);c.beginPath();c.moveTo(36,0);c.lineTo(44,-4);c.lineTo(44,4);c.closePath();c.fillStyle=`rgba(${col},.9)`;c.fill()}c.restore();
 c.save();c.rotate(-t*.9);c.beginPath();for(let i=0;i<8;i++){const r=i%2?9:22,an=i*Math.PI/4;c.lineTo(Math.cos(an)*r,Math.sin(an)*r)}c.closePath();c.fillStyle=`rgba(${col},.8)`;c.fill();c.restore();c.restore();
 if(!done&&a>.3){c.save();c.globalCompositeOperation='lighter';const gr=c.createLinearGradient(0,g.y,0,g.y-220);gr.addColorStop(0,`rgba(${col},${.35*a})`);gr.addColorStop(1,`rgba(${col},0)`);c.fillStyle=gr;c.fillRect(g.x-22,g.y-220,44,220);c.restore()}}
const _drawTele=drawTele;
drawTele=function(c){const h=hxS();if(h&&mode!=='title'){const g=GLY[REG.id];if(g)drawGlyph(c,g,G.t);
  if(h.pt>=1&&!P.hidden&&!P.dead){c.save();c.globalCompositeOperation='lighter';c.translate(P.x,P.y);c.scale(1,.32);c.strokeStyle=`rgba(${PATHS[h.path].col},${.35+.15*Math.sin(G.t*3)})`;c.lineWidth=2+h.pt;c.beginPath();c.arc(0,0,34+h.pt*3,0,7);c.stroke();c.restore()}}
 _drawTele(c)};
const _drawGlows=drawGlows;
drawGlows=function(c){_drawGlows(c);const h=hxS();if(!h||P.hidden||P.dead||h.ws.stage<2||mode==='title')return;glow(c,P.x+P.face*24,P.y-50,h.ws.stage>=4?46:30,soulCol(1),(h.ws.stage>=4?.55:.32)+.08*Math.sin(G.t*4))};

// ---------- hội thoại ----------
const _npcTalk=npcTalk;
npcTalk=function(n){if(n.id==='nameless')return nlTalk();const r=_npcTalk(n);const h=hxS();
 if(n.id==='kid'&&!h.g.includes(0)&&Math.random()<.5)return{lines:['Ông kể ngoài đồng cỏ có một vòng tròn phát sáng. Chỉ người tinh mắt mới thấy. Cháu chưa thấy bao giờ!']};
 if(n.id==='porter'&&h.g.length>=1&&GLY[REG.id]&&!h.g.includes(REG.id)&&REG.id!==9)r.lines=['Ta cảm thấy một Ấn Ký ở vùng này. Lời đồn: '+GLY[REG.id].h,...r.lines];
 return r};

// ---------- bảng Hệ Thống: thẻ Bí Ẩn ----------
function hxTabOn(){const h=hxS();return h&&(h.g.length>0||h.st>0||jobList().length>0)}
function hxPanel(){const h=hxS(),w=h.ws,n=h.g.length;let s=jobPanel()+`<h4>ẤN KÝ HỪNG ĐÔNG · ${n}/10</h4><div class="ql">`;
 GLY.forEach((g,i)=>{const f=h.g.includes(i);s+=`<div class="qi secret ${f?'done':'lock'}">${typeof glyIconC==='function'?`<img class="glyi${f?'':' off'}" src="${glyIconC(i)}" alt="">`:`<span class="mk">${f?'✓':'?'}</span>`}<div><b>${f?esc(g.n):'???'}</b><small>${esc(f?g.l:g.h)}</small></div><small>${i===9?'':'Vùng '+(i+1)}</small></div>`});s+='</div>';
 const step=['Tìm 2 Ấn Ký rồi về làng lúc đêm xuống.','Linh Vũ cấp 10 và 4 Ấn Ký, rồi tìm Lữ Khách lúc đêm.',h.mirQ?'Hạ Bóng Của Chính Ngươi ngoài cánh đồng, lúc đêm.':'Tìm 6 Ấn Ký, rồi gặp Lữ Khách.','Có 9 Ấn Ký và hạ Kẻ Nuốt Bình Minh, rồi gặp Lữ Khách.','Tìm Ấn Ký cuối cùng giữa Tâm Cổng.','Đã hoàn thành. Lữ Khách tên là Sơ Minh.'][h.st];
 s+=`<h4>LỮ KHÁCH KHÔNG TÊN</h4><div class="ql"><div class="qi ${h.st>=5?'done':'cur'}"><span class="mk">${h.st>=5?'✓':'!'}</span><div><b>${h.st?'Chuỗi sự kiện ẩn · bước '+Math.min(5,h.st+1)+'/6':'???'}</b><small>${esc(step)}</small></div><small></small></div></div>`;
 if(w.stage){const cap=WS_CAP[w.stage],pc=w.lv>=cap?100:Math.round(w.xp/wsNeed(w.lv)*100);
  s+=`<h4>LINH VŨ · LINH HỒN VŨ KHÍ</h4><div class="kv"><span>Tên</span><b>${esc(wsName())}</b><span>Bậc thức tỉnh</span><b>${w.stage}/4 · ${WS_ST[w.stage]}</b><span>Cấp</span><b>${w.lv} / ${cap}${w.lv>=cap&&w.stage<4?' (cần cơ duyên)':''}</b><span>Kinh nghiệm</span><b>${w.lv>=cap?'—':w.xp+' / '+wsNeed(w.lv)}</b>
   <span>Sát thương</span><b>+${(w.lv*1.2).toFixed(1).replace('.',',')}%</b><span>Cộng hưởng</span><b>${w.stage>=2?'15% cơ hội đánh thêm 40%':'??? (bậc 2)'}</b><span>Chí mạng</span><b>${w.stage>=3?'+20% sát thương chí mạng':'??? (bậc 3)'}</b><span>Chân Danh</span><b>${w.stage>=4?'10% cơ hội nổ hồn 80% diện rộng, +6% tốc đánh':'??? (bậc 4)'}</b></div>
   <div style="height:6px;border-radius:3px;background:#1a2030;margin:4px 0 8px"><div style="height:100%;width:${pc}%;border-radius:3px;background:linear-gradient(90deg,#8a6bff,#ffd27a)"></div></div>`}
 if(h.path){const p=PATHS[h.path];s+=`<h4>ẨN ĐẠO · ${pathN(h.path).toUpperCase()}</h4><p style="color:#8fb3c9;margin:0 0 6px">${esc(p.d)}</p><div class="ql">`+p.t.map((t,i)=>`<div class="qi ${h.pt>i?'done':'lock'}"><span class="mk">${h.pt>i?'✓':'?'}</span><div><b>Bậc ${i+1}</b><small>${h.pt>i?esc(t):'???'}</small></div><small></small></div>`).join('')+'</div>'}
 return s}

