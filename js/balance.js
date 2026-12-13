'use strict';
// ================= CÂN BẰNG: ĐỘ KHÓ & SỨC MẠNH CÁC CHỨC =================
// Mục tiêu:
//  · Quái thường trâu và đau hơn, cho ít kinh nghiệm hơn: phải đánh quái lâu hơn mới đủ sức (FOE_HPM/FOE_DMM và kinh nghiệm chỉnh trong game.js).
//  · Trùm mạnh bằng sức của 4 người chơi: máu ×4 so với trước. Đi tổ đội 4 người là vừa sức, đánh một mình phải né giỏi và đánh lâu.
//    Tổ đội tới 4 người không làm trùm mạnh thêm; từ người thứ 5 mỗi người +80% máu trùm.
//  · Đòn của trùm đau hơn 60%: đứng ăn đòn là ngã, phải né.
//  · Trùm áp đảo: mỗi đòn đánh thật của trùm luôn gây ít nhất 14% máu tối đa (trước khiên và Thánh Thuẫn): khoảng 7 lần sai là ngã,
//    lên cấp cao hay chồng máu cũng không đứng chịu đòn được. Né, khiên, hồi máu của đồng đội mới là cách sống.
//  · Trùm phẫn nộ sau 3 phút: đòn ×2,2. Tổ đội phải đủ sát thương và phối hợp; đánh một mình gần như không kịp.
//  · Phải đủ cấp của trùm và xong hết nhiệm vụ của ải mới vào được đấu trường.
//  · Sát thương các chức được nhân hệ số để đánh lâu dài ngang nhau (đo bằng bài thử cùng cấp, cùng cách cộng điểm).
const BAL={bossHp:4,bossStag:2.5,bossDmg:1.6,partyFree:4,partyExtra:.8,bossFloor:.14,enrageT:180,enrageM:2.2,instHp:2,instFloor:.1};
// phó bản (Tháp Vô Tận, hầm ngục hằng ngày) là nơi farm một mình: trùm trong đó máu ×2, sàn sát thương 10%
// hệ số sát thương theo chức (1 = giữ nguyên)
// Đo: cùng cấp 120, dồn hết điểm vào chỉ số tấn công, đánh 1 mục tiêu và 6 mục tiêu (trung bình nhân), so với mặt bằng ~4,3.
// Chức gây sát thương về mặt bằng; nghề ẩn cao hơn 15%; Hiệp sĩ (đỡ đòn) và Mục sư (hồi máu) cố ý thấp hơn vì có vai trò riêng.
const BAL_CLS={knight:1.8,archer:.93,barb:1.08,rogue:1.11,mage:.81,cleric:1,saint:.28,necro:1.6,dragoon:1.22,windsage:.29};
// ---- trùm ----
const _bhuBAL=bossHpUp;bossHpUp=function(f){const had=f.hpUp;const r=_bhuBAL.apply(this,arguments);
 if(!had&&f.hpUp&&!f.balB){f.balB=1;const hm=G&&G.inst?BAL.instHp:balGroupHp();f.max=Math.round(f.max*hm);f.hp=Math.round(f.hp*hm);f.stag=Math.round((f.stag||0)*BAL.bossStag)}return r};
// máu trùm theo số người thật sự cùng đánh (người chơi cùng vùng/tổ đội + nhà thám hiểm trong tổ đội tính 0,6 người):
// 1 người ×1,6 · 2 người ×2,4 · 3 người ×3,2 · 4 người ×4 (đủ sức 4 người như cũ). Từ người thứ 5 vẫn +80% mỗi người (mpScaleBoss).
function balGroupN(){let n=1;try{const mp=(typeof mpBossAllowed==='function'&&mpBossAllowed()&&MP.bok&&MP.bok.n)?MP.bok.n-1:(typeof mpMatesHere==='function'?mpMatesHere().length:0);n+=mp;
 if(typeof avParty!=='undefined')n+=avParty.length*.6}catch(e){}return Math.min(BAL.partyFree,n)}
function balGroupHp(){return BAL.bossHp*(.4+.6*(balGroupN()-1)/(BAL.partyFree-1))}
const _bdmBAL=bossDmgMul;bossDmgMul=function(t){return _bdmBAL(t)*BAL.bossDmg};
// tổ đội: trùm đã tính sẵn sức 4 người
if(typeof mpScaleBoss==='function')mpScaleBoss=function(f){if(f.mpS)return;f.mpS=1;bossHpUp(f);
 const n=(typeof mpBossAllowed==='function'&&mpBossAllowed())?Math.max(0,((MP.bok&&MP.bok.n)||1)-1):(typeof mpMatesHere==='function'?mpMatesHere().length:0);
 const over=Math.max(0,n+1-BAL.partyFree);if(over>0){const k=1+BAL.partyExtra*over;f.max=Math.round(f.max*k);f.hp=Math.round(f.hp*k)}
 callout(n+1>=BAL.partyFree?'Tổ đội '+(n+1)+' người · vừa sức':'Trùm tổ đội · '+(n+1)+'/'+BAL.partyFree+' người','#8fe3a8',f.x,f.y-230)};
// lần đầu gặp trùm khi đi một mình: nhắc
const _sbBAL=startBoss;startBoss=function(f){const was=f&&f.mode;const r=_sbBAL.apply(this,arguments);
 if(was==='idle'&&f.mode!=='idle'&&!(typeof mpMatesHere==='function'&&mpMatesHere().length)&&!(S.balTip>=3)){S.balTip=(S.balTip||0)+1;
  later(1.2,()=>ui.sys('<b style="color:#ff8a6a">TRÙM TỔ ĐỘI</b>','Máu trùm theo số người cùng đánh (một mình ít máu nhất, đủ 4 người là trâu nhất). Đòn trùm vẫn rất đau: phải né!','new'))}return r};
// ---- hệ số sát thương theo chức ----
const _drvBAL=derive;derive=function(){const d=_drvBAL.apply(this,arguments);const m=S&&BAL_CLS[S.cls];if(m&&m!==1)d.atk=Math.round(d.atk*m);return d};
// ---- phải xong hết nhiệm vụ của ải mới được đánh trùm ----
// Nhiệm vụ trùm của ải = nhiệm vụ cuối cùng (trừ nhiệm vụ bước qua cổng) có reg trùng vùng hiện tại.
function balBossQ(rid){let bi=-1;MAINQ.forEach((q,i)=>{if((q.reg||0)===rid&&!/^gate/.test(q.id))bi=i});return bi}
function balBossLv(f){const F=f&&FOES[f.type];return F&&F.lv&&S.lv<F.lv?F.lv:0}
function balBossLock(){if(!S||!REG||S[REG.bk])return 0;const bi=balBossQ(REG.id||0);if(bi<0||S.q>=bi)return 0;
 const left=MAINQ.filter((q,i)=>i>=S.q&&i<bi&&(q.reg||0)===(REG.id||0)).length;return left||0}
const _sbLock=startBoss;startBoss=function(f){if(f&&f.mode==='idle'&&!f.mir){const left=balBossLock(),lv=balBossLv(f);if(left||lv){P.x=Math.min(P.x,ARENA[0]+20);P.kb=0;
  if(!G.balLT||G.t-G.balLT>3){G.balLT=G.t;const why=left?'Còn '+left+' nhiệm vụ của ải chưa xong':'Cần đạt cấp '+lv+' (hiện '+S.lv+')';callout(why,'#ffb36b',P.x,P.y-140);
   ui.sys('<b style="color:#ffb36b">CHƯA THỂ KHIÊU CHIẾN TRÙM</b>',(left?'Hoàn thành hết nhiệm vụ của ải này trước (còn '+left+'). ':'')+(lv?'Trùm cấp '+lv+': hãy đánh quái, lên cấp và nâng trang bị trước khi khiêu chiến.':''),'new');sfx('nope')}return}}
 return _sbLock.apply(this,arguments)};

// ---- trùm áp đảo: sàn sát thương theo máu tối đa + phẫn nộ theo thời gian ----
const _hpBAL=hurtP;hurtP=function(dmg,src){if(src&&src.type&&FOES[src.type]&&FOES[src.type].boss&&D&&!src.mir){const F=FOES[src.type],bm=bossDmgMul(src.type);
  let d=dmg;if(dmg>=F.dmg*.6){const need=D.hp*(G&&G.inst?BAL.instFloor:BAL.bossFloor)*(src.rd&&src.rd.tr==='ba'?1.4:1)*(1-((D.g3&&D.g3.crres)||0))/Math.max(.05,1-(D.def||0))/bm;if(d<need)d=need}
  if(src.balEnr)d*=BAL.enrageM;dmg=d}
 return _hpBAL.call(this,dmg,src)};
const _upBAL=update;update=function(rdt){_upBAL(rdt);const f=G&&G.boss;if(f&&!f.dead&&!f.balEnr&&G.bossStart!=null&&f.mode!=='idle'&&G.t-G.bossStart>BAL.enrageT){f.balEnr=1;
 try{callout('TRÙM PHẪN NỘ! ĐÒN ĐÁNH ×'+String(BAL.enrageM).replace('.',','),'#ff3030',f.x,f.y-220,1);ring(f.x,f.y,300,'#ff3030');G.shake=Math.max(G.shake,16);sfx('roar');
  ui.sys('<b style="color:#ff5050">TRÙM PHẪN NỘ</b>','Đã quá '+Math.round(BAL.enrageT/60)+' phút. Từ giờ mỗi đòn của trùm mạnh gấp '+String(BAL.enrageM).replace('.',',')+' lần.','new')}catch(e){}}};

// ===== TRANG BỊ: SỨC MẠNH CÓ GIỚI HẠN (bản 1211i) =====
// Trước đây đồ tốt nhất + cường hoá + sao + rèn nhân sát thương ~×32 và máu ~×12: chỉ số áp đảo kỹ năng.
// Nay mỗi chỉ số của trang bị đi qua đường cong bão hoà soft(x,c)=c·x/(x+c): món đầu tiên tăng gần đủ,
// càng chồng nhiều càng ít thêm. Đồ tốt nhất max mọi thứ ≈ ×5 sát thương, ×3,4 máu (≈30% sức mạnh tổng).
const GEAR_SOFT={dmg:4,hp:3,main:180,crit:.4,spd:.6,aspd:.6,mp:300,gold:1.2};
const gearSoft=(x,c)=>x>0?c*x/(x+c):x;
const _eqStatsBAL=eqStats;eqStats=function(){const Q=_eqStatsBAL.apply(this,arguments);for(const k in GEAR_SOFT)if(Q[k])Q[k]=k==='main'||k==='mp'?Math.round(gearSoft(Q[k],GEAR_SOFT[k])):gearSoft(Q[k],GEAR_SOFT[k]);return Q};

// ===== CỔNG VÙNG: PHẢI MỞ RƯƠNG BÁU CỦA TRÙM =====
// Hạ trùm xong rương báu rơi ra; còn rương trùm vùng này chưa mở thì phong ấn cổng chưa tan.
function balChestPend(){if(!S||!S.bch||!REG)return 0;let n=0;for(const b of S.bch)if(b.r===REG.id&&(!b.bt||b.bt===REG.boss))n++;return n}
const balGateLock=()=>bossDone()&&balChestPend()>0;
function balGateClamp(){if(!P||!balGateLock()||P.x<=GATE_X-95)return;P.x=GATE_X-95;
 if(G.t>(G.chMsg||0)){G.chMsg=G.t+3;callout('Mở rương báu của trùm để phá phong ấn cổng! (còn '+balChestPend()+')','#ffd166',P.x,P.y-120)}}
const _updGateBAL=update;update=function(dt){if(mode==='play')balGateClamp();_updGateBAL(dt);if(mode==='play')balGateClamp()};
const _travelBAL=travel;travel=function(to,x,y){if(REG&&to===REG.id+1&&P&&P.x>GATE_X-200&&balGateLock()){balGateClamp();return}return _travelBAL(to,x,y)};
// thông báo hạ trùm lần đầu: nhắc mở rương
const _uiSysBAL=ui.sys;ui.sys=function(t,m){if(typeof m==='string'&&m.indexOf('Phong ấn trên')===0)m='Mở rương báu trùm vừa đánh rơi để phá phong ấn trên '+REG.gateN+', rồi đi về phía đông.';return _uiSysBAL.apply(this,[t,m].concat([].slice.call(arguments,2)))};

// ===== HIỂN THỊ: tổng chỉ số trang bị và mức thực nhận =====
const _rInvBAL=renderInv;renderInv=function(){const r=_rInvBAL.apply(this,arguments);try{const box=$('#sysc');if(!box||!S||!S.eq||(ui.inv&&ui.inv.g3v&&ui.inv.g3v!=='core'))return r;
 const raw=_eqStatsBAL(),eff=eqStats(),pc=v=>'+'+Math.round(v*100)+'%',row=(n,a,b)=>a?`<span>${n} <s>${a}</s> → <b>${b}</b></span>`:'';
 let el=box.querySelector('.balgear');if(!el){el=document.createElement('div');el.className='balgear';const cap=box.querySelector('.bag .cap');if(cap)cap.before(el);else box.appendChild(el)}
 el.innerHTML='<i title="Chỉ số trang bị càng chồng cao càng giảm dần hiệu lực: đồ tốt giúp sức, nhưng thắng trùm là nhờ kỹ năng và đồng đội.">Hiệu lực trang bị</i>'+row('Sát thương',raw.dmg&&pc(raw.dmg),pc(eff.dmg||0))+row('Máu',raw.hp&&pc(raw.hp),pc(eff.hp||0))+row('Chỉ số chính',raw.main&&('+'+raw.main),'+'+(eff.main||0))}catch(e){}return r};
{const st=document.createElement('style');st.textContent=`.balgear{grid-column:1/-1;margin:4px 4px 2px;padding:4px 10px;border-radius:10px;background:rgba(10,14,30,.55);border:1px solid rgba(255,255,255,.12);font:600 12px/1.45 'Baloo 2',sans-serif;color:#cfe3ff;display:flex;flex-wrap:wrap;gap:4px 14px;align-items:center}
.balgear i{font-style:normal;color:#ffd166;font-weight:800}.balgear s{opacity:.55}.balgear b{color:#8fe3a8}.balgear em{display:none}
.bag .btabs button:not(.g3tb){white-space:nowrap;padding-left:calc(.5*var(--u));padding-right:calc(.5*var(--u))}
.bag .bgrid{min-height:calc(var(--cs)*2 + .6*var(--u) + 4px)}`;document.head.appendChild(st)}

// đánh trúng trùm khi nó còn ngủ (chưa vào trận) thì không mất máu → nhắc cách khiêu chiến
{const _d=dmgFoe;dmgFoe=function(f,mul,o){if(f&&!f.mir&&f.mode==='idle'&&FOES[f.type]&&FOES[f.type].boss&&!f.hb&&G&&!G.inst&&(!G.balIdT||G.t-G.balIdT>4)){G.balIdT=G.t;
  callout('Trùm đang ngủ · bước vào hang để khiêu chiến','#ffd166',f.x,f.y-200)}return _d.apply(this,arguments)}}
