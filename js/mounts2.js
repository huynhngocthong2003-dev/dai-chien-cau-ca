'use strict';
// ================= THÚ CƯỠI · PHƯƠNG ÁN C =================
// 4 nhóm: Di chuyển · Chiến đấu (cưỡi + xuất chiến) · Đồng hành · Đa năng (có Thức Tỉnh).
// 3 trạng thái: Cưỡi (phím R) · Xuất chiến (phím T, đánh cùng chủ) · Thức Tỉnh (tốn Linh Lực, có hồi chiêu).
// Mỗi con có cấp, độ Gắn Bó, tinh thông, tiến hóa, biến thể. Tối đa 1 thú xuất chiến. Không chết vĩnh viễn.
// Sát thương thú = ATK thú × hệ số chiêu × hệ số phòng thủ; ATK thú chỉ bằng một phần ATK chủ nên không vượt người chơi.

// ---- loài mới: Sói Xám (vùng tuyết), tiến hóa thành Băng Lang ----
Object.assign(MOUNTS,{
 graywolf:{n:'Sói Xám',reg:[2],col:'#8a8f98',col2:'#e2e6ea',acc:'#cfd8e0',head:'wolf',tail:'bushy',len:31,h:12,leg:24,spd:.38,eye:'#ffd27a',d:'Sói lẻ đàn ở Trấn Tuyết Ẩn. Ai nuôi lâu sẽ thấy lông nó lạnh dần.'},
 banglang:{n:'Băng Lang',reg:[],col:'#a9d6f0',col2:'#f2fbff',acc:'#7fe0ff',head:'wolf',tail:'bushy',len:33,h:13,leg:26,spd:.45,eye:'#8ff0ff',glow:'rgba(140,230,255,1)',d:'Sói Xám đã thức tỉnh hàn khí.'},
 hanthien:{n:'Hàn Thiên Lang',reg:[],col:'#d8ecfa',col2:'#ffffff',acc:'#5ab8ff',head:'wolf',tail:'multi',len:35,h:15,leg:26,spd:.45,eye:'#5ab8ff',glow:'rgba(120,200,255,1)',fluff:1,d:'Nhánh phòng thủ: lông dày như tường băng.'},
 loihan:{n:'Lôi Hàn Lang',reg:[],col:'#5a6ab0',col2:'#d8e4ff',acc:'#fff27a',head:'wolf',tail:'bushy',len:33,h:12,leg:27,spd:.55,eye:'#fff27a',glow:'rgba(255,240,120,1)',d:'Nhánh tấn công: mỗi bước chân tóe sét.'}});
const MT_SP=['deer','wolfm','ram','graywolf','starfox','nightmare','kelpie','stag','pegasus','sandliz','voidcat'];
const MT_GN={move:'Di chuyển',war:'Chiến đấu',ally:'Đồng hành',multi:'Đa năng'};
const MT_GI={move:'horse',war:'swords',ally:'heart',multi:'star'};
// nhóm, độ hiếm (1–5) theo loài
const MT_SPC={deer:['move',1],ram:['move',2],kelpie:['move',3],sandliz:['move',3],wolfm:['war',2],graywolf:['war',2],nightmare:['war',4],starfox:['ally',3],stag:['ally',3],pegasus:['multi',4],voidcat:['multi',5]};
// dạng chiến đấu: chỉ số + 4 chiêu [tên, kiểu, hệ số, hồi chiêu, tùy chọn] + Thức Tỉnh
// kiểu: hit (cận chiến) · aoe · dash · bolt (đánh xa) · shield · heal · buff · taunt · ult
const MTC={
 graywolf:{el:'ice',st:{hp:.45,atk:.16,def:.1,spd:330,aspd:1.1},sk:[['Cắn Xé','hit',1,0],['Vồ Mồi','dash',1.4,9],['Tru Đêm','taunt',.6,14,{stun:1}],['Bầy Sói Hú','ult',1.1,45,{n:3,r:130}]]},
 banglang:{el:'ice',r:5,st:{hp:.55,atk:.2,def:.18,spd:340,aspd:1.1},aura:'snow',sk:[['Băng Trảo','hit',1.2,0,{fc:.3,frz:.8}],['Tuyết Bạo','aoe',1.6,10,{r:120}],['Hộ Chủ','shield',.15,18,{g:6}],['Thiên Lang Hàn Vực','ult',1,50,{n:5,r:170,frz:.6}]],aw:'Hàn Vực Thức Tỉnh'},
 hanthien:{el:'ice',r:5,st:{hp:.8,atk:.18,def:.32,spd:320,aspd:1},aura:'snow',sk:[['Băng Trảo','hit',1.1,0,{fc:.3,frz:.8}],['Băng Tường','aoe',.9,12,{r:140,frz:1.2}],['Hộ Chủ Vĩnh Đông','shield',.25,16,{g:8}],['Hàn Vực Thiên Thuẫn','ult',.9,50,{n:4,r:170,frz:.8,sh:.3}]],aw:'Vĩnh Đông Thức Tỉnh'},
 loihan:{el:'thunder',r:5,st:{hp:.5,atk:.26,def:.14,spd:380,aspd:1.4},aura:'snow',sk:[['Lôi Trảo','hit',1.5,0],['Lôi Bạo','bolt',2.2,9,{r:90}],['Lôi Tốc','buff',.08,20,{t:8}],['Lôi Hàn Thiên Phạt','ult',1.4,50,{n:6,bolt:1}]],aw:'Thiên Lôi Thức Tỉnh'},
 wolfm:{el:'fire',st:{hp:.5,atk:.18,def:.12,spd:340,aspd:1.1},sk:[['Cắn Lửa','hit',1.1,0],['Hỏa Trảo','aoe',1.5,9,{r:100}],['Tro Hú','taunt',.6,15,{stun:1}],['Tro Tàn Cuồng Phong','ult',1.1,45,{n:4,r:150}]]},
 nightmare:{el:'fire',st:{hp:.6,atk:.22,def:.15,spd:380,aspd:.9},aura:'dusk',sk:[['Đạp Vó','hit',1.2,0,{kb:12}],['Hoàng Hôn Xung Phong','dash',1.8,10],['Lửa Ma','aoe',1,12,{r:110,n:2}],['Thiêu Thiên Mã Đạp','ult',1.2,50,{n:5,r:160}]],aw:'Hắc Diễm Thức Tỉnh'},
 starfox:{el:'star',st:{hp:.4,atk:.13,def:.08,spd:360,aspd:1.2},aura:'star',sk:[['Đuôi Sao','hit',.9,0],['Tinh Quang','bolt',1.4,8,{r:70}],['Ánh Sao Hộ','shield',.12,16,{}],['Sao Băng Rơi','ult',1.2,45,{n:5,bolt:1}]]},
 stag:{el:'wood',st:{hp:.6,atk:.12,def:.2,spd:300,aspd:.8},aura:'wood',sk:[['Húc Gạc','hit',1,0,{kb:16}],['Rễ Trói','aoe',.8,12,{r:130,stun:1.2}],['Lộc Lành','heal',.12,18,{}],['Rừng Già Tỉnh Giấc','ult',1,50,{n:3,r:150,heal:.2}]]},
 pegasus:{el:'light',st:{hp:.55,atk:.17,def:.14,spd:380,aspd:1},sk:[['Vó Trời','hit',1,0],['Lông Vũ Thánh','heal',.1,16,{}],['Thiên Phong','aoe',1.2,10,{r:130,kb:30}],['Thiên Mã Giáng','ult',1.3,50,{n:4,r:150}]],aw:'Thánh Dực Thức Tỉnh'},
 voidcat:{el:'void',st:{hp:.42,atk:.22,def:.08,spd:420,aspd:1.3},sk:[['Vuốt Hư','hit',1.1,0],['Ảnh Tập','dash',1.7,8],['Che Mắt','taunt',.5,14,{stun:1.5,r:120}],['Hư Không Nuốt','ult',1.1,50,{n:5,r:150,pull:1}]],aw:'Hư Thần Thức Tỉnh'}};
const MT_EL={ice:['#bfeaff','#5ab8ff'],fire:['#ffb13d','#ff5a1a'],thunder:['#fff27a','#8aa0ff'],star:['#e8dcff','#b48cff'],wood:['#cfffa0','#5ac04a'],light:['#fff6d0','#ffd27a'],void:['#e0a8ff','#8a3aff']};
const MT_EVO={graywolf:{to:'banglang',lv:30,bond:40},banglang:{br:['hanthien','loihan'],lv:45,bond:70}};
const MT_BRN={hanthien:'Phòng thủ',loihan:'Tấn công'};
const MT_BOND=[0,5,15,30],MT_AWB=50,MT_AWC=60,MT_AWCD=90,MT_AWT=12,MT_LVMAX=50;
const MT_VR={nor:['Bình thường',0,''],cuong:['Cường tráng',1,'+25% HP, +8% DEF'],nhanh:['Nhanh nhẹn',1,'+20% SPD, ASPD'],linh:['Linh tính',2,'+50% hồi Linh Lực, hỗ trợ +30%'],di:['Dị biến',3,'']};
const MT_DI={banglang:'Bạch Hồn',hanthien:'Bạch Hồn',loihan:'Bạch Hồn',graywolf:'Bạch Hồn'};
const MT_CMD=[['follow','users','Theo chủ'],['stay','pin','Đứng yên'],['atk','swords','Tấn công'],['guard','shieldh','Bảo vệ'],['back','home','Rút lui'],['skill','spark','Kỹ năng']];
const MT_AI=[['aggr','heat','Chủ động'],['def','shieldx','Phòng thủ'],['sup','heart','Hỗ trợ'],['pas','moon','Thụ động']];
if(!KM.pet)KM.pet=['KeyT'];for(let i=0;i<4;i++)if(!KM['pk'+i])KM['pk'+i]=['Digit'+(5+i)];
for(const a of ['pet','pk0','pk1','pk2','pk3'])if(SET.keys[a])KM[a][0]=SET.keys[a];
Object.assign(KEYN,{pet:'Gọi / thu thú chiến',pk0:'Thú: chiêu 1',pk1:'Thú: chiêu 2',pk2:'Thú: chiêu 3',pk3:'Thú: tối thượng'});

// ---- dữ liệu lưu ----
function mtD(k){S.mtd=S.mtd||{};let d=S.mtd[k];if(!d)d=S.mtd[k]={lv:1,xp:0,bond:0,f:k,vr:'nor',ms:{},ai:'aggr'};d.ms=d.ms||{};return d}
const mtForm=k=>(S&&S.mtd&&S.mtd[k]&&S.mtd[k].f)||k;
const mtCan=k=>!!MTC[mtForm(k)];
const mtXpN=lv=>6+lv*2;
function mtShow(k){const d=S&&S.mtd&&S.mtd[k],f=mtForm(k);if(!d||d.vr!=='di')return f;const x=f+'_x';if(!MOUNTS[x]){const M=MOUNTS[f],ice=MT_DI[f];MOUNTS[x]={...M,reg:[],col:ice?'#f4f8ff':shade(M.col,.25),col2:'#ffffff',acc:ice?'#c8f4ff':'#ffe9a8',eye:ice?'#ffffff':M.eye||'#ffe9a8',glow:ice?'rgba(230,250,255,1)':'rgba(255,240,200,1)'}}return x}
function mtVrName(k){const d=mtD(k);return d.vr==='di'?(MT_DI[d.f]||'Dị Hồn'):MT_VR[d.vr][0]}
function mtMl(k,f){const d=mtD(k);return Math.min(10,Math.floor((d.ms[f||d.f]||0)/40))}
// chỉ số thật của thú (theo chủ, cấp, biến thể, Thức Tỉnh)
function mtStats(k){const d=mtD(k),C=MTC[d.f];if(!C)return null;const s=C.st,lv=d.lv,v=d.vr,aw=G&&G.pet&&G.pet.k===k&&G.pet.aw>G.t;
 let hpf=s.hp+lv*.008,atk=s.atk+lv*.004,def=s.def,spd=s.spd,aspd=s.aspd,spr=2;
 if(v==='cuong'){hpf*=1.25;def+=.08}if(v==='nhanh'){spd*=1.2;aspd*=1.2}if(v==='linh')spr*=1.5;if(v==='di')atk*=1.06;
 if(aw){atk*=1.6;def+=.15;aspd*=1.25}
 const lim=G&&(G.arena||G.inst||G.raid)?.6:1; // giới hạn trong trận trùm / phụ bản
 return{hp:Math.round(D.hp*hpf),atk:Math.round(D.atk*atk*lim),matk:Math.round(D.atk*atk*.9*lim),def:Math.min(.6,def),spd,aspd,spr}}

// ---- biến thể khi thuần phục ----
function mtRollVr(){const r=Math.random()*(G.sky&&G.sky.d>.38?.94:1);return r<.03?'di':r<.15?'linh':r<.3?'nhanh':r<.45?'cuong':'nor'}
const _tameDoneM2=tameDone;
tameDone=function(m){const k=m.k,had=mtS().includes(k),vr=mtRollVr();_tameDoneM2(m);const d=mtD(k);
 if(!had||MT_VR[vr][1]>MT_VR[d.vr][1]){d.vr=vr;if(vr!=='nor')later(1.2,()=>{callout(mtVrName(k)+'!',vr==='di'?'#ffffff':'#ffe9a8',P.x,P.y-140,1);sparkRise(P.x,P.y,vr==='di'?'#ffffff':'#ffd27a',30);sfx('lvl')})}else if(had)d.bond=Math.min(100,d.bond+3);
 if(mtCan(k)&&!S.petK)S.petK=k;save()};
// thú hoang: chọn ngẫu nhiên trong các loài của vùng
const _wildSpawnM2=wildSpawnU;
wildSpawnU=function(dt){const n0=(G.wild||[]).length;_wildSpawnM2(dt);const W=G.wild||[];if(W.length>n0){const m=W[W.length-1],ks=mountsHere();if(m&&!m.rp&&ks.length>1&&ks.includes(m.k))m.k=ks[Math.floor(Math.random()*ks.length)]}};

// ---- vẽ theo dạng tiến hóa / biến thể ----
let mtWildDraw=0;
const _drawMountM2=drawMount;
drawMount=function(c,k,...a){return _drawMountM2(c,mtWildDraw||!S||!S.mtd||!S.mtd[k]?k:mtShow(k),...a)};

// ================= THÚ XUẤT CHIẾN =================
// G.pet = {k,x,y,face,hp,sp,cmd,tgt,cd[4],atk,aw,awCd,...}
function petCanSummon(){const k=S.petK;return k&&mtS().includes(k)&&mtCan(k)}
let petWant=null;
function petSummon(k){k=k||S.petK;if(!k||!mtS().includes(k)||!mtCan(k)||P.dead)return;if(G.petDown&&G.petDown.k===k&&G.petDown.t>G.t){callout('Thú đang hồi sức','#ffb0a0',P.x,P.y-120);sfx('nope');return}
 if(P.ride===k)rideOff(1);S.petK=k;const st=mtStats(k),d=mtD(k);
 G.pet={k,x:P.x-P.face*70,y:clamp(P.y+18,TOP+10,BOT-10),face:P.face,hp:st.hp,sp:G.petSp??40,cmd:'follow',tgt:null,cd:[0,0,0,0],act:0,aw:0,awCd:G.petAwCd||0,t:0,mv:0,lunge:0,hurt:0,wob:rand(0,6)};
 petWant=k;dustRing(G.pet.x,G.pet.y);ring(G.pet.x,G.pet.y,70,MT_EL[MTC[d.f].el][0]);sfx('ting');petHud(1);save()}
function petRecall(q){const p=G.pet;if(!p)return;G.petSp=p.sp;G.petAwCd=p.awCd;if(!q){dustRing(p.x,p.y);sfx('dodge')}G.pet=null;petHud(1)}
function petToggle(){if(G.pet){petRecall();petWant=null}else if(petCanSummon())petSummon();else{const k=mtS().find(mtCan);if(k){S.petK=k;petSummon(k)}else{callout('Chưa có thú chiến đấu','#ffb0a0',P.x,P.y-120);sfx('nope')}}}
function petCmd(c){const p=G.pet;if(!p)return;const d=mtD(p.k);
 if(c==='guard'&&d.bond<15){callout('Gắn Bó 15','#ffb0a0',p.x,p.y-90);sfx('nope');return}
 if(c==='skill'){petCast(p.cd[3]<=0&&d.bond>=MT_BOND[3]?3:1,1);return}
 p.cmd=c;p.tgt=null;if(c==='stay'){p.sx=p.x;p.sy=p.y}if(c==='atk')p.tgt=petFocus();
 callout(MT_CMD.find(x=>x[0]===c)[2],'#ffe9a8',p.x,p.y-90);sfx('ui');petHud()}
function petAi(m){const k=G.pet?G.pet.k:S.petK;if(!k)return;mtD(k).ai=m;sfx('ui');petHud();save()}
const petFoes=()=>G.foes.filter(f=>!f.dead&&f.type!=='dummy'&&!(FOES[f.type].boss&&f.mode==='idle')&&f.hp>0);
function petFocus(){const L=petFoes();if(G.lastFoe&&!G.lastFoe.dead&&L.includes(G.lastFoe)&&Dd(G.lastFoe,P)<600)return G.lastFoe;let b=null,bd=520;for(const f of L){const dd=Dd(f,P);if(dd<bd){bd=dd;b=f}}return b}
function petPick(p,ai){const L=petFoes();let b=null,bd=1e9;const near=(f,o,r)=>Dd(f,o)<r;
 for(const f of L){let ok=0;
  if(p.cmd==='stay')ok=ai!=='pas'&&near(f,p,150);
  else if(p.cmd==='guard')ok=near(f,P,140);
  else if(ai==='aggr')ok=near(f,p,420)&&near(f,P,560);
  else if(ai==='def')ok=near(f,P,220)||(f.atkT>0&&near(f,P,320));
  else if(ai==='sup')ok=near(f,P,170);
  if(ok){const dd=Dd(f,p);if(dd<bd){bd=dd;b=f}}}return b}

// sát thương của thú (không chí mạng, không cộng Nộ, không tính là đòn của người chơi)
function petHit(f,coef,o={}){const p=G.pet;if(!p||!f||f.dead)return 0;const st=mtStats(p.k),F=FOES[f.type]||{},d=mtD(p.k);
 const def=F.boss?.75:f.elite?.85:1;let a=st.atk*coef*def*(1+.03*mtMl(p.k))*rand(.92,1.08);a=Math.max(1,Math.round(a));
 G.petAct=1;let r=0;try{r=dmgFoe(f,0,{raw:a,dot:1,pet:1})}finally{G.petAct=0}
 if(o.frz&&(!o.fc||Math.random()<o.fc)&&!F.boss){f.frz=Math.max(f.frz||0,o.frz);f.wind=0;f.lunge=0}
 if(o.stun&&!F.boss){f.stun=Math.max(f.stun||0,o.stun);f.wind=0;f.lunge=0}
 if(o.kb&&!F.boss)f.kb=(Math.sign(f.x-p.x)||p.face)*o.kb*8;
 if(r)p.sp=Math.min(100,p.sp+(o.sk?1.5:.6));return r}
function petAoe(x,y,r,coef,o){let n=0;for(const f of petFoes())if(Dd(f,{x,y})<r+f.r*.5){petHit(f,coef,o);n++}return n}
function petFx(el,x,y,r){const C=MT_EL[el]||MT_EL.light;ring(x,y,r,C[0]);
 if(el==='ice')fx('ice',x,y,{d:.8,r});else if(el==='fire')fx('boom',x,y,{r,col:C[1],d:.5});else if(el==='wood')fx('crack',x,y,{d:.8,r:r*.6,col:C[1]});else if(el==='light')fx('pillar',x,y,{col:'rgba(255,240,190,1)',d:.6,r:r*.35});
 sparks(x,y-30,C[0],8);if(el==='thunder'||el==='star'||el==='void')sparkRise(x,y,C[1],10)}

// tung chiêu i (0 cơ bản, 1 đặc trưng, 2 khống chế/hỗ trợ, 3 tối thượng)
function petCast(i,man){const p=G.pet;if(!p||p.hp<=0)return 0;const d=mtD(p.k),C=MTC[d.f];if(!C)return 0;const S0=C.sk[i];if(!S0)return 0;
 if(d.bond<MT_BOND[i]){if(man){callout('Gắn Bó '+MT_BOND[i],'#ffb0a0',p.x,p.y-90);sfx('nope')}return 0}
 if(p.cd[i]>0){if(man)sfx('nope');return 0}
 const [n,type,coef0,cd,o0]=S0,o={...(o0||{}),sk:1},el=C.el,col=MT_EL[el][0];let coef=coef0;
 if(i===1&&d.vr==='di'){coef*=1.4;if(MT_DI[d.f]&&type==='aoe')o.frz=Math.max(o.frz||0,1.5)}
 const sup=d.vr==='linh'?1.3:1;
 const tg=p.tgt&&!p.tgt.dead?p.tgt:petPick(p,'aggr')||petFocus();
 const needT=['hit','dash','bolt'].includes(type)||(type==='ult'&&!o.heal&&!o.sh);
 if(needT&&!tg){if(man){callout('Không có mục tiêu','#ffb0a0',p.x,p.y-90);sfx('nope')}return 0}
 if(type==='hit'&&Dd(tg,p)>70+tg.r*.6){if(!man)return 0;p.tgt=tg;return 0}
 p.cd[i]=i===0?1/mtStats(p.k).aspd:cd;if(i>0){d.ms[d.f]=(d.ms[d.f]||0)+1;callout(n,col,p.x,p.y-100)}
 p.act=.35;p.lunge=.2;if(tg)p.face=Math.sign(tg.x-p.x)||p.face;
 if(type==='hit'){petHit(tg,coef,o);sparks(tg.x,tg.y-36,col,6);sfx('hit')}
 else if(type==='aoe'){const x=tg&&Dd(tg,p)<200?tg.x:p.x,y=tg&&Dd(tg,p)<200?tg.y:p.y,nn=o.n||1;for(let j=0;j<nn;j++)later(j*.5,()=>{petAoe(x,y,o.r||110,coef,o);petFx(el,x,y,o.r||110)});G.shake=Math.max(G.shake,5);sfx('boom')}
 else if(type==='dash'){const x0=p.x,y0=p.y,dx=tg.x-p.x,dy=tg.y-p.y,l=Math.hypot(dx,dy)||1,L2=Math.min(360,l+80);p.x=clamp(p.x+dx/l*L2,VEND+40,ARENA[0]-40);p.y=clamp(p.y+dy/l*L2,TOP+10,BOT-10);
  for(let j=0;j<6;j++)part({x:x0+(p.x-x0)*j/6,y:y0+(p.y-y0)*j/6,z:-26,d:.35,s:rand(4,7),col:col,add:1});for(const f of petFoes()){const t=clamp(((f.x-x0)*dx+(f.y-y0)*dy)/(l*L2),0,1),px=x0+dx/l*L2*t,py=y0+dy/l*L2*t;if(Math.hypot(f.x-px,f.y-py)<46+f.r*.5)petHit(f,coef,o)}dustRing(p.x,p.y);sparks(p.x,p.y-30,col,10);sfx('swing')}
 else if(type==='bolt'){const x=tg.x,y=tg.y;tele(x,y,o.r||80,.35,()=>{petAoe(x,y,o.r||80,coef,o);petFx(el,x,y,o.r||80)},MT_EL[el][1],1);sfx('cast')}
 else if(type==='taunt'){const r=o.r||140;for(const f of petFoes())if(Dd(f,p)<r+f.r*.5){petHit(f,coef,o);f.aggro=Math.max(f.aggro||0,6)}ring(p.x,p.y,r,col);ring(p.x,p.y,r*.6,'#ffffff');sfx('roar')}
 else if(type==='shield'){P.shield=Math.max(P.shield||0,Math.round(D.hp*coef*sup));if(o.g)p.guard=G.t+o.g;ring(P.x,P.y,90,col);sparkRise(P.x,P.y,col,18);sfx('heal')}
 else if(type==='heal'){const h=Math.round(D.hp*coef*sup);P.hp=Math.min(D.hp,P.hp+h);num(P.x,P.y-96,'+'+h,'heal');sparkRise(P.x,P.y,col,20);p.hp=Math.min(mtStats(p.k).hp,p.hp+h*.5);sfx('heal')}
 else if(type==='buff'){G.petBuf=G.t+(o.t||8);G.petBufM=coef*sup;ring(P.x,P.y,90,col);sparkRise(P.x,P.y,col,20);sfx('cast')}
 else if(type==='ult'){const nn=o.n||4;G.shake=Math.max(G.shake,8);sfx('roar');
  if(o.heal){const h=Math.round(D.hp*o.heal*sup);P.hp=Math.min(D.hp,P.hp+h);num(P.x,P.y-96,'+'+h,'heal');sparkRise(P.x,P.y,col,30)}
  if(o.sh)P.shield=Math.max(P.shield||0,Math.round(D.hp*o.sh*sup));
  if(o.pull&&tg)for(const f of petFoes())if(Dd(f,tg)<220&&!FOES[f.type].boss){f.x+=(tg.x-f.x)*.6;f.y+=(tg.y-f.y)*.6}
  for(let j=0;j<nn;j++)later(.2+j*.32,()=>{if(!G.pet)return;let x,y;
   if(o.bolt){const L=petFoes().filter(f=>Dd(f,P)<620);const f=L.length?L[j%L.length]:null;x=f?f.x:p.x+p.face*rand(80,300);y=f?f.y:p.y;tele(x,y,80,.3,()=>{petAoe(x,y,80,coef,o);petFx(el,x,y,80)},MT_EL[el][1],1)}
   else{x=tg?tg.x:p.x;y=tg?tg.y:p.y;petAoe(x,y,o.r||150,coef,o);petFx(el,x,y,o.r||150);G.shake=Math.max(G.shake,6)}})}
 return 1}
function petAwaken(){const p=G.pet;if(!p)return;const d=mtD(p.k),C=MTC[d.f];
 if(!C||!C.aw){callout('Không có Thức Tỉnh','#ffb0a0',p.x,p.y-90);sfx('nope');return}
 if(d.bond<MT_AWB){callout('Gắn Bó '+MT_AWB,'#ffb0a0',p.x,p.y-90);sfx('nope');return}
 if(p.awCd>G.t){sfx('nope');return}if(p.sp<MT_AWC){callout('Linh Lực '+MT_AWC,'#9fdcff',p.x,p.y-90);sfx('nope');return}
 p.sp-=MT_AWC;p.aw=G.t+MT_AWT;p.awCd=G.t+MT_AWCD;p.cd[3]=0;const st=mtStats(p.k);p.hp=Math.min(st.hp,p.hp+st.hp*.3);
 const col=MT_EL[C.el][0];ring(p.x,p.y,160,col);ring(p.x,p.y,110,'#ffffff');fx('pillar',p.x,p.y,{col:'rgba(255,255,255,1)',d:.7,r:50});sparkRise(p.x,p.y,col,40);G.shake=10;callout(C.aw,col,p.x,p.y-130,1);sfx('ult');petHud()}

// thú nhận sát thương
function petHurt(a){const p=G.pet;if(!p||p.hp<=0||p.inv>0)return;const st=mtStats(p.k);a=Math.max(1,Math.round(a*(1-st.def)*rand(.9,1.1)));p.hp-=a;p.hurt=.25;num(p.x,p.y-70,a,'hurt');
 if(p.hp<=0){p.hp=0;G.petDown={k:p.k,t:G.t+30};petWant=null;callout(MOUNTS[mtShow(p.k)].n+' kiệt sức','#ffb0a0',p.x,p.y-100);for(let i=0;i<14;i++)part({x:p.x,y:p.y,z:-30,vx:rand(-120,120),vy:rand(-40,40),vz:-rand(40,120),d:.6,s:rand(3,6),col:'#e0e0f0'});petRecall(1)}}
// đòn của quái thường trúng cả thú nếu đứng trong tầm
const _foeStrikeM2=foeStrike;
foeStrike=function(f,F){const r=_foeStrikeM2(f,F);const p=G.pet;if(p&&!F.boss){const dx=(p.x-f.x)*f.face;if(dx>-12&&dx<(F.rng||60)+30&&Math.abs(p.y-f.y)<34)petHurt(F.dmg*(f.elite?1.5:1)*FOE_DMM)}return r};

// ---- cập nhật mỗi khung hình ----
function petU(dt){const p=G.pet;
 // Gắn Bó theo thời gian đồng hành (xuất chiến hoặc cưỡi ngoài làng)
 const ck=p?p.k:P.ride;if(ck&&P.x>VEND+150&&!P.dead){const d=mtD(ck);d.bt=(d.bt||0)+dt;if(d.bt>=90){d.bt=0;if(d.bond<100){d.bond++;if(MT_BOND.includes(d.bond)||d.bond===MT_AWB||d.bond===40||d.bond===70)ui.sys('<b>'+MOUNTS[mtShow(ck)].n+' · Gắn Bó '+d.bond+'</b>','','new');petHud()}}}
 if(!p)return;const d=mtD(p.k),st=mtStats(p.k),ai=d.ai||'aggr';p.t+=dt;
 for(let i=0;i<4;i++)if(p.cd[i]>0)p.cd[i]-=dt;for(const k of ['act','lunge','hurt','inv'])if(p[k]>0)p[k]-=dt;
 if(p.hp>st.hp)p.hp=st.hp;
 if(P.dead){p.mv=0;return}
 if(P.ride===p.k){petRecall(1);petWant=null;return}
 p.sp=Math.min(100,p.sp+st.spr*dt*(P.x>VEND+150?1:.3));
 if(p.cmd==='back'){p.hp=Math.min(st.hp,p.hp+st.hp*.05*dt);if(p.hp>=st.hp&&Dd(p,P)<120){p.cmd='follow';petHud()}}
 else if(P.x<VEND)p.hp=Math.min(st.hp,p.hp+st.hp*.08*dt);
 if(p.aw&&p.aw<=G.t){p.aw=0;petHud()}
 // tránh vòng cảnh báo của trùm
 for(const t of G.tele||[])if(!t.own&&Dd(t,p)<t.r+20&&t.t<t.delay-.1&&(t.pd??(t.pd=Math.random()<.5))){const a=Math.atan2(p.y-t.y,p.x-t.x)||0;p.x+=Math.cos(a)*st.spd*1.3*dt;p.y+=Math.sin(a)*st.spd*.8*dt;p.mv=1;p.dodgeT=.2}
 if(p.dodgeT>0){p.dodgeT-=dt;return}
 // quá xa thì dịch chuyển về cạnh chủ
 if(Dd(p,P)>720||Math.abs(p.x-P.x)>W*.75){p.x=P.x-P.face*60;p.y=clamp(P.y+16,TOP+10,BOT-10);dustRing(p.x,p.y);p.tgt=null}
 const town=P.x<VEND;
 // chọn mục tiêu
 if(p.tgt&&(p.tgt.dead||p.tgt.hp<=0))p.tgt=null;
 if(p.cmd==='atk'){if(!p.tgt)p.tgt=petFocus();if(!p.tgt){p.cmd='follow';petHud()}}
 else if(p.cmd==='back'||town||ai==='pas'&&p.cmd!=='stay')p.tgt=null;
 else if(!p.tgt||Math.random()<dt*.5)p.tgt=petPick(p,ai);
 if(p.tgt&&p.cmd!=='atk'&&Dd(p.tgt,P)>640)p.tgt=null;
 // hỗ trợ: chủ yếu máu thì dùng chiêu hồi máu / khiên
 const C=MTC[d.f];
 if(!town&&p.cmd!=='back'&&ai!=='pas'){const sk2=C.sk[2][1];
  if((sk2==='heal'||sk2==='shield')&&P.hp<D.hp*(ai==='sup'?.7:.45))petCast(2);
  if(C.sk[1][1]==='heal'&&P.hp<D.hp*(ai==='sup'?.75:.5))petCast(1)}
 // di chuyển
 let gx,gy,stop=40;
 if(p.tgt){const f=p.tgt;gx=f.x-(Math.sign(f.x-p.x)||1)*(46+f.r*.45);gy=f.y+4;stop=14}
 else if(p.cmd==='stay'){gx=p.sx;gy=p.sy;stop=10}
 else{const side=p.cmd==='guard'?P.face:-P.face,off=p.cmd==='guard'?55:75;gx=P.x+side*off+Math.sin(p.t*.7+p.wob)*14;gy=clamp(P.y+(p.cmd==='guard'?-6:20)+Math.cos(p.t*.5+p.wob)*8,TOP+10,BOT-10);stop=p.cmd==='guard'?16:34}
 const dx=gx-p.x,dy=gy-p.y,l=Math.hypot(dx,dy);
 if(l>stop){const sp=st.spd*(p.tgt?1:clamp(l/120,.5,1.35))*(P.ride&&!p.tgt?1.5:1);const m=Math.min(l,sp*dt);p.x+=dx/l*m;p.y+=dy/l*m*.9;p.mv=1;if(Math.abs(dx)>4)p.face=Math.sign(dx)}else{p.mv=0;if(p.tgt)p.face=Math.sign(p.tgt.x-p.x)||p.face;else if(Math.abs(P.x-p.x)>10)p.face=Math.sign(P.x-p.x)}
 p.x=clamp(p.x,(town?-1e9:VEND+20),ARENA[0]-30);p.y=clamp(p.y,TOP+8,BOT-8);
 // đánh
 if(p.tgt&&!town&&p.cmd!=='back'){const f=p.tgt,near=Dd(f,p)<74+f.r*.6;
  if(near){if(ai!=='pas'||p.cmd==='atk'||p.cmd==='stay'){if(ai==='aggr'||p.cmd==='atk'){if(petCast(1))return;if(C.sk[2][1]==='taunt'||C.sk[2][1]==='buff')if(petCast(2))return}
    else if(ai==='def'&&(C.sk[2][1]==='taunt')&&petFoes().filter(g=>Dd(g,P)<200).length>=2&&petCast(2))return;
    petCast(0)}}
  else if(ai==='aggr'&&Dd(f,p)<320&&['bolt','dash'].includes(C.sk[1][1]))petCast(1)}}

// trùm "xử lý" thú: định kỳ phóng vòng cảnh báo vào chỗ thú đứng
function petBossU(dt){const p=G.pet;if(!p)return;const b=G.foes.find(f=>!f.dead&&FOES[f.type].boss&&f.mode!=='idle'&&Dd(f,p)<620);if(!b){G.petBT=6;return}
 G.petBT=(G.petBT??6)-dt;if(G.petBT>0)return;G.petBT=rand(8,12);const x=p.x,y=p.y,F=FOES[b.type];
 tele(x,y,90,1,()=>{const q=G.pet;if(q&&Dd(q,{x,y})<96)petHurt(Math.max(st0(q)*.35,F.dmg*FOE_DMM));ring(x,y,90,'#ff6a4a');dustRing(x,y)})}
const st0=q=>mtStats(q.k).hp;

const _secretsUM2=secretsU;
secretsU=function(dt){_secretsUM2(dt);if(mode!=='play'||!P)return;if(petWant&&!G.pet&&!P.dead&&P.ride!==petWant&&mtS().includes(petWant))petSummon(petWant);
 if(tap('pet'))petToggle();for(let i=0;i<4;i++)if(tap('pk'+i)&&G.pet)petCast(i,1);
 try{petU(dt);petBossU(dt)}catch(e){console.error(e)}petHudTick()};

// ghi lại mục tiêu người chơi vừa đánh (cho lệnh Tấn công) + bùa Lôi Tốc
const _dmgFoeM2=dmgFoe;
dmgFoe=function(f,mul,o={}){if(o&&o.pet)return _dmgFoeM2(f,mul,o);if(f&&f.type!=='dummy')G.lastFoe=f;if(G.petBuf>G.t&&f&&!f.dead){if(o.raw!=null)o={...o,raw:o.raw*(1+G.petBufM)};else mul*=1+G.petBufM}return _dmgFoeM2(f,mul,o)};
// kinh nghiệm, Gắn Bó, Hồn Thạch
const _killFoeM2=killFoe;
killFoe=function(f){const r=_killFoeM2(f);try{const F=FOES[f.type]||{};if(S&&f.type!=='dummy'){const p=G.pet;
 if(p&&Dd(p,f)<800){const d=mtD(p.k);if(d.lv<MT_LVMAX){d.xp+=F.boss?20:f.elite?3:1;while(d.lv<MT_LVMAX&&d.xp>=mtXpN(d.lv)){d.xp-=mtXpN(d.lv);d.lv++;callout('Lv '+d.lv,'#ffe9a8',p.x,p.y-110,1);sparkRise(p.x,p.y,'#ffe9a8',20);sfx('ting');petHud()}}
  d.kc=(d.kc||0)+1;if(d.kc>=30){d.kc=0;d.bond=Math.min(100,d.bond+1)}p.sp=Math.min(100,p.sp+5)}
 if(F.boss&&Math.random()<.12){S.mtStone=(S.mtStone||0)+1;ui.sys('<b>Hồn Thạch Chuyển Mạch</b>','×'+S.mtStone,'new')}}}catch(e){}return r};
// bảo vệ chủ: thú gánh bớt sát thương; kháng lạnh ở vùng tuyết
const _hurtPM2=hurtP;
hurtP=function(dmg,src){const p=G.pet;
 if(!P.dead&&!(P.inv>0)){const f=(P.ride?mtForm(P.ride):null),pf=p?mtD(p.k).f:null;if(REG.id===2&&[f,pf].some(x=>x&&MTC[x]&&MTC[x].aura==='snow'))dmg*=.85;
  if(p&&p.hp>0&&Dd(p,P)<240&&(p.cmd==='guard'||p.guard>G.t)){const por=p.guard>G.t?.4:.3,m=src&&src.type&&FOES[src.type]?(FOES[src.type].boss?bossDmgMul(src.type):FOE_DMM):1;petHurt(dmg*por*m);dmg*=1-por;sparks(p.x,p.y-40,'#bfe8ff',4)}}
 return _hurtPM2(dmg,src)};
// hiệu ứng riêng khi cưỡi / xuất chiến
const _deriveM2=derive;
derive=function(){const d=_deriveM2();try{if(typeof P!=='undefined'&&P&&S){const L=[P.ride&&mtForm(P.ride),G&&G.pet&&mtD(G.pet.k).f].filter(Boolean).map(x=>MTC[x]&&MTC[x].aura);
 if(L.includes('star')&&REG.id===3)d.crit=(d.crit||0)+.08;if(L.includes('dusk')&&G.sky&&G.sky.d>.38)d.spd*=1.06;if(L.includes('wood')&&REG.id===6){d.sk=d.sk||{};d.sk.regen=(d.sk.regen||0)+.004}}}catch(e){}return d};
// lên thú cùng loài đang xuất chiến thì thu thú lại
const _rideOnM2=rideOn;rideOn=function(k){if(G.pet&&G.pet.k===k){petRecall(1);petWant=null}return _rideOnM2(k)};
const _setRegionM2=setRegion;setRegion=function(i){_setRegionM2(i);if(typeof G!=='undefined'&&G&&G.pet&&P){G.pet.x=P.x-P.face*60;G.pet.y=P.y+16;G.pet.tgt=null}};

// ---- vẽ thú xuất chiến (chen vào danh sách vẽ theo chiều sâu) ----
const _renderM2=render;
render=function(){if(!G||!G.pet||!P)return _renderM2();G.wild=G.wild||[];const e={pet:1,x:G.pet.x,y:G.pet.y};const n0=G.wild.length;G.wild.push(e);try{return _renderM2()}finally{const i=G.wild.indexOf(e);if(i>=0)G.wild.splice(i,1)}};
const _drawWildM2=drawWild;
drawWild=function(c,m){if(m&&m.pet){petDraw(c);return}mtWildDraw=1;try{return _drawWildM2(c,m)}finally{mtWildDraw=0}};
function petDraw(c){const p=G.pet;if(!p)return;const k=mtShow(p.k),M=MOUNTS[k],C=MTC[mtD(p.k).f],aw=p.aw>G.t,col=MT_EL[C.el];
 c.save();if(p.hurt>0&&Math.floor(p.hurt*30)%2)c.globalAlpha=.6;
 if(aw){c.save();c.globalCompositeOperation='lighter';glow(c,p.x,p.y-30,120,col[1],.35+.1*Math.sin(G.t*6));c.restore();if(Math.random()<.5)part({x:p.x+rand(-30,30),y:p.y,z:-rand(0,40),vz:-80,d:.6,s:rand(2,4),col:col[0],add:1})}
 const s=aw?1.18:.88,lx=p.lunge>0?p.face*p.lunge*40:0;c.translate(p.x+lx,p.y);c.scale(s,s);_drawMountM2(c,k,0,0,p.face,G.t+p.wob,p.mv,1);c.restore();
 // thanh máu nhỏ
 const st=mtStats(p.k),hy=p.y-(M.leg+M.h)*s*1.25-34,w=46;c.save();c.fillStyle='rgba(10,6,18,.65)';c.fillRect(p.x-w/2-1,hy-1,w+2,6);c.fillStyle=p.hp<st.hp*.3?'#ff6a5a':'#5fe08a';c.fillRect(p.x-w/2,hy,w*clamp(p.hp/st.hp,0,1),4);
 if(p.cmd!=='follow'){c.fillStyle='#ffe9a8';c.beginPath();c.arc(p.x+w/2+6,hy+2,3,0,7);c.fill()}c.restore()}

// ================= BẢNG ĐIỀU KHIỂN THÚ TRÊN HUD =================
const petp=document.createElement('div');petp.id='petp';petp.className='pe';petp.hidden=true;
petp.innerHTML='<div class="pa" data-pa="t"><canvas width="96" height="96"></canvas><b></b><i class="pdn"></i></div><div class="pi"><div class="pn"></div><div class="pbar pth"><i></i></div><div class="pbar ps"><i></i></div></div><div class="pk"></div><button class="pc" data-pa="c" aria-label="Lệnh"></button><div class="ptm" hidden></div>';
$('#hud').appendChild(petp);
const petcss=document.createElement('style');petcss.textContent=`
#petp{position:absolute;left:calc(1.4*var(--u));bottom:calc(1.6*var(--u));display:flex;align-items:center;gap:calc(.6*var(--u));padding:calc(.6*var(--u)) calc(.8*var(--u));border-radius:calc(1.4*var(--u));background:linear-gradient(#1c1430e6,#0e0a1ae6);box-shadow:0 0 0 1px #ffd27a44,0 calc(.4*var(--u)) calc(1.4*var(--u)) #0008;font:700 calc(1.1*var(--u)) 'Be Vietnam Pro';color:#ffe9c8;z-index:3}
#petp .pa{position:relative;width:calc(5.6*var(--u));height:calc(5.6*var(--u));border-radius:50%;overflow:hidden;background:radial-gradient(#3a2a5a,#140c24);box-shadow:0 0 0 2px #ffd27a88;cursor:pointer;flex:0 0 auto}
#petp .pa canvas{width:100%;height:100%;display:block}
#petp .pa b{position:absolute;left:50%;bottom:0;transform:translateX(-50%);font-size:calc(.95*var(--u));background:#0b0710cc;padding:0 calc(.4*var(--u));border-radius:calc(.6*var(--u));color:#ffe9a8;white-space:nowrap}
#petp .pa .pdn{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:#0b0710aa;font-style:normal;font-size:calc(1.6*var(--u));color:#fff}
#petp.off .pa canvas{opacity:.45;filter:grayscale(.6)}#petp.down .pa .pdn{display:flex}
#petp .pi{display:flex;flex-direction:column;gap:calc(.3*var(--u));width:calc(9*var(--u))}
#petp .pn{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:calc(1.05*var(--u))}
#petp .pbar{height:calc(.7*var(--u));border-radius:9px;background:#0008;overflow:hidden}#petp .pbar i{display:block;height:100%;width:0}
#petp .pth i{background:linear-gradient(90deg,#3fc07a,#8af0a8)}#petp .ps i{background:linear-gradient(90deg,#4a8aff,#9fdcff)}
#petp .pk{display:flex;gap:calc(.4*var(--u))}
#petp .pk button,#petp .pc{position:relative;width:calc(4.4*var(--u));height:calc(4.4*var(--u));padding:0;border:0;border-radius:calc(1*var(--u));background:#140c24;box-shadow:0 0 0 1px #ffd27a55;cursor:pointer;overflow:hidden;touch-action:none}
#petp .pk button canvas{width:100%;height:100%;display:block}
#petp .pk button .cd{position:absolute;left:0;right:0;bottom:0;background:#000a;height:0}
#petp .pk button .ptk{position:absolute;left:2px;top:1px;font-size:calc(.85*var(--u));color:#fff;text-shadow:0 1px 2px #000}
#petp .pk button.lk canvas{opacity:.3;filter:grayscale(1)}#petp .pk button.lk::after{content:'';position:absolute;inset:30%;background:center/contain no-repeat url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23ffe9a8' d='M7 10V7a5 5 0 0 1 10 0v3h1v11H6V10zm2 0h6V7a3 3 0 0 0-6 0z'/%3E%3C/svg%3E")}
#petp .pc{display:flex;align-items:center;justify-content:center;color:#ffe9a8;background:#2a1c40}#petp .pc .gi svg{width:calc(2.4*var(--u))!important;height:calc(2.4*var(--u))!important}
#petp.off .pk,#petp.off .pc,#petp.off .ps{display:none}
#petp .ptm{position:absolute;left:0;bottom:calc(100% + .6*var(--u));display:grid;grid-template-columns:repeat(6,calc(4.2*var(--u)));gap:calc(.4*var(--u));padding:calc(.6*var(--u));border-radius:calc(1.2*var(--u));background:#140c24f0;box-shadow:0 0 0 1px #ffd27a66,0 calc(.4*var(--u)) calc(1.4*var(--u)) #000a}
#petp .ptm button{height:calc(4.2*var(--u));padding:0;border:0;border-radius:calc(.9*var(--u));background:#2a1c40;color:#ffe9c8;display:flex;align-items:center;justify-content:center;cursor:pointer}
#petp .ptm button.on{background:#7a5a1a;box-shadow:0 0 0 2px #ffd27a}#petp .ptm button.lk{opacity:.35}
#petp .ptm button .gi svg{width:calc(2.2*var(--u))!important;height:calc(2.2*var(--u))!important}
#petp .ptm .ptml{grid-column:1/-1;font-size:calc(1*var(--u));color:#c8b8e8;text-align:center;line-height:1.2}
#petp .ptm .aw{grid-column:span 2;font-size:calc(1*var(--u));gap:4px}
.tm #petp{left:calc(30*var(--u));bottom:calc(.6*var(--u));padding:calc(.5*var(--u)) calc(.6*var(--u))}
.tm #petp .pi{width:calc(8*var(--u))}
`;document.head.appendChild(petcss);
let petHudK='';
function petHud(force){const L=mtS().filter(mtCan);const show=mode!=='title'&&L.length>0&&!!S;if(petp.hidden===show)petp.hidden=!show;if(!show)return;
 if(!S.petK||!L.includes(S.petK))S.petK=L[0];const p=G.pet,k=p?p.k:S.petK,d=mtD(k),C=MTC[d.f];
 const key=[k,d.f,d.vr,d.lv,d.bond,!!p,p&&p.cmd,d.ai,p&&p.aw>G.t].join('|');if(!force&&key===petHudK)return;petHudK=key;
 petp.classList.toggle('off',!p);petp.querySelector('.pn').textContent=MOUNTS[mtShow(k)].n;petp.querySelector('.pa b').textContent='Lv'+d.lv;
 mtPortrait(petp.querySelector('.pa canvas'),k);
 petp.querySelector('.pc').innerHTML=icSvg((MT_CMD.find(x=>x[0]===(p?p.cmd:'follow'))||MT_CMD[0])[1]);
 const pk=petp.querySelector('.pk');pk.innerHTML=C.sk.map((s,i)=>`<button data-pk="${i}" class="${d.bond<MT_BOND[i]?'lk':''}" title="${esc(s[0])}"><canvas width="64" height="64"></canvas><div class="cd"></div><span class="ptk">${keyLabel(KM['pk'+i][0])}</span></button>`).join('');
 pk.querySelectorAll('canvas').forEach((cv,i)=>drawIcon(cv.getContext('2d'),'pt_'+d.f+i,64));
 const pm=petp.querySelector('.ptm');if(!pm.hidden)petMenu()}
function petMenu(){const pm=petp.querySelector('.ptm'),p=G.pet;if(!p){pm.hidden=true;return}const d=mtD(p.k),C=MTC[d.f];
 pm.innerHTML=MT_CMD.map(c=>`<button data-pcm="${c[0]}" class="${p.cmd===c[0]?'on':''} ${c[0]==='guard'&&d.bond<15?'lk':''}" title="${c[2]}">${icSvg(c[1])}</button>`).join('')+
  MT_AI.map(a=>`<button data-pai="${a[0]}" class="${(d.ai||'aggr')===a[0]?'on':''}" title="${a[2]}">${icSvg(a[1])}</button>`).join('')+
  (C.aw?`<button class="aw ${d.bond<MT_AWB?'lk':''}" data-paw="1" title="${esc(C.aw)}">${icSvg('burst')}<span>${MT_AWC}</span></button>`:'')+
  `<div class="ptml">${esc(MT_CMD.find(c=>c[0]===p.cmd)[2])} · ${esc(MT_AI.find(a=>a[0]===(d.ai||'aggr'))[2])}</div>`}
function petHudTick(){if(petp.hidden)return;const p=G.pet;petp.classList.toggle('down',!p&&!!G.petDown&&G.petDown.t>G.t&&G.petDown.k===S.petK);
 if(!p){const dn=petp.querySelector('.pdn');if(G.petDown&&G.petDown.t>G.t)dn.textContent=Math.ceil(G.petDown.t-G.t);petHud();return}
 petHud();const st=mtStats(p.k),C=MTC[mtD(p.k).f];petp.querySelector('.pth i').style.width=clamp(p.hp/st.hp,0,1)*100+'%';petp.querySelector('.ps i').style.width=p.sp+'%';
 petp.querySelectorAll('.pk button').forEach((b,i)=>{const cd=C.sk[i][3]||1/st.aspd;b.querySelector('.cd').style.height=(p.cd[i]>0?clamp(p.cd[i]/cd,0,1)*100:0)+'%'})}
petp.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-pa],[data-pk],[data-pcm],[data-pai],[data-paw]');if(!b)return;e.preventDefault();e.stopPropagation();if(mode!=='play')return;audioOn&&audioOn();
 if(b.dataset.pa==='t'){petToggle();return}
 if(b.dataset.pa==='c'){const pm=petp.querySelector('.ptm');pm.hidden=!pm.hidden;if(!pm.hidden)petMenu();sfx('ui');return}
 if(b.dataset.pk!=null){petCast(+b.dataset.pk,1);return}
 if(b.dataset.pcm){petCmd(b.dataset.pcm);petMenu();return}
 if(b.dataset.pai){petAi(b.dataset.pai);petMenu();return}
 if(b.dataset.paw){petAwaken();petMenu();return}});

// ---- ảnh chân dung thú ----
function mtPortrait(cv,k,lock){const c=cv.getContext('2d'),s=cv.width;c.clearRect(0,0,s,s);const kk=lock?k:mtShow(k),M=MOUNTS[kk];if(!M)return;
 const MS=1.02*(typeof CSC!=='undefined'?CSC:1),w=M.len*2.9*MS,h=(M.leg+M.h+34+(M.wing?18:0))*MS,sc=Math.min(s*.86/w,s*.7/h);
 c.save();c.translate(s/2-M.len*.3*sc*MS,s/2+h*sc*.55);c.scale(sc,sc);if(lock){c.filter='brightness(0) opacity(.55)'}_drawMountM2(c,kk,0,0,1,0,0,1);c.restore()}

// ---- biểu tượng chiêu của thú ----
const mtClaw=(col)=>{for(const w of [[6,SKOL],[3.4,col],[1.2,'#ffffff']]){X.strokeStyle=w[1];X.lineWidth=w[0];X.beginPath();for(let i=0;i<3;i++){X.moveTo(20+i*9,14);X.quadraticCurveTo(26+i*9,32,18+i*9,50)}X.stroke()}};
const mtPaw=(x,y,s,col)=>{X.fillStyle=col;X.strokeStyle=SKOL;X.lineWidth=1.6;X.beginPath();X.ellipse(x,y+4*s,8*s,6.5*s,0,0,7);X.fill();X.stroke();for(const [dx,dy] of [[-8,-6],[-3,-11],[3,-11],[8,-6]]){X.beginPath();X.ellipse(x+dx*s,y+dy*s,2.8*s,3.4*s,0,0,7);X.fill();X.stroke()}};
const mtIco=(f,bg,fg,fns)=>fns.forEach((fn,i)=>SKI['pt_'+f+i]=[bg,fg,fn]);
mtIco('graywolf','#2a2e36','#cfd8e0',[()=>mtClaw('#e2e6ea'),()=>{F.puff(22,40,.8);mtPaw(40,30,1.3,'#c8ccd4')},()=>{F.ring(32,32,22,22,'#ffe9a8',2);F.ring(32,32,14,14,'#ffe9a8',1.5);F.sun(32,32,7,'#fff6d0')},()=>{mtPaw(20,22,.8,'#c8ccd4');mtPaw(44,22,.8,'#c8ccd4');mtPaw(32,44,1,'#e2e6ea')}]);
mtIco('banglang','#0e2a44','#7fe0ff',[()=>{mtClaw('#bfeaff');F.flake(46,46,8)},()=>{F.flake(32,32,18);F.shard(14,52,-.6,14,4);F.shard(52,52,.6,14,4)},()=>{F.shield(32,34,1,'#8fd8ff','#e8fbff');F.flake(32,32,8)},()=>{F.vortex(32,32,22,'#9fe6ff');F.flake(32,32,12);mtPaw(32,50,.6,'#e8fbff')}]);
mtIco('hanthien','#10283c','#5ab8ff',[()=>{mtClaw('#d8ecfa');F.flake(46,46,8)},()=>{F.shard(16,52,0,30,7);F.shard(32,54,0,36,8);F.shard(48,52,0,30,7)},()=>{F.shield(32,34,1.15,'#d8ecfa','#ffffff');F.shard(32,30,0,12,4)},()=>{F.shield(32,36,.9,'#8fd8ff','#ffffff');F.ring(32,32,26,26,'#bfeaff',2);F.flake(32,16,7)}]);
mtIco('loihan','#1c1c44','#fff27a',[()=>{mtClaw('#fff27a')},()=>F.bolt([[38,6],[24,30],[36,32],[22,58]],'#fff27a'),()=>{F.boot(32,36,1.1,'#fff27a');F.bolt([[50,10],[42,24],[50,26],[42,40]],'#ffffff')},()=>{F.cloud(32,18,1,'#5a6ab0');F.bolt([[24,26],[18,40],[26,40],[20,56]]);F.bolt([[42,26],[36,40],[44,40],[38,56]],'#fff27a')}]);
mtIco('wolfm','#3a1a10','#ff8a3a',[()=>{mtClaw('#ffb13d');F.flame(48,48,.5)},()=>{F.flame(32,34,1.1);mtClaw('#ffd060')},()=>{F.ring(32,32,22,22,'#ff8a3a',2);F.puff(32,36,1,'#8a7a7a')},()=>{F.swirl(32,32,22,'#ff8a3a');F.flame(32,34,.8)}]);
mtIco('nightmare','#24101c','#ff7a3d',[()=>{F.boot(32,34,1.2,'#ff7a3d')},()=>{F.comet(38,26,12,2.4,'#ff7a3d');F.puff(18,46,.7,'#5a3a4a')},()=>{F.flame(22,38,.7,'#e0a0ff','#8a3aff');F.flame(42,38,.7)},()=>{F.flame(32,30,1.2);F.crack(32,50,1,'#ff7a3d')}]);
mtIco('starfox','#1c1440','#c8a0ff',[()=>{F.swirl(32,32,18,'#e8dcff',3)},()=>{F.sun(32,32,12,'#e8dcff');sSPK(32,32,18,'#ffffff')},()=>{F.shield(32,34,1,'#c8a0ff','#f4ecff');sSPK(32,32,8)},()=>{F.comet(22,20,7,2.4,'#c8a0ff');F.comet(42,26,7,2.4,'#e8dcff');F.comet(30,44,7,2.4,'#c8a0ff')}]);
mtIco('stag','#16301a','#7fcf4a',[()=>{F.rock(32,40,1,'#8a6a46');F.leaf(32,20,0,1)},()=>{F.leaf(18,40,-.8,1.2);F.leaf(46,40,.8,1.2);F.ring(32,46,20,8,'#7fcf4a',2)},()=>{F.drop(32,34,1.3,'#5fe08a');F.leaf(44,18,.6,.8)},()=>{F.leaf(20,30,-.6,1.4);F.leaf(44,30,.6,1.4);F.leaf(32,22,0,1.6);F.sun(32,46,6)}]);
mtIco('pegasus','#2a2410','#ffd27a',[()=>{F.boot(32,34,1.2,'#fff6e0')},()=>{F.wing(32,34,1,1);F.drop(40,44,.7,'#5fe08a')},()=>{F.wing(22,32,.8,-1);F.wing(42,32,.8,1);F.swirl(32,44,10,'#ffffff')},()=>{F.beam(32,32,18,'#fff6d0');F.wing(18,30,.7,-1);F.wing(46,30,.7,1)}]);
mtIco('voidcat','#140c24','#b45cff',[()=>mtClaw('#d08cff'),()=>{F.silh(36,36,1,'#3a2a5a');mtClaw('#e0a8ff')},()=>{F.eye(32,32,1.2,'#b45cff')},()=>{F.vortex(32,32,24,'#b45cff');F.orb(32,32,7,'#1a0a2a')}]);

// ================= BẢNG THÚ CƯỠI (Hệ Thống › Thú Cưỡi) =================
if(typeof FIT_ONE!=='undefined'&&!FIT_ONE.includes('mt'))FIT_ONE.push('mt');
const mtcss=document.createElement('style');mtcss.textContent=`
.mtw{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.5fr);gap:10px;align-items:start}
.mtg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.mtc{position:relative;border:0;border-radius:10px;background:#1a1230;box-shadow:inset 0 0 0 1px #ffffff18;padding:2px 2px 3px;cursor:pointer;color:#e8dcff;font:700 10px 'Be Vietnam Pro';text-align:center;min-width:0}
.mtc canvas{width:54px;height:54px;display:block;margin:0 auto}.mtc span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mtc.on{box-shadow:inset 0 0 0 2px #ffd27a;background:#2a1c40}.mtc.lk{opacity:.6;cursor:default}
.mtc .mtb{position:absolute;top:3px;right:3px;display:flex;gap:2px}.mtc .mtb .gi svg{width:11px!important;height:11px!important}
.mtd{background:#140c24;border-radius:12px;box-shadow:inset 0 0 0 1px #ffd27a33;padding:8px 10px;display:flex;flex-direction:column;gap:6px}
.mth{display:flex;gap:8px;align-items:center}.mth canvas{width:64px;height:64px;border-radius:10px;background:radial-gradient(#3a2a5a,#140c24);flex:0 0 auto}
.mth b{font-size:15px;color:#ffe9a8;display:block}.mtt{display:flex;flex-wrap:wrap;gap:4px;margin-top:3px}
.mtt em{font-style:normal;font:700 10px 'Be Vietnam Pro';padding:1px 6px;border-radius:8px;background:#2a1c40;color:#d8c8f8;display:inline-flex;align-items:center;gap:3px}
.mtt em.r1{color:#c8c8c8}.mtt em.r2{color:#7fe08a}.mtt em.r3{color:#7fc8ff}.mtt em.r4{color:#d08cff}.mtt em.r5{color:#ffb13d}.mtt em.vdi{background:#5a4a1a;color:#fff}
.mtbar{display:grid;grid-template-columns:52px 1fr 54px;gap:6px;align-items:center;font:700 10px 'Be Vietnam Pro';color:#c8b8e8}
.mtbar div{height:7px;border-radius:6px;background:#0008;overflow:hidden}.mtbar div i{display:block;height:100%}
.mtst{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}.mtst span{background:#1a1230;border-radius:7px;padding:3px 5px;font:700 10px 'Be Vietnam Pro';color:#a898c8;display:flex;justify-content:space-between}.mtst span b{color:#fff}
.mtsk{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}.mtsk div{text-align:center;font:700 9px 'Be Vietnam Pro';color:#d8c8f8;min-width:0}.mtsk canvas{width:40px;height:40px;border-radius:8px;display:block;margin:0 auto 2px}.mtsk .lk canvas{opacity:.35;filter:grayscale(1)}.mtsk small{display:block;color:#8a7aa8;font-size:9px}
.mtsk div span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mta{display:flex;gap:6px;flex-wrap:wrap}.mta .sbtn{flex:1 1 0;min-width:0;white-space:nowrap}.mta .sbtn[disabled]{opacity:.45}
.mtev{display:flex;gap:6px;align-items:center;font:700 10px 'Be Vietnam Pro';color:#c8b8e8;flex-wrap:wrap}
`;document.head.appendChild(mtcss);
let mtSel=null;
mountPanel=function(){const L=mtS();if(!mtSel||!L.includes(mtSel))mtSel=S.petK&&L.includes(S.petK)?S.petK:S.mount&&L.includes(S.mount)?S.mount:L[0];
 const grid=MT_SP.map(k=>{const ok=L.includes(k);return`<button class="mtc ${ok?'':'lk'} ${mtSel===k?'on':''}" ${ok?`data-ms="${k}"`:''}><canvas width="80" height="80" data-mtp="${k}" data-lk="${ok?0:1}"></canvas><span>${ok?esc(MOUNTS[mtShow(k)].n):'?'}</span><em class="mtb">${ok&&S.mount===k?icSvg('horse','#ffd27a'):''}${ok&&S.petK===k&&mtCan(k)?icSvg('swords','#ff9a7a'):''}</em></button>`}).join('');
 return`<div class="mtw"><div><div class="mtg">${grid}</div></div>${mtSel?mtDetail(mtSel):''}</div>`};
function mtDetail(k){const d=mtD(k),f=d.f,M=MOUNTS[mtShow(k)],sp=MT_SPC[k]||['move',1],C=MTC[f],st=C?mtStats(k):null,vr=MT_VR[d.vr];
 const tag=`<em class="r${C&&C.r?C.r:sp[1]}">${'★'.repeat(C&&C.r?C.r:sp[1])}</em><em>${icSvg(MT_GI[sp[0]])}${MT_GN[sp[0]]}</em>${d.vr!=='nor'?`<em class="${d.vr==='di'?'vdi':''}" title="${esc(vr[2])}">${esc(mtVrName(k))}</em>`:''}${C?`<em style="color:${MT_EL[C.el][0]}">${icSvg('spark')}${{ice:'Băng',fire:'Hỏa',thunder:'Lôi',star:'Tinh',wood:'Mộc',light:'Quang',void:'Hư'}[C.el]}</em>`:''}`;
 const bar=(n,v,mx,col,t)=>`<div class="mtbar"><span>${n}</span><div><i style="width:${clamp(v/mx,0,1)*100}%;background:${col}"></i></div><span>${t}</span></div>`;
 let h=`<div class="mtd"><div class="mth"><canvas width="128" height="128" data-mtp="${k}" data-lk="0"></canvas><div><b>${esc(M.n)}</b><div class="mtt">${tag}</div></div></div>`;
 h+=`<div class="mtst"><span>${icSvg('horse')}<b>+${Math.round(M.spd*100)}%</b></span>`;
 if(C){h+=`<span>HP<b>${st.hp}</b></span><span>ATK<b>${st.atk}</b></span><span>MATK<b>${st.matk}</b></span><span>DEF<b>${Math.round(st.def*100)}%</b></span><span>SPD<b>${Math.round(st.spd)}</b></span><span>ASPD<b>${st.aspd.toFixed(1)}</b></span><span>${icSvg('rot')}<b>${mtMl(k)}/10</b></span></div>`;
  h+=bar('Lv '+d.lv,d.lv>=MT_LVMAX?1:d.xp,d.lv>=MT_LVMAX?1:mtXpN(d.lv),'#ffd27a',d.lv>=MT_LVMAX?'MAX':d.xp+'/'+mtXpN(d.lv))+bar('Gắn Bó',d.bond,100,'#ff8ab0',d.bond+'/100');
  h+=`<div class="mtsk">${C.sk.map((s,i)=>`<div class="${d.bond<MT_BOND[i]?'lk':''}" title="${esc(s[0])}"><canvas width="64" height="64" data-pti="pt_${f}${i}"></canvas><span>${esc(s[0])}</span>${d.bond<MT_BOND[i]?`<small>${icSvg('heart')} ${MT_BOND[i]}</small>`:''}</div>`).join('')}</div>`;
  if(C.aw)h+=`<div class="mtev">${icSvg('burst','#ffd27a')} ${esc(C.aw)} <small>${icSvg('heart')} ${MT_AWB} · ${MT_AWC} Linh Lực</small></div>`;
  const E=MT_EVO[f];
  if(E&&E.to){const ok=d.lv>=E.lv&&d.bond>=E.bond;h+=`<div class="mtev">${icSvg('up','#7fe0ff')} ${esc(MOUNTS[E.to].n)} <small>Lv ${E.lv} · ${icSvg('heart')} ${E.bond}</small><button class="sbtn" data-ma="evo" ${ok?'':'disabled'}>Tiến hóa</button></div>`}
  else if(E&&E.br){const ok=d.lv>=E.lv&&d.bond>=E.bond;h+=`<div class="mtev">${icSvg('swap','#7fe0ff')} <small>Lv ${E.lv} · ${icSvg('heart')} ${E.bond}</small>${E.br.map(b=>`<button class="sbtn" data-ma="br" data-b="${b}" ${ok?'':'disabled'}>${esc(MOUNTS[b].n)} · ${MT_BRN[b]}</button>`).join('')}</div>`}
  else if(MT_BRN[f]){const o=f==='hanthien'?'loihan':'hanthien',n=S.mtStone||0;h+=`<div class="mtev">${icSvg('swap','#7fe0ff')} ${icSvg('dia','#c8a0ff')}×${n}<button class="sbtn" data-ma="sw" data-b="${o}" ${n>0?'':'disabled'}>${esc(MOUNTS[o].n)}</button></div>`}}
 else h+=`</div><div class="mtev">${esc(M.d)}</div>`;
 h+=`<div class="mta"><button class="sbtn" data-ma="ride" ${S.mount===k&&P&&P.ride===k?'disabled':''}>${icSvg('horse')} ${S.mount===k?'Đang cưỡi':'Cưỡi'}</button>${C?`<button class="sbtn" data-ma="pet">${icSvg('swords')} ${G.pet&&G.pet.k===k?'Thu về':'Xuất chiến'}</button>`:''}</div></div>`;return h}
function mtPaint(){document.querySelectorAll('#sysc canvas[data-mtp]').forEach(cv=>{const k=cv.dataset.mtp;mtPortrait(cv,k,cv.dataset.lk==='1')});document.querySelectorAll('#sysc canvas[data-pti]').forEach(cv=>drawIcon(cv.getContext('2d'),cv.dataset.pti,64))}
const _renderSysM2=renderSys;renderSys=function(){const r=_renderSysM2.apply(this,arguments);if(sysTab==='mt')mtPaint();return r};
$('#sysc').addEventListener('click',e=>{const s=e.target.closest('[data-ms]');if(s){mtSel=s.dataset.ms;sfx('ui');renderSys();return}
 const b=e.target.closest('[data-ma]');if(!b||b.disabled)return;const k=mtSel,d=mtD(k),a=b.dataset.ma;
 if(a==='ride'){S.mount=k;rideOn(k);buildSkills()}
 else if(a==='pet'){if(G.pet&&G.pet.k===k){petRecall();petWant=null}else{petRecall(1);S.petK=k;petSummon(k)}}
 else if(a==='evo'){const E=MT_EVO[d.f];if(E&&E.to&&d.lv>=E.lv&&d.bond>=E.bond){d.ms[E.to]=d.ms[d.f]||0;d.f=E.to;ui.sys('<b>Tiến hóa: '+MOUNTS[E.to].n+'</b>','','new');sfx('lvl');if(P.ride===k)refresh()}}
 else if(a==='br'){const E=MT_EVO[d.f],t=b.dataset.b;if(E&&E.br&&E.br.includes(t)&&d.lv>=E.lv&&d.bond>=E.bond){d.ms[t]=d.ms[d.f]||0;d.f=t;d.br=t;ui.sys('<b>'+MOUNTS[t].n+'</b>',MT_BRN[t],'new');sfx('lvl')}}
 else if(a==='sw'){const t=b.dataset.b;if((S.mtStone||0)>0&&MT_BRN[d.f]&&MT_BRN[t]){S.mtStone--;const keep=Math.floor((d.ms[d.f]||0)*.6);d.ms[d.f]=keep;d.ms[t]=Math.max(d.ms[t]||0,keep);d.f=t;d.br=t;ui.sys('<b>Chuyển nhánh: '+MOUNTS[t].n+'</b>','-40% tinh thông','new');sfx('lvl')}}
 if(G.pet&&G.pet.k===k&&(a==='evo'||a==='br'||a==='sw'))G.pet.hp=Math.min(G.pet.hp,mtStats(k).hp);
 petHud(1);save();renderSys()});
// thứ tự tab: Thú Cưỡi luôn hiện khi đã có thú (giữ như cũ)
const _buildSkillsM2=buildSkills;buildSkills=function(){const r=_buildSkillsM2.apply(this,arguments);try{petHud(1)}catch(e){}return r};
