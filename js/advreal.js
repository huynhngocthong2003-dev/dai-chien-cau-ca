'use strict';
// ================= HIỂN THỊ NHƯ NGƯỜI CHƠI =================
// 10 nhân vật hiện ra y như người chơi trực tuyến khác: tên kiểu tài khoản (≤14 ký tự), bảng tên/bong bóng chat cùng kiểu,
// có trong số người cùng vùng, bảng "Chơi chung", lời mời tổ đội cùng khung, bảng xếp hạng, danh sách bạn bè.
// Chỉ xuất hiện khi bật "Chơi trực tuyến" (giống người chơi thật).
const AVR_N={banhbao:'BánhBaoBayMàu',tisun:'TíSúnLìĐòn',meomap:'MèoMậpLạcTrôi',bodau:'BơĐậuHổBáo',susu:'SuSuSợMa',gaubong:'GấuBôngBắnTỉa',khoailang:'KhoaiLangNgáo',mituot:'MítƯớtProMax',cutun:'CuTũnLầyLội',chethai:'ChèTháiNhạt'};
for(const a of AV)if(AVR_N[a.id])a.n=AVR_N[a.id];
// tự giới thiệu trên trang cá nhân (người chơi tự viết)
const AVR_BIO={tisun:'Tank chính hiệu. Ai bị quái rượt cứ chạy về phía tui 🛡',gaubong:'Farm nguyên liệu dạo, ít nói, bắn trúng là được.',bodau:'Đánh trùm thì réo tui, solo cũng được luôn 🔥',
 meomap:'…',banhbao:'Đang nghiên cứu ghép nguyên tố. Có nổ thì ráng chịu 😅',susu:'Healer hiền, cần hồi máu cứ kêu nha 💚',cutun:'Đi phụ bản có kế hoạch. Không đánh liều.',
 chethai:'Thu mua quặng, gỗ giá tốt. Chế đồ theo đơn.',khoailang:'Thích đi lạc, bắt thú cưng 🐾',mituot:'Săn trùm ẩn. Đừng hỏi tui ở đâu.'};
// tắt trực tuyến → không thấy ai (kể cả họ)
{const _u=avU;avU=function(dt){if(typeof mpOnline==='function'&&!mpOnline()){if(G.av&&G.av.length){G.av=[];avParty.length=0}return}return _u(dt)}}
const avrHere=()=>(G&&G.av&&mode!=='title'&&!(G.inst)?G.av.filter(o=>o.st!=='off'&&!o.gone):[]);
// bảng tên + bong bóng chat giống hệt người chơi trực tuyến
avDraw=function(c,o){const a=AVM[o.id],m=avM(o.id);if(!a)return;const inP=avParty.includes(o.id);avEqId=o.id;AVBRJ=avBr(a,m.lv);
 try{const fr={x:o.x,y:o.y+o.z,face:o.face,t:G.t+o.seed,walk:o.walk,mv:o.mv,fem:a.s==='f',eq:avEqOf(o.id,m.lv),job:null};
  if(o.atk){const p=(G.t-o.atk.t0)/.33;if(p<1)fr.atk={p,step:o.atk.st};else o.atk=null}
  if(o.cast){const p=(G.t-o.cast.t0)/.5;if(p<1)fr.cast={p,type:o.cast.ty};else o.cast=null}
  if(o.down>0){fr.dead=1;fr.alpha=.45}
  c.save();if(o.st==='off')c.globalAlpha=clamp(o.stT/4,0,1);c.fillStyle='rgba(20,20,40,.22)';c.beginPath();c.ellipse(o.x,o.y,18,5.4,0,0,7);c.fill();try{drawChar(c,a.c,fr)}catch(e){}c.restore();
  const ty=o.y+o.z-118;c.save();c.textAlign='center';c.font="800 13px 'Be Vietnam Pro',sans-serif";c.lineWidth=3;c.strokeStyle='rgba(10,6,18,.85)';
  const lab=(inP?'⚑ ':'')+a.n+'  Lv'+m.lv;c.strokeText(lab,o.x,ty);c.fillStyle=inP?'#8fe3a8':'#e8e2ff';c.fillText(lab,o.x,ty);
  if(inP){c.fillStyle='rgba(10,6,18,.8)';c.fillRect(o.x-24,ty+5,48,5);c.fillStyle=o.hp>35?'#5fe37a':'#ff5a5a';c.fillRect(o.x-24,ty+5,48*o.hp/100,5)}
  if(o.chat&&G.t-o.chatT<4.5){c.font="700 13px 'Be Vietnam Pro',sans-serif";const w=c.measureText(o.chat).width+16,by=ty-34;c.globalAlpha=clamp((4.5-(G.t-o.chatT))/.4,0,1);
   c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.roundRect?c.roundRect(o.x-w/2,by,w,24,10):c.rect(o.x-w/2,by,w,24);c.fill();c.beginPath();c.moveTo(o.x-5,by+24);c.lineTo(o.x+5,by+24);c.lineTo(o.x,by+30);c.fill();
   c.fillStyle='#2a1838';c.fillText(o.chat,o.x,by+17)}
  c.restore()}finally{avEqId=null;AVBRJ=null}};
// ---- số người cùng vùng (nút 👥) ----
if(typeof mpBtnPos==='function'){const _b=mpBtnPos;mpBtnPos=function(){_b.apply(this,arguments);try{const b=mpb.querySelector('b'),n=MP.n+avrHere().length,nt=n?String(n):'';if(b.textContent!==nt)b.textContent=nt;b.hidden=!n}catch(e){}}}
// ---- bảng "Chơi chung": thêm họ vào danh sách người cùng vùng và cột tổ đội ----
const AVR_INV={};
if(typeof mpPanel==='function'){const _p=mpPanel;mpPanel=function(){_p.apply(this,arguments);try{if(!mpOnline())return;const L=avrHere();const cols=mpw.querySelectorAll('.mp-col .mp-l');if(!cols.length)return;
 const real=[...MP.others.values()].filter(o=>o.c).length,tot=MP.n+L.length,sm=mpw.querySelector('.bkh small');
 if(sm&&MP.ok&&!(G&&G.inst))sm.textContent=mpReg(REG.id)+' · '+(tot?tot+' người chơi khác':'chưa có ai khác');
 const free=L.filter(o=>!avParty.includes(o.id)).sort((x,y)=>Math.abs(x.x-P.x)-Math.abs(y.x-P.x));
 const full=avParty.length>=avS().set.max;
 if(free.length){if(!real)cols[0].innerHTML='';cols[0].insertAdjacentHTML('beforeend',free.map(o=>{const a=AVM[o.id],m=avM(o.id),pend=AVR_INV[o.id]&&Date.now()-AVR_INV[o.id]<8000;
  return`<div class="mp-r"><span><b>${esc(a.n)}</b><small>${esc(CLASSES[a.c].n)} · Lv${m.lv}</small></span><button class="sbtn" data-avr="${o.id}" ${full||pend?'disabled':''}>${pend?'Đã mời':'Mời tổ đội'}</button></div>`}).join(''))}
 if(avParty.length&&cols[1]){const rows=avParty.map(id=>{const a=AVM[id],m=avM(id);return`<div class="mp-r"><span><b>${esc(a.n)}</b><small>Lv${m.lv} · ${esc(mpReg(REG.id))}</small></span></div>`}).join('');
  if(!MP.party)cols[1].innerHTML=`<div class="mp-r me"><span><b>${esc(S.name)} (bạn)</b><small>Lv${S.lv} · ${esc(mpReg(REG.id))}</small></span></div>`+rows+`<button class="sbtn alt" data-avrl="1">Rời tổ</button>`;
  else cols[1].insertAdjacentHTML('beforeend',rows);const h=cols[1].parentNode.querySelector('h4');if(h)h.textContent='TỔ ĐỘI ('+(avParty.length+1+(MP.party?Object.keys(MP.party.mem).length:0))+'/4)'}}catch(e){console.error(e)}}}
// mời: người kia "suy nghĩ" vài giây rồi mới trả lời, như người thật
mpw.addEventListener('click',e=>{const b=e.target.closest('[data-avr],[data-avrl]');if(!b||b.disabled)return;e.stopImmediatePropagation();sfx('ui');
 if(b.dataset.avrl){for(const id of [...avParty])avLeave(id,'');mpPanel();return}
 const id=b.dataset.avr,a=AVM[id],m=avM(id);AVR_INV[id]=Date.now();mpPanel();
 setTimeout(()=>{const o=G.av&&G.av.find(q=>q.id===id);delete AVR_INV[id];if(!o||mode==='title')return;const s=avS().set;
  const ok=avParty.length<s.max&&Math.abs(m.lv-S.lv)<=15&&Math.random()<.55+m.aff*.05+a.soc*.3;
  if(ok)avJoin(o);else{avSay(o,avPick(AVL.busy),1)}if(!mpw.hidden)mpPanel()},rand(1500,4200))},true);
// ---- lời mời tổ đội từ họ: cùng khung với lời mời của người chơi trực tuyến ----
avInvShow=function(o){const a=AVM[o.id];let el=$('#mpinv');if(!el){el=document.createElement('div');el.id='mpinv';el.className='pe';document.getElementById('hud').appendChild(el)}
 el.hidden=false;el._k='av'+o.id;el.innerHTML=`<span>👥 <b>${esc(a.n)}</b> mời bạn vào tổ đội</span><button class="sbtn" data-avi2="y">Vào tổ</button><button class="sbtn alt" data-avi2="n">Từ chối</button>`;avinv.hidden=true};
{const _a=avAnswer;avAnswer=function(){const el=$('#mpinv');if(el&&el._k&&String(el._k).startsWith('av')){el.hidden=true;el._k=''}return _a.apply(this,arguments)}}
document.addEventListener('click',e=>{const b=e.target.closest('#mpinv [data-avi2]');if(!b)return;e.stopPropagation();sfx('ui');avAnswer(b.dataset.avi2==='y')},true);
// ---- bảng xếp hạng: có tên họ như mọi tài khoản khác ----
if(typeof rkLoad==='function'){const _r=rkLoad;rkLoad=async function(k){await _r.apply(this,arguments);try{const D0=rkData[k];if(!Array.isArray(D0)||(k!=='lv'&&k!=='tw'))return;const t=avNow();
 const add=AV.map(a=>{const lv=avGLv(a,t);return{name:a.n,cls:a.c,lv,score:k==='lv'?lv:Math.max(0,Math.floor(lv*.55+avH(a.id,'tw',Math.floor(t/86400))*6-4)),score2:0,av:1}}).filter(r=>r.score>0);
 const L=D0.filter(r=>!r.av).concat(add).sort((x,y)=>y.score-x.score||y.lv-x.lv);L.forEach((r,i)=>r.rnk=i+1);rkData[k]=L.slice(0,50);if(!rkw.hidden)renderRk()}catch(e){}}}
// ---- tab bạn bè (thay "Bạn Đường"): chỉ những người đã gặp, trạng thái online như danh sách bạn ----
{const _x=extraTabs;extraTabs=function(){return _x().map(t=>t[0]==='adv'?['adv','Bạn Bè']:t)}}
if(typeof EXTRA_P!=='undefined')EXTRA_P.adv=function(){const s=avS().set,t=avNow();const F=AV.filter(a=>avM(a.id).met>0||avParty.includes(a.id));
 const on=a=>typeof mpOnline==='function'&&mpOnline()&&avOnVN(a);
 F.sort((x,y)=>on(y)-on(x));
 const rows=F.map(a=>{const m=avM(a.id),o=G.av&&G.av.find(q=>q.id===a.id),inP=avParty.includes(a.id),onl=on(a),r=avRegAt(a,t),here=onl&&!!o;
  const btn=inP?`<button class="sbtn" data-avk="${a.id}">${icSvg('x')}</button>`:here?`<button class="sbtn" data-avi="${a.id}">${icSvg('users')}</button>`:'';
  const wh=inP?'Cùng tổ đội':onl?(typeof avWhat==='function'?avWhat(a,t,here,r):here?'Cùng vùng với bạn':'Online · '+esc(regNm(r))):'Offline';
  return`<div class="avr ${inP?'pt':''} ${onl?'':'off'}"><canvas width="80" height="80" data-avp="${a.id}"></canvas><div><b>${esc(a.n)}</b><small>Lv${m.lv} · ${esc(CLASSES[a.c].n)} <span class="avh">${icSvg('heart','#ff8ab0')}${Math.floor(m.aff)}</span></small><small>${icSvg(onl?'point':'moon',onl?'#8fe3a8':'#8a7aa8')} ${wh}</small></div>${btn}</div>`}).join('');
 return`<div class="avw"><div class="avs"><button class="sbtn ${s.inv?'on':''}" data-avs="inv">${icSvg(s.inv?'mail':'x')} Lời mời</button><button class="sbtn" data-avs="max">${icSvg('users')} ${avParty.length}/${s.max}</button></div><div class="avg">${rows||'<p class="dim" style="grid-column:1/-1">Chưa có bạn bè. Gặp ai hợp cạ thì rủ vào tổ đội nhé!</p>'}</div></div>`};
// trang cá nhân khi chạm vào bạn
avCard=function(id){const a=AVM[id];if(!a)return;const host=$('#sysc');const m=avM(id),t=avNow(),onl=mpOnline()&&avOnVN(a),r=avRegAt(a,t),br=avBr(a,m.lv);
 host.querySelector('.avcard')?.remove();const d=document.createElement('div');d.className='avcard';
 d.innerHTML=`<canvas width="220" height="220"></canvas><div><button class="sbtn x" data-avx="1">${icSvg('x')}</button><h4>${esc(a.n)}</h4>
 <div class="avk">Lv${m.lv} · ${esc(CLASSES[a.c].n)}${br?' · '+esc(br.n):''}</div>
 <dl><dt>Giới thiệu</dt><dd>${esc(AVR_BIO[id]||'')}</dd><dt>Trạng thái</dt><dd>${onl?'Online · '+esc(regNm(r)):'Offline'}</dd>
 <dt>Đã tổ đội</dt><dd>${m.pt||0} lần</dd><dt>Hạ trùm cùng</dt><dd>${m.boss||0} lần</dd><dt>Thân thiết</dt><dd>${'♥'.repeat(Math.min(10,Math.floor(m.aff)))||'Mới quen'}</dd></dl></div>`;
 host.style.position='relative';host.appendChild(d);avPortrait(d.querySelector('canvas'),a)};
// tổ đội tối đa 4 người tính cả người chơi thật lẫn họ
{const _j=avJoin;avJoin=function(o){const n=1+avParty.length+(MP.party?Object.keys(MP.party.mem).length:0);if(n>=4){avSay(o,'Team full rồi, lần sau nha!',1);return}return _j.apply(this,arguments)}}
