'use strict';
// ================= HỆ THỐNG LEVEL =================
// Lv.1–200 là hành trình chính (8 giai đoạn), Lv.200 trở đi là Level vô hạn với Thần Thoại Điểm.
// EXP lên cấp: 80 × L^2,05 (needB trong game.js). Đột phá ở Lv.40/60/80/100/125/150/175/200:
// EXP vẫn nhận, phần dư nằm trong kho chờ (tối đa 2 lần EXP cấp kế tiếp), thất bại không mất EXP.
// Level độc lập với Cảnh giới, Tinh thông và Chức nghiệp.
const LV_STAGE=[[20,'Khai Nguyên'],[40,'Tân Hành Giả'],[60,'Tinh Anh'],[80,'Đại Sư'],[100,'Huyền Giả'],[125,'Truyền Thuyết'],[150,'Thánh Vực'],[200,'Thần Thoại']];
const lvStageI=l=>{const i=LV_STAGE.findIndex(s=>l<=s[0]);return i<0?7:i};
const lvStageN=l=>l>200?'Thần Thoại · Vô Hạn':LV_STAGE[lvStageI(l)][1];
// HP và MP tự tăng mỗi cấp theo chức nghiệp (tới Lv.200)
const LV_GROW={knight:[18,5],archer:[12,8],barb:[20,4],rogue:[13,7],mage:[8,20],cleric:[12,17],
 saint:[15,8],necro:[9,19],dragoon:[18,6],windsage:[12,10],_:[14,6]};
const LV_GATE=[40,60,80,100,125,150,175,200];
const LV_MS={10:'Mở tổ đội',20:'Mở chuyên môn hóa',30:'Mở phụ bản nâng cao',40:'Đột phá I',50:'Mở trang bị cấp cao',60:'Đột phá II',70:'Mở Boss khu vực',
 80:'Đột phá III',90:'Mở nguyên tố nâng cao',100:'Đột phá IV',110:'Mở Dungeon truyền thuyết',125:'Đột phá V',140:'Mở bản đồ Thánh Vực',150:'Đột phá VI',
 160:'Mở Raid Boss cổ đại',175:'Đột phá VII',190:'Mở thử thách Thần Thoại',200:'Đại đột phá · Level vô hạn'};
const LV_ROMAN=['I','II','III','IV','V','VI','VII','VIII'];
const lvOldNeed=l=>Math.round(50+l*40+l*l*6);

// ---- dữ liệu và chuyển bản lưu cũ ----
function lvS(){if(!S)return null;S.lvB=S.lvB||{};if(S.xpP==null)S.xpP=0;S.myt=S.myt||{luc:0,the:0,hon:0,bo:0};
 if(S.lvV!==2){const L=S.lv,o=L<200?lvOldNeed(L):Math.round(lvOldNeed(199)*Math.pow(1.5,L-199));S.xp=Math.round(Math.min(.999,(S.xp||0)/Math.max(1,o))*needB(L));
  for(const g of LV_GATE)if(g<L)S.lvB[g]=1;S.lvV=2}return S}

// ---- cấp độ vùng và hệ số EXP ----
// Thế Giới (0–9) Lv.1–80 · Thượng Giới (10–19) 81–125 · Hỗn Nguyên (20–29) 126–150 · Vô Cực (30–49) 151–200; mỗi Chu Kỳ Mới +20
function lvZone(){const i=REG?(REG.id??REGIONS.indexOf(REG)):0;let z;
 if(i<10)z=1+Math.round(i*8.8);else if(i<20)z=81+Math.round((i-10)*4.9);else if(i<30)z=126+Math.round((i-20)*2.7);else z=151+Math.round(Math.min(19,i-30)*2.6);
 return z+20*(S.cyc||0)}
function lvFoeLv(f){const F=FOES[f.type];if(f.type==='mirror')return S.lv;return lvZone()+(f.elite?2:0)+(F&&F.boss?3:0)}
function lvDiffMul(fl){const d=fl-Math.min(S.lv,200);return d>5?1.2:d>=-5?1:d>=-10?.7:d>=-15?.4:d>=-20?.15:.05}
// EXP từ mọi nguồn được quy về thang EXP mới, nên số trận cần để lên cấp gần như cũ
const lvBaseK=()=>{const L=Math.min(S.lv,200);return needB(L)/lvOldNeed(Math.min(L,199))};
function lvXpMul(n){if(!S||n<=0)return n;let k=lvBaseK();
 const f=G&&G.xpFoe;if(f&&f.type!=='dummy'){k*=lvDiffMul(lvFoeLv(f));if(f.home!=null&&Math.abs(f.x-f.home)>1100)k*=.5}return n*k}
{const _kf=killFoe;killFoe=function(f){const o=G.xpFoe;G.xpFoe=f;try{return _kf.apply(this,arguments)}finally{G.xpFoe=o}}}

// ---- đột phá ----
const lvGated=()=>!!S&&LV_GATE.includes(S.lv)&&!lvS().lvB[S.lv];
const lvCap=()=>2*needB(S.lv+1);
function lvPend(){const ex=S.xp-need();if(ex<=0)return;S.xp=need();const was=S.xpP;S.xpP=Math.min(lvCap(),S.xpP+ex);
 if(!was&&G&&P)callout('Cần đột phá · Lv.'+S.lv,'#ffd166',P.x,P.y-150,1)}
function lvUpMsg(){const L=S.lv,a=[];if(L<=200)a.push('+5 điểm chỉ số');else if((L-200)%5===0)a.push('+1 Thần Thoại Điểm');
 if(LV_MS[L])a.push(LV_MS[L]);if(L<=200&&lvStageI(L)!==lvStageI(L-1))a.push('Giai đoạn mới: '+lvStageN(L));if(lvGated())a.push('Cần đột phá để lên tiếp');return a.join(' · ')}
const LV_TRY_T=150;
function lvTrialCan(){if(!lvGated())return'Chưa tới mốc đột phá';if(G.bt)return'Đang thử thách';if(G.inst||G.arena||G.mbTry||G.raid)return'Không dùng được ở đây';
 if(P.x<VEND+200||P.x>ARENA[0]-200)return'Ra vùng hoang dã để đột phá';if(G.t<(G.btCd||0))return'Chờ '+Math.ceil(G.btCd-G.t)+' giây';return''}
function lvMkType(id,base,n){if(!FOES[base])base=Object.keys(FOES).find(k=>!FOES[k].boss&&k!=='dummy');FOES[id]={...FOES[base],n,xp:0,gold:[0,0],tint:'#ffd166',base:FOES[base].base||base};
 if(LOOK[base]&&!LOOK[id])LOOK[id]=LOOK[base];if(EYEC[base]&&!EYEC[id])EYEC[id]=EYEC[base]}
function lvTrialStart(){const why=lvTrialCan();if(why){callout(why,'#ff9a9a',P.x,P.y-140);sfx('nope');return}
 const gi=LV_GATE.indexOf(S.lv),k=1+gi*.08;lvMkType('btm','skel','Ảo Ảnh Thử Luyện');lvMkType('btb','golem','Thủ Vệ Đột Phá');
 FOES.btm.dmg=Math.round(D.hp*.035*k);FOES.btb.dmg=Math.round(D.hp*.07*k);
 G.bt={gi,k,t:LV_TRY_T,w:0,hpM:Math.round(D.atk*5*k),hpB:Math.round((D.atk*40+D.hp)*k)};closeSys();P.hp=D.hp;P.mp=D.mp;P.cd=[0,0,0];
 callout('ĐỘT PHÁ Lv.'+S.lv+' · '+LV_ROMAN[gi],'#ffd166',P.x,P.y-170,1);sfx('ult');lvWave()}
function lvSpawn(type,hp,x){x=clamp(x,VEND+80,ARENA[0]-80);const f=mkFoe(type,x,clamp(P.y+rand(-50,50),TOP,BOT),x);f.max=f.hp=hp;f.aggro=8;f.bt=1;f.face=Math.sign(P.x-x)||1;G.foes.push(f);
 for(let i=0;i<14;i++)part({x:x+rand(-20,20),y:f.y,z:-rand(0,80),vz:-rand(40,120),d:rand(.5,1),s:rand(2,4),col:'#ffd166',add:1});return f}
function lvWave(){const B=G.bt;B.w++;if(B.w<=3){for(let i=0;i<4;i++)lvSpawn('btm',B.hpM,P.x+(i%2?1:-1)*rand(220,380));callout('Đợt '+B.w+'/3','#ffe9a8',P.x,P.y-140)}
 else{const f=lvSpawn('btb',B.hpB,P.x+P.face*300);f.elite=1;callout('Thủ Vệ Đột Phá','#ffd166',f.x,f.y-150,1);G.shake=10;sfx('boom')}}
function lvTrialEnd(ok){const B=G.bt;if(!B)return;G.bt=null;G.btCd=G.t+(ok?0:30);for(const f of G.foes)if(f.bt&&!f.dead){f.dead=1;f.deadT=0;f.hp=0}
 if(!ok){ui.sys('<b>Đột phá thất bại</b>','EXP giữ nguyên. Thử lại sau 30 giây.','lvl');sfx('nope');return}
 const g=S.lv;S.lvB[g]=1;S.xp=Math.max(0,S.xp-need());S.lv++;if(S.lv<=200)S.pts+=5;S.xp+=S.xpP;S.xpP=0;let n=1;
 while(S.xp>=need()&&!lvGated()){S.xp-=need();S.lv++;if(S.lv<=200)S.pts+=5;n++}if(lvGated())lvPend();
 if(g===200&&TITLES.mythic)grantTitle('mythic');checkUnlocks();refresh();P.hp=D.hp;P.mp=D.mp;fx('lvl',P.x,P.y,{d:1.6});sparkRise(P.x,P.y,'#ffd166',60);G.shake=10;sfx('lvl');
 ui.sys('<b>Đột phá thành công!</b> Lv.'+S.lv,(g===200?'Mở Level vô hạn và Thần Thoại Điểm':'+'+n+' cấp · '+lvStageN(S.lv)),'lvl');save()}
{const _su=secretsU;secretsU=function(dt){_su(dt);const B=G&&G.bt;if(!B||mode!=='play')return;B.t-=dt;
 if(P.dead)return;if(B.t<=0){lvTrialEnd(0);return}if(!G.foes.some(f=>f.bt&&!f.dead)){if(B.w>=4)lvTrialEnd(1);else lvWave()}}}
// chết khi đang đột phá không bị trừ EXP
{const _rs=respawn;respawn=function(){const xp=S.xp,bt=G&&G.bt;const r=_rs.apply(this,arguments);if(bt){S.xp=xp;lvTrialEnd(0)}return r}}
if(typeof TITLES!=='undefined')TITLES.mythic={n:'Thần Thoại',d:'Vượt Đại đột phá Lv.200 · +5 mọi chỉ số',b:{all:5}};

// ---- Thần Thoại Điểm (sau Lv.200) ----
const MYT=[
 {k:'luc',n:'Thần Lực',col:'#ff8a5a',d:'+1,5% sát thương mỗi điểm',m10:'+10% sát thương chí mạng',m20:'+5% sát thương'},
 {k:'the',n:'Thần Thể',col:'#ffd166',d:'+2% máu, +0,4% giảm sát thương mỗi điểm',m10:'Hồi 1% máu mỗi giây khi dưới nửa máu',m20:'+4% giảm sát thương'},
 {k:'hon',n:'Thần Hồn',col:'#b98cff',d:'+2% năng lượng, +0,4% giảm hồi chiêu mỗi điểm',m10:'Cơ chế nguyên tố ×1,1',m20:'Cơ chế nguyên tố ×1,2'},
 {k:'bo',n:'Thần Bộ',col:'#7af0c8',d:'+0,8% tốc chạy, +0,4% né tránh mỗi điểm',m10:'+5% tốc đánh',m20:'+4% né tránh'}];
const MYT_MAX=20,MYT_RESET=100000;
const mytAll=()=>S&&S.lv>200?Math.floor((S.lv-200)/5):0;
const mytUsed=()=>{const m=lvS().myt;return m.luc+m.the+m.hon+m.bo};
const mytFree=()=>Math.max(0,mytAll()-mytUsed());
{const _dv=derive;derive=function(){const d=_dv.apply(this,arguments);if(!S||!S.myt)return d;const m=S.myt;
 if(m.luc){d.atk=Math.round(d.atk*(1+.015*m.luc+(m.luc>=20?.05:0)));if(m.luc>=10)d.sk.critdmg=(d.sk.critdmg||0)+.1}
 if(m.the){d.hp=Math.round(d.hp*(1+.02*m.the));d.def=Math.min(.75,d.def+.004*m.the+(m.the>=20?.04:0))}
 if(m.hon){d.mp=Math.round(d.mp*(1+.02*m.hon));d.cdr=Math.min(.5,d.cdr+.004*m.hon)}
 if(m.bo){d.spd*=1+.008*m.bo;d.sk.evade=Math.min(.4,(d.sk.evade||0)+.004*m.bo+(m.bo>=20?.04:0));if(m.bo>=10)d.aspd*=1.05}return d}}
if(typeof mbW==='function'){const _w=mbW;mbW=function(){const W=_w();const h=S&&S.myt?S.myt.hon:0;const k=h>=20?1.2:h>=10?1.1:1;if(k>1)for(const c in W)W[c]*=k;return W}}
{const _su2=secretsU;secretsU=function(dt){_su2(dt);if(S&&S.myt&&S.myt.the>=10&&P&&!P.dead&&P.hp<D.hp*.5)P.hp=Math.min(D.hp,P.hp+D.hp*.01*dt)}}

// ---- bảng Cấp Độ ----
function lvPanel(){lvS();const L=S.lv,si=lvStageI(Math.min(L,200)),gated=lvGated(),nx=Object.keys(LV_MS).map(Number).find(x=>x>L);
 const pct=Math.min(100,S.xp/need()*100);
 const st=LV_STAGE.map((s,i)=>`<span class="lvsc${i<si?' ok':i===si?' on':''}" title="${s[1]}">${LV_ROMAN[i]}</span>`).join('');
 let h=`<div class="lvp"><div class="lvh"><b>Lv.${L}</b><span>${lvStageN(L)}</span><small>Vùng · Lv.${lvZone()}</small></div><div class="lvst">${st}</div>
 <div class="lvbar"><i style="width:${pct}%"></i><em>${L>=200?'Thần Thoại EXP':'EXP'} ${fmt(S.xp)} / ${fmt(need())}</em></div>`;
 if(gated){const why=lvTrialCan();h+=`<div class="lvbar p"><i style="width:${Math.min(100,S.xpP/lvCap()*100)}%"></i><em>Chờ đột phá ${fmt(S.xpP)} / ${fmt(lvCap())}</em></div>
  <button class="sbtn lvbt" data-lvbt="1"${why&&why!=='Ra vùng hoang dã để đột phá'?' disabled':''}>⚔ Đột phá ${LV_ROMAN[LV_GATE.indexOf(L)]} · Lv.${L} → ${L+1}</button><div class="lvwhy${why?' warn':''}">${why||'3 đợt quái + Thủ Vệ · '+LV_TRY_T+' giây · thua không mất EXP'}</div>`}
 if(nx)h+=`<div class="lvms">Mốc tiếp <b>Lv.${nx}</b> · ${LV_MS[nx]}</div>`;
 if(L>=200){h+=`<div class="lvmh">Thần Thoại Điểm <b>${mytFree()}</b> / ${mytAll()} <button class="sbtn" data-mytr="1"${mytUsed()?'':' disabled'}>↺ ${fmt(MYT_RESET)} vàng</button></div><div class="lvmy">`+
  MYT.map(t=>{const v=S.myt[t.k];return`<div class="lvmc" style="--c:${t.col}"><b>${t.n}</b><span>${v}/${MYT_MAX}</span><small>${t.d}</small><small class="${v>=10?'ok':''}">10 · ${t.m10}</small><small class="${v>=20?'ok':''}">20 · ${t.m20}</small><button class="sbtn" data-myt="${t.k}"${!mytFree()||v>=MYT_MAX?' disabled':''}>+1</button></div>`}).join('')+'</div>'}
 else h+=`<div class="lvms dim">Lv.200 · mở Level vô hạn và Thần Thoại Điểm (1 điểm mỗi 5 cấp)</div>`;
 return h+'</div>'}
if(typeof EXTRA_P!=='undefined'){EXTRA_P.lv=lvPanel;const _xtLV=extraTabs;extraTabs=function(){return[..._xtLV(),['lv','Cấp Độ']]}}
if(typeof SG!=='undefined'&&SG[0]&&!SG[0].tabs.includes('lv'))SG[0].tabs.splice(1,0,'lv');
$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-lvbt],[data-myt],[data-mytr]');if(!b||b.disabled)return;e.stopPropagation();
 if(b.dataset.lvbt){const w=lvTrialCan();if(w&&typeof closeSys==='function')closeSys();lvTrialStart();return}
 if(b.dataset.myt){if(!mytFree()||S.myt[b.dataset.myt]>=MYT_MAX)return;S.myt[b.dataset.myt]++;refresh();sfx('ting')}
 if(b.dataset.mytr){if(S.gold<MYT_RESET){callout('Không đủ vàng','#ff9a9a');sfx('nope');return}S.gold-=MYT_RESET;S.myt={luc:0,the:0,hon:0,bo:0};refresh();sfx('ui')}
 save();renderSys()});
{const st=document.createElement('style');st.textContent=`
.lvp{display:flex;flex-direction:column;gap:8px}.lvh{display:flex;align-items:baseline;gap:10px}.lvh b{font-size:30px;color:#ffd166}.lvh span{font-size:17px;color:#fff1c1;font-weight:700}.lvh small{margin-left:auto;opacity:.65}
.lvst{display:flex;gap:4px}.lvsc{flex:1;text-align:center;padding:3px 0;border-radius:6px;background:rgba(255,255,255,.06);font-size:11px;opacity:.5}.lvsc.ok{opacity:.85;background:rgba(255,209,102,.18)}.lvsc.on{opacity:1;background:#ffd166;color:#2a1a00;font-weight:800}
.lvbar{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.4);overflow:hidden;border:1px solid rgba(255,255,255,.12)}.lvbar i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#c47a12,#ffd166)}
.lvbar.p i{background:linear-gradient(90deg,#6a3ad0,#c8a0ff)}.lvbar em{position:relative;display:block;text-align:center;font-style:normal;font-size:12px;line-height:20px;font-weight:700;text-shadow:0 1px 2px #000}
.lvbt{font-size:15px;padding:8px}.lvwhy{text-align:center;font-size:12.5px;opacity:.75}.lvwhy.warn{opacity:1;color:#ffd166;font-weight:700}.lvms{font-size:13px;opacity:.9}.lvms.dim{opacity:.55}.lvmh{display:flex;align-items:center;gap:8px;font-size:14px}.lvmh b{color:#ffd166;font-size:18px}.lvmh button{margin-left:auto}
.lvmy{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.lvmc{display:flex;flex-direction:column;gap:2px;padding:6px;border-radius:8px;border:1px solid var(--c);background:rgba(0,0,0,.25)}.lvmc b{color:var(--c)}.lvmc small{font-size:10.5px;opacity:.6}.lvmc small.ok{opacity:1;color:var(--c)}`;document.head.appendChild(st)}
// chuyển bản lưu ngay khi vào game
{const _bp=beginPlay;beginPlay=function(){try{lvS()}catch(e){}const r=_bp.apply(this,arguments);try{refresh()}catch(e){}return r}}

// ---- nhắc đột phá trên ảnh đại diện: nhấp nháy, bấm để mở bảng Cấp Độ ----
(()=>{const port=document.getElementById('port');if(!port)return;const b=document.createElement('button');b.id='lvbtn';b.hidden=true;b.textContent='Đột phá';port.appendChild(b);
 b.addEventListener('click',e=>{e.stopPropagation();if(typeof openSys==='function')openSys('lv')});
 const st=document.createElement('style');st.textContent=`#lvbtn{position:absolute;left:50%;bottom:-14px;transform:translateX(-50%);pointer-events:auto;cursor:pointer;z-index:3;white-space:nowrap;font:800 11px 'Be Vietnam Pro',sans-serif;color:#2a1a00;background:linear-gradient(#ffe48a,#ffb83a);border:1px solid #fff2c0;border-radius:9px;padding:2px 8px;box-shadow:0 0 10px #ffb83a;animation:lvbp 1.2s ease-in-out infinite}@keyframes lvbp{50%{box-shadow:0 0 18px #ffd166;transform:translateX(-50%) scale(1.08)}}`;document.head.appendChild(st);
 let last=-1;const _su=secretsU;secretsU=function(dt){_su(dt);const on=!!(S&&P&&lvGated()&&S.xp>=need()&&!G.bt)?1:0;if(on!==last){last=on;b.hidden=!on;
  if(on&&G&&!(S.lvHint>=S.lv)){S.lvHint=S.lv;later(1,()=>ui.sys('<b>Cần đột phá · Lv.'+S.lv+'</b>','Đầy EXP rồi. Ra bãi quái, mở Hệ Thống › Cấp Độ và bấm Đột phá (hoặc bấm nút vàng dưới ảnh đại diện).','lvl'))}}}})();
