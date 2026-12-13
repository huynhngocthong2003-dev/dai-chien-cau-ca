'use strict';
// ================= NHÀ THÁM HIỂM PHÁT TRIỂN Y NHƯ NGƯỜI CHƠI =================
// • Farm quái → EXP → lên cấp. Cấp và EXP lấy từ lịch farm chung (giờ online × tốc độ hạ quái), nên mọi máy thấy giống nhau
//   và không bao giờ reset. Mỗi con quái họ hạ trước mặt bạn hiện +EXP như người chơi.
// • Mỗi cấp (tới Lv200) +5 điểm chỉ số, tự cộng theo nghề và tính cách (người liều cộng công, người cẩn thận cộng thể lực…).
// • Chỉ số tính bằng đúng công thức của người chơi + đồ đang mặc → Máu, Công, Phòng thủ, Chí mạng, Lực chiến thật,
//   và dùng luôn khi đánh quái / bị quái đánh: cấp cao, đồ tốt thì hạ quái nhanh và trâu hơn.
function avLvF(a,t){const H=Math.max(0,(t*1000-AVS_EPOCH)/36e5)*avDayH(a)/24+(typeof avHB==='function'?avHB(a.id):0);return 1+2.2*Math.pow(H,.6)*(1+a.lo*.03)}
// EXP trong cấp hiện tại (0..1); chạm giới hạn thế giới thì EXP dồn chờ mở giới hạn
function avExp(a,t){const lv=avGLv(a,t);if(lv>=avCapE(t))return 1;const f=avLvF(a,t);return clamp(f-Math.floor(f),0,.999)}
// số quái đã hạ (ước theo giờ đã farm) — chung cho mọi máy
function avKills(a,t){const H=Math.max(0,(t*1000-AVS_EPOCH)/36e5)*avDayH(a)/24;return Math.floor(H*95*(1+a.lo*.02))+(typeof AVSRV!=='undefined'?(AVSRV.k[a.id]||0):0)}
// cộng điểm theo nghề + tính cách
function avWeights(id){const a=AVM[id],q=(typeof AVP!=='undefined'&&AVP[id])||{},C=CLASSES[a.c],m=C._atk||'str';
 const w={str:0,agi:.12,int:0,vit:.22,per:.08};w[m]=(w[m]||0)+.5;
 if(a.c==='knight'||q.c==='knight')w.vit+=.15;if(q.risk)w[m]+=.12;if(q.heal){w.per+=.1;w.int+=.08}if(q.sneak)w.agi+=.12;if(q.wide)w.agi+=.05;
 const s=Object.values(w).reduce((x,y)=>x+y,0);for(const k in w)w[k]/=s;return w}
function avAlloc(id,lv){const n=5*(Math.min(lv,200)-1),w=avWeights(id),o={};let used=0;
 for(const k of STATS){o[k]=Math.floor(n*(w[k]||0));used+=o[k]}const m=CLASSES[AVM[id].c]._atk||'str';o[m]+=n-used;return o}
const AVD_C=new Map();
// chỉ số theo đúng công thức người chơi (không dính bùa/thú cưỡi/danh hiệu của người đang xem)
function avDer(id,lv){const key=id+'|'+lv;if(AVD_C.has(key))return AVD_C.get(key);const a=AVM[id],C=CLASSES[a.c];let d;
 try{const al=avAlloc(id,lv),eq=avEqOf(id,lv),Q={};for(const sl of SLOTS){const st=itemInfo(a.c,eq[sl]).st||{};for(const k in st)Q[k]=(Q[k]||0)+st[k]}
  const s={};for(const k of STATS)s[k]=C.base[k]+al[k]+(C.coef[k]?Math.round((Q.main||0)*(C._gm||1)):0)+(k==='per'?Q.per||0:0);
  const Lc=Math.min(lv,200),LG=typeof LV_GROW!=='undefined'?(LV_GROW[a.c]||LV_GROW._||[14,3]):[14,3];
  d={s,al,lv};d.hp=Math.round(((100+s.vit*13)*C.hpM+Lc*LG[0])*(1+(Q.hp||0)));d.mp=Math.round(40+s.int*5+Lc*LG[1]+(Q.mp||0));
  let at=8+Lc*2.5;for(const k of STATS)at+=s[k]*Math.max(C.coef[k]||0,ATK_OFF[k]||0);d.atk=Math.round(at*(1+(Q.dmg||0)));
  if(typeof BAL_CLS!=='undefined'&&BAL_CLS[a.c])d.atk=Math.round(d.atk*BAL_CLS[a.c]);
  if(lv>=(typeof JT2_LV!=='undefined'?JT2_LV:20))d.atk=Math.round(d.atk*1.08);           // đã chuyển nhánh như người chơi
  d.crit=Math.min(.75,.05+s.agi*.004+(a.c==='rogue'?.1:0)+(Q.crit||0));d.aspd=1+s.agi*.006+(Q.aspd||0);d.spd=1+s.agi*.003+(Q.spd||0);
  d.def=Math.min(.6,s.vit*.004+Lc*.0004+(Q.def||0));d.cdr=Math.min(.45,s.per*.004+(Q.cdr||0));
  d.pw=Math.round(d.atk*6+d.hp*.9+d.mp*.4+d.crit*900+d.def*1500+(d.aspd-1)*500+(d.spd-1)*300+d.cdr*900)}
 catch(e){d=null}
 if(AVD_C.size>400)AVD_C.clear();AVD_C.set(key,d);return d}
const avDerO=o=>{const m=avM(o.id);return m?avDer(o.id,m.lv):null};
// ---- đánh quái bằng sức thật ----
{const _h=avHit;avHit=function(o,f,mul,inP){
 // trong tổ đội: đánh bằng chỉ số thật của chính họ, đi qua dmgFoe như đồng đội (trùm choáng / đổi pha / rơi đồ bình thường)
 if(inP){const d=avDerO(o);if(!d||!f||f.dead)return _h(o,f,mul,inP);const a=AVM[o.id],cr=Math.random()<d.crit,raw=Math.max(1,Math.round(d.atk*(.95+Math.random()*.15)*mul*(cr?1.6:1)));
  G.petAct=1;try{dmgFoe(f,0,{raw,dot:1,pet:1,av:1})}finally{G.petAct=0}if(f.dead&&typeof avGain==='function')avGain(o,FOES[f.type].boss?25:2);sparks(f.x,f.y-34,CLASSES[a.c].col||'#ffffff',4);return}
 const d=avDerO(o);if(!d||!f||f.dead)return _h(o,f,mul,inP);
 const a=AVM[o.id],F=FOES[f.type];if(f.avT!==o)f.acd=Math.min(f.acd||0,.5);f.avT=o;f.avTT=G.t+6;
 const cr=Math.random()<d.crit;let raw=d.atk*(.95+Math.random()*.15)*mul*(cr?1.6:1);raw=Math.max(1,Math.round(raw));
 f.hp-=raw;f.flash=.1;f.hurt=.28;f.aggro=0;if(Math.abs(f.x-P.x)<W)num(f.x+rand(-10,10),f.y-70,raw,cr?'crit':'dot');
 sparks(f.x,f.y-34,CLASSES[a.c].col||'#ffffff',4);
 if(f.hp<=0){f.hp=0;f.dead=1;f.deadT=0;burst(f.x,f.y,10);o.tgt=null;
  if(Math.abs(o.x-P.x)<W){const xp=Math.max(1,Math.round((F.xp||10)*(f.elite?3:1)));num(o.x,o.y-104,'+'+xp+' EXP','heal')}
  o.kills=(o.kills||0)+1}}}
// ---- bị quái đánh: trừ theo máu/phòng thủ thật ----
{const _h=avfHurt;avfHurt=function(o,dmg,src){const d=avDerO(o);if(!d)return _h(o,dmg,src);
 if(!avfAlive(o)||avfNetOn(o))return;let real=dmg;if(src&&src.type&&FOES[src.type]&&typeof FOE_DMM!=='undefined'&&!FOES[src.type].boss)real*=FOE_DMM;
 real=Math.max(1,Math.round(real*(1-d.def)));const pct=clamp(real/d.hp*100,.5,60);
 o.hp=Math.max(0,o.hp-pct);o.hurtT=G.t;o.fl=.12;if(Math.abs(o.x-P.x)<W)num(o.x+rand(-8,8),o.y-86,real,'hurt');
 if(o.hp<=0){o.hp=0;o.down=9;o.atk=o.cast=null;o.vtg=null;if(!avParty.includes(o.id))avSay(o,avPick(AVL.down),1)}}}
// ---- hồ sơ: cấp, EXP, điểm đã cộng, chỉ số, lực chiến ----
{const _c=avCard;avCard=function(id){_c(id);const a=AVM[id],host=document.querySelector('#sysc .avcard');if(!a||!host)return;const t=avNow(),m=avM(id),d=avDer(id,m.lv);if(!d)return;
 const ex=avExp(a,t),cap=m.lv>=avCapE(t),pt=5*(Math.min(m.lv,200)-1);
 const st=STATS.map(k=>`<span><i>${STAT_N[k]}</i><b>${d.s[k]}</b><small>+${d.al[k]}</small></span>`).join('');
 const box=document.createElement('div');box.className='avgr';
 box.innerHTML=`<div class="avxp"><u style="width:${Math.round(ex*100)}%"></u><em>${cap?(avPCap()<avWCap(t)?'Chờ người chơi · tối đa Lv'+avCapE(t):'Chạm giới hạn thế giới Lv'+avWCap(t)):'EXP '+Math.floor(ex*100)+'%'}</em></div>
 <div class="avst">${st}</div><div class="avnum"><span>Máu <b>${d.hp}</b></span><span>Công <b>${d.atk}</b></span><span>Thủ <b>${Math.round(d.def*100)}%</b></span><span>Chí mạng <b>${Math.round(d.crit*100)}%</b></span></div>
 <div class="avpw">Lực chiến <b>${d.pw.toLocaleString('vi-VN')}</b> · ${pt} điểm đã cộng · ${avKills(a,t).toLocaleString('vi-VN')} quái đã hạ</div>`;
 const dl=host.querySelector('dl');
 // gộp dòng cho gọn khung (không cuộn)
 if(dl){const dts=[...dl.querySelectorAll('dt')];const g=k=>dts.find(x=>x.textContent.trim()===k);const t1=g('Đã tổ đội'),t2=g('Hạ trùm cùng');
  if(t1&&t2){t1.nextElementSibling.textContent+=' · hạ trùm '+t2.nextElementSibling.textContent;t2.nextElementSibling.remove();t2.remove()}
  const t3=g('Thân thiết');if(t1&&t3){const v=t3.nextElementSibling.textContent.trim();if(v&&v!=='Mới quen')t1.nextElementSibling.textContent+=' · '+v;t3.nextElementSibling.remove();t3.remove()}}
 if(dl)dl.before(box);else host.querySelector(':scope>div').appendChild(box)}}
{const st=document.createElement('style');st.textContent=`
.avgr{margin:2px 0 3px;font-size:11.5px;line-height:1.35}
.avxp{position:relative;height:12px;border-radius:6px;background:rgba(10,6,18,.75);overflow:hidden;margin-bottom:3px}
.avxp u{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#6a5cff,#b58cff)}
.avxp em{position:relative;display:block;text-align:center;font-style:normal;font-size:10.5px;line-height:12px;color:#fff;font-weight:800}
.avst{display:grid;grid-template-columns:repeat(5,1fr);gap:3px;margin-bottom:3px}
.avst span{display:flex;flex-direction:column;align-items:center;background:rgba(255,255,255,.05);border-radius:6px;padding:0;line-height:1.2}
.avst i{font-style:normal;font-size:9.5px;color:#b9aec6;white-space:nowrap}.avst b{font-size:13px;color:#fff}.avst small{font-size:9.5px;color:#8fe3a8}
.avnum{display:flex;gap:8px;flex-wrap:wrap;color:#c8b8e8}.avnum b{color:#ffe9a8}
.avpw{margin-top:3px;color:#c8b8e8}.avpw b{color:#ffd166}`;document.head.appendChild(st)}

// ---- vẫn farm khi mọi người đã thoát, nhưng không bỏ xa người chơi thật ----
// Cấp tính theo giờ farm nên tiếp tục tăng cả khi không ai online. Trần cấp = cấp cao nhất của người chơi thật
// trên bảng xếp hạng + AVG_AHEAD (EXP vượt trần được dồn lại, người chơi lên thì họ lên theo).
const AVG_AHEAD=3;
let AVG_TOP=+(localStorage.getItem('hd_toplv')||0)||0;
const avPCap=()=>AVG_TOP>0?AVG_TOP+AVG_AHEAD:1e9;
const avCapE=t=>Math.min(avWCap(t),avPCap());
{const _g=avGLv;avGLv=function(a,t){return Math.min(_g(a,t),avPCap())}}
async function avTopLoad(){try{if(typeof CL_CFG==='undefined'||!CL_CFG)return;if(typeof sb==='undefined'||!sb){if(typeof clLoad==='function')await clLoad()}if(typeof sb==='undefined'||!sb)return;
 const{data,error}=await sb.rpc('hd_top',{p_kind:'lv',p_limit:5});if(error||!Array.isArray(data))return;
 const top=data.filter(r=>!r.av).reduce((m,r)=>Math.max(m,+r.lv||+r.score||0),0);
 if(top>0&&top!==AVG_TOP){AVG_TOP=top;localStorage.setItem('hd_toplv',String(top));AVD_C.clear()}}catch(e){}}
setTimeout(avTopLoad,4000);setInterval(avTopLoad,10*60000);
