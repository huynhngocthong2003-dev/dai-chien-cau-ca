'use strict';
// ================= LOGIC GAME =================
let S=null;           // dữ liệu được lưu
const G={maps:{},npc:{},chk:[],fx:[],toast:[],t:0,swing:0,fish:null,pause:0,cam:[0,0],walk:0,moving:0};
const SAVE_KEY='vuonque_save_v1';
const DIRV=[[0,1],[0,-1],[-1,0],[1,0]];// 0 xuống, 1 lên, 2 trái, 3 phải

// ---------- khởi tạo ----------
function newGame(name,look,pace){
 const farm=genFarm(),lang=genLang();
 S={v:1,name:name||'Bạn',look,pace:pace||'vua',year:1,season:0,day:1,min:360,gold:500,energy:120,emax:120,suong:0,
  inv:new Array(30).fill(null),sel:0,tools:{binh:0,cuoc:0,riu:0,cau:0},water:20,map:'farm',px:6.5,py:8.2,dir:0,
  skills:{farm:0,fish:0,forage:0},rel:{},crate:[],coop:{ok:0,hay:0,ch:[]},bund:{have:{},done:[]},fishSeen:{},
  st:{till:0,plant:0,water:0,harvest:0,shipped:0,fish:0},weather:'nang',tomorrow:'nang',md:{farm:{obj:farm.obj,soil:farm.soil},lang:{obj:lang.obj,soil:lang.soil}},
  disc:0,days:0,summary:null};
 for(const k in NPCS)S.rel[k]={pts:0,met:0,talk:-1,gift:-1,ev:[],known:[]};
 ['cuoc','binh','riu','liem','cau'].forEach(k=>addItem(k,1));addItem('h_raumuong',15);
 G.maps={farm,lang};spawnForage(farm,8);spawnForage(lang,10);initNpcs();initChk();save()}
function loadGame(){try{const d=JSON.parse(localStorage.getItem(SAVE_KEY));if(!d||!d.v)return false;S=d;
 const farm=genFarm(),lang=genLang();farm.obj=S.md.farm.obj;farm.soil=S.md.farm.soil;lang.obj=S.md.lang.obj;lang.soil=S.md.lang.soil;
 if(S.coop.ok){farm.bld=farm.bld.map(b=>b.k==='chuongHu'?{...b,k:'chuong'}:b)}
 G.maps={farm,lang};initNpcs();initChk();return true}catch(e){console.error(e);return false}}
function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(S))}catch(e){}}
const hasSave=()=>!!localStorage.getItem(SAVE_KEY);
const curMap=()=>G.maps[S.map];

// ---------- túi đồ ----------
function addItem(id,n=1){if(!ITEMS[id]){console.warn('addItem: không có món',id);return false}const tool=ITEMS[id]&&ITEMS[id].t==='tool';
 if(!tool)for(const s of S.inv)if(s&&s.id===id&&s.n<99){const a=Math.min(n,99-s.n);s.n+=a;n-=a;if(!n)return true}
 const B=!tool&&Array.isArray(S.balo)?S.balo:null;
 if(B&&S.inv.indexOf(null)<0)for(const s of B)if(s&&s.id===id&&s.n<99){const a=Math.min(n,99-s.n);s.n+=a;n-=a;if(!n)return true}
 while(n>0){let A=S.inv,i=A.indexOf(null);if(i<0&&B){A=B;i=B.indexOf(null)}if(i<0){toast(B?'Túi và balo đầy!':'Túi đầy!');return false}const a=tool?1:Math.min(99,n);A[i]={id,n:a};n-=a}return true}
function countItem(id){const c=L=>L.reduce((a,s)=>a+(s&&s.id===id?s.n:0),0);return c(S.inv)+(Array.isArray(S.balo)?c(S.balo):0)}
function takeItem(id,n=1){if(countItem(id)<n)return false;for(const L of[S.inv,S.balo||[]])for(let i=0;i<L.length&&n>0;i++){const s=L[i];if(s&&s.id===id){const a=Math.min(n,s.n);s.n-=a;n-=a;if(!s.n)L[i]=null}}return true}
const selItem=()=>S.inv[S.sel];

// ---------- kỹ năng & thể lực ----------
function skLv(k){const x=S.skills[k];let l=0;while(l<10&&x>=SK_XP[l+1])l++;return l}
function gainXp(k,n){const l0=skLv(k);S.skills[k]+=n;const l1=skLv(k);if(l1>l0){toast(SKILLS[k]+' lên cấp '+l1+'!','lv');sfx('lv');S.emax=emaxCalc();const R=RECIPES.filter(r=>r.lv[0]===k&&r.lv[1]===l1);for(const r of R)toast('Mở công thức: '+r.n,'lv')}}
function emaxCalc(){return 120+3*(skLv('farm')+skLv('fish')+skLv('forage'))+25*S.suong}
function useEnergy(n){if(S.energy<n){toast('Mệt quá rồi... ăn gì đó hoặc đi ngủ.');sfx('no');return false}S.energy-=n;return true}

// ---------- thời gian ----------
const hour=()=>S.min/60;
function timeStr(){const h=Math.floor(S.min/60)%24,m=S.min%60;return String(h).padStart(2,'0')+':'+String(m-m%10).padStart(2,'0')}
let tickAcc=0;
function tickTime(dt){if(G.pause||G.fish&&G.fish.phase==='reel')return;tickAcc+=dt;const per=S.pace==='thong'?12:7;while(tickAcc>=per){tickAcc-=per;S.min+=10;
 if(S.min===22*60)toast('Đã khuya rồi, về nhà ngủ thôi.');if(S.min>=26*60){passOut();return}}}
function passOut(){toast('Bạn ngủ gục ngoài đường...');let lost=0;if(S.pace!=='thong'){lost=Math.min(300,Math.floor(S.gold*.1));S.gold-=lost}sleep(1,lost)}

// ---------- hành động ----------
// ô trước mặt = ô đang đứng (theo chân) + 1 bước theo hướng nhìn; không bao giờ là ô dưới chân
function frontTile(){const[dx,dy]=DIRV[S.dir];return[Math.floor(S.px)+dx,Math.floor(S.py-.1)+dy]}
function areaTiles(tx,ty,lv){if(!lv)return[[tx,ty]];const[dx,dy]=DIRV[S.dir];const L=[];if(lv===1){for(let i=0;i<3;i++)L.push([tx+dx*i,ty+dy*i]);return L}
 for(let i=0;i<3;i++)for(let j=-1;j<=1;j++)L.push(dx?[tx+dx*i,ty+j]:[tx+j,ty+dy*i]);return L}

function act(){if(G.fish)return fishPress();if(G.pause)return;
 const m=curMap(),[tx,ty]=frontTile();
 // 1. người
 const n=npcNear(tx+.5,ty+.6);if(n)return talkNpc(n);
 // 2. gà
 if(m.id==='farm'){const c=G.chk.find(c=>Math.hypot(c.x-(tx+.5),c.y-(ty+.6))<.8);if(c)return petChicken(c)}
 // 3. điểm đặc biệt
 const sp=m.spots.find(s=>(s.x===tx&&s.y===ty)||(s.x===Math.floor(S.px)&&s.y===Math.floor(S.py-.2)&&S.dir===1));
 const it=selItem();
 if(sp&&!(sp.k==='well'&&it&&it.id==='binh'))return useSpot(sp);
 const o=m.obj[key(tx,ty)];
 // cuốc, bình tưới đã nâng cấp: làm cả vùng, đồ trên ô trước mặt không chặn các ô phía sau
 if(it&&(it.id==='cuoc'||it.id==='binh')&&S.tools[it.id]>0&&!(o&&o.k==='crop'&&o.c.ripe&&it.id==='cuoc'))return useItem(it,m,tx,ty,o);
 // 4. trứng, đồ hái lượm, nông sản chín: tay không cũng nhặt được
 if(o&&(o.k==='egg'||o.k==='eggbig')){if(addItem(o.k==='egg'?'trung':'trunglon')){delete m.obj[key(tx,ty)];pop(tx,ty,'#fff4dc');sfx('pick')}return}
 if(o&&o.f&&!o.f.push){if(addItem(o.k)){delete m.obj[key(tx,ty)];gainXp('forage',7);pop(tx,ty,'#9be07a');sfx('pick')}return}
 if(o&&o.k==='crop'&&o.c.ripe)return harvest(m,tx,ty,o);
 if(!it)return;useItem(it,m,tx,ty,o)}

function useItem(it,m,tx,ty,o){const I=ITEMS[it.id];G.swing=.28;
 if(it.id==='cuoc'){if(!useEnergy(2))return;sfx('hoe');let did=0;
  for(const[x,y]of areaTiles(tx,ty,S.tools.cuoc)){const k=key(x,y),ob=m.obj[k];
   if(ob&&ob.k==='stone'){delete m.obj[k];addItem('da',1+(Math.random()<.3?1:0));gainXp('forage',3);pop(x,y,'#a8a8a2');did=1;continue}
   if(ob&&ob.k==='weed'){delete m.obj[k];pop(x,y,'#6cc048');did=1;continue}
   if(!ob&&!m.deco[k]&&!m.soil[k]&&m.farmable(x,y)&&(m.get(x,y)==='G'||m.get(x,y)==='Q')&&!m.solidB.has(k)){m.soil[k]={wet:S.weather!=='nang'?1:0};S.st.till++;pop(x,y,'#9c6a3c');did=1}}
  if(!did)toast('Không cuốc được chỗ này.');return}
 if(it.id==='binh'){if(isWater(m,tx,ty)||(m.spots.some(s=>s.k==='well'&&s.x===tx&&s.y===ty))||(m.obj[key(tx,ty)]&&m.obj[key(tx,ty)].k==='well')){S.water=WATER_CAP[S.tools.binh];toast('Đã đổ đầy bình ('+S.water+')');sfx('water');return}
  if(S.water<=0){toast('Bình hết nước. Ra giếng hoặc ao múc nước.');sfx('no');return}
  if(!useEnergy(2))return;sfx('water');let did=0;for(const[x,y]of areaTiles(tx,ty,S.tools.binh)){const s=m.soil[key(x,y)];if(s&&!s.wet&&S.water>0){s.wet=1;S.water--;S.st.water++;did=1;for(let i=0;i<4;i++)G.fx.push({k:'drop',x:x+.5,y:y+.5,vx:(Math.random()-.5)*2,vy:-2-Math.random()*2,t:0,d:.5})}}
  if(!did)toast('Ô này không cần tưới.');return}
 if(it.id==='riu'){if(!o||(o.k!=='branch'&&o.k!=='stump')){toast('Rìu dùng để chặt cành khô và gốc cây.');return}if(!useEnergy(S.tools.riu>=2?2:3))return;sfx('chop');
  if(o.k==='branch'){delete m.obj[key(tx,ty)];addItem('go',1+(Math.random()<.5?1:0));gainXp('forage',3)}else{o.hp-=1+S.tools.riu;G.shake=.15;if(o.hp<=0){delete m.obj[key(tx,ty)];addItem('go',4);gainXp('forage',10);toast('+4 Gỗ')}}pop(tx,ty,'#c08a52');return}
 if(it.id==='liem'){if(o&&o.k==='weed'){if(!useEnergy(1))return;delete m.obj[key(tx,ty)];if(Math.random()<.6)addItem('co',1);sfx('cut');pop(tx,ty,'#6cc048');return}
  if(m.get(tx,ty)==='G'&&!o&&Math.random()<.15&&useEnergy(1)){addItem('co',1);sfx('cut');pop(tx,ty,'#c8b45a');return}sfx('cut');return}
 if(it.id==='cau')return castLine(m,tx,ty);
 if(I.t==='seed'){const s=m.soil[key(tx,ty)];if(!s){toast('Phải cuốc đất trước khi gieo.');return}if(o){toast('Ô này đã có cây.');return}
  const C=CROPS[I.crop];if(!C.s.includes(S.season)&&m.id!=='kinh')toast(C.n+' trái mùa (hợp mùa '+C.s.map(i=>SEASONS[i]).join(', ')+'): lâu lớn gấp đôi, dễ bị sâu.');
  if(!useEnergy(1))return;takeItem(it.id,1);m.obj[key(tx,ty)]={k:'crop',c:{k:I.crop,d:0,ripe:0}};S.st.plant++;sfx('plant');pop(tx,ty,'#7fd36a');return}
 if(it.id==='phan'){const s=m.soil[key(tx,ty)];if(!s||s.fert){toast('Bón vào ô đất đã cuốc.');return}takeItem('phan',1);s.fert=1;sfx('plant');return}
 if(I.t==='place'){const k=key(tx,ty);if((m.id!=='farm'&&m.id!=='kinh')||!m.farmable(tx,ty)||o||m.deco[k]||!['G','Q'].includes(m.get(tx,ty))&&!m.soil[k]||m.solidB.has(k)){toast('Không đặt được ở đây.');return}takeItem(it.id,1);delete m.soil[k];m.obj[k]={k:it.id};sfx('plant');toast('Đã đặt '+I.n);return}
 if(it.id==='suong'){takeItem('suong',1);S.suong++;S.emax=emaxCalc();S.energy=S.emax;toast('Sức lực tối đa +25!','lv');sfx('lv');for(let i=0;i<30;i++)G.fx.push({k:'spark',x:S.px,y:S.py-1,vx:(Math.random()-.5)*4,vy:-Math.random()*4,t:0,d:1,c:'#bfe8ff'});return}
 if(I.e){takeItem(it.id,1);S.energy=Math.min(S.emax,S.energy+I.e);toast('Ăn '+I.n+': +'+I.e+' sức');sfx('eat');return}
 if(o&&o.k&&(o.k==='voi'||o.k==='bunhin')){const k=key(tx,ty);delete m.obj[k];addItem(o.k,1);toast('Đã nhặt lại '+ITEMS[o.k].n);return}}

function harvest(m,tx,ty,o){const C=CROPS[o.c.k];let n=1;if(Math.random()<skLv('farm')*.05)n++;if(!addItem(o.c.k,n))return;
 S.st.harvest+=n;gainXp('farm',Math.max(3,Math.round(C.price/12)));sfx('pick');pop(tx,ty,C.fruit);
 G.fx.push({k:'item',id:o.c.k,x:tx+.5,y:ty+.3,t:0,d:.8});
 if(C.regrow){o.c.ripe=0;o.c.d=C.days-C.regrow}else delete m.obj[key(tx,ty)]}

function pop(x,y,c){for(let i=0;i<6;i++)G.fx.push({k:'spark',x:x+.5,y:y+.6,vx:(Math.random()-.5)*3,vy:-1-Math.random()*2.5,t:0,d:.45,c})}

// ---------- điểm đặc biệt ----------
function useSpot(sp){const h=hour();
 if(sp.k==='bed')return ui.confirm('Đi ngủ? Ngày mai sẽ tự lưu game.',()=>sleep(0));
 if(sp.k==='crate')return ui.open('crate');
 if(sp.k==='well'){toast('Giếng nước. Cầm bình tưới để múc.');return}
 if(sp.k==='coop')return ui.open('coop');
 if(sp.k==='shop'){if(h<8||h>=17){toast('Tạp hóa Bà Tư mở cửa 8:00–17:00.');return}return ui.open('shop')}
 if(sp.k==='smith'){if(h<9||h>=16){toast('Lò rèn mở cửa 9:00–16:00.');return}return ui.open('smith')}
 if(sp.k==='dinh')return ui.open('dinh');
 if(sp.k==='home'){toast('Cửa đóng. Chắc chủ nhà đang ngủ hoặc đi vắng.');return}}

// ---------- qua ngày ----------
// cây trái mùa (ngoài nhà kính): cứ 2 đêm tưới mới lớn 1 lần
const tmOff=o=>o&&o.k==='crop'&&o.c&&CROPS[o.c.k]&&!CROPS[o.c.k].s.includes(S.season);
function tmGrow(o){if(!tmOff(o))return true;o.c.tm=(o.c.tm||0)+1;return o.c.tm%2===0}
function sleep(passed,lost){const farm=G.maps.farm,sum={sold:[],total:0,notes:[]};
 // bán hàng trong thùng
 for(const s of S.crate){const v=ITEMS[s.id].price*s.n;sum.sold.push([s.id,s.n,v]);sum.total+=v}S.crate=[];S.gold+=sum.total;if(sum.total)S.st.shipped++;
 // cây lớn
 for(const k in farm.obj){const o=farm.obj[k];if(o.k!=='crop')continue;const s=farm.soil[k];const C=CROPS[o.c.k];
  if(s&&s.wet&&!o.c.ripe&&tmGrow(o)){o.c.d+=1+(s.fert&&Math.random()<.35?1:0);if(o.c.d>=C.days){o.c.d=C.days;o.c.ripe=1}}}
 // sang ngày
 S.day++;S.days++;if(S.day>DAYS_PER_SEASON){S.day=1;S.season=(S.season+1)%4;if(S.season===0)S.year++;let dead=0;
  for(const k in farm.obj){const o=farm.obj[k];if(o.k==='crop'&&!o.c.ripe&&!CROPS[o.c.k].s.includes(S.season))dead++}
  for(const m of Object.values(G.maps))for(const k in m.obj)if(m.obj[k].f&&!m.obj[k].f.push)delete m.obj[k];
  sum.notes.push('Sang mùa '+SEASONS[S.season]+'!'+(dead?' '+dead+' cây giờ thành trái mùa: lớn chậm, dễ sâu, chăm kỹ nhé.':''));buildTiles(S.season)}
 S.weather=S.tomorrow;S.tomorrow=rollWeather();
 // đất: mưa/tuyết thì ướt hết, vòi tưới tưới ô kề
 for(const k in farm.soil){const s=farm.soil[k];s.wet=S.weather!=='nang'?1:0;if(!farm.obj[k]&&Math.random()<.04&&!s.fert)delete farm.soil[k]}
 for(const k in farm.obj)if(farm.obj[k].k==='voi'){const[x,y]=k.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const s=farm.soil[key(x+a,y+b)];if(s)s.wet=1}}
 // quạ
 const crops=Object.keys(farm.obj).filter(k=>farm.obj[k].k==='crop');const scare=Object.keys(farm.obj).filter(k=>farm.obj[k].k==='bunhin').map(k=>k.split(',').map(Number));
 const open=crops.filter(k=>{const[x,y]=k.split(',').map(Number);return!scare.some(([a,b])=>Math.hypot(a-x,b-y)<=6)});
 if(crops.length>=12&&open.length&&Math.random()<.5){const k=open[Math.random()*open.length|0];const nm=CROPS[farm.obj[k].c.k].n;delete farm.obj[k];sum.notes.push('Quạ đã ăn mất một cây '+nm+'. Làm bù nhìn để đuổi quạ.')}
 // gà
 if(S.coop.ok){let eggs=0;for(const c of S.coop.ch){c.age++;const fed=S.coop.hay>0;if(fed)S.coop.hay--;c.love=Math.max(0,Math.min(1000,c.love+(fed?5:-20)+(c.pet?0:-5)));
  if(fed&&c.age>=3){const big=c.love>=400&&Math.random()<.5;const[x0,y0,x1,y1]=farm.yard;for(let t=0;t<20;t++){const x=x0+Math.random()*(x1-x0+1)|0,y=y0+Math.random()*(y1-y0+1)|0;if(!farm.obj[key(x,y)]){farm.obj[key(x,y)]={k:big?'eggbig':'egg'};eggs++;break}}}c.pet=0}
  if(S.coop.ch.length)sum.notes.push(eggs?'Gà đẻ '+eggs+' trứng.':S.coop.hay<=0?'Máng cỏ hết! Gà đói, không đẻ.':'')}
 // hái lượm + cỏ dại mọc lại
 spawnForage(farm,3);spawnForage(G.maps.lang,5);
 for(let i=0;i<3;i++){const x=2+Math.random()*36|0,y=8+Math.random()*20|0;const k=key(x,y);if(farm.get(x,y)==='G'&&!farm.obj[k]&&!farm.deco[k]&&!farm.soil[k]&&!(x>=24&&x<=35&&y<=11))farm.obj[k]={k:'weed'}}
 for(const k in S.rel){S.rel[k].talk=-1}
 // thức dậy
 S.min=360;S.energy=passed?Math.round(S.emax*.5):S.emax;S.map='farm';S.px=6.5;S.py=8.2;S.dir=0;G.fish=null;
 if(passed)sum.notes.unshift('Bạn kiệt sức và được đưa về nhà.'+(lost?' Mất '+lost+'đ tiền thuốc.':''));
 sum.weather=S.weather;S.summary=sum;initNpcs();initChk();save();ui.open('summary')}
function rollWeather(){const r=Math.random();if(S.season===3)return r<.25?'tuyet':'nang';return r<[.2,.14,.22][S.season]?'mua':'nang'}

function spawnForage(m,n){const L=FORAGE[S?S.season:0];let tries=0;while(n>0&&tries++<200){const x=2+Math.random()*(m.w-4)|0,y=2+Math.random()*(m.h-4)|0;const k=key(x,y);
 if(m.get(x,y)!=='G'||m.obj[k]||m.deco[k]||m.soil[k]||m.solidB.has(k)||m.spots.some(s=>s.x===x&&s.y===y))continue;if(m.id==='farm'&&m.farmable(x,y)&&x>12&&y>9&&Math.random()<.6)continue;
 let id=L[Math.random()*L.length|0];if(id==='ocbuou'&&m.id==='lang'&&y<LY(20))continue;if(id==='hoasen')continue;/* sen chỉ mọc dưới nước (sen.js) */m.obj[k]={k:id,f:1};n--}}

// ---------- câu cá ----------
function castLine(m,tx,ty){let wx=null,wy=null;const[dx,dy]=DIRV[S.dir];for(let i=0;i<3;i++){const x=tx+dx*i,y=ty+dy*i;if(isWater(m,x,y)){wx=x;wy=y;break}}
 if(wx===null){toast('Đứng sát mép nước rồi quay mặt ra nước để câu.');return}if(!useEnergy(4))return;
 const bait=countItem('moi')>0;if(bait)takeItem('moi',1);sfx('cast');
 G.fish={phase:'wait',t:0,wait:(1.5+Math.random()*3.5)*(bait?.5:1)*(S.tools.cau>=2?.8:1),x:wx+.5,y:wy+.5}}
function pickFish(){const m=curMap(),w=m.id==='farm'?'ao':'song',h=hour();if(Math.random()<.07)return'dep';
 const L=Object.keys(FISH).filter(k=>{const F=FISH[k];return F.s.includes(S.season)&&F.w.includes(w)&&h>=F.h[0]&&h<F.h[1]&&(!F.rain||S.weather==='mua')});
 const rare=L.filter(k=>FISH[k].rare),com=L.filter(k=>!FISH[k].rare);if(rare.length&&Math.random()<.04)return rare[0];
 if(!com.length)return'caro';const wts=com.map(k=>1.4-FISH[k].d);let r=Math.random()*wts.reduce((a,b)=>a+b,0);for(let i=0;i<com.length;i++){r-=wts[i];if(r<=0)return com[i]}return com[0]}
function fishU(dt){const F=G.fish;if(!F)return;F.t+=dt;
 if(F.phase==='wait'&&F.t>=F.wait){F.phase='bite';F.t=0;F.id=pickFish();sfx('bite');G.fx.push({k:'bang',x:S.px,y:S.py-2,t:0,d:.9})}
 else if(F.phase==='bite'&&F.t>.9){toast('Cá sổng mất rồi!');G.fish=null}
 else if(F.phase==='reel'){F.pos+=F.v*dt;if(F.pos>1){F.pos=1;F.v=-F.v}if(F.pos<0){F.pos=0;F.v=-F.v};if(F.t>6){toast('Cá giật đứt dây!');G.fish=null}}}
function fishPress(){const F=G.fish;if(F.phase==='wait'){G.fish=null;toast('Thu cần.');return}
 if(F.phase==='bite'){const d=F.id==='dep'?.1:FISH[F.id].d;F.phase='reel';F.t=0;F.pos=0;F.v=.8+d*1.7;F.zw=Math.max(.1,.32-d*.2+S.tools.cau*.06+skLv('fish')*.008);F.zc=F.zw/2+Math.random()*(1-F.zw);F.hits=0;F.need=d>.5?2:1;return}
 if(F.phase==='reel'){if(Math.abs(F.pos-F.zc)<=F.zw/2){F.hits++;sfx('pick');if(F.hits>=F.need){caught(F.id);G.fish=null}else{F.zc=F.zw/2+Math.random()*(1-F.zw);F.v*=1.15}}else{toast('Hụt rồi, cá chạy mất!');sfx('no');G.fish=null}}}
function caught(id){if(!addItem(id))return;S.st.fish++;if(id!=='dep'){S.fishSeen[id]=(S.fishSeen[id]||0)+1;gainXp('fish',Math.round(FISH[id].price/6)+4)}
 toast(id==='dep'?'Vớt được... một chiếc dép.':'Câu được '+ITEMS[id].n+'!',id==='cavang'?'lv':'');G.fx.push({k:'item',id,x:S.px,y:S.py-1.6,t:0,d:1.1})}

// ---------- dân làng ----------
function initNpcs(){const m=G.maps.lang;G.npc={};for(const k in NPCS){const pl=npcPlace(k);const p=m.places[pl];G.npc[k]={k,x:p[0]+.5,y:p[1]+.8,dir:0,walk:0,path:null,pl,hid:!!p[2]}}}
function npcPlace(k){const h=hour();let pl=NPCS[k].sched[0][1];for(const[t,p]of NPCS[k].sched)if(h>=t)pl=p;if(h<NPCS[k].sched[0][0])pl=NPCS[k].sched[NPCS[k].sched.length-1][1];return pl}
function bfs(m,sx,sy,tx,ty){if(sx===tx&&sy===ty)return[];const W=m.w,prev=new Int32Array(W*m.h).fill(-1),q=[sy*W+sx];prev[sy*W+sx]=sy*W+sx;
 while(q.length){const c=q.shift(),cx=c%W,cy=c/W|0;if(cx===tx&&cy===ty)break;for(const[dx,dy]of DIRV){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=W||ny>=m.h)continue;const n=ny*W+nx;if(prev[n]>=0)continue;if(solidAt(m,nx,ny)&&!(nx===tx&&ny===ty))continue;prev[n]=c;q.push(n)}}
 if(prev[ty*W+tx]<0)return null;const path=[];let c=ty*W+tx;while(c!==sy*W+sx){path.unshift([c%W,c/W|0]);c=prev[c]}return path}
function npcU(dt){const m=G.maps.lang,here=S.map==='lang';for(const k in G.npc){const n=G.npc[k];if(n.map)continue;const pl=npcPlace(k);
 if(pl!==n.pl){n.pl=pl;const p=m.places[pl];if(!here){n.x=p[0]+.5;n.y=p[1]+.8;n.hid=!!p[2];n.path=null}else{n.hid=false;n.path=bfs(m,Math.floor(n.x),Math.floor(n.y),p[0],p[1])||[];if(!n.path.length){n.x=p[0]+.5;n.y=p[1]+.8}}}
 if(n.path&&n.path.length&&!n.talking){const[tx,ty]=n.path[0];const gx=tx+.5,gy=ty+.8,dx=gx-n.x,dy=gy-n.y,l=Math.hypot(dx,dy),sp=2.2*dt;
  if(l<=sp){n.x=gx;n.y=gy;n.path.shift();if(!n.path.length){n.hid=!!m.places[n.pl][2];n.walk=0;n.dir=0}else{const[ux,uy]=n.path[0],ex=ux+.5-n.x,ey=uy+.8-n.y,el=Math.hypot(ex,ey)||1,r=Math.min(sp-l,el);n.x+=ex/el*r;n.y+=ey/el*r;n.walk+=dt;n.dir=Math.abs(ex)>Math.abs(ey)?(ex<0?2:3):(ey<0?1:0)}}else{n.x+=dx/l*sp;n.y+=dy/l*sp;n.walk+=dt;n.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0)}}
 else n.walk=0}}
function npcNear(x,y){let best=null,bd=.95;for(const k in G.npc){const n=G.npc[k];if(n.hid||(n.map||'lang')!==S.map)continue;const d=Math.hypot(n.x-x,n.y-y);if(d<bd){bd=d;best=n}}return best}
const hearts=k=>Math.min(10,Math.floor(S.rel[k].pts/250));
function talkNpc(n){const N=NPCS[n.k],R=S.rel[n.k],it=selItem();n.dir=Math.abs(S.px-n.x)>Math.abs(S.py-n.y)?(S.px<n.x?2:3):(S.py<n.y?1:0);
 const gift=it&&ITEMS[it.id]&&!['tool','place','special','chick'].includes(ITEMS[it.id].t);
 if(!R.met){R.met=1;R.pts+=20;R.talk=S.days;return ui.say(n.k,['Ồ, cháu/em là người mới về ở khu vườn cũ phải không?','Tui là '+N.n+', '+N.role.toLowerCase()+' của làng. Có gì cần cứ ghé nha.'],'happy')}
 // sự kiện trái tim
 for(const th of[2,4,6,8,10])if(N.ev[th]&&hearts(n.k)>=th&&!R.ev.includes(th)){R.ev.push(th);const rw=N.evr&&N.evr[th];if(rw)addItem(rw[0],rw[1]);if(typeof heartEv==='function')heartEv(n.k,th);if(n.k==='chuba'&&th===4)S.disc=1;return ui.say(n.k,N.ev[th],'happy',1)}
 if(gift&&R.gift!==S.days){R.gift=S.days;takeItem(it.id,1);const id=it.id;let d=20,mood='',line='Cảm ơn nha.';
  if(N.love.includes(id)){d=80;mood='happy';line='Trời ơi, '+ITEMS[id].n+'! Sao biết tui thích món này vậy?'}else if(N.like.includes(id)){d=45;mood='happy';line='Ồ, '+ITEMS[id].n+' hả? Dễ thương quá, cảm ơn nghen.'}else if(N.hate.includes(id)){d=-40;mood='sad';line='Ờm... cái này thì... thôi để tui cất.'}
  if(typeof giftMul==='function'){const g=giftMul(n.k,id,d);d=g[0];if(g[1])line=g[1]}R.pts=Math.max(0,Math.min(2500,R.pts+d));if(!R.known.includes(id))R.known.push(id);sfx(d>0?'pick':'no');return ui.say(n.k,[line],mood)}
 if(gift&&R.gift===S.days&&R.talk===S.days)return ui.say(n.k,['Hôm nay nhận quà rồi, mai đi nha.']);
 if(R.talk!==S.days){R.talk=S.days;R.pts=Math.min(2500,R.pts+20)}
 const L=N.lines,line=L[(S.days+n.k.length)%L.length];ui.say(n.k,[line],hearts(n.k)>=4?'happy':'')}

// ---------- gà ----------
function initChk(){G.chk=[];if(!S.coop.ok)return;const[x0,y0,x1,y1]=G.maps.farm.yard;for(const c of S.coop.ch)G.chk.push({c,x:x0+.5+Math.random()*(x1-x0),y:y0+.8+Math.random()*(y1-y0),f:1,w:0,tx:null,ty:null,tt:Math.random()*3})}
function chkU(dt){const[x0,y0,x1,y1]=G.maps.farm.yard;for(const k of G.chk){k.tt-=dt;if(k.tt<=0){k.tt=2+Math.random()*4;k.tx=Math.random()<.5?null:x0+.5+Math.random()*(x1-x0);k.ty=y0+.8+Math.random()*(y1-y0)}
 if(k.tx!=null){const dx=k.tx-k.x,dy=k.ty-k.y,l=Math.hypot(dx,dy);if(l<.05){k.tx=null;k.w=0}else{const s=Math.min(l,1.1*dt);k.x+=dx/l*s;k.y+=dy/l*s;k.w+=dt;k.f=dx<0?-1:1}}else k.w=0}}
function petChicken(k){if(k.c.pet){toast(k.c.n+' đang vui rồi.');return}k.c.pet=1;k.c.love=Math.min(1000,k.c.love+15);sfx('chick');G.fx.push({k:'heart',x:k.x,y:k.y-1,t:0,d:1})}

// ---------- vòng lặp ----------
function update(dt){G.t+=dt;if(G.swing>0)G.swing-=dt;if(G.shake>0)G.shake-=dt;
 if(!G.pause){tickTime(dt);movePlayer(dt);npcU(dt);if(S.map==='farm')chkU(dt);fishU(dt)}
 for(const f of G.fx){f.t+=dt;if(f.vx!=null){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=6*dt}}G.fx=G.fx.filter(f=>f.t<f.d);
 for(const t of G.toast)t.t+=dt;G.toast=G.toast.filter(t=>t.t<2.6)}
function movePlayer(dt){if(G.fish){G.moving=0;return}const v=inputVec();G.moving=0;if(!v[0]&&!v[1]){G.walk=0;return}
 const l=Math.hypot(v[0],v[1]),sp=(S.energy<10?2.6:4.4)*dt,dx=v[0]/l*sp,dy=v[1]/l*sp;const m=curMap();
 if(Math.abs(v[0])>Math.abs(v[1]))S.dir=v[0]<0?2:3;else S.dir=v[1]<0?1:0;
 if(!blocked(m,S.px+dx,S.py))S.px+=dx;if(!blocked(m,S.px,S.py+dy))S.py+=dy;G.moving=1;G.walk+=dt;
 for(const e of m.exits||[]){if(Math.floor(S.px)===e.x0||(e.x0===0&&S.px<.4)||(e.x0===m.w-1&&S.px>m.w-.6)){if(S.py>=e.y0&&S.py<e.y1+1){const ny=S.py;S.map=e.to;S.px=e.tx+.5;S.py=ny;ui.fadeMap();initNpcs();break}}}}

function toast(s,k){const o=G.toast.find(t=>t.s===s);if(o){o.t=0;return}G.toast.push({s,k:k||'',t:0});if(G.toast.length>2)G.toast.shift()}
