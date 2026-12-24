'use strict';
// ================= THANH MÁU · NĂNG LƯỢNG · KHÁT NƯỚC (dưới khung ngày) · NÚT CHẠY NHANH =================
// Khát: giảm dần theo giờ trong game, làm việc nặng khát nhanh hơn, trời hè khát nhanh hơn.
// Uống: bấm vào giếng, hoặc đứng cạnh ao/sông/biển bấm hành động. Cà phê ở phố cũng đỡ khát. Ngủ dậy còn 80.
// Khát khô (0): đi chậm, mất máu dần. Chạy nhanh: 4 giây, rồi chờ 8 giây mới chạy lại được.
const KH_RATE=100/(18*60),RUN_T=4,RUN_CD=8;
UIICON.giot=x=>{x.fillStyle='#1a3a6a';x.beginPath();x.moveTo(16,3);x.bezierCurveTo(9,13,6,18,6,21);x.arc(16,21,10,Math.PI,0,true);x.bezierCurveTo(26,18,23,13,16,3);x.fill();
 x.fillStyle='#4aa8f0';x.beginPath();x.moveTo(16,6);x.bezierCurveTo(10,14,8,18,8,21);x.arc(16,21,8,Math.PI,0,true);x.bezierCurveTo(24,18,22,14,16,6);x.fill();P(x,11,18,3,5,'#c8ecff')};
UIICON.chay=x=>{const c='#3a1e0c';P(x,17,3,6,6,c);P(x,13,10,8,9,c);P(x,7,11,7,3,c);P(x,20,12,7,3,c);P(x,10,19,5,4,c);P(x,7,22,4,6,c);P(x,17,19,5,4,c);P(x,20,23,4,6,c);P(x,2,14,4,2,'#c4823e');P(x,1,19,5,2,'#c4823e')};
const khS=()=>{if(S.khat==null)S.khat=100;return S.khat};
function khDrink(n,msg){const k0=khS();if(k0>=99){toast('Chưa khát.');return 0}S.khat=Math.min(100,k0+n);sfx('water');toast(msg||'Uống nước mát, đã khát.');return 1}
// ---- HUD
{const f=buildHud;buildHud=function(){f();const c=$('#clock');if(!c)return;
 c.insertAdjacentHTML('beforeend',`<div id="bars"><div class="br" title="Máu">${img('heart','sm')}<div class="bb"><i id="b_hp"></i></div></div><div class="br" title="Năng lượng">${img('bolt','sm')}<div class="bb"><i id="b_en"></i></div></div><div class="br" title="Khát nước">${img('giot','sm')}<div class="bb"><i id="b_kh"></i></div></div></div>`);
 $('#hud').insertAdjacentHTML('beforeend',`<button id="runb" title="Chạy nhanh (Shift)">${img('chay')}<span></span></button>`);
 $('#runb').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();runGo()})}}
let barK='';{const f=hudU;hudU=function(){f();try{if(!S)return;const hp=Math.max(0,S.hp||0)/(S.hmax||1),en=Math.max(0,S.energy)/(S.emax||1),kh=khS()/100,k=[hp,en,kh].map(v=>v.toFixed(3)).join();
 const rb=$('#runb');if(rb){const on=G.runT>0,cd=G.runCd>0;rb.classList.toggle('on',on);rb.classList.toggle('cd',cd&&!on);const p=on?G.runT/RUN_T:cd?1-G.runCd/RUN_CD:1;rb.style.setProperty('--p',(p*100)+'%')}
 if(k===barK)return;barK=k;const set=(id,p,cs)=>{const e=$('#'+id);if(!e)return;e.style.width=Math.max(0,p*100)+'%';e.style.background=p>.5?cs[0]:p>.25?cs[1]:cs[2]};
 set('b_hp',hp,['#e84a5a','#f08a3a','#ff2a2a']);set('b_en',en,['#5ad85a','#f0c030','#e84a3a']);set('b_kh',kh,['#4aa8f0','#7ab8d8','#d8a040'])}catch(e){}}}
// ---- khát theo thời gian và công việc
let khMin=null,khHurtT=0,khWarn=0;
{const f=update;update=function(dt){f(dt);try{if(mode!=='play'||!S)return;const m=S.min;if(khMin==null||G.pause){khMin=m;return}let d=m-khMin;khMin=m;if(d<0||d>90)d=0;
 if(d){const hot=S.season===1?1.4:1;S.khat=Math.max(0,khS()-d*KH_RATE*hot);
  const k=S.khat;if(k<25&&khWarn!==1){khWarn=1;toast('Khát nước quá! Ra giếng hoặc bờ ao uống nước.')}else if(k>=30)khWarn=0}
 if(khS()<=0){khHurtT-=dt;if(khHurtT<=0){khHurtT=3;if(S.hp>0){S.hp=Math.max(0,S.hp-2);if(S.hp<=0){G.khFaint=1;faint()}}}}
 if(S.cafeD===S.days&&G.khCafe!==S.days){G.khCafe=S.days;S.khat=Math.min(100,khS()+30)}
 if(G.runT>0){G.runT-=dt;if(G.runT<=0){G.runT=0;G.runCd=RUN_CD}}else if(G.runCd>0)G.runCd=Math.max(0,G.runCd-dt)}catch(e){}}}
{const f=useEnergy;useEnergy=function(n){const r=f(n);if(r&&S)S.khat=Math.max(0,khS()-n*.25);return r}}
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);S.khat=Math.max(80,Math.min(100,khS()));khMin=null;return r}}
{const f=toast;toast=function(t,...a){if(G.khFaint&&typeof t==='string'&&t.startsWith('Bạn ngất')){G.khFaint=0;t='Bạn khát khô cổ, ngất xỉu... Hàng xóm cõng về cho uống nước.'}return f(t,...a)}}
// ---- uống: giếng, mặt nước
{const f=useSpot;useSpot=function(sp){if(sp&&sp.k==='well'){const it=selItem();if(!(it&&it.id==='binh'))return khDrink(100,'Múc gàu nước giếng uống, mát lạnh.')||f(sp)}return f.apply(this,arguments)}}
{const f=act;act=function(){try{if(mode==='play'&&S&&!G.pause&&!G.fish){const it=selItem(),m=curMap(),[tx,ty]=frontTile();
 if(!(it&&['binh','cau','chainhua','binhloc'].includes(it.id))&&m&&typeof isWater==='function'&&isWater(m,tx,ty)&&khS()<95){if(typeof nuocRaw==='function')nuocRaw();else khDrink(60,'Vốc nước uống cho đỡ khát.');return}}}catch(e){}return f()}}
// ---- đi chậm khi khát khô; chạy nhanh
function runGo(){if(mode!=='play'||!S||G.pause)return;if(G.runT>0)return;if(G.runCd>0){toast('Còn mệt, chờ '+Math.ceil(G.runCd)+' giây nữa.');return}if(S.energy<1){toast('Hết sức chạy rồi.');return}
 S.energy=Math.max(0,S.energy-1);S.khat=Math.max(0,khS()-.5);G.runT=RUN_T;sfx('ui')}
{const f=movePlayer;movePlayer=function(dt){const k=G.runT>0?1.7:1,s=khS()<=0?.8:1;return f(dt*k*s)}}
addEventListener('keydown',e=>{if(e.key==='Shift'&&mode==='play'&&e.target.tagName!=='INPUT')runGo()});
// ---- hiển thị: ẩn thanh năng lượng dọc cũ và dòng máu cũ
document.head.insertAdjacentHTML('beforeend',`<style>
#en,#hprow{display:none!important}
#bars{display:flex;flex-direction:column;gap:3px;margin-top:4px}
#bars .br{display:flex;align-items:center;gap:5px}
#bars .br .pi{width:16px;height:16px;flex:none}
#bars .bb{flex:1;height:9px;background:#3a2414;border:2px solid #3a1e0c;box-shadow:inset 0 1px 0 #1a0c04}
#bars .bb i{display:block;height:100%;transition:width .3s}
#runb{position:absolute;right:18px;bottom:18px;width:56px;height:56px;border-radius:50%;background:conic-gradient(#e6a850 var(--p,100%),#8a6a4a 0);border:3px solid #3a1e0c;box-shadow:0 3px 0 #1a0c04;display:grid;place-items:center;touch-action:none;padding:0}
#runb .pi{width:30px;height:30px}
#runb.on{background:conic-gradient(#ffd23f var(--p,100%),#c4823e 0);box-shadow:0 0 0 3px #ffd23f88,0 3px 0 #1a0c04}
#runb.cd .pi{opacity:.5}
@media (pointer:coarse){#runb{right:66px;bottom:122px}}
@media (pointer:coarse) and (max-height:430px){#runb{right:62px;bottom:96px;width:50px;height:50px}}
@media (max-height:430px){#bars{gap:2px;margin-top:2px}#bars .bb{height:7px}#bars .br .pi{width:13px;height:13px}}
</style>`);
