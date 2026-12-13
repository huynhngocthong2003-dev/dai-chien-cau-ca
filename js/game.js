'use strict';
// ================= KHỞI TẠO =================
const cv=document.getElementById('cv'),ctx=cv.getContext('2d');
// Kết xuất pixel: vẽ ở 1/2 độ phân giải rồi phóng to sắc nét (CSS image-rendering:pixelated)
const MOB=matchMedia('(pointer:coarse)').matches||/[?&]touch/.test(location.search);const PIX=MOB?Math.min(1.5,Math.max(1,(window.devicePixelRatio||1))):Math.min(1.75,Math.max(1.25,(window.devicePixelRatio||1)*1.25));let dpr=PIX;cv.width=W*dpr;cv.height=H*dpr;
const rand=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v;
const Dd=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*1.8);
let mode='title',S=null,P=null,G=null,D=null;

// ================= LƯU TRỮ =================
function newSave(name,cls,sex='m'){return{v:1,name,cls,sex,lv:1,xp:0,pts:0,alloc:{str:0,agi:0,int:0,vit:0,per:0},bonus:{str:0,agi:0,int:0,vit:0,per:0},gold:20,pot:3,q:0,qn:0,
 daily:{date:'',kill:0,skill:0,pdodge:0,done:0},titles:['awaken'],title:'awaken',ev:{well:0,stone:0,ghosts:0,lone:0},boss:0,gate:0,kills:0,best:0,eq:{w:'w0',h:'h0',b:'b0',f:'f0',c:'c0'},bag:['w0','h0','b0','f0','c0'],mat:{cry:0,seal:0,core:0},chest:{},nk:0,ek:0,enh:{w:0,h:0,b:0,f:0,c:0},look:{},vis:1}}
function migId(id,cls){if(typeof id!=='string')return id;const sl=id[0],r=id[1],v=id.slice(2);if(r==='6'||r==='0')return sl+r;
 if(r==='1'){if(v)return id;return sl+'1a'}if(v==='d')return sl+r+'a';if(v==='e')return sl+r+'b';if(r==='4'&&!v)return sl+'4'+(sl==='h'?'c':'a');if(r==='5'&&!v)return sl+'5a';return id}
// 3 ô lưu: ô 0 dùng khóa cũ để giữ tiến trình đã có
let SLOT=0;try{SLOT=+localStorage.getItem('hd_slot')||0}catch(e){}
const SAVEK=()=>SLOT?'chd-save-v1-s'+SLOT:'chd-save-v1';
function loadSave(){try{const s=JSON.parse(localStorage.getItem(SAVEK()));if(s&&s.cls&&CLASSES[s.cls]){const b=newSave(s.name,s.cls);if(!s.eq){s.eq={w:1,h:1,b:1};s.bag=['w0','h0','b0','w1','h1','b1']}for(const sl of ['w','h','b'])if(typeof s.eq[sl]==='number')s.eq[sl]=sl+(s.eq[sl]===2?'2a':s.eq[sl]);
 if(!s.v2){s.bag=[...new Set(s.bag.map(id=>id.length===2&&id[1]==='2'?id+'a':id).map(id=>migId(id,s.cls)))].filter(id=>CATM[id]);for(const sl in s.eq)s.eq[sl]=migId(s.eq[sl],s.cls);s.v2=1}
 for(const sl of SLOTS){if(!s.eq[sl]||!CATM[s.eq[sl]])s.eq[sl]=sl+'0';if(!s.bag.includes(sl+'0'))s.bag.push(sl+'0')}
 for(const k in b)if(!(k in s))s[k]=b[k];return s}}catch(e){console.error(e)}return null}
function checkUnlocks(){if(!S||!S.ev)return;S.jobs=S.jobs||{};for(const k of CK){const C=CLASSES[k];if(C.hidden&&!S.jobs[k]&&(HID_FROM[k]||[]).includes(S.cls)&&C.ul&&C.ul(S)){S.jobs[k]=1;if(typeof mode!=='undefined'&&mode!=='title'&&G)later(.6,()=>{ui.sys('<span class="enc">▓▓ Chức nghiệp ẩn thức tỉnh ▓▓</span><br><b>'+C.n+'</b>','Hợp với nghề '+CLASSES[S.cls].n+' của bạn. Mở Hệ Thống (C) → Bí Ẩn để chuyển chức.','secret');sfx('ting')})}}}
function save(){checkUnlocks();try{localStorage.setItem(SAVEK(),JSON.stringify(S))}catch(e){}}
function wipeSave(){try{localStorage.removeItem(SAVEK())}catch(e){}}
function today(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function checkDaily(){if(S.daily.date!==today())S.daily={date:today(),kill:0,skill:0,pdodge:0,done:0}}

// ================= CHỈ SỐ DẪN XUẤT =================
const OFF_COEF=.6; // (cũ, giữ cho mô-đun khác nếu có dùng)
// ===== Chỉ số tấn công: chức vật lý (cận chiến, cung) dùng Sức mạnh, chức phép (phép, thánh quang) dùng Trí tuệ =====
// Mỗi điểm ở chỉ số tấn công cho sát thương bằng hệ số mạnh nhất cũ của chức (+0,2); các chỉ số khác cộng rất ít.
// Chỉ số chính trên trang bị trước đây cộng vào nhiều chỉ số; nay dồn vào chỉ số tấn công, quy đổi để sức mạnh trang bị không đổi.
const ATK_OFF={str:.2,int:.2,agi:.25,per:.2,vit:.15};
for(const k in CLASSES){const C=CLASSES[k];if(C._atk)continue;const old=C.coef||{},mx=Math.max(...Object.values(old),1),sum=Object.values(old).reduce((a,b)=>a+b,0)||mx;
 C._atk=C.kind==='magic'||C.kind==='holy'?'int':'str';const K=+(mx+.2).toFixed(2);
 // giữ sát thương khởi đầu: điểm gốc của chỉ số tấn công được nâng cho bằng phần sát thương điểm gốc cũ đóng góp
 const B=C.base,oldD=STATS.reduce((a,k)=>a+B[k]*Math.max(old[k]||0,.6),0),rest=STATS.reduce((a,k)=>a+(k===C._atk?0:B[k]*ATK_OFF[k]),0);
 B[C._atk]=Math.max(B[C._atk],Math.round((oldD-rest)/K));C.coef={[C._atk]:K};C._gm=sum/K}
const atkStat=()=>CLASSES[S.cls]._atk||'str';
function derive(){const C=CLASSES[S.cls],T=(TITLES[S.title]||{}).b||{};const s={};
 const Q=eqStats();for(const k of STATS)s[k]=C.base[k]+S.alloc[k]+S.bonus[k]+(T[k]||0)+(T.all||0)+(C.coef[k]?Math.round((Q.main||0)*(C._gm||1)):0)+(k==='per'?Q.per||0:0);
 const d={s};const Lc=Math.min(S.lv,200),LG=typeof LV_GROW!=='undefined'?(LV_GROW[S.cls]||LV_GROW._):[14,3];d.hp=Math.round(((100+s.vit*13)*C.hpM+Lc*LG[0])*(1+(T.hpP||0))*(1+(Q.hp||0)));d.mp=Math.round(40+s.int*5+Lc*LG[1]+(Q.mp||0));
 let a=8+Lc*2.5;for(const k of STATS)a+=s[k]*Math.max(C.coef[k]||0,ATK_OFF[k]||0);d.atk=Math.round(a*(1+(T.dmgP||0))*(1+(Q.dmg||0)));
 const crR=.05+s.agi*.004+(S.cls==='rogue'?.1:0)+(Q.crit||0);d.crit=Math.min(.75,crR);d.critX=Math.max(0,crR-.75);d.aspd=1+s.agi*.006+(Q.aspd||0);d.spd=1+s.agi*.003+(Q.spd||0);const dfR=s.vit*.004+Lc*.0004+(Q.def||0);d.def=Math.min(.6,dfR);d.defX=Math.max(0,dfR-.6);
 const cdR=s.per*.004+(Q.cdr||0);d.cdr=Math.min(.45,cdR);d.cdrX=Math.max(0,cdR-.45);d.gold=s.per*.006+(Q.gold||0);d.mpr=1.6+s.int*.09;d.boss=T.bossP||0;d.sk={};if(S.eq)for(const sl of SLOTS){const k=itemSkill(S.eq[sl],(S.enh||{})[sl]||0);if(k)d.sk[k.k]=(d.sk[k.k]||0)+k.v}d.gold+=d.sk.fortune||0;return d}
// đổi cách tính chỉ số (bản 1211i): hoàn trả toàn bộ điểm đã cộng một lần, kể cả từ bản thử Tu Luyện
function statV2(){if(!S||S.statV>=2)return 0;let n=STATS.reduce((a,k)=>a+((S.alloc&&S.alloc[k])||0),0);
 if(S.tl){n=(S.tl.sp||0);delete S.tl}for(const k of STATS)S.alloc[k]=0;S.pts=(S.pts||0)+n;S.statV=2;return n}
function refresh(){const oh=D?D.hp:0;D=derive();if(P){if(oh&&D.hp>oh)P.hp+=D.hp-oh;P.hp=Math.min(P.hp,D.hp);P.mp=Math.min(P.mp,D.mp)}}
// EXP lên cấp: 80 × L^2,05 tới Lv.200; sau đó EXP(200) × 1,015^(L−200)
const needB=l=>l<=200?Math.ceil(80*Math.pow(Math.max(1,l),2.05)):Math.ceil(80*Math.pow(200,2.05)*Math.pow(1.015,l-200));
// từ cấp 200: mỗi cấp cần gấp 1,5 lần kinh nghiệm của cấp trước
const need=()=>needB(S.lv);

// ================= NGƯỜI CHƠI & THẾ GIỚI =================
function mkPlayer(x=560,y=410){return{x,y,face:1,hp:D.hp,mp:D.mp,rage:0,walk:0,mv:0,atk:null,cast:null,lock:0,combo:0,comboT:0,buf:0,cd:[0,0,0],inv:0,dodge:null,dodgeCd:0,perfect:0,critNext:0,hurt:0,dead:0,buffs:{},dustT:0,potCd:0,spin:0,spinA:0,spinT:0,multi:null,hidden:0}}
const FOE_HPM=2.3,FOE_DMM=2.4; // quái thường trâu và đau hơn (tăng thêm để game khó hơn)
function mkFoe(type,x,y,home){const F=FOES[type];const hm=F.boss||type==='dummy'||type==='ghost'?1:FOE_HPM;return{type,x,y,home:home??x,hp:Math.round(F.hp*hm),max:Math.round(F.hp*hm),face:-1,r:F.r,acd:rand(.6,1.6),wind:0,lunge:0,stun:0,frz:0,hurt:0,walk:0,mv:0,aggro:0,atkT:0,flash:0,poison:0,hop:Math.random(),air:0,kb:0,dead:0,deadT:0,life:14,stag:F.stag||0,stagT:0,phase:1,mode:F.boss?'idle':'',modeT:0}}
const CAMYMAX=BOT+140-H;function camYT(){return clamp(P.y-H*.58,0,CAMYMAX)}
function newWorld(){
 G={t:0,day:.07,cam:0,foes:[],proj:[],fx:[],parts:[],nums:[],tele:[],calls:[],npcs:NPCS.map(n=>({...n,walk:0,mv:0,tx:n.x,wt:0})),
  spawners:SPAWNS.map(s=>({...s,mem:[],timers:Array(s.n).fill(0)})),hitstop:0,slow:0,shake:0,boss:null,arena:0,ghostT:rand(40,70),cut:null,
  wellT:0,zone:'',combo:0,comboT:0,saveT:0,usedPot:0,gateFx:bossDone()?1:0,sealMsg:0,endShown:0,near:null,angelT:0,ambT:0,sky:skyAt(.07)};
 if(REG.id===0)G.foes.push(mkFoe('dummy',1110,438));
 if(!bossWait()){const b=mkFoe(REG.boss,BOSS_X,(TOP+BOT)/2);b.face=-1;G.foes.push(b)}
 G.cam=clamp(P.x-W/2,0,WORLD-W);G.camY=camYT();
}

// ================= ĐIỀU KHIỂN =================
const keys=new Set(),pressed=new Set(),tPressed=new Set();
const touch={mx:0,my:0,held:new Set()};
const KM={left:['KeyA','ArrowLeft'],right:['KeyD','ArrowRight'],up:['KeyW','ArrowUp'],down:['KeyS','ArrowDown'],atk:['KeyJ','KeyZ'],s0:['KeyU','Digit1'],s1:['KeyI','Digit2'],s2:['KeyO','Digit3'],
 dodge:['KeyL','ShiftLeft','ShiftRight','Space'],pot:['KeyH','Digit4'],talk:['KeyE','KeyF'],sys:['KeyC','Tab'],pause:['Escape','KeyP']};
const held=a=>KM[a].some(k=>keys.has(k))||touch.held.has(a);
const tap=a=>KM[a].some(k=>pressed.has(k))||tPressed.has(a);

// ================= ÂM THANH =================
let AC=null,muted=false,lastHitS=0;
function sfxOut(){if(!AC._sg){AC._sg=AC.createGain();AC._sg.connect(AC.destination)}AC._sg.gain.value=typeof SET!=='undefined'?SET.sfx:1;return AC._sg}
function audioOn(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}}
const SFX={hit:[220,90,.07,'square',.045],crit:[600,120,.12,'sawtooth',.06],swing:[1100,300,.07,'triangle',.02],hurt:[180,60,.16,'sawtooth',.06],dodge:[500,1000,.1,'sine',.035],perfect:[880,1760,.3,'sine',.07],lvl:[520,1320,.6,'triangle',.08],ting:[1568,1568,.2,'sine',.05],coin:[1300,1800,.07,'square',.02],boom:[140,40,.4,'sawtooth',.08],ult:[180,900,.7,'sawtooth',.06],roar:[100,45,.9,'sawtooth',.1],brk:[320,70,.45,'square',.08],die:[300,60,.9,'triangle',.07],ui:[740,740,.05,'sine',.03],nope:[220,160,.12,'square',.04],cast:[400,1200,.25,'sine',.05],heal:[660,1320,.4,'sine',.05]};
function sfx(n){if(!AC||muted)return;if(n==='hit'||n==='crit'){const now=performance.now();if(now-lastHitS<35)return;lastHitS=now}const s=SFX[n];if(!s)return;try{const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=s[3];o.frequency.setValueAtTime(s[0],t);o.frequency.exponentialRampToValueAtTime(s[1],t+s[2]);g.gain.setValueAtTime(s[4],t);g.gain.exponentialRampToValueAtTime(.0001,t+s[2]);o.connect(g).connect(sfxOut());o.start(t);o.stop(t+s[2]+.02)}catch(e){}}

// ================= HIỆU ỨNG =================
function fx(k,x,y,o={}){G.fx.push({k,x,y,t:0,d:o.d||.5,r:o.r||60,col:o.col||'#fff',...o})}
function ring(x,y,r,col){fx('ring',x,y,{r,col,d:.45})}
function part(o){if(G.parts.length<700)G.parts.push({z:0,vx:0,vy:0,vz:0,g:0,t:0,d:.6,s:3,col:'#fff',add:0,k:'dot',...o})}
function sparks(x,y,col,n){for(let i=0;i<n;i++){const a=rand(0,6.28),v=rand(140,380);part({x,y:y+30,z:-30,vx:Math.cos(a)*v,vz:Math.sin(a)*v*.7,d:rand(.18,.35),s:rand(2,3.5),col,add:1,k:'spark'})}}
function burst(x,y,n){for(let i=0;i<n;i++)part({x,y,z:-20,vx:rand(-160,160),vy:rand(-30,30),vz:rand(-320,-80),g:900,d:rand(.4,.8),s:rand(2,5),col:['#fff3c4','#ffd166','#ffffff'][i%3],add:1})}
function dust(x,y){for(let i=0;i<2;i++)part({x:x+rand(-4,4),y,z:-2,vx:rand(-30,30),vz:rand(-40,-10),d:.45,s:rand(4,7),col:'rgba(190,160,120,.55)',k:'puff'})}
function dustRing(x,y){for(let i=0;i<16;i++){const a=i/16*6.28;part({x,y,z:-4,vx:Math.cos(a)*rand(140,240),vy:Math.sin(a)*rand(60,110),vz:-rand(10,60),d:.6,s:rand(6,10),col:'rgba(200,170,130,.6)',k:'puff'})}}
function sparkRise(x,y,col,n){for(let i=0;i<n;i++)part({x:x+rand(-30,30),y:y+rand(-8,8),z:-rand(0,30),vz:-rand(60,160),d:rand(.6,1.1),s:rand(2,4),col,add:1})}
function afterimage(){G.fx.push({k:'ghost',x:P.x,y:P.y,t:0,d:.25,snap:snapP()})}
function num(x,y,v,k){G.nums.push({x,y,v,k,t:0})}
function callout(txt,col,x,y,big){if(x==null){x=P.x;y=P.y-110}G.nums.push({x,y,v:txt,k:'call',col,big,t:0})}
function later(t,fn){G.calls.push({t,fn})}
function tele(x,y,r,delay,fn,col='#ff4d3d',own=0,kind=''){G.tele.push({x,y,r,delay,t:0,fn,col,own,kind})}
function snapP(){const p=P;const o={x:p.x,y:p.y,face:p.face,t:G.t,walk:p.walk,mv:p.mv,fem:S.sex==='f',eq:visEq(),ghost:1};if(p.atk)o.atk={p:p.atk.t/p.atk.dur,step:p.atk.step};if(p.cast)o.cast={p:p.cast.t/p.cast.dur,type:p.cast.type};if(p.dodge&&!p.dodge.dash)o.dodge=p.dodge.t/p.dodge.dur;return o}

// ================= HỆ THỐNG TIẾN TRÌNH =================
function gainXP(n){n*=1+((D&&D.sk.fortune)||0);if(typeof lvXpMul==='function')n=lvXpMul(n);S.xp+=Math.round(n);let up=0;
 while(S.xp>=need()){if(typeof lvGated==='function'&&lvGated()){lvPend();break}S.xp-=need();S.lv++;if(S.lv<=200)S.pts+=5;up=1}if(up)checkUnlocks();
 if(up){refresh();P.hp=D.hp;P.mp=D.mp;fx('lvl',P.x,P.y,{d:1.4});sparkRise(P.x,P.y,'#ffd166',40);sfx('lvl');G.shake=6;
  ui.sys(`<b>Cấp độ tăng!</b> Cấp ${S.lv}`,typeof lvUpMsg==='function'?lvUpMsg():`Nhận 5 điểm chỉ số. Nhấn <kbd>C</kbd> để cộng.`,'lvl');save()}}
function questProg(id,n){const q=MAINQ[S.q];if(!q||q.id!==id)return;S.qn+=n;if(S.qn>=q.need)completeQuest()}
function completeQuest(){const q=MAINQ[S.q];S.q++;S.qn=0;let r=[];if(q.xp){r.push(q.xp+' KN')}if(q.gold){S.gold+=q.gold;r.push(q.gold+' vàng')}if(q.item){const it=q.item;later(1.6,()=>grantItem(it,'Phần thưởng nhiệm vụ'))}
 ui.sys('<b>Hoàn thành nhiệm vụ</b> · '+q.n,r.length?'Phần thưởng: '+r.join(', '):'','quest');sfx('ting');if(q.xp)gainXP(q.xp);
 const nq=MAINQ[S.q];if(nq){if(nq.id==='stat'&&S.pts===0){S.pts+=5;ui.sys('Hệ Thống ban thưởng','+5 điểm chỉ số cho người mới thức tỉnh.','sys')}
  if(nq.id==='stat'&&S.pts>0&&S.q>0){}later(1.2,()=>ui.sys('<b>Nhiệm vụ mới</b> · '+nq.n,nq.o,'new'))}
 save()}
function daily(id){checkDaily();if(S.daily.done)return;S.daily[id]++;if(DAILY.every(d=>S.daily[d.id]>=d.need)){S.daily.done=1;S.pts+=3;S.gold+=50;ui.sys('<b>Nhiệm vụ hằng ngày hoàn thành!</b>','+3 điểm chỉ số, +50 vàng','quest');grantTitle('keeper');sfx('ting');save()}}
function grantTitle(k){if(S.titles.includes(k))return;S.titles.push(k);ui.sys('<b>Danh hiệu mới:</b> '+TITLES[k].n,TITLES[k].d+'. Trang bị trong bảng Hệ Thống.','title');save()}
function visEq(){if(!S.vis||!S.look)return S.eq;const o={...S.eq};for(const sl in S.look)if(S.look[sl]&&S.bag.includes(S.look[sl]))o[sl]=S.look[sl];return o}
function itemScore(id){const st=itemInfo(S.cls,id).st;const W={dmg:100,hp:60,def:120,crit:150,aspd:80,spd:50,gold:15,cdr:90,main:4,per:2,mp:.4,night:30};let v=0;for(const k in st)v+=(W[k]||0)*st[k];return v}
function itemName(id){return itemInfo(S.cls,id).n}
function eqSet(){const r=SLOTS.map(sl=>+S.eq[sl][1]);const m=Math.min(...r);return m>=4?m:0}
const ENH={w:{dmg:.04},h:{main:2},b:{hp:.04,def:.006},f:{spd:.012},c:{crit:.006,cdr:.004}};const ENH_MAX=10;
function enhCost(l){return{gold:60+l*l*30,cry:l>=4?Math.ceil((l-3)/2):0}}
function eqStats(){const Q={};if(!S.eq)return Q;for(const sl of SLOTS){const st=itemInfo(S.cls,S.eq[sl]).st;for(const k in st)Q[k]=(Q[k]||0)+st[k];const l=(S.enh||{})[sl]||0;for(const k in ENH[sl])Q[k]=(Q[k]||0)+ENH[sl][k]*l}const sb=SETB[eqSet()];if(sb)for(const k in sb.st)Q[k]=(Q[k]||0)+sb.st[k];return Q}
function grantItem(id,src){if(id==='B')id='b1'+(CLSL[S.cls]||'a');const it=itemInfo(S.cls,id),R0=RAR[it.r];if(S.bag.includes(id)){const g=[0,40,120,300,700,1500][it.r];S.gold+=g;callout('+'+g+' vàng (đồ trùng)','#ffd166');return}
 S.bag.push(id);sfx(it.r>=3?'ult':'lvl');burst(P.x,P.y-40,14+it.r*8);callout(it.n,R0.c,P.x,P.y-130,1);
 if(it.r>=3){G.shake=Math.max(G.shake,8);fx('pillar',P.x,P.y,{col:'rgba(255,230,160,1)',d:1,r:40+it.r*8});sparkRise(P.x,P.y,R0.c,30+it.r*6)}
 ui.sys(`<b style="color:${R0.c}">${it.r>=4?'★ ':''}${R0.n.toUpperCase()} · ${it.n}</b>`,(src?src+'. ':'')+statText(it.st)+'. Mở Túi đồ (phím C) để mặc.',it.r>=3?'secret':'title');ui.gearDot=1;save()}
function gainMat(k,n,x,y){S.mat[k]=(S.mat[k]||0)+n;callout('+'+n+' '+MAT_N[k],k==='core'?'#ff5a7a':k==='seal'?'#ffb13d':'#9be7ff',x??P.x,(y??P.y)-150);sfx('ting')}
function equip(id){const sl=id[0];if(!S.bag.includes(id)||!canWear(S.cls,id)){try{callout(S.bag.includes(id)?'Nghề này không mặc được':'Không còn trong túi','#ff8a8a')}catch(e){}return}S.eq[sl]=id;refresh();const r=+id[1];sfx(r>=4?'ult':'ting');fx('lvl',P.x,P.y,{d:.8});sparkRise(P.x,P.y,RAR[r].c,12+r*6);if(eqSet())ring(P.x,P.y,120,RAR[eqSet()].c);save()}
function poolOf(r,sl){const out=[];for(const s2 of sl?[sl]:SLOTS)for(const id of ALLID(s2))if(+id[1]===r&&canWear(S.cls,id))out.push(id);return out}
function missingOf(r,sl){return poolOf(r,sl).filter(id=>!S.bag.includes(id))}
function pickOf(r){const m=missingOf(r);const a=m.length?m:poolOf(r);return a[Math.floor(Math.random()*a.length)]}
function rollDrop(f,F){if(f.type==='dummy'||f.type==='ghost')return;const night=G.sky.d>.38;
 if(F.boss){const nm=f.enraged?F.n+' Cuồng Bạo':F.n;gainMat('cry',Math.round(rand(4,7)),f.x,f.y);
  if(f.enraged)later(1.2,()=>gainMat('core',1,f.x,f.y));
  const r=Math.random();const id=r<.002?pickOf(5):r<.02?pickOf(4):r<.25?pickOf(3):pickOf(2);later(2,()=>grantItem(id,'Rơi ra từ '+nm));return}
 if(f.elite){gainMat('cry',Math.round(rand(1,2.4)),f.x,f.y);if(night&&Math.random()<.1)later(.6,()=>gainMat('seal',1,f.x,f.y));if(Math.random()<.15){const id=pickOf(2);later(.8,()=>grantItem(id,'Rơi ra từ Tinh anh '+F.n))}return}
 if(Math.random()<.012){const m=missingOf(1);if(m.length)grantItem(m[Math.floor(Math.random()*m.length)],'Rơi ra từ '+F.n)}}
function uqProg(sl){if(S.bag.includes(sl+'6'))return'';if(sl==='b')return`(${Math.min(150,S.nk||0)}/150)`;if(sl==='f')return`(${Math.min(30,S.ek||0)}/30)`;if(sl==='c')return`(${['w','h','b','f'].filter(q=>S.bag.includes(q+'6')).length}/4)`;if(sl==='h'){const n=[S.ev.well,S.ev.stone,S.ev.ghosts>=3,S.ev.lone].filter(Boolean).length;return`(bí mật ${n}/4 · Rương Ấn ${(S.chest.s1?1:0)+(S.chest.s2?1:0)}/2)`}return S.mat.core||S.boss?'(trùm Cuồng Bạo chỉ xuất hiện ban đêm)':''}
function grantUnique(sl,why){const id=sl+'6';if(S.bag.includes(id))return;G.slow=1.5;G.shake=22;sfx('ult');fx('pillar',P.x,P.y,{col:'rgba(255,170,240,1)',d:1.6,r:90});ring(P.x,P.y,260,'#ff7af0');ring(P.x,P.y,180,'#7ad8ff');sparkRise(P.x,P.y,'#ff7af0',60);sparkRise(P.x,P.y,'#7ad8ff',40);
 later(.4,()=>{ui.sys('<span class="enc">▓▓ VẬT PHẨM ĐỘC NHẤT ▓▓</span><br><b style="color:#ff9af4">'+itemName(sl+'6')+'</b>','Toàn thế giới chỉ có duy nhất 1 chiếc, và giờ nó thuộc về '+esc(S.name)+'. '+why,'secret');grantItem(id,'Số hiệu #0001');later(3,uqCheck)})}
function uqCheck(){if(!S.bag.includes('c6')&&['w','h','b','f'].every(q=>S.bag.includes(q+'6')))grantUnique('c','Bốn món Độc nhất cộng hưởng, món cuối cùng hiện ra.');if(!S.bag.includes('h6')&&S.ev.well&&S.ev.stone&&S.ev.ghosts>=3&&S.ev.lone&&S.chest.s1&&S.chest.s2)grantUnique('h','Bảy viên ngọc của Thất Ấn Sư đã chọn bạn.')}
function chestReady(ch){const t=S.chest[ch.id];if(ch.seal)return !t;return !t||Date.now()-t>300000}
function openChest(ch){S.chest[ch.id]=Date.now();sfx('coin');burst(ch.x,ch.y-20,30);G.shake=4;
 if(ch.seal){fx('pillar',ch.x,ch.y,{col:'rgba(255,200,120,1)',d:1,r:44});gainMat('seal',1,ch.x,ch.y);secret('Rương Ấn cổ','Đôi mắt tinh tường đã tìm ra thứ người khác bỏ qua.');return}
 const g=Math.round(rand(15,40));S.gold+=g;num(ch.x,ch.y-70,'+'+g+' vàng','gold');if(Math.random()<.3){S.pot++;later(.6,()=>callout('+1 Bình Máu','#7dff9a',ch.x,ch.y-130))}if(Math.random()<.6)later(.4,()=>gainMat('cry',Math.round(rand(1,3)),ch.x,ch.y));
 if(Math.random()<.25){const id=pickOf(2);later(.9,()=>grantItem(id,'Tìm thấy trong rương báu'))}else callout('Rương có vàng và vài món lặt vặt','#ffd166',ch.x,ch.y-100);save()}
function awaken(id){const sl=id[0],to=AWK[id];if(!to||!S.bag.includes(id)||S.bag.includes(to))return;if(S.mat.core<1||S.mat.seal<3){callout('Thiếu Lõi Thần Thoại hoặc Mảnh Ấn','#ff8a8a');sfx('nope');return}
 S.mat.core--;S.mat.seal-=3;G.slow=1;G.shake=18;fx('pillar',WELL.x,WELL.y,{col:'rgba(255,120,160,1)',d:1.4,r:70});ring(WELL.x,WELL.y,200,'#ff5a7a');sparkRise(P.x,P.y,'#ff9ab0',60);
 later(1,()=>{grantItem(to,'Ánh trăng trong giếng đã thức tỉnh '+itemName(id));if(S.eq[sl]===id)equip(to)})}
function enhance(sl){const l=S.enh[sl]||0;if(l>=ENH_MAX)return;const c=enhCost(l);if(S.gold<c.gold||(S.mat.cry||0)<c.cry){sfx('nope');return 0}S.gold-=c.gold;S.mat.cry-=c.cry;S.enh[sl]=l+1;refresh();sfx(l>=5?'ult':'lvl');sparkRise(P.x,P.y,'#ffd166',14+l*3);save();return 1}
function power(){const d=D;return Math.round(d.atk*6+d.hp*.9+d.mp*.4+d.crit*900+d.def*1500+(d.aspd-1)*500+(d.spd-1)*300+d.cdr*900)}
function secret(title,body){sfx('ting');ui.sys('<span class="enc">▓▓ Bí mật đã được khám phá ▓▓</span><br><b>'+title+'</b>',body,'secret');save()}

// ================= CHIẾN ĐẤU: NGƯỜI CHƠI =================
function startAtk(){const p=P,C=CLASSES[S.cls];const step=p.comboT>0?(p.combo+1)%3:0;p.combo=step;const base=[.34,.34,.5][step];
 const dur=base/(D.aspd*(p.buffs.fury?1.3:1));p.atk={step,t:0,dur,done:0};p.lock=dur*.72;p.comboT=dur+.42;p.cast=null;
 if(C.kind==='melee')p.x+=p.face*(COMBO[S.cls][step].step*.7);sfx('swing')}
// Tầm đánh cận chiến lấy theo hình vũ khí thật (đo một lần cho mỗi nghề + bộ trang bị)
const REACH=(()=>{try{const o=JSON.parse(localStorage.getItem('hd_reach')||'{}');return o&&typeof o==='object'?o:{}}catch(e){return{}}})();
const reachSave=()=>{try{const ks=Object.keys(REACH);if(ks.length>40)for(const k of ks.slice(0,ks.length-40))delete REACH[k];localStorage.setItem('hd_reach',JSON.stringify(REACH))}catch(e){}};
function reachOf(eqo){const k=S.cls,eq=eqo||visEq(),key='v3|'+k+'|'+S.sex+'|'+JSON.stringify(eq);if(REACH[key])return REACH[key];
 try{const W2=420,H2=260,o=document.createElement('canvas');o.width=W2;o.height=H2;const c=o.getContext('2d',{willReadFrequently:true});const res=[];
  for(const step of [0,1,2]){let m=0;for(let pp=.2;pp<=.81;pp+=.1){c.clearRect(0,0,W2,H2);c.save();c.translate(140,200);c.scale(.5,.5);drawChar(c,k,{x:0,y:0,face:1,t:1,walk:0,mv:0,fem:S.sex==='f',eq,atk:{p:pp,step},sc:CSC,noTrail:1,job:null});c.restore();
   const d=c.getImageData(0,0,W2,H2).data;for(let y=0;y<H2;y++)for(let x=W2-1;x>140+m/2;x--)if(d[(y*W2+x)*4+3]>215){m=(x-140)*2;break}}res.push(m)}
  REACH[key]=res;reachSave();return res}catch(e){const r=CLASSES[k].rng;return REACH[key]=[r,r,r*1.15]}}
function resolveAtk(step){const C=CLASSES[S.cls],p=P;const mul=[1,1.1,1.75][step];
 if(C.kind==='melee'){if(S.cls==='dragoon')fx('lance',p.x,p.y-34,{d:step===2?.28:.2,face:p.face,step,len:Math.max(52,reachOf()[step]*.97),col:C.slash});else{const R0=reachOf()[step],sz=Math.max(.85,Math.min(1.9,R0/(step===2?112:100)));fx('slash',p.x+p.face*(30+step*6)*sz,p.y-34,{d:step===2?.26:.2,face:p.face,step,col:C.slash||'#fff',sz})}const rng=Math.max(52,reachOf()[step]*.97);const back=(S.cls==='barb'&&step===2)?rng:16;
  for(const f of G.foes){if(f.dead)continue;const dx=(f.x-p.x)*p.face;if(dx>-back&&dx<rng+f.r*.5&&Math.abs(f.y-p.y)<34+(f.r>40?26:0))dmgFoe(f,mul,{kb:step===2?44:14})}
  hitTrees(t=>{const dx=(t.x-p.x)*p.face;return dx>-back&&dx<rng+12&&Math.abs(t.y-p.y)<30},p.x);
  if(step===2&&S.eq.w==='w6')dawnRay();if(step===2){if(S.cls==='cleric'){ring(p.x+p.face*46,p.y,80,'#ffe48a');aoe(p.x+p.face*46,p.y,80,.5,{kb:20})}if(S.cls==='knight'){ring(p.x+p.face*50,p.y,40,'#dcEAff')}dust(p.x+p.face*20,p.y)}}
 else if(C.kind==='holy'){if(step===2&&S.eq.w==='w6')dawnRay();holyStrike(step)}
 else if(C.kind==='bow'){if(step===2&&S.eq.w==='w6')dawnRay();if(S.cls==='windsage'){if(step===2)for(const v of [-120,0,120])shoot({k:'wind',mul:.85,pierce:2,spd:1000,vy:v});else shoot({k:'wind',mul:1.05,pierce:1,spd:960});return}shoot({k:'arrow',mul:step===2?1.9:1,pierce:step===2?3:0,spd:step===2?980:800})}
 else{if(step===2&&S.eq.w==='w6')dawnRay();const nc=S.cls==='necro';if(step===1&&!nc){for(const v of [-150,0,150])shoot({k:'bolt',mul:v?.5:1.1,spd:660,r:9,vy:v});return}shoot({k:step===2?(nc?'norb':'orb'):(nc?'nbolt':'bolt'),mul:step===2?1.6:1,spd:step===2?470:640,r:step===2?16:10,explode:step===2?{r:72,mul:.8}:null})}}
// Mục sư: thánh quang giáng từ trời xuống mục tiêu gần nhất phía trước (không phải đạn bay như Pháp sư)
function holyStrike(step){const p=P,R=CLASSES.cleric.rng;let tg=null,bd=1e9;for(const f of G.foes){if(f.dead||f.type==='ghost'&&f.life<=0)continue;const dx=(f.x-p.x)*p.face,dy=Math.abs(f.y-p.y);if(dx<-20||dx>R||dy>150)continue;const d=dx+dy*1.5;if(d<bd){bd=d;tg=f}}
 const x=tg?tg.x:p.x+p.face*200,y=tg?tg.y:clamp(p.y+(p.aimT>0?(p.aimY||0)*120:0),TOP,BOT),big=step===2,r=big?92:44;
 fx('pillar',x,y,{col:big?'rgba(255,226,130,1)':'rgba(255,240,190,1)',d:big?.45:.28,r:big?46:22});sparks(p.x+p.face*16,p.y-70,'#fff3c4',5);sfx('cast');
 later(.07,()=>{aoe(x,y,r,big?1.6:step===1?1.1:1.05,{kb:big?24:8});ring(x,y,r,'#ffe48a');if(big){fx('boom',x,y,{r,col:'#ffe48a'});sparkRise(x,y,'#ffe48a',14);if(P.hp<D.hp){const h=Math.round(D.hp*.02);P.hp=Math.min(D.hp,P.hp+h);num(P.x,P.y-90,'+'+h,'heal')}}else sparkRise(x,y,'#fff3c4',6)})}
function dawnRay(){shoot({k:'dawn',mul:1.2,spd:1100,pierce:99,r:26,life:.7});sfx('cast')}
function shoot(o){const p=P;const ay=p.aimT>0?p.aimY||0:0;G.proj.push({x:p.x+p.face*30,y:p.y,z:-36,vx:p.face*(o.spd||700),vy:(o.vy||0)+ay*(o.spd||700)*.55,k:o.k,mul:o.mul,pierce:o.pierce||0,explode:o.explode,life:o.life||1.2,max:o.life||1.2,hits:new Set(),r:o.r||10,poison:o.poison,crit:o.crit,ret:o.ret,spin:o.spin||0,a:0})}
function hitTrees(test,sx){for(const t of PROPS){if(t.t!=='btree'||t.fell||t.dead||!test(t))continue;t.hp--;t.shake=.28;sfx('hit');
 for(let i=0;i<8;i++)part({x:t.x+rand(-30,30)*t.s,y:t.y,z:-rand(60,120)*t.s,vx:rand(-60,60),vz:rand(-40,40),d:rand(1.2,2),s:rand(3,5),col:t.void?(Math.random()<.5?'#c8a0ff':'#ffd27a'):t.desert?(Math.random()<.5?'#6aa04a':'#ffe08a'):t.sky?(Math.random()<.5?'#ffffff':'#ffe08a'):t.myco?(Math.random()<.5?'#9bf0ff':'#d8a8ff'):t.sea?(Math.random()<.5?'#ff9aa8':'#c8ffff'):Math.random()<.5?'#4a9a48':'#7cc35a',k:t.sea||t.myco||t.sky||t.desert||t.void?undefined:'leaf'});
 for(let i=0;i<5;i++)part({x:t.x,y:t.y,z:-rand(10,40),vx:rand(-160,160),vy:rand(-20,20),vz:rand(-260,-80),g:900,d:.7,s:rand(2,4),col:t.void?'#6a4a9a':t.desert?'#d8b878':t.sky?'#bfe8ff':t.myco?'#e8e0d0':t.sea?'#ff6a8a':'#c8955a'});
 if(t.hp<=0){t.fell=1;t.fallT=0;t.dir=Math.sign(t.x-sx)||1;t.regrow=rand(40,60);G.shake=Math.max(G.shake,6);sfx('boom');later(.75,()=>{dustRing(t.x+t.dir*70*t.s,t.y);G.shake=Math.max(G.shake,4)});
  if(Math.random()<.45){const g=Math.round(rand(2,6));S.gold+=g;num(t.x,t.y-90,'+'+g+' vàng','gold');sfx('coin')}}}}
function treesU(dt){for(const t of PROPS){if(t.t!=='btree')continue;if(t.shake>0)t.shake-=dt;if(t.fell){t.fallT+=dt;t.regrow-=dt;if(t.regrow<=0&&Math.abs(t.x-P.x)>W*.7){t.fell=0;t.hp=t.max}}}}
function itemProc(f,a,crit){const K=D.sk;
 if(K.bleed&&f.hp>0){f.poison=Math.max(f.poison||0,3);f.poisonD=Math.max(f.poisonD||0,a*K.bleed/6)}
 if(K.leech)P.hp=Math.min(D.hp,P.hp+a*K.leech);if(K.mana)P.mp=Math.min(D.mp,P.mp+K.mana);
 if(K.chain&&Math.random()<Math.min(.7,K.chain)){const o=G.foes.filter(g=>g!==f&&!g.dead&&g.type!=='dummy'&&Dd(g,f)<220).sort((x,y)=>Dd(x,f)-Dd(y,f))[0];if(o){ring(o.x,o.y,34,'#9fdcff');sparks(o.x,o.y-40,'#9fdcff',8);dmgFoe(o,0,{raw:a*.6,dot:1})}}
 if(K.nova&&crit){ring(f.x,f.y,80,'#ffb13d');for(const g of G.foes)if(g!==f&&!g.dead&&Dd(g,f)<90+g.r*.5)dmgFoe(g,0,{raw:a*K.nova,dot:1})}}
function aoe(x,y,r,mul,o={}){hitTrees(t=>Dd(t,{x,y})<r+12*t.s,x);for(const f of G.foes){if(f.dead)continue;if(Dd(f,{x,y})<r+f.r*.6)dmgFoe(f,mul,{...o,from:{x,y}})}}
function dmgFoe(f,mul,o={}){if(f.dead)return 0;const F=FOES[f.type];
 let crit=!o.dot&&(o.crit||P.critNext||Math.random()<D.crit);if(crit&&P.critNext)P.critNext=0;
 let a=o.raw!=null?o.raw:D.atk*mul*rand(.92,1.08)*(P.buffs.fury?1.5:1)*(F.boss?1+D.boss:1);const K=D.sk;if(K.execute&&!o.dot&&f.hp<f.max*.3)a*=1+K.execute;if(f.stagT>0)a*=1.5;const nb=S.eq.b==='b6'&&G.sky.d>.38;if(nb&&!o.raw)a*=1.3;if(crit)a*=1.7+(K.critdmg||0);a=Math.max(1,Math.round(a));
 if(f.type!=='dummy')f.hp-=a;f.flash=.1;f.hurt=.28;
 if(!F.boss&&f.type!=='dummy')for(const g of G.foes)if(g!==f&&!g.dead&&g.type!=='dummy'&&Math.abs(g.x-f.x)<320&&Math.abs(g.y-f.y)<200)g.aggro=Math.max(g.aggro||0,4); // gọi đồng bọn
 const from=o.from||P;
 if(o.kb&&!F.boss&&f.type!=='dummy')f.kb=(Math.sign(f.x-from.x)||P.face)*o.kb*8;
 if(o.stun&&!F.boss){f.stun=Math.max(f.stun,o.stun);f.wind=0;f.lunge=0}
 if(o.frz&&!F.boss){f.frz=o.frz;f.wind=0;f.lunge=0}
 if(F.boss&&f.mode!=='idle'&&!(f.stagImm>0)&&f.stagT<=0){f.stag-=a*(o.stagM||1)*.35;if(f.stag<=0){f.stagN=(f.stagN||0)+1;const st=f.phase===3?1.4:1.8;f.stagT=st;f.stagMax=Math.round(F.stag*(f.hpMul||1)*(1+f.stagN));f.stag=f.stagMax;f.mode='wait';f.modeT=st;f.wind=0;G.shake=12;callout('PHÁ GIÁP!','#ffe14d',f.x,f.y-170,1);sfx('brk')}}
 if(f.mode==='idle'&&F.boss)startBoss(f);
 if(o.poison){f.poison=4;f.poisonD=D.atk*o.poison/8;fx('poison',f.x,f.y-30,{d:.7,r:90})}
 if(!o.dot){if(!F.boss||crit)G.hitstop=Math.max(G.hitstop,F.boss?.03:crit?.075:.04);G.shake=Math.max(G.shake,F.boss?(crit?3:1.2):crit?5:2.2);P.rage=Math.min(100,P.rage+(crit?6:3.5));
  itemProc(f,a,crit);if(P.buffs.fury)P.hp=Math.min(D.hp,P.hp+a*.08);if(nb)P.hp=Math.min(D.hp,P.hp+a*.05);G.combo++;G.comboT=2.6;S.best=Math.max(S.best,G.combo);
  fx('hit',f.x+rand(-8,8),f.y-(F.boss?70:f.type==='slime'?16:38),{d:crit?.24:.16,r:crit?110:70,rot:rand(0,6.28)});sparks(f.x,f.y-(F.boss?70:f.type==='slime'?16:34),crit?'#ffd166':'#ffffff',crit?12:6);sfx(crit?'crit':'hit')}
 num(f.x+rand(-12,12),f.y-(F.boss?140:f.type==='slime'?44:78),a,crit?'crit':o.dot?'dot':'n');
 if(f.type==='dummy')questProg('dummy',1);
 if(f.hp<=0)killFoe(f);return a}
function killFoe(f){const F=FOES[f.type];f.dead=1;f.deadT=0;S.kills++;const em=f.elite?3:f.enraged?1.5:1;gainXP(F.xp*em*(F.boss?1:.7)); // quái thường cho ít kinh nghiệm hơn: phải đánh quái lâu hơn
 const gold=Math.round(rand(F.gold[0],F.gold[1])*(1+D.gold)*em);S.gold+=gold;num(f.x,f.y-100,'+'+gold+' vàng','gold');sfx('coin');burst(f.x,f.y,F.boss?70:14);
 rollDrop(f,F);
 if(f.elite){S.ek=(S.ek||0)+1;if(S.ek>=30&&!S.bag.includes('f6'))grantUnique('f','Ba mươi Tinh anh đã ngã xuống dưới chân bạn.')}daily('kill');if(G.sky.d>.38&&f.type!=='dummy'){S.nk=(S.nk||0)+1;if(S.nk>=150&&!S.bag.includes('b6'))grantUnique('b','Đêm Dài đã công nhận bạn.')}
 if(f.type==='slime')questProg('slime',1);if(f.type==='goblin'||f.type==='spear')questProg('goblin',1);if(f.type==='wolf')questProg('wolf',1);if(['spider','skel','cult','golem','swolf','raider','frostm','wisp','starling','meteor','astral','seer','shade','dknight','hexer','eclipse','crab','jelly','merman','siren','shroom','beetle','moth','treant','cloudling','harpy','valkyr','storm','scarab','gearling','sandwraith','sphinx','voidling','echo','voideye','riftbeast'].includes(f.type))questProg(f.type,1);
 if(f.type==='ghost'){S.ev.ghosts++;checkUnlocks();S.pts+=2;if(S.ev.ghosts>=3){secret('Bóng ma lang thang','Ba mảnh linh hồn hợp nhất. +2 điểm chỉ số.');grantTitle('soul');later(3,()=>grantItem(pickOf(3),'Ba linh hồn để lại'))}else secret('Mảnh linh hồn '+S.ev.ghosts+'/3','+2 điểm chỉ số. Hình như còn những bóng ma khác...')}
 if(F.boss)bossKilled(f)}
function cast(i){const p=P;if(p.dead)return;if(p.dodge||p.multi||G.cut||(p.cast&&p.cast.ev&&!p.cast.fired)){p.qSk=(p.qSk||[]).filter(q=>q.i!==i&&G.t-q.t<1.2);p.qSk.push({i,t:G.t});return}const id=skl()[i],sk=SKILLS[id];
 if(p.cd[i]>0){ui.slotFlash(i,'cd');sfx('nope');return}
 if(sk.ult){if(p.rage<100){ui.slotFlash(i,'rage');callout('Thanh Nộ chưa đầy','#ff9a5c');sfx('nope');return}}
 else if(p.mp<sk.mp){ui.slotFlash(i,'mp');callout('Không đủ năng lượng','#7fd3ff');sfx('nope');return}
 if(sk.ult)p.rage=0;else p.mp-=sk.mp;p.cd[i]=sk.cd*(1-D.cdr);p.atk=null;p.buf=0;
 daily('skill');questProg('skill',1);ui.slotPress(i);sfx('cast');
 if(sk.ult){G.cut={t:0,id};sfx('ult');if(MOB){G.shake=Math.max(G.shake,6)}else ui.cutIn(id)}else{callout(sk.n,CLASSES[S.cls].col,p.x,p.y-118);SK[id]()}}
function pose(type,dur,at,ev){P.cast={type,t:0,dur,at,ev,fired:0};P.lock=dur}
const SK={
 shock(){pose('bash',.55,.4,()=>{const bx=P.x+P.face*45;ring(bx,P.y,150,'#cfe3ff');ring(bx,P.y,100,'#ffffff');aoe(bx,P.y,150,1.6,{stun:1.5,kb:30});G.shake=9;dustRing(P.x,P.y);sfx('boom')})},
 aegis(){pose('guard',.5,.22,()=>{P.buffs.aegis=5;ring(P.x,P.y,80,'#ffe48a');sparkRise(P.x,P.y,'#ffe48a',20)})},
 judge(){pose('raise',.75,.2,()=>{const x=P.x+P.face*160,y=P.y;fx('sword',x,y,{d:1.1});tele(x,y,175,.42,()=>{aoe(x,y,175,5,{stun:2,kb:40,stagM:3});G.shake=18;fx('pillar',x,y,{col:'rgba(255,240,170,1)',d:.7,r:70});fx('boom',x,y,{r:175,col:'#ffe48a',d:.6});dustRing(x,y);sfx('boom')},'#ffe48a',1)})},
 rain(){pose('thrust',.45,.2,()=>{for(let k=-3;k<=3;k++)shoot({k:'arrow',mul:.9,pierce:1,spd:820,vy:k*75})})},
 flip(){P.dodge={t:0,dur:.3,vx:-P.face*640,vy:0,flip:1};P.inv=.36;later(.28,()=>{pose('thrust',.5,.05,()=>{for(let i=0;i<3;i++)later(i*.1,()=>shoot({k:'arrow',mul:1.1,spd:880}))})})},
 storm(){pose('thrust',.6,.25,()=>{shoot({k:'storm',mul:5,pierce:99,spd:950,r:42,life:1.3});G.shake=12;sfx('boom')})},
 spin(){P.spin=1.6;P.spinT=0},
 slam(){pose('slam',.62,.33,()=>{G.shake=10;sfx('boom');for(let i=0;i<6;i++){const x=P.x+P.face*(55+i*62),y=P.y;later(i*.06,()=>{aoe(x,y,58,1.4,{kb:22});fx('crack',x,y,{d:.9,r:60});dustRing(x,y)})}})},
 fury(){pose('raise',.55,.22,()=>{P.buffs.fury=10;ring(P.x,P.y,130,'#ff5a3a');fx('boom',P.x,P.y,{r:110,col:'#ff5a3a',d:.5});sparkRise(P.x,P.y,'#ff7b4a',40);G.shake=10;sfx('boom')})},
 dash(){P.inv=.42;P.dodge={t:0,dur:.24,vx:P.face*1250,vy:(P.aimT>0?P.aimY||0:0)*700,dash:new Set()}},
 venom(){pose('thrust',.42,.15,()=>{for(let k=-1;k<=1;k++)shoot({k:'knife',mul:.8,spd:760,vy:k*70,poison:1.5,spin:1})})},
 thousand(){P.multi={n:12,t:.05};P.inv=3},
 fireball(){pose('thrust',.48,.22,()=>shoot({k:'fire',mul:2.2,spd:540,r:18,explode:{r:100,mul:1},life:1.1}))},
 frost(){pose('slam',.58,.3,()=>{aoe(P.x,P.y,160,1.2,{frz:2.2});fx('ice',P.x,P.y,{d:1.1,r:160});ring(P.x,P.y,160,'#bfe8ff');G.shake=7;sfx('boom')})},
 meteor(){pose('raise',.85,.2,()=>{const tg=G.foes.filter(f=>!f.dead&&f.type!=='dummy'&&Math.abs(f.x-P.x)<620);for(let i=0;i<7;i++){const f=tg.length?tg[i%tg.length]:null;const x=f?f.x+rand(-30,30):P.x+P.face*rand(90,520),y=f?f.y:rand(TOP+20,BOT-20);
  later(i*.26,()=>tele(x,y,95,.55,()=>{aoe(x,y,95,2.4,{kb:30});G.shake=8;fx('boom',x,y,{r:95,col:'#ff8a3d',d:.55});dustRing(x,y);sfx('boom')},'#ff7b29',1,'meteor'))}})},
 holy(){pose('raise',.6,.25,()=>{const h=Math.round(D.hp*.3);P.hp=Math.min(D.hp,P.hp+h);num(P.x,P.y-96,'+'+h,'heal');aoe(P.x,P.y,140,1.3,{kb:16});fx('pillar',P.x,P.y,{col:'rgba(255,240,170,1)',d:.8,r:56});ring(P.x,P.y,140,'#ffe48a');sparkRise(P.x,P.y,'#ffe48a',30);sfx('heal')})},
 hammer(){pose('thrust',.42,.16,()=>shoot({k:'cross',mul:1.4,spd:660,pierce:99,ret:1,life:1.5,r:20,spin:1}))},
 iai(){P.inv=.5;P.dodge={t:0,dur:.22,vx:P.face*1500,vy:(P.aimT>0?P.aimY||0:0)*800,dash:new Set(),mul:1.2,iai:1,x0:P.x};sfx('dodge')},
 wave(){pose('thrust',.55,.16,()=>{for(let i=0;i<3;i++)later(i*.12,()=>{shoot({k:'wave',mul:1.5,pierce:99,spd:900,r:34,life:.75});sfx('swing')})})},
 heaven(){pose('raise',.8,.2,()=>{const tg=G.foes.filter(f=>!f.dead&&f.type!=='dummy'&&Math.abs(f.x-P.x)<640);for(let i=0;i<18;i++){const f=tg.length?tg[i%tg.length]:null;const x=f?f.x+rand(-40,40):P.x+P.face*rand(60,520),y=f?f.y+rand(-14,14):rand(TOP+20,BOT-20);
  later(i*.08,()=>{fx('fsw',x,y,{d:.55});later(.18,()=>{aoe(x,y,62,1.6,{kb:10});sparks(x,y-30,'#ffc0d4',8);G.shake=Math.max(G.shake,5);sfx('hit')})})}sfx('boom')})},
 bone(){pose('thrust',.45,.2,()=>shoot({k:'bone',mul:2,pierce:99,spd:900,r:16,life:1}))},
 drain(){pose('raise',.6,.25,()=>{const R=170;let n=0;for(const f of G.foes){if(f.dead||Dd(f,P)>R+f.r*.6)continue;n+=dmgFoe(f,1.4,{kb:-6})||0;for(let i=0;i<6;i++)part({x:f.x+rand(-10,10),y:f.y,z:-40,vx:(P.x-f.x)*1.7,vy:(P.y-f.y)*1.7,d:.55,s:rand(3,6),col:'#8dff6a',add:1})}
  ring(P.x,P.y,R,'#8dff6a');sparkRise(P.x,P.y,'#8dff6a',18);const h=Math.round(Math.min(D.hp*.25,n*.35));if(h>0){P.hp=Math.min(D.hp,P.hp+h);num(P.x,P.y-96,'+'+h,'heal')}sfx('heal')})},
 reaper(){pose('slam',.75,.3,()=>{fx('scythe',P.x,P.y,{d:.55,face:P.face,r:230});aoe(P.x+P.face*50,P.y,220,3,{kb:40});G.shake=14;sfx('boom');
  later(.25,()=>{fx('scythe',P.x,P.y,{d:.55,face:-P.face,r:250});aoe(P.x,P.y,240,3,{kb:40,stun:1});const h=Math.round(D.hp*.15);P.hp=Math.min(D.hp,P.hp+h);num(P.x,P.y-96,'+'+h,'heal');sparkRise(P.x,P.y,'#8dff6a',30);G.shake=12;sfx('boom')})})},
 leap(){P.inv=.6;pose('slam',.62,.33,()=>{const x=P.x+P.face*20;aoe(x,P.y,130,2.2,{stun:1,kb:26});ring(x,P.y,130,'#ffb07a');fx('crack',x,P.y,{d:.9,r:90});dustRing(x,P.y);for(let i=0;i<18;i++){const a=i/18*6.28;part({x,y:P.y,z:-10,vx:Math.cos(a)*rand(200,320),vy:Math.sin(a)*rand(60,110),vz:-rand(40,120),d:.5,s:rand(5,9),col:i%2?'#ff7a1a':'#ffd04a',add:1})}G.shake=12;sfx('boom')});for(let i=0;i<6;i++)later(.06+i*.04,()=>{P.x+=P.face*30})},
 breath(){pose('thrust',.95,.15,()=>{for(let i=0;i<7;i++)later(i*.1,()=>{for(const f of G.foes){if(f.dead)continue;const dx=(f.x-P.x)*P.face;if(dx>0&&dx<270&&Math.abs(f.y-P.y)<36+dx*.35)dmgFoe(f,.45,{kb:4})}
  for(let k=0;k<12;k++)part({x:P.x+P.face*34,y:P.y+rand(-6,6),z:-40,vx:P.face*rand(380,640),vy:rand(-110,110),vz:rand(-30,20),d:rand(.35,.55),s:rand(7,13),col:['#fff3b0','#ffd04a','#ff7a1a','#ff4a1a'][k%4],add:1});if(i%2===0)sfx('swing')})})},
 dragon(){pose('thrust',.7,.3,()=>{shoot({k:'dragon',mul:4.5,pierce:99,spd:620,r:52,life:1.6,poison:1.2});G.shake=14;sfx('boom')})},
 angel(){pose('raise',.65,.22,()=>{P.buffs.angel=8;G.angelT=0;fx('pillar',P.x,P.y,{col:'rgba(255,250,220,1)',d:.9,r:80});sparkRise(P.x,P.y,'#fff1c1',40);sfx('heal')})}
};
function startDodge(mx,my){const p=P;if(p.dodgeCd>0||p.dodge||p.dead||p.multi)return;if(p.cast&&p.cast.ev&&!p.cast.fired){p.cast.fired=1;try{p.cast.ev()}catch(e){}}let vx=mx,vy=my;if(Math.hypot(vx,vy)<.2){vx=p.face;vy=0}const l=Math.hypot(vx,vy);vx/=l;vy/=l;
 p.dodge={t:0,dur:.32,vx:vx*640,vy:vy*640*.7};if(Math.abs(vx)>.2)p.face=Math.sign(vx);p.inv=.36;p.perfect=.2;p.dodgeCd=.7;p.atk=null;p.cast=null;p.lock=0;p.buf=0;sfx('dodge');if(D.sk.swift)p.swiftT=2;if(D.sk.burst){ring(p.x,p.y,90,'#9be7ff');for(const f of G.foes)if(!f.dead&&Dd(f,p)<100+f.r*.5)dmgFoe(f,0,{raw:D.atk*D.sk.burst,dot:1})}ui.slotPress('dodge')}
function drink(){const p=P;if(p.dead||p.potCd>0)return;if(S.pot<=0){callout('Hết Bình Máu','#ff8a8a');sfx('nope');return}if(p.hp>=D.hp){callout('Máu đang đầy','#9be7a0');return}
 S.pot--;p.potCd=1;G.usedPot=1;const h=Math.round(D.hp*.4);p.hp=Math.min(D.hp,p.hp+h);num(p.x,p.y-96,'+'+h,'heal');sparkRise(p.x,p.y,'#7dff9a',24);sfx('heal');ui.slotPress('pot')}
function hurtP(dmg,src){const p=P;if(p.dead)return;if(src&&src.type&&FOES[src.type]){if(FOES[src.type].boss)dmg*=bossDmgMul(src.type);else dmg*=FOE_DMM}
 if(p.inv<=0&&D.sk.evade&&Math.random()<Math.min(.4,D.sk.evade)){p.inv=.25;callout('ẢO ẢNH','#c9b7ff',p.x,p.y-110);sparkRise(p.x,p.y,'#c9b7ff',8);return}
 if(p.inv>0){if(p.perfect>0){p.perfect=0;p.critNext=1;callout('NÉ HOÀN HẢO!','#9be7ff',p.x,p.y-120);daily('pdodge');sfx('perfect');ring(p.x,p.y,90,'#9be7ff');sparkRise(p.x,p.y,'#9be7ff',16)}return}
 let a=dmg*(1-D.def)*(p.buffs.aegis?.5:1);if(D.sk.stand&&p.hp<D.hp*.3)a*=1-Math.min(.6,D.sk.stand);a=Math.max(1,Math.round(a*rand(.9,1.1)));if(p.shield>0){const b=Math.min(p.shield,a);p.shield-=b;a-=b;sparks(p.x,p.y-40,'#bff4ff',5);if(!a){num(p.x,p.y-86,'Chặn','dot');return}}p.hp-=a;if(D.sk.thorns&&src&&!src.dead&&src.hp!=null)dmgFoe(src,0,{raw:a*D.sk.thorns,dot:1});p.hurt=.3;num(p.x,p.y-86,a,'hurt');G.shake=Math.max(G.shake,6);sfx('hurt');sparks(p.x,p.y-30,'#ff6a6a',6);
 if(p.buffs.aegis&&src&&!src.dead&&src.hp!=null)dmgFoe(src,0,{raw:a*.4,dot:1});
 G.combo=0;if(p.atk&&a>D.hp*.08){p.atk=null;p.lock=.15}
 if(p.hp<=0){p.hp=0;p.dead=.001;p.atk=null;p.cast=null;p.dodge=null;p.multi=null;p.spin=0;sfx('die')}}

// ================= CẬP NHẬT NGƯỜI CHƠI =================
function pu(dt){const p=P;
 for(let i=0;i<3;i++)if(p.cd[i]>0)p.cd[i]-=dt;
 for(const k of ['lock','comboT','inv','dodgeCd','perfect','hurt','potCd','swiftT','aimT','chillT','rootT'])if(p[k]>0)p[k]-=dt;if(!p.dead){if(D.sk.regen&&p.hp<D.hp)p.hp=Math.min(D.hp,p.hp+D.hp*D.sk.regen*dt);if(D.sk.shield){p.shT=(p.shT||0)-dt;if(p.shT<=0){p.shT=12;p.shield=Math.round(D.hp*D.sk.shield)}}}
 for(const k in p.buffs){p.buffs[k]-=dt;if(p.buffs[k]<=0)delete p.buffs[k]}
 if(p.dead){p.dead+=dt;return}
 p.mp=Math.min(D.mp,p.mp+D.mpr*dt);
 if(p.buffs.angel){p.hp=Math.min(D.hp,p.hp+D.hp*.04*dt);G.angelT-=dt;if(G.angelT<=0){G.angelT=.5;aoe(p.x,p.y,155,.8,{kb:6});sparkRise(p.x,p.y,'#fff1c1',6)}}
 if(p.atk){p.atk.t+=dt;if(!p.atk.done&&p.atk.t>=p.atk.dur*.42){p.atk.done=1;resolveAtk(p.atk.step)}if(p.atk.t>=p.atk.dur){p.atk=null;if(p.buf){p.buf=0;startAtk()}}}
 if(p.cast){p.cast.t+=dt;if(p.cast.ev&&!p.cast.fired&&p.cast.t>=p.cast.at){p.cast.fired=1;p.cast.ev()}if(p.cast&&p.cast.t>=p.cast.dur)p.cast=null}
 if(p.dodge){const d=p.dodge;d.t+=dt;const k=1-d.t/d.dur;p.x+=d.vx*dt*(.35+k);p.y+=d.vy*dt*(.35+k);if(Math.random()<.7)afterimage();
  if(d.dash){const wf=d.wf||(d.wf=typeof wReachF==='function'?wReachF():1);for(const f of G.foes)if(!f.dead&&!d.dash.has(f)&&Math.abs(f.x-p.x)<34*wf+f.r*.5&&Math.abs(f.y-p.y)<36){d.dash.add(f);dmgFoe(f,d.mul||1.8,{crit:1,kb:8});fx('slashx',f.x,f.y,{d:.3})}}
  if(d.t>=d.dur){if(d.iai){const hs=[...d.dash];fx('iai',d.x0,p.y,{x2:p.x,d:.45});later(.2,()=>{for(const f of hs)if(!f.dead){dmgFoe(f,2.6,{crit:1,kb:26});fx('slashx',f.x,f.y,{d:.35})}if(hs.length){G.shake=Math.max(G.shake,9);sfx('crit')}})}p.dodge=null}}
 if(p.spin>0){p.spin-=dt;p.spinA+=dt*24;p.spinT-=dt;if(p.spinT<=0){p.spinT=.15;aoe(p.x,p.y,108*(typeof wReachF==='function'?wReachF():1),.55,{kb:8});sfx('swing')}}
 if(p.multi){p.multi.t-=dt;if(p.multi.t<=0){p.multi.t=.11;const tg=G.foes.filter(f=>!f.dead&&f.type!=='dummy'&&Dd(f,p)<420);
  if(tg.length){const f=tg[Math.floor(Math.random()*tg.length)];afterimage();p.x=f.x+(Math.random()<.5?-1:1)*(36+f.r*.5);p.y=clamp(f.y+rand(-8,8),TOP,BOT);p.face=Math.sign(f.x-p.x)||1;dmgFoe(f,.9,{crit:1,kb:3});fx('slashx',f.x,f.y,{d:.28})}
  else{afterimage();fx('slashx',p.x+p.face*40,p.y,{d:.28})}
  if(--p.multi.n<=0){p.multi=null;p.inv=.35;ring(p.x,p.y,120,'#c59bff')}}}
 let mx=(held('right')?1:0)-(held('left')?1:0)+touch.mx,my=(held('down')?1:0)-(held('up')?1:0)+touch.my;const l=Math.hypot(mx,my);if(l>1){mx/=l;my/=l}
 const busy=p.dodge||p.multi||(p.lock>0&&!(p.spin>0));
 if(!busy){const sp=215*D.spd*(p.buffs.fury?1.1:1)*(p.swiftT>0?1+(D.sk.swift||0):1)*(p.spin>0?.65:1)*(p.chillT>0?.6:1)*(p.rootT>0?0:1);p.x+=mx*sp*dt;p.y+=my*sp*.68*dt;if(Math.abs(mx)>.15)p.face=Math.sign(mx)}
 p.mv=!busy&&l>.15;if(p.mv){p.walk+=dt;p.dustT-=dt;if(p.dustT<=0){p.dustT=.2;dust(p.x-p.face*8,p.y)}}
 p.x=clamp(p.x,30,WORLD-30);if(G.arena)p.x=clamp(p.x,ARENA[0]+24,ARENA[1]-24);
 if(!bossDone()&&p.x>GATE_X-95){p.x=GATE_X-95;if(G.t>G.sealMsg){G.sealMsg=G.t+3;callout(REG.gateN+' đang bị phong ấn...','#c9b8ff')}}
 p.y=clamp(p.y,TOP,BOT);
 if(tap('atk')){if(!p.atk&&p.lock<=0&&!p.dodge&&!p.multi&&!(p.spin>0))startAtk();else if(p.atk&&p.atk.t>p.atk.dur*.35)p.buf=1}
 for(let i=0;i<3;i++)if(tap('s'+i))cast(i);
 if(p.qSk&&p.qSk.length&&!p.dodge&&!p.multi&&!(p.cast&&p.cast.ev&&!p.cast.fired)){const q=p.qSk.shift();if(G.t-q.t<1.2)cast(q.i)}
 if(tap('dodge'))startDodge(mx,my);
 if(tap('pot'))drink();
}

// ================= CẬP NHẬT QUÁI =================
const WIND={scarab:.6,gearling:.45,sandwraith:.7,sphinx:.6,voidling:.5,echo:.4,voideye:.75,riftbeast:.55,cloudling:.5,harpy:.55,valkyr:.42,storm:.75,shroom:.55,beetle:.5,moth:.7,treant:.8,crab:.5,jelly:.9,merman:.45,siren:.7,shade:.5,dknight:.5,hexer:.7,eclipse:.9,starling:.5,meteor:.85,astral:.42,seer:.7,swolf:.55,raider:.4,frostm:.7,wisp:.9,slime:.55,goblin:.45,spear:.55,wolf:.6,spider:.6,skel:.45,cult:.7,golem:.85};
function fu(f,dt){const F=FOES[f.type];
 if(f.dead){f.deadT+=dt;return}
 for(const k of ['flash','hurt','acd','atkT','stagT','dodgeCd'])if(f[k]>0)f[k]-=dt;
 if(f.poison>0){f.poison-=dt;f.pt=(f.pt||0)-dt;if(f.pt<=0){f.pt=.5;part({x:f.x+rand(-8,8),y:f.y,z:-40,vz:-40,d:.6,s:4,col:'#7ed957',add:1});dmgFoe(f,0,{dot:1,raw:f.poisonD})}if(f.dead)return}
 if(f.kb){f.x+=f.kb*dt;f.kb*=Math.pow(.002,dt);if(Math.abs(f.kb)<6)f.kb=0}
 if(f.type==='dummy')return;
 if(f.frz>0){f.frz-=dt;return}
 if(f.stun>0){f.stun-=dt;return}
 if(F.boss)return bossU(f,F,dt);
 if(f.type==='ghost'){f.life-=dt;const dx=f.x-P.x;const s=Math.abs(dx)<320?1:.25;f.x+=Math.sign(dx||1)*F.spd*s*dt;f.y+=Math.sin(G.t*2+f.home)*60*dt;f.face=Math.sign(dx)||1;f.x=clamp(f.x,VEND+60,ARENA[0]-60);f.y=clamp(f.y,TOP,BOT);if(Math.random()<.3)part({x:f.x,y:f.y,z:-26,vx:rand(-20,20),vz:-20,d:.6,s:4,col:'rgba(160,220,255,.6)',add:1});if(f.life<=0){f.dead=1;f.deadT=0;f.esc=1;callout('Bóng ma đã biến mất...','#9be7ff',f.x,f.y-60)}return}
 const dx=P.x-f.x,dy=P.y-f.y;
 if(!P.dead&&(Math.abs(dx)<360&&Math.abs(dy)<160||f.hurt>0))f.aggro=4;else f.aggro-=dt;
 if(f.wind>0){f.wind-=dt;if(f.wind<=0)foeStrike(f,F);return}
 if(f.lunge>0){f.lunge-=dt;f.x+=f.lvx*dt;f.y+=f.lvy*dt;f.walk+=dt;if(f.type==='slime')f.air=Math.sin((1-f.lunge/.45)*Math.PI)*34;
  if(!f.lhit&&Math.abs(P.x-f.x)<f.r+18&&Math.abs(P.y-f.y)<30){f.lhit=1;hurtP(F.dmg*(f.elite?1.5:1),f)}if(f.lunge<=0)f.air=0;f.x=clamp(f.x,VEND+30,ARENA[0]+300);return}
 f.mv=0;let tx,ty,sp=F.spd;
 // né đòn: thấy người chơi vung vũ khí/ra chiêu ngay trước mặt thì nhảy lùi
 const pa=P.atk||P.cast;if(pa&&f.lastPA!==pa){f.lastPA=pa;if(!(f.dodgeCd>0)&&f.aggro>0&&(f.x-P.x)*P.face>0&&Math.abs(f.x-P.x)<170&&Math.abs(dy)<45&&Math.random()<(f.elite?.45:.25)){f.kb=Math.sign(f.x-P.x)*560;f.dodgeCd=3;f.wind=0;dust(f.x,f.y);callout('Né!','#c8d6e8',f.x,f.y-70)}}
 if(f.aggro>0&&!P.dead){if(f.flank==null){f.flank=Math.random()<.4?(Math.random()<.5?1:-1):0;f.lane=rand(-12,12)}
  let side=-Math.sign(dx||1);if(f.flank&&!F.ranged&&Math.abs(dx)<F.rng*2.5)side=f.flank;      // bọc hai bên, không xếp hàng một phía
  if(F.ranged&&Math.abs(dx)<F.rng*.45){side=-Math.sign(dx||1);sp*=1.1}                       // quái tầm xa giữ khoảng cách
  tx=P.x+side*F.rng*(F.ranged?.75:.7);ty=P.y+(f.lane||0);sp*=1.15;f.face=Math.sign(dx)||f.face;
  if(f.acd<=0&&Math.abs(dx)<F.rng+12&&Math.abs(dy)<(F.ranged?140:26)){f.wind=WIND[f.type]||.5;f.acd=F.cd*rand(.85,1.25);return}}
 else{f.wt=(f.wt||0)-dt;if(f.wt<=0){f.wt=rand(1.5,3.5);f.wx=f.home+rand(-140,140);f.wy=rand(TOP+10,BOT-10)}tx=f.wx;ty=f.wy;sp*=.4}
 if(f.type==='slime'){f.hop=(f.hop+dt*1.6)%1;sp*=Math.max(0,Math.sin(f.hop*Math.PI))*1.6}
 const ex=tx-f.x,ey=ty-f.y;if(Math.abs(ex)>6){f.x+=Math.sign(ex)*sp*dt;f.mv=1;if(f.aggro<=0)f.face=Math.sign(ex)}if(Math.abs(ey)>5){f.y+=Math.sign(ey)*sp*.6*dt;f.mv=1}
 if(f.mv)f.walk+=dt;
 f.x=clamp(f.x,VEND+30,ARENA[0]+300);f.y=clamp(f.y,TOP,BOT)}
function foeStrike(f,F){f.atkT=.25;const dx=(P.x-f.x)*f.face;
 if(foeStrike3(f,F)||foeStrike4(f,F)||foeStrike5(f,F)||foeStrike6(f,F)||foeStrike7(f,F)||foeStrike8(f,F)||foeStrike9(f,F)||foeStrike10(f,F))return;
 if(f.type==='slime'||f.type==='wolf'||f.type==='spider'){const t=f.type==='slime'?.45:.36;f.lunge=t;f.lhit=0;const ang=Math.atan2(P.y-f.y,P.x-f.x);const v=f.type==='slime'?300:f.type==='spider'?620:560;f.lvx=Math.cos(ang)*v;f.lvy=Math.sin(ang)*v*.6;return}
 if(f.type==='cult'){const a=Math.atan2(P.y-f.y,P.x-f.x),v=380;G.proj.push({k:'ember',x:f.x+f.face*22,y:f.y,z:-52,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:12,life:2.4,max:2.4,a:0,hostile:1,dmg:F.dmg*(f.elite?1.5:1),src:f,hits:new Set(),mul:0});sfx('cast');return}
 if(f.type==='golem'){const x=f.x+f.face*70,y=f.y,dm=F.dmg*(f.elite?1.5:1);tele(x,y,95,.3,()=>{if(Dd(P,{x,y})<100)hurtP(dm,f);G.shake=Math.max(G.shake,8);dustRing(x,y);ring(x,y,95,'#ff8a3a');sfx('boom')});return}
 if(dx>-12&&dx<F.rng+18&&Math.abs(P.y-f.y)<30)hurtP(F.dmg*(f.elite?1.5:1),f);if(f.type==='spear')fx('thrust',f.x+f.face*50,f.y,{d:.2,face:f.face})}
// ---- Trùm ----
// trùm càng ở vùng sau càng trâu: vùng 1 ×1,5 máu ... vùng 10 ×10 máu; sát thương ×1,2 ... ×2,4
function bossIdx(t){const i=typeof REGIONS!=='undefined'?REGIONS.findIndex(r=>r.boss===t):-1;return i<0?0:i}
function bossHpMul(t){return 1.5+bossIdx(t)*8.5/9}
function bossDmgMul(t){return 1.2*(1+bossIdx(t)/9)}
function bossHpUp(f){if(f.hpUp||!FOES[f.type].boss||f.hb)return;f.hpUp=1;const m=bossHpMul(f.type);f.hpMul=m;f.max=Math.round(f.max*m);f.hp=Math.round(f.hp*m);f.stag=Math.round(FOES[f.type].stag*m)}
function startBoss(f){if(f.mode!=='idle')return;bossHpUp(f);if(G.sky.d>.38&&!f.enraged){f.enraged=1;f.max=f.hp=Math.round(f.max*1.5);callout('TRÙM CUỒNG BẠO!','#ff4d4d',f.x,f.y-200,1)}G.arena=1;G.bossStart=G.t;f.mode='intro';f.modeT=2;G.boss=f;G.usedPot=0;G.shake=16;sfx('roar');ui.bossIntro(f)}
function bossU(f,F,dt){
 if(f.mode==='idle'){f.walk=0;if(!P.dead&&P.x>ARENA[0]+90)startBoss(f);return}
 if(f.mode==='intro'){f.modeT-=dt;f.face=Math.sign(P.x-f.x)||-1;if(Math.random()<.4)dust(f.x+rand(-50,50),f.y);if(f.modeT<=0){f.mode='chase';f.modeT=2.4}return}
 if(f.breathT>0)f.breathT-=dt;f.phase=f.hp<f.max*.35?3:f.hp<f.max*.7?2:1;const sp=F.spd*1.3*(f.phase===3?1.35:1);if(f.leapCd>0)f.leapCd-=dt;
 if(f.stagImm>0)f.stagImm-=dt;
 if(f.stagT>0){if(f.stagT<=dt*1.5&&!f.stagCt){f.stagCt=1;bossCounter(f,F)}return}f.stagCt=0;
 f.modeT-=dt;
 if(f.wind>0){f.wind-=dt;if(f.wind<=0){f.atkT=.3;const dx=(P.x-f.x)*f.face;if(dx>-20&&dx<F.rng+44&&Math.abs(P.y-f.y)<48)hurtP(F.dmg*(f.enraged?1.3:1),f);G.shake=7;dust(f.x+f.face*80,f.y)}return}
 f.mv=0;
 if(f.mode==='chase'){if(P.dead)return;const dx=P.x-f.x,dy=P.y-f.y;f.face=Math.sign(dx)||f.face;if(Math.abs(dx)>F.rng*.8){f.x+=Math.sign(dx)*sp*dt;f.mv=1;f.walk+=dt}if(Math.abs(dy)>8){f.y+=Math.sign(dy)*sp*.6*dt;f.mv=1}
  if(f.acd<=0&&Math.abs(dx)<F.rng+34&&Math.abs(dy)<46){f.wind=.6/(f.phase===3?1.3:1);f.acd=F.cd*(f.phase===3?.7:f.phase===2?.85:1)}
  if(Math.abs(dx)>300)f.farT=(f.farT||0)+dt;else f.farT=0;
  if(f.farT>1.3&&!(f.leapCd>0)){f.farT=0;f.leapCd=f.phase===3?4:6;bossLeap(f,F);return}
  if(f.modeT<=0)bossMove(f,F)}
 else if(f.mode==='leap'){const k=Math.min(1,1-f.modeT/f.lt);f.x=f.lx0+(f.lx1-f.lx0)*k;f.y=f.ly0+(f.ly1-f.ly0)*k;f.air=Math.sin(k*Math.PI)*170;f.mv=1;f.walk+=dt;
  if(f.modeT<=0){f.air=0;f.mode='wait';f.modeT=.7;f.atkT=.6}}
 else if(f.mode==='charge'){if(f.cwind>0){f.cwind-=dt;f.y+=(f.ty-f.y)*Math.min(1,dt*5);return}
  f.x+=f.face*640*dt;f.walk+=dt*2;f.mv=1;if(Math.random()<.8)dust(f.x-f.face*50,f.y);
  if(!f.chit&&Math.abs(P.x-f.x)<f.r+14&&Math.abs(P.y-f.y)<46){f.chit=1;hurtP(F.dmg*(f.enraged?1.3:1)*1.5,f)}
  if(f.x<ARENA[0]+80||f.x>ARENA[1]-80||f.modeT<=0){f.x=clamp(f.x,ARENA[0]+80,ARENA[1]-80);f.mode='wait';f.modeT=1;G.shake=13;sfx('boom');dustRing(f.x+f.face*60,f.y);ring(f.x+f.face*60,f.y,90,'#d9a066')}}
 else if(f.mode==='wait'){if(!(f.atkT>0)&&!(f.breathT>0)&&!P.dead){const dx=P.x-f.x,dy=P.y-f.y;f.face=Math.sign(dx)||f.face;if(Math.abs(dx)>F.rng*.8){f.x+=Math.sign(dx)*sp*.5*dt;f.mv=1;f.walk+=dt*.6}if(Math.abs(dy)>8)f.y+=Math.sign(dy)*sp*.3*dt}
  if(f.modeT<=0){f.mode='chase';f.modeT=rand(1.5,2.6)/(f.phase===3?1.4:f.phase===2?1.15:1)}}
 f.x=clamp(f.x,ARENA[0]+70,ARENA[1]-70);f.y=clamp(f.y,TOP+10,BOT-10)}
// người chơi đứng xa bắn: trùm nhảy vọt tới chỗ người chơi, đáp xuống gây sát thương vùng
function bossLeap(f,F){const tx=clamp(P.x-Math.sign(P.x-f.x)*30,ARENA[0]+80,ARENA[1]-80),ty=clamp(P.y,TOP+10,BOT-10),dur=.85;f.mode='leap';f.lt=f.modeT=dur;f.lx0=f.x;f.ly0=f.y;f.lx1=tx;f.ly1=ty;f.face=Math.sign(tx-f.x)||f.face;f.wind=0;
 callout('Nhảy vồ!','#ff8a5c',f.x,f.y-170);sfx('roar');dustRing(f.x,f.y);const dm=F.dmg*(f.enraged?1.3:1)*1.15;
 tele(tx,ty,140,dur,()=>{if(Dd(P,{x:tx,y:ty})<145)hurtP(dm,f);G.shake=15;ring(tx,ty,140,'#ff8a5c');dustRing(tx,ty);fx('crack',tx,ty,{d:.8,r:90});sfx('boom')})}
// hết choáng: trùm gầm phản đòn quanh mình, rồi miễn choáng một lúc (không bị khoá liên tục)
function bossCounter(f,F){f.stagImm=f.phase===3?14:12;f.mode='wait';f.modeT=.9;f.atkT=.9;const bx=f.x,by=f.y,r=200;callout('PHẢN KÍCH!','#ff6a4a',f.x,f.y-170,1);sfx('roar');
 tele(bx,by,r,.55,()=>{if(Dd(P,{x:bx,y:by})<r+5){hurtP(F.dmg*(f.enraged?1.3:1)*1.1,f);if(typeof push==='function')push((Math.sign(P.x-bx)||1)*160)}G.shake=14;ring(bx,by,r,'#ff6a4a');ring(bx,by,r*.65,'#ffd0a0');dustRing(bx,by);sfx('boom')})}
function bossMove(f,F){const ph=f.phase;const list=f.type==='devourer'?(ph===1?['breath','spikes','charge','summon','stomp']:ph===2?['spikes','breath','summon','charge','breath','spikes','stomp']:['breath','spikes','breath','summon','spikes','charge','breath','stomp']):f.type==='chronos'?(ph===1?['spikes','charge','breath','stomp','summon']:ph===2?['breath','spikes','charge','summon','spikes','stomp']:['spikes','breath','spikes','charge','summon','breath','stomp']):f.type==='seraph'?(ph===1?['breath','spikes','charge','stomp','summon']:ph===2?['spikes','breath','charge','summon','breath','stomp']:['breath','spikes','breath','charge','spikes','summon','stomp','breath']):f.type==='rootlord'?(ph===1?['spikes','breath','charge','stomp','summon']:ph===2?['breath','spikes','summon','charge','spikes','stomp']:['spikes','breath','spikes','summon','breath','charge','stomp','spikes']):f.type==='abyss'?(ph===1?['spikes','breath','charge','stomp','summon']:ph===2?['spikes','breath','summon','charge','spikes','stomp']:['breath','spikes','spikes','summon','breath','charge','stomp']):f.type==='nightking'?(ph===1?['breath','charge','spikes','stomp','summon']:ph===2?['spikes','breath','charge','summon','breath','stomp']:['breath','spikes','breath','charge','summon','spikes','stomp']):f.type==='warden'?(ph===1?['breath','charge','spikes','stomp']:ph===2?['breath','spikes','charge','summon','stomp']:['spikes','breath','charge','spikes','summon','breath']):f.type==='yeti'?(ph===1?['charge','breath','stomp','spikes']:ph===2?['charge','breath','spikes','stomp','summon']:['breath','charge','spikes','stomp','breath','summon']):f.type==='salam'?(ph===1?['charge','breath','stomp']:ph===2?['charge','breath','spikes','stomp','summon']:['breath','charge','spikes','breath','summon','stomp']):ph===1?['charge','stomp']:ph===2?['charge','stomp','spikes','summon']:['charge','spikes','stomp','charge','summon'];f.mi=(f.mi||0)+1;const m=list[f.mi%list.length];
 if(m==='charge'){f.mode='charge';f.cwind=.9;f.ty=P.y;f.face=Math.sign(P.x-f.x)||-1;f.chit=0;f.modeT=3}
 else if(m==='stomp'){f.mode='wait';f.modeT=1.5;f.atkT=1;const bx=f.x,by=f.y;tele(bx,by,210,1,()=>{if(Dd(P,{x:bx,y:by})<215)hurtP(F.dmg*(f.enraged?1.3:1)*1.25,f);G.shake=14;ring(bx,by,210,'#d9a066');dustRing(bx,by);sfx('boom')})}
 else if(m==='spikes'){f.mode='wait';f.modeT=1.9;const n=ph===3?10:7;const ICE=f.type==='yeti',STAR=f.type==='warden',NT=f.type==='nightking',SEA=f.type==='abyss',RT=f.type==='rootlord',SR=f.type==='seraph',CH=f.type==='chronos',DV=f.type==='devourer';callout(DV?'Mảnh vỡ thế giới!':CH?'Kim giờ rơi!':SR?'Sét giáng!':RT?'Rễ đâm lên!':SEA?'Xúc tu trồi lên!':NT?'Mưa bóng tối!':STAR?'Mưa sao băng!':ICE?'Mưa băng nhọn!':f.type==='salam'?'Mưa dung nham!':'Mưa gai sắt!','#ff8a5c',f.x,f.y-170);for(let i=0;i<n;i++){const x=i<2?P.x+rand(-24,24):rand(ARENA[0]+60,ARENA[1]-60),y=i<2?clamp(P.y+rand(-10,10),TOP,BOT):rand(TOP+10,BOT-10);
  later(i*.07,()=>{G.proj.push({k:'spikeArc',x:f.x,y:f.y,sx:f.x,sy:f.y,tx:x,ty:y,t:0,dur:1,life:1,deco:1,lava:f.type==='salam',ice:ICE,star:STAR,night:NT,sea:SEA,root:RT,sky:SR,clock:CH,void:DV});tele(x,y,58,1,()=>{if(Dd(P,{x,y})<62)hurtP(F.dmg*(f.enraged?1.3:1)*.9,f);if(DV){fx('boom',x,y,{r:62,col:'#8a4aff',d:.45});if(Dd(P,{x,y})<62){P.mp=Math.max(0,P.mp-D.mp*.08)}for(let k=0;k<6;k++)part({x,y,z:-20,vx:rand(-140,140),vz:-rand(60,200),d:.5,s:rand(3,6),col:Math.random()<.5?'#c8a0ff':'#ffd27a',add:1})}else if(CH){fx('boom',x,y,{r:62,col:'#e0b050',d:.45});if(Dd(P,{x,y})<62)chill(1.8,'Thời gian chậm lại!','#ffd27a')}else if(SR){fx('boom',x,y,{r:62,col:'#ffe08a',d:.4});if(Dd(P,{x,y})<62)root(.45,'Bị điện giật!');for(let k=0;k<6;k++)part({x,y,z:-20,vx:rand(-140,140),vz:-rand(60,200),d:.4,s:rand(2,5),col:'#fff6c0',add:1})}else if(RT){fx('boom',x,y,{r:62,col:'#9a6a3a',d:.45});if(Dd(P,{x,y})<62)root(.6,'Bị rễ quấn!');for(let k=0;k<6;k++)part({x,y,z:-20,vx:rand(-120,120),vz:-rand(60,180),d:.5,s:rand(3,6),col:'#c8ff8a',add:1})}else if(SEA){fx('boom',x,y,{r:62,col:'#3ad0d0',d:.45});for(let k=0;k<6;k++)part({x,y,z:-20,vx:rand(-120,120),vz:-rand(60,180),d:.5,s:rand(3,6),col:'#c8ffff',add:1})}else if(NT){fx('boom',x,y,{r:62,col:'#8a3ab0',d:.45});if(Dd(P,{x,y})<62)root(.6)}else if(STAR){fx('boom',x,y,{r:62,col:'#c89aff',d:.45});for(let k=0;k<6;k++)part({x,y,z:-20,vx:rand(-120,120),vz:-rand(60,180),d:.5,s:rand(3,6),col:'#fff0a0',add:1})}else if(ICE){fx('boom',x,y,{r:62,col:'#8ad8ff',d:.45});if(Dd(P,{x,y})<62)chill(2)}else if(f.type==='salam')fx('boom',x,y,{r:62,col:'#ff7a2a',d:.45});else fx('spike',x,y,{d:.7})})})}}
 else if(m==='breath'){f.mode='wait';f.modeT=1.8;f.face=Math.sign(P.x-f.x)||f.face;f.breathT=1.5;sfx('roar');const ICE=f.type==='yeti',STAR=f.type==='warden',NT=f.type==='nightking',SEA=f.type==='abyss',RT=f.type==='rootlord',SR=f.type==='seraph',CH=f.type==='chronos',DV=f.type==='devourer',BC=DV?'#8a4aff':CH?'#e0b050':SR?'#ffd27a':RT?'#8ad04a':SEA?'#3ad0d0':NT?'#a04ad0':STAR?'#c89aff':ICE?'#8ad8ff':'#ff7a2a',BP=DV?'#ffd27a':CH?'#fff0c0':SR?'#ffffff':RT?'#e8ffb0':SEA?'#e0ffff':NT?'#ffd27a':STAR?'#fff0a0':ICE?'#e8f8ff':'#ffb02a';callout(DV?'Hơi thở hư không!':CH?'Bão cát thời gian!':SR?'Mưa lông vũ thép!':RT?'Bão bào tử!':SEA?'Vòi nước xoáy!':NT?'Lưỡi trăng đen!':STAR?'Tia tinh quang!':ICE?'Hơi thở băng giá!':'Hơi thở dung nham!',DV?'#c8a0ff':CH?'#ffd27a':SR?'#ffe08a':RT?'#c8ff8a':SEA?'#9bf0f0':NT?'#e0a0ff':STAR?'#e0c0ff':ICE?'#9be7ff':'#ff8a5c',f.x,f.y-170);const dir=f.face,dy=clamp(P.y-f.y,-170,170),dm=F.dmg*(f.enraged?1.3:1)*.8;
  for(let i=0;i<6;i++){const x=f.x+dir*(130+i*72),y=f.y+dy*(i+1)/6;tele(x,y,62,.75+i*.07,()=>{if(Dd(P,{x,y})<66){hurtP(dm,f);if(ICE)chill(2.2);if(SEA)push(dir*140);if(RT)chill(2,'Trúng bào tử: chậm','#c8ff8a');if(SR)push(dir*90);if(CH)push(dir*110);if(DV)root(.7,'Bị hư không giữ chặt!')}fx('boom',x,y,{r:62,col:BC,d:.4});for(let k=0;k<5;k++)part({x,y,z:-20,vx:rand(-80,80),vz:-rand(60,160),d:.5,s:rand(5,9),col:BP,add:1})})}}
 else if(m==='summon'){f.mode='wait';f.modeT=1;ring(f.x,f.y,160,'#ff5a3a');sfx('roar');G.shake=8;callout('Gọi bầy!','#ff8a5c',f.x,f.y-170);
  if(G.foes.filter(g=>g.summon&&!g.dead).length>=3)return;for(let i=0;i<1+(ph===3?1:0);i++){const g=mkFoe(f.type==='devourer'?(Math.random()<.5?'voidling':'echo'):f.type==='chronos'?(Math.random()<.5?'scarab':'gearling'):f.type==='seraph'?(Math.random()<.5?'harpy':'valkyr'):f.type==='rootlord'?(Math.random()<.5?'shroom':'beetle'):f.type==='abyss'?(Math.random()<.5?'crab':'merman'):f.type==='nightking'?(Math.random()<.5?'shade':'dknight'):f.type==='warden'?(Math.random()<.5?'astral':'starling'):f.type==='yeti'?(Math.random()<.5?'swolf':'raider'):f.type==='salam'?(Math.random()<.5?'skel':'cult'):(Math.random()<.5?'goblin':'spear'),i%2?ARENA[0]+40:ARENA[1]-40,rand(TOP+20,BOT-20),f.x);g.aggro=9;g.summon=1;G.foes.push(g)}}}
// trùm bị hạ: 20 phút (giờ thật) sau mới hồi sinh, kể cả khi đổi vùng hay tải lại game
const BOSS_RESP=20*60000;
function bossWait(r){r=r??REG.id;const t=S&&S.bossRT&&S.bossRT[r];return t&&t>Date.now()?t-Date.now():0}
function bossRespU(){if(!S||!S.bossRT||!G||G.inst)return;const t=S.bossRT[REG.id];if(!t||t>Date.now())return;delete S.bossRT[REG.id];
 if(!G.foes.some(g=>g.type===REG.boss&&!g.dead)){const b=mkFoe(REG.boss,BOSS_X,(TOP+BOT)/2);b.face=-1;G.foes.push(b);ui.sys('<b>'+FOES[REG.boss].n+' đã hồi sinh</b>','Trùm lại ngủ trong hang. Đánh nó vào ban đêm, nó sẽ Cuồng Bạo và rơi Lõi Thần Thoại.','sys')}save()}
function bossKilled(f){const F=FOES[f.type],k=REG.bk,first=!S[k],bt=f.type;G.arena=0;G.boss=null;S[k]=1;checkUnlocks();S.bossRT=S.bossRT||{};S.bossRT[REG.id]=Date.now()+BOSS_RESP;G.slow=1.3;G.shake=20;sfx('roar');for(const g of G.foes)if(g.summon&&!g.dead){g.dead=1;g.deadT=0}
 if(first)later(1.2,()=>{ui.sys('<b>Đã hạ trùm vùng!</b> '+F.n,'Phong ấn trên '+REG.gateN+' đã vỡ. Hãy đi về phía đông.','quest');sfx('ting');G.gateFx=1});
 if(bt==='devourer'){grantTitle('legend');questProg('boss10',1);if(first)later(3.5,()=>{ui.sys('<b>Thăng hạng!</b> Hạng Huyền Thoại','Hạng cuối cùng. Câu chuyện của bạn sẽ được kể mãi.','title');sfx('lvl')})}else if(bt==='chronos'){grantTitle('timebreaker');questProg('boss9',1);if(first)later(3.5,()=>{ui.sys('<b>Thăng hạng!</b> Thợ săn Hạng EX+','Thời gian lại chảy. Và nó nhớ tên bạn.','title');sfx('lvl')})}else if(bt==='seraph'){grantTitle('dawnsworn');questProg('boss8',1);if(first)later(3.5,()=>{ui.sys('<b>Thăng hạng!</b> Thợ săn Hạng EX','Hạng vượt ngoài mọi thang đo. Chỉ một người từng đạt tới.','title');sfx('lvl')})}else if(bt==='rootlord'){grantTitle('skymender');questProg('boss7',1);if(first)later(3.5,()=>{ui.sys('<b>Thăng hạng!</b> Thợ săn Hạng SSS','Bầu trời đã liền lại. Không ai còn đứng trên bạn.','title');sfx('lvl')})}else if(bt==='abyss'){grantTitle('tidebreaker');questProg('boss6',1);if(first)later(3.5,()=>{ui.sys('<b>Thăng hạng!</b> Thợ săn Hạng SS','Một hạng mới được tạo ra chỉ dành cho bạn.','title');sfx('lvl')})}else if(bt==='nightking'){grantTitle('dawnbringer');questProg('boss5',1);if(first)later(3.5,()=>{ui.sys('<b>Thăng hạng!</b> Thợ săn Hạng S','Bình minh đã trở lại. Tên bạn sẽ được nhắc mãi.','title');sfx('lvl')})}else if(bt==='warden'){grantTitle('starwarden');questProg('boss4',1);if(first)later(3.5,()=>{ui.sys('<b>Thăng hạng!</b> Thợ săn Hạng A','Cả Hội Thợ Săn đều đã nghe tên bạn.','title');sfx('lvl')})}else if(bt==='yeti'){grantTitle('frostslayer');questProg('boss3',1);if(first)later(3.5,()=>{ui.sys('<b>Thăng hạng!</b> Thợ săn Hạng B','Tên bạn được khắc lên bảng đá của Hội Thợ Săn.','title');sfx('lvl')})}else if(bt==='salam'){grantTitle('lavaslayer');questProg('boss2',1)}else{grantTitle('boarslayer');questProg('boss',1)}
 if(!G.usedPot)later(3,()=>gainMat('seal',1,f.x,f.y));
 if(f.enraged&&!G.usedPot&&G.t-(G.bossStart||0)<92)later(4.5,()=>grantUnique('w','Chiếc nanh của bình minh chỉ đến với kẻ xé toạc màn đêm.'));
 if(!G.usedPot&&!S.ev.lone){S.ev.lone=1;later(2.5,()=>{secret('Kẻ độc hành','Hạ trùm mà không uống một bình máu nào.');grantTitle('lone')})}
 save()}

// ================= NPC, BÍ MẬT, VÙNG =================
function npcU(dt){let best=null,bd=90;for(const n of G.npcs){if(n.wander){n.wt-=dt;if(n.wt<=0){n.wt=rand(2,4);n.tx=rand(n.wander[0],n.wander[1])}const e=n.tx-n.x;n.mv=Math.abs(e)>4;if(n.mv){n.x+=Math.sign(e)*60*dt;n.face=Math.sign(e);n.walk+=dt}}
  const d=Dd(n,P);if(d<bd&&!P.dead){bd=d;best=n}if(d<160&&!n.mv)n.face=Math.sign(P.x-n.x)||n.face}
 G.near=best;if(best&&tap('talk'))ui.openDialog(best)}
function secretsU(dt){
 const night=G.sky.d>.38;
 if(!S.ev.well&&night&&Dd(P,WELL)<70&&!P.mv&&!P.atk&&!P.dead){G.wellT+=dt;if(Math.random()<.2)part({x:WELL.x+rand(-20,20),y:WELL.y-10,z:-10,vz:-50,d:1,s:3,col:'#9be7ff',add:1});
  if(G.wellT>6){S.ev.well=1;S.xp=Math.max(S.xp,need());gainXP(0);secret('Giếng biết lắng nghe','Bạn đứng lặng dưới trăng... và giếng đáp lại. +1 cấp độ.');grantTitle('wished');later(3,()=>grantItem(pickOf(3),'Quà của Giếng'))}}else G.wellT=0;
 if(!S.ev.stone&&Dd(P,STONE)<44){S.ev.stone=1;S.pts+=5;fx('pillar',STONE.x,STONE.y,{col:'rgba(255,200,120,1)',d:1,r:40});secret('Phiến đá Hừng Đông','<span class="enc">"Ấn thứ ▓ đã thức ▓ỉnh."</span> +5 điểm chỉ số.');grantTitle('watcher');later(3,()=>grantItem(pickOf(3),'Phiến đá Hừng Đông ban tặng'))}
 if(P.x>VEND+300&&P.x<ARENA[0]-200&&!G.foes.some(f=>f.type==='ghost'&&!f.dead)){G.ghostT-=dt;if(G.ghostT<=0){G.ghostT=rand(70,110);const x=clamp(P.x+(Math.random()<.5?-1:1)*rand(260,380),VEND+80,ARENA[0]-80);const g=mkFoe('ghost',x,rand(TOP+20,BOT-20),Math.random()*9);g.face=Math.sign(x-P.x);G.foes.push(g);callout('Một bóng mờ lướt qua...','#9be7ff',x,g.y-80)}}
 uqCheck();G.chest=null;if(!G.near&&!P.dead){let bd=58;for(const ch of CHESTS){if(ch.per&&D.s.per<ch.per)continue;if(!chestReady(ch))continue;const d=Dd(P,ch);if(d<bd){bd=d;G.chest=ch}}if(G.chest&&tap('talk'))openChest(G.chest)}
 G.wellAw=!G.near&&!G.chest&&night&&Dd(P,WELL)<80&&Object.keys(AWK).some(id=>S.bag.includes(id)&&!S.bag.includes(AWK[id]));if(G.wellAw&&tap('talk')&&mode==='play')ui.openDialog({id:'well',n:'Giếng làng',look:'elder'});
 const z=P.x<VEND?'village':P.x<ARENA[0]?'field':'arena';if(z!==G.zone){G.zone=z;ui.zone(z)}
 if(bossDone()&&P.x>GATE_X-70&&!G.endShown&&!G.fade){if(REG.id<REGIONS.length-1&&(REG.id!==9||S.gate10))travel(REG.id+1,560,440);else{const gk='gate'+(REG.id+1);G.endShown=1;questProg(gk,1);S[gk]=1;save();ui.showEnd()}}
 if(G.endShown&&P.x<GATE_X-260)G.endShown=0;portalU()}
function spawnU(dt){const cx=G.cam+W/2;for(const s of G.spawners){const nE=MOB?Math.max(1,Math.ceil(s.n*.7)):s.n;for(let i=0;i<nE;i++){const m=s.mem[i];if(m&&!m.dead)continue;if(m&&!m.cnt){m.cnt=1;s.timers[i]=32}s.timers[i]-=dt;if(s.timers[i]>0)continue;if(m&&Math.abs(s.x-cx)<W/2+160)continue;
  const t=s.t[Math.floor(Math.random()*s.t.length)];const f=mkFoe(t,s.x+rand(-s.w,s.w),rand(TOP+15,BOT-15),s.x);if(Math.random()<(G.sky.d>.38?.13:.06)){f.elite=1;f.max=f.hp=Math.round(f.max*3.2);f.r=Math.round(f.r*1.15)}s.mem[i]=f;G.foes.push(f);s.timers[i]=20}}}
function ambientU(dt){G.ambT-=dt;if(G.ambT>0)return;G.ambT=.12;const night=G.sky.d;
 if(night>.35){part({x:G.cam+rand(0,W),y:(G.camY||0)+rand(0,H),z:-rand(10,60),vx:rand(-15,15),vz:rand(-10,10),d:rand(2,4),s:2.4,col:'#eaff9a',add:1,k:'fly'})}
 else if(P.x>VEND){if(Math.random()<.5)part({x:G.cam+rand(0,W+200),y:(G.camY||0)+rand(0,H),z:-rand(150,260),vx:-rand(30,70),vz:rand(30,60),d:5,s:4,col:REG.leaf[Math.random()*REG.leaf.length|0],k:'leaf'})}
 else{for(const p of PROPS)if(p.t==='house'&&Math.abs(p.x-G.cam-W/2)<W&&Math.random()<.25)part({x:p.x+35*p.s,y:p.y,z:-130*p.s,vx:rand(5,15),vz:-rand(20,35),d:3,s:6,col:'rgba(235,235,240,.45)',k:'smoke'})}}

// ================= VÒNG LẶP CẬP NHẬT =================
const CUT_T=MOB?.4:1.05; // điện thoại: tối thượng chỉ dừng hình rất ngắn, không chạy màn cắt cảnh nặng
function update(rdt){let dt=rdt;if(G.fade)fadeU(rdt);if((G.brT=(G.brT||0)-rdt)<=0){G.brT=1;bossRespU()}chillFx();rootFx();
 if(G.cut){G.cut.t+=rdt;if(G.cut.t>=CUT_T){const id=G.cut.id;G.cut=null;callout(SKILLS[id].n,CLASSES[S.cls].col,P.x,P.y-118,1);SK[id]()}else dt=0}
 if(G.hitstop>0){G.hitstop-=rdt;dt*=.05}
 if(G.slow>0){G.slow-=rdt;dt*=G.slow>.3?.32:.6}
 G.t+=dt;G.day+=dt/DAY_LEN;G.sky=skyAt(G.day);
 if(G.shake>0)G.shake=Math.max(0,G.shake-rdt*40);
 if(G.comboT>0){G.comboT-=dt;if(G.comboT<=0)G.combo=0}
 for(const c of G.calls)c.t-=dt;const due=G.calls.filter(c=>c.t<=0);G.calls=G.calls.filter(c=>c.t>0);for(const c of due)c.fn();
 if(!G.cut)pu(dt);
 for(const f of G.foes)fu(f,dt);
 G.foes=G.foes.filter(f=>!(f.dead&&f.deadT>1.2));
 // đẩy nhau ra
 const A=G.foes.filter(f=>!f.dead&&f.type!=='dummy'&&!FOES[f.type].boss);for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const a=A[i],b=A[j],dx=b.x-a.x,dy=(b.y-a.y)*1.7,d=Math.hypot(dx,dy),m=a.r+b.r-6;if(d<m&&d>.01){const k=(m-d)/d*.25;a.x-=dx*k;b.x+=dx*k;a.y=clamp(a.y-dy*k/1.7,TOP,BOT);b.y=clamp(b.y+dy*k/1.7,TOP,BOT)}}
 projU(dt);
 for(const t of G.tele){t.t+=dt;if(t.t>=t.delay&&!t.done){t.done=1;t.fn&&t.fn()}}G.tele=G.tele.filter(t=>!t.done);
 for(const e of G.fx)e.t+=dt;G.fx=G.fx.filter(e=>e.t<e.d);
 for(const p of G.parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vz+=p.g*dt;if(p.k==='leaf'){p.vx+=Math.sin(G.t*3+p.y)*20*dt}if(p.k==='fly'){p.vx+=rand(-30,30)*dt;p.vz+=rand(-30,30)*dt}if(p.g&&p.z>0){p.z=0;p.vz*=-.3;p.vx*=.6}}G.parts=G.parts.filter(p=>p.t<p.d);
 for(const n of G.nums)n.t+=dt;G.nums=G.nums.filter(n=>n.t<(n.k==='call'?1.3:.95));
 npcU(dt);spawnU(dt);treesU(dt);secretsU(dt);ambientU(dt);
 const tgt=P.x-W/2+P.face*70;G.cam+=(tgt-G.cam)*Math.min(1,rdt*3.5);G.cam=clamp(G.cam,0,WORLD-W);G.camY+=(camYT()-G.camY)*Math.min(1,rdt*4);
 G.saveT+=rdt;if(G.saveT>12){G.saveT=0;save()}
}
function projU(dt){for(const p of G.proj){
 if(p.deco){p.t+=dt;if(p.t>=p.dur)p.life=0;continue}
 p.life-=dt;p.a+=dt*(p.spin?20:0);
 if(p.ret&&!p.back&&p.life<p.max*.5){p.back=1;p.hits.clear()}
 if(p.back){const dx=P.x-p.x;p.vx=(Math.sign(dx)||1)*Math.abs(p.vx);p.vy=(P.y-p.y)*4;if(Math.abs(dx)<26){p.life=0;continue}}
 p.x+=p.vx*dt;p.y+=p.vy*dt;
 if(p.k==='fire'&&Math.random()<.9)part({x:p.x-Math.sign(p.vx)*10,y:p.y,z:p.z+rand(-6,6),vx:-p.vx*.1,vz:rand(-40,-10),d:.35,s:rand(5,9),col:Math.random()<.5?'#ffb347':'#ff6a2a',add:1});
 if(p.k==='storm'&&Math.random()<.9)part({x:p.x-Math.sign(p.vx)*30,y:p.y+rand(-20,20),z:p.z+rand(-20,20),vx:-p.vx*.2,d:.4,s:rand(3,6),col:'#c8f5ff',add:1});
 if((p.k==='bolt'||p.k==='orb')&&Math.random()<.7)part({x:p.x,y:p.y,z:p.z,vx:-p.vx*.05,d:.3,s:p.k==='orb'?6:4,col:'#9fdcff',add:1});
 if((p.k==='nbolt'||p.k==='norb'||p.k==='bone')&&Math.random()<.8)part({x:p.x,y:p.y,z:p.z+rand(-4,4),vx:-p.vx*.05,vz:rand(-30,0),d:.35,s:p.k==='nbolt'?4:6,col:Math.random()<.6?'#8dff6a':'#d6ffc8',add:1});
 if(p.k==='dragon'&&Math.random()<.95)for(let i=0;i<2;i++)part({x:p.x-Math.sign(p.vx)*rand(20,90),y:p.y+rand(-20,20),z:p.z+rand(-24,24),vx:-p.vx*.15,vz:rand(-60,-10),d:rand(.35,.6),s:rand(6,12),col:['#ffd04a','#ff7a1a','#ff4a1a'][i+(Math.random()<.5?1:0)],add:1});
 if(p.k==='wave'&&Math.random()<.6)part({x:p.x,y:p.y+rand(-26,26),z:p.z,vx:-p.vx*.1,d:.3,s:3,col:'#ffc0d4',add:1});
 if((p.k==='light'||p.k==='lorb'||p.k==='cross')&&Math.random()<.8)part({x:p.x+rand(-4,4),y:p.y,z:p.z+rand(-5,5),vx:-p.vx*.08,vz:rand(-30,10),d:.4,s:p.k==='light'?3:5,col:Math.random()<.5?'#fff3b0':'#ffd166',add:1});
 if(p.k==='knife'&&Math.random()<.5)part({x:p.x,y:p.y,z:p.z,d:.3,s:3,col:'#7ed957',add:1});
 if(p.hostile){const ic=p.k==='frost',sk=p.k==='star',hx=p.k==='hex',bb=p.k==='bubble',sp=p.k==='spore',bo=p.k==='bolt',sd=p.k==='sand',vb=p.k==='voidbolt';if(Math.random()<.8)part({x:p.x,y:p.y,z:p.z+rand(-4,4),vx:-p.vx*.1,vz:rand(-30,0),d:.35,s:rand(4,7),col:ic?(Math.random()<.5?'#8ad8ff':'#ffffff'):Math.random()<.5?'#ff8a2a':'#ffd27a',add:1});if(!P.dead&&Math.abs(P.x-p.x)<p.r+12&&Math.abs(P.y-p.y)<26){hurtP(p.dmg,p.src);if(ic)chill(1.8);if(hx)root(1);if(bb)push(Math.sign(p.vx)*150);if(bo)root(.5,'Bị điện giật!');if(sd)chill(1.6,'Cát lún: chậm','#ffd27a');if(vb){P.mp=Math.max(0,P.mp-D.mp*.12);callout('Bị hư không hút năng lượng','#c8a0ff')}if(sp)chill(1.6,'Trúng bào tử: chậm','#c8ff8a');if(sk){P.mp=Math.max(0,P.mp-D.mp*.15);callout('Mất năng lượng','#c89aff')}p.life=0;fx('boom',p.x,p.y,{r:46,col:ic?'#8ad8ff':'#ff8a3d',d:.35})}if(p.x<G.cam-300||p.x>G.cam+W+300||p.y<TOP-50||p.y>BOT+50)p.life=0;continue}
 for(const f of (p.vis?[]:G.foes)){if(p.life<=0)break;if(f.dead||p.hits.has(f))continue;if(Math.abs(f.x-p.x)<p.r+f.r*.7&&Math.abs(f.y-p.y)<26+(f.r>40?30:0)+p.r*.4){p.hits.add(f);dmgFoe(f,p.mul,{kb:p.k==='storm'?30:p.k==='cross'?16:10,poison:p.poison,crit:p.crit});if(p.explode)explode(p);if(p.pierce>0)p.pierce--;else p.life=0}}
 if(p.life>0&&!p.hostile&&!p.vis)hitTrees(t=>{if(p.hitT?.has(t)||Math.abs(t.x-p.x)>16+p.r||Math.abs(t.y-p.y)>22)return false;(p.hitT=p.hitT||new Set()).add(t);return true},p.x-p.vx);
 if(p.y<TOP-50||p.y>BOT+50||p.x<G.cam-220||p.x>G.cam+W+220)p.life=0;
 if(p.life<=0&&p.explode&&!p.exploded)explode(p)}
 G.proj=G.proj.filter(p=>p.life>0)}
function explode(p){p.exploded=1;aoe(p.x,p.y,p.explode.r,p.explode.mul,{kb:24});fx('boom',p.x,p.y,{r:p.explode.r,col:p.k==='fire'?'#ff8a3d':p.holy?'#ffe48a':'#8fd0ff',d:.45});G.shake=Math.max(G.shake,6);sfx('boom');for(let i=0;i<10;i++)part({x:p.x,y:p.y,z:-20,vx:rand(-200,200),vy:rand(-40,40),vz:rand(-300,-60),g:900,d:.6,s:rand(3,5),col:p.k==='fire'?'#ffb347':p.holy?'#fff3b0':'#bfe8ff',add:1})}
function respawn(){refresh();P.dead=0;P.hp=D.hp;P.mp=D.mp;P.x=REG.id?560:620;P.y=420;P.inv=2;P.rage=0;S.xp=Math.max(0,Math.round(S.xp-need()*.1));
 if(G.arena||G.boss){G.arena=0;G.boss=null;G.foes=G.foes.filter(f=>!f.summon&&f.type!==REG.boss);if(!bossWait()&&!G.foes.some(g=>g.type===REG.boss&&!g.dead)){const b=mkFoe(REG.boss,BOSS_X,(TOP+BOT)/2);G.foes.push(b)}}
 G.cam=clamp(P.x-W/2,0,WORLD-W);G.camY=camYT();save()}
setInterval(()=>{try{if(mode==='play'&&S&&P&&!P.atk&&!P.dead)reachOf()}catch(e){}},1500); // đo tầm vũ khí lúc rảnh, không đợi tới cú đánh đầu
