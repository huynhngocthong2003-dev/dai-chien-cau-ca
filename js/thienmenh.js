'use strict';
// ================= BẬC IV · THIÊN MỆNH =================
// Mở khi đã chuyển chức Bậc II trở lên, đã hạ Kẻ Nuốt Hừng Đông và đạt cấp 70.
// Chọn MỘT trong ba Đạo (không hoàn tác). Mỗi trùm Thượng Giới bị hạ cho thêm 1 Thiên Ấn (tối đa 10).
// Cân bằng: trùm Thượng Giới mạnh ×10 mỗi tầng, Ấn vùng cho người chơi ×8,5 và lên 5 cấp được khoảng ×1,06.
// Mỗi Thiên Ấn bù phần còn thiếu (×1,11 máu và sát thương khi ở Thượng Giới), nên mỗi trận trùm dài và khó như trận trước.
// Phần thưởng riêng của Đạo giúp người chơi mạnh hơn một chút so với trùm, nhưng không biến trùm thành dễ.
const TM_LV=70,TM_MAX=40,TM_STEP=1.11;
const TMD={
 pha:{n:'Đạo Phá Quân',role:'Công · Diệt trùm',col:'#ff5a3a',ico:'⚔',
  d:'Dồn toàn bộ Thiên Mệnh vào sát thương. Đánh trùm mạnh hơn, chí mạng đau hơn, kết liễu nhanh hơn.',
  per:'Mỗi Thiên Ấn: +4% sát thương, +5% sát thương chí mạng, +3% sát thương lên trùm',
  ms:[[3,'Phá Giáp','Đánh kẻ địch dưới 30% máu gây thêm 25% sát thương'],[6,'Sát Ý','+10% tỉ lệ chí mạng'],[10,'Thiên Phạt','Chiêu tối thượng gây thêm 60% sát thương']]},
 bat:{n:'Đạo Bất Động',role:'Thủ · Trụ vững',col:'#6fb8ff',ico:'⛨',
  d:'Thân thể hoá thành núi. Chịu được những đòn mà người khác ngã ngay, đứng trước trùm cho cả đội.',
  per:'Mỗi Thiên Ấn: +6% máu tối đa, +1,2% giảm sát thương nhận vào',
  ms:[[3,'Bàn Thạch','Dưới 30% máu, nhận ít hơn 30% sát thương'],[6,'Phản Chấn','Dội lại 25% sát thương nhận vào'],[10,'Bất Tử Thân','Chặn một đòn chí mạng, hồi 30% máu, bất tử 2 giây (hồi lại sau 90 giây)']]},
 huyen:{n:'Đạo Huyền Cơ',role:'Kỹ · Liên hoàn chiêu',col:'#c48bff',ico:'✺',
  d:'Thấu hiểu nhịp vận hành của trời đất. Kỹ năng hồi nhanh, nối liền nhau, tối thượng đến sớm hơn.',
  per:'Mỗi Thiên Ấn: +1,5% giảm hồi chiêu, +5% năng lượng, +4% sát thương kỹ năng',
  ms:[[3,'Linh Lực','Mỗi lần dùng kỹ năng nhận 8 Nộ'],[6,'Tụ Khí','+8% giảm hồi chiêu'],[10,'Thiên Cơ','Dùng tối thượng xong, mọi kỹ năng hồi chiêu ngay']]}};
const tmN=()=>{if(!S)return 0;let n=0;for(let r=10;r<=49;r++)if(S['boss'+(r+1)])n++;return Math.min(TM_MAX,n)};
const tmHas=(p,m)=>S&&S.tm===p&&tmN()>=m;
function tmReq(){const t=jTier();return[['Đã chuyển chức Bậc II trở lên',t>=2],['Hạ '+(FOES.devourer?FOES.devourer.n:'trùm vùng 10'),!!S.boss10],['Đạt cấp '+TM_LV,S.lv>=TM_LV]]}
const tmOk=()=>tmReq().every(r=>r[1]);

// ---- chỉ số ----
const _deriveTM=derive;
derive=function(){const d=_deriveTM();if(!S||!S.tm||!TMD[S.tm])return d;const n=tmN();
 if(typeof ascK==='function'&&ascK()&&n){const m=Math.pow(TM_STEP,n);d.hp=Math.round(d.hp*m);d.atk=Math.round(d.atk*m)}
 d.sk=d.sk||{};
 if(S.tm==='pha'){d.atk=Math.round(d.atk*(1+.04*n));d.sk.critdmg=(d.sk.critdmg||0)+.05*n;d.boss=(d.boss||0)+.03*n;
  if(n>=3)d.sk.execute=(d.sk.execute||0)+.25;if(n>=6)d.crit=Math.min(.85,d.crit+.1)}
 else if(S.tm==='bat'){d.hp=Math.round(d.hp*(1+.06*n));d.def=Math.min(.72,d.def+.012*n);
  if(n>=3)d.sk.stand=(d.sk.stand||0)+.3;if(n>=6)d.sk.thorns=(d.sk.thorns||0)+.25}
 else if(S.tm==='huyen'){d.cdr=Math.min(.55,d.cdr+.015*n+(n>=6?.08:0));d.mp=Math.round(d.mp*(1+.05*n))}
 d.tmN=n;return d};

// ---- sát thương kỹ năng (Huyền Cơ) và tối thượng (Phá Quân 10) ----
const _dmgFoeTM=dmgFoe;
dmgFoe=function(f,mul,o){if(S&&S.tm&&P&&!P.atk&&!(o&&o.raw!=null)){const n=tmN();
  if(S.tm==='huyen'&&n)mul*=1+.04*n;if(S.tm==='pha'&&n>=10&&G.tmUlt>G.t)mul*=1.6}
 return _dmgFoeTM(f,mul,o)};

// ---- Linh Lực, Thiên Cơ, theo dõi tối thượng ----
const _castTM=cast;
cast=function(i){const id=skl()[i],sk=SKILLS[id],c0=P&&P.cd?P.cd[i]:0;_castTM(i);if(!S||!S.tm||!P||!sk||P.cd[i]<=c0)return;const n=tmN();
 if(sk.ult){G.tmUlt=G.t+5.5;if(S.tm==='huyen'&&n>=10)later(1.6,()=>{if(!P)return;const L=skl();for(let j=0;j<L.length;j++)if(SKILLS[L[j]]&&!SKILLS[L[j]].ult)P.cd[j]=0;callout('THIÊN CƠ','#c48bff');ring(P.x,P.y,120,'#c48bff')})}
 else if(S.tm==='huyen'&&n>=3)P.rage=Math.min(100,(P.rage||0)+8)};

// ---- Bất Tử Thân ----
const _hurtTM=hurtP;
hurtP=function(dmg,src){const p=P;
 if(p&&!p.dead&&p.inv<=0&&tmHas('bat',10)&&!(G.tmRev>G.t)){let m=1;if(src&&src.type&&FOES[src.type])m=FOES[src.type].boss?bossDmgMul(src.type):FOE_DMM;
  const est=dmg*m*(1-D.def)*(p.buffs&&p.buffs.aegis?.5:1)*1.12-(p.shield||0);
  if(est>=p.hp){G.tmRev=G.t+90;p.hp=Math.max(p.hp,Math.round(D.hp*.3));p.inv=2;callout('BẤT TỬ THÂN','#6fb8ff',p.x,p.y-120);
   fx('pillar',p.x,p.y,{col:'rgba(111,184,255,1)',d:.9,r:46});ring(p.x,p.y,130,'#6fb8ff');sparkRise(p.x,p.y,'#bfe0ff',18);G.shake=Math.max(G.shake,10);sfx('ult');return}}
 return _hurtTM(dmg,src)};


// ---- thông báo ----
const _cuTM=checkUnlocks;
checkUnlocks=function(){_cuTM();if(!S||S.tm||!tmOk())return;S.jn=S.jn||{};if(S.jn.tm)return;S.jn.tm=1;
 if(typeof mode!=='undefined'&&mode!=='title'&&G)later(1.2,()=>{ui.sys('<span class="enc">▓▓ Bậc IV · Thiên Mệnh ▓▓</span>','Bạn có thể chọn một Đạo để đối đầu trùm Thượng Giới. Mở Hệ Thống (C) → Chuyển Chức.','secret');sfx('ting')})};
const _bkTM=bossKilled;
bossKilled=function(f){const F=FOES[f.type],had=tmN();const r=_bkTM(f);
 if(F&&F.asc&&S&&S.tm&&tmN()>had){const n=tmN();later(4.5,()=>ui.sys('<b>+1 Thiên Ấn · '+n+'/'+TM_MAX+'</b>',TMD[S.tm].n+' mạnh thêm một bậc.'+(TMD[S.tm].ms.find(x=>x[0]===n)?' Mở khoá: <b>'+TMD[S.tm].ms.find(x=>x[0]===n)[1]+'</b>.':''),'secret'))}
 else if(F&&F.asc&&S&&!S.tm&&tmOk())later(4.5,()=>ui.sys('Thiên Ấn đang chờ','Chọn một Đạo Thiên Mệnh để nhận sức mạnh từ các trùm đã hạ.','quest'));
 return r};

// ---- giao diện trong bảng Chuyển Chức ----
function tmCard(k){const T=TMD[k],cur=S.tm===k,other=S.tm&&!cur,ok=!S.tm&&tmOk(),n=tmN(),ask=G.jobAsk==='tm_'+k;
 const st=cur?'cur':other?'other':ok?'ok':'lock';
 const btn=ok?`<button class="sbtn jbtn" data-tm="${k}">${ask?'Bấm lần nữa để xác nhận':'Chọn Đạo này'}</button>`:cur?'<span class="jtag on">Đang theo</span>':other?'<span class="jtag off">Đã chọn Đạo khác</span>':'';
 const rq=!S.tm?`<ul class="jrq">${tmReq().map(r=>`<li class="${r[1]?'y':''}">${r[1]?'✓':'✗'} ${esc(r[0])}</li>`).join('')}</ul>`:'';
 const ms=T.ms.map(m=>{const on=cur&&n>=m[0];return`<li class="${on?'y':''}">${on?'✓':'◇'} <b>Ấn ${m[0]} · ${esc(m[1])}</b>: ${esc(m[2])}</li>`}).join('');
 return`<div class="jc t3 ${st} tmc" style="--jc:${T.col}"><div class="jpic tmi"><span>${T.ico}</span><span class="jst">✦✦✦✦</span></div>
 <div class="jtx"><small class="jtr">Bậc IV · Thiên Mệnh</small><b>${esc(T.n)}</b><small class="jrole">${esc(T.role)}</small><p>${esc(T.d)}</p><p class="jp">✦ ${esc(T.per)}</p>
 <ul class="tmms">${ms}</ul>${rq}${btn}</div></div>`}
function tmBlock(){const n=tmN();
 return`<div class="jarr">▼ Thượng Giới · chọn một Đạo</div><div class="jrow"><div class="jlab l3">Bậc IV</div><div class="jcs">${Object.keys(TMD).map(tmCard).join('')}</div></div>
 <p class="jnote tmnote">Thiên Ấn: <b>${n}/${TM_MAX}</b>. Mỗi trùm Thượng Giới, Hỗn Nguyên Giới và Vô Cực Giới bị hạ cho 1 Thiên Ấn. Khi ở ba giới này, mỗi Ấn tăng thêm ×${String(TM_STEP).replace('.',',')} máu và sát thương, đủ để theo kịp trùm mạnh ×10 ở tầng kế tiếp.${S.tm?'':' Ấn đã nhận vẫn được tính khi bạn chọn Đạo sau này.'}</p>`}
if(typeof EXTRA_P!=='undefined'&&EXTRA_P.job){const _tp=EXTRA_P.job;EXTRA_P.job=function(){const h=_tp();return h.replace('Cấp 100 · Tinh Thông</span>','Cấp 100 · Tinh Thông</span><i>›</i><span class="'+(S.tm?'on':'')+'">Thượng Giới · Bậc IV</span>').replace(/<\/div>\s*$/,tmBlock()+'</div>')}}
const _jpTM=jobPanel;jobPanel=function(){const h=_jpTM();if(!S||!S.tm)return h;return h.replace(/(<b>[^<]*)(<\/b>)/,'$1 · '+esc(TMD[S.tm].n)+' (Ấn '+tmN()+')$2')};
function tmDo(k){if(!S||!P||P.dead||S.tm||!TMD[k]||!tmOk())return;S.tm=k;const T=TMD[k];refresh();P.hp=D.hp;P.mp=D.mp;ui.cache={};G.jobAsk=null;closeSys();save();
 G.shake=16;fx('pillar',P.x,P.y,{col:T.col,d:1.5,r:56});ring(P.x,P.y,160,T.col);sparkRise(P.x,P.y,T.col,34);sfx('ult');
 later(.4,()=>ui.sys('<span class="enc">▓▓ Bậc IV · Thiên Mệnh ▓▓</span><br><b>'+T.n+'</b>','Thiên Ấn hiện có: '+tmN()+'/'+TM_MAX+'. '+T.per+'.','secret'))}
$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-tm]');if(!b)return;e.stopPropagation();const k=b.dataset.tm;if(G.jobAsk==='tm_'+k)tmDo(k);else{G.jobAsk='tm_'+k;sfx('ui');renderSys()}});
{const st=document.createElement('style');st.textContent=`.tmi{display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,color-mix(in srgb,var(--jc) 45%,transparent),#0000 70%)}.tmi>span:first-child{font-size:64px;line-height:1;color:var(--jc);text-shadow:0 0 18px var(--jc)}
.tmms{list-style:none;margin:4px 0 6px;padding:0;text-align:left}.tmms li{margin:2px 0;font:500 12px 'Be Vietnam Pro';color:#9fb0c4}.tmms li.y{color:#ffe08a}.tmms b{color:inherit}.tmnote{text-align:center}`;document.head.appendChild(st)}
