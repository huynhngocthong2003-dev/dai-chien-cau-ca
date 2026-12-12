'use strict';
// ================= KHO TRAO ĐỔI: ĐỒ KHÁC NGHỀ & MUA BÁN TRONG TỔ =================
// Rương trùm có thể ra trang bị của nghề khác. Đồ đó vào Kho Trao Đổi: bán cho thương nhân, hoặc rao bán cho đồng đội.
// Giá do người chơi tự thương lượng: người bán đặt giá chào (sửa được), người mua mua đúng giá hoặc trả giá khác,
// người bán chọn mức trả giá muốn chấp nhận. Vàng người mua được giữ tạm khi trả giá và hoàn lại nếu không thành.
const TD_CLS=['knight','archer','barb','rogue','mage','cleric','saint','necro','dragoon'].filter(k=>CLASSES[k]);
const tdBox=()=>{if(!S.tbox)S.tbox=[];return S.tbox};
const tdUid=()=>Date.now().toString(36)+Math.floor(Math.random()*1e6).toString(36);
// nghề của món rơi từ trùm: có tổ thì theo nghề các thành viên cùng vùng; đi một mình thì 25% ra đồ nghề khác
function tdRollCls(){try{if(typeof MP!=='undefined'&&MP.party&&!G.inst){const L=[S.cls,...mpMatesHere().map(m=>m.c).filter(c=>CLASSES[c])];return L[Math.floor(Math.random()*L.length)]}}catch(e){}
 if(Math.random()<.25){const o=TD_CLS.filter(k=>k!==S.cls);return o[Math.floor(Math.random()*o.length)]}return S.cls}
function tdIcon(cls,id){if(!cls||cls===S.cls)return itemIcon(id);const c0=S.cls;S.cls=cls;try{return itemIcon(id)}finally{S.cls=c0}}
function tdGrant(id,cls,src){if(!cls||cls===S.cls)return grantItem(id,src);const it=itemInfo(cls,id),R=RAR[it.r];
 tdBox().push({k:tdUid(),id,c:cls});sfx(it.r>=3?'ult':'lvl');burst(P.x,P.y-40,14+it.r*6);callout(it.n+' ('+CLASSES[cls].n+')',R.c,P.x,P.y-130,1);
 ui.sys(`<b style="color:${R.c}">${R.n.toUpperCase()} · ${esc(it.n)}</b>`,(src?esc(src)+'. ':'')+'Trang bị của nghề <b>'+CLASSES[cls].n+'</b> đã vào <b>Kho Trao Đổi</b> (mục Giao Thương · phím M). Bán cho thương nhân hoặc rao bán cho đồng đội.','title');save()}
const tdNpc=x=>{const r=itemInfo(x.c,x.id).r;return Math.round((typeof npU==='function'?npU():2)*[0,5,10,20,40,80,150,300,600,1200][r])};
// ----- CHỢ ĐẤU GIÁ (kênh trực tuyến chung cho mọi người chơi) -----
// Người bán: giá khởi điểm, thời gian, giá mua ngay (0 = không có). Người mua trả giá cao hơn giá hiện tại;
// vàng người trả giá cao nhất được giữ tạm, ai bị vượt giá thì được hoàn ngay. Hết giờ: món về người trả cao nhất.
// Chợ chỉ thấy được món của người bán đang online; người bán thoát thì phiên huỷ và vàng giữ tạm được hoàn.
const TD={off:{},esc:{},ch:null,ok:0};
const tdMine=()=>tdBox().filter(x=>x.p);
const tdOn=()=>!!(TD.ch&&TD.ok);
async function tdJoin(){if(TD.ch)return;try{await clLoad()}catch(e){return}if(!sb||TD.ch)return;const ch=sb.channel('hd-market',{config:{broadcast:{self:false}}});TD.ch=ch;
 for(const ev of ['to','tx','ta','td','hi'])ch.on('broadcast',{event:ev},({payload})=>tdMsg(ev,payload));
 ch.subscribe(st=>{if(st==='SUBSCRIBED'){TD.ok=1;tdSend('hi',{});for(const x of tdMine())tdAnn(x);tdRe()}})}
function tdSend(ev,pl){if(TD.ch)TD.ch.send({type:'broadcast',event:ev,payload:{...pl,id:MP.pid}}).catch(()=>{})}
function tdAnn(x){tdSend('to',{oid:x.k,it:x.id,c:x.c,p:x.p,bn:x.bn||0,end:x.end,hb:x.hb||0,hn:x.hn||'',hby:x.hby||'',n:S.name})}
// người bán thoát game giữa phiên: lần sau vào lại thì phiên cũ coi như huỷ (giá đã trả không còn hiệu lực)
const TD_SES=tdUid();
setInterval(()=>{try{if(!S||typeof mode==='undefined'||mode==='title')return;if(S._tdSes!==TD_SES){S._tdSes=TD_SES;for(const x of tdBox())if(x.p){delete x.p;delete x.hb;delete x.hn;delete x.hby;delete x.end}}
 if(!TD.ch&&typeof MP!=='undefined'&&MP.pid)tdJoin();const now=Date.now();
 for(const x of tdMine()){if(now>=x.end){if(x.hb&&x.hby)tdSell(x,x.hby,x.hn,x.hb);else{delete x.p;tdSend('tx',{oid:x.k});ui.sys('<b>Chợ Đấu Giá</b>','Phiên của '+esc(itemInfo(x.c,x.id).n)+' kết thúc mà không ai trả giá.');save();tdRe()}}}
 for(const k in TD.off)if(now-TD.off[k].t>45000||now>TD.off[k].end+20000)delete TD.off[k];
 for(const k in TD.esc)if(!TD.off[k]&&now-TD.esc[k].t>60000){S.gold+=TD.esc[k].p;callout('Hoàn '+fmt(TD.esc[k].p)+' vàng (phiên đấu giá đã huỷ)','#ffd166');delete TD.esc[k];save();tdRe()}}catch(e){}},2000);
setInterval(()=>{try{if(S&&tdOn())for(const x of tdMine())tdAnn(x)}catch(e){}},12000);
function tdMsg(ev,q){if(!q||typeof q.id!=='string'||q.id===MP.pid)return;const who=mpStr(q.n||'Người chơi',16);
 if(ev==='hi'){for(const x of tdMine())tdAnn(x);return}
 if(ev==='to'){if(typeof q.it!=='string'||!CATM[q.it]||!CLASSES[q.c])return;const oid=mpStr(q.oid,24);
  const o={oid,from:q.id,n:who,id:q.it,c:q.c,p:Math.max(1,Math.floor(+q.p||1)),bn:Math.max(0,Math.floor(+q.bn||0)),end:+q.end||0,hb:Math.max(0,Math.floor(+q.hb||0)),hn:mpStr(q.hn,16),hby:mpStr(q.hby,40),t:Date.now()};
  const isNew=!TD.off[oid];TD.off[oid]=o;const E=TD.esc[oid];
  if(E&&o.hb>E.p&&o.hby!==MP.pid){S.gold+=E.p;delete TD.esc[oid];callout('Bị trả giá cao hơn · hoàn '+fmt(E.p)+' vàng','#ffd166');save()}
  if(isNew&&q.c===S.cls)callout(who+' đem đồ hợp nghề bạn lên chợ','#7dff9a');tdRe()}
 else if(ev==='tx'){delete TD.off[q.oid];tdRe()}
 else if(ev==='ta'){const x=tdBox().find(x=>x.k===q.oid&&x.p);if(!x||Date.now()>=x.end)return;const p=Math.floor(+q.p||0);
  if(p<Math.max(x.p,(x.hb||0)+1))return;x.hb=p;x.hn=who;x.hby=q.id;if(x.bn&&p>=x.bn)return tdSell(x,q.id,who,p);
  if(x.end-Date.now()<20000)x.end=Date.now()+20000;// trả giá phút chót: gia hạn 20 giây
  tdAnn(x);save();tdRe()}
 else if(ev==='td'){const o=TD.off[q.oid];delete TD.off[q.oid];const E=TD.esc[q.oid];
  if(q.buyer===MP.pid&&E){delete TD.esc[q.oid];const id=o?o.id:q.it,c=o?o.c:q.c;if(CATM[id]&&CLASSES[c])tdGrant(id,c,'Thắng đấu giá từ '+who+' · '+fmt(E.p)+' vàng')}
  else if(E){delete TD.esc[q.oid];S.gold+=E.p;callout('Phiên đã kết thúc · hoàn '+fmt(E.p)+' vàng','#ffd166')}save();tdRe()}}
function tdSell(x,buyer,who,p){const i=tdBox().indexOf(x);if(i<0)return;tdBox().splice(i,1);S.gold+=p;
 tdSend('td',{oid:x.k,buyer,p,it:x.id,c:x.c});sfx('coin');ui.sys('<b>Chợ Đấu Giá · Đã bán</b>',esc(itemInfo(x.c,x.id).n)+' cho '+esc(who)+': <b>+'+fmt(p)+' vàng</b>.');save();tdRe()}
function tdBid(o,p){p=Math.floor(p);const min=Math.max(o.p,o.hb+1);if(p<min){callout('Phải trả ít nhất '+fmt(min)+' vàng','#ff9a9a');sfx('nope');return}
 const E=TD.esc[o.oid],need=p-(E?E.p:0);if(S.gold<need){callout('Không đủ vàng','#ff9a9a');sfx('nope');return}
 S.gold-=need;TD.esc[o.oid]={p,t:Date.now()};tdSend('ta',{oid:o.oid,p,n:S.name});sfx('coin');callout('Đã trả '+fmt(p)+' vàng','#bfe8ff');save();tdRe()}
// ----- bảng Chợ Đấu Giá -----
function tdRe(){if(typeof mode!=='undefined'&&mode==='sys'&&typeof sysTab!=='undefined'&&(sysTab==='tr'||sysTab==='tk'))renderSys()}
const tdLeft=end=>{const s=Math.max(0,Math.round((end-Date.now())/1000));return s>=60?Math.floor(s/60)+' phút '+(s%60)+' giây':s+' giây'};
function tdCard(cls,id,inner,extra){const it=itemInfo(cls,id),R=RAR[it.r];return`<div class="tdc" style="--rc:${R.c}"><img src="${tdIcon(cls,id)}" alt=""><div class="tdi"><b class="r">${it.r>=4?'★ ':''}${esc(R.n)}</b><b>${esc(it.n)}</b>
 <span class="cl ${cls===S.cls?'ok':''}">${esc(CLASSES[cls].n)}${cls===S.cls?' · hợp nghề bạn':''}</span><small>${esc(statText(it.st))}</small>${extra||''}</div><div class="tda">${inner}</div></div>`}
function tdPanel(){const B=tdBox(),on=tdOn();let h=`<h3>Chợ Đấu Giá</h3><p class="jnote">Rương trùm có thể ra trang bị của nghề khác. Đem lên chợ để người chơi khác trả giá, hoặc bán thẳng cho thương nhân. Hết giờ, món đồ về người trả giá cao nhất. Bị trả giá cao hơn thì vàng được hoàn ngay. Chợ chỉ thấy món của người bán đang online. ${on?'<b style="color:#7dff9a">● Đã kết nối chợ</b>':'<b style="color:#ff9a9a">● Chưa kết nối chợ (cần mạng)</b>'}</p>`;
 h+='<h4>Kho của bạn</h4>';if(!B.length)h+='<p class="jnote">Chưa có món nào. Đồ nghề khác rơi từ rương trùm sẽ nằm ở đây.</p>';
 for(const x of B){let act,ex='';
  if(x.p){ex=`<span class="lst">Đang đấu giá · khởi điểm ${fmt(x.p)}${x.bn?' · mua ngay '+fmt(x.bn):''} · còn ${tdLeft(x.end)}</span><span class="bid">${x.hb?'Giá cao nhất: '+fmt(x.hb)+' vàng ('+esc(x.hn)+')':'Chưa có ai trả giá'}</span>`;
   act=x.hb?`<button class="sbtn" data-tdk="${x.k}">Chốt bán ngay · ${fmt(x.hb)}</button>`:`<button class="sbtn alt" data-tdx="${x.k}">Rút khỏi chợ</button>`}
  else{const g=tdNpc(x);act=`<label>Khởi điểm <input type="number" min="1" class="tdp" data-tdp="${x.k}" value="${g*2}"></label><label>Mua ngay <input type="number" min="0" class="tdp" data-tdbn="${x.k}" value="0"></label>
   <select class="tdp" data-tdt="${x.k}"><option value="5">5 phút</option><option value="15" selected>15 phút</option><option value="30">30 phút</option><option value="60">60 phút</option></select>
   <button class="sbtn" data-tdl="${x.k}" ${on?'':'disabled'}>Đưa lên chợ</button><button class="sbtn alt" data-tdn="${x.k}">Bán thương nhân · ${fmt(g)}</button>`}
  h+=tdCard(x.c,x.id,act,ex)}
 h+='<h4>Đang đấu giá</h4>';const O=Object.values(TD.off);if(!on)h+='<p class="jnote">Đang kết nối chợ…</p>';else if(!O.length)h+='<p class="jnote">Chợ đang trống.</p>';
 for(const o of O.sort((a,b)=>(b.c===S.cls)-(a.c===S.cls)||a.end-b.end)){const E=TD.esc[o.oid],lead=E&&o.hby===MP.pid,min=Math.max(o.p,o.hb+1);
  const ex=`<span class="lst">Người bán: ${esc(o.n)} · còn ${tdLeft(o.end)}${o.bn?' · mua ngay '+fmt(o.bn):''}</span><span class="bid">${o.hb?(lead?'Bạn đang dẫn đầu: ':'Giá cao nhất: ')+fmt(o.hb)+' vàng'+(lead?'':' ('+esc(o.hn)+')'):'Khởi điểm '+fmt(o.p)+' vàng'}</span>`;
  const act=`<input type="number" min="${min}" class="tdp" data-tdo="${esc(o.oid)}" value="${Math.ceil(min*1.05)}"><button class="sbtn" data-tdbid="${esc(o.oid)}">Trả giá</button>${o.bn?`<button class="sbtn alt" data-tdbuy="${esc(o.oid)}">Mua ngay · ${fmt(o.bn)}</button>`:''}`;
  h+=tdCard(o.c,o.id,act,ex)}
 return h}
setInterval(()=>{if(typeof sysTab!=='undefined'&&(sysTab==='tr'||sysTab==='tk')&&mode==='sys'&&!(document.activeElement&&document.activeElement.classList.contains('tdp')))renderSys()},1000);
if(typeof EXTRA_P!=='undefined'){EXTRA_P.tr=tdPanel;const _xtTD=extraTabs;extraTabs=function(){return[..._xtTD(),['tr','Chợ Đấu Giá']]}}
$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-tdl],[data-tdx],[data-tdn],[data-tdk],[data-tdbid],[data-tdbuy]');if(!b||b.disabled)return;const D0=b.dataset,B=tdBox();sfx('ui');
 const val=sel=>{const i=$('#sysc '+sel);return i?Math.floor(+i.value||0):0};
 if(D0.tdl){const k=D0.tdl,x=B.find(x=>x.k===k),p=val(`[data-tdp="${k}"]`),bn=val(`[data-tdbn="${k}"]`),t=val(`[data-tdt="${k}"]`)||15;if(!x||p<1)return;
  S._tdSes=TD_SES;x.p=p;x.bn=bn>p?bn:0;x.end=Date.now()+t*60000;x.hb=0;x.hn='';x.hby='';tdAnn(x);callout('Đã đưa lên chợ','#bfe8ff')}
 else if(D0.tdx){const x=B.find(x=>x.k===D0.tdx);if(x&&!x.hb){delete x.p;tdSend('tx',{oid:x.k})}}
 else if(D0.tdk){const x=B.find(x=>x.k===D0.tdk);if(x&&x.hb)tdSell(x,x.hby,x.hn,x.hb)}
 else if(D0.tdn){const i=B.findIndex(x=>x.k===D0.tdn);if(i<0||B[i].p)return;const x=B[i];B.splice(i,1);const g=tdNpc(x);S.gold+=g;sfx('coin');callout('+'+fmt(g)+' vàng','#ffd166')}
 else if(D0.tdbid){const o=TD.off[D0.tdbid],p=val(`[data-tdo="${D0.tdbid}"]`);if(o)tdBid(o,p)}
 else if(D0.tdbuy){const o=TD.off[D0.tdbuy];if(o&&o.bn)tdBid(o,o.bn)}
 save();renderSys()});
{const st=document.createElement('style');st.textContent=`
.tdc{display:flex;gap:12px;align-items:center;padding:10px;margin:8px 0;border-radius:12px;border:2px solid var(--rc);background:rgba(255,255,255,.04)}
.tdc img{width:64px;height:64px;filter:drop-shadow(0 0 8px var(--rc));flex:none}
.tdc .tdi{flex:1;display:flex;flex-direction:column;gap:2px;min-width:0}.tdc .tdi .r{color:var(--rc);font-size:12px}.tdc .tdi small{color:#b8c0e0}
.tdc .cl{font-size:12px;color:#ffb8a0}.tdc .cl.ok{color:#7dff9a}.tdc .lst{font-size:12px;color:#9adcff}.tdc .bid{font-size:12px;color:#ffd166}
.tdc .tda{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;align-items:center;max-width:360px}.tdc .tda label{font-size:12px;color:#c8d0f0;display:flex;gap:4px;align-items:center}
.tdc .tdp{width:92px;padding:5px;border-radius:8px;border:1px solid #445;background:#0e1226;color:#fff}`;document.head.appendChild(st)}
