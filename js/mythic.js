'use strict';
// ================= CHỨC NGHIỆP ẨN THẦN THOẠI =================
// Mỗi nghề gốc có đúng MỘT con đường Thần Thoại bí mật. Không có nhiệm vụ, thanh tiến độ hay NPC chỉ đường.
// Hệ thống âm thầm ghi nhận hành động của người chơi; khi đủ, một sự kiện bí mật xảy ra và trao cơ hội tiếp nhận.
//
// ---- DỮ LIỆU CHO NHÀ PHÁT TRIỂN: KHÔNG ĐƯA VÀO GIAO DIỆN ----
// Điều kiện chung (mọi nghề):
//   · cấp ≥ 40
//   · đánh bù nhìn ở làng ≥ 1500 đòn                       (S.my.dum)
//   · đốn ngã cây ≥ 200 cây                               (S.my.tree)
//   · săn được ≥ 20 linh hồn: hồn ma ban đêm hoặc Hồn Lạc (S.my.soul)
//   · đã thuần phục ít nhất 1 thú cưỡi hoang dã            (S.mounts)
// Điều kiện riêng + khoảnh khắc kích hoạt:
//   Hiệp Sĩ      → Thiên Mệnh Thánh Kỵ : chịu ≥ 300 đòn khi đang có khiên/Thánh Giáp (S.my.shH)
//                  khoảnh khắc: bình minh (05:00–07:00), đứng yên 8 giây cạnh bù nhìn ở làng.
//   Cung Thủ     → Tinh Hà Thần Xạ     : hạ ≥ 300 quái từ xa hơn 480 (S.my.far)
//                  khoảnh khắc: ban đêm, làm ngã một cây khi đứng cách nó ≥ 420.
//   Chiến Binh Rìu → Hồng Hoang Chiến Thần : chuỗi hạ quái không chết, không về làng đạt 200 (S.my.stk)
//                  khoảnh khắc: chính lúc chuỗi chạm 200.
//   Sát Thủ      → Vô Ảnh Thiên Sát    : ≥ 200 lần né hoàn hảo (S.my.pd)
//                  khoảnh khắc: ban đêm, hạ liên tiếp 25 quái mà không bị chạm (S.my.nh).
//   Pháp Sư      → Khai Nguyên Pháp Thần : tung ≥ 2000 kỹ năng (S.my.cast)
//                  khoảnh khắc: 23:00–01:00, bắt một Hồn Lạc trong vòng 2 giây sau khi tung kỹ năng.
//   Mục Sư       → Sinh Tử Thần Quan   : ≥ 10 lần tụt dưới 10% máu rồi hồi lên trên 60% mà không gục (S.my.nd)
//                  khoảnh khắc: ban đêm ở làng, máu dưới 30%, đứng yên 6 giây bên giếng.
// Hồn Lạc: đốm sáng linh hồn hiếm, trôi ngoài bãi săn (đêm dày hơn), né khi người chơi lại gần, chạm vào là bắt được.
const MY_LV=40,MY_C={dum:1500,tree:200,soul:20};
const MYJ={
 knight:{k:'thanky',n:'Thiên Mệnh Thánh Kỵ',role:'Đỡ đòn · Hỗ trợ · Phản đòn',col:'#ffd76a',c2:'#fff6d0',need:['shH',300],res:'Thánh Ấn',
  skills:['thky1','thky2','thky3'],st:{atk:.25,hp:.4,def:.08},
  d:'Kỵ sĩ đã thề giữ lấy ánh sáng cho kẻ khác. Mỗi đòn chịu thay đồng đội khắc thêm một Thánh Ấn lên khiên.',
  feat:'Chịu đòn tích Thánh Ấn (tối đa 10). Từ 5 Ấn: giảm 15% sát thương nhận vào.',
  lore:['Bình minh hôm ấy không mọc từ phía đông.','Nó mọc từ chính tấm khiên đã sứt mẻ của ngươi.','“Ngươi đã chịu đòn thay cho những thứ không biết cảm ơn: một hình nộm rơm, những gốc cây, những linh hồn lạc.”','“Lời thề không cần người chứng. Nhận lấy Thiên Mệnh, và đừng bao giờ ngã trước kẻ ngươi bảo hộ.”']},
 archer:{k:'tinhha',n:'Tinh Hà Thần Xạ',role:'Tầm xa · Xạ kích chính xác',col:'#9fc8ff',c2:'#e8f2ff',need:['far',300],res:'Tinh Ấn',
  skills:['thha1','thha2','thha3'],st:{atk:.35,hp:.2,crit:.1},
  d:'Xạ thủ đọc được quỹ đạo của sao trời. Mũi tên không bay theo gió, chúng bay theo định mệnh đã được tính sẵn.',
  feat:'Mỗi đòn trúng khắc 1 Tinh Ấn (tối đa 5) lên mục tiêu: mỗi Ấn +5% sát thương nhận vào.',
  lore:['Cây cuối cùng ngã xuống không một tiếng động.','Phía trên, một chòm sao lệch khỏi vị trí suốt ngàn năm.','“Ngươi bắn từ nơi không ai thấy, trúng nơi không ai ngờ. Sao trời cũng làm như vậy.”','“Hãy giương cung. Từ đêm nay, mỗi mũi tên của ngươi là một vì sao rơi.”']},
 barb:{k:'honghoang',n:'Hồng Hoang Chiến Thần',role:'Cận chiến · Phá giáp',col:'#ff6a3a',c2:'#ffd0a0',need:['stk',200],res:'Chiến Ý',
  skills:['hh1','hh2','hh3'],st:{atk:.3,hp:.35},
  d:'Chiến binh mang trong máu tiếng trống của thời hồng hoang. Càng đánh lâu, chiến ý càng sôi trào.',
  feat:'Đánh và chịu đòn tích Chiến Ý (tối đa 100). Trên 50: sát thương tăng dần, tới +20%.',
  lore:['Hai trăm kẻ địch. Không lùi một bước, không quay về một lần.','Mặt đất dưới chân ngươi bắt đầu rung theo nhịp tim.','“Từ thuở trời đất còn dính liền, đã có một tiếng gầm như thế.”','“Đứng dậy, Chiến Thần. Rìu của ngươi sinh ra để bổ đôi bầu trời.”']},
 rogue:{k:'voanh',n:'Vô Ảnh Thiên Sát',role:'Ám sát · Cơ động · Kết liễu',col:'#a77bff',c2:'#e4d4ff',need:['pd',200],res:'Hư Vô',
  skills:['va1','va2','va3'],st:{atk:.3,hp:.15,crit:.12,spd:.1},
  d:'Sát thủ đã bước ra ngoài tầm nhận biết của thế gian. Kẻ địch chỉ biết mình đã chết khi ngã xuống.',
  feat:'Không đánh, không trúng đòn 2 giây thì tan vào Hư Vô: né 50% đòn, đòn đầu tiên ×2,2 và chắc chắn chí mạng.',
  lore:['Đêm nay không ai chạm được vào ngươi.','Kể cả bóng của chính ngươi.','“Kẻ không để lại dấu vết thì không cần tồn tại. Ngươi đã gần như không còn tồn tại.”','“Bước nốt bước cuối cùng. Vào Hư Vô.”']},
 mage:{k:'khainguyen',n:'Khai Nguyên Pháp Thần',role:'Phép đa nguyên tố · Sát thương',col:'#7fe0ff',c2:'#fff0c0',need:['cast',2000],res:'Nguyên Tố',
  skills:['kn1','kn2','kn3'],st:{atk:.35,hp:.15,cdr:.1},
  d:'Pháp sư chạm tới nguyên lý hình thành thế giới. Lửa, băng và sấm chỉ là ba cách gọi một thứ duy nhất.',
  feat:'Mỗi phép đổi nguyên tố Hỏa → Băng → Lôi và ghi vào chuỗi 3 ô. Đủ 3 nguyên tố khác nhau: Kết Ấn thành Khai Nguyên Bộc.',
  lore:['Nửa đêm. Một linh hồn lạc đi xuyên qua phép thuật của ngươi.','Và nó không tan đi. Nó học theo.','“Hai ngàn câu thần chú, mà ngươi chưa từng hỏi vì sao chúng có tác dụng.”','“Đây là câu trả lời. Mọi nguyên tố đều bắt đầu từ cùng một điểm.”']},
 cleric:{k:'sinhtu',n:'Sinh Tử Thần Quan',role:'Hồi phục · Sát thương · Điều khiển sinh tử',col:'#d8b8ff',c2:'#ffffff',need:['nd',10],res:'Tử Khí',
  skills:['st1','st2','st3'],st:{atk:.3,hp:.3,regen:.008},
  d:'Mục sư đứng trên lằn ranh giữa sống và chết. Sinh lực trong tay vừa là thuốc vừa là lưỡi hái.',
  feat:'Đổi máu lấy sát thương và Tử Khí. Dưới 30% máu: sát thương +25%.',
  lore:['Nước giếng phản chiếu hai gương mặt: một người sống, một người đã chết.','Cả hai đều là ngươi.','“Mười lần ngươi chạm vào cái chết rồi quay trở lại. Cái chết bắt đầu nhớ mặt ngươi.”','“Đừng sợ nó. Hãy cầm lấy nó, như cầm một ngọn đèn.”']}};
const MYK={};for(const b in MYJ){MYJ[b].base=b;MYK[MYJ[b].k]=MYJ[b]}
const myOn=()=>S&&S.myth&&MYK[S.myth]?MYK[S.myth]:null;
const myS=()=>{S.my=S.my||{};const m=S.my;for(const k of ['dum','tree','soul','shH','far','stk','pd','nh','cast','nd'])m[k]=m[k]||0;m.ok=m.ok||{};m.wh=m.wh||{};return m};
const myHour=()=>((G.day%1)*24+6)%24;
const myNight=()=>G&&G.sky&&G.sky.d>.38;
const myBase=()=>typeof jBase==='function'?jBase():S.cls;
function myCommon(){const m=myS();return S.lv>=MY_LV&&m.dum>=MY_C.dum&&m.tree>=MY_C.tree&&m.soul>=MY_C.soul&&(typeof mtS==='function'?mtS().length:0)>=1}
function myReady(b){const M=MYJ[b];if(!M)return false;const m=myS();return myCommon()&&m[M.need[0]]>=M.need[1]}
function myWhisper(key,txt){const m=myS();if(m.wh[key])return;m.wh[key]=1;later(1.5,()=>{callout(txt,'rgba(220,210,255,.85)',P.x,P.y-150);sfx('ting')})}
function myTry(b){const m=myS(),M=MYJ[b];if(!M||m.ok[M.k]||b!==myBase()||!myReady(b)||mode!=='play')return;m.ok[M.k]=1;save();myEvent(M)}

// ---- trạng thái chiến đấu riêng (không lưu) ----
const MYR={seal:0,sealT:0,cy:0,cyT:0,stl:0,act:0,stlF:0,seq:[],ei:0,tk:0,imm:0,rev:0,revOn:0,steal:0,dark:0,dr:0,clones:[],orbs:0,lowHp:0,still:0,lx:0,ly:0,castT:-9,hitT:0};

// ================= GHI NHẬN ÂM THẦM =================
const _dmgFoeMy=dmgFoe;
dmgFoe=function(f,mul,o={}){if(o&&o.pet)return _dmgFoeMy(f,mul,o);
 if(S&&f&&!f.dead&&f.type==='dummy'){myS().dum++;if(myS().dum===MY_C.dum)myWhisper('dum','Bù nhìn rơm khẽ cúi đầu trước ngươi.')}
 const M=myOn();let crit0=0;
 if(M&&f&&!f.dead&&f.type!=='dummy'){
  if(M.k==='tinhha'&&f.myMk&&f.myMkT>G.t)mul*=1+.05*f.myMk;
  if(M.k==='honghoang'){if(f.myBrk>G.t)mul*=1.2;if(MYR.cy>50)mul*=1+(MYR.cy-50)/250}
  if(M.k==='voanh'&&MYR.stl){mul*=2.2;P.critNext=1;MYR.stl=0;MYR.stlF=0;MYR.act=G.t;crit0=1}
  if(M.k==='sinhtu'&&P.hp<D.hp*.3)mul*=1.25}
 const a=_dmgFoeMy(f,mul,o);
 if(M&&a&&f.type!=='dummy'){
  if(M.k==='tinhha'){f.myMk=Math.min(5,(f.myMkT>G.t?f.myMk||0:0)+1);f.myMkT=G.t+8}
  if(M.k==='honghoang'&&G.t-MYR.hitT>.08){MYR.hitT=G.t;MYR.cy=Math.min(100,MYR.cy+3);MYR.cyT=G.t}
  if(M.k==='voanh'){MYR.act=G.t;if(crit0)sparks(f.x,f.y-50,'#c8a0ff',12)}
  if(M.k==='sinhtu'&&MYR.steal>G.t&&!o.dot)jHealN(a*.2)}
 return a};
const jHealN=n=>{n=Math.round(n);if(n<1||!P||P.dead)return;P.hp=Math.min(D.hp,P.hp+n)};
const _hitTreesMy=hitTrees;
hitTrees=function(test,sx){if(!S)return _hitTreesMy(test,sx);const before=PROPS.filter(t=>t.t==='btree'&&t.fell).length,L0=PROPS.filter(t=>t.t==='btree'&&!t.fell);
 _hitTreesMy(test,sx);const now=L0.filter(t=>t.fell);if(!now.length)return;const m=myS();m.tree+=now.length;if(m.tree>=MY_C.tree)myWhisper('tree','Gió trong rừng gọi một cái tên. Không phải tên ngươi.');
 if(myBase()==='archer'&&myNight()&&now.some(t=>Math.abs(t.x-P.x)>=420))myTry('archer')};
const _killFoeMy=killFoe;
killFoe=function(f){const r=_killFoeMy(f);if(!S||!f||G.petAct)return r;const m=myS(),b=myBase();
 if(f.type==='ghost'){m.soul++;if(m.soul>=MY_C.soul)myWhisper('soul','Có những bước chân rất nhẹ đi theo sau ngươi.')}
 if(f.type!=='dummy'&&f.type!=='ghost'){
  if(Dd(f,P)>480)m.far++;
  m.stk++;if(b==='barb'&&m.stk>=MYJ.barb.need[1])myTry('barb');
  m.nh++;if(b==='rogue'&&myNight()&&m.nh>=25)myTry('rogue');
  const M=myOn();if(M&&M.k==='sinhtu'&&Dd(f,P)<420)MYR.tk=Math.min(8,MYR.tk+1)}
 return r};
const _hurtPMy=hurtP;
hurtP=function(dmg,src){if(!S||!P||P.dead)return _hurtPMy(dmg,src);const M=myOn(),m=myS();
 if(M&&P.inv<=0){
  if(M.k==='voanh'&&MYR.stl&&Math.random()<.5){P.inv=.2;callout('HƯ VÔ','#c8a0ff',P.x,P.y-110);return}
  if(M.k==='thanky'&&MYR.seal>=5)dmg*=.85;
  if(M.k==='honghoang'&&MYR.dr>G.t)dmg*=.7;
  const est=dmg*(1-D.def)-(P.shield||0);
  if((M.k==='thanky'&&MYR.imm>G.t)&&P.hp-est<=1){P.hp=Math.max(1,P.hp);P.inv=.4;ring(P.x,P.y,120,'#ffe08a');callout('BẤT DIỆT','#ffe08a',P.x,P.y-120);if(src&&!src.dead&&src.hp!=null)_dmgFoeMy(src,0,{raw:Math.round(dmg*.6),dot:1});return}
  if(M.k==='sinhtu'&&MYR.revOn>G.t&&!MYR.rev&&P.hp-est<=0){MYR.rev=1;P.hp=Math.round(D.hp*.6);P.inv=1.5;myRevFx();return}}
 const sh=P.shield>0||(P.buffs&&P.buffs.aegis),hp0=P.hp,inv0=P.inv>0,pf=P.perfect>0;
 _hurtPMy(dmg,src);
 if(inv0&&pf&&!(P.perfect>0))m.pd++;
 if(P.hp<hp0){m.nh=0;if(sh)m.shH++;
  if(M){MYR.act=G.t;myStlOff();if(M.k==='thanky'&&G.t-MYR.sealT>.3){MYR.sealT=G.t;MYR.seal=Math.min(10,MYR.seal+1)}
   if(M.k==='honghoang'){MYR.cy=Math.min(100,MYR.cy+5);MYR.cyT=G.t}
   if(M.k==='thanky'&&MYR.imm>G.t&&src&&!src.dead&&src.hp!=null)_dmgFoeMy(src,0,{raw:Math.round((hp0-P.hp)*.6),dot:1})}}
 if(P.dead)m.stk=0};
const _castMy=cast;
cast=function(i){const c0=P&&P.cd?P.cd[i]:0;_castMy(i);if(P&&P.cd&&P.cd[i]>c0){myS().cast++;MYR.castT=G.t;MYR.act=G.t;myStlOff()}};

// ---- Hồn Lạc ----
function myWispU(dt){G.myW=G.myW||[];const W=G.myW,field=P.x>VEND+200&&P.x<ARENA[0]-100&&!G.arena&&!G.boss;
 G.myWT=(G.myWT==null?rand(30,60):G.myWT)-dt*(field?1:0);
 if(G.myWT<=0&&field&&W.length<2){G.myWT=myNight()?rand(25,50):rand(60,110);const x=clamp(P.x+(Math.random()<.5?-1:1)*rand(320,520),VEND+120,ARENA[0]-120);W.push({x,y:rand(TOP+30,BOT-30),t:0,life:rand(22,30),ph:rand(0,6),vx:0,vy:0})}
 for(const w of W){w.t+=dt;const d=Dd(w,P),dx=w.x-P.x,dy=w.y-P.y;
  if(d<170){const s=d||1;w.vx+=(dx/s)*260*dt;w.vy+=(dy/s)*200*dt}else{w.vx+=Math.cos(w.t*.7+w.ph)*20*dt;w.vy+=Math.sin(w.t*1.1+w.ph)*14*dt}
  w.vx*=Math.pow(.25,dt);w.vy*=Math.pow(.25,dt);w.x=clamp(w.x+w.vx*dt,VEND+60,ARENA[0]-60);w.y=clamp(w.y+w.vy*dt,TOP+10,BOT-10);
  const reach=P.atk||P.cast?70:38;if(d<reach){w.gone=1;myCatch(w)}else if(w.t>w.life)w.gone=1}
 G.myW=W.filter(w=>!w.gone)}
function myCatch(w){const m=myS();m.soul++;sfx('ting');ring(w.x,w.y,60,'#cfe8ff');sparkRise(w.x,w.y,'#e0f0ff',14);callout('Một linh hồn lạc đã yên nghỉ','rgba(220,235,255,.9)',w.x,w.y-70);
 if(m.soul>=MY_C.soul)myWhisper('soul','Có những bước chân rất nhẹ đi theo sau ngươi.');
 const h=myHour();if(myBase()==='mage'&&G.t-MYR.castT<2&&(h>=23||h<1))myTry('mage')}
function myWispDraw(c){for(const w of G.myW||[]){const a=Math.min(1,w.t/1.2,(w.life-w.t)/1.5),bob=Math.sin(w.t*3+w.ph)*6;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=Math.max(0,a);
 glow(c,w.x,w.y-46+bob,30,'#bfe4ff',.7);c.fillStyle='#f4fbff';c.beginPath();c.arc(w.x,w.y-46+bob,5,0,7);c.fill();
 for(let i=0;i<3;i++){const tt=w.t*2+i*2.1;c.globalAlpha=Math.max(0,a*.5);c.beginPath();c.arc(w.x-w.vx*.04*i+Math.sin(tt)*4,w.y-40+bob+i*6,3-i*.6,0,7);c.fill()}c.restore()}}

// ================= VÒNG CẬP NHẬT =================
const _secretsUMy=typeof secretsU==='function'?secretsU:null;
function myU(dt){if(!S||!P||!G)return;const m=myS(),b=myBase(),M=myOn();
 myWispU(dt);
 if(G.zone==='village')m.stk=0;
 if(P.dead){m.stk=0;MYR.lowHp=0}
 // tụt máu rồi hồi lại
 if(!P.dead&&P.hp<D.hp*.1)MYR.lowHp=1;else if(MYR.lowHp&&!P.dead&&P.hp>D.hp*.6){MYR.lowHp=0;m.nd++}
 // đứng yên
 const still=Math.abs(P.x-MYR.lx)<1&&Math.abs(P.y-MYR.ly)<1&&!P.atk&&!P.cast&&!P.dodge;MYR.still=still?MYR.still+dt:0;MYR.lx=P.x;MYR.ly=P.y;
 const h=myHour();
 if(b==='knight'&&MYR.still>8&&REG.id===0&&h>=5&&h<7&&G.foes.some(f=>f.type==='dummy'&&Dd(f,P)<130))myTry('knight');
 if(b==='cleric'&&MYR.still>6&&REG.id===0&&myNight()&&P.hp<D.hp*.3&&typeof WELL!=='undefined'&&Dd(P,WELL)<100)myTry('cleric');
 // lời thì thầm khi điều kiện riêng đã đủ (chỉ một lần, mơ hồ)
 if(!m.ok[MYJ[b]&&MYJ[b].k]&&myReady(b))myWhisper('r'+b,{knight:'Ánh sáng đầu ngày nhớ nơi ngươi cầm kiếm lần đầu.',archer:'Sao trời chỉ cúi xuống khi cây ở xa nhất ngã.',barb:'Chiến ý cổ xưa không cần nghỉ. Ngươi thì sao?',rogue:'Trong đêm, kẻ không bị chạm tới mới là kẻ có thật.',mage:'Linh hồn lạc nghe được phép thuật lúc nửa đêm.',cleric:'Giếng làng biết ai đang đứng giữa sống và chết.'}[b]);
 if(!M)return;
 // tài nguyên riêng
 if(M.k==='honghoang'&&G.t-MYR.cyT>3)MYR.cy=Math.max(0,MYR.cy-10*dt);
 if(M.k==='voanh'){if(P.atk)MYR.act=G.t;const want=MYR.stlF>G.t||(G.zone!=='village'&&G.t-MYR.act>2.2);if(want&&!MYR.stl){MYR.stl=1;sparkRise(P.x,P.y,'#7a5aaa',10)}else if(!want&&MYR.stl&&MYR.stlF<=G.t&&G.t-MYR.act<=2.2)MYR.stl=0}
 if(M.k==='voanh'&&MYR.clones.length){for(const cl of MYR.clones){cl.t-=dt;if(cl.t<=0&&cl.n>0){cl.n--;cl.t=.4;const f=G.foes.filter(f=>!f.dead&&f.type!=='dummy'&&f.type!=='ghost'&&Dd(f,cl)<380).sort((a,b)=>Dd(a,cl)-Dd(b,cl))[0];if(f){cl.x=f.x-(Math.sign(f.x-cl.x)||1)*40;cl.y=f.y;myGhost(cl.x,cl.y,Math.sign(f.x-cl.x)||1);dmgFoe(f,.7,{kb:6});sfx('hit')}}}MYR.clones=MYR.clones.filter(c=>c.n>0)}
 if(MYR.orbs>G.t&&(MYR.orbT=(MYR.orbT||0)-dt)<=0){MYR.orbT=.5;aoe(P.x,P.y,160,.5,{});}
 // mũi tên tinh tú tự tìm mục tiêu
 for(const p of G.proj)if(p.myHome&&p.life>0){const f=G.foes.filter(f=>!f.dead&&f.type!=='dummy'&&f.type!=='ghost'&&Math.sign(f.x-p.x)===Math.sign(p.vx)).sort((a,b)=>((b.myMk||0)-(a.myMk||0))||(Dd(a,p)-Dd(b,p)))[0];if(f)p.vy+=clamp((f.y-p.y)*6,-900,900)*dt}}

// gắn vào vòng cập nhật chung (secretsU chạy mỗi khung hình ở chế độ chơi)
if(_secretsUMy)secretsU=function(dt){_secretsUMy.apply(this,arguments);try{myU(dt)}catch(e){console.error(e)}};

// ================= CHỈ SỐ & KỸ NĂNG =================
const _deriveMy=derive;
derive=function(){const d=_deriveMy();const M=myOn();if(!M)return d;const t=M.st;
 d.hp=Math.round(d.hp*(1+(t.hp||0)));d.atk=Math.round(d.atk*(1+(t.atk||0)));if(t.def)d.def=Math.min(.75,d.def+t.def);if(t.crit)d.crit=Math.min(.85,d.crit+t.crit);if(t.cdr)d.cdr=Math.min(.55,d.cdr+t.cdr);if(t.spd)d.spd+=t.spd;
 if(t.regen)d.sk.regen=(d.sk.regen||0)+t.regen;return d};
const _sklMy=skl;
skl=function(){const M=myOn();return M?M.skills:_sklMy()};
const _clsNMy=typeof clsN==='function'?clsN:null;if(_clsNMy)clsN=function(){const M=myOn();return M?M.n:_clsNMy()};

Object.assign(SKILLS,{
 thky1:{n:'Thánh Thuẫn Thệ Ước',mp:14,cd:8,ico:['aegis','#ffd76a'],d:'Dựng khiên thánh bằng 30% máu tối đa, kéo quái quanh mình lại gần (120% sát thương, choáng 0,5 giây). +2 Thánh Ấn.'},
 thky2:{n:'Phán Quyết Phản Quang',mp:16,cd:6,ico:['judge','#ffd76a'],d:'Xả toàn bộ Thánh Ấn thành vụ nổ ánh sáng phía trước: 120% sát thương, thêm 40% mỗi Ấn; hồi 4% máu mỗi Ấn.'},
 thky3:{n:'Thiên Mệnh Bất Diệt',ult:1,cd:2,ico:['judge','#fff0a0'],d:'Tối thượng. 7 giây không thể gục ngã, phản lại 60% sát thương nhận vào. Hồi 30% máu, đầy 10 Thánh Ấn, 6 cột thánh quang giáng xuống (220%).'},
 thha1:{n:'Tinh Quỹ Tiễn',mp:12,cd:4,ico:['storm','#9fc8ff'],d:'Bắn 5 mũi tên tinh tú tự tìm quỹ đạo về kẻ địch mang nhiều Tinh Ấn nhất: mỗi mũi 140% sát thương.'},
 thha2:{n:'Chòm Sao Khóa Mệnh',mp:16,cd:8,ico:['rain','#9fc8ff'],d:'Nối mọi kẻ địch mang Tinh Ấn thành chòm sao rồi kích nổ: 60% + 80% mỗi Ấn, choáng 0,6 giây.'},
 thha3:{n:'Nhất Tiễn Xuyên Tinh',ult:1,cd:2,ico:['storm','#e8f2ff'],d:'Tối thượng. Ngưng tụ ánh sao rồi bắn một mũi tên xuyên trời: 900% sát thương cả đường bay, thêm 10% mỗi Tinh Ấn.'},
 hh1:{n:'Phá Giáp Liệt Địa',mp:12,cd:5,ico:['slam','#ff6a3a'],d:'Bổ rìu xé đất phía trước: 220% sát thương, Phá Giáp 6 giây (nhận thêm 20% sát thương).'},
 hh2:{n:'Cổ Chiến Hống',mp:10,cd:9,ico:['shock','#ff6a3a'],d:'Tiếng gầm thời hồng hoang: 120% sát thương, đẩy lùi, choáng 0,5 giây. +30 Chiến Ý, giảm 30% sát thương nhận vào trong 4 giây.'},
 hh3:{n:'Khai Thiên Nhất Kích',ult:1,cd:2,ico:['slam','#ffd0a0'],d:'Tối thượng. Nhảy lên bổ một nhát xẻ đôi mặt đất: 600% sát thương, thêm 4% mỗi điểm Chiến Ý (tiêu hết).'},
 va1:{n:'Hư Ảnh Bộ',mp:10,cd:4,ico:['dash','#a77bff'],d:'Hiện ra sau lưng kẻ địch gần nhất, đâm 260% chắc chắn chí mạng rồi tan vào Hư Vô 1,5 giây.'},
 va2:{n:'Ảnh Phân Sát',mp:14,cd:8,ico:['dash','#7a5aaa'],d:'Để lại 3 ảnh phân thân, mỗi ảnh tự lao vào kẻ địch gần nhất chém 3 nhát (70%).'},
 va3:{n:'Vạn Ảnh Quy Tịch',ult:1,cd:2,ico:['dash','#e4d4ff'],d:'Tối thượng. Trời tối sầm, 24 bóng ảnh chém khắp màn hình (90%). Kết thúc: quái thường dưới 25% máu bị kết liễu, trùm nhận 500%.'},
 kn1:{n:'Nguyên Tố Chuyển Hóa',mp:10,cd:2.5,ico:['fireball','#7fe0ff'],d:'Phép đổi theo vòng Hỏa → Băng → Lôi. Hỏa: nổ 180%. Băng: 140% và đóng băng 1 giây. Lôi: sét lan 4 mục tiêu, mỗi mục tiêu 150%.'},
 kn2:{n:'Ngũ Hành Kết Ấn',mp:18,cd:7,ico:['frost','#fff0c0'],d:'Kết chuỗi nguyên tố đã ghi: 100% mỗi ô. Đủ Hỏa, Băng, Lôi: Khai Nguyên Bộc 350%, choáng 1 giây.'},
 kn3:{n:'Vạn Tượng Khai Thiên',ult:1,cd:2,ico:['meteor','#7fe0ff'],d:'Tối thượng. 18 đòn lửa, băng, sấm giáng khắp xung quanh (200%). Sau đó chuỗi nguyên tố đầy đủ ba hệ.'},
 st1:{n:'Sinh Mệnh Chuyển Hóa',mp:8,cd:3,ico:['holy','#d8b8ff'],d:'Đốt 10% máu hiện tại thành ngọn thương sinh tử xuyên hàng địch: 260% sát thương. +2 Tử Khí.'},
 st2:{n:'Linh Hồn Phản Sinh',mp:14,cd:9,ico:['angel','#ffffff'],d:'Tiêu Tử Khí: hồi 8% máu, thêm 5% mỗi Tử Khí. Linh hồn bay quanh 5 giây, mỗi nửa giây 50% sát thương xung quanh.'},
 st3:{n:'Luân Hồi Nghịch Mệnh',ult:1,cd:2,ico:['angel','#d8b8ff'],d:'Tối thượng. 8 giây: gục thì hồi sinh ngay với 60% máu (1 lần), mọi sát thương gây ra hồi 20% thành máu. 12 cột linh hồn (180%).'}});

const MY_SN={"thky1": "Thánh Thuẫn", "thky2": "Phản Quang", "thky3": "Bất Diệt", "thha1": "Tinh Quỹ", "thha2": "Khóa Mệnh", "thha3": "Xuyên Tinh", "hh1": "Phá Giáp", "hh2": "Chiến Hống", "hh3": "Khai Thiên", "va1": "Hư Ảnh", "va2": "Ảnh Phân", "va3": "Vạn Ảnh", "kn1": "Chuyển Hóa", "kn2": "Kết Ấn", "kn3": "Vạn Tượng", "st1": "Chuyển Sinh", "st2": "Phản Sinh", "st3": "Luân Hồi"};for(const k in MY_SN)SKILLS[k].sn=MY_SN[k];
const _buildSkMy=buildSkills;buildSkills=function(){_buildSkMy.apply(this,arguments);try{const L=skl();document.querySelectorAll('#skills .sk').forEach(el=>{const i={s0:0,s1:1,s2:2}[el.dataset.k];if(i==null)return;const sk=SKILLS[L[i]];if(sk&&sk.sn){const nm=el.querySelector('.nm');if(nm)nm.textContent=sk.sn}})}catch(e){}};
if(typeof SKMUL!=='undefined')Object.assign(SKMUL,{thky1:1.2,thky2:2.4,thky3:2.2,thha1:1.4,thha2:2,thha3:9,hh1:2.2,hh2:1.2,hh3:8,va1:2.6,va2:2.1,va3:4,kn1:1.7,kn2:3.5,kn3:2,st1:2.6,st2:1.2,st3:1.8});

const myFoes=(r=900,x=P.x,y=P.y)=>G.foes.filter(f=>!f.dead&&f.type!=='dummy'&&f.type!=='ghost'&&Math.abs(f.x-x)<r&&Math.abs(f.y-y)<r*.6);
function myGhost(x,y,face){const s=snapP();s.x=x;s.y=y;s.face=face||1;G.fx.push({k:'ghost',x,y,t:0,d:.35,snap:s})}
function myStlOff(){if(MYR.stl&&MYR.stlF<=G.t){MYR.stl=0}}
function myBeam(x0,y0,x1,y1,col,w,d){G.myFx=G.myFx||[];G.myFx.push({k:'beam',x0,y0,x1,y1,col,w:w||6,t:0,d:d||.35})}
function myRevFx(){G.slow=.6;fx('pillar',P.x,P.y,{col:'rgba(216,184,255,1)',d:1,r:60});ring(P.x,P.y,200,'#ffffff');ring(P.x,P.y,140,'#d8b8ff');sparkRise(P.x,P.y,'#ffffff',30);callout('LUÂN HỒI','#d8b8ff',P.x,P.y-130,1);sfx('ult')}
const myTgt=(r=600)=>myFoes(r).sort((a,b)=>Dd(a,P)-Dd(b,P))[0];

Object.assign(SK,{
 // ---- Thiên Mệnh Thánh Kỵ ----
 thky1(){pose('guard',.45,.15,()=>{P.shield=Math.max(P.shield||0,Math.round(D.hp*.3));aoe(P.x,P.y,230,1.2,{stun:.5,kb:-9});ring(P.x,P.y,230,'#ffd76a');fx('pillar',P.x,P.y,{col:'rgba(255,215,106,1)',d:.5,r:40});sparkRise(P.x,P.y,'#fff6d0',18);MYR.seal=Math.min(10,MYR.seal+2);sfx('boom')})},
 thky2(){const n=MYR.seal;pose('bash',.45,.2,()=>{const x=P.x+P.face*130,y=P.y;aoe(x,y,170,1.2+.4*n,{stun:.4+.08*n,kb:24});fx('boom',x,y,{r:170,col:'#ffe08a',d:.5});fx('pillar',x,y,{col:'rgba(255,240,180,1)',d:.5,r:30+n*4});for(let i=0;i<n;i++){const a=i/Math.max(1,n)*6.28;myBeam(x,y-40,x+Math.cos(a)*150,y-40+Math.sin(a)*70,'#fff3b0',4,.4)}
  if(n)jHeal(.04*n);MYR.seal=0;G.shake=Math.max(G.shake,6+n);sfx('crit')})},
 thky3(){MYR.imm=G.t+7;MYR.seal=10;jHeal(.3);P.inv=Math.max(P.inv,1);for(let i=0;i<6;i++){const a=i/6*6.28,x=P.x+Math.cos(a)*170,y=clamp(P.y+Math.sin(a)*70,TOP,BOT);later(.15+i*.12,()=>{aoe(x,y,90,2.2,{stun:.6,kb:12});fx('pillar',x,y,{col:'rgba(255,230,140,1)',d:.5,r:38});sparkRise(x,y,'#fff6d0',8);sfx('boom')})}ring(P.x,P.y,240,'#ffe08a');G.shake=12},
 // ---- Tinh Hà Thần Xạ ----
 thha1(){pose('thrust',.4,.15,()=>{for(let k=-2;k<=2;k++){shoot({k:'star',mul:1.4,spd:950,vy:k*90,life:1.3});const p=G.proj[G.proj.length-1];if(p)p.myHome=1}sparkRise(P.x,P.y,'#e8f2ff',10);sfx('cast')})},
 thha2(){const L=myFoes(1000).filter(f=>f.myMkT>G.t&&f.myMk);if(!L.length){callout('Chưa có Tinh Ấn','#9fc8ff');return}pose('raise',.45,.2,()=>{L.sort((a,b)=>a.x-b.x);for(let i=0;i<L.length;i++){const a=L[i],b=L[i+1]||L[0];myBeam(a.x,a.y-60,b.x,b.y-60,'#cfe2ff',3,.7);sparks(a.x,a.y-60,'#ffffff',6)}
  later(.35,()=>{for(const f of L){if(f.dead)continue;const n=f.myMk||0;dmgFoe(f,.6+.8*n,{stun:.6});f.myMk=0;ring(f.x,f.y,60,'#9fc8ff');fx('pillar',f.x,f.y,{col:'rgba(190,220,255,1)',d:.35,r:20})}G.shake=8;sfx('boom')})})},
 thha3(){P.inv=Math.max(P.inv,1.3);ring(P.x,P.y,90,'#e8f2ff');sparkRise(P.x,P.y,'#e8f2ff',24);later(.8,()=>{if(P.dead)return;const x0=P.x,y0=P.y,f0=P.face,x1=clamp(x0+f0*1500,0,WORLD);myBeam(x0,y0-40,x1,y0-40,'#ffffff',26,.6);myBeam(x0,y0-40,x1,y0-40,'#9fc8ff',48,.8);G.slow=.4;G.shake=18;sfx('ult');
  for(const f of myFoes(1600)){if(Math.sign(f.x-x0)!==f0||Math.abs(f.y-y0)>80)continue;const n=f.myMkT>G.t?f.myMk||0:0;dmgFoe(f,9*(1+.1*n),{stun:1,kb:30,stagM:2});sparks(f.x,f.y-50,'#ffffff',16)}})},
 // ---- Hồng Hoang Chiến Thần ----
 hh1(){pose('slam',.55,.28,()=>{for(let i=0;i<4;i++){const x=P.x+P.face*(70+i*70),y=P.y;later(i*.05,()=>{for(const f of myFoes(90,x,y))if(Dd(f,{x,y})<90){f.myBrk=G.t+6}aoe(x,y,85,2.2,{kb:18});fx('crack',x,y,{d:1,r:70});dustRing(x,y)})}G.shake=10;sfx('boom')})},
 hh2(){pose('raise',.4,.12,()=>{MYR.cy=Math.min(100,MYR.cy+30);MYR.cyT=G.t;MYR.dr=G.t+4;aoe(P.x,P.y,220,1.2,{kb:40,stun:.5});for(let i=0;i<3;i++)later(i*.1,()=>ring(P.x,P.y,120+i*60,'#ff6a3a'));G.shake=9;sfx('boom')})},
 hh3(){const cy=MYR.cy;P.inv=Math.max(P.inv,1.4);pose('slam',1,.6,()=>{const mul=6+cy*.04;for(let i=0;i<9;i++){const x=P.x+P.face*(40+i*80),y=P.y;later(i*.04,()=>{aoe(x,y,95,mul,{stun:1.2,kb:40,stagM:3});fx('crack',x,y,{d:1.2,r:90});fx('boom',x,y,{r:90,col:'#ff5a2a',d:.4});dustRing(x,y)})}
  MYR.cy=0;G.shake=24;sfx('boom')})},
 // ---- Vô Ảnh Thiên Sát ----
 va1(){const f=myTgt(520);if(!f){SK.dash();return}const s=Math.sign(f.x-P.x)||P.face;myGhost(P.x,P.y,P.face);P.x=clamp(f.x+s*50,30,WORLD-30);if(G.arena)P.x=clamp(P.x,ARENA[0]+30,ARENA[1]-30);P.y=f.y;P.face=-s;P.inv=.4;
  pose('thrust',.3,.06,()=>{P.critNext=1;dmgFoe(f,2.6,{kb:16});sparks(f.x,f.y-50,'#e4d4ff',14);G.shake=7;sfx('crit');MYR.stlF=G.t+1.5;MYR.stl=1})},
 va2(){for(let i=0;i<3;i++){const a=i/3*6.28;const cl={x:P.x+Math.cos(a)*60,y:P.y+Math.sin(a)*20,n:3,t:.15+i*.12};MYR.clones.push(cl);myGhost(cl.x,cl.y,P.face)}sparkRise(P.x,P.y,'#7a5aaa',16);sfx('dodge')},
 va3(){MYR.dark=G.t+2.8;P.inv=Math.max(P.inv,3);for(let i=0;i<24;i++)later(.1+i*.1,()=>{const L=myFoes(900);if(!L.length)return;const f=L[Math.floor(Math.random()*L.length)];const s=Math.random()<.5?-1:1;myGhost(f.x+s*44,f.y,-s);dmgFoe(f,.9,{});sparks(f.x,f.y-50,'#c8a0ff',6);if(i%3===0)sfx('hit')});
  later(2.7,()=>{for(const f of myFoes(900)){const F=FOES[f.type];if(F.boss)dmgFoe(f,5,{stagM:2});else if(f.hp<f.max*.25)dmgFoe(f,0,{raw:f.hp+1});else dmgFoe(f,1.5,{})}G.shake=16;sfx('boom');ring(P.x,P.y,300,'#a77bff')})},
 // ---- Khai Nguyên Pháp Thần ----
 kn1(){const E=['hoa','bang','loi'][MYR.ei%3];MYR.ei++;pose('raise',.35,.15,()=>{const f=myTgt(620),x=f?f.x:P.x+P.face*300,y=f?f.y:P.y;
  if(E==='hoa'){aoe(x,y,120,1.8,{kb:16});fx('boom',x,y,{r:120,col:'#ff7a3a',d:.45});sparkRise(x,y,'#ffb04a',12)}
  else if(E==='bang'){aoe(x,y,110,1.4,{frz:1});fx('ice',x,y,{r:110,d:.6});ring(x,y,110,'#bfe8ff')}
  else{let px=P.x,py=P.y-50;const L=myFoes(700).sort((a,b)=>Dd(a,P)-Dd(b,P)).slice(0,4);for(const g of L){myBeam(px,py,g.x,g.y-50,'#fff0a0',4,.3);dmgFoe(g,1.5,{stun:.3});px=g.x;py=g.y-50}if(!L.length)myBeam(P.x,P.y-50,x,y-50,'#fff0a0',4,.3)}
  MYR.seq.push(E);if(MYR.seq.length>3)MYR.seq.shift();sfx('cast')})},
 kn2(){const q=MYR.seq.slice(),n=q.length;if(!n){callout('Chuỗi nguyên tố trống','#7fe0ff');return}const all=new Set(q).size===3;pose('raise',.5,.25,()=>{const f=myTgt(650),x=f?f.x:P.x+P.face*300,y=f?f.y:P.y;
  if(all){aoe(x,y,210,3.5,{stun:1,kb:30});fx('boom',x,y,{r:210,col:'#ffffff',d:.6});for(const c of ['#ff7a3a','#7fe0ff','#fff0a0'])ring(x,y,200,c);fx('pillar',x,y,{col:'rgba(255,255,255,1)',d:.6,r:60});callout('KHAI NGUYÊN BỘC','#ffffff',x,y-140);G.shake=16}
  else{const col={hoa:'#ff7a3a',bang:'#7fe0ff',loi:'#fff0a0'}[q[n-1]];aoe(x,y,150,1*n,{stun:.4,kb:20});fx('boom',x,y,{r:150,col,d:.5});G.shake=8}
  MYR.seq=[];sfx('boom')})},
 kn3(){const E=['hoa','bang','loi'];for(let i=0;i<18;i++)later(.1+i*.12,()=>{const a=rand(0,6.28),r=rand(80,380),x=clamp(P.x+Math.cos(a)*r,20,WORLD-20),y=clamp(P.y+Math.sin(a)*r*.4,TOP,BOT),e=E[i%3];
  aoe(x,y,85,2,e==='bang'?{frz:.8}:e==='loi'?{stun:.4}:{kb:10});if(e==='hoa')fx('boom',x,y,{r:85,col:'#ff7a3a',d:.4});else if(e==='bang')fx('ice',x,y,{r:85,d:.5});else{myBeam(x,y-420,x,y-20,'#fff0a0',6,.25);ring(x,y,85,'#fff0a0')}if(i%3===0)sfx('boom')});
  later(2.3,()=>{MYR.seq=['hoa','bang','loi']});G.shake=10},
 // ---- Sinh Tử Thần Quan ----
 st1(){const cost=Math.round(P.hp*.1);P.hp=Math.max(1,P.hp-cost);num(P.x,P.y-96,'-'+cost,'hurt');pose('thrust',.4,.15,()=>{const x0=P.x,y0=P.y,f0=P.face;myBeam(x0,y0-40,x0+f0*560,y0-40,'#d8b8ff',10,.4);myBeam(x0,y0-40,x0+f0*560,y0-40,'#ffffff',3,.4);
  for(const f of myFoes(620))if(Math.sign(f.x-x0)===f0&&Math.abs(f.x-x0)<580&&Math.abs(f.y-y0)<70){dmgFoe(f,2.6,{kb:14});sparks(f.x,f.y-50,'#d8b8ff',8)}MYR.tk=Math.min(8,MYR.tk+2);sfx('crit')})},
 st2(){pose('raise',.45,.2,()=>{jHeal(.08+.05*MYR.tk);MYR.orbs=G.t+5;MYR.orbT=0;MYR.tk=0;fx('pillar',P.x,P.y,{col:'rgba(255,255,255,1)',d:.6,r:40});sparkRise(P.x,P.y,'#d8b8ff',20);sfx('ult')})},
 st3(){MYR.revOn=G.t+8;MYR.rev=0;MYR.steal=G.t+8;P.inv=Math.max(P.inv,1);for(let i=0;i<12;i++){const a=i/12*6.28,x=P.x+Math.cos(a)*rand(100,300),y=clamp(P.y+Math.sin(a)*rand(40,110),TOP,BOT);later(.1+i*.1,()=>{aoe(x,y,80,1.8,{stun:.5});fx('pillar',x,y,{col:i%2?'rgba(216,184,255,1)':'rgba(255,255,255,1)',d:.45,r:30});if(i%3===0)sfx('boom')})}ring(P.x,P.y,240,'#d8b8ff');G.shake=10}});

// ================= NGOẠI HÌNH: HÀO QUANG, DẤU ẤN, HỒN LẠC =================
const _drawPlayerMy=drawPlayer;
drawPlayer=function(c){const M=myOn();if(M&&!P.hidden&&!P.dead)myAura(c,M,0);
 if(M&&M.k==='voanh'&&MYR.stl){c.save();c.globalAlpha=.38;_drawPlayerMy(c);c.restore()}else _drawPlayerMy(c);
 if(M&&!P.hidden&&!P.dead)myAura(c,M,1);try{myWispDraw(c);myFxDraw(c)}catch(e){}};
function myPips(c,n,max,col,y){const w=8;const x0=P.x-(max*w)/2+w/2;for(let i=0;i<max;i++){c.beginPath();c.arc(x0+i*w,y,2.6,0,7);c.fillStyle=i<n?col:'rgba(255,255,255,.18)';c.fill()}}
function myAura(c,M,front){const t=G.t,x=P.x,y=P.y;c.save();
 if(!front){c.globalCompositeOperation='lighter';
  if(M.k==='thanky'){glow(c,x,y-50,70,'#ffd76a',.35+.03*MYR.seal);c.globalCompositeOperation='source-over';c.strokeStyle='rgba(255,226,120,.95)';c.lineWidth=3;c.beginPath();c.ellipse(x,y-100,15,4.5,0,0,7);c.stroke();
   for(const s of [-1,1]){c.fillStyle='rgba(255,240,190,.55)';c.strokeStyle='rgba(200,150,40,.6)';c.lineWidth=1.2;c.beginPath();c.moveTo(x+s*8,y-66);c.quadraticCurveTo(x+s*46,y-104+Math.sin(t*2)*4,x+s*58,y-70);c.quadraticCurveTo(x+s*40,y-62,x+s*10,y-48);c.fill();c.stroke()}c.globalCompositeOperation='lighter';
   if(MYR.imm>t){c.strokeStyle='rgba(255,224,138,.8)';c.lineWidth=3;c.beginPath();c.arc(x,y-46,52+Math.sin(t*8)*3,0,7);c.stroke()}}
  else if(M.k==='tinhha'){glow(c,x,y-50,60,'#9fc8ff',.4);c.globalCompositeOperation='source-over';for(let i=0;i<5;i++){const a=t*1.4+i*1.256;const sx=x+Math.cos(a)*34,sy=y-52+Math.sin(a)*12;c.fillStyle=i%2?'#ffffff':'#cfe2ff';c.beginPath();c.moveTo(sx,sy-4);c.lineTo(sx+1.2,sy-1.2);c.lineTo(sx+4,sy);c.lineTo(sx+1.2,sy+1.2);c.lineTo(sx,sy+4);c.lineTo(sx-1.2,sy+1.2);c.lineTo(sx-4,sy);c.lineTo(sx-1.2,sy-1.2);c.fill();c.strokeStyle='rgba(40,70,140,.6)';c.lineWidth=.8;c.stroke()}c.globalCompositeOperation='lighter'}
  else if(M.k==='honghoang'){const k=MYR.cy/100;glow(c,x,y-40,50+40*k,'#ff5a2a',.25+.45*k);if(Math.random()<.25+k*.6)part({x:x+rand(-18,18),y,z:-rand(10,60),vz:-rand(60,140),d:.5,s:rand(3,6),col:k>.99?'#ffd060':'#ff6a3a',add:1})}
  else if(M.k==='voanh'){if(Math.random()<.35)part({x:x+rand(-16,16),y,z:-rand(0,50),vz:-rand(20,60),vx:rand(-20,20),d:.8,s:rand(5,9),col:'rgba(60,30,90,.5)',k:'puff'});glow(c,x,y-50,40,'#7a5aaa',MYR.stl?.15:.25)}
  else if(M.k==='khainguyen'){const C={hoa:'#ff7a3a',bang:'#7fe0ff',loi:'#fff0a0'},E=['hoa','bang','loi'];for(let i=0;i<3;i++){const a=t*1.8+i*2.094,ox=x+Math.cos(a)*36,oy=y-54+Math.sin(a)*14,on=MYR.seq.includes(E[i]);glow(c,ox,oy,on?18:11,C[E[i]],on?.9:.45);c.globalCompositeOperation='source-over';c.fillStyle=C[E[i]];c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=1;c.beginPath();c.arc(ox,oy,on?5:3.5,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(ox-1,oy-1,on?1.8:1.2,0,7);c.fill();c.globalCompositeOperation='lighter'}}
  else if(M.k==='sinhtu'){glow(c,x,y-50,56,'#b88aff',.35);c.globalCompositeOperation='source-over';c.lineWidth=3.2;c.strokeStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(x,y-100,13,Math.PI*.5,Math.PI*1.5);c.stroke();c.strokeStyle='rgba(140,80,220,.95)';c.beginPath();c.arc(x,y-100,13,-Math.PI*.5,Math.PI*.5);c.stroke();c.globalCompositeOperation='lighter';
   const n=MYR.orbs>t?6:MYR.tk;for(let i=0;i<n;i++){const a=t*2.2+i*(6.28/Math.max(1,n));const ox=x+Math.cos(a)*(MYR.orbs>t?70:30),oy=y-50+Math.sin(a)*(MYR.orbs>t?24:10);glow(c,ox,oy,10,i%2?'#ffffff':'#d8b8ff',.8)}}}
 else{c.globalCompositeOperation='source-over';
  if(M.k==='thanky')myPips(c,MYR.seal,10,'#ffd76a',y-112);
  else if(M.k==='honghoang'){c.fillStyle='rgba(0,0,0,.45)';c.fillRect(x-24,y+10,48,4);c.fillStyle=MYR.cy>=100?'#ffd060':'#ff6a3a';c.fillRect(x-24,y+10,48*MYR.cy/100,4)}
  else if(M.k==='sinhtu'&&MYR.tk)myPips(c,MYR.tk,8,'#d8b8ff',y-112)}
 c.restore()}
// dấu Tinh Ấn trên quái
const _drawFoeMy=drawFoe;
drawFoe=function(c,f){_drawFoeMy(c,f);const M=myOn();if(!M||M.k!=='tinhha'||f.dead||!(f.myMkT>G.t)||!f.myMk)return;const F=FOES[f.type],top=F&&F.boss?170:96;c.save();c.globalCompositeOperation='lighter';
 for(let i=0;i<f.myMk;i++){const sx=f.x+(i-(f.myMk-1)/2)*11,sy=f.y-top-6;glow(c,sx,sy,9,'#9fc8ff',.7);c.fillStyle='#ffffff';c.beginPath();c.arc(sx,sy,2.4,0,7);c.fill()}c.restore()};
function myFxDraw(c){const L=G.myFx||[];if(!L.length&&!(MYR.dark>G.t))return;const dt=1/60;
 c.save();c.globalCompositeOperation='lighter';c.lineCap='round';
 for(const e of L){e.t+=dt;const a=Math.max(0,1-e.t/e.d);if(e.k==='beam'){c.globalAlpha=a;c.strokeStyle=e.col;c.lineWidth=e.w*(.6+.4*a);c.beginPath();c.moveTo(e.x0,e.y0);c.lineTo(e.x1,e.y1);c.stroke()}}
 c.restore();G.myFx=L.filter(e=>e.t<e.d);
 if(MYR.dark>G.t){c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=.45*Math.min(1,(MYR.dark-G.t)/.4);c.fillStyle='#0a0414';c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore()}}

// ================= SỰ KIỆN BÍ MẬT =================
function myEvent(M){const prev=mode;mode='myev';G.slow=0;sfx('ult');
 let el=document.getElementById('myev');if(!el){el=document.createElement('div');el.id='myev';(document.getElementById('wrap')||document.body).appendChild(el)}
 el.style.setProperty('--mc',M.col);el.style.setProperty('--mc2',M.c2);
 el.innerHTML=`<div class="myb"><canvas width="160" height="160"></canvas><div class="myl"></div><div class="myn" hidden><small>Thần Thoại</small><b>${esc(M.n)}</b><i>${esc(M.role)}</i></div><div class="myc" hidden><button class="sbtn" data-my="yes">Tiếp nhận</button><button class="sbtn alt" data-my="no">Chưa phải lúc</button></div></div>`;
 el.hidden=false;const cv=el.querySelector('canvas');try{drawIcon(cv.getContext('2d'),M.skills[2],160)}catch(e){}
 const box=el.querySelector('.myl');let i=0;const next=()=>{if(i<M.lore.length){const p=document.createElement('p');p.textContent=M.lore[i++];box.appendChild(p);sfx('ting');setTimeout(next,1700)}else{el.querySelector('.myn').hidden=false;el.querySelector('.myc').hidden=false}};setTimeout(next,600);
 el.onclick=e=>{const b=e.target.closest('[data-my]');if(!b)return;el.hidden=true;mode=prev==='myev'?'play':prev||'play';if(b.dataset.my==='yes')myAccept(M);else ui.sys('<span class="enc">▓▓ Một lời thề còn bỏ ngỏ ▓▓</span>','Con đường ấy vẫn chờ trong mục Chuyển Chức.','secret');save()}}
function myAccept(M){S.myth=M.k;MYR.seal=0;MYR.cy=0;MYR.tk=0;MYR.seq=[];if(typeof refresh==='function')refresh();P.hp=D.hp;P.mp=D.mp;G.slow=1.2;G.shake=20;
 fx('pillar',P.x,P.y,{col:M.col,d:1.6,r:90});ring(P.x,P.y,280,M.col);ring(P.x,P.y,180,M.c2);sparkRise(P.x,P.y,M.col,60);sparkRise(P.x,P.y,M.c2,40);sfx('ult');
 later(.5,()=>ui.sys('<span class="enc">▓▓ CHỨC NGHIỆP ẨN THẦN THOẠI ▓▓</span><br><b style="color:'+M.col+'">'+esc(M.n)+'</b>',esc(M.feat),'secret'));if(typeof buildSkills==='function')buildSkills();save()}

// ---- thẻ trong mục Chuyển Chức: chỉ hiện khi sự kiện đã xảy ra ----
if(typeof EXTRA_P!=='undefined'&&EXTRA_P.job){const _jpMy=EXTRA_P.job;EXTRA_P.job=function(){const h=_jpMy();const M=MYJ[myBase()];if(!M||!myS().ok[M.k])return h;const on=S.myth===M.k;
 const card=`<div class="mycard" style="--mc:${M.col};--mc2:${M.c2}"><div class="mycw"><canvas width="72" height="72" data-ji="${M.skills[2]}"></canvas></div><div class="myct"><small>Thần Thoại · Ẩn</small><b>${esc(M.n)}</b><i>${esc(M.role)} · ${esc(M.res)}</i><p>${esc(M.d)}</p><p class="myf">${esc(M.feat)}</p>
  <div class="mysk">${M.skills.map(id=>`<span title="${esc(SKILLS[id].d)}"><canvas width="40" height="40" data-ji="${id}"></canvas><small>${esc(SKILLS[id].n)}</small></span>`).join('')}</div></div>
  <button class="sbtn${on?' alt':''}" data-myt="1">${on?'Phong ấn':'Tiếp nhận'}</button></div>`;return card+h}}
$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-myt]');if(!b||sysTab!=='job')return;e.stopPropagation();const M=MYJ[myBase()];if(!M||!myS().ok[M.k])return;
 if(S.myth===M.k){S.myth=null;if(typeof refresh==='function')refresh();if(typeof buildSkills==='function')buildSkills();callout('Đã phong ấn '+M.n,M.col);save()}else{closeSys&&closeSys();myAccept(M)}if(typeof renderSys==='function'&&mode==='sys')renderSys()},true);

// ---- kiểu ----
(()=>{const st=document.createElement('style');st.textContent=`
#myev{position:absolute;inset:0;z-index:60;display:grid;place-items:center;background:radial-gradient(ellipse at 50% 45%,color-mix(in srgb,var(--mc) 22%,#05030c) 0%,#030208f2 70%);animation:myin 1.2s ease}
#myev[hidden]{display:none}
@keyframes myin{from{opacity:0}to{opacity:1}}
#myev .myb{width:min(560px,90%);text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px}
#myev canvas{width:min(110px,22vh);height:min(110px,22vh);filter:drop-shadow(0 0 18px var(--mc));animation:myfl 3s ease-in-out infinite}
@keyframes myfl{50%{transform:translateY(-6px)}}
#myev .myl p{margin:2px 0;font:500 max(12px,1.6vh)/1.5 'Be Vietnam Pro',sans-serif;color:#e8e4f4;animation:myin 1.4s ease;text-shadow:0 0 8px #000}
#myev .myn{display:flex;flex-direction:column;gap:1px;animation:myin 1s ease}
#myev .myn small{font:800 11px 'Be Vietnam Pro';letter-spacing:.3em;color:var(--mc2);text-transform:uppercase}
#myev .myn b{font:900 max(20px,3.4vh) 'Baloo 2',sans-serif;color:var(--mc);text-shadow:0 0 16px var(--mc)}
#myev .myn i{font:600 12px 'Be Vietnam Pro';color:#cfc8e8;font-style:normal}
#myev .myc{display:flex;gap:10px;animation:myin 1s ease}
.mycard{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;padding:8px 10px;margin-bottom:8px;border-radius:12px;border:1px solid var(--mc);background:linear-gradient(100deg,color-mix(in srgb,var(--mc) 18%,#0a0c18),#0a0c18);box-shadow:0 0 18px color-mix(in srgb,var(--mc) 30%,transparent)}
.mycw canvas{width:64px;height:64px;filter:drop-shadow(0 0 10px var(--mc))}
.myct{display:flex;flex-direction:column;gap:2px;min-width:0}
.myct>small{font:800 10px 'Be Vietnam Pro';letter-spacing:.25em;color:var(--mc2);text-transform:uppercase}
.myct b{font:900 17px 'Baloo 2',sans-serif;color:var(--mc)}
.myct i{font-style:normal;font-size:11px;color:#b8c0d8}
.myct p{margin:0;font-size:11.5px;color:#dfe6f4}.myct .myf{color:var(--mc2)}
.mysk{display:flex;gap:8px;margin-top:2px}.mysk span{display:flex;align-items:center;gap:4px;font-size:11px;color:#e8eeff}.mysk canvas{width:28px;height:28px}`;document.head.appendChild(st)})();

// ================= BIỂU TƯỢNG KỸ NĂNG =================
if(typeof SKI!=='undefined')Object.assign(SKI,{
 thky1:['#4a3608','#ffd76a',()=>{F.wing(16,30,.8,-1);F.wing(48,30,.8,1);F.shield(32,36,1.05,'#ffd76a','#fff6d0')}],
 thky2:['#4a3608','#ffe08a',()=>{F.sun(32,30,12,'#fff0a0');for(let i=0;i<6;i++){const a=i/6*6.28;sSPK(32+Math.cos(a)*20,30+Math.sin(a)*20,4,'#fff6d0')}F.cross(32,40,.9)}],
 thky3:['#3a2a06','#fff0a0',()=>{F.sun(32,22,16,'#fff6c0');F.wing(14,34,.95,-1);F.wing(50,34,.95,1);F.sword(32,58,0,34,3,'#ffffff','#ffd76a','#f0b62a')}],
 thha1:['#0a1a3a','#9fc8ff',()=>{F.arrow(14,50,-.7,30,'#cfe2ff');F.arrow(24,56,-.55,30,'#9fc8ff');F.arrow(10,40,-.85,28,'#ffffff');sSPK(48,18,7,'#ffffff');sSPK(40,26,3,'#cfe2ff')}],
 thha2:['#081430','#cfe2ff',()=>{const P0=[[12,40],[24,20],[38,30],[52,14],[50,46]];X.strokeStyle='rgba(200,225,255,.8)';X.lineWidth=1.6;X.beginPath();P0.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.stroke();P0.forEach(p=>sSPK(p[0],p[1],5,'#ffffff'))}],
 thha3:['#060c24','#e8f2ff',()=>{F.beam(32,32,10,'#9fc8ff');F.arrow(8,56,-.785,64,'#ffffff');sSPK(52,12,10,'#ffffff');sGL(52,12,16,'#9fc8ff',.8)}],
 hh1:['#3a0e04','#ff6a3a',()=>{F.crack(32,50,1.1,'#ff7a3a');F.axe(30,30,-.5,1.05,'#f0e0d0')}],
 hh2:['#3a0e04','#ffb070',()=>{F.ring(32,34,24,10,'#ff6a3a',2.5);F.ring(32,34,16,7,'#ffb070',2);F.vortex(32,34,10,'#ff5a2a')}],
 hh3:['#2a0802','#ffd0a0',()=>{F.beam(32,30,8,'#ffb070');F.crack(32,54,1.2,'#ffd060');F.axe(32,24,0,1.25,'#fff0e0')}],
 va1:['#1a0a2a','#a77bff',()=>{F.silh(22,40,.8,'#2a1440',.8);F.dagger(40,34,.7,34,'#e4d4ff')}],
 va2:['#140822','#7a5aaa',()=>{F.silh(16,40,.6,'#3a2260',.7);F.silh(32,38,.7,'#4a2a78',.85);F.silh(48,40,.6,'#3a2260',.7);F.eye(32,18,.6,'#c8a0ff')}],
 va3:['#0a0414','#e4d4ff',()=>{F.vortex(32,32,22,'#5a3a8a');F.eye(32,32,.9,'#e4d4ff');F.dagger(14,50,-.6,22,'#e4d4ff');F.dagger(50,50,.6,22,'#e4d4ff')}],
 kn1:['#0a2030','#7fe0ff',()=>{F.flame(18,40,.55);F.flake(46,24,10);F.bolt([[30,50],[36,40],[30,38],[40,26]],'#fff0a0')}],
 kn2:['#101a2a','#fff0c0',()=>{F.ring(32,32,22,22,'#fff0c0',2);F.orb(32,12,6,'#ff7a3a');F.orb(14,44,6,'#7fe0ff');F.orb(50,44,6,'#fff0a0');sSPK(32,34,8,'#ffffff')}],
 kn3:['#06121e','#7fe0ff',()=>{F.comet(20,18,6,-.6,'#ff7a3a');F.flake(46,22,9);F.bolt([[30,8],[26,26],[34,28],[28,46]],'#fff0a0');F.ring(32,52,22,6,'#7fe0ff',2)}],
 st1:['#1e1030','#d8b8ff',()=>{F.spear(10,54,-.785,56,'#e8d8ff');F.drop(46,22,.8,'#b06aff')}],
 st2:['#1e1030','#ffffff',()=>{F.hand(32,46,.9,'#f0e8ff');F.orb(20,20,5,'#d8b8ff');F.orb(32,14,5,'#ffffff');F.orb(44,20,5,'#d8b8ff')}],
 st3:['#140a22','#d8b8ff',()=>{F.swirl(32,32,22,'#d8b8ff',3);F.skull(32,32,.7,'#f0e8ff','#b06aff');F.wing(12,30,.6,-1,'#ffffff');F.wing(52,30,.6,1,'#ffffff')}]});
