'use strict';
// ================= GIAO DIỆN, ĐIỀU KHIỂN, ÂM THANH =================
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=n=>Math.round(n).toLocaleString('vi-VN');
let mode='title';

// ---- biểu tượng vẽ pixel → ảnh (không dùng emoji/icon hệ thống)
const ICO={};
function iconURL(id){if(ICO[id])return ICO[id];const[c,x]=mkCv(32,32);if(ITEMS[id])drawIcon(x,id,0,0,32);else UIICON[id]&&UIICON[id](x);ICO[id]=c.toDataURL();return ICO[id]}
const img=(id,cls='')=>`<img class="pi ${cls}" src="${iconURL(id)}" alt="">`;
const UIICON={
 coin:x=>{const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);p(9,4,14,24,'#8a5a10');p(6,7,20,18,'#8a5a10');p(10,5,12,22,'#ffcc33');p(7,8,18,16,'#ffcc33');p(11,8,10,16,'#e8a820');p(14,10,4,12,'#ffcc33');p(10,6,4,2,'#fff4b0')},
 nang:x=>{x.fillStyle='#ffcc33';x.beginPath();x.arc(16,16,7,0,7);x.fill();for(let i=0;i<8;i++){const a=i/8*6.283;P(x,16+Math.cos(a)*11-1.5|0,16+Math.sin(a)*11-1.5|0,3,3,'#ffaa22')}P(x,13,12,3,3,'#fff4b0')},
 mua:x=>{x.fillStyle='#c8d4e4';x.beginPath();x.arc(12,12,6,0,7);x.arc(19,11,7,0,7);x.arc(23,15,5,0,7);x.fill();P(x,7,14,20,5,'#c8d4e4');for(let i=0;i<4;i++)P(x,9+i*5,21+(i%2)*2,2,6,'#4a9ae8')},
 tuyet:x=>{for(const[a,b]of[[16,16],[8,9],[24,10],[10,24],[23,23]]){P(x,a-1,b-4,2,8,'#e8f4ff');P(x,a-4,b-1,8,2,'#e8f4ff');P(x,a-1,b-1,2,2,'#9ac8ff')}},
 bag:x=>{P(x,6,10,20,18,'#5a3418');P(x,7,11,18,16,'#a8703c');P(x,10,5,12,7,'#5a3418');P(x,12,7,8,4,'#a8703c');P(x,7,15,18,3,'#7a4a24');P(x,14,15,4,5,'#ffcc33')},
 book:x=>{P(x,5,5,22,22,'#3a2414');P(x,6,6,20,20,'#3f7a5a');P(x,8,6,2,20,'#2a5a40');P(x,12,10,11,2,'#e8dcc0');P(x,12,14,11,2,'#e8dcc0');P(x,12,18,8,2,'#e8dcc0')},
 hand:x=>{P(x,9,12,14,14,'#3a2414');P(x,10,13,12,12,'#f0c8a0');for(let i=0;i<4;i++){P(x,9+i*3.5|0,5+(i===0?3:0),4,9,'#3a2414');P(x,10+i*3.5|0,6+(i===0?3:0),2,8,'#f0c8a0')}P(x,5,14,5,4,'#3a2414');P(x,6,15,4,2,'#f0c8a0')},
 heart:x=>{x.save();x.scale(4,4);drawHeart(x,0,0,8);x.restore()},
 heart0:x=>{x.save();x.scale(4,4);drawHeart(x,0,0,8);x.restore();x.globalCompositeOperation='source-atop';x.fillStyle='#5a4a4a';x.fillRect(0,0,32,32)},
 star:x=>{x.fillStyle='#ffd23f';x.beginPath();for(let i=0;i<10;i++){const a=i/10*6.283-1.57,r=i%2?6:13;x.lineTo(16+Math.cos(a)*r,16+Math.sin(a)*r)}x.fill()},
 check:x=>{P(x,6,16,5,5,'#5ad85a');P(x,10,20,5,5,'#5ad85a');P(x,14,16,4,5,'#5ad85a');P(x,17,12,4,5,'#5ad85a');P(x,20,8,5,5,'#5ad85a')},
 bolt:x=>{x.fillStyle='#ffd23f';x.beginPath();x.moveTo(18,3);x.lineTo(8,18);x.lineTo(15,18);x.lineTo(12,29);x.lineTo(24,12);x.lineTo(17,12);x.lineTo(20,3);x.fill()},
 lock:x=>{P(x,9,14,14,12,'#8a8a86');P(x,11,8,10,8,'#5a5a56');P(x,13,10,6,6,'#c8b89a');P(x,15,18,2,4,'#3a3a36')},
 drop:x=>{x.fillStyle='#4a9ae8';x.beginPath();x.moveTo(16,4);x.quadraticCurveTo(26,18,16,27);x.quadraticCurveTo(6,18,16,4);x.fill();P(x,12,16,3,4,'#bfe8ff')}};

// ---- âm thanh nhỏ (tự tạo bằng WebAudio)
let AC=null,MUTE=localStorage.getItem('vq_mute')==='1';
function sfx(k){if(MUTE)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.connect(g);g.connect(AC.destination);
 const S={hoe:[120,70,'square',.08],water:[600,300,'sine',.12],chop:[180,90,'square',.07],cut:[900,400,'triangle',.05],plant:[440,660,'sine',.08],pick:[660,990,'triangle',.08],eat:[300,200,'sine',.1],coin:[880,1320,'square',.08],no:[200,140,'square',.12],lv:[523,1046,'triangle',.3],bite:[1000,1400,'square',.06],cast:[400,200,'sine',.1],chick:[1200,900,'triangle',.06],ui:[700,700,'triangle',.03]}[k]||[500,500,'sine',.05];
 o.type=S[2];o.frequency.setValueAtTime(S[0],t);o.frequency.exponentialRampToValueAtTime(S[1],t+S[3]);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+S[3]+.05);o.start(t);o.stop(t+S[3]+.06)}catch(e){}}

// ---- HUD
const hud={};
function buildHud(){$('#hud').innerHTML=`
 <div id="hbtn"><button class="wb" data-o="bag" title="Túi đồ (I)">${img('bag')}</button><button class="wb" data-o="book" title="Sổ tay (N)">${img('book')}</button></div>
 <div id="clock" class="wood"><div id="hdate"></div><div class="hr"><span id="htime"></span><img id="hwx" class="pi"></div><div class="hr">${img('coin')}<b id="hgold"></b></div></div>
 <div id="toasts"></div>
 <div id="en" class="wood"><div id="enf"></div><img class="pi" src="${iconURL('bolt')}"></div>
 <div id="hot" class="wood"></div>
 <div id="joy"><i></i></div><button id="actb">${img('hand')}</button>`;
 $('#hot').innerHTML=Array.from({length:10},(_,i)=>`<div class="hs" data-i="${i}"><img class="pi"><b></b><em>${(i+1)%10}</em></div>`).join('');
 if(!hud.bound){hud.bound=1;$('#hud').addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(b){sfx('ui');ui.open(b.dataset.o)}const h=e.target.closest('.hs');if(h){S.sel=+h.dataset.i;sfx('ui')}})}
 hud.k=''}
function hudU(){const it=S.inv,k=[S.day,S.season,S.year,timeStr(),S.weather,S.gold,Math.round(S.energy),S.emax,S.sel,S.water,it.map(s=>s?s.id+s.n:'-').join()].join('|');if(k===hud.k)return;hud.k=k;
 $('#hdate').textContent=SEASONS[S.season]+' · Ngày '+S.day+' · Năm '+S.year;$('#htime').textContent=timeStr();$('#hwx').src=iconURL(S.weather);$('#hgold').textContent=fmt(S.gold)+'đ';
 const p=S.energy/S.emax;$('#enf').style.height=(p*100)+'%';$('#enf').style.background=p>.5?'#5ad85a':p>.2?'#f0c030':'#e84a3a';
 document.querySelectorAll('.hs').forEach((el,i)=>{const s=it[i];el.classList.toggle('on',i===S.sel);el.querySelector('img').src=s?iconURL(s.id):'data:,';el.querySelector('img').style.visibility=s?'visible':'hidden';el.querySelector('b').textContent=s?(s.id==='binh'?S.water:s.n>1?s.n:''):''})}
function toastU(){const box=$('#toasts');const k=G.toast.map(t=>t.s).join('|');if(box.dataset.k!==k){box.dataset.k=k;box.innerHTML=G.toast.map(t=>`<div class="ts ${t.k}">${esc(t.s)}</div>`).join('')}
 [...box.children].forEach((el,i)=>{const t=G.toast[i];if(t)el.style.opacity=Math.min(1,(2.6-t.t)*2.5)})}

// ---- bảng
let PN=null,PNtab=0,PNsel=-1;
const ui={
 open(k,tab){PN=k;PNtab=tab||0;PNsel=-1;G.pause=1;$('#pn').hidden=false;$('#pn').classList.toggle('wide',k==='build'||k==='shop');this.draw()},
 close(){PN=null;G.pause=0;$('#pn').hidden=true;$('#pn').innerHTML='';save()},
 draw(){const f=PANELS[PN];if(!f)return;const[title,body,wide]=f();$('#pn').className='wood'+(wide?' wide':'');$('#pn').innerHTML=`<div class="pt">${title}<button class="x" data-x>Đóng</button></div><div class="pb">${body}</div>`},
 say(k,lines,mood,ev){const L=[...lines];let i=0;G.pause=1;const N=NPCS[k];const box=$('#dlg');box.hidden=false;
  box.innerHTML=`<canvas width="96" height="96"></canvas><div><b>${esc(N.n)}</b><span class="hv">${hearts(k)?Array.from({length:Math.min(10,hearts(k))},()=>img('heart','sm')).join(''):''}</span><p></p><small>Bấm để tiếp</small></div>`;
  drawPortrait(box.querySelector('canvas'),N.look,mood);if(ev)box.classList.add('ev');else box.classList.remove('ev');
  const next=()=>{if(i>=L.length){box.hidden=true;box.onclick=null;G.dlgNext=null;G.pause=PN?1:0;return}box.querySelector('p').textContent=L[i++]};box.onclick=next;G.dlgNext=next;next()},
 letter(lines,done){const box=$('#dlg');box.hidden=false;box.classList.add('ev');let i=0;G.pause=1;box.innerHTML=`<div class="let"><b>Thư của bà ngoại</b><p></p><small>Bấm để tiếp</small></div>`;
  const next=()=>{if(i>=lines.length){box.hidden=true;box.onclick=null;G.dlgNext=null;G.pause=0;done&&done();return}box.querySelector('p').textContent=lines[i++]};box.onclick=next;G.dlgNext=next;next()},
 confirm(q,yes){this.open('confirm');$('#pn .pb').innerHTML=`<p class="q">${esc(q)}</p><div class="row c"><button class="sb" data-yes>Đồng ý</button><button class="sb alt" data-x>Thôi</button></div>`;this._yes=yes},
 fadeMap(){const f=$('#fade');f.style.transition='none';f.style.opacity=1;requestAnimationFrame(()=>{f.style.transition='opacity .45s';f.style.opacity=0})}};

const slotHTML=(s,i,cls='')=>`<div class="sl ${cls}${i===PNsel?' pick':''}" data-s="${i}">${s?img(s.id)+(s.n>1?`<b>${s.n}</b>`:''):''}</div>`;
const needHTML=need=>Object.entries(need).map(([id,n])=>`<span class="nd${countItem(id)>=n?'':' no'}">${img(id,'sm')}${countItem(id)}/${n}</span>`).join('');
const PANELS={
 confirm:()=>['Xác nhận',''],
 bag:()=>{const inv=S.inv.map((s,i)=>slotHTML(s,i,i<10?'hb':'')).join('');const it=PNsel>=0&&S.inv[PNsel];
  const info=it?`<div class="inf">${img(it.id)}<div><b>${esc(ITEMS[it.id].n)}</b><small>${ITEMS[it.id].price?'Giá bán '+fmt(ITEMS[it.id].price)+'đ':''}${ITEMS[it.id].e?' · Ăn +'+ITEMS[it.id].e+' sức':''}</small></div><button class="sb alt" data-trash>Bỏ</button></div>`:`<div class="inf dim">Chạm một ô để xem, chạm ô khác để đổi chỗ. Hàng trên cùng là thanh công cụ.</div>`;
  const rc=RECIPES.map(r=>{const ok=skLv(r.lv[0])>=r.lv[1],can=ok&&Object.entries(r.need).every(([id,n])=>countItem(id)>=n);return`<div class="rc${ok?'':' lk'}">${img(ok?r.out[0]:'lock')}<div><b>${esc(r.n)}</b><small>${ok?esc(r.d):'Cần '+SKILLS[r.lv[0]]+' cấp '+r.lv[1]}</small><div>${ok?needHTML(r.need):''}</div></div><button class="sb" data-craft="${r.id}" ${can?'':'disabled'}>Làm</button></div>`}).join('');
  return['Túi đồ',`<div class="two"><div><div class="grid g10">${inv}</div>${info}</div><div><h4>Chế tạo</h4>${rc}</div></div>`,1]},
 crate:()=>{const tot=S.crate.reduce((a,s)=>a+ITEMS[s.id].price*s.n,0);const inv=S.inv.map((s,i)=>{const sell=s&&ITEMS[s.id].price>0&&ITEMS[s.id].t!=='tool';return slotHTML(s,i,(sell?'':'off'))}).join('');
  return['Thùng gỗ bán hàng',`<div class="two"><div><p class="dim">Chạm món để bỏ vào thùng. Sáng mai thương lái tới lấy và trả tiền.</p><div class="grid g10">${inv}</div></div><div><h4>Trong thùng · tối nay được ${img('coin','sm')} ${fmt(tot)}đ</h4><div class="grid g10 cr">${S.crate.map((s,i)=>`<div class="sl" data-cr="${i}">${img(s.id)}<b>${s.n}</b></div>`).join('')||'<span class="dim">Chưa có gì.</span>'}</div><div class="row"><button class="sb" data-shipall>Bỏ hết nông sản, cá, trứng, đồ hái</button></div></div></div>`,1]},
 shop:()=>{const seeds=Object.keys(CROPS).filter(k=>CROPS[k].s.includes(S.season)).map(k=>'h_'+k);const other=['moi','phan'];if(S.coop.ok)other.push('gacon');
  const pr=id=>id==='gacon'?300:id==='moi'?10:id==='phan'?15:CROPS[ITEMS[id].crop].seed;
  const row=id=>`<div class="sr">${img(id)}<div><b>${esc(ITEMS[id].n)}</b><small>${ITEMS[id].crop?CROPS[ITEMS[id].crop].days+' ngày · '+cropLan(ITEMS[id].crop):id==='gacon'?'Về chuồng ('+S.coop.ch.length+'/'+coopCap()+')':''}</small></div><span>${img('coin','sm')}${pr(id)}</span><button class="sb" data-buy="${id}" data-p="${pr(id)}" data-n="1">Mua</button>${id==='gacon'?'':`<button class="sb" data-buy="${id}" data-p="${pr(id)}" data-n="5">×5</button>`}</div>`;
  return['Tạp hóa Bà Tư',`<div class="cols">${seeds.concat(other).map(row).join('')}</div><p class="dim">Muốn bán đồ, bỏ vào thùng gỗ ở nhà.</p>`,1]},
 smith:()=>{const T={binh:'Bình tưới',cuoc:'Cuốc',riu:'Rìu',cau:'Cần câu'};G.smSel=G.smSel||{};return['Lò rèn Chú Ba','<div class="cols smt">'+Object.keys(UPG).map(k=>{const lv=S.tools[k],L=UPG[k];if(!L[lv])return`<div class="sr">${img(k)}<div><b>${T[k]}</b><small>Đã tốt nhất</small></div>${img('star','sm')}</div>`;
  const costOf=j=>Math.round(L[j].cost*(S.disc?.9:1)),canJ=j=>S.gold>=costOf(j)&&Object.entries(L[j].need).every(([id,n])=>countItem(id)>=n);
  let j=G.smSel[k];if(j==null||j<lv||j>=L.length){j=lv;for(let q=L.length-1;q>=lv;q--)if(canJ(q)){j=q;break}G.smSel[k]=j}const U=L[j],cost=costOf(j),can=canJ(j),nt=L.length-lv;
  return`<div class="sr">${img(k)}<div><b>${esc(U.n)}</b><small>${esc(U.d)}</small><div>${needHTML(U.need)}</div></div><span>${img('coin','sm')}${fmt(cost)}</span>${nt>1?`<button class="sb alt" data-smc="${k}">Bậc ${j+1}</button>`:''}<button class="sb" data-upg="${k}" data-lv="${j}" ${can?'':'disabled'}>Rèn</button></div>`}).join('')+'</div>',1]},
 coop:()=>{if(!S.coop.ok){const can=countItem('go')>=30&&S.gold>=300;return['Chuồng gà cũ',`<p>Chuồng gà của bà ngoại đã mục nát. Sửa lại để nuôi gà lấy trứng.</p><p class="dim">Gỗ: dùng rìu chặt cành khô, gốc cây.</p><div class="row">${needHTML({go:30})}<span>${img('coin','sm')}300đ</span><button class="sb" data-fix ${can?'':'disabled'}>Sửa chuồng</button></div>`]}
  const L=S.coop.ch.map(c=>`<div class="sr">${img('gacon')}<div><b>${esc(c.n)}</b><small>${c.age<3?'Gà con · lớn sau '+(3-c.age)+' ngày':'Đẻ trứng mỗi sáng nếu có cỏ'}</small></div><span>${Array.from({length:5},(_,i)=>img(c.love>=i*200+100?'heart':'heart0','sm')).join('')}</span></div>`).join('')||'<p class="dim">Chưa có gà. Mua gà con ở tạp hóa Bà Tư.</p>';
  return['Chuồng gà',`<div class="row">${img('co')}<b>Máng cỏ: ${S.coop.hay}</b><button class="sb" data-hay ${countItem('co')?'':'disabled'}>Bỏ hết cỏ khô vào máng</button></div><p class="dim">Mỗi con ăn 1 cỏ khô mỗi đêm. Cắt cỏ bằng liềm. Vuốt ve gà mỗi ngày để gà đẻ trứng to.</p><div class="cols">${L}</div>`,1]},
 dinh:()=>['Đình làng · Bốn mâm lễ','<div class="bdg">'+BUNDLES.map(B=>{const done=S.bund.done.includes(B.k),have=S.bund.have[B.k]||[];return`<div class="bd${done?' ok':''}"><b>${esc(B.n)}</b><div class="bs">${B.need.map(id=>{const g=have.includes(id);return`<div class="sl${g?' got':countItem(id)?' can':''}" data-give="${B.k}:${id}" title="${esc(ITEMS[id].n)}">${img(id)}${g?img('check','ck'):''}</div>`}).join('')}</div><small>${done?'Đã dâng đủ':'Thưởng: '+esc(B.rn)}</small></div>`}).join('')+'</div><p class="dim">Chạm một ô sáng để dâng món bạn đang có.</p>',1],
 summary:()=>{const s=S.summary||{sold:[],total:0,notes:[]};return[SEASONS[S.season]+' · Ngày '+S.day,`<div class="two"><div><div class="sm">${s.sold.length?s.sold.map(([id,n,v])=>`<div class="si">${img(id)}<b>×${n}</b><small>${fmt(v)}đ</small></div>`).join(''):'<p class="dim">Hôm qua không bán gì.</p>'}</div></div><div><h4>Tổng thu: ${img('coin','sm')} ${fmt(s.total)}đ</h4>${s.notes.filter(Boolean).map(n=>`<p>${esc(n)}</p>`).join('')}<p class="row">${img(S.weather)} Hôm nay ${S.weather==='mua'?'mưa (khỏi tưới cây)':S.weather==='tuyet'?'có tuyết':'nắng đẹp'}</p><div class="row c"><button class="sb" data-x>Bắt đầu ngày mới</button></div></div></div>`,1]},
 book:()=>{const tabs=['Việc nên làm','Người trong làng','Kỹ năng','Lịch mùa','Cài đặt'];let b='';
  if(PNtab===0){const done=GOALS.filter(g=>g.t(S)),todo=GOALS.filter(g=>!g.t(S)).slice(0,6);b=`<p class="dim">Không bắt buộc. Làm theo nhịp của bạn.</p><div class="cols">${todo.map(g=>`<div class="gl">${img('star','sm')}${esc(g.n)}</div>`).join('')}</div><p class="dim">Đã xong ${done.length}/${GOALS.length}</p><p class="row">Ngày mai: ${img(S.tomorrow,'sm')} ${S.tomorrow==='mua'?'mưa':S.tomorrow==='tuyet'?'tuyết':'nắng'}</p>`}
  else if(PNtab===1)b=`<div class="cols">${Object.keys(NPCS).map(k=>{const N=NPCS[k],R=S.rel[k];return`<div class="nr"><canvas width="48" height="48" data-por="${k}"></canvas><div><b>${R.met?esc(N.n):'???'}</b><small>${R.met?esc(N.role):'Chưa gặp'}</small><div>${Array.from({length:10},(_,i)=>img(i<hearts(k)?'heart':'heart0','xs')).join('')}</div>${R.known.length?`<div class="kn">${R.known.slice(-6).map(id=>img(id,'xs')).join('')}</div>`:''}</div></div>`}).join('')}</div>`;
  else if(PNtab===2)b=Object.keys(SKILLS).map(k=>{const l=skLv(k),x=S.skills[k],a=SK_XP[l],z=SK_XP[l+1]||a;return`<div class="skr"><b>${SKILLS[k]}</b><span>Cấp ${l}</span><div class="bar"><i style="width:${l>=10?100:(x-a)/(z-a)*100}%"></i></div></div>`}).join('')+`<p class="dim">Mỗi cấp kỹ năng +3 sức tối đa và mở công thức chế tạo mới.</p>`;
  else if(PNtab===3)b=`<div class="cols">${Object.keys(CROPS).filter(k=>CROPS[k].s.includes(S.season)).map(k=>{const C=CROPS[k];return`<div class="sr">${img(k)}<div><b>${esc(C.n)}</b><small>${C.days} ngày · ${cropLan(k,1)}</small></div><span>${img('coin','sm')}${C.price}</span></div>`}).join('')}</div><p class="dim">Mùa ${SEASONS[S.season]} còn ${DAYS_PER_SEASON-S.day} ngày. Cây trái mùa sẽ héo khi sang mùa.</p>`;
  else b=`<div class="row"><b>Nhịp thời gian</b><button class="sb${S.pace==='vua'?'':' alt'}" data-pace="vua">Vừa</button><button class="sb${S.pace==='thong'?'':' alt'}" data-pace="thong">Thong thả</button></div><p class="dim">Thong thả: ngày dài gấp rưỡi, ngủ gục không mất tiền.</p><div class="row"><b>Âm thanh</b><button class="sb" data-mute>${MUTE?'Đang tắt':'Đang bật'}</button></div><div class="row"><button class="sb" data-savenow>Lưu ngay</button><button class="sb alt" data-title>Về màn hình chính</button></div>`;
  return['Sổ tay',`<div class="tabs">${tabs.map((t,i)=>`<button class="${i===PNtab?'on':''}" data-tab="${i}">${t}</button>`).join('')}</div>${b}`,1]}};

$('#pn').addEventListener('click',e=>{const t=e.target.closest('button,[data-s],[data-cr],[data-give]');if(!t)return;sfx('ui');const d=t.dataset;
 if('x' in d)return ui.close();
 if('yes' in d){const f=ui._yes;ui.close();f&&f();return}
 if(d.tab){PNtab=+d.tab;ui.draw();return}
 if(d.s!=null){const i=+d.s;if(PN==='crate'){const s=S.inv[i];if(!s||!ITEMS[s.id].price||ITEMS[s.id].t==='tool')return;const c=S.crate.find(c=>c.id===s.id);if(c)c.n+=s.n;else S.crate.push({id:s.id,n:s.n});S.inv[i]=null;sfx('coin');ui.draw();return}
  if(PNsel<0||PNsel===i){PNsel=PNsel===i?-1:i;if(i<10)S.sel=i}else{const a=S.inv[PNsel];S.inv[PNsel]=S.inv[i];S.inv[i]=a;PNsel=-1}ui.draw();return}
 if(d.cr!=null){const c=S.crate[+d.cr];if(c&&addItem(c.id,c.n))S.crate.splice(+d.cr,1);ui.draw();return}
 if('shipall' in d){for(let i=0;i<S.inv.length;i++){const s=S.inv[i];if(s&&['crop','fish','forage','animal','junk','artisan'].includes(ITEMS[s.id].t)){const c=S.crate.find(c=>c.id===s.id);if(c)c.n+=s.n;else S.crate.push({id:s.id,n:s.n});S.inv[i]=null}}sfx('coin');ui.draw();return}
 if('trash' in d){if(PNsel>=0&&S.inv[PNsel]&&ITEMS[S.inv[PNsel].id].t!=='tool'){S.inv[PNsel]=null;PNsel=-1}ui.draw();return}
 if(d.craft){const r=RECIPES.find(r=>r.id===d.craft);for(const[id,n]of Object.entries(r.need))takeItem(id,n);addItem(r.out[0],r.out[1]);toast('Đã làm '+r.n);ui.draw();return}
 if(d.buy){const p=+d.p,n=+d.n;if(S.gold<p*n){toast('Không đủ tiền.');sfx('no');return}
  if(d.buy==='gacon'){if(S.coop.ch.length>=coopCap()){toast('Chuồng đầy rồi.');return}const names=['Mơ','Mận','Bông','Tí','Sún','Na','Mít','Cốm'];S.gold-=p;S.coop.ch.push({n:names[S.coop.ch.length],love:0,age:0,pet:0});initChk();toast('Gà con đã về chuồng!');ui.draw();return}
  if(addItem(d.buy,n)){S.gold-=p*n;sfx('coin')}ui.draw();return}
 if(d.smc){const k=d.smc,lv=S.tools[k],n=UPG[k].length;G.smSel=G.smSel||{};const j=G.smSel[k]==null?lv:G.smSel[k];G.smSel[k]=j+1>=n?lv:j+1;ui.draw();return}
 if(d.upg){const k=d.upg,j=d.lv!=null?+d.lv:S.tools[k],U=UPG[k][j];if(!U||j<S.tools[k])return;const cost=Math.round(U.cost*(S.disc?.9:1));if(S.gold<cost||!Object.entries(U.need).every(([id,n])=>countItem(id)>=n))return;S.gold-=cost;for(const[id,n]of Object.entries(U.need))takeItem(id,n);S.tools[k]=j+1;if(G.smSel)delete G.smSel[k];if(k==='binh')S.water=WATER_CAP[S.tools.binh];toast('Nhận '+U.n+'!','lv');sfx('lv');ui.draw();return}
 if('fix' in d){takeItem('go',30);S.gold-=300;S.coop.ok=1;G.maps.farm.bld=G.maps.farm.bld.map(b=>b.k==='chuongHu'?{...b,k:'chuong'}:b);toast('Chuồng gà đã sửa xong! Mua gà con ở tạp hóa Bà Tư (mục Chăn nuôi).','lv');sfx('lv');ui.draw();return}
 if('hay' in d){const n=countItem('co');takeItem('co',n);S.coop.hay+=n;ui.draw();return}
 if(d.give){const[bk,id]=d.give.split(':');const B=BUNDLES.find(b=>b.k===bk);const have=S.bund.have[bk]=S.bund.have[bk]||[];if(have.includes(id)||!countItem(id))return;takeItem(id,1);have.push(id);sfx('pick');
  if(B.need.every(n=>have.includes(n))&&!S.bund.done.includes(bk)){S.bund.done.push(bk);const[r,n]=B.rew;if(r==='gold')S.gold+=n;else if(r==='rod')S.tools.cau=Math.max(2,S.tools.cau);else addItem(r,n);toast(B.n+' đã đủ! Nhận '+B.rn,'lv');sfx('lv');
   if(S.bund.done.length===4)setTimeout(()=>ui.say('cudo',['Đình làng sáng đèn trở lại rồi!','Cả làng sẽ nhớ ơn cháu. Bà ngoại cháu ở trên kia chắc vui lắm.'],'happy',1),300)}ui.draw();return}
 if(d.pace){S.pace=d.pace;ui.draw();return}
 if('mute' in d){MUTE=!MUTE;localStorage.setItem('vq_mute',MUTE?'1':'0');ui.draw();return}
 if('savenow' in d){save();toast('Đã lưu.');return}
 if('title' in d){save();ui.close();showTitle();return}});
// vẽ chân dung trong sổ tay sau khi dựng bảng
new MutationObserver(()=>{document.querySelectorAll('#pn canvas[data-por]').forEach(c=>{if(!c.dataset.ok){c.dataset.ok=1;drawPortrait(c,NPCS[c.dataset.por].look,'')}})}).observe($('#pn'),{childList:true,subtree:true});

// ---- điều khiển
const KEYS={};let JOY=null,GOTO=null;
addEventListener('keydown',e=>{if(mode!=='play'||e.target.tagName==='INPUT')return;const k=e.key.toLowerCase();KEYS[k]=1;
 if(k===' '||k==='e'||k==='enter'){e.preventDefault();if(G.dlgNext)return G.dlgNext();if(PN)return;act();return}
 if(k==='escape'){if(PN)ui.close();return}
 if(k==='i'||k==='tab'){e.preventDefault();PN==='bag'?ui.close():(!PN&&ui.open('bag'));return}
 if(k==='n'){PN==='book'?ui.close():(!PN&&ui.open('book'));return}
 if(/^[0-9]$/.test(k)&&!PN){S.sel=(+k+9)%10}});
addEventListener('keyup',e=>{KEYS[e.key.toLowerCase()]=0});
addEventListener('wheel',e=>{if(mode!=='play'||PN)return;S.sel=(S.sel+(e.deltaY>0?1:9))%10},{passive:true});
function inputVec(){let x=0,y=0;if(KEYS.a||KEYS.arrowleft)x--;if(KEYS.d||KEYS.arrowright)x++;if(KEYS.w||KEYS.arrowup)y--;if(KEYS.s||KEYS.arrowdown)y++;
 if(JOY&&(JOY.dx||JOY.dy)){x=JOY.dx;y=JOY.dy}
 if(x||y){GOTO=null;return[x,y]}
 if(GOTO){const dx=GOTO[0]-S.px,dy=GOTO[1]-S.py,l=Math.hypot(dx,dy);GOTO[2]=(GOTO[2]||0)+1/60;if(l<.15||GOTO[2]>6){const g=GOTO;GOTO=null;if(g[3])act();return[0,0]}return[dx,dy]}return[0,0]}
// chạm/nhấp vào bản đồ: gần thì làm, xa thì đi tới
cv.addEventListener('pointerdown',e=>{if(mode!=='play'||G.pause)return;const touch=e.pointerType!=='mouse';if(touch&&JOY)return;if(G.fish){act();return}const wx=(e.clientX*DPR/K+G.cam[0])/16,wy=(e.clientY*DPR/K+G.cam[1])/16;
 const tx=Math.floor(wx),ty=Math.floor(wy);const dx=tx+.5-S.px,dy=ty+.6-S.py;
 if(Math.abs(dx)<1.6&&Math.abs(dy)<1.8){S.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);act();return}
 if(!touch)GOTO=[wx,wy+.3,0,0]});// điện thoại: chạm không làm nhân vật đi (chỉ đi bằng nút di chuyển); chạm ô sát bên vẫn làm việc
const joy=()=>$('#joy');
let TB=0;function bindTouch(){if(TB)return;TB=1;const J=joy(),knob=J.querySelector('i');let id=null,ox=0,oy=0;
 J.addEventListener('pointerdown',e=>{id=e.pointerId;J.setPointerCapture(id);const r=J.getBoundingClientRect();ox=r.left+r.width/2;oy=r.top+r.height/2;mv(e)});
 const mv=e=>{if(e.pointerId!==id)return;let dx=e.clientX-ox,dy=e.clientY-oy;const l=Math.hypot(dx,dy),R=J.clientWidth/2-10;if(l>R){dx=dx/l*R;dy=dy/l*R}knob.style.transform=`translate(${dx}px,${dy}px)`;JOY={dx:Math.abs(dx)>6?dx/R:0,dy:Math.abs(dy)>6?dy/R:0}};
 J.addEventListener('pointermove',mv);const up=e=>{if(e.pointerId!==id)return;id=null;JOY=null;knob.style.transform=''};J.addEventListener('pointerup',up);J.addEventListener('pointercancel',up);
 $('#actb').addEventListener('pointerdown',e=>{e.preventDefault();if(G.dlgNext)return G.dlgNext();if(!PN)act()})}

// ---- màn hình chính
const LOOKS=[{skin:'#f0c8a0',hair:'#3a2418',shirt:'#3f8a5a',pants:'#3a4a6a'},{skin:'#e8b896',hair:'#1a1a1a',shirt:'#c84a3a',pants:'#4a3a2a',long:1},{skin:'#d8a070',hair:'#6a3a1a',shirt:'#3a6ac8',pants:'#2a3a2a',hat:1},{skin:'#f4d0b0',hair:'#a85a2a',shirt:'#e8b83a',pants:'#5a4a7a',long:1}];
let tLook=0,tPace='vua';
function showTitle(){mode='title';$('#hud').hidden=true;$('#pn').hidden=true;$('#dlg').hidden=true;const T=$('#title');T.hidden=false;
 T.innerHTML=`<div class="lbb">Làng Biển</div><div class="logo">Vườn Quê</div><div class="sub">Làng Sen Hạ · một mùa xuân mới</div><div class="tb wood">
 ${hasSave()?'<button class="sb big" data-cont>Chơi tiếp</button>':''}<button class="sb big${hasSave()?' alt':''}" data-new>Ván mới</button></div>`;
 T.onclick=e=>{if(e.target.closest('[data-cont]')){if(loadGame())startPlay();return}if(e.target.closest('[data-new]'))newForm()}}
function newForm(){const T=$('#title');T.innerHTML=`<div class="tb wood form"><h3>Bạn là ai?</h3><input id="nm" maxlength="12" placeholder="Tên của bạn" value="">
 <div class="looks">${LOOKS.map((L,i)=>`<canvas width="48" height="64" data-lk="${i}" class="${i===tLook?'on':''}"></canvas>`).join('')}</div>
 <div class="row c"><b>Nhịp</b><button class="sb${tPace==='vua'?'':' alt'}" data-pc="vua">Vừa</button><button class="sb${tPace==='thong'?'':' alt'}" data-pc="thong">Thong thả</button></div>
 <div class="row c"><button class="sb big" data-go>Về quê</button><button class="sb alt" data-back>Quay lại</button></div></div>`;
 T.querySelectorAll('canvas[data-lk]').forEach(c=>{const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.scale(2,2);drawPerson(x,12,30,LOOKS[+c.dataset.lk],0,0,0)});
 T.onclick=e=>{const t=e.target;if(t.dataset.lk!=null){tLook=+t.dataset.lk;newForm();return}if(t.dataset.pc){tPace=t.dataset.pc;const v=$('#nm').value;newForm();$('#nm').value=v;return}
  if('back' in t.dataset)return showTitle();if('go' in t.dataset){newGame($('#nm').value.trim()||'Bạn',LOOKS[tLook],tPace);startPlay(1)}}}
function startPlay(fresh){$('#title').hidden=true;$('#hud').hidden=false;mode='play';buildTiles(S.season);buildHud();bindTouch();G.pause=0;ui.fadeMap();
 if(fresh)ui.letter(['Cháu thương,','Khi cháu đọc thư này thì bà đã đi xa rồi. Khu vườn ở Làng Sen Hạ giờ là của cháu.','Bà biết cháu mệt mỏi ở thành phố. Nếu có ngày muốn nghỉ, hãy về đây.','Đất không vội. Cây không vội. Cháu cũng đừng vội nha.','Bà để lại ít hạt rau muống và mấy món đồ nghề. Giếng nước ngay cạnh nhà.','Thương cháu, Bà ngoại.'])}

// ---- vòng lặp
let last=performance.now(),hudT=0;
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;
 if(mode==='play'&&S){update(dt);render();hudT-=dt;if(hudT<=0){hudT=.1;hudU()}toastU()}else if(mode==='title')titleScene(dt);
 requestAnimationFrame(loop)}
// cảnh nền màn hình chính
let tt=0;function titleScene(dt){tt+=dt;buildTiles(0);ctx.setTransform(1,0,0,1,0,0);const W=cv.width,H=cv.height;const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#7ec8f0');g.addColorStop(.6,'#c8ecff');g.addColorStop(1,'#e8f8ff');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 const k=Math.max(2,Math.round(H/150));ctx.imageSmoothingEnabled=false;
 ctx.fillStyle='#fff';for(let i=0;i<5;i++){const x=((i*W/4+tt*12*k)%(W+200))-100,y=H*.12+i%2*H*.08;ctx.fillRect(x,y,60*k/2,10*k/2);ctx.fillRect(x+8*k/2,y-6*k/2,36*k/2,8*k/2)}
 for(const[c,y0,a]of[['#6a9ac0',.55,.6],['#5a9a5a',.68,.9]]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,H);for(let x=0;x<=W;x+=8){ctx.lineTo(x,H*y0+Math.sin(x/W*6+a*3)*H*.05*a)}ctx.lineTo(W,H);ctx.fill()}
 ctx.save();ctx.scale(k,k);const w=W/k,h=H/k;for(let x=0;x<w;x+=16)for(let y=Math.floor(h*.74/16)*16;y<h;y+=16)ctx.drawImage(TILES.G[(hash2(x,y)*5)|0],x,y);
 ctx.drawImage(bldSprite('nha',0),w*.62-5,h*.74-96+6-11);for(let i=0;i<6;i++)ctx.drawImage(TREES[[2,0,1,0,2,1][i]],w*(.03+i*.09)-((i%2)*6),h*.74-56+(i%2)*4);for(let i=0;i<4;i++)drawObj(ctx,i%2?'hoa':'bush',w*.6+i*18-60,h*.8,tt,i);drawObj(ctx,'huongduong',w*.62+16,h*.74+4,tt);
 for(let i=0;i<6;i++){const X=w*.18+i*18,Y=h*.86;ctx.drawImage(TILES.wet[0],X,Y);drawCrop(ctx,{k:['caingot','cachua','bido'][i%3],d:9,ripe:1},X,Y,tt)}
 drawPerson(ctx,w*.5,h*.92,LOOKS[tLook],0,0,0);ctx.restore()}
showTitle();requestAnimationFrame(loop);
