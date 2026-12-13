'use strict';
// ================= NHÀ THÁM HIỂM CÓ Ý THỨC RIÊNG =================
// Mỗi người tự quyết mình phát triển ra sao — không theo bảng cố định:
// • Cộng điểm theo trải nghiệm: gục nhiều thì dồn Thể lực, thấy đánh chậm thì dồn chỉ số công, đôi khi nổi hứng thử hướng khác.
//   Chuỗi quyết định này là "ký ức" riêng của từng người, mọi máy thấy giống nhau, không bao giờ reset.
// • Tự chọn mục tiêu mỗi 3 tiếng (cày cấp, săn đồ, săn trùm, chơi an toàn, kết bạn, thư giãn) dựa trên tính cách và hoàn cảnh
//   (đồ đang lạc hậu, đã đuổi kịp người chơi, vừa gục…). Mục tiêu đổi cách họ đánh: đi xa hay gần, chọn quái tinh anh hay quái thường,
//   máu bao nhiêu thì uống bình, có hay tám chuyện không.
// • Thỉnh thoảng nói ra suy nghĩ của mình.
const AVM_GOALS={
 cay:{n:'Cày cấp',leash:420,pot:26,el:60,talk:['Cày thêm chút nữa là lên cấp rồi!','Quái khu này ra EXP ngon nè.','Không lên cấp hôm nay thì không ngủ!']},
 do:{n:'Săn đồ xịn',leash:380,pot:32,el:260,talk:['Đồ cũ mèm rồi, phải kiếm bộ mới.','Tinh anh mới rớt đồ ngon, săn tụi nó thôi.','Ước gì rớt cây vũ khí xịn…']},
 trum:{n:'Săn trùm',leash:400,pot:30,el:200,talk:['Luyện tay cho nóng rồi đi đánh trùm.','Ai rảnh đi trùm với tui không?','Trùm khu này để tui hạ cho coi.']},
 an:{n:'Chơi an toàn',leash:240,pot:52,el:-120,talk:['Từ từ mà chắc, gục là mất EXP đó.','Né tinh anh ra, đánh quái thường thôi.','Máu thấp là tui lùi liền.']},
 giao:{n:'Kết bạn',leash:260,pot:35,el:0,talk:['Có ai lập tổ đội không nè?','Chơi một mình buồn quá à.','Ai mới vào game thì hỏi tui nha!']},
 nghi:{n:'Thư giãn',leash:170,pot:40,el:-60,talk:['Hôm nay đánh chơi chơi thôi.','Ngắm cảnh chút đã, gấp gì.','Mệt quá, đánh vài con rồi nghỉ.']},
 cho:{n:'Đợi mọi người',leash:220,pot:40,el:0,talk:['Tui lên nhanh quá, đợi mọi người chút.','Bồ lên cấp lẹ đi rồi mình đi trùm chung!','Cấp tui để dành, đợi đồng bọn theo kịp.']}};
// ---- cộng điểm theo trải nghiệm (ký ức riêng, tính một lần cho Lv1..200) ----
const AVM_LOG=new Map();
function avMemory(id){if(AVM_LOG.has(id))return AVM_LOG.get(id);const a=AVM[id],C=CLASSES[a.c],q=(typeof AVP!=='undefined'&&AVP[id])||{},m=C._atk||'str';
 const al={};for(const k of STATS)al[k]=0;const L=[];
 const tank=(a.c==='knight'?.62:a.c==='barb'?.45:.3)+(q.risk?-.1:0)+(q.heal?.05:0)+(q.sneak?-.05:0);
 for(let lv=2;lv<=200;lv++){const add={};for(const k of STATS)add[k]=0;let why;
  const s=k=>C.base[k]+al[k],ratio=s('vit')/Math.max(1,s(m));
  const die=avH(id,'die',lv)<clamp(.42-ratio*.45,.04,.35),whim=avH(id,'whim',lv)<.1;
  if(die){add.vit+=3;add[m]+=2;why=['Gục hoài','+3 Thể lực']}
  else if(whim){const ks=STATS.filter(k=>k!==m),k=ks[Math.floor(avH(id,'wk',lv)*ks.length)];add[k]+=2;add[m]+=3;why=['Nổi hứng','+2 '+STAT_N[k]]}
  else if(ratio<tank){add.vit+=2;add[m]+=3;why=['Cho chắc ăn','+2 Thể lực']}
  else if((a.c==='rogue'||a.c==='archer'||q.sneak)&&s('agi')<s(m)*.35){add.agi+=2;add[m]+=3;why=['Muốn chí mạng','+2 Nhanh nhẹn']}
  else if((q.heal||a.c==='cleric'||a.c==='mage')&&s('per')<s(m)*.22){add.per+=2;add[m]+=3;why=['Hồi chiêu nhanh','+2 Tinh thần']}
  else{add[m]+=5;why=['Đánh cho đau','+5 '+STAT_N[m]]}
  for(const k of STATS)al[k]+=add[k];L.push({lv,al:{...al},why})}
 AVM_LOG.set(id,L);return L}
avAlloc=function(id,lv){if(lv<=1){const o={};for(const k of STATS)o[k]=0;return o}const L=avMemory(id);return {...L[Math.min(lv,200)-2].al}};
const avWhy=(id,lv)=>lv<=1?null:avMemory(id)[Math.min(lv,200)-2].why;
// ---- mục tiêu tự chọn mỗi 3 tiếng ----
function avGoal(a,t){const q=(typeof AVP!=='undefined'&&AVP[a.id])||{},lv=avGLv(a,t),blk=Math.floor(t/10800);
 const W={cay:1.2+(q.risk?.6:0),do:.6,trum:(q.lvA||a.c==='knight'?1:.3),an:(q.heal?.9:.35)+(q.sneak?.2:0),giao:.3+(q.soc||.5),nghi:.35};
 // đồ lạc hậu → muốn săn đồ
 try{const eq=avEqOf(a.id,lv),ti=avTier(lv),r=AVS_RT[ti]?AVS_RT[ti][1]:0;const lag=SLOTS.filter(sl=>+String(eq[sl])[1]<r).length;W.do+=lag*.35}catch(e){}
 // vừa gục nhiều (ký ức gần đây) → chơi an toàn
 const L=avMemory(a.id).slice(Math.max(0,lv-6),lv-1);W.an+=L.filter(x=>x.why[0]==='Gục hoài').length*.5;
 // đã chạm trần người chơi → đợi mọi người / kết bạn
 if(typeof avCapE==='function'&&lv>=avCapE(t)){W.cay=.1;W.cho=2.2;W.giao+=.6}
 const ks=Object.keys(W),sum=ks.reduce((x,k)=>x+W[k],0);let r=avH(a.id,'goal',blk)*sum;for(const k of ks){r-=W[k];if(r<=0)return k}return ks[0]}
// ---- áp mục tiêu vào cách hành xử + nói ra suy nghĩ ----
{const _u=avU;avU=function(dt){_u(dt);if(!G||!G.av||mode!=='play')return;const t=avNow();
 for(const o of G.av){const a=AVM[o.id];if(!a||avParty.includes(o.id))continue;o.mindT=(o.mindT||0)-dt;
  if(o.mindT<=0){o.mindT=1;const g=avGoal(a,t),G0=AVM_GOALS[g];o.goal=g;o.leash=G0.leash;o.potH=G0.pot;
   o.pref=f=>(f.elite||f.tier?G0.el:0)+(g==='cay'?Math.min(120,((FOES[f.type]||{}).xp||0)*2):0);
   if(g==='nghi'||g==='cho')o.scan=Math.max(o.scan||0,.6)}
  // tự nói (chỉ khi đang ở gần bạn, không dồn dập)
  o.thinkT=(o.thinkT??rand(20,50))-dt;
  if(o.thinkT<=0){o.thinkT=rand(55,110);if(Math.abs(o.x-P.x)<W*.7&&!(o.down>0)&&!o.leaving){const m=avM(o.id),G0=AVM_GOALS[o.goal]||AVM_GOALS.cay,w=avWhy(o.id,m.lv);
    const pool=[...G0.talk];if(w)pool.push(w[0]==='Gục hoài'?'Gục hoài, mới dồn thêm Thể lực cho trâu.':w[0]==='Nổi hứng'?'Tự nhiên muốn thử cộng '+w[1].replace('+2 ','')+' coi sao.':w[0]==='Muốn chí mạng'?'Đang dồn Nhanh nhẹn, chí mạng phải lên!':w[0]==='Cho chắc ăn'?'Cộng thêm Thể lực cho chắc ăn.':'Dồn hết vô '+w[1].replace('+5 ','')+', đánh cho đau!');
    if(S&&Math.abs(S.lv-m.lv)>=3)pool.push(S.lv>m.lv?'Bồ cấp cao hơn tui rồi, chỉ tui cày với!':'Bồ cố lên, tui đợi bồ lên cấp nha.');
    avSay(o,pool[Math.floor(Math.random()*pool.length)])}}}}}
// ---- hồ sơ: mục tiêu hiện tại + lần cộng điểm gần nhất ----
{const _c=avCard;avCard=function(id){_c(id);const a=AVM[id],host=document.querySelector('#sysc .avcard');if(!a||!host)return;const t=avNow(),m=avM(id),g=AVM_GOALS[avGoal(a,t)],w=avWhy(id,m.lv);
 const pw=host.querySelector('.avpw');if(pw)pw.insertAdjacentHTML('afterend',`<div class="avmd">Mục tiêu: <b>${g.n}</b>${w?` · Vừa cộng <b>${w[1]}</b> (${w[0].toLowerCase()})`:''}</div>`)}}
{const st=document.createElement('style');st.textContent='.avmd{color:#c8b8e8;font-size:11.5px;line-height:1.35}.avmd b{color:#9fefff}';document.head.appendChild(st)}
