'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// số rất lớn (Thượng Giới) rút gọn: 12,3 Tỷ, 4,5 NTỷ...
const BIGU=[[1e54,'Tỷ⁶'],[1e51,'TrTỷ⁵'],[1e48,'NTỷ⁵'],[1e45,'Tỷ⁵'],[1e42,'TrTỷ⁴'],[1e39,'NTỷ⁴'],[1e36,'Tỷ⁴'],[1e33,'TrTỷ³'],[1e30,'NTỷ³'],[1e27,'TỷTỷTỷ'],[1e24,'TrTỷTỷ'],[1e21,'NTỷTỷ'],[1e18,'TỷTỷ'],[1e15,'TrTỷ'],[1e12,'NTỷ'],[1e9,'Tỷ'],[1e6,'Tr']];
const fmt=n=>{n=Math.round(n);const a=Math.abs(n);if(a>=1e7)for(let i=0;i<BIGU.length;i++){const [v,u]=BIGU[i];if(a>=v*.9995||i===BIGU.length-1&&a>=v){if(a<v)continue;const x=n/v;const y=x>=100?Math.round(x):+x.toFixed(1);if(Math.abs(y)>=1000&&i>0){const [v2,u2]=BIGU[i-1];return (+(n/v2).toFixed(1)).toLocaleString('vi-VN')+' '+u2}return y.toLocaleString('vi-VN')+' '+u}}return n.toLocaleString('vi-VN')};
const ui={slots:[],cache:{}};
const coarse=matchMedia('(pointer:coarse)').matches||/[?&]touch/.test(location.search);
const SKMUL={shock:1.6,judge:5,rain:.9,flip:1.1,storm:5,spin:.55,slam:1.4,dash:1.8*1.7,venom:.8,thousand:.9*1.7,fireball:2.2,frost:1.2,meteor:2.4,holy:1.3,hammer:1.4,angel:.8};
const CASTT={shock:'bash',aegis:'guard',judge:'raise',rain:'thrust',flip:'thrust',storm:'thrust',spin:'spin',slam:'slam',fury:'raise',dash:'dash',venom:'thrust',thousand:'raise',fireball:'thrust',frost:'slam',meteor:'raise',holy:'raise',hammer:'thrust',angel:'raise'};
const QX={talk:640,dummy:1110,skill:1110,slime:1640,goblin:2600,wolf:3700,boss:BOSS_X,gate:GATE_X};
const ZONES={village:['Làng Sương Mai','Làng tân thủ · Khu an toàn'],field:['Đồng cỏ Lá Xanh','Cấp gợi ý 2–7'],arena:['Hang Lợn Gai','Khu vực trùm · Cấp gợi ý 7+']};

// ================= THANH KỸ NĂNG =================
function slotDefs(){return[{id:'atk',key:'J',icon:'b_'+S.cls,name:BASIC[S.cls],big:1},{id:'s0',key:'U',si:0},{id:'s1',key:'I',si:1},{sep:1},{id:'s2',key:'O',si:2,ult:1},{sep:1},{id:'dodge',key:'L',icon:'dodge',name:'Lướt né',sm:1},{id:'pot',key:'H',icon:'potion',name:'Bình Máu',sm:1}]}
function buildSkills(){if(ui.aim&&typeof aimEnd==='function')aimEnd(true);const box=$('#skills');box.innerHTML='';ui.slots=[];for(const s of slotDefs()){if(s.sep){box.insertAdjacentHTML('beforeend','<div class="sep"></div>');continue}
 const sid=s.si!=null?skl()[s.si]:null,sk=sid?SKILLS[sid]:null;const el=document.createElement('div');
 el.className='sk'+(s.big?' big':'')+(s.sm?' sm':'')+(s.ult?' ult':'');el.dataset.k=s.id;
 el.innerHTML=`${s.ult?'<div class="ring"></div><div class="ready-t" hidden>SẴN SÀNG</div>':''}<div class="ic"><canvas width="160" height="160"></canvas></div><div class="cd"></div><div class="cdt"></div><div class="k">${s.key}</div>${sk&&!sk.ult?`<div class="cost">${sk.mp}</div>`:s.id==='pot'?'<div class="cost"></div>':''}<div class="nm">${esc(sk?sk.n:s.name)}</div>`;
 drawIcon(el.querySelector('canvas').getContext('2d'),sid||s.icon,160);
 el.addEventListener('pointerdown',e=>{e.preventDefault();audioOn();if(mode==='dialog'&&s.id==='atk'){advance();return}if(coarse&&s.si!=null&&mode==='play'){aimStart(s,e,el);return}tPressed.add(s.id);if(coarse){touch.held.add(s.id);try{el.setPointerCapture(e.pointerId)}catch(_){}}});
 el.addEventListener('pointerup',()=>touch.held.delete(s.id));el.addEventListener('pointercancel',()=>touch.held.delete(s.id));
 el.addEventListener('pointerenter',()=>showTip(el,s));el.addEventListener('pointerleave',hideTip);
 box.appendChild(el);ui.slots.push({...s,el,sid,sk,c:{}})}}
function tickSkills(){for(const s of ui.slots){const el=s.el,c=s.c;let p=0,t='';
 if(s.si!=null){const cd=P.cd[s.si],max=s.sk.cd*(1-D.cdr);p=cd>0?cd/max:0;t=cd>0?(cd<1?cd.toFixed(1):String(Math.ceil(cd))):'';
  if(c.cd>0&&cd<=0){el.classList.remove('ready');void el.offsetWidth;el.classList.add('ready')}c.cd=cd;
  if(!s.sk.ult){const no=P.mp<s.sk.mp;if(no!==c.no){c.no=no;el.classList.toggle('nomp',no)}}
  else{const r=Math.min(1,P.rage/100);if(Math.abs(r-(c.r||0))>.004){c.r=r;el.style.setProperty('--r',r)}const full=r>=1;if(full!==c.full){c.full=full;el.classList.toggle('full',full);el.querySelector('.ready-t').hidden=!full}if(full&&!MOB)el.style.setProperty('--spin',(G.t*240)%360)}}
 else if(s.id==='dodge'){p=P.dodgeCd>0?P.dodgeCd/.7:0}
 else if(s.id==='pot'){p=P.potCd>0?P.potCd:0;if(c.n!==S.pot){c.n=S.pot;el.querySelector('.cost').textContent='×'+S.pot;el.classList.toggle('nomp',S.pot<=0)}}
 else if(s.id==='atk'&&P.atk){p=0}
 const pr=Math.round(p*100)/100;if(pr!==c.p){c.p=pr;el.querySelector('.cd').style.setProperty('--p',pr)}if(t!==c.t){c.t=t;el.querySelector('.cdt').textContent=t}}}
ui.slotPress=i=>{const id=typeof i==='number'?'s'+i:i;const s=ui.slots.find(x=>x.id===id);if(!s)return;s.el.classList.add('press');setTimeout(()=>s.el.classList.remove('press'),120)};
ui.slotFlash=i=>{const s=ui.slots.find(x=>x.id==='s'+i);if(!s)return;s.el.classList.remove('flash');void s.el.offsetWidth;s.el.classList.add('flash')};
function showTip(el,s){if(coarse)return;const tip=$('#tip');let h='';const C=CLASSES[S.cls];
 if(s.sk){const sk=s.sk,mul=SKMUL[s.sid];h=`<h5>${esc(sk.n)}</h5><div class="tg"><span>${sk.ult?'Tối thượng':'Kỹ năng chủ động'}</span><span>${sk.ult?'Cần 100 Nộ':sk.mp+' năng lượng'}</span><span>Hồi chiêu ${(sk.cd*(1-D.cdr)).toFixed(1)} giây</span><span>Phím ${s.key}</span></div>${esc(sk.d)}${mul?`<div class="dmg">Ước tính: ~${fmt(D.atk*mul)} sát thương mỗi đòn trúng</div>`:''}`}
 else if(s.id==='atk')h=`<h5>${esc(BASIC[S.cls])}</h5><div class="tg"><span>Đánh thường</span><span>Chuỗi 3 đòn</span><span>Phím J</span></div>${C.kind==='melee'?'Đòn 3 mạnh nhất và hất văng kẻ địch.':C.kind==='bow'?(S.cls==='windsage'?'Tên gió xuyên 1 mục tiêu. Phát thứ 3 là 3 mũi tên gió xòe quạt.':'Phát thứ 3 là tên xuyên 3 mục tiêu.'):C.kind==='holy'?'Thánh quang giáng từ trời xuống kẻ địch gần nhất phía trước. Đòn 3 là vòng phán quyết lớn, hồi 2% máu.':S.cls==='mage'?'Đòn 2 bắn 3 tia phép xòe quạt. Đòn 3 là cầu phép nổ lan.':'Phát thứ 3 là cầu phép nổ lan.'} Bấm J khi đòn trước gần xong để nối combo. Mỗi đòn trúng nạp thanh Nộ.<div class="dmg">Đòn 1 / 2 / 3: ~${fmt(D.atk)} / ${fmt(D.atk*1.1)} / ${fmt(D.atk*1.75)}</div>`;
 else if(s.id==='dodge')h='<h5>Lướt né</h5><div class="tg"><span>Hồi chiêu 0,7 giây</span><span>L / Shift / Space</span></div>Lướt nhanh theo hướng đang bấm, bất tử trong lúc lướt. Né đúng khoảnh khắc đòn đánh tới sẽ kích hoạt <b>Né hoàn hảo</b>: thời gian chậm lại và đòn kế tiếp chắc chắn chí mạng.';
 else h=`<h5>Bình Máu</h5><div class="tg"><span>Còn ${S.pot} bình</span><span>Phím H</span></div>Hồi ngay 40% máu tối đa. Mua thêm ở sạp Cô Mận trong làng.`;
 tip.innerHTML=h;tip.hidden=false;const wr=$('#wrap').getBoundingClientRect(),r=el.getBoundingClientRect();const tw=tip.offsetWidth;let x=r.left-wr.left+r.width/2-tw/2;x=Math.max(8,Math.min(wr.width-tw-8,x));tip.style.left=x+'px';tip.style.bottom=(wr.bottom-r.top+12)+'px'}
function hideTip(){$('#tip').hidden=true}

// ================= HUD =================
function setBar(id,v,txt){const el=$(id),k=id+'v';v=clamp(v,0,1);if(ui.cache[k]!==v){ui.cache[k]=v;el.querySelector('.v').style.transform=`scaleX(${v})`;const lag=el.querySelector('.lag');if(lag)lag.style.transform=`scaleX(${v})`}if(txt!=null&&ui.cache[k+'t']!==txt){ui.cache[k+'t']=txt;el.querySelector('b').textContent=txt}}
function setTxt(id,t){if(ui.cache[id]!==t){ui.cache[id]=t;$(id).textContent=t}}
let miniT=0,portT=0;
function hudTick(dt){
 setTxt('#pnm',S.name);setTxt('#pcls',clsN()+' · Hạng '+rankOf());setTxt('#plv',String(S.lv));
 setBar('#bhp',P.hp/D.hp,`${fmt(Math.max(0,P.hp))} / ${fmt(D.hp)}`);setBar('#bmp',P.mp/D.mp,`${fmt(P.mp)} / ${fmt(D.mp)}`);setBar('#bxp',S.xp/need());
 setTxt('#gold',fmt(S.gold));const hp=S.pts>0;if(ui.cache.pts!==S.pts+'|'+hp){ui.cache.pts=S.pts+'|'+hp;$('#ptsb').hidden=!hp;$('#pts').textContent=S.pts}
 $('#rage .v').style.transform=`scaleX(${P.rage/100})`;
 tickSkills();
 // trạng thái buff
 const bl=[];if(P.buffs.fury)bl.push(['fury',P.buffs.fury,'#ff5a3a']);if(P.buffs.aegis)bl.push(['aegis',P.buffs.aegis,'#ffe48a']);if(P.buffs.angel||P.buffs.allyAngel)bl.push(['angel',P.buffs.angel||P.buffs.allyAngel,'#fff1c1']);if(P.critNext)bl.push(['dodge',0,'#9be7ff']);
 const key=bl.map(b=>b[0]).join();if(key!==ui.cache.bk){ui.cache.bk=key;$('#buffs').innerHTML=bl.map(b=>`<div class="bf" style="--c:${b[2]}" title="${b[0]==='dodge'?'Đòn kế tiếp chắc chắn chí mạng':''}"><canvas width="48" height="48" data-i="${b[0]}"></canvas><b></b></div>`).join('');$$('#buffs canvas').forEach(c=>drawIcon(c.getContext('2d'),c.dataset.i,48))}
 $$('#buffs b').forEach((b,i)=>{const v=bl[i]?bl[i][1]:0;b.textContent=v>0?Math.ceil(v):''});
 // trùm
 const B=G.boss&&!G.boss.dead&&G.boss.mode!=='idle'?G.boss:null;if(!!B!==ui.cache.boss){ui.cache.boss=!!B;$('#bossbar').hidden=!B}
 if(B){setTxt('#bname',FOES[B.type].n);setTxt('#bphase',B.stagT>0?'ĐANG CHOÁNG · nhận ×1,5 sát thương':B.stagImm>0?'Giai đoạn '+B.phase+' · giáp đang hồi':'Giai đoạn '+B.phase);setBar('#bbar',B.hp/B.max);setBar('#sbar',B.stagImm>0?0:B.stag/(B.stagMax||FOES[B.type].stag*(B.hpMul||1)))}
 // combo
 const cm=G.combo>=3;if(cm!==ui.cache.cm){ui.cache.cm=cm;$('#combo').hidden=!cm}if(cm){if(ui.cache.cn!==G.combo){ui.cache.cn=G.combo;$('#cnum').textContent=G.combo;const cb=$('#combo');cb.classList.remove('pop');void cb.offsetWidth;cb.classList.add('pop')}{const cv=Math.round(Math.max(0,G.comboT/2.6)*50)/50;if(ui.cache.cbv!==cv){ui.cache.cbv=cv;$('#cbar').style.transform=`scaleX(${cv})`}}}
 // gợi ý tương tác
 setTxt('#prompt',mode!=='play'?'':G.near?`E · Nói chuyện với ${G.near.n}`:G.chest?(G.chest.seal?'E · Mở Rương Ấn cổ':'E · Mở rương báu'):G.wellAw?'E · Thức tỉnh trang bị bên Giếng':G.tame?'E · Dừng vạch sáng trong vùng xanh':G.tameM?'E · Thuần phục '+MOUNTS[G.tameM.k].n:G.glyph?'E · Chạm vào '+G.glyph.n:G.portal?'E · Dịch chuyển tới '+G.portal.n:'');
 setTxt('#clock',clockStr(G.day));
 miniT-=dt;if(miniT<=0){miniT=.1;drawMini();tickQuest()}
 portT-=dt;if(portT<=0){portT=.08;const pk=S.cls+S.sex;{ui.cache.pk=pk;drawPortrait($('#portc').getContext('2d'),S.cls,120,G.t,S.sex,visEq())}}
 if(P.dead>1.6&&mode==='play'){mode='dead';$('#deadov').hidden=false}
}
// ===== chỉ đường nhiệm vụ =====
function navTarget(){const q=MAINQ[S.q];if(!q)return null;const id=q.id;
 const near=ts=>{let b=null,bd=1e9;for(const f of G.foes){if(f.dead||!ts.includes(f.type))continue;const d=Math.abs(f.x-P.x)+Math.abs(f.y-P.y)*.5;if(d<bd){bd=d;b=f}}return b};
 const npc=(nid,nm)=>{const n=G.npcs.find(n=>n.id===nid);return n?{x:n.x,y:n.y,r:90,n:nm||n.n}:null};
 if((q.reg||0)!==REG.id){if(REG.id===0)return S.gate?{x:1250,y:500,r:70,n:'Vòng dịch chuyển → Thiên Môn'}:{x:GATE_X,y:440,r:70,n:'Cổng Lớn → Thành Thiên Môn'};if(q.reg>REG.id&&!S['gate'+(REG.id+1)])return{x:GATE_X,y:440,r:70,n:REG.gateN};return npc('porter','Người Giữ Cổng')}
 if(id==='talk')return npc('elder');if(id==='city')return npc('captain');if(id==='town')return npc('chief');if(id==='tower')return npc('astro');if(id==='oracle')return npc('oracle');if(id==='pearl')return npc('pearl');if(id==='druid')return npc('druid');if(id==='dawn')return npc('dawn');if(id==='sage')return npc('sage');if(id==='dawn2')return npc('dawn2');
 if(id==='dummy'||id==='skill'){const f=near(id==='dummy'?['dummy']:['dummy','slime','goblin','spear','wolf']);return f?{x:f.x,y:f.y,r:70,n:id==='dummy'?'Hình nộm':'Mục tiêu'}:{x:QX[id],y:P.y,r:90}}
 if(['slime','goblin','wolf','spider','skel','cult','golem','swolf','raider','frostm','wisp','starling','meteor','astral','seer','shade','dknight','hexer','eclipse','crab','jelly','merman','siren','shroom','beetle','moth','treant','cloudling','harpy','valkyr','storm','scarab','gearling','sandwraith','sphinx','voidling','echo','voideye','riftbeast'].includes(id)){const ts=id==='goblin'?['goblin','spear']:[id];const f=near(ts);if(f&&Math.abs(f.x-P.x)<900)return{x:f.x,y:f.y,r:60,n:FOES[f.type].n,foe:1};const s=G.spawners.filter(s=>s.t.some(t=>ts.includes(t))).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0];const x=s?s.x:QX[id];return{x,y:pathTop(x)+30,r:150,n:'Bãi '+FOES[id].n}}
 if(/^boss\d?$/.test(id)){const b=G.foes.find(f=>f.type===REG.boss&&!f.dead);return b?{x:b.x,y:b.y,r:120,n:FOES[REG.boss].n}:{x:BOSS_X,y:470,r:150}}
 if(/^gate\d?$/.test(id))return{x:GATE_X,y:440,r:70,n:REG.gateN};return null}
function navToggle(){const q=MAINQ[S.q];if(!q||mode!=='play')return;if(q.id==='stat'){openSys('status');return}
 G.nav=G.nav&&G.navQ===S.q?0:1;G.navQ=S.q;ui.cache.qk='';sfx('ui');if(G.nav){const t=navTarget();callout(t&&t.n?'Chỉ đường: '+t.n:'Chỉ đường bật','#7dff9a',P.x,P.y-120)}}
function tickQuest(){const q=MAINQ[S.q];checkDaily();const nt=q?navTarget():null,tx=nt?nt.x:null;const dir=tx!=null&&Math.abs(tx-P.x)>220?(tx>P.x?'Đi về phía đông ›':'‹ Đi về phía tây'):'';
 const nv=G.nav&&G.navQ===S.q;const key=[S.q,S.qn,dir,nv,S.daily.kill,S.daily.skill,S.daily.pdodge,S.daily.done,Math.ceil(bossWait()/1000)].join('|');if(key===ui.cache.qk)return;ui.cache.qk=key;
 let h='<h4>NHIỆM VỤ CHÍNH</h4>';if(q){h+=`<div class="qn">${esc(q.n)}</div><div class="qo">${esc(q.o)}</div>`;if(q.need>1)h+=`<span class="qp">${S.qn} / ${q.need}</span> `;if(dir)h+=`<span class="qp">${dir}</span>`;h+=`<div class="qnav${nv?' on':''}">${q.id==='stat'?'👆 Chạm để mở Hệ Thống':nv?'📍 Đang chỉ đường · chạm để tắt':'📍 Chạm để chỉ đường'}</div>`}else h+='<div class="qn">Mọi nhiệm vụ đã xong</div>';
 const bw=bossWait();if(bw){const m=Math.floor(bw/60000),sc=Math.floor(bw/1000)%60;h+=`<div class="dl bw">⏳ ${esc(FOES[REG.boss].n)} hồi sinh sau <b>${m}:${String(sc).padStart(2,'0')}</b></div>`}
 h+='<div class="dl">Hằng ngày: '+(S.daily.done?'<s>✓ Đã nhận thưởng</s>':DAILY.map(d=>{const v=Math.min(d.need,S.daily[d.id]);return v>=d.need?`<s>✓ ${d.n}</s>`:`${d.n} · ${v}/${d.need}`}).join('<br>'))+'</div>';$('#quest').innerHTML=h}
function drawMini(){const cv=$('#minic'),c=cv.getContext('2d'),w=cv.width,h=cv.height;c.clearRect(0,0,w,h);const sx=x=>x/WORLD*w;
 const band=(a,b,col)=>{const g=c.createLinearGradient(0,20,0,40);g.addColorStop(0,shade(col,.15));g.addColorStop(1,shade(col,-.2));c.fillStyle=g;c.fillRect(sx(a),20,sx(b)-sx(a),20)};
 const BC=REG.band;band(0,VEND,BC[0]);band(VEND,ARENA[0],BC[1]);band(ARENA[0],ARENA[1],BC[2]);band(ARENA[1],WORLD,BC[3]);
 c.fillStyle='#e3c38f88';c.fillRect(0,28,w,4);
 c.strokeStyle='#ffffffaa';c.lineWidth=1.5;c.strokeRect(sx(G.cam)+.5,15.5,sx(W),29);
 for(const f of G.foes)if(!f.dead&&f.type!=='dummy'&&!FOES[f.type].boss){c.fillStyle=f.type==='ghost'?'#9be7ff':'#ff5a5a';c.fillRect(sx(f.x)-1.5,22+(f.y-TOP)/(BOT-TOP)*14,3,3)}
 const dot=(x,col,r=4)=>{c.fillStyle=col;c.strokeStyle='#000';c.lineWidth=1.5;c.beginPath();c.arc(sx(x),30,r,0,7);c.fill();c.stroke()};
 for(const n of G.npcs)if(!n.wander)dot(n.x,['elder','captain','chief','astro','oracle','pearl','druid','dawn','sage','dawn2'].includes(n.id)?'#ffd166':'#ff9a5c',['elder','captain','chief','astro','oracle','pearl','druid','dawn','sage','dawn2'].includes(n.id)?4:3);if(S.ev.well)dot(WELL.x,'#5fe3ff',3);if(S.ev.stone)dot(STONE.x,'#ffb347',3);
 if(!bossDone()){c.fillStyle='#ff3b30';c.strokeStyle='#000';c.beginPath();c.arc(sx(BOSS_X),30,6,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.fillRect(sx(BOSS_X)-3,28,2,2);c.fillRect(sx(BOSS_X)+1,28,2,2)}
 c.strokeStyle=bossDone()?'#ffd166':'#9a86d0';c.lineWidth=2.5;c.beginPath();c.ellipse(sx(GATE_X),30,4,8,0,0,7);c.stroke();
 const q=MAINQ[S.q],nq=q?navTarget():null;if(nq){const x=sx(nq.x),b=Math.sin(G.t*5)*2;c.fillStyle='#ffd166';c.beginPath();c.moveTo(x,14+b);c.lineTo(x-5,6+b);c.lineTo(x+5,6+b);c.fill()}
 const px=sx(P.x);c.fillStyle='#fff';c.strokeStyle='#000';c.lineWidth=1.5;c.beginPath();c.moveTo(px+P.face*6,30);c.lineTo(px-P.face*4,24);c.lineTo(px-P.face*4,36);c.closePath();c.fill();c.stroke();
 c.fillStyle='#cfc3e8';c.font='700 10px "Be Vietnam Pro",sans-serif';c.textAlign='left';c.fillText(REG.mini[0],4,55);c.textAlign='center';c.fillText(REG.mini[1],sx((VEND+ARENA[0])/2),55);c.textAlign='right';c.fillText(REG.mini[2],w-4,55)}

// ================= THÔNG BÁO HỆ THỐNG =================
ui.sys=(title,body,kind='sys')=>{const box=$('#notes');if(!box)return;const d=document.createElement('div');d.className='note n_'+kind;d.innerHTML=`<div class="h">[ HỆ THỐNG ]</div><div class="t">${title}</div>${body?`<div>${body}</div>`:''}`;box.appendChild(d);while(box.children.length>4)box.firstChild.remove();
 setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),450)},kind==='secret'?7000:5200);if(kind!=='sys')sfx('ting')};
ui.zone=z=>{const [a,b]=REG.zones[z];setTxt('#zname',a);const el=$('#zoneb');el.querySelector('b').textContent=a;el.querySelector('span').textContent=b;el.classList.remove('on');void el.offsetWidth;el.classList.add('on')};
ui.bossIntro=f=>{const el=$('#bossin');const bi=el.querySelector('img');if(IMG.boss_boar&&f.type==='boar'){bi.src=IMG.boss_boar.src;bi.hidden=false}else bi.hidden=true;el.querySelector('b').textContent=FOES[f.type].n;el.hidden=false;const d=el.firstElementChild;d.style.animation='none';void d.offsetWidth;d.style.animation='';clearTimeout(ui.bt);ui.bt=setTimeout(()=>el.hidden=true,2400)};
ui.cutIn=id=>{const el=$('#cut'),C=CLASSES[S.cls];el.style.setProperty('--c1',C.col);el.style.setProperty('--c2',shade(C.col,-.55));el.querySelector('b').textContent=SKILLS[id].n;
 const c=el.querySelector('canvas').getContext('2d');c.clearRect(0,0,360,360);const bim=null;if(bim){c.save();c.imageSmoothingQuality="high";c.drawImage(bim,0,0,240,240,0,0,360,360);c.restore()}else{c.save();c.globalCompositeOperation='lighter';glow(c,180,170,170,'rgba(255,255,255,.5)');c.restore();drawChar(c,S.cls,{x:170,y:330,face:1,t:G.t,sc:3.6,fem:S.sex==='f',eq:visEq(),cast:{p:.6,type:CASTT[id]==='spin'||CASTT[id]==='dash'?'thrust':CASTT[id]}})}
 el.hidden=true;void el.offsetWidth;el.hidden=false;clearTimeout(ui.ct);ui.ct=setTimeout(()=>el.hidden=true,1080)};
ui.showEnd=()=>{mode='end';{const e=$('#endov');const r2=REG.id>=1;e.querySelector('h2').textContent=REG.id===9?'Cổng Hừng Đông · Hết':'Giai đoạn '+(REG.id+1)+' hoàn thành';e.querySelector('p').textContent=REG.id===9?'Kẻ Nuốt Bình Minh tan biến. Từ tâm Cổng, mặt trời mọc lên cùng lúc trên mọi thế giới ngươi từng đi qua. Hừng Đông mỉm cười: "Cổng giờ là của ngươi. Hãy giữ cho các thế giới luôn được nối với nhau." Cảm ơn bạn đã đi hết hành trình. Bạn vẫn có thể ở lại, săn quái và thử sức với trùm ban đêm ở mọi vùng.':REG.id===8?'Kim đồng hồ khổng lồ nhích thêm một nấc. Thời gian lại chảy. Nhưng từ khe nứt sau Tháp Đồng Hồ, bóng tối đang nuốt dần ánh bình minh. Hừng Đông nói: "Đó là kẻ đã đứng sau mọi chuyện. Hắn ở tâm Cổng." Câu chuyện đi tới hồi kết ở giai đoạn 10.':REG.id===7?'Thiên Sứ Sa Ngã buông vầng hào quang vỡ. Hừng Đông nắm tay ngươi: "Cổng không phải để chia cắt các thế giới. Nó để nối chúng lại. Và giờ, chìa khóa là ngươi." Phía sau Cổng Thiên Khung là những thế giới chưa có tên. Câu chuyện còn tiếp ở giai đoạn 9.':REG.id===6?'Mảnh trời cuối cùng bay khỏi Lõi Cội Nguồn. Lần đầu tiên sau nhiều năm, bầu trời liền lại trọn vẹn. Hừng Đông hiện hình trước mặt ngươi: "Giờ ngươi đã sẵn sàng nghe sự thật về ta... và về Cổng." Câu chuyện còn tiếp ở giai đoạn 8.':REG.id===5?'Mảnh trời dưới đáy biển bay lên, nối vào nửa bầu trời còn lại. Hừng Đông nói: "Còn một mảnh cuối cùng. Nó nằm ở nơi ngươi đã bắt đầu." Câu chuyện còn tiếp ở giai đoạn 7.':REG.id===4?'Mặt trời mọc trên Ngai Đêm. Hừng Đông thì thầm: "Bầu trời đã liền lại một nửa. Nửa kia nằm sau những Cổng chưa ai từng thấy." Câu chuyện còn tiếp ở giai đoạn 6.':REG.id===3?'Cổng Bình Minh mở ra. Lần đầu tiên, giọng Hệ Thống vang lên rõ ràng: "Ta tên là Hừng Đông. Ta đã chờ ngươi rất lâu." Câu chuyện còn tiếp ở giai đoạn 5.':REG.id===2?'Cổng Tinh Tú đã mở. Bên kia là bầu trời sao rơi, nơi Hệ Thống lần đầu để lộ tên thật của nó. Vùng đất ấy sẽ mở ở giai đoạn 4.':r2?'Cổng Hắc Diệu đã mở. Phía sau là Băng Nguyên phương Bắc.':'Phía bên kia Cổng Lớn là Thành Thiên Môn, Sảnh Lớn nơi mọi thợ săn gặp nhau.'}const found=SECRETS.filter(s=>S.ev[s.k]&&(s.k!=='ghosts'||S.ev.ghosts>=3)).length;
 $('#endstats').innerHTML=[[S.lv,'Cấp độ'],[fmt(S.kills),'Quái đã hạ'],[S.best,'Combo cao nhất'],[found+'/4','Bí mật đã tìm']].map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join('');$('#endov').hidden=false};

// ================= HỘI THOẠI =================
function npcTalk(n){const q=MAINQ[S.q]?.id;if(n.id==='captain')return captainTalk(q);if(n.id==='chief')return chiefTalk(q);if(n.id==='astro')return astroTalk(q);if(n.id==='oracle')return oracleTalk(q);if(n.id==='pearl')return pearlTalk(q);if(n.id==='druid')return druidTalk(q);if(n.id==='dawn')return dawnTalk(q);if(n.id==='sage')return sageTalk(q);if(n.id==='dawn2')return dawn2Talk(q);if(n.id==='porter')return porterTalk();
 if(n.id==='elder'){const L={
  talk:['Ồ... con tỉnh rồi à? Ta là Già Lục, trưởng làng Sương Mai này.','Đêm qua bầu trời rách ra một vệt sáng. Sáng nay con thức dậy với một giọng nói trong đầu, phải không?','Đó là Hệ Thống. Nghìn năm trước, chỉ những Người Thức Tỉnh mới nghe được nó. Họ đã cứu thế giới khỏi Đêm Dài.','Giờ các Cổng lại mở. Trước hết, hãy ra hình nộm cạnh sạp Cô Mận mà luyện tay. Đánh liên tục bằng phím J.'],
  dummy:['Cứ đánh hình nộm đi. Nhấn J liên tục để ra đủ ba nhát, nhát thứ ba là mạnh nhất.'],
  skill:['Giờ thử sức mạnh thật sự: kỹ năng U và I. Đánh trúng sẽ nạp thanh Nộ, đầy thì phím O tung chiêu tối thượng.'],
  slime:['Lũ Slime Sương lại bò tới bìa làng phía đông. Dẹp chúng giúp ta.','Nhớ nhé: L để lướt né. Né đúng lúc đòn tới, thời gian sẽ chậm lại.'],
  stat:['Hệ Thống thưởng điểm cho con rồi đấy. Nhấn C để mở bảng Trạng Thái.','Không ai bắt con theo khuôn nào. Cộng vào đâu, con sẽ thành người như thế.'],
  goblin:['Qua cổng làng là Đồng cỏ Lá Xanh. Lũ quỷ lùn dạo này đông bất thường...'],
  wolf:['Sói Xám chỉ lao tới sau khi cúi người gầm gừ. Thấy nó cúi là lướt né ngay.'],
  boss:['Cuối đồng cỏ có một Cổng Lớn cổ xưa, con Lợn Rừng Gai Sắt canh giữ nó.','Khi thanh choáng vàng dưới thanh máu của nó cạn, nó sẽ đứng ngây ra. Đó là lúc dồn hết sức.'],
  gate:['Cổng đã mở... Ta đã đợi ngày này lâu lắm rồi. Đi đi, Người Thức Tỉnh.']}[q]||['Thành Thiên Môn đang chờ con ở bên kia Cổng Lớn.'];
  const lines=[...L];if(S.q>=3){if(!S.ev.well&&Math.random()<.5)lines.push('À, người xưa nói giếng làng biết lắng nghe... nhưng chỉ khi trăng lên, và người ta chịu đứng thật yên.');else if(!S.ev.stone&&Math.random()<.6)lines.push('Có kẻ kể rằng giữa đồng cỏ có một phiến đá chỉ hiện ra trước đôi mắt tinh tường.')}
  return{lines,end:()=>{if(q==='talk')questProg('talk',1)}}}
 if(n.id==='merchant'){const night=G.sky.d>.38;const m=missingOf(2);const nid=night&&m.length?m[Math.floor(Date.now()/(DAY_LEN*1000))%m.length]:null;return{lines:[night?'Suỵt... ban đêm cô mở chợ đêm. Hàng hiếm, mỗi đêm một món thôi đấy.':'Chào thợ săn trẻ! Bình Máu của cô hồi ngay 40% máu đấy. Mua vài bình phòng thân nhé?'],choices:[...(nid?[{t:`Chợ đêm: ${itemName(nid)} (Hiếm) · 450 vàng`,fn:()=>{if(S.gold<450){setLine('Chưa đủ vàng rồi cưng.');sfx('nope');return}S.gold-=450;closeDialog();grantItem(nid,'Mua ở chợ đêm của Cô Mận')}}]:[]),
  {t:'Mua 1 Bình Máu · '+fmt(potPrice())+' vàng',fn:()=>buy(1,potPrice())},{t:'Mua 5 Bình Máu · '+fmt(Math.round(potPrice()*4.5))+' vàng',fn:()=>buy(5,Math.round(potPrice()*4.5))},{t:'Tạm biệt',fn:()=>closeDialog()}]}}
 if(n.id==='well')return{lines:['Mặt nước giếng phản chiếu ánh trăng... Món đồ Huyền thoại trong tay bạn khẽ rung lên.','(Cần 1 Lõi Thần Thoại và 3 Mảnh Ấn Hừng Đông. Bạn có '+S.mat.core+' Lõi, '+S.mat.seal+' Mảnh Ấn.)'],
  choices:[...Object.keys(AWK).filter(id=>S.bag.includes(id)&&!S.bag.includes(AWK[id])).map(id=>({t:'Thức tỉnh '+itemName(id)+' → '+itemName(AWK[id]),fn:()=>{closeDialog();awaken(id)}})),{t:'Rời đi',fn:()=>closeDialog()}]};
 if(n.id==='smith'){const C=CLASSES[S.cls];const ch=[{t:'Rèn đồ Thường (vàng)',fn:()=>subDlg(['Đồ đúng nghề cho con. Chọn đi.'],missingOf(1).map(id=>({t:itemName(id)+' · '+EQ_PRICE[id[0]]+' vàng',fn:()=>forge(id)})))}];
  ch.push({t:`Rèn đồ Sử thi · 8 Tinh thể Cổng + 300 vàng (có ${S.mat.cry})`,fn:()=>subDlg(['Muốn món Sử thi nào?'],missingOf(3).map(id=>({t:itemName(id)+' · '+statText(itemInfo(S.cls,id).st),fn:()=>forgeHi(id,{cry:8},300)})))});
  ch.push({t:`Rèn đồ Huyền thoại · 3 Mảnh Ấn + 800 vàng (có ${S.mat.seal})`,fn:()=>subDlg(['Mảnh Ấn Hừng Đông... đã nghìn năm ta không thấy thứ này. Chọn đi.'],missingOf(4).map(id=>({t:itemName(id)+' · '+statText(itemInfo(S.cls,id).st),fn:()=>forgeHi(id,{seal:3},800)})))});
  ch.push({t:'Tạm biệt',fn:()=>closeDialog()});
  return{lines:S.eq.b==='b0'?['Hừm. '+C.n+' mà mặc áo vải với cầm đồ tập thì ra cái thể thống gì.','Ta rèn đồ đúng nghề cho con. Đưa vàng đây. Mang Tinh thể Cổng hay Mảnh Ấn về, ta rèn thứ còn tốt hơn.']:['Lò còn nóng. Con cần rèn gì?'],choices:ch}}
 const K=['Anh chị là Người Thức Tỉnh hả? Ngầu quá trời!','Mẹ bảo ban đêm cái giếng làng phát sáng... em hổng dám lại gần.','Lớn lên em cũng sẽ đi qua Cổng Lớn!','Hôm qua em thấy một con ma trong suốt chạy vèo qua đồng cỏ đó, thiệt!'];return{lines:[K[Math.floor(Math.random()*K.length)]]}}
function subDlg(lines,ch){if(!ch.length){setLine('Con đã có hết các món đó rồi.');return}ch.push({t:'Quay lại',fn:()=>{closeDialog();ui.openDialog(G.npcs.find(n=>n.id==='smith'))}});ui.dlg={...ui.dlg,lines,choices:ch,i:0,full:lines[0],shown:0,done:0};$('#dialog .ch').innerHTML=''}
function forgeHi(id,need,gold){for(const k in need)if((S.mat[k]||0)<need[k]){setLine('Thiếu '+MAT_N[k]+'. Cần '+need[k]+', con mới có '+(S.mat[k]||0)+'.');sfx('nope');return}if(S.gold<gold){setLine('Thiếu vàng rồi nhóc.');sfx('nope');return}for(const k in need)S.mat[k]-=need[k];S.gold-=gold;closeDialog();G.shake=10;sfx('boom');later(.6,()=>grantItem(id,'Lão rèn Đồng rèn suốt một đêm'))}
function forge(id){const sl=id[0],cost=EQ_PRICE[sl];if(S.gold<cost){setLine('Thiếu vàng rồi nhóc. Ra đồng cỏ săn thêm đi.');sfx('nope');return}S.gold-=cost;sfx('coin');const sn=ui.dlg.n.n;closeDialog();grantItem(id,sn+' rèn cho bạn')}
function buy(n,cost){if(S.gold<cost){setLine('Ôi, con chưa đủ vàng rồi. Ra đồng cỏ săn thêm nhé!');sfx('nope');return}S.gold-=cost;S.pot+=n;save();sfx('coin');setLine(`Của con đây! Giờ con có ${S.pot} Bình Máu, còn ${fmt(S.gold)} vàng.`)}
function setLine(t){const d=ui.dlg;d.full=t;d.shown=0;d.done=0;say(t,NPCV[d.n.id]||'elder',null,1)}
ui.openDialog=n=>{if(mode!=='play')return;const T=npcTalk(n);mode='dialog';ui.dlg={n,...T,i:0,full:T.lines[0],shown:0,done:0};const el=$('#dialog');el.hidden=false;el.querySelector('.nm').textContent=n.n;el.querySelector('.ch').innerHTML='';sfx('ui');hideTip();ui.placeDlg();say(T.lines[0],NPCV[n.id]||'elder')};
function dlgTick(dt){const d=ui.dlg;if(!d)return;if(!d.done){d.shown+=dt*55;if(d.shown>=d.full.length){d.shown=d.full.length;d.done=1;if(d.i>=d.lines.length-1&&d.choices&&!$('#dialog .ch').children.length)$('#dialog .ch').innerHTML=d.choices.map((c,i)=>`<button data-i="${i}">${i+1}. ${esc(c.t)}</button>`).join('')}}
 const line=$('#dialog .line');const s=d.full.slice(0,Math.floor(d.shown));if(line.textContent!==s)line.textContent=s;$('#dialog .nx').hidden=!d.done||!!d.choices&&d.i>=d.lines.length-1;
 {drawPortrait($('#dialog canvas').getContext('2d'),d.n.look,200,G.t)}}
function advance(){const d=ui.dlg;if(!d)return;if(!d.done){d.shown=d.full.length;return}if(d.i<d.lines.length-1){d.i++;setLine(d.lines[d.i]);sfx('ui')}else if(!d.choices)closeDialog()}
function chooseN(i){const d=ui.dlg;if(d&&d.choices&&d.done&&d.choices[i])d.choices[i].fn()}
function closeDialog(){hush();const d=ui.dlg;ui.dlg=null;$('#dialog').hidden=true;mode='play';if(d&&d.end)d.end()}
$('#dialog .box').addEventListener('click',e=>{if(ui.dlgDragged)return;const b=e.target.closest('button');if(b)chooseN(+b.dataset.i);else advance()});

// ================= BẢNG HỆ THỐNG =================
let sysTab='status',pend=null;
function openSys(tab){if(mode!=='play'&&mode!=='pause')return;$('#menu').hidden=true;mode='sys';sysTab=tab||(S.pts>0?'status':sysTab);pend={str:0,agi:0,int:0,vit:0,per:0};$('#sysw').hidden=false;sfx('ting');hideTip();renderSys()}
function closeSys(){$('#sysw').hidden=true;mode='play'}
$('#sysx').onclick=closeSys;$('#sysw').addEventListener('click',e=>{if(e.target.id==='sysw')closeSys()});
function previewDerive(){for(const k of STATS)S.alloc[k]+=pend[k];const d=derive();for(const k of STATS)S.alloc[k]-=pend[k];return d}
// tẩy điểm: trả lại toàn bộ điểm chỉ số đã cộng, tốn vàng (càng cấp cao, càng nhiều điểm thì càng đắt)
let respecAsk=0;
const respecN=()=>STATS.reduce((a,k)=>a+(S.alloc[k]||0),0);
const respecCost=()=>Math.round(50*S.lv+10*respecN());
function respecBox(){const n=respecN(),c=respecCost(),ok=n>0&&S.gold>=c;
 return `<div class="respec"><span>Đã cộng <b>${n}</b> điểm${n?'':' (chưa có gì để hoàn tác)'}</span><button class="sbtn alt${respecAsk?' warn':''}" id="srespec" ${ok?'':'disabled'}>${respecAsk?'Bấm lần nữa để xác nhận · '+fmt(c)+' vàng':'Hoàn tác điểm đã cộng · '+fmt(c)+' vàng'}</button>${n&&S.gold<c?'<small>Thiếu '+fmt(c-S.gold)+' vàng</small>':''}</div>`}
function doRespec(){const n=respecN(),c=respecCost();if(!n||S.gold<c)return;if(!respecAsk){respecAsk=1;sfx('ui');renderSys();clearTimeout(doRespec.t);doRespec.t=setTimeout(()=>{respecAsk=0;if(mode==='sys'&&sysTab==='status')renderSys()},4000);return}
 respecAsk=0;S.gold-=c;for(const k of STATS)S.alloc[k]=0;S.pts+=n;pend={str:0,agi:0,int:0,vit:0,per:0};refresh();sfx('ting');ui.sys('<b>Đã hoàn tác điểm chỉ số</b>',`Nhận lại ${n} điểm · Tốn ${fmt(c)} vàng. Hãy cộng lại theo ý bạn.`,'quest');save();renderSys()}
function renderSys(){const T=[['status','Trạng thái'],['gear','Trang bị'],['skills','Kỹ năng'],['quests','Nhiệm vụ'],['titles','Danh hiệu'],...(typeof hxTabOn==='function'&&hxTabOn()?[['hx','Bí Ẩn']]:[]),...(S.mounts&&S.mounts.length?[['mt','Thú Cưỡi']]:[]),...(typeof extraTabs==='function'?extraTabs():[])];
 $('#tabs').innerHTML=T.map(([k,n])=>`<button data-t="${k}" class="${k===sysTab?'on':''}">${n}${(k==='status'&&S.pts>0)||(k==='gear'&&ui.gearDot)?'<span class="dot"></span>':''}</button>`).join('');
 const box=$('#sysc');const C=CLASSES[S.cls];
 if(sysTab==='status'){const used=STATS.reduce((a,k)=>a+pend[k],0),left=S.pts-used;const nd=previewDerive();const cur=D;
  const per1=k=>{S.alloc[k]+=10;const d=derive();S.alloc[k]-=10;return (d.atk-cur.atk)/10};
  const dmgB=k=>{const g=per1(k);return g>0?`<em class="dmgb on">+${(+g.toFixed(g<10?1:0)).toLocaleString('vi-VN')} sát thương mỗi điểm${(CLASSES[S.cls].coef[k]||0)>=1?' · chỉ số chính':''}</em>`:`<em class="dmgb">Không tăng sát thương</em>`};
  const row=k=>{const base=cur.s[k];return`<div class="srow"><span class="ab">${STAT_S[k]}</span><span class="nm">${STAT_N[k]}<small>${STAT_D[k]}</small>${dmgB(k)}</span><span class="vl">${base}${pend[k]?`<i> +${pend[k]}</i>`:''}</span><button class="pm" data-m="${k}" ${pend[k]?'':'disabled'} aria-label="Bớt ${STAT_N[k]}">−</button><button class="pm" data-p="${k}" ${left>0?'':'disabled'} aria-label="Thêm ${STAT_N[k]}">+</button></div>`};
  const dv=(l,a,b,f=v=>fmt(v))=>`<span>${l}</span><b>${f(a)}${f(a)!==f(b)?` <span class="up">→ ${f(b)}</span>`:''}</b>`;const pc=v=>(v*100).toFixed(1).replace('.',',')+'%';
  box.innerHTML=`<div class="st"><div class="me"><canvas width="240" height="240" id="sysport"></canvas><h3>${esc(S.name)}</h3><div class="rk">Hạng ${rankOf()} · Cấp ${S.lv}</div><div class="tt">Danh hiệu: ${esc(TITLES[S.title].n)}</div>
   <div class="kv"><span>Nghề</span><b>${clsN()}</b><span>Kinh nghiệm</span><b>${fmt(S.xp)} / ${fmt(need())}</b><span>Vàng</span><b>${fmt(S.gold)}</b><span>Quái đã hạ</span><b>${fmt(S.kills)}</b><span>Combo cao nhất</span><b>${S.best}</b></div></div>
   <div class="alloc"><h4>CHỈ SỐ</h4><div class="ptsb"><span>Điểm chưa cộng</span><b>${left}</b></div>${STATS.map(row).join('')}
    <div class="acts"><button class="sbtn alt" id="sundo" ${used?'':'disabled'}>Hoàn tác</button><button class="sbtn" id="sok" ${used?'':'disabled'}>Xác nhận</button></div>${respecBox()}</div>
   <div class="der"><h4>THUỘC TÍNH</h4><div class="kv">${dv('Máu tối đa',cur.hp,nd.hp)}${dv('Năng lượng',cur.mp,nd.mp)}${dv('Sát thương',cur.atk,nd.atk)}${dv('Chí mạng',cur.crit,nd.crit,pc)}${dv('Tốc đánh',cur.aspd,nd.aspd,v=>'×'+v.toFixed(2).replace('.',','))}${dv('Tốc chạy',cur.spd,nd.spd,v=>'×'+v.toFixed(2).replace('.',','))}${dv('Giảm sát thương',cur.def,nd.def,pc)}${dv('Giảm hồi chiêu',cur.cdr,nd.cdr,pc)}${dv('Hồi năng lượng',cur.mpr,nd.mpr,v=>v.toFixed(1).replace('.',',')+'/giây')}${dv('Vàng rơi thêm',cur.gold,nd.gold,pc)}${dv('Máu được hồi thêm',cur.healP||0,nd.healP||0,pc)}</div>
   <p style="color:#8fb3c9;margin-top:calc(1*var(--u))">Chỉ số chính của ${C.n}: <b style="color:#9fefff">${Object.keys(C.coef).map(k=>STAT_N[k]).join(', ')}</b>. Sức mạnh tăng sát thương vật lý, Trí tuệ tăng sát thương phép. Nhanh nhẹn cho tốc độ, Thể lực cho máu, Tinh thần cho hồi chiêu và hồi máu. Mỗi cấp nhận 5 điểm. Giữ Shift khi bấm + để cộng 5 điểm.</p></div></div>`;
  drawPortrait($('#sysport').getContext('2d'),S.cls,240,G.t,S.sex,visEq())}
 else if(sysTab==='gear'){ui.gearDot=0;renderInv()}
 else if(sysTab==='skills'){const card=(icon,n,tags,d,dm)=>`<div class="skc"><canvas width="96" height="96" data-i="${icon}"></canvas><div><h5>${esc(n)}</h5><div class="tg">${tags.map(t=>`<span>${t}</span>`).join('')}</div><p>${esc(d)}</p>${dm?`<p class="dm">${dm}</p>`:''}</div></div>`;
  let h=`<h4>BỘ KỸ NĂNG · ${clsN().toUpperCase()}</h4><div class="skl">`;h+=card('b_'+S.cls,BASIC[S.cls],['Đánh thường','Phím J'],S.cls==='cleric'?'Thánh quang giáng từ trời xuống kẻ địch gần nhất phía trước, không cần ngắm. Đòn 3 là vòng phán quyết lớn, hồi 2% máu.':S.cls==='windsage'?'Tên gió bay nhanh, xuyên 1 mục tiêu. Đòn 3 bắn 3 mũi tên gió xòe quạt, mỗi mũi xuyên 2 mục tiêu.':S.cls==='mage'?'Tia phép bay thẳng. Đòn 2 bắn 3 tia xòe quạt, đòn 3 là cầu phép nổ lan.':'Chuỗi ba đòn. Đòn thứ ba mạnh nhất. Mỗi đòn trúng nạp Nộ.',`Đòn 1/2/3: ~${fmt(D.atk)} / ${fmt(D.atk*1.1)} / ${fmt(D.atk*1.75)}`);
  skl().forEach((id,i)=>{const sk=SKILLS[id];h+=card(id,sk.n,[sk.ult?'Tối thượng':'Chủ động','Phím '+'UIO'[i],sk.ult?'100 Nộ':sk.mp+' năng lượng','Hồi '+(sk.cd*(1-D.cdr)).toFixed(1).replace('.',',')+' giây'],sk.d,SKMUL[id]?'Ước tính ~'+fmt(D.atk*SKMUL[id])+' sát thương mỗi đòn':'')});
  h+=card('dodge','Lướt né',['Phím L','Hồi 0,7 giây'],'Bất tử trong lúc lướt. Né đúng khoảnh khắc: Né hoàn hảo, đòn kế tiếp chắc chắn chí mạng.','');h+='</div>';box.innerHTML=h;$$('#sysc canvas').forEach(c=>drawIcon(c.getContext('2d'),c.dataset.i,96))}
 else if(sysTab==='quests'){checkDaily();let h='<h4>NHIỆM VỤ CHÍNH</h4><div class="ql qmain">';const q=MAINQ[S.q];if(q)h+=`<div class="qi cur"><span class="mk">!</span><div><b>${esc(q.n)}</b><span class="qo">${esc(q.o)}</span></div><small>${q.need>1?S.qn+'/'+q.need:''}</small></div>`;
  const nd=Math.min(S.q,MAINQ.length),nl=Math.max(0,MAINQ.length-S.q-1);h+=`<div class="qi done"><span class="mk">✓</span><div><b>Đã xong ${nd} nhiệm vụ</b><span class="qo">${nl?'Còn '+nl+' nhiệm vụ chưa mở':'Đã hoàn thành cốt truyện chính'}</span></div><small>${nd}/${MAINQ.length}</small></div></div>`;
  h+='<h4>NHIỆM VỤ HẰNG NGÀY</h4><div class="ql">'+DAILY.map(d=>{const v=Math.min(d.need,S.daily[d.id]),ok=v>=d.need;return`<div class="qi ${ok?'done':'cur'}"><span class="mk">${ok?'✓':'!'}</span><div><b>${d.n}</b><small>Làm mới mỗi ngày</small></div><small>${v}/${d.need}</small></div>`}).join('')+`<div class="qi"><span class="mk">★</span><div><b>Phần thưởng</b><small>+3 điểm chỉ số, 50 vàng, 2 Bình Máu, danh hiệu Người Giữ Lời</small></div><small>${S.daily.done?'Đã nhận':''}</small></div></div>`;
  const found=SECRETS.filter(s=>s.k==='ghosts'?S.ev.ghosts>0:S.ev[s.k]);h+=`<h4>BÍ MẬT ĐÃ KHÁM PHÁ · ${found.length}/${SECRETS.length}</h4><div class="ql">`+SECRETS.map(s=>{const f=s.k==='ghosts'?S.ev.ghosts>0:S.ev[s.k];return`<div class="qi secret ${f?'done':'lock'}"><span class="mk">${f?'✓':'?'}</span><div><b>${f?s.n:'???'}</b><small>${f?(s.k==='ghosts'?'Mảnh linh hồn '+Math.min(3,S.ev.ghosts)+'/3':'Đã khám phá'):esc(s.h)}</small></div><small></small></div>`}).join('')+'</div>';box.innerHTML=h}
 else if(sysTab==='hx')box.innerHTML=hxPanel();
 else if(sysTab==='mt')box.innerHTML=mountPanel();
 else if(typeof EXTRA_P!=='undefined'&&EXTRA_P[sysTab])box.innerHTML=EXTRA_P[sysTab]();
 else{const own=S.titles;let h='<h4>DANH HIỆU</h4><p style="color:#8fb3c9;margin:0 0 calc(1*var(--u))">Mỗi lúc chỉ trang bị được một danh hiệu. Danh hiệu cho thêm chỉ số.</p>';h+=own.map(k=>`<div class="ti ${k===S.title?'eq':''}"><div><b>${esc(TITLES[k].n)}</b><br><small>${esc(TITLES[k].d)}</small></div>${k===S.title?'<span style="color:#ff8ad8;font-weight:700">Đang dùng</span>':`<button class="sbtn" data-eq="${k}">Trang bị</button>`}</div>`).join('');
  const lock=Object.keys(TITLES).length-own.length;if(lock)h+=`<div class="ti" style="opacity:.6"><div><b style="color:#8fb3c9">??? · ${lock} danh hiệu chưa mở khóa</b><br><small>Hoàn thành nhiệm vụ, hạ trùm và khám phá bí mật để nhận.</small></div></div>`;box.innerHTML=h}}
$('#sysw').addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t){sysTab=t.dataset.t;sfx('ui');renderSys();return}
 if(invClick(e))return;
 const p=e.target.closest('[data-p]');if(p){const used=STATS.reduce((a,k)=>a+pend[k],0);const n=Math.min(e.shiftKey?5:1,S.pts-used);pend[p.dataset.p]+=n;sfx('ui');renderSys();return}
 const m=e.target.closest('[data-m]');if(m){pend[m.dataset.m]=Math.max(0,pend[m.dataset.m]-(e.shiftKey?5:1));sfx('ui');renderSys();return}
 if(e.target.id==='srespec'){doRespec();return}
 if(e.target.id==='sundo'){pend={str:0,agi:0,int:0,vit:0,per:0};renderSys();return}
 if(e.target.id==='sok'){const used=STATS.reduce((a,k)=>a+pend[k],0);if(!used)return;for(const k of STATS)S.alloc[k]+=pend[k];S.pts-=used;pend={str:0,agi:0,int:0,vit:0,per:0};refresh();sfx('lvl');ui.sys('<b>Chỉ số đã được cập nhật</b>',`Đã cộng ${used} điểm.`,'quest');questProg('stat',1);save();renderSys();return}
 const ge=e.target.closest('[data-gear]');if(ge){equip(ge.dataset.gear);renderSys();return}
 const q=e.target.closest('[data-eq]');if(q){S.title=q.dataset.eq;refresh();save();sfx('ting');renderSys()}});

// ================= TÚI ĐỒ / TRANG BỊ (bố cục kiểu game mobile) =================
const ICN={};const EMPTY={h:1,c:1};
function charRender(eq,o){const cv=document.createElement('canvas');cv.width=cv.height=320;const c=cv.getContext('2d');NOSHIELD=1;
 try{drawChar(c,S.cls,{x:160,y:240,face:1,t:.4,sc:1.7,fem:S.sex==='f',eq,...o})}catch(e){console.error(e)}NOSHIELD=0;return c.getImageData(0,0,320,320)}
function slotGlyph(sl){const cv=document.createElement('canvas');cv.width=cv.height=112;const c=cv.getContext('2d');c.translate(56,56);c.fillStyle='#5b6675';c.strokeStyle='#8590a0';c.lineWidth=3;c.lineJoin='round';c.beginPath();
 if(sl==='w'){c.rotate(-.78);c.moveTo(-5,24);c.lineTo(-5,-26);c.lineTo(0,-36);c.lineTo(5,-26);c.lineTo(5,24);c.closePath();c.fill();c.stroke();c.beginPath();c.rect(-16,20,32,7);c.rect(-4,27,8,14);c.fill();c.stroke()}
 else if(sl==='h'){c.moveTo(-28,12);c.quadraticCurveTo(-30,-30,0,-30);c.quadraticCurveTo(30,-30,28,12);c.lineTo(28,24);c.lineTo(8,24);c.lineTo(8,2);c.lineTo(-8,2);c.lineTo(-8,24);c.lineTo(-28,24);c.closePath();c.fill();c.stroke()}
 else if(sl==='b'){c.moveTo(-14,-30);c.lineTo(-34,-20);c.lineTo(-28,0);c.lineTo(-20,-4);c.lineTo(-20,30);c.lineTo(20,30);c.lineTo(20,-4);c.lineTo(28,0);c.lineTo(34,-20);c.lineTo(14,-30);c.quadraticCurveTo(0,-20,-14,-30);c.closePath();c.fill();c.stroke()}
 else if(sl==='f'){c.moveTo(-14,-30);c.lineTo(6,-30);c.lineTo(6,8);c.quadraticCurveTo(30,10,32,26);c.lineTo(-16,26);c.closePath();c.fill();c.stroke()}
 else{for(const s of [-1,1]){c.beginPath();c.moveTo(s*4,10);c.quadraticCurveTo(s*14,-30,s*38,-30);c.quadraticCurveTo(s*34,-14,s*36,-8);c.quadraticCurveTo(s*24,-4,s*26,4);c.quadraticCurveTo(s*14,6,s*4,18);c.closePath();c.fill();c.stroke()}}
 return cv.toDataURL()}
function itemIcon(id){const key=S.cls+S.sex+id;if(ICN[key])return ICN[key];const sl=id[0];
 if(EMPTY[sl]&&id[1]==='0')return ICN[key]=slotGlyph(sl);
 const eq={w:'w0',h:'h0',b:'b0',f:'f0',c:'c0'};eq[sl]=id;
 let A,B=null;
 if(sl==='c')A=charRender(eq,{backOnly:1});
 else if(sl==='w')A=charRender(eq,{wpOnly:1});
 else{A=charRender(eq,{bare:1});const e2={...eq};e2[sl]=id===sl+'0'?sl+'1a':sl+'0';B=charRender(e2,{bare:1})}
 const W=320,a=A.data,m=new Uint8Array(W*W);
 for(let i=0;i<W*W;i++){const j=i*4;if(a[j+3]<20)continue;if(!B){m[i]=1;continue}const b=B.data;if(Math.abs(a[j]-b[j])+Math.abs(a[j+1]-b[j+1])+Math.abs(a[j+2]-b[j+2])+Math.abs(a[j+3]-b[j+3])>36)m[i]=1}
 // nới viền 2px để giữ nét viền
 const m2=new Uint8Array(m);if(B)for(let y=2;y<W-2;y++)for(let x=2;x<W-2;x++){const i=y*W+x;if(m[i]||a[i*4+3]<20)continue;let n=0;for(let dy=-2;dy<=2&&!n;dy++)for(let dx=-2;dx<=2;dx++)if(m[i+dy*W+dx]){n=1;break}if(n)m2[i]=1}
 let x0=W,y0=W,x1=0,y1=0;const out=new ImageData(W,W);for(let i=0;i<W*W;i++)if(m2[i]){const j=i*4;out.data[j]=a[j];out.data[j+1]=a[j+1];out.data[j+2]=a[j+2];out.data[j+3]=a[j+3];const x=i%W,y=(i/W)|0;if(a[j+3]<110)continue;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 const cv=document.createElement('canvas');cv.width=cv.height=112;if(x1<x0)return ICN[key]=slotGlyph(sl);
 const tmp=document.createElement('canvas');tmp.width=tmp.height=W;tmp.getContext('2d').putImageData(out,0,0);
 const bw=x1-x0+1,bh=y1-y0+1,s=Math.min(96/bw,96/bh,2.6);const c=cv.getContext('2d');c.imageSmoothingQuality='high';c.drawImage(tmp,x0,y0,bw,bh,56-bw*s/2,56-bh*s/2,bw*s,bh*s);
 return ICN[key]=cv.toDataURL()}
const MATI={cry:'#7fe3ff',seal:'#ffb13d',core:'#ff5a7a'};
function bestUp(sl){const cur=itemScore(S.eq[sl]);return S.bag.some(id=>id[0]===sl&&itemScore(id)>cur+1e-6)}
function cellH(id,o={}){const it=itemInfo(S.cls,id);const own=S.bag.includes(id);const on=S.eq[id[0]]===id,lk=S.look&&S.look[id[0]]===id;
 return`<button class="cell r${it.r} ${own?'':'lock'} ${o.sel?'sel':''}" data-it="${id}" title="${esc(it.n)}" style="--tc:${RAR[it.r].c}"><img src="${itemIcon(id)}" alt="">${on?'<i class="eqm">E</i>':''}${lk&&S.vis?'<i class="lkm">✦</i>':''}${!own?'<i class="q">?</i>':''}${own&&!on&&itemScore(id)>itemScore(S.eq[id[0]])+1e-6?'<em class="up">▲</em>':''}</button>`}
function renderInv(){const I=ui.inv||(ui.inv={tab:'all',pop:null});const box=$('#sysc');const set=eqSet();
 const slot=sl=>{const id=S.eq[sl],it=itemInfo(S.cls,id),l=S.enh[sl]||0;return`<button class="cell slot r${it.r} ${EMPTY[sl]&&id[1]==='0'?'empty':''}" data-slot="${sl}" style="--tc:${RAR[it.r].c}"><img src="${itemIcon((S.vis&&S.look&&S.look[sl]&&S.bag.includes(S.look[sl]))?S.look[sl]:id)}" alt="">${l?`<i class="lv">+${l}</i>`:''}${bestUp(sl)?'<em class="up">▲</em>':''}<span>${SLOT_N[sl]}</span></button>`};
 const T=[['all','Tất cả'],['w','Vũ khí'],['h','Mũ'],['b','Giáp'],['f','Giày'],['c','Lưng'],['m','Vật liệu'],['col','Sưu tập']];
 let cells='';
 if(I.tab==='m')cells=['cry','seal','core'].map(k=>`<button class="cell mat" data-mat="${k}" style="--tc:${MATI[k]}"><i class="gem"></i><b>${S.mat[k]||0}</b></button>`).join('');
 else if(I.tab==='col')cells=SLOTS.map(sl=>ALLID(sl).filter(id=>!(EMPTY[sl]&&id[1]==='0')).map(id=>cellH(id)).join('')).join('');
 else{const ids=S.bag.filter(id=>!(EMPTY[id[0]]&&id[1]==='0')&&(I.tab==='all'||id[0]===I.tab)).sort((a,b)=>(+b[1])-(+a[1])||SLOTS.indexOf(a[0])-SLOTS.indexOf(b[0]));cells=ids.map(id=>cellH(id)).join('')}
 const tot=S.bag.length;
 box.innerHTML=`<div class="inv"><div class="istage"><div class="cp"><span>Chiến lực</span><b>${fmt(power())}</b></div>
  <div class="slc">${['w','h','b'].map(slot).join('')}</div><canvas width="300" height="360" id="gearc"></canvas><div class="slc">${['f','c'].map(slot).join('')}<div class="cell slot setc ${set?'r'+set:'off'}" style="--tc:${set?RAR[set].c:'#556'}" title="${set?SETB[set].n+': '+statText(SETB[set].st):'Thưởng bộ: mặc đủ 5 món Huyền thoại trở lên'}"><b>${set?'★':'☆'}</b><span>Bộ</span></div></div>
  <div class="sbar"><button class="ibtn gold" id="ienh">Cường hóa</button><button class="ibtn ${S.vis?'on':''}" id="ilook">Ngoại trang</button></div></div>
  <div class="bag"><div class="btabs">${T.map(([k,n])=>`<button data-bt="${k}" class="${I.tab===k?'on':''}">${n}</button>`).join('')}</div><div class="bgrid">${cells}</div>
  <div class="cap">${I.tab==='col'?`${S.bag.length}/${SLOTS.length*13}`:`${tot}/80`}</div></div>${invPop()}</div>`;
 drawGearDoll()}
function drawGearDoll(){const cv=$('#gearc');if(!cv)return;const gc=cv.getContext('2d');gc.clearRect(0,0,300,360);gc.save();gc.globalCompositeOperation='lighter';glow(gc,150,200,150,'rgba(95,227,255,.28)');gc.restore();
 gc.fillStyle='rgba(95,227,255,.18)';gc.beginPath();gc.ellipse(150,318,80,16,0,0,7);gc.fill();drawChar(gc,S.cls,{x:150,y:316,face:1,t:performance.now()/1000,sc:2.3,fem:S.sex==='f',eq:visEq()})}
function skH(id,l){const k=itemSkill(id,l);return k?`<p class="isk"><b>${k.n}</b>${k.d}</p>`:''}
function invPop(){const P2=ui.inv.pop;if(!P2)return'';
 if(P2.slot){const sl=P2.slot,id=S.eq[sl],it=itemInfo(S.cls,id),l=S.enh[sl]||0,c=enhCost(l),mx=l>=ENH_MAX;const ok=!mx&&S.gold>=c.gold&&(S.mat.cry||0)>=c.cry;
  const nx={};for(const k in ENH[sl])nx[k]=ENH[sl][k];
  return`<div class="ipop" style="--tc:${RAR[it.r].c}"><button class="px" data-pop="x">✕</button><div class="ph"><img src="${itemIcon(id)}"><div><b>${esc(it.n)} <i>+${l}</i></b><small><i class="bac">Bậc ${BAC[it.r]}</i> ${RAR[it.r].n} · ${SLOT_N[sl]}</small></div></div>${skH(id,l)}
   <div class="enhb">${Array.from({length:ENH_MAX},(_,i)=>`<i class="${i<l?'on':''}"></i>`).join('')}</div>
   <p class="st2">${mx?'Đã tối đa':`Mỗi cấp: ${statText(nx)}`}</p>${mx?'':`<p class="cost"><span class="g">${c.gold}</span>${c.cry?`<span class="c">${c.cry}</span>`:''}</p>`}
   <div class="pb">${mx?'':`<button class="ibtn gold" data-enh="${sl}" ${ok?'':'disabled'}>Cường hóa +${l+1}</button>`}${EMPTY[sl]&&id[1]!=='0'?`<button class="ibtn" data-wear="${sl}0">Tháo</button>`:''}<button class="ibtn" data-bt="${sl}">Đổi đồ</button></div></div>`}
 const id=P2.item,it=itemInfo(S.cls,id),own=S.bag.includes(id),sl=id[0],cur=itemInfo(S.cls,S.eq[sl]),on=S.eq[sl]===id,lk=S.look&&S.look[sl]===id;
 const keys=[...new Set([...Object.keys(it.st),...Object.keys(cur.st)])].filter(k=>it.st[k]||cur.st[k]);
 const fv=(k,v)=>['main','per','mp'].includes(k)?Math.round(v):Math.round(v*100)+'%';
 const rows=keys.map(k=>{const a=it.st[k]||0,b=cur.st[k]||0,d=a-b;return`<div><span>${STN[k]}</span><b>+${fv(k,a)}</b>${on||!d?'<i></i>':`<i class="${d>0?'p':'n'}">${d>0?'▲':'▼'}${fv(k,Math.abs(d))}</i>`}</div>`}).join('');
 return`<div class="ipop" style="--tc:${RAR[it.r].c}"><button class="px" data-pop="x">✕</button><div class="ph"><img src="${itemIcon(id)}"><div><b>${own||it.u?esc(it.n):'???'}</b><small><i class="bac">Bậc ${BAC[it.r]}</i> ${RAR[it.r].n} · ${SLOT_N[sl]}</small></div></div>
  ${own?`<div class="pb g3top">${on?'<span class="eqd">Đang mặc</span>':`<button class="ibtn gold" data-wear="${id}">Mặc</button>`}<button class="ibtn ${lk?'on':''}" data-look="${id}">${lk?'Bỏ ngoại trang':'Ngoại trang'}</button></div>`:''}
  ${own?`<div class="srows">${rows}</div>`:''}${skH(id,on?S.enh[sl]||0:0)}${it.u?`<p class="sp">${esc(it.u.sp)}</p>${own?`<p class="lore">“${esc(it.u.lore)}”</p>`:`<p class="how">${esc(it.u.how)} ${uqProg(sl)}</p>`}`:own?'':`<p class="how">${SRC[it.r]||''}</p>`}
</div>`}
function invClick(e){const I=ui.inv;if(!I||sysTab!=='gear')return false;const t=e.target;
 const bt=t.closest('[data-bt]');if(bt){I.tab=bt.dataset.bt;I.pop=null;sfx('ui');renderInv();return true}
 const px=t.closest('[data-pop]');if(px){I.pop=null;renderInv();return true}
 const sl=t.closest('[data-slot]');if(sl){I.pop={slot:sl.dataset.slot};sfx('ui');renderInv();return true}
 const ce=t.closest('[data-it]');if(ce){I.pop={item:ce.dataset.it};sfx('ui');renderInv();return true}
 const w=t.closest('[data-wear]');if(w){equip(w.dataset.wear);I.pop=null;renderInv();return true}
 const lo=t.closest('[data-look]');if(lo){const id=lo.dataset.look,s2=id[0];S.look=S.look||{};S.look[s2]=S.look[s2]===id?null:id;S.vis=1;sfx('ting');save();renderInv();return true}
 const en=t.closest('[data-enh]');if(en){if(enhance(en.dataset.enh)){ring(P.x,P.y,90,'#ffd166')}renderInv();return true}
 if(t.id==='ienh'){I.pop={slot:'w'};sfx('ui');renderInv();return true}
 if(t.id==='ilook'){S.vis=S.vis?0:1;sfx('ting');save();renderInv();return true}
 return false}

// ================= MENU & MÀN HÌNH =================
function openMenu(){if(mode!=='play')return;mode='pause';$('#menu').hidden=false;hideTip()}
function closeMenu(){$('#menu').hidden=true;$('#keys').hidden=true;mode='play'}
$('#menu').addEventListener('click',e=>{const a=e.target.dataset.a;if(a==='resume')closeMenu();else if(a==='sys')openSys();else if(a==='keys'){$('#keys').hidden=false;ui.keysFrom='pause'}else if(a==='home')goHome();else if(a==='mute')$('#bmute').click();else if(a==='full')$('#bfull').click();else if(a==='tut'){closeMenu();startTut()}});
$('#keys').addEventListener('click',e=>{if(e.target.dataset.a==='back')$('#keys').hidden=true});
$('#brevive').onclick=()=>{$('#deadov').hidden=true;respawn();mode='play';ui.zone('village')};
$('#bstay').onclick=()=>{$('#endov').hidden=true;mode='play';P.x=GATE_X-170};
$('#bhome2').onclick=()=>{$('#endov').hidden=true;goHome()};
function goHome(){save();for(const id of ['#menu','#keys','#sysw','#hud','#touch','#dialog','#deadov','#endov'])$(id).hidden=true;titleWorld();showTitle()}
function showTitle(){mode='title';$('#title').hidden=false;const s=loadSave();$('#bcont').hidden=!s;if(s)$("#bcont").textContent=`Tiếp tục · ${s.name} · Cấp ${s.lv}`;$('#bnew').textContent='Hành trình mới';ui.newArm=0}
function titleWorld(){const s=loadSave();S=s||newSave('Lữ Khách','knight');D=derive();setRegion(0);P=mkPlayer(700,420);P.hidden=1;newWorld();G.day=.04;PLIGHTS=propLights()}
function titleTick(dt){G.t+=dt;G.day=.03+Math.sin(G.t*.02)*.02;G.sky=skyAt(G.day);G.cam=clamp(250+(1-Math.cos(G.t*.035))*1400,0,WORLD-W);
 for(const n of G.npcs)if(n.wander){n.wt-=dt;if(n.wt<=0){n.wt=rand(2,4);n.tx=rand(n.wander[0],n.wander[1])}const e=n.tx-n.x;n.mv=Math.abs(e)>4;if(n.mv){n.x+=Math.sign(e)*60*dt;n.face=Math.sign(e);n.walk+=dt}}
 P.x=G.cam+W/2;ambientU(dt);for(const p of G.parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vz+=p.g*dt}G.parts=G.parts.filter(p=>p.t<p.d)}
$('#bcont').onclick=()=>{audioOn();const s=loadSave();if(!s)return;S=s;checkDaily();$('#title').hidden=true;beginPlay(false)};
$('#bnew').onclick=()=>{audioOn();if(loadSave()&&!ui.newArm){ui.newArm=1;$('#bnew').textContent='Bấm lần nữa: xóa tiến trình cũ';return}openCreate()};
$('#bkeys').onclick=()=>{$('#keys').hidden=false};
function beginPlay(fresh){const sv2=statV2();refresh();if(sv2)setTimeout(()=>ui.sys('<b>Chỉ số đã đổi cách tính</b>',`Sức mạnh nay là sát thương vật lý, Trí tuệ là sát thương phép. Hệ Thống hoàn trả ${sv2} điểm, nhấn <kbd>C</kbd> để cộng lại.`,'quest'),2500);setRegion(fresh?0:(S.reg||0));if(fresh)S.reg=0;P=mkPlayer(fresh?470:REG.id?560:620,fresh?440:420);if(!fresh){P.hp=D.hp}newWorld();PLIGHTS=propLights();buildSkills();
 for(const id of ['#hud'])$(id).hidden=false;$('#touch').hidden=!coarse;$('#wrap').classList.toggle('tm',coarse);mode='play';ui.cache={};$('#notes').innerHTML='';
 G.zone='';if(fresh){later(3.4,()=>ui.sys('<b>Nhiệm vụ mới</b> · '+MAINQ[0].n,MAINQ[0].o,'new'));if(!S.tut)later(1.2,startTut)}else ui.sys('<b>Chào mừng trở lại</b>, '+esc(S.name),'Tiến trình đã được tải.','sys')}

// ================= TẠO NHÂN VẬT =================
let selSex='m',selC='knight',demo={act:'idle',t:0,auto:1,hold:0,proj:[]};
function openCreate(){mode='create';$('#title').hidden=true;$('#create').hidden=false;selC='knight';
 $('#clist').innerHTML=CK.map(k=>{const op=isOpen(k);return`<button class="cc${op?'':' lk'}${CLASSES[k].hidden?' hd':''}" data-c="${k}" style="--cc:${CLASSES[k].col}"><canvas width="150" height="150"></canvas><b>${op?CLASSES[k].n:'???'}</b><span>${op?CLASSES[k].role:'Nghề ẩn'}</span>${op?'':'<i class="lki">🔒</i>'}</button>`}).join('');
 drawCards();pickClass('knight');if(!coarse)setTimeout(()=>$('#pname').focus({preventScroll:true}),50)}
function drawCards(){$$('#clist .cc').forEach(b=>{const c=b.querySelector('canvas').getContext('2d');drawPortrait(c,b.dataset.c,150,0,selSex);if(!isOpen(b.dataset.c)){c.save();c.globalCompositeOperation='source-atop';c.fillStyle='#0d0816';c.fillRect(0,0,150,150);c.restore()}})}
function setSex(x){selSex=x;$$('#sexb button').forEach(b=>b.classList.toggle('on',b.dataset.s===x));drawCards();$('#bust').hidden=true;sfx('ui')}
function pickClass(k){selC=k;const C=CLASSES[k];const op=isOpen(k);$('#cgo').disabled=!op;$('#cgo').textContent=op?'Thức tỉnh':'🔒 Chưa mở';$('#create').style.setProperty('--cc',C.col);$$('#clist .cc').forEach(b=>b.classList.toggle('on',b.dataset.c===k));
 const mx=16;$('#info').innerHTML=`<h3>${C.n}</h3><div class="role">${C.role}</div><div class="diff">${'★'.repeat(C.diff)}<span style="opacity:.3">${'★'.repeat(3-C.diff)}</span> <small style="letter-spacing:0;color:#b9aec6">Độ khó</small></div>${op?'':`<div class="lockc">🔒 ${esc(C.lock)}</div>`}<p>${esc(C.d)}</p>
 <div class="bs">${STATS.map(s=>`<div><span>${STAT_N[s]}</span><i><u style="width:${C.base[s]/mx*100}%"></u></i><b>${C.base[s]}</b></div>`).join('')}</div><div class="main">Chỉ số chính: ${Object.keys(C.coef).map(s=>STAT_N[s]).join(', ')}</div>
 <div class="sl"><div><canvas width="80" height="80" data-i="b_${k}"></canvas><div><b>${BASIC[k]}</b><small>Đánh thường · chuỗi 3 đòn</small></div></div>${C.skills.map((id,i)=>`<div><canvas width="80" height="80" data-i="${id}"></canvas><div><b>${SKILLS[id].n} <span style="color:#ffd166;font-size:.8em">${'UIO'[i]}</span></b><small>${esc(SKILLS[id].d)}</small></div></div>`).join('')}</div>`;
 $$('#info canvas').forEach(c=>drawIcon(c.getContext('2d'),c.dataset.i,80));
 $('#demo').innerHTML=[['idle','Thủ thế'],['run','Chạy'],['combo','Chuỗi đòn'],['dodge','Lướt né'],...C.skills.map((id,i)=>['s'+i,SKILLS[id].n])].map(([a,n])=>`<button data-a="${a}">${esc(n)}</button>`).join('');
 demo={act:'idle',t:0,auto:1,hold:0,proj:[]};setSex(selSex)}
$('#clist').addEventListener('click',e=>{const b=e.target.closest('.cc');if(b&&b.dataset.c!==selC)pickClass(b.dataset.c)});
// chạm (điện thoại): chọn ngay khi chạm xuống — không chờ click, vì bàn phím ảo đóng lại có thể làm khung dịch chuyển và nuốt mất cú chạm
$('#clist').addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;const b=e.target.closest('.cc');if(!b)return;const a=document.activeElement;if(a&&a.tagName==='INPUT')a.blur();if(b.dataset.c!==selC)pickClass(b.dataset.c)});
$('#demo').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;demo.act=b.dataset.a;demo.t=0;demo.auto=0;demo.hold=7;demo.proj=[]});
$('#sexb').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setSex(b.dataset.s)});
$('#cback').onclick=()=>{$('#create').hidden=true;showTitle()};
$('#cgo').onclick=()=>{if(!isOpen(selC))return;audioOn();const n=($('#pname').value||'').trim().slice(0,14)||'Lữ Khách';wipeSave();S=newSave(n,selC,selSex);checkDaily();save();$('#create').hidden=true;startStory()};
const DSEQ=['idle','run','combo','dodge','s0','s1','s2'];const DDUR={idle:1.4,run:1.6,combo:1.6,dodge:.9,s0:1.6,s1:1.6,s2:2};
function previewTick(dt){const cv=$('#pvc'),c=cv.getContext('2d');const w=900,h=640;demo.t+=dt;if(demo.hold>0){demo.hold-=dt;if(demo.hold<=0)demo.auto=1}
 if(demo.t>DDUR[demo.act]){demo.t=0;demo.proj=[];if(demo.auto){demo.act=DSEQ[(DSEQ.indexOf(demo.act)+1)%DSEQ.length]}}
 $$('#demo button').forEach(b=>b.classList.toggle('on',b.dataset.a===demo.act));
 c.setTransform(cv.width/900,0,0,cv.width/900,0,0);c.clearRect(0,0,w,h);const C=CLASSES[selC];const tt=performance.now()/1000;
 const sc=3.4,bx=w*.42,by=h*.84;
 c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(bx,by,70,16,0,0,7);c.fill();
 drawDummy(c,{x:w*.82,y:by,hurt:0},tt);
 const o={x:bx,y:by,face:1,t:tt,sc};let cap='';
 const a=demo.act,t=demo.t;
 if(a==='idle')cap='Thủ thế';
 else if(a==='run'){o.mv=1;o.walk=t;cap='Chạy · bụi tung theo bước chân'}
 else if(a==='combo'){const d=.5,st=Math.min(2,Math.floor(t/d)),p=(t-st*d)/d;if(t<1.5){o.atk={p:Math.min(1,p),step:st};cap=`Chuỗi đòn · Đòn ${st+1}/3`;if(C.kind!=='melee'&&p>.42&&!demo.proj[st]){demo.proj[st]={t:0,k:C.kind==='bow'?'arrow':st===2?'orb':'bolt'}}}else cap='Chuỗi đòn · thu thế'}
 else if(a==='dodge'){const p=Math.min(1,t/.35);if(t<.35){o.dodge=p;o.x=bx-60+p*120}else o.x=bx+60;cap='Lướt né · lộn người, bất tử'}
 else{const i=+a[1],id=C.skills[i],ty=CASTT[id];cap=SKILLS[id].n+(SKILLS[id].ult?' · Tối thượng':'');
  if(ty==='spin'){o.spin=t*24;}else if(ty==='dash'){const p=Math.min(1,t/.25);o.x=bx-100+p*240;if(t<.25)o.mv=1}else{const p=Math.min(1,t/.9);o.cast={p,type:ty}}
  // vòng phép
  c.save();c.translate(bx,by);c.scale(1,.4);c.rotate(tt*1.6);c.strokeStyle=C.col;c.shadowColor=C.col;c.shadowBlur=14;c.lineWidth=4;const R=Math.min(1,t*2)*150+20;c.beginPath();c.arc(0,0,R,0,7);c.stroke();c.beginPath();c.arc(0,0,R*.72,0,7);c.stroke();for(let k=0;k<6;k++){const an=k*Math.PI/3*2;c.lineTo(Math.cos(an)*R*.72,Math.sin(an)*R*.72)}c.closePath();c.stroke();c.restore();
  c.save();c.globalCompositeOperation='lighter';glow(c,bx+40,by-200,200*Math.min(1,t*2),C.col,.35);if(SKILLS[id].ult)glow(c,bx,by-150,320,'rgba(255,255,255,.4)',.4*Math.max(0,1-t));c.restore()}
 o.fem=selSex==='f';drawChar(c,selC,o);
 for(const p of demo.proj){if(!p)continue;p.t+=dt;const px=bx+90+p.t*900,py=by-36*sc*.95;if(px>w*.8)continue;c.save();c.translate(px,py);c.scale(2.4,2.4);if(p.k==='arrow'){c.strokeStyle='#8a5a2b';c.lineWidth=2.5;c.beginPath();c.moveTo(-14,0);c.lineTo(12,0);c.stroke();c.fillStyle='#dfe6ee';c.beginPath();c.moveTo(19,0);c.lineTo(10,-4);c.lineTo(10,4);c.fill()}else{c.globalCompositeOperation='lighter';glow(c,0,0,p.k==='orb'?34:20,'rgba(140,210,255,1)');c.fillStyle='#fff';c.beginPath();c.arc(0,0,p.k==='orb'?9:5,0,7);c.fill()}c.restore()}
 setTxt('#cap',cap)}

// ================= THỨC TỈNH =================
function startAwaken(){mode='awaken';const el=$('#awaken'),L=$('#awl');el.hidden=false;const C=CLASSES[S.cls];
 const lines=[['[ Hệ Thống đang kết nối... ]',''],['[ Phát hiện linh hồn tương thích ]',''],[`[ Tên: ${esc(S.name)} · Nghề: ${C.n} · Hạng: E ]`,''],['Hệ Thống đã kích hoạt.<br>Bạn đã được chọn.','big'],['▓▓ ...hãy tìm bảy ▓▓ trước khi Cổng ▓▓...','enc']];
 L.innerHTML=lines.map((l,i)=>`<div class="${l[1]}" style="animation-delay:${i*.95}s${l[1]==='enc'?`,${i*.95+.6}s`:''}">${l[0]}</div>`).join('');
 sfx('ting');[1,2,3].forEach(i=>setTimeout(()=>mode==='awaken'&&sfx(i===3?'lvl':'ting'),i*950));clearTimeout(ui.aw);ui.aw=setTimeout(finishAwaken,lines.length*950+1500)}
function finishAwaken(){if(mode!=='awaken')return;clearTimeout(ui.aw);$('#awaken').hidden=true;beginPlay(true)}
$('#awaken').addEventListener('click',finishAwaken);

// ================= BÀN PHÍM & CẢM ỨNG =================
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'){if(e.key==='Enter')$('#cgo').click();return}
 const code=e.code;if(mode!=='title'&&mode!=='create'&&(/^Arrow/.test(code)||code==='Space'||code==='Tab'))e.preventDefault();
 keys.add(code);if(e.repeat)return;pressed.add(code);audioOn();
 if(mode==='play'){if(KM.sys.includes(code))openSys();else if(KM.pause.includes(code))openMenu()}
 else if(mode==='sys'){if(KM.sys.includes(code)||code==='Escape')closeSys()}
 else if(mode==='dialog'){if(['Space','Enter','KeyE','KeyJ','KeyF'].includes(code))advance();else if(code==='Escape')closeDialog();else if(/^Digit[1-9]$/.test(code))chooseN(+code.slice(5)-1)}
 else if(mode==='pause'){if(code==='Escape'||code==='KeyP'){if(!$('#keys').hidden)$('#keys').hidden=true;else closeMenu()}}
 else if(mode==='title'){if(code==='Escape')$('#keys').hidden=true}
 else if(mode==='dead'){if(code==='Enter'||code==='Space')$('#brevive').click()}
 else if(mode==='end'){if(code==='Enter')$('#bstay').click()}
 else if(mode==='awaken')finishAwaken();
 else if(mode==='story'){if(code==='Escape')endStory();else if(code==='Space'||code==='Enter')storyGo(st.i+1)}
 else if(mode==='create'){const i=CK.indexOf(selC);if(code==='ArrowRight'||code==='ArrowDown')pickClass(CK[(i+1)%CK.length]);if(code==='ArrowLeft'||code==='ArrowUp')pickClass(CK[(i+CK.length-1)%CK.length])}});
addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')openMenu()});
(()=>{const st=$('#stick'),kn=$('#knob'),zn=$('#tzone');let id=null,ox=0,oy=0;const place=()=>{const host=$('#touch').getBoundingClientRect(),w=st.offsetWidth,m=w*.5+host.width*.03;const cx=clamp(ox-host.left,m,host.width*.5),cy=clamp(oy-host.top,host.height*.3,host.height-m);st.style.left=(cx-w/2)+'px';st.style.top=(cy-st.offsetHeight/2)+'px';st.style.bottom='auto'};
 const mv=e=>{const R=st.offsetWidth/2;let x=(e.clientX-ox)/R,y=(e.clientY-oy)/R;const l=Math.hypot(x,y);if(l>1){ox=e.clientX-x/l*R;oy=e.clientY-y/l*R;place();x/=l;y/=l}touch.mx=Math.abs(x)>.2?x:0;touch.my=Math.abs(y)>.2?y:0;kn.style.transform=`translate(${x*70}%,${y*70}%)`};
 const start=e=>{id=e.pointerId;if(e.currentTarget===zn){ox=e.clientX;oy=e.clientY;place()}else{const r=st.getBoundingClientRect();ox=r.left+r.width/2;oy=r.top+r.height/2}st.classList.remove('idle');try{e.currentTarget.setPointerCapture(id)}catch(_){}mv(e);audioOn()};
 for(const el of [st,zn]){el.addEventListener('pointerdown',start);el.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)})}
 const end=e=>{if(e.pointerId===id){id=null;touch.mx=touch.my=0;kn.style.transform='';st.classList.add('idle');st.style.left='';st.style.top='';st.style.bottom=''}};for(const el of [st,zn]){el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)}
 $$('#touch .tbtn').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();audioOn();if(k==='pause'){openMenu();return}if(k==='sys'){openSys();return}if(mode==='dialog'&&(k==='atk'||k==='talk')){advance();return}tPressed.add(k);touch.held.add(k);b.setPointerCapture(e.pointerId)});
  const up=()=>touch.held.delete(k);b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up)})})();
$('#pf').addEventListener('click',()=>openSys('status'));
$('#bmute').onclick=()=>{muted=!muted;hush();$('#bmute').textContent=$('#mmute').textContent='Âm thanh: '+(muted?'tắt':'bật')};
$('#quest').addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();navToggle()});
// ===== khung game giãn theo tỉ lệ màn hình (16:9 → 2.4:1) =====
function kbdOn(){const e=document.activeElement;return !!e&&(e.tagName==='TEXTAREA'||e.tagName==='INPUT'&&!/^(button|checkbox|radio|range|color|file|submit)$/i.test(e.type))}
function fitGame(){const m=document.querySelector('main'),w=$('#wrap');if(!m||!w)return;
 const phone=coarse||matchMedia('(max-height:520px)').matches;let aw,ah,ox=null,oy=null;
 if(phone){const v=window.visualViewport;aw=v?v.width:innerWidth;ah=v?v.height:innerHeight;ox=v?v.offsetLeft:0;oy=v?v.offsetTop:0;
  // bàn phím ảo đang mở (ô nhập chữ được chọn) → giữ nguyên khung cũ, không co giao diện
  if(kbdOn()&&fitGame.k){[aw,ah,ox,oy]=fitGame.k}else fitGame.k=[aw,ah,ox,oy]}
 else{const cs=getComputedStyle(m),r=m.getBoundingClientRect();aw=r.width-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);ah=r.height-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)}
 if(aw<80||ah<80)return;
 const a=phone?Math.max(1.3,Math.min(3.2,aw/ah)):Math.max(16/9,Math.min(2.4,aw/ah)),ww=Math.min(aw,ah*a),hh=ww/a;w.style.width=ww+'px';w.style.height=hh+'px';
 const sg=[ww,hh,ox,oy].map(Math.round).join(',')+phone;if(sg===fitGame.sg&&Math.round(H*a)===W)return;fitGame.sg=sg;
 if(phone){w.style.position='fixed';w.style.margin='0';w.style.left=(ox+(aw-ww)/2)+'px';w.style.top=(oy+(ah-hh)/2)+'px'}else{w.style.position='';w.style.left=w.style.top='';w.style.margin=''}
 const nw=Math.round(H*a);if(nw!==W){W=nw;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);if(typeof G!=='undefined'&&G&&P)G.cam=clamp(G.cam,0,WORLD-W)}}
if(window.visualViewport){visualViewport.addEventListener('resize',fitGame);visualViewport.addEventListener('scroll',fitGame)}
document.addEventListener('focusout',()=>setTimeout(()=>{if(!kbdOn()){fitGame();if(typeof fitSoon==='function')fitSoon()}},120));addEventListener('resize',fitGame);addEventListener('orientationchange',()=>setTimeout(fitGame,250));document.addEventListener('fullscreenchange',()=>setTimeout(fitGame,60));fitGame();
// ===== tự tải bản mới khi trình duyệt còn giữ bản cũ =====
{const cur=(($('#ver')||{}).textContent||'').replace('bản ','').trim();if(cur&&/^https?:/.test(location.protocol)&&!/claude|anthropic/.test(location.host)){
 fetch(location.pathname+'?chk='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{const m=t.match(/bản ([0-9a-z]+)</);if(m&&m[1]!==cur&&new URLSearchParams(location.search).get('v')!==m[1])location.replace(location.pathname+'?v='+m[1])}).catch(()=>{})}}
// ===== khóa phóng to & cuộn trang =====
{const scl=e=>{let n=e.target;while(n&&n!==document.body){if(n.scrollHeight>n.clientHeight+2||n.scrollWidth>n.clientWidth+2){const s=getComputedStyle(n);if(/auto|scroll/.test(s.overflowY+s.overflowX))return true}n=n.parentElement}return false};
 for(const ev of ['gesturestart','gesturechange','gestureend'])document.addEventListener(ev,e=>e.preventDefault(),{passive:false});
 document.addEventListener('touchmove',e=>{if(e.touches.length>1||!scl(e))e.preventDefault()},{passive:false});
 document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});
 addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});
 addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&['+','-','=','0'].includes(e.key))e.preventDefault()});
 if(coarse){const fs=()=>{if(!document.fullscreenElement){const w=document.documentElement;const r=w.requestFullscreen?w.requestFullscreen({navigationUI:'hide'}):w.webkitRequestFullscreen?.();if(r&&r.then)r.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}};addEventListener('pointerup',fs,{once:true})}}

$('#bfull').onclick=()=>{const w=document.documentElement;try{if(document.fullscreenElement)document.exitFullscreen();else{const r=w.requestFullscreen?w.requestFullscreen():w.webkitRequestFullscreen?.();if(r&&r.then)r.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}}catch(e){}};

// ================= VÒNG LẶP CHÍNH =================
$('#title').classList.add('loading');
// chỉ khởi động khi mọi file code đã chạy xong (mạng chậm + hình có sẵn trong bộ đệm từng làm game kẹt ở màn hình tải)
function bootGame(){loadAssets(()=>{buildWorldArt();buildProps();titleWorld();showTitle();$('#title').classList.remove('loading');if(IMG.bg_title)$('#title').style.setProperty('--tbg',`url(${IMG.bg_title.src})`);requestAnimationFrame(loop)},k=>{$('#lbar').style.width=(k*100)+'%'});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bootGame,{once:true});else setTimeout(bootGame,0);
let last=performance.now();
function loop(now){const rdt=Math.min(.05,(now-last)/1000);last=now;
 try{
  if(mode==='play')update(rdt);else if(mode==='title')titleTick(rdt);else if(mode==='dialog')dlgTick(rdt);
  if(mode!=='create'&&mode!=='awaken'&&mode!=='story'&&G)render();if(mode==='story')storyTick(rdt);if(TUT)tutTick(rdt);if(mode==='sys'&&sysTab==='gear')drawGearDoll();
  if(mode==='create')previewTick(rdt);
  if(G&&P&&!P.hidden&&mode!=='title')hudTick(rdt);
 }catch(err){console.error(err)}
 pressed.clear();tPressed.clear();requestAnimationFrame(loop)}

// ===== Ngắm chiêu trên cảm ứng: giữ nút kỹ năng, kéo để chọn hướng, thả để tung; kéo vào ô Hủy để hủy =====
function aimStart(s,e,el){if(ui.aim){const O=ui.aim;if(!O.el.isConnected||O.id===e.pointerId||performance.now()-(O.t0||0)>6000)aimEnd(true);else return}ui.aim={t0:performance.now(),i:s.si,id:e.pointerId,x0:e.clientX,y0:e.clientY,dx:0,dy:0,drag:0,cancel:0,el};try{el.setPointerCapture(e.pointerId)}catch(_){}
 el.classList.add('aiming');const cb=$('#skcancel');cb.hidden=false;cb.classList.remove('on');
 const mv=ev=>{const A=ui.aim;if(!A||ev.pointerId!==A.id)return;A.dx=ev.clientX-A.x0;A.dy=ev.clientY-A.y0;if(Math.hypot(A.dx,A.dy)>14)A.drag=1;const r=cb.getBoundingClientRect(),pad=r.width*.25;A.cancel=ev.clientX>r.left-pad&&ev.clientX<r.right+pad&&ev.clientY>r.top-pad&&ev.clientY<r.bottom+pad;cb.classList.toggle('on',A.cancel)};
 const up=ev=>{const A=ui.aim;if(!A||ev.pointerId!==A.id)return;el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);aimEnd(ev.type==='pointercancel')};
 el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('lostpointercapture',ev=>{if(ui.aim&&ui.aim.el===el&&ev.pointerId===ui.aim.id)up({pointerId:ev.pointerId,type:'pointerup'})},{once:true})}
// chống kẹt ngắm: thả tay ở đâu cũng kết thúc; iOS cắt cử chạm thì huỷ; dựng lại thanh kỹ năng thì huỷ ngắm
document.addEventListener('pointerup',ev=>{const A=ui.aim;if(A&&ev.pointerId===A.id)setTimeout(()=>{if(ui.aim===A)aimEnd(0)},0)},true);
document.addEventListener('pointercancel',ev=>{const A=ui.aim;if(A&&ev.pointerId===A.id)aimEnd(true)},true);
document.addEventListener('touchcancel',()=>{if(ui.aim)aimEnd(true)},true);
window.addEventListener('blur',()=>{if(ui.aim)aimEnd(true)});document.addEventListener('visibilitychange',()=>{if(document.hidden&&ui.aim)aimEnd(true)});
function aimDir(A=ui.aim){if(!A||!A.drag)return null;const l=Math.hypot(A.dx,A.dy)||1;return{x:A.dx/l,y:A.dy/l}}
function aimEnd(abort){const A=ui.aim;ui.aim=null;if(!A)return;A.el.classList.remove('aiming');$('#skcancel').hidden=true;
 if(abort||mode!=='play')return;if(A.cancel){callout('Đã hủy chiêu','#ff9a9a');sfx('nope');return}
 const d=aimDir(A);if(d){if(Math.abs(d.x)>.15)P.face=Math.sign(d.x);P.aimY=clamp(d.y/Math.max(.35,Math.abs(d.x)),-1.2,1.2);P.aimT=1.6}else{P.aimY=0;P.aimT=0}
 cast(A.i)}
function drawAim(c){const A=ui.aim;if(!A||!P||P.dead||mode!=='play')return;const d=aimDir();const fx2=d?(Math.abs(d.x)>.15?Math.sign(d.x):P.face):P.face,ay=d?clamp(d.y/Math.max(.35,Math.abs(d.x)),-1.2,1.2):0;
 const L=300,sx=P.x-G.cam,sy=P.y-(G.camY||0);const ex=sx+fx2*L,ey=sy+ay*L*.55;const col=A.cancel?'255,80,80':'125,255,154';
 c.save();c.lineCap='round';c.strokeStyle=`rgba(${col},.25)`;c.lineWidth=34;c.beginPath();c.moveTo(sx,sy-30);c.lineTo(ex,ey-30);c.stroke();
 c.strokeStyle=`rgba(${col},.9)`;c.lineWidth=4;c.setLineDash([14,10]);c.lineDashOffset=-G.t*60;c.beginPath();c.moveTo(sx,sy-30);c.lineTo(ex,ey-30);c.stroke();c.setLineDash([]);
 const an=Math.atan2(ey-sy,ex-sx);c.translate(ex,ey-30);c.rotate(an);c.fillStyle=`rgba(${col},.95)`;c.strokeStyle='#0d2a14';c.lineWidth=3;c.beginPath();c.moveTo(18,0);c.lineTo(-12,-16);c.lineTo(-6,0);c.lineTo(-12,16);c.closePath();c.stroke();c.fill();c.restore()}
