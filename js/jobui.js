'use strict';
// ================= CHUYỂN CHỨC: CÂY CHỨC NGHIỆP + MÀN CHUYỂN CHỨC =================
// Tab riêng "Chuyển Chức" trong Hệ Thống: chân dung từng chức, bậc (I Sơ Cấp · II Ẩn · III Huyền Thoại),
// kỹ năng đặc trưng, nội tại, điều kiện. Chuyển chức xong có màn chuyển cảnh toàn màn hình.
const JTIER=[null,{n:'Bậc I · Sơ Cấp',st:1,col:'#9fb3c9'},{n:'Bậc II · Chức Nghiệp Ẩn',st:2,col:'#7fd3ff'},{n:'Bậc III · Huyền Thoại',st:3,col:'#ffd27a'}];
function jTierOf(k){return JOBS[k]?2:CLASSES[k]&&CLASSES[k].hidden?3:1}
function jCol(k){return JOBS[k]?JOBS[k].col:(CLASSES[k]&&CLASSES[k].col)||'#ffffff'}
function jName(k){return JOBS[k]?JOBS[k].n:CLASSES[k].n}
function jRole(k){return JOBS[k]?JOBS[k].role:CLASSES[k].role}
function jSkills(k){return JOBS[k]?[JOBS[k].rep[1]]:(CLASSES[k].skills||[]).slice(0,3)}
// vẽ chân dung: nghề ẩn theo nghề gốc giữ ngoại hình hiện tại; nghề huyền thoại dùng ngoại hình riêng; chưa mở → bóng đen
function jPaint(c,k,locked,t=0,nobg){const x=c.getContext('2d'),w=c.width,h=c.height,col=jCol(k);x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);
 if(!nobg){const g=x.createRadialGradient(w/2,h*.55,w*.05,w/2,h*.55,w*.62);g.addColorStop(0,locked?'#2a2238':col+'88');g.addColorStop(.55,locked?'#160f22':col+'22');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h)}
 if(!locked&&!nobg){x.save();x.globalCompositeOperation='lighter';x.translate(w/2,h*.55);for(let i=0;i<10;i++){x.rotate(Math.PI/5);x.fillStyle=col+'18';x.beginPath();x.moveTo(0,0);x.lineTo(w*.7,-w*.06);x.lineTo(w*.7,w*.06);x.fill()}x.restore()}
 const T=document.createElement('canvas');T.width=w;T.height=h;const look=JOBS[k]?S.cls:k;
 try{drawPortrait(T.getContext('2d'),look,w,t,S.sex,JOBS[k]||k===S.cls?visEq():undefined)}catch(e){}
 if(locked){const o=T.getContext('2d');o.save();o.globalCompositeOperation='source-atop';o.fillStyle='#0c0814';o.fillRect(0,0,w,h);o.restore()}
 x.drawImage(T,0,0);
 if(locked){x.save();x.font="800 "+Math.round(w*.32)+"px 'Baloo 2',sans-serif";x.textAlign='center';x.textBaseline='middle';x.fillStyle='rgba(200,170,255,.55)';x.fillText('?',w/2,h*.5);x.restore()}}
function jIcon(c,id){try{drawIcon(c.getContext('2d'),id,c.width)}catch(e){}}

function jCard(k,st){const tr=JTIER[jTierOf(k)],col=jCol(k),locked=st==='lock';
 const btn=st==='ok'?`<button class="sbtn jbtn" data-job="${k}">${G.jobAsk===k?'Bấm lần nữa để xác nhận':'Chuyển chức'}</button>`:st==='cur'?'<span class="jtag on">Đang theo</span>':st==='base'?'<span class="jtag">'+(S.job||S.fromCls?'Nghề gốc':'Nghề hiện tại')+'</span>':st==='other'?'<span class="jtag off">Đã chọn con đường khác</span>':'<span class="jtag off">Chưa thức tỉnh</span>';
 const nm=st==='lock'?'???':esc(jName(k));
 const body=st==='lock'?`<p class="jq">🔒 ${esc(JOBS[k]?'Điều kiện: '+JOBS[k].rq:CLASSES[k].lock||'')}</p>`:
  JOBS[k]?`<p>${esc(JOBS[k].d)}</p><p class="jp">✦ ${esc(JOBS[k].sd)}</p>`:`<p>${esc(CLASSES[k].d)}</p>${tr.st===3?'<p class="jp">✦ Đổi hẳn nghề: ngoại hình, đòn thường và cả bộ kỹ năng</p>':''}`;
 const sk=st==='lock'?'':`<div class="jsk">${jSkills(k).map(id=>`<span title="${esc(SKILLS[id]?SKILLS[id].n:'')}"><canvas width="64" height="64" data-ji="${id}"></canvas><small>${esc(SKILLS[id]?SKILLS[id].n:'')}</small></span>`).join('')}</div>`;
 return`<div class="jc t${tr.st} ${st}" style="--jc:${col}"><div class="jpic"><canvas width="200" height="200" data-jp="${k}" data-lk="${locked?1:0}"></canvas><span class="jst">${'★'.repeat(tr.st)}</span></div>
 <div class="jtx"><small class="jtr">${tr.n}</small><b>${nm}</b><small class="jrole">${esc(jRole(k))}</small>${body}${sk}${btn}</div></div>`}

function jobTreePanel(){const base=S.fromCls||(S.job?JOBS[S.job].base:S.cls),J=S.jobs||{};
 const all=[...CK.filter(k=>CLASSES[k].hidden&&(HID_FROM[k]||[]).includes(base)),...Object.keys(JOBS).filter(k=>JOBS[k].base===base)];
 const chosen=S.job||(S.fromCls?S.cls:null);
 const st=k=>chosen?(k===chosen?'cur':'other'):J[k]?'ok':'lock';
 const t2=all.filter(k=>jTierOf(k)===2),t3=all.filter(k=>jTierOf(k)===3);
 const nOk=all.filter(k=>J[k]).length;
 return`<div class="jtree"><h4>CÂY CHỨC NGHIỆP · ${esc(CLASSES[base].n.toUpperCase())} · ĐÃ THỨC TỈNH ${nOk}/${all.length}</h4>
 <p class="jnote">${chosen?'Bạn đã bước lên con đường <b style="color:'+jCol(chosen)+'">'+esc(jName(chosen))+'</b>. Mỗi nhân vật chỉ chọn một lần.':'Hoàn thành điều kiện để thức tỉnh chức nghiệp ẩn, rồi chọn <b>một</b> con đường. Không thể hoàn tác. Giữ nguyên cấp, chỉ số, trang bị, danh hiệu.'}</p>
 <div class="jrow"><div class="jlab">Bậc I</div><div class="jcs">${jCard(base,'base')}</div></div>
 ${t2.length?`<div class="jarr">▼</div><div class="jrow"><div class="jlab">Bậc II</div><div class="jcs">${t2.map(k=>jCard(k,st(k))).join('')}</div></div>`:''}
 ${t3.length?`<div class="jarr">▼</div><div class="jrow"><div class="jlab l3">Bậc III</div><div class="jcs">${t3.map(k=>jCard(k,st(k))).join('')}</div></div>`:''}</div>`}
function jPaintAll(){const box=$('#sysc');if(!box)return;box.querySelectorAll('canvas[data-jp]').forEach(c=>jPaint(c,c.dataset.jp,c.dataset.lk==='1',.4));box.querySelectorAll('canvas[data-ji]').forEach(c=>jIcon(c,c.dataset.ji))}

// tab riêng + nút dẫn từ mục Bí Ẩn
if(typeof EXTRA_P!=='undefined'){EXTRA_P.job=jobTreePanel;const _xt=extraTabs;extraTabs=function(){const L=_xt();return jobList().length||S.job||S.fromCls?[['job','Chuyển Chức'],...L]:L}}
jobPanel=function(){const L=jobList();if(!L.length&&!S.job&&!S.fromCls)return'';const n=L.filter(k=>(S.jobs||{})[k]).length;
 return`<h4>CHỨC NGHIỆP ẨN</h4><div class="ql"><div class="qi ${n?'cur':''}"><span class="mk">${n?'!':'★'}</span><div><b>${S.job||S.fromCls?esc(clsN()):n?n+' chức nghiệp đã thức tỉnh':'Chưa thức tỉnh'}</b><small>Xem cây chức nghiệp với hình ảnh và cấp bậc từng chức.</small></div><button class="sbtn" data-t="job">Mở Chuyển Chức</button></div></div>`};
const _renderSysJ=renderSys;renderSys=function(){_renderSysJ();if(sysTab==='job')jPaintAll()};

// ----- màn chuyển chức -----
const _changeJobJ=changeJob;
changeJob=function(k){const from=S.cls,old=S.job;_changeJobJ(k);if(S.job===k&&old!==k||S.cls===k&&from!==k)jobCine(from,k)};
function jobCine(from,k){const el=document.createElement('div');el.id='jcine';el.className='pe';const col=jCol(k),tr=JTIER[jTierOf(k)];
 el.innerHTML=`<canvas></canvas><div class="jci"><small>CHUYỂN CHỨC THÀNH CÔNG</small><div class="jcn">${esc(CLASSES[from].n)} <i>➜</i> <b style="color:${col}">${esc(jName(k))}</b></div><div class="jcs2">${'<span>★</span>'.repeat(tr.st)}</div><div class="jct" style="color:${tr.col}">${tr.n}</div>
 <div class="jcsk">${jSkills(k).map(id=>`<span><canvas width="72" height="72" data-ji="${id}"></canvas><small>${esc(SKILLS[id]?SKILLS[id].n:'')}</small></span>`).join('')}</div><p>${esc(JOBS[k]?'Nội tại: '+JOBS[k].sd:CLASSES[k].role)}</p><em>Chạm để tiếp tục</em></div>`;
 document.getElementById('hud').appendChild(el);el.querySelectorAll('canvas[data-ji]').forEach(c=>jIcon(c,c.dataset.ji));
 const cv=el.querySelector('canvas'),x=cv.getContext('2d'),A=document.createElement('canvas'),B=document.createElement('canvas');A.width=A.height=B.width=B.height=300;
 const saveJ=S.job,saveC=S.cls;// vẽ chân dung cũ theo nghề gốc
 S.job=null;S.cls=from;try{jPaint(A,from,0,.4,1)}finally{S.job=saveJ;S.cls=saveC}jPaint(B,k,0,.4,1);
 const Aw=document.createElement('canvas');Aw.width=Aw.height=300;{const o=Aw.getContext('2d');o.drawImage(A,0,0);o.globalCompositeOperation='source-atop';o.fillStyle='#ffffff';o.fillRect(0,0,300,300)}
 const P0=[];for(let i=0;i<90;i++)P0.push({a:Math.random()*6.28,r:.4+Math.random()*.7,s:1+Math.random()*3,v:.4+Math.random()});
 if(P)P.inv=Math.max(P.inv||0,6);sfx('cast');let t0=performance.now(),done=0,boom=0;
 const close=()=>{if(done)return;done=1;el.classList.add('out');setTimeout(()=>el.remove(),400)};
 el.addEventListener('click',()=>{if((performance.now()-t0)/1000>2.6)close()});setTimeout(close,9000);
 (function fr(){if(done&&!el.isConnected)return;const r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);const W2=Math.round(r.width*dpr),H2=Math.round(r.height*dpr);if(cv.width!==W2||cv.height!==H2){cv.width=W2;cv.height=H2}
  const t=(performance.now()-t0)/1000,cx=W2/2,cy=H2*.32,S2=Math.min(W2,H2)*.5;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W2,H2);
  x.fillStyle=`rgba(6,3,14,${Math.min(.88,t*1.6)})`;x.fillRect(0,0,W2,H2);
  // tia sáng xoay sau chân dung
  const rev=Math.max(0,Math.min(1,(t-2)/.6));
  x.save();x.globalCompositeOperation='lighter';x.translate(cx,cy);x.rotate(t*.35);for(let i=0;i<14;i++){x.rotate(Math.PI/7);x.fillStyle=col+(rev>0?'30':'12');x.beginPath();x.moveTo(0,0);x.lineTo(S2*2,-S2*.12);x.lineTo(S2*2,S2*.12);x.fill()}x.restore();
  // hạt sáng hội tụ
  x.save();x.globalCompositeOperation='lighter';for(const p of P0){const k2=t<2?Math.max(0,1-(t*p.v*.5)):1+((t-2)*p.v*1.2);const rr=p.r*S2*1.3*Math.max(.05,k2);const a=p.a+t*.6*p.v;x.fillStyle=t<2?'#ffffff':col;x.globalAlpha=t<2?.8:Math.max(0,1-(t-2)*.5);x.beginPath();x.arc(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.8,p.s*dpr,0,7);x.fill()}x.restore();
  // chân dung: cũ (rung, trắng dần) → nổ sáng → mới
  const ps=S2*.95;
  if(t<2){const sh=t>1.2?(t-1.2)*6*dpr:0;x.save();x.globalAlpha=Math.min(1,t*2);x.drawImage(A,cx-ps/2+(Math.random()-.5)*sh,cy-ps/2+(Math.random()-.5)*sh,ps,ps);
   x.restore();if(t>1){x.save();x.globalAlpha=Math.min(1,(t-1));x.drawImage(Aw,cx-ps/2,cy-ps/2,ps,ps);x.restore()}}
  else{const sc=1+.25*Math.max(0,1-(t-2)*3);x.save();x.globalAlpha=rev;x.drawImage(B,cx-ps*sc/2,cy-ps*sc/2,ps*sc,ps*sc);x.restore()}
  // cột sáng + chớp trắng
  if(t>.9&&t<2.6){const k3=t<2?(t-.9)/1.1:1-(t-2)/.6;x.save();x.globalCompositeOperation='lighter';const gw=S2*.35*k3;const g=x.createLinearGradient(cx-gw,0,cx+gw,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,'+(.85*k3)+')');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(cx-gw,0,gw*2,H2);x.restore()}
  if(t>=2&&!boom){boom=1;sfx('ult');el.classList.add('rev');if(typeof G!=='undefined'&&G)G.shake=18}
  if(t>1.9&&t<2.5){x.fillStyle=`rgba(255,255,255,${Math.max(0,1-Math.abs(t-2)/.4)})`;x.fillRect(0,0,W2,H2)}
  if(!done||el.isConnected)requestAnimationFrame(fr)})()}

(function(){const st=document.createElement('style');st.textContent=`
.jtree h4{margin-bottom:calc(.3*var(--u))}.jnote{color:#9fb3c9;margin:0 0 calc(1*var(--u))}
.jrow{display:grid;grid-template-columns:calc(5*var(--u)) 1fr;gap:calc(.8*var(--u));align-items:stretch}
.jlab{writing-mode:vertical-rl;transform:rotate(180deg);text-align:center;font:800 calc(1.3*var(--u)) 'Baloo 2';letter-spacing:.15em;color:#8fb3c9;background:#ffffff08;border-radius:calc(.8*var(--u))}.jlab.l3{color:#ffd27a;background:linear-gradient(#ffd27a22,#ffd27a05)}
.jarr{text-align:center;color:#6a7f99;font-size:calc(1.3*var(--u));margin:calc(.3*var(--u)) 0 calc(.3*var(--u)) calc(5.8*var(--u))}
.jcs{display:grid;grid-template-columns:repeat(auto-fit,minmax(calc(30*var(--u)),1fr));gap:calc(.8*var(--u))}
.jc{display:grid;grid-template-columns:calc(11*var(--u)) 1fr;gap:calc(1*var(--u));padding:calc(.9*var(--u));border-radius:calc(1.1*var(--u));background:linear-gradient(135deg,color-mix(in srgb,var(--jc) 16%,#140c1e),#120a1a);border:2px solid color-mix(in srgb,var(--jc) 45%,transparent);position:relative;overflow:hidden}
.jc.t3{border-color:#ffd27a;box-shadow:0 0 calc(1.4*var(--u)) #ffd27a33,inset 0 0 calc(2*var(--u)) #ffd27a14}
.jc.t3::after{content:'';position:absolute;inset:0;background:linear-gradient(115deg,transparent 40%,#ffffff22 50%,transparent 60%);background-size:250% 100%;animation:jsh 4s linear infinite;pointer-events:none}
@keyframes jsh{from{background-position:150% 0}to{background-position:-100% 0}}
.jc.lock,.jc.other{filter:saturate(.35);border-color:#ffffff1a;box-shadow:none}.jc.lock::after,.jc.other::after{display:none}
.jc.ok{box-shadow:0 0 calc(1.6*var(--u)) color-mix(in srgb,var(--jc) 50%,transparent);animation:jpu 2s ease-in-out infinite}
@keyframes jpu{50%{box-shadow:0 0 calc(2.6*var(--u)) color-mix(in srgb,var(--jc) 80%,transparent)}}
.jc.cur{box-shadow:0 0 calc(2*var(--u)) color-mix(in srgb,var(--jc) 70%,transparent)}
.jpic{position:relative;border-radius:calc(.9*var(--u));background:#0a0612;overflow:hidden;align-self:start}.jpic canvas{width:100%;display:block;aspect-ratio:1}
.jst{position:absolute;left:0;right:0;bottom:calc(.3*var(--u));text-align:center;color:#ffd27a;font-size:calc(1.2*var(--u));text-shadow:0 0 6px #000,0 0 3px #000;letter-spacing:.1em}
.jc.t1 .jst{color:#c8d6e8}
.jtx{display:flex;flex-direction:column;gap:calc(.25*var(--u));min-width:0}.jtx b{font:800 calc(1.7*var(--u)) 'Baloo 2';color:var(--jc);line-height:1.1}.jc.lock .jtx b{color:#8a80a0}
.jtr{font:800 calc(.95*var(--u)) 'Be Vietnam Pro';letter-spacing:.06em;text-transform:uppercase;color:#c8d6e8}.jc.t2 .jtr{color:#7fd3ff}.jc.t3 .jtr{color:#ffd27a}
.jrole{color:#9fb3c9}.jtx p{margin:0;color:#d8d0ea;font-size:calc(1.05*var(--u))}.jtx p.jp{color:#bff5c8}.jtx p.jq{color:#c8b0ff}
.jsk{display:flex;gap:calc(.6*var(--u));flex-wrap:wrap;margin-top:calc(.2*var(--u))}.jsk span{display:flex;align-items:center;gap:calc(.4*var(--u));background:#ffffff0c;border-radius:calc(.6*var(--u));padding:calc(.2*var(--u)) calc(.6*var(--u)) calc(.2*var(--u)) calc(.2*var(--u))}
.jsk canvas{width:calc(2.6*var(--u));height:calc(2.6*var(--u));border-radius:calc(.5*var(--u))}.jsk small{font-size:calc(.95*var(--u));color:#e8e2ff}
.jtag{align-self:flex-start;margin-top:calc(.3*var(--u));font:800 calc(.95*var(--u)) 'Be Vietnam Pro';padding:calc(.2*var(--u)) calc(.7*var(--u));border-radius:99px;background:#ffffff14;color:#c8d6e8}.jtag.on{background:var(--jc);color:#140a12}.jtag.off{color:#8a80a0}
.jbtn{align-self:flex-start;margin-top:calc(.3*var(--u));background:var(--jc)!important;color:#140a12!important}
#jcine{position:absolute;inset:0;z-index:60;cursor:pointer;transition:opacity .4s}#jcine.out{opacity:0}#jcine>canvas{position:absolute;inset:0;width:100%;height:100%}
.jci{position:absolute;left:0;right:0;top:62%;display:flex;flex-direction:column;align-items:center;gap:calc(.4*var(--u));text-align:center;opacity:0;transform:translateY(calc(2*var(--u)));transition:all .6s .1s;color:#fff;padding:0 calc(2*var(--u))}
#jcine.rev .jci{opacity:1;transform:none}
.jci>small{font:800 calc(1.1*var(--u)) 'Be Vietnam Pro';letter-spacing:.35em;color:#ffe9a8}
.jcn{font:800 calc(2.6*var(--u)) 'Baloo 2';line-height:1.05;text-shadow:0 0 calc(1.2*var(--u)) #000}.jcn i{font-style:normal;color:#ffe9a8;margin:0 calc(.5*var(--u))}
.jcs2 span{display:inline-block;color:#ffd27a;font-size:calc(2*var(--u));opacity:0;transform:scale(2.5);text-shadow:0 0 12px #ffb02a}
#jcine.rev .jcs2 span{animation:jstar .4s forwards}#jcine.rev .jcs2 span:nth-child(2){animation-delay:.25s}#jcine.rev .jcs2 span:nth-child(3){animation-delay:.5s}
@keyframes jstar{to{opacity:1;transform:none}}
.jct{font:800 calc(1.1*var(--u)) 'Be Vietnam Pro';letter-spacing:.1em;text-transform:uppercase}
.jcsk{display:flex;gap:calc(1*var(--u));margin-top:calc(.3*var(--u))}.jcsk span{display:flex;flex-direction:column;align-items:center;gap:calc(.2*var(--u))}.jcsk canvas{width:calc(3.4*var(--u));height:calc(3.4*var(--u));border-radius:calc(.6*var(--u));box-shadow:0 0 calc(1*var(--u)) #ffffff44}.jcsk small{font-size:calc(.9*var(--u));color:#e8e2ff}
.jci p{margin:0;color:#bff5c8;font-size:calc(1.1*var(--u))}.jci em{color:#8fb3c9;font-size:calc(.9*var(--u));margin-top:calc(.3*var(--u))}
@container (max-height:420px){.jci{top:58%}.jcn{font-size:calc(2.1*var(--u))}}
`;document.head.appendChild(st)})();
