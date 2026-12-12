'use strict';
// ================= BẬC IV · ĐẠO BIẾN ĐỔI CHIÊU CUỐI =================
// Chọn một Đạo Thiên Mệnh thì chiêu cuối của chức đang theo được đổi tên và thêm hiệu ứng riêng của Đạo đó.
// Hiệu ứng mạnh dần theo Thiên Ấn: Giai I (khi chọn Đạo), Giai II (10 Ấn), Giai III (25 Ấn).
const TMU_G=[0,10,25];
const TMU={
 pha:{suf:'Phá Quân',col:'#ff5a3a',ico:'⚔',
  t:['Chiêu cuối hoá thành đòn Diệt: tụ lực rồi giáng vũ khí khổng lồ vào kẻ địch gần nhất (750%, choáng 2 giây), sau đó +40% sát thương trong 6 giây',
     'Đòn Diệt 975%, +70% sát thương',
     'Đòn Diệt 1200%, +100% sát thương, mọi đòn trong lúc đó đều chí mạng']},
 bat:{suf:'Bất Động',col:'#6fb8ff',ico:'⛨',
  t:['Chiêu cuối hoá thành Trận: pháo đài quanh thân 5 giây, khiên 30% máu, giảm 40% sát thương nhận vào, 4 vũ khí xoay quanh chém kẻ địch áp sát',
     'Khiên 45% máu, 5 vũ khí xoay',
     'Khiên 60% máu, 6 vũ khí xoay, kết thúc bằng cú nổ làm choáng']},
 huyen:{suf:'Huyền Cơ',col:'#c48bff',ico:'✺',
  t:['Chiêu cuối hoá thành Vũ: mở trận đồ trên trời, trút 8 vũ khí xuống kẻ địch (160% mỗi đòn), hoàn lại 30 Nộ',
     '10 vũ khí, hoàn lại 45 Nộ',
     '13 vũ khí, hoàn lại 60 Nộ']}};
const tmuG=()=>{const n=typeof tmN==='function'?tmN():0;return n>=TMU_G[2]?3:n>=TMU_G[1]?2:1};
const tmuOn=()=>S&&S.tm&&TMU[S.tm];
const tmuUlt=()=>{if(!S)return null;const L=skl();return L.find(id=>SKILLS[id]&&SKILLS[id].ult)||null};
const tmuRom=['','I','II','III'];

// ---- đổi tên và mô tả chiêu cuối ----
function tmuName(){for(const id in SKILLS){const s=SKILLS[id];if(s.n0!=null){s.n=s.n0;s.d=s.d0;delete s.n0;delete s.d0}}
 const U=tmuOn(),id=tmuUlt();if(!U||!id)return;const s=SKILLS[id],g=tmuG();s.n0=s.n;s.d0=s.d;s.n=s.n0+' · '+U.suf;
 s.d=(s.d0||'')+' — Đạo '+U.suf+' (Giai '+tmuRom[g]+'): '+U.t.slice(0,g).join('. ')+'.'}
const _refTMU=refresh;refresh=function(){tmuName();return _refTMU.apply(this,arguments)};
const _bsTMU=buildSkills;buildSkills=function(){tmuName();const r=_bsTMU.apply(this,arguments);const U=tmuOn(),el=$('#skills .sk.ult');
 if(el){el.classList.toggle('tmu',!!U);if(U){el.style.setProperty('--tmc',U.col);if(!el.querySelector('.tmub'))el.insertAdjacentHTML('beforeend',`<i class="tmub">${U.ico}${tmuRom[tmuG()]}</i>`)}}return r};

// ---- hiệu ứng khi tung chiêu cuối ----
const _castTMU=cast;
cast=function(i){const id=skl()[i],sk=SKILLS[id],r0=P?P.rage:0,c0=P&&P.cd?P.cd[i]:0;_castTMU(i);
 if(!P||!sk||!sk.ult||!tmuOn()||P.cd[i]<=c0)return;if(sk.uf){later(.3,()=>{if(P)callout(TMU[S.tm].suf.toUpperCase()+' · GIAI '+tmuRom[tmuG()],TMU[S.tm].col,P.x,P.y-150)});return}const U=TMU[S.tm],g=tmuG(),k=S.tm;
 later(.3,()=>{if(!P)return;callout(U.suf.toUpperCase()+' · GIAI '+tmuRom[g],U.col,P.x,P.y-150);ring(P.x,P.y,150,U.col)});
 if(k==='pha'){G.tmuPha=G.t+6;G.tmuPhaM=[0,.4,.7,1][g];
  later(1.4,()=>{if(!P)return;const m=[0,3,4.5,6][g];fx('boom',P.x,P.y,{r:220,col:U.col,d:.6});ring(P.x,P.y,220,'#ffb13d');aoe(P.x,P.y,220,m,{kb:40});G.shake=Math.max(G.shake,14);sparkRise(P.x,P.y,U.col,24);sfx('boom')})}
 else if(k==='bat'){P.shield=Math.max(P.shield||0,Math.round(D.hp*[0,.3,.45,.6][g]));G.tmuBat=G.t+5;fx('pillar',P.x,P.y,{col:U.col,d:.8,r:50});
  const n=[0,3,4,5][g];for(let j=0;j<n;j++)later(.5+j*.6,()=>{if(!P)return;ring(P.x,P.y,200,U.col);dustRing(P.x,P.y);aoe(P.x,P.y,200,1.5,{kb:26,stun:g>=3?1:0});G.shake=Math.max(G.shake,6);sfx('hit')})}
 else if(k==='huyen'){later(.2,()=>{if(P)P.rage=Math.min(100,(P.rage||0)+[0,30,45,60][g])});
  const n=[0,3,4,6][g];later(1.5,()=>{for(let j=0;j<n;j++)later(j*.18,()=>{if(!P)return;const L=G.foes.filter(f=>!f.dead&&f.type!=='dummy'&&Dd(f,P)<900).sort((a,b)=>Dd(a,P)-Dd(b,P));const f=L[j%Math.max(1,L.length)];
   const x=f?f.x:P.x+P.face*(160+j*40),y=f?f.y:P.y;fx('pillar',x,y,{col:U.col,d:.35,r:26});later(.12,()=>{aoe(x,y,70,1.4);ring(x,y,70,U.col);sparks(x,y-40,'#e8d4ff',8)})})})}};
// Phá Quân: tăng sát thương và chí mạng trong thời gian hiệu lực
const _dmgTMU=dmgFoe;
dmgFoe=function(f,mul,o={}){if(S&&S.tm==='pha'&&G.tmuPha>G.t&&!f.dead){if(o.raw!=null&&!o.dot)o={...o,raw:o.raw*(1+G.tmuPhaM)};else if(o.raw==null)mul*=1+G.tmuPhaM;if(tmuG()>=3&&!o.dot)o={...o,crit:1}}
 return _dmgTMU(f,mul,o)};
// Bất Động: giảm sát thương nhận vào
const _hurtTMU=hurtP;hurtP=function(dmg,src){if(S&&S.tm==='bat'&&G.tmuBat>G.t)dmg*=.6;return _hurtTMU(dmg,src)};

// ---- hiện trong thẻ Đạo ----
if(typeof tmCard==='function'){const _tc=tmCard;tmCard=function(k){const h=_tc(k),U=TMU[k];if(!U)return h;const id=tmuUlt(),n=S&&S.tm===k?tmuG():0;
 const u0=id?(SKILLS[id].uf?SKILLS[id].uf.u:id):null,base=u0&&SKILLS[u0+'__'+k]?SKILLS[u0+'__'+k].n:'Chiêu cuối mới';
 const blk=`<div class="tmu-b" style="--tmc:${U.col}"><b>Chiêu cuối hoá thành: ${esc(base)}</b><ul>${U.t.map((x,i)=>`<li class="${n>i?'y':''}">${n>i?'✓':'◇'} <i>Giai ${tmuRom[i+1]}${i?' · '+TMU_G[i]+' Ấn':''}</i> ${esc(x)}</li>`).join('')}</ul></div>`;
 return /<button class="sbtn jbtn"|<span class="jtag/.test(h)?h.replace(/(<button class="sbtn jbtn"|<span class="jtag)/,blk+'$1'):h.replace(/<\/div><\/div>$/,blk+'</div></div>')}}
// ---- thông báo ----
if(typeof tmDo==='function'){const _td=tmDo;tmDo=function(k){const had=S&&S.tm;_td(k);if(!had&&S.tm){buildSkills();const id=tmuUlt();if(id)later(2.6,()=>ui.sys('<b style="color:'+TMU[S.tm].col+'">CHIÊU CUỐI BIẾN ĐỔI</b>','<b>'+esc(SKILLS[id].n)+'</b> · Giai '+tmuRom[tmuG()]+': '+TMU[S.tm].t.slice(0,tmuG()).join('. ')+'.','secret'))}}}
const _bkTMU=bossKilled;bossKilled=function(f){const g0=tmuOn()?tmuG():0;const r=_bkTMU(f);if(g0&&tmuG()>g0){const g=tmuG();refresh();buildSkills();const id=tmuUlt();
 later(6.5,()=>ui.sys('<b style="color:'+TMU[S.tm].col+'">'+TMU[S.tm].suf.toUpperCase()+' · GIAI '+tmuRom[g]+'</b>',(id?'<b>'+esc(SKILLS[id].n)+'</b> mạnh hơn: ':'')+TMU[S.tm].t[g-1]+'.','secret'))}return r};
{const st=document.createElement('style');st.textContent=`
.tmu-b{margin:6px 0;padding:6px 8px;border-radius:8px;background:color-mix(in srgb,var(--tmc) 12%,#0000);border:1px solid color-mix(in srgb,var(--tmc) 45%,#0000)}
.tmu-b b{display:block;font:700 12px 'Be Vietnam Pro';color:var(--tmc);margin-bottom:3px}.tmu-b ul{list-style:none;margin:0;padding:0}
.tmu-b li{font:500 11.5px/1.35 'Be Vietnam Pro';color:#9fb0c4;margin:2px 0}.tmu-b li.y{color:#ffe08a}.tmu-b li i{font-style:normal;font-weight:800;color:#cfd8ee;margin-right:3px}
#skills .sk.ult.tmu .ring{box-shadow:0 0 0 3px var(--tmc),0 0 18px var(--tmc)}
#skills .sk.ult .tmub{position:absolute;left:-4px;top:-4px;z-index:3;font:800 11px/1 'Baloo 2';font-style:normal;color:#140a12;background:var(--tmc);border-radius:9px;padding:3px 5px;box-shadow:0 0 8px var(--tmc)}`;document.head.appendChild(st)}
