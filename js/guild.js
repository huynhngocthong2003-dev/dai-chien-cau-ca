'use strict';
// ================= BANG HỘI · ĐẠI SẢNH (Guild Hall) =================
// Mục riêng "Bang Hội" (phím Y). Dữ liệu nằm trên máy chủ (supabase/hd-setup-4-bang-hoi.sql): mọi thao tác gọi hàm hd_g_*,
// máy chủ tự kiểm tra chức vụ / quyền / hạn mức – game chỉ hiển thị và gửi yêu cầu.
// 9 tab: Tổng quan · Thành viên · Nhiệm vụ · Boss & Raid · Lãnh địa · Kho · Shop · Chiến tranh · Quản lý.
// Chưa vào bang: Tìm bang (lọc theo phong cách) và Thành lập bang (cấp 30, 500.000 vàng).

const GD={tab:'ov',d:null,busy:0,err:'',noSql:0,find:null,fstyle:'',pg:{},sel:null,form:{},t:0,q:{},boss:null};
const GD_TABS=[['ov','Tổng quan','⌂'],['mem','Thành viên','☰'],['q','Nhiệm vụ','✉'],['boss','Boss & Raid','☠'],['land','Lãnh địa','⛫'],['kho','Kho bang','▣'],['shop','Shop bang','⚖'],['war','Chiến tranh','⚔'],['mgr','Quản lý','⚙']];
const GD_ROLE=[['Bang chủ','#ffcf4a'],['Phó bang chủ','#ff8a5a'],['Trưởng lão','#c8a0ff'],['Đội trưởng','#5fe3ff'],['Thành viên','#cfe0f0'],['Tân binh','#8fa8bd']];
const GD_EMB=['✦','☀','☾','♛','⚔','✠','❖','✪','♞','⚚','✿','☯'];
const GD_COL=['#ffb13d','#ff5a7a','#5fe3ff','#7dff9a','#c46bff','#e8e8f0'];
const GD_PERM=[[1,'Duyệt'],[2,'Đuổi'],[4,'Chức vụ'],[8,'Thông báo'],[16,'Rút đồ'],[32,'Rút vàng'],[64,'Xây'],[128,'Boss'],[256,'Chiến'],[512,'Lịch'],[1024,'Cài đặt']];
const GD_STYLE={pve:'PvE',pvp:'PvP',mix:'Kết hợp'};
const GD_BLD={hall:['Đại sảnh','⌂',1,'Quản lý bang hội'],kho:['Kho tài nguyên','▣',2,'Mở kho chung và ngân khố'],huan:['Phòng huấn luyện','⚑',4,'+2% kinh nghiệm mỗi cấp'],dien:['Điện triệu hồi','☠',5,'Mỗi cấp: +1 lượt và +1 bậc Boss bang'],
 lo:['Lò rèn','⚒',6,'−3% giá tôi luyện mỗi cấp'],tram:['Trạm dịch chuyển','⇄',7,'Cuộn Về Làng miễn phí mỗi ngày'],thap:['Tháp ma pháp','✧',9,'+1% sát thương mỗi cấp'],dau:['Nhà đấu giá','⚖',9,'Mở Chợ Đấu Giá ở mọi nơi']};
const GD_Q={kill:['Tiêu diệt quái','d','☠'],elite:['Hạ Tinh anh','d','✪'],herb:['Thu thập dược thảo','d','❀'],boss:['Hạ trùm','w','♛'],craft:['Rèn & tôi luyện','w','⚒'],dng:['Phụ bản','w','⛫'],secret:['Khám phá bí mật','w','?']};
const GD_QB={kill:500,elite:30,herb:100,boss:10,craft:20,dng:10,secret:1},GD_QC={kill:150,elite:10,herb:40,boss:3,craft:6,dng:3,secret:1};
const GD_SHOP=[['tele','Cuộn Về Làng ×2','⌂',30,5,1],['stone','Tinh thể Cổng ×3','◆',40,5,1],['shard','Đá Nguyên Tố','◈',60,3,2],['hon','Tinh Hồn ×20','❖',50,3,3],
 ['cape','Áo Bang Hội','◐',500,1,4],['recipe','Công thức Tiệc Bang','✎',200,1,6],['mskin','Yên Cương Bang Hội','♞',400,1,7],['aura','Hào Quang Bang','✧',800,1,9]];
const GD_ITEMS={cry:'Tinh thể Cổng',hon:'Tinh Hồn',seal:'Mảnh Ấn',core:'Lõi Thần Thoại'};
const GD_ACH=[['Bách Chiến',g=>g.boss_kills,100,'Hạ 100 Boss bang'],['Chăm Chỉ',g=>g.quests_done,50,'50 nhiệm vụ bang'],['Bá Chủ',g=>g.wars_won,50,'Giữ cứ điểm 50 lần'],['Thành Trì',g=>g.lv,10,'Bang cấp 10']];
const GD_CREATE=500000;
const gdE=s=>esc(String(s==null?'':s));
const gdP=b=>!!(GD.d&&GD.d.perm&b);
const gdAgo=t=>{const s=(Date.now()-new Date(t))/1000;return s<300?'Online':s<3600?Math.floor(s/60)+' phút':s<86400?Math.floor(s/3600)+' giờ':Math.floor(s/86400)+' ngày'};
const gdEmb=(e,c,big)=>`<span class="gde${big?' big':''}" style="--gc:${c||'#ffb13d'}">${GD_EMB[e||0]||'✦'}</span>`;

// ----- gọi máy chủ -----
async function gdRpc(fn,args){if(typeof clLoad!=='function')throw'Game chưa cấu hình máy chủ';await clLoad();if(!sb)throw'Không kết nối được máy chủ';if(!clUser)throw'Cần đăng nhập';
 const{data,error}=await sb.rpc(fn,args||{});if(error){if(error.code==='PGRST202'||/could not find the function/i.test(error.message||'')){GD.noSql=1;throw'Máy chủ chưa cài Bang hội'}throw error.message||String(error)}return data}
const gdRe=()=>{if(mode==='sys'&&sysTab==='gd')renderSys()};
async function gdLoad(){if(GD.busy)return;GD.busy=1;GD.err='';gdRe();
 try{GD.d=await gdRpc('hd_g_hall');if(GD.d&&GD.d.g){S.gdB={huan:gdBl('huan'),thap:gdBl('thap'),lo:gdBl('lo'),tram:gdBl('tram'),dau:gdBl('dau')};S.gdC=GD.d.g.color;S.gdN=GD.d.g.name;refresh()}else{S.gdB=null}
  if(GD.d&&GD.d.none&&!GD.find)GD.find=await gdRpc('hd_g_find',{p_style:GD.fstyle||null})}
 catch(e){GD.err=String(e)}GD.busy=0;GD.t=performance.now();gdRe()}
async function gdDo(fn,args,ok){if(GD.busy)return;GD.busy=1;gdRe();let r;try{r=await gdRpc(fn,args);GD.busy=0;if(ok)await ok(r);sfx('ting')}catch(e){GD.busy=0;sfx('nope');callout(String(e).slice(0,60),'#ff9a9a',P.x,P.y-140);GD.err=String(e)}
 await gdLoad();return r}
const gdBl=k=>{const b=GD.d&&GD.d.blds&&GD.d.blds[k];return b?b.lv:0};
const gdIn=()=>!!(GD.d&&GD.d.g);

// ----- quyền lợi công trình (dùng bản ghi nhớ S.gdB để còn tác dụng khi chưa mở bảng) -----
const _deriveGD=derive;derive=function(){const d=_deriveGD();const B=S&&S.gdB;if(B&&B.thap)d.atk=Math.round(d.atk*(1+.01*B.thap));return d};
const _gainGD=gainXP;gainXP=function(n){const B=S&&S.gdB;return _gainGD(B&&B.huan?n*(1+.02*B.huan):n)};
if(typeof fgCost==='function'){const _fc=fgCost;fgCost=function(g){const c=_fc(g),B=S&&S.gdB;if(B&&B.lo)c.gold=Math.round(c.gold*(1-.03*B.lo));return c}}
// Áo Bang Hội / Hào Quang Bang / Yên cương theo màu bang
function gdCos(){if(!S||!S.cx)return;const c=S.gdC||'#ffb13d';const h=parseInt(c.slice(1),16),r=h>>16,g=h>>8&255,b=h&255,mx=Math.max(r,g,b),mn=Math.min(r,g,b);let hue=0;
 if(mx!==mn){hue=mx===r?((g-b)/(mx-mn))%6:mx===g?(b-r)/(mx-mn)+2:(r-g)/(mx-mn)+4;hue=Math.round(hue*60)}
 SKINS.bang={n:'Áo Bang Hội',f:`sepia(.6) saturate(2.2) hue-rotate(${hue-40}deg) brightness(1.05)`};AURAS.bang={n:'Hào Quang Bang',col:[c,'#ffffff']};
 if(S.gdRec&&typeof FOOD!=='undefined'&&!FOOD.tiec)FOOD.tiec={n:'Tiệc Bang Hội',need:{thit:2,ca:1,rau:1,gv:2},d:'Máu, sát thương, kinh nghiệm',b:{hp:.1,atk:.1,xp:.2}}}
if(typeof drawMount==='function'){const _dm=drawMount;drawMount=function(c,k,x,y,face,t,mv,a){if(!S||!S.gdMs)return _dm.apply(this,arguments);c.save();c.filter='sepia(.7) saturate(1.8) brightness(1.08)';try{return _dm.apply(this,arguments)}finally{c.restore()}}}

// ----- tự báo tiến độ nhiệm vụ bang & điểm cứ điểm -----
const gdQ=(k,n)=>{if(!S||!S.gdB)return;GD.q[k]=(GD.q[k]||0)+n};
const _killGD=killFoe;killFoe=function(f){const r=_killGD.apply(this,arguments);try{if(S&&S.gdB&&f&&f.type!=='dummy'&&!f.mir&&!['btm','btb','gboss'].includes(f.type)){const F=FOES[f.type]||{};
 if(F.boss){gdQ('boss',1);gdQ('wp',10)}else if(f.elite){gdQ('elite',1);gdQ('kill',1);gdQ('wp',2)}else{gdQ('kill',1);gdQ('wp',.1)}}}catch(e){}return r};
for(const fn of ['forge','forgeHi','fgDo','g3Enh'])if(typeof window[fn]==='function'){const o=window[fn];window[fn]=function(){const r=o.apply(this,arguments);gdQ('craft',1);return r}}
let gdAcc=0,gdSnap=null;
const _secretsGD=secretsU;secretsU=function(dt){_secretsGD(dt);if(!S||!S.gdB)return;gdAcc+=dt;
 if(GD.boss)gdBossU(dt);
 if(gdAcc<20)return;gdAcc=0;
 const n=typeof npS==='function'?npS():null,herb=n?(n.h||[]).reduce((a,b)=>a+(b||0),0):0,dg=(S.dg&&S.dg.total)||0,sec=Object.keys(S.ev||{}).filter(k=>S.ev[k]).length;
 if(gdSnap){if(herb>gdSnap.herb)gdQ('herb',herb-gdSnap.herb);if(dg>gdSnap.dg)gdQ('dng',dg-gdSnap.dg);if(sec>gdSnap.sec)gdQ('secret',sec-gdSnap.sec)}gdSnap={herb,dg,sec};
 gdFlush()};
async function gdFlush(){if(!clUser||GD.noSql||!S.gdB)return;const Q=GD.q;GD.q={};
 try{for(const k in Q){if(k==='wp')continue;const v=Math.floor(Q[k]);if(v>0)await gdRpc('hd_g_quest',{p_qk:k,p_n:v});if(Q[k]-v>0)GD.q[k]=(GD.q[k]||0)+Q[k]-v}
  const w=Math.floor(Q.wp||0);if(w>0&&REG)await gdRpc('hd_g_wpts',{p_region:REG.id,p_n:w});if((Q.wp||0)-w>0)GD.q.wp=(GD.q.wp||0)+Q.wp-w;
  if(!GD.sync||performance.now()-GD.sync>300000){GD.sync=performance.now();const r=await gdRpc('hd_g_sync',{p_pname:S.name,p_cls:S.cls,p_lv:S.lv,p_status:gdStatus()});if(r&&r.checkin)callout('+'+r.checkin+' cống hiến (điểm danh bang)','#ffd166',P.x,P.y-150)}}catch(e){}}
const gdStatus=()=>GD.boss?'Đang săn Boss bang':G.inst?'Trong phụ bản':G.raid?'Đánh trùm':'';

// ----- Boss bang: đánh trong trận riêng, sát thương cộng dồn vào thanh máu chung trên máy chủ -----
function gdBossGo(){const R=GD.d&&GD.d.raid;if(!R||R.state!=='live')return;if(G.inst||G.bt||G.raid||G.zone!=='field'){callout('Ra bãi săn để vào trận Boss bang','#ff9a9a',P.x,P.y-140);sfx('nope');return}
 if(GD.boss)return;closeSys();lvMkType('gboss',REG.boss||'boar','Boss Bang · Bậc '+R.tier);const F=FOES.gboss;F.boss=1;F.dmg=Math.round(D.hp*(.06+.012*R.tier));
 const f=mkFoe('gboss',clamp(P.x+340,VEND+200,ARENA[0]-120),P.y,0);f.maxhp=R.max_hp;f.hp=R.hp;f.gb=1;G.foes.push(f);
 GD.boss={rid:R.id,f,hp0:f.hp,t:0,sent:0};callout('Boss bang xuất hiện!','#ff5a7a',f.x,f.y-150,1);sfx('ult');G.shake=10}
function gdBossU(dt){const B=GD.boss;B.t+=dt;const f=B.f;
 if(!G.foes.includes(f)||P.dead){gdBossSend(1);GD.boss=null;return}
 if(B.t-B.sent>=3)gdBossSend(0)}
async function gdBossSend(end){const B=GD.boss;if(!B||B.wait)return;const f=B.f;B.sent=B.t;const dmg=Math.max(0,Math.round(B.hp0-Math.max(0,f.hp)));if(!dmg&&!end)return;B.wait=1;
 try{const r=await gdRpc('hd_g_hit',{p_rid:B.rid,p_dmg:dmg});B.hp0=Math.max(0,r.hp);if(!f.dead)f.hp=Math.min(Math.max(1,f.hp),r.hp);
  if(r.state==='win'){if(!f.dead){f.hp=0;f.dead=1;f.deadT=0}GD.boss=null;callout('Boss bang đã ngã!','#ffd166',P.x,P.y-160,1);sfx('ult');gdLoot(B.rid,GD.d&&GD.d.raid?GD.d.raid.tier:1)}
  else if(r.state==='lose'){G.foes=G.foes.filter(x=>x!==f);GD.boss=null;callout('Hết giờ: Boss bang đã rút lui','#ccc',P.x,P.y-140)}}catch(e){}if(B)B.wait=0}
// chiến lợi phẩm cá nhân (mỗi trận nhận 1 lần, không tranh giành)
function gdLoot(rid,t){S.gdLoot=S.gdLoot||{};if(S.gdLoot[rid])return;S.gdLoot[rid]=1;const U=typeof npU==='function'?npU():2;
 S.gold+=Math.round(U*150*t);S.mat.hon=(S.mat.hon||0)+8*t;if(typeof shS==='function')shS().c.tt+=4*t;if(Math.random()<.25+.05*t){S.mat.seal=(S.mat.seal||0)+1}
 ui.sys('<b>Chiến lợi phẩm Boss bang</b>',`+${fmt(Math.round(U*150*t))} vàng · +${8*t} Tinh Hồn · +${4*t} Tinh Thạch`,'title');refresh();save()}

// ----- Đại Sảnh -----
function gdPanel(){if(!GD.d&&!GD.busy&&!GD.err&&clUser)gdLoad();else if(GD.d&&performance.now()-GD.t>30000&&!GD.busy)gdLoad();
 if(typeof CL_CFG==='undefined'||!CL_CFG)return gdMsg('Bang hội cần máy chủ trực tuyến','Bản game này chưa cấu hình máy chủ.');
 if(!clUser)return gdMsg('Đăng nhập để vào Bang hội','Bang hội lưu trên máy chủ, dùng chung tài khoản lưu mây.','<button class="sbtn" data-gd="login">Đăng nhập</button>');
 if(GD.noSql)return gdMsg('Máy chủ chưa cài Bang hội','Chủ máy chủ cần chạy file supabase/hd-setup-4-bang-hoi.sql trong Supabase.','<button class="sbtn alt" data-gd="reload">Thử lại</button>');
 if(!GD.d)return gdMsg(GD.err?'Không tải được':'Đang mở Đại Sảnh…',GD.err||'',GD.err?'<button class="sbtn alt" data-gd="reload">Thử lại</button>':'');
 if(GD.d.none)return gdNone();
 const g=GD.d.g,me=GD.d.me,pct=Math.min(100,(g.exp/Math.max(1,GD.d.need))*100);
 const head=`<div class="gdh">${gdEmb(g.emblem,g.color,1)}<div class="gdn"><b style="color:${g.color}">${gdE(g.name)}</b><small>Cấp ${g.lv} · Hạng ${GD.d.rank} · ${GD.d.members.length}/${GD.d.cap} · <i style="color:${GD_ROLE[me.role][1]}">${GD_ROLE[me.role][0]}</i></small>
  <div class="gdx"><i style="width:${g.lv>=10?100:pct}%"></i><em>${g.lv>=10?'Cấp tối đa':fmt(g.exp)+' / '+fmt(GD.d.need)}</em></div></div>
  <div class="gdk"><span title="Ngân khố">● ${fmt(g.gold)}</span><span title="Tinh thể trong kho" style="color:#c8a0ff">◆ ${fmt((GD.d.items||{}).cry||0)}</span><span title="Điểm cống hiến của bạn" style="color:#7dff9a">✪ ${fmt(me.cp)}</span>${GD.busy?'<span class="gdsp">⟳</span>':''}</div></div>`;
 const tabs=`<div class="gdt">${GD_TABS.map(([k,n,ic])=>`<button data-gdt="${k}" class="${GD.tab===k?'on':''}"><i>${ic}</i><span>${n}</span>${k==='mem'&&GD.d.reqs.length&&gdP(1)?'<em></em>':''}${k==='kho'&&GD.d.wreq.some(w=>w.state==='wait'&&w.uid!==me.user_id)&&gdP(16)?'<em></em>':''}</button>`).join('')}</div>`;
 const body=({ov:gdOv,mem:gdMem,q:gdQuests,boss:gdBoss,land:gdLand,kho:gdKho,shop:gdShop,war:gdWar,mgr:gdMgr}[GD.tab]||gdOv)();
 return`<div class="gdw">${head}${tabs}<div class="gdb">${body}</div></div>`}
const gdMsg=(t,s,b='')=>`<div class="gdw"><div class="gdm">${gdEmb(0,'#ffb13d',1)}<b>${gdE(t)}</b><small>${gdE(s)}</small>${b}</div></div>`;
const gdPg=(k,L,per)=>{const n=Math.max(1,Math.ceil(L.length/per));const p=Math.min(GD.pg[k]||0,n-1);GD.pg[k]=p;return{items:L.slice(p*per,p*per+per),nav:n>1?`<div class="gdpg"><button data-gdpg="${k}" data-d="-1" ${p?'':'disabled'}>‹</button><span>${p+1}/${n}</span><button data-gdpg="${k}" data-d="1" ${p<n-1?'':'disabled'}>›</button></div>`:''}};

// chưa có bang: tìm bang + thành lập
function gdNone(){const F=GD.find||[],f=GD.form;const pend=GD.d.reqs||[];
 const P0=gdPg('find',F,4);
 const list=`<div class="gdfl"><div class="gdflt">${['','pve','pvp','mix'].map(s=>`<button data-gdfs="${s}" class="${GD.fstyle===s?'on':''}">${s?GD_STYLE[s]:'Tất cả'}</button>`).join('')}</div>
  ${P0.items.map(x=>`<div class="gdfr">${gdEmb(x.emblem,x.color)}<div><b style="color:${x.color}">${gdE(x.name)}</b><small>Cấp ${x.lv} · ${x.members}/${x.cap} · ${GD_STYLE[x.style]}${x.hours?' · '+gdE(x.hours):''} · Lv.${x.min_lv}+</small><small class="r">${gdE(x.recruit)}</small></div>
   <button class="sbtn${x.open?'':' alt'}" data-gdjoin="${x.id}" ${x.members>=x.cap||S.lv<x.min_lv||pend.some(r=>r.gid===x.id)?'disabled':''}>${pend.some(r=>r.gid===x.id)?'Đã xin':x.open?'Vào':'Xin vào'}</button></div>`).join('')||'<div class="gdx0">Chưa có bang nào</div>'}${P0.nav}</div>`;
 const okLv=(GD.d.acclv||0)>=30,okG=S.gold>=GD_CREATE;
 const make=`<div class="gdmk"><h5>Thành lập bang</h5>${gdEmb(f.e||0,f.c||GD_COL[0],1)}
  <input id="gdname" maxlength="16" placeholder="Tên bang (3–16)" value="${gdE(f.n||'')}">
  <div class="gdpick">${GD_EMB.map((e,i)=>`<button data-gde="${i}" class="${(f.e||0)===i?'on':''}">${e}</button>`).join('')}</div>
  <div class="gdpick">${GD_COL.map(c=>`<button data-gdc="${c}" style="background:${c}" class="${(f.c||GD_COL[0])===c?'on':''}"></button>`).join('')}</div>
  <small class="${okLv?'ok':'no'}">Cấp 30 (lưu mây: ${GD.d.acclv||0})</small><small class="${okG?'ok':'no'}">● ${fmt(GD_CREATE)} vàng</small>
  <button class="sbtn" data-gd="create" ${okLv&&okG?'':'disabled'}>Thành lập</button></div>`;
 return`<div class="gdw"><div class="gdnone">${list}${make}</div></div>`}

// 01 tổng quan
function gdOv(){const g=GD.d.g,me=GD.d.me,L=GD.d.members.find(m=>m.role===0);const ev=GD.d.events.slice(0,2);
 const lead=L&&(Date.now()-new Date(L.seen))>14*864e5&&me.role>0&&me.role<=2;
 return`<div class="gdov"><div class="gdcard gdnote"><h5>Thông báo ${gdP(8)?'<button class="gdmini" data-gd="notice">Sửa</button>':''}</h5>
  ${GD.form.notice!=null?`<textarea id="gdnotice" maxlength="200">${gdE(GD.form.notice)}</textarea><div><button class="sbtn" data-gd="noticesave">Đăng</button><button class="sbtn alt" data-gd="noticecancel">Huỷ</button></div>`:`<p>${gdE(g.notice)||'<i>Chưa có thông báo</i>'}</p>${g.notice?`<small>${gdE(g.notice_by)} · ${gdAgo(g.notice_at)}</small>`:''}`}</div>
  <div class="gdcard"><h5>Sắp diễn ra</h5>${ev.map(e=>`<div class="gdev"><b>${new Date(e.at).toLocaleString('vi-VN',{weekday:'short',hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'})}</b><span>${gdE(e.title)}</span><small>${e.n} người</small></div>`).join('')||'<small>Chưa có lịch</small>'}</div>
  <div class="gdcard"><h5>Cống hiến của bạn</h5><div class="gdbig">✪ ${fmt(me.cp)}</div><small>Hôm nay ${me.day_cp}/300 · Tổng ${fmt(me.contrib)}</small>${lead?'<button class="sbtn" data-gd="claim">Nhận chức Bang chủ</button>':''}</div>
  <div class="gdcard"><h5>Thành tích</h5><div class="gdach">${GD_ACH.map(([n,f,goal,d])=>{const v=Math.min(goal,f(g));return`<div title="${d}" class="${v>=goal?'ok':''}"><b>${n}</b><i><u style="width:${v/goal*100}%"></u></i><small>${v}/${goal}</small></div>`}).join('')}</div></div>
  <div class="gdcard gdlog"><h5>Hoạt động</h5>${GD.d.logs.slice(0,4).map(l=>`<div><small>${gdAgo(l.at)}</small> <b>${gdE(l.actor)}</b> ${gdE(l.msg)}</div>`).join('')}</div></div>`}

// 02 thành viên
function gdMem(){const me=GD.d.me;const f=GD.form.mf||'all';let L=GD.d.members;
 if(f==='on')L=L.filter(m=>gdAgo(m.seen)==='Online');else if(f==='off')L=L.filter(m=>gdAgo(m.seen)!=='Online');else if(f!=='all')L=L.filter(m=>m.role<=+f);
 const R=GD.d.reqs;const reqs=R.length&&gdP(1)?`<div class="gdreq">${R.slice(0,2).map(r=>`<div><b>${gdE(r.name)}</b><small>Lv.${r.lv} · ${gdE((CLASSES[r.cls]||{}).n||r.cls)}${r.msg?' · '+gdE(r.msg):''}</small><button class="sbtn" data-gdreq="${r.uid}" data-ok="1">Duyệt</button><button class="sbtn alt" data-gdreq="${r.uid}" data-ok="0">Từ chối</button></div>`).join('')}${R.length>2?`<small>+${R.length-2} đơn</small>`:''}</div>`:'';
 const P0=gdPg('mem',L,reqs?4:6);const sel=GD.d.members.find(m=>m.uid===GD.sel);
 const row=m=>{const C=CLASSES[m.cls]||{};return`<button class="gdmr${GD.sel===m.uid?' on':''}" data-gdsel="${m.uid}"><i class="av" style="--c:${C.col||'#888'}">${gdE(((C.n||m.cls||'?')[0]||'?').toUpperCase())}</i><b>${gdE(m.name)}</b><span>Lv.${m.lv}</span><span style="color:${GD_ROLE[m.role][1]}">${GD_ROLE[m.role][0]}</span><span>✪ ${fmt(m.contrib)}</span><span class="${gdAgo(m.seen)==='Online'?'on':''}">${gdAgo(m.seen)}</span><small>${gdE(m.status)}</small></button>`};
 let act='';if(sel&&sel.uid!==me.user_id){const can=[];
  if(gdP(4)&&sel.role>me.role)can.push(...[1,2,3,4,5].filter(r=>r>me.role&&r!==sel.role).map(r=>`<button class="gdmini" data-gdrole="${r}">${GD_ROLE[r][0]}</button>`));
  if(me.role===0)can.push('<button class="gdmini warn" data-gdrole="0">Chuyển Bang chủ</button>');
  if(gdP(2)&&sel.role>me.role)can.push('<button class="gdmini warn" data-gd="kick">Mời rời bang</button>');
  if(me.lv>=60&&sel.lv<30&&!sel.mentor)can.push('<button class="gdmini" data-gd="mentor">Hướng dẫn</button>');
  act=`<div class="gdact"><b>${gdE(sel.name)}</b>${can.join('')||'<small>Không có thao tác</small>'}</div>`}
 return`${reqs}<div class="gdflt">${[['all','Tất cả'],['2','Ban lãnh đạo'],['on','Online'],['off','Offline']].map(([k,n])=>`<button data-gdmf="${k}" class="${f===k?'on':''}">${n}</button>`).join('')}</div>
  <div class="gdml">${P0.items.map(row).join('')}</div>${P0.nav}${act}`}

// 03 nhiệm vụ (bảng gỗ dán giấy)
function gdQuests(){const g=GD.d.g;if(g.lv<3)return gdLock('Nhiệm vụ bang mở ở bang cấp 3','Góp vàng, điểm danh và đánh Boss để lên cấp.');
 const act=Math.max(4,GD.d.active||0),Q={};for(const q of GD.d.quests)Q[q.qk]=q;
 return`<div class="gdboard">${Object.keys(GD_Q).map(k=>{const q=Q[k]||{prog:0,goal:Math.max(1,Math.ceil(GD_QB[k]*act/20)),done:false};const[n,per,ic]=GD_Q[k];
  return`<div class="gdpaper${q.done?' done':''}"><i class="pin"></i><small>${per==='d'?'HẰNG NGÀY':'HẰNG TUẦN'}</small><b>${ic}</b><h6>${n}</h6><div class="gdqb"><u style="width:${Math.min(100,q.prog/q.goal*100)}%"></u></div><em>${fmt(q.prog)}/${fmt(q.goal)}</em><small>Mỗi người ≤ ${GD_QC[k]}</small>${q.done?'<i class="stamp">XONG</i>':''}</div>`}).join('')}</div>`}
const gdLock=(t,s)=>`<div class="gdm sm">🔒<b>${gdE(t)}</b><small>${gdE(s||'')}</small></div>`;

// 04 boss & raid + lịch
function gdBoss(){const g=GD.d.g,R=GD.d.raid,dl=gdBl('dien');
 let raid;if(g.lv<5||dl<1)raid=gdLock(g.lv<5?'Boss bang mở ở bang cấp 5':'Cần xây Điện triệu hồi','');
 else if(R&&R.state==='live'&&new Date(R.ends)>Date.now()){const left=Math.max(0,Math.round((new Date(R.ends)-Date.now())/60000));
  raid=`<div class="gdraid"><h5>☠ Boss bang · Bậc ${R.tier}</h5><div class="gdhp"><u style="width:${R.hp/R.max_hp*100}%"></u><em>${fmt(R.hp)} / ${fmt(R.max_hp)}</em></div><small>Còn ${left} phút · ${GD.d.raidp.length} người tham gia</small>
   <div class="gdtop">${GD.d.raidp.slice(0,4).map((p,i)=>`<span>${i+1}. ${gdE(p.name)} <b>${fmt(p.dmg)}</b></span>`).join('')}</div>
   <button class="sbtn" data-gd="fight" ${GD.boss?'disabled':''}>${GD.boss?'Đang đánh':'Vào trận'}</button></div>`}
 else{const used=GD.d.raids_today||0;const last=R&&R.state==='win'&&GD.d.raidp.some(p=>p.name===GD.d.me.name)&&!(S.gdLoot&&S.gdLoot[R.id]);
  raid=`<div class="gdraid"><h5>Điện Triệu Hồi · cấp ${dl}</h5><small>Lượt hôm nay ${used}/${dl} · Boss chung một thanh máu, cả bang cùng đánh trong 30 phút</small>
   ${last?`<button class="sbtn" data-gd="loot">Nhận chiến lợi phẩm</button>`:''}
   <div class="gdtier">${Array.from({length:dl},(_,i)=>`<button class="sbtn${i?' alt':''}" data-gdsum="${i+1}" ${gdP(128)&&used<dl?'':'disabled'}>Bậc ${i+1}</button>`).join('')}</div>${R?`<small>Trận trước: ${R.state==='win'?'Thắng':'Thua'} · Bậc ${R.tier}</small>`:''}</div>`}
 const E=GD.d.events,f=GD.form;
 const cal=`<div class="gdcal"><h5>Lịch bang ${gdP(512)?'<button class="gdmini" data-gd="evnew">+ Lịch</button>':''}</h5>
  ${f.ev?`<div class="gdevf"><input id="gdevt" maxlength="40" placeholder="Tên hoạt động" value="${gdE(f.evt||'')}"><input id="gdevd" type="datetime-local"><select id="gdevk"><option value="boss">Boss</option><option value="dungeon">Phụ bản</option><option value="war">Chiến tranh</option><option value="meet">Họp bang</option></select><button class="sbtn" data-gd="evsave">Lưu</button></div>`:''}
  ${E.slice(0,3).map(e=>`<div class="gdev"><b>${new Date(e.at).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'})}</b><span>${gdE(e.title)}</span><small>${e.n}</small>
   <select data-gdteam="${e.id}"><option value="">Tổ</option>${[1,2,3,4,5,6,7,8].map(t=>`<option value="${t}">Tổ ${t}</option>`).join('')}<option value="0">Huỷ</option></select>
   <select data-gdrole2="${e.id}"><option value="tank">Chống chịu</option><option value="dps">Sát thương</option><option value="heal">Hồi máu</option><option value="mech">Cơ chế</option></select><button class="gdmini" data-gdsign="${e.id}">Đăng ký</button><button class="gdmini" data-gdlist="${e.id}">Đội hình</button></div>`).join('')||'<small>Chưa có lịch</small>'}
  ${GD.sign?`<div class="gdteams">${[...new Set(GD.sign.map(s=>s.team))].map(t=>`<div><b>Tổ ${t}</b>${GD.sign.filter(s=>s.team===t).map(s=>`<span class="r-${s.role}">${gdE(s.name)}</span>`).join('')}</div>`).join('')||'<small>Chưa ai đăng ký</small>'}</div>`:''}</div>`;
 return`<div class="gdbossw">${raid}${cal}</div>`}

// 05 lãnh địa
function gdLand(){const g=GD.d.g;return`<div class="gdland">${Object.keys(GD_BLD).map(k=>{const[n,ic,ul,d]=GD_BLD[k];const b=GD.d.blds[k]||{lv:0};const busy=b.done&&new Date(b.done)>Date.now();const lv=b.lv,cost=20000*(lv+1)*(lv+1),mats=lv>=1?10*(lv+1):0;
  const why=g.lv<ul?'Bang cấp '+ul:busy?'Đang xây · '+Math.ceil((new Date(b.done)-Date.now())/60000)+' phút':lv>=g.lv?'Tối đa theo cấp bang':!gdP(64)?'Không có quyền':g.gold<cost?'Thiếu vàng ngân khố':mats>((GD.d.items||{}).cry||0)?'Thiếu Tinh thể trong kho':'';
  return`<div class="gdbl${g.lv<ul?' lk':''}${busy?' busy':''}"><i>${ic}</i><b>${n}</b><em>Cấp ${lv}</em><small>${d}</small><small class="c">● ${fmt(cost)}${mats?' · ◆ '+mats:''} · ${lv+1} giờ</small><button class="sbtn" data-gdbld="${k}" ${why?'disabled':''}>${why||'Nâng cấp'}</button></div>`}).join('')}</div>`}

// 06 kho bang + ngân khố
function gdKho(){const g=GD.d.g,me=GD.d.me;if(gdBl('kho')<1)return gdLock(g.lv<2?'Kho bang mở ở bang cấp 2':'Cần xây Kho tài nguyên','');
 const I=GD.d.items||{},W=GD.d.wreq,f=GD.form;const mine=k=>k.startsWith('h')?((npS().h||[])[+k.slice(1)]||0):(S.mat[k]||0);
 const keys=['cry','hon','seal','core',...(typeof HERB!=='undefined'?HERB.map((_,i)=>'h'+i):[])].filter(k=>(I[k]||0)>0||mine(k)>0).slice(0,8);
 const nm=k=>k.startsWith('h')?HERB[+k.slice(1)]:GD_ITEMS[k];
 return`<div class="gdkho"><div class="gdcard"><h5>Ngân khố</h5><div class="gdbig">● ${fmt(g.gold)}</div><small>Bạn rút hôm nay ${fmt(me.day_gold)}/${fmt(20000*g.lv)}</small>
  <input id="gdgold" type="number" min="100" step="100" value="${f.gold||1000}"><div><button class="sbtn" data-gd="givegold">Góp</button><button class="sbtn alt" data-gd="takegold" ${gdP(32)?'':'disabled'}>Rút</button></div><small>200 vàng = 1 cống hiến</small></div>
  <div class="gdcard gdits"><h5>Vật phẩm <small>Mảnh Ấn, Lõi: người thứ hai duyệt</small></h5>${keys.map(k=>`<div><b>${gdE(nm(k))}</b><span>Kho ${fmt(I[k]||0)}</span><span>Bạn ${fmt(mine(k))}</span><button class="gdmini" data-gdgive="${k}" ${mine(k)>0?'':'disabled'}>Gửi 1${mine(k)>=10?'/10':''}</button><button class="gdmini" data-gdtake="${k}" ${gdP(16)&&(I[k]||0)>0?'':'disabled'}>Rút 1</button></div>`).join('')||'<small>Kho trống</small>'}</div>
  <div class="gdcard"><h5>Đơn rút</h5>${W.slice(0,4).map(w=>`<div class="gdw1"><span>${gdE(w.name)} · ${w.qty} ${gdE(GD_ITEMS[w.item]||w.item)}</span>${w.state==='wait'?(w.uid!==me.user_id&&gdP(16)?`<button class="gdmini" data-gdwd="${w.id}" data-ok="1">Duyệt</button><button class="gdmini warn" data-gdwd="${w.id}" data-ok="0">Từ chối</button>`:'<small>Chờ duyệt</small>'):(w.uid===me.user_id?`<button class="gdmini" data-gdwt="${w.id}">Nhận</button>`:'<small>Đã duyệt</small>')}</div>`).join('')||'<small>Không có</small>'}
  <h5>Lịch sử</h5>${GD.d.logs.filter(l=>/^(gold|item|wreq)/.test(l.kind)).slice(0,3).map(l=>`<div class="gdl1"><small>${gdAgo(l.at)}</small> ${gdE(l.actor)}: ${gdE(l.msg)}</div>`).join('')}</div></div>`}

// 07 shop bang
function gdShop(){const g=GD.d.g,me=GD.d.me;return`<div class="gdshop">${GD_SHOP.map(([k,n,ic,cp,lim,ul])=>{const own=(k==='cape'&&S.cx&&S.cx.skins&&S.cx.skins.bang)||(k==='aura'&&S.cx&&S.cx.auras&&S.cx.auras.bang)||(k==='recipe'&&S.gdRec)||(k==='mskin'&&S.gdMs);
  const why=g.lv<ul?'Bang cấp '+ul:own?'Đã có':me.cp<cp?'Thiếu cống hiến':'';
  return`<div class="gdsi${g.lv<ul?' lk':''}"><i>${ic}</i><b>${n}</b><small>${lim}/ngày</small><button class="sbtn" data-gdbuy="${k}" ${why?'disabled':''}>${why||'✪ '+cp}</button></div>`}).join('')}</div>`}
function gdGrant(k){const s=typeof shS==='function'?shS():null;
 if(k==='tele'&&s)s.inv.cv=(s.inv.cv||0)+2;else if(k==='stone')S.mat.cry=(S.mat.cry||0)+3;else if(k==='hon')S.mat.hon=(S.mat.hon||0)+20;
 else if(k==='shard'&&typeof shBuf==='function')shBuf('el','Đá Nguyên Tố',{atk:.08},600);
 else if(k==='cape'){gdCos();cxS().skins.bang=1;S.cx.skin='bang'}else if(k==='aura'){gdCos();cxS().auras.bang=1;S.cx.aura='bang'}
 else if(k==='recipe'){S.gdRec=1;gdCos()}else if(k==='mskin')S.gdMs=1;
 refresh();save()}

// 08 chiến tranh
function gdWar(){const g=GD.d.g;const O=GD.ops;if(!O&&!GD.opsL&&g.lv>=8){GD.opsL=1;gdRpc('hd_g_outposts').then(r=>{GD.ops=r;GD.opsL=0;gdRe()}).catch(()=>{GD.opsL=0})}
 const reg=i=>{const R=REGIONS[i];return R?(R.zones&&R.zones.field?R.zones.field[0]:'Vùng '+(i+1)):'Vùng '+(i+1)};
 const cp=g.lv<8?gdLock('Chiến trường mở ở bang cấp 8','Chiếm cứ điểm: hạ quái, tinh anh, trùm trong một vùng để ghi điểm cho bang.'):!O?'<small>Đang tải…</small>':
  `<div class="gdops"><div><h5>Đang giữ (tuần này)</h5>${O.held.slice(0,6).map(h=>`<div class="gdop"><span>${gdE(reg(h.region))}</span><b style="color:${h.color}">${gdE(h.name)}</b></div>`).join('')||'<small>Chưa có</small>'}</div>
   <div><h5>Tranh đoạt</h5>${[...new Set(O.now.map(x=>x.region))].slice(0,5).map(r=>`<div class="gdop"><span>${gdE(reg(r))}</span>${O.now.filter(x=>x.region===r).map((x,i)=>`<b class="${x.gid===g.id?'me':''}">${i+1}. ${gdE(x.name)} ${fmt(x.pts)}</b>`).join('')}</div>`).join('')||'<small>Chưa có điểm</small>'}</div></div>
   <small>Mỗi người ≤ 60 điểm/ngày · Bang dẫn đầu giữ cứ điểm cả tuần sau · Một bang giữ tối đa 2 cứ điểm</small>`;
 return`<div class="gdwar"><div class="gdcard"><h5>⚑ Chiếm cứ điểm</h5>${cp}</div><div class="gdcard lk"><h5>⚔ Đấu trường 4v4</h5><small>Cần PvP thời gian thực, chưa mở</small></div><div class="gdcard lk"><h5>♜ Công thành chiến</h5><small>Mở cùng Thành trì bang (cấp 10), chưa mở</small></div></div>`}

// 09 quản lý
function gdMgr(){const g=GD.d.g,me=GD.d.me,f=GD.form;const st=f.st||{n:g.name,e:g.emblem,c:g.color,s:g.style,h:g.hours,r:g.recruit,m:g.min_lv,o:g.open};f.st=st;
 const set=gdP(1024)?`<div class="gdcard gdset"><h5>Cài đặt</h5><div class="gdpick">${GD_EMB.map((e,i)=>`<button data-gdse="${i}" class="${st.e===i?'on':''}">${e}</button>`).join('')}</div>
  <div class="gdpick">${GD_COL.map(c=>`<button data-gdsc="${c}" style="background:${c}" class="${st.c===c?'on':''}"></button>`).join('')}</div>
  <input id="gds_n" maxlength="16" value="${gdE(st.n)}" ${me.role?'disabled':''} title="Đổi tên 30 ngày/lần"><select id="gds_s">${Object.keys(GD_STYLE).map(k=>`<option value="${k}" ${st.s===k?'selected':''}>${GD_STYLE[k]}</option>`).join('')}</select>
  <input id="gds_h" maxlength="24" placeholder="Giờ hoạt động" value="${gdE(st.h)}"><input id="gds_m" type="number" min="1" max="999" value="${st.m}" title="Cấp tối thiểu">
  <input id="gds_r" maxlength="120" placeholder="Lời tuyển" value="${gdE(st.r)}"><label><input id="gds_o" type="checkbox" ${st.o?'checked':''}> Tự do gia nhập</label><button class="sbtn" data-gd="saveset">Lưu</button></div>`:'';
 const perm=me.role===0?`<div class="gdcard gdperm"><h5>Phân quyền</h5><table><tr><th></th>${GD_PERM.map(p=>`<th>${p[1]}</th>`).join('')}</tr>${GD.d.perms.map(r=>`<tr><td style="color:${GD_ROLE[r.role][1]}">${GD_ROLE[r.role][0]}</td>${GD_PERM.map(p=>`<td><input type="checkbox" data-gdpr="${r.role}" data-b="${p[0]}" ${r.perms&p[0]?'checked':''}></td>`).join('')}</tr>`).join('')}</table></div>`:'';
 const P0=gdPg('log',GD.d.logs,me.role===0?3:6);
 return`<div class="gdmgr">${set}${perm}<div class="gdcard gdlog"><h5>Nhật ký <small>không xoá được</small></h5>${P0.items.map(l=>`<div><small>${new Date(l.at).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'})}</small> <b>${gdE(l.actor)}</b> ${gdE(l.msg)}</div>`).join('')}${P0.nav}
  <button class="sbtn alt warn" data-gd="leave">${GD.form.leave?'Bấm lần nữa để xác nhận':GD.d.members.length<=1?'Giải tán bang':'Rời bang'}</button></div></div>`}

// ----- sự kiện bấm -----
const gdVal=id=>{const e=document.getElementById(id);return e?e.value:''};
document.addEventListener('input',e=>{const t=e.target;if(!t||!t.id)return;if(t.id==='gdname')GD.form.n=t.value;else if(t.id==='gdnotice')GD.form.notice=t.value;else if(t.id==='gdgold')GD.form.gold=+t.value;else if(t.id==='gdevt')GD.form.evt=t.value;
 else if(t.id.startsWith('gds_')&&GD.form.st){const k=t.id.slice(4);GD.form.st[k]=t.type==='checkbox'?t.checked:t.type==='number'?+t.value:t.value}},true);
$('#sysc').addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.gdpr){e.stopPropagation();const r=GD.d.perms.find(x=>x.role===+t.dataset.gdpr);if(!r)return;const v=t.checked?r.perms|+t.dataset.b:r.perms&~+t.dataset.b;gdDo('hd_g_perm',{p_role:r.role,p_perms:v})}});
$('#sysc').addEventListener('click',async e=>{const b=e.target.closest('[data-gd],[data-gdt],[data-gdpg],[data-gdfs],[data-gdjoin],[data-gde],[data-gdc],[data-gdmf],[data-gdsel],[data-gdrole],[data-gdreq],[data-gdsum],[data-gdbld],[data-gdgive],[data-gdtake],[data-gdwd],[data-gdwt],[data-gdbuy],[data-gdse],[data-gdsc],[data-gdsign],[data-gdlist]');
 if(!b||b.disabled||sysTab!=='gd')return;e.stopPropagation();const D0=b.dataset,f=GD.form;sfx('ui');
 if(D0.gdt){GD.tab=D0.gdt;GD.sel=null;GD.sign=null;f.leave=0;if(D0.gdt==='war')GD.ops=null;renderSys();return}
 if(D0.gdpg){GD.pg[D0.gdpg]=(GD.pg[D0.gdpg]||0)+ +D0.d;renderSys();return}
 if(D0.gdfs!=null){GD.fstyle=D0.gdfs;GD.find=null;try{GD.find=await gdRpc('hd_g_find',{p_style:GD.fstyle||null})}catch(_){}renderSys();return}
 if(D0.gde){f.e=+D0.gde;renderSys();return}if(D0.gdc){f.c=D0.gdc;renderSys();return}
 if(D0.gdse){f.st.e=+D0.gdse;renderSys();return}if(D0.gdsc){f.st.c=D0.gdsc;renderSys();return}
 if(D0.gdmf){f.mf=D0.gdmf;GD.pg.mem=0;renderSys();return}
 if(D0.gdsel){GD.sel=GD.sel===D0.gdsel?null:D0.gdsel;renderSys();return}
 if(D0.gdjoin){gdDo('hd_g_apply',{p_gid:+D0.gdjoin,p_pname:S.name,p_cls:S.cls,p_lv:S.lv,p_msg:''},r=>{callout(r==='joined'?'Đã vào bang!':'Đã gửi đơn xin vào','#7dff9a',P.x,P.y-140);GD.find=null});return}
 if(D0.gdrole!=null){gdDo('hd_g_setrole',{p_uid:GD.sel,p_role:+D0.gdrole});return}
 if(D0.gdreq){gdDo('hd_g_decide',{p_uid:D0.gdreq,p_ok:D0.ok==='1'});return}
 if(D0.gdsum){gdDo('hd_g_summon',{p_tier:+D0.gdsum});return}
 if(D0.gdbld){gdDo('hd_g_build',{p_bk:D0.gdbld});return}
 if(D0.gdgive){const k=D0.gdgive,have=k.startsWith('h')?((npS().h||[])[+k.slice(1)]||0):(S.mat[k]||0),n=have>=10?10:1;
  gdDo('hd_g_give_item',{p_item:k,p_n:n},r=>{if(k.startsWith('h'))npS().h[+k.slice(1)]-=n;else S.mat[k]-=n;save();if(r)callout('+'+r+' cống hiến','#7dff9a',P.x,P.y-140)});return}
 if(D0.gdtake){const k=D0.gdtake;gdDo('hd_g_take_item',{p_item:k,p_n:1},r=>{if(r==='ok'){if(k.startsWith('h'))npS().h[+k.slice(1)]=(npS().h[+k.slice(1)]||0)+1;else S.mat[k]=(S.mat[k]||0)+1;save()}else callout('Đã gửi đơn, chờ người thứ hai duyệt','#ffd166',P.x,P.y-140)});return}
 if(D0.gdwd){gdDo('hd_g_wdecide',{p_id:+D0.gdwd,p_ok:D0.ok==='1'});return}
 if(D0.gdwt){gdDo('hd_g_wtake',{p_id:+D0.gdwt},r=>{if(r&&r.item){S.mat[r.item]=(S.mat[r.item]||0)+r.qty;save()}});return}
 if(D0.gdbuy){const k=D0.gdbuy;gdDo('hd_g_buy',{p_item:k},r=>{if(r==='ok')gdGrant(k)});return}
 if(D0.gdsign){const sel=document.querySelector(`[data-gdteam="${D0.gdsign}"]`),rl=document.querySelector(`[data-gdrole2="${D0.gdsign}"]`);if(!sel||sel.value==='')return;gdDo('hd_g_signup',{p_eid:+D0.gdsign,p_team:+sel.value,p_role:rl?rl.value:'dps'});return}
 if(D0.gdlist){try{GD.sign=await gdRpc('hd_g_signups',{p_eid:+D0.gdlist})}catch(_){GD.sign=[]}renderSys();return}
 const a=D0.gd;
 if(a==='login'){closeSys();if(typeof openAcc==='function')openAcc();return}
 if(a==='reload'){GD.noSql=0;GD.err='';GD.d=null;gdLoad();return}
 if(a==='create'){const n=(f.n||'').trim();if(n.length<3){callout('Tên bang 3–16 ký tự','#ff9a9a',P.x,P.y-140);return}if(S.gold<GD_CREATE)return;
  gdDo('hd_g_create',{p_name:n,p_emblem:f.e||0,p_color:f.c||GD_COL[0],p_pname:S.name,p_cls:S.cls},()=>{S.gold-=GD_CREATE;save();refresh();callout('Đã thành lập bang '+n,'#ffd166',P.x,P.y-150,1)});return}
 if(a==='notice'){f.notice=GD.d.g.notice||'';renderSys();return}if(a==='noticecancel'){f.notice=null;renderSys();return}
 if(a==='noticesave'){const t=f.notice;f.notice=null;gdDo('hd_g_notice',{p_text:t});return}
 if(a==='claim'){gdDo('hd_g_claim');return}
 if(a==='kick'){const u=GD.sel;GD.sel=null;gdDo('hd_g_kick',{p_uid:u});return}
 if(a==='mentor'){gdDo('hd_g_mentor',{p_uid:GD.sel});return}
 if(a==='fight'){gdBossGo();return}
 if(a==='loot'){const R=GD.d.raid;if(R)gdLoot(R.id,R.tier);renderSys();return}
 if(a==='evnew'){f.ev=!f.ev;renderSys();return}
 if(a==='evsave'){const t=gdVal('gdevt'),d=gdVal('gdevd'),k=gdVal('gdevk');if(!t||!d){callout('Nhập tên và thời gian','#ff9a9a',P.x,P.y-140);return}f.ev=0;f.evt='';gdDo('hd_g_event',{p_at:new Date(d).toISOString(),p_kind:k,p_title:t});return}
 if(a==='givegold'){const n=Math.floor(+gdVal('gdgold')||0);if(n<100||n>S.gold){callout(n>S.gold?'Không đủ vàng':'Tối thiểu 100 vàng','#ff9a9a',P.x,P.y-140);return}
  gdDo('hd_g_give_gold',{p_n:n},r=>{S.gold-=n;save();refresh();callout('+'+r+' cống hiến','#7dff9a',P.x,P.y-140)});return}
 if(a==='takegold'){const n=Math.floor(+gdVal('gdgold')||0);if(n<=0)return;gdDo('hd_g_take_gold',{p_n:n},()=>{S.gold+=n;save();refresh()});return}
 if(a==='saveset'){const st=f.st;gdDo('hd_g_settings',{p_name:st.n,p_emblem:st.e,p_color:st.c,p_style:st.s,p_hours:st.h,p_recruit:st.r,p_minlv:st.m,p_open:!!st.o},()=>{f.st=null});return}
 if(a==='leave'){if(!f.leave){f.leave=1;renderSys();return}f.leave=0;gdDo('hd_g_leave',{},()=>{S.gdB=null;GD.tab='ov';refresh()});return}
});

// ----- gắn vào bảng hệ thống: mục riêng "Bang Hội" (phím Y) -----
if(typeof EXTRA_P!=='undefined'){EXTRA_P.gd=gdPanel;const _xtGD=extraTabs;extraTabs=function(){return[..._xtGD(),['gd','Đại Sảnh']]}}
if(typeof FIT_ONE!=='undefined'&&!FIT_ONE.includes('gd'))FIT_ONE.push('gd');
if(typeof SG!=='undefined'&&!SG.some(g=>g.k==='gd')){SG.push({k:'gd',n:'Bang Hội',key:'Y',ic:'⚑',tabs:['gd']});SG_KEY.KeyY='gd';
 SG_IC.gd='<path d="M7 4v25" stroke="#3a2410" stroke-width="2.4" stroke-linecap="round"/><path d="M8 5h17l-4 6 4 6H8z" fill="url(#sgG)" stroke="#5a3a10" stroke-width="1.4"/><circle cx="15.5" cy="11" r="2.6" fill="#c0392b" stroke="#5a1a10" stroke-width="1"/>';
 const d=$('#sgdock');if(d){d.insertAdjacentHTML('beforeend',`<button data-sg="gd" title="Bang Hội (Y)">${sgIc('gd')}<span>Bang Hội</span><kbd>Y</kbd></button>`);const b=d.lastElementChild;if(typeof sgTouchGuard==='function')sgTouchGuard(b)}}
// Shop Bang Hội trong Cửa Hàng: mở khi đã vào bang
if(typeof SH_SHOPS!=='undefined'){const s=SH_SHOPS.find(x=>x.k==='gu');if(s){s.lock=()=>S.gdB?'':'Cần gia nhập bang hội';s.go='gd'}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-shs="gu"]');if(b&&S.gdB)GD.tab='shop'},true);
// mở game: nạp màu bang / trang phục, sau đó đồng bộ ngầm
const _beginGD=typeof beginPlay==='function'?beginPlay:null;if(_beginGD)beginPlay=function(){const r=_beginGD.apply(this,arguments);try{GD.d=null;GD.find=null;gdCos();if(S.gdB&&clUser)later(3,gdLoad)}catch(e){}return r};

{const st=document.createElement('style');st.textContent=`
.gdw{display:flex;flex-direction:column;gap:6px;height:100%;text-align:left;font-size:13px;color:#dfe8f6;--gold:#d8a24a}
.gde{display:inline-grid;place-items:center;width:30px;height:34px;flex:none;background:linear-gradient(var(--gc),color-mix(in srgb,var(--gc) 45%,#000));clip-path:polygon(50% 0,100% 14%,100% 60%,50% 100%,0 60%,0 14%);color:#fff;font:900 16px/1 serif;text-shadow:0 1px 2px #000a}
.gde.big{width:46px;height:52px;font-size:24px}
.gdh{display:flex;align-items:center;gap:10px;padding:6px 10px;border-radius:12px;background:linear-gradient(90deg,#141c2c,#0c1220);border:1px solid #d8a24a55;box-shadow:inset 0 0 0 1px #0008}
.gdn{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.gdn b{font:900 17px 'Baloo 2';letter-spacing:.04em}.gdn small{color:#9fb3c9;font-size:11.5px}.gdn small i{font-style:normal;font-weight:800}
.gdx{position:relative;height:12px;border-radius:6px;background:#0a0f1a;border:1px solid #d8a24a44;overflow:hidden}.gdx i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#b8862a,#ffd27a)}.gdx em{position:relative;display:block;text-align:center;font:800 9.5px/12px sans-serif;color:#fff;text-shadow:0 1px 1px #000}
.gdk{display:flex;flex-direction:column;align-items:flex-end;gap:1px;font:800 12px 'Be Vietnam Pro',sans-serif;color:#ffd166}.gdsp{color:#9fb3c9;animation:gdspin 1s linear infinite;display:inline-block}@keyframes gdspin{to{transform:rotate(360deg)}}
#sgdock button[data-sg="tr"]{grid-column:auto!important}
#wrap:not(.tm) #hud #notes{top:calc(22.4*var(--u))}
.gdt{display:flex;gap:3px;flex-wrap:nowrap;overflow:hidden}
.gdt button{flex:0 0 auto}
@media (max-width:960px){.gdt button:not(.on) span{display:none}.gdt button{padding:3px 7px}}
.gdt button{position:relative;display:flex;align-items:center;gap:4px;padding:3px 8px;border-radius:8px;border:1px solid #d8a24a33;background:#101826;color:#b9c8d8;font:700 11.5px 'Be Vietnam Pro',sans-serif;cursor:pointer}
.gdt button i{font-style:normal;color:#d8a24a}.gdt button.on{background:linear-gradient(#3a2a12,#221808);border-color:#d8a24a;color:#ffe9b8}.gdt button em{position:absolute;top:-3px;right:-3px;width:8px;height:8px;border-radius:50%;background:#ff4a5a}
.gdb{flex:1;min-height:0;display:flex;flex-direction:column;gap:6px}
.gdcard{padding:6px 9px;border-radius:10px;background:linear-gradient(#131c2c,#0d1422);border:1px solid #d8a24a2a;min-width:0;min-height:0;overflow:hidden}
.gdcard h5{margin:0 0 3px;font:800 12px 'Be Vietnam Pro',sans-serif;color:#ffd27a;letter-spacing:.04em;display:flex;align-items:center;gap:6px}.gdcard h5 small{color:#8fa8bd;font-weight:500}
.gdcard.lk{opacity:.55}.gdbig{font:900 20px 'Baloo 2';color:#ffd166}
.gdmini{padding:1px 7px;border-radius:6px;border:1px solid #d8a24a66;background:#1a2234;color:#ffe08a;font:700 11px sans-serif;cursor:pointer}.gdmini.warn,.sbtn.warn{border-color:#ff6b6b;color:#ff9a9a}.gdmini:disabled{opacity:.4}
.gdm{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center}.gdm b{font-size:16px;color:#ffd27a}.gdm small{color:#9fb3c9;max-width:420px}.gdm.sm{font-size:22px}
.gdpg{display:flex;justify-content:center;align-items:center;gap:10px;font:800 12px sans-serif;color:#ffe08a}.gdpg button{width:28px;height:20px;border-radius:6px;border:1px solid #d8a24a88;background:#16213a;color:#ffe08a;cursor:pointer}.gdpg button:disabled{opacity:.3}
.gdflt{display:flex;gap:4px;flex-wrap:wrap}.gdflt button{padding:2px 9px;border-radius:12px;border:1px solid #d8a24a44;background:#101826;color:#b9c8d8;font:700 11px sans-serif;cursor:pointer}.gdflt button.on{background:#d8a24a;color:#221808}
.gdnone{display:grid;grid-template-columns:1fr minmax(190px,34%);gap:8px;flex:1;min-height:0}
.gdfl{display:flex;flex-direction:column;gap:5px;min-height:0}.gdfr{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center;padding:5px 8px;border-radius:10px;background:#0f1726;border:1px solid #d8a24a22}
.gdfr b{font-size:13.5px}.gdfr small{display:block;color:#9fb3c9;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gdfr small.r{color:#cfe0f0}.gdx0{color:#8fa8bd;text-align:center;padding:20px}
.gdmk{display:flex;flex-direction:column;align-items:center;gap:5px;padding:8px;border-radius:12px;background:linear-gradient(#1a1608,#0e0c06);border:1px solid #d8a24a66}.gdmk h5{margin:0;color:#ffd27a}
.gdw input,.gdw select,.gdw textarea{background:#0a101c;border:1px solid #d8a24a55;border-radius:7px;color:#fff;padding:3px 7px;font:600 12px 'Be Vietnam Pro',sans-serif;min-width:0}.gdmk input{width:100%}
.gdpick{display:flex;gap:3px;flex-wrap:wrap;justify-content:center}.gdpick button{width:22px;height:22px;border-radius:6px;border:1px solid #ffffff33;background:#101826;color:#ffd27a;font:900 12px serif;cursor:pointer;padding:0}.gdpick button.on{outline:2px solid #fff}
.gdmk small.ok{color:#7dff9a}.gdmk small.no{color:#ff9a9a}
.gdov{display:grid;grid-template-columns:1.3fr 1fr 1fr;grid-template-rows:auto auto;gap:6px;flex:1;min-height:0}.gdnote{grid-row:span 2}.gdnote p{margin:0;color:#e8f0fa;line-height:1.4;white-space:pre-wrap}.gdnote textarea{width:100%;height:70px;resize:none}
.gdlog{grid-column:2/4}.gdlog>div{font-size:11.5px;color:#cfe0f0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gdlog small{color:#8fa8bd}
.gdev{display:flex;gap:6px;align-items:center;font-size:12px;flex-wrap:wrap}.gdev b{color:#ffd27a}.gdev small{color:#8fa8bd}.gdev select{padding:1px 3px;font-size:11px}
.gdach{display:grid;grid-template-columns:1fr 1fr;gap:3px}.gdach>div{font-size:10.5px}.gdach b{display:block;color:#cfe0f0}.gdach i{display:block;height:4px;background:#0a0f1a;border-radius:2px}.gdach u{display:block;height:100%;background:#d8a24a;border-radius:2px}.gdach .ok b{color:#ffd27a}
.gdreq{display:flex;flex-direction:column;gap:3px;padding:4px 8px;border-radius:9px;background:#2a1a08;border:1px solid #d8a24a77}.gdreq>div{display:flex;gap:6px;align-items:center;font-size:12px}.gdreq small{color:#c9b38a;flex:1}
.gdml{display:flex;flex-direction:column;gap:3px}
.gdmr{display:grid;grid-template-columns:24px minmax(0,1.3fr) 48px 92px 74px 70px minmax(0,1fr);gap:6px;align-items:center;padding:3px 8px;border-radius:8px;border:1px solid #ffffff10;background:#0f1726;color:#dfe8f6;font:600 12px 'Be Vietnam Pro',sans-serif;text-align:left;cursor:pointer}
.gdmr.on{border-color:#d8a24a;background:#1d1a10}.gdmr b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gdmr span.on{color:#7dff9a}.gdmr small{color:#8fa8bd;white-space:nowrap;overflow:hidden}
.av{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--c);color:#0a0f1a;font:900 11px sans-serif;font-style:normal}
.gdact{display:flex;gap:5px;align-items:center;flex-wrap:wrap;padding:4px 8px;border-radius:9px;background:#141c2c}
.gdboard{flex:1;display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:10px;padding:12px 14px;border-radius:10px;min-height:0;
 background:repeating-linear-gradient(90deg,#6b4423 0 3px,#7a4e29 3px 60px,#71472a 60px 63px,#80542e 63px 120px);border:6px solid #4a2c14;box-shadow:inset 0 0 18px #0009,0 0 0 2px #2a170a}
.gdpaper{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 6px 6px;background:linear-gradient(#f3e3bd,#e3cb94);color:#3a2410;border-radius:2px;box-shadow:2px 4px 6px #0007;transform:rotate(-1.2deg);min-height:0;overflow:hidden}
.gdpaper:nth-child(2n){transform:rotate(1.4deg)}.gdpaper:nth-child(3n){transform:rotate(-.4deg)}
.gdpaper .pin{position:absolute;top:3px;width:9px;height:9px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ff8a8a,#a01818)}
.gdpaper small{font:800 9px sans-serif;letter-spacing:.08em;color:#7a5428}.gdpaper b{font-size:20px;line-height:1}.gdpaper h6{margin:0;font:800 12px 'Be Vietnam Pro',sans-serif;text-align:center}
.gdqb{width:90%;height:6px;background:#0002;border-radius:3px}.gdqb u{display:block;height:100%;background:#8a5a1a;border-radius:3px}.gdpaper em{font:800 12px sans-serif;font-style:normal}
.gdpaper.done{filter:saturate(.6)}.gdpaper .stamp{position:absolute;right:4px;bottom:8px;transform:rotate(-14deg);border:2px solid #2a8a3a;color:#2a8a3a;font:900 12px sans-serif;padding:0 4px;font-style:normal;border-radius:4px}
.gdbossw{display:grid;grid-template-columns:1fr 1.2fr;gap:8px;flex:1;min-height:0}
.gdraid{display:flex;flex-direction:column;gap:5px;padding:8px 10px;border-radius:12px;background:radial-gradient(ellipse at top,#3a1018,#120a10);border:1px solid #ff5a7a55}.gdraid h5{margin:0;color:#ff8a9a;font-size:14px}.gdraid small{color:#c9a8b0}
.gdhp{position:relative;height:16px;border-radius:8px;background:#1a0508;border:1px solid #ff5a7a66;overflow:hidden}.gdhp u{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#a01830,#ff4a5a)}.gdhp em{position:relative;display:block;text-align:center;font:800 10px/16px sans-serif;color:#fff;font-style:normal}
.gdtop{display:grid;grid-template-columns:1fr 1fr;gap:2px;font-size:11px}.gdtop b{color:#ffd166}.gdtier{display:flex;gap:4px;flex-wrap:wrap}
.gdcal{padding:6px 9px;border-radius:12px;background:#0f1726;border:1px solid #d8a24a2a;display:flex;flex-direction:column;gap:4px;min-height:0;overflow:hidden}.gdcal h5{margin:0;color:#ffd27a;display:flex;gap:6px}
.gdevf{display:flex;gap:4px;flex-wrap:wrap}.gdteams{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;font-size:11px}.gdteams>div{background:#141c2c;border-radius:6px;padding:3px}.gdteams span{display:block}
.r-tank{color:#7fb2ff}.r-dps{color:#ff9a6a}.r-heal{color:#7dff9a}.r-mech{color:#c8a0ff}
.gdland{flex:1;display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:6px;min-height:0}
.gdbl{display:flex;flex-direction:column;align-items:center;gap:1px;padding:5px;border-radius:10px;background:linear-gradient(#18202e,#0e1420);border:1px solid #d8a24a44;text-align:center;min-height:0;overflow:hidden}
.gdbl i{font-style:normal;font-size:22px;color:#d8a24a;line-height:1.1}.gdbl b{font-size:12.5px}.gdbl em{font:800 11px sans-serif;color:#ffd166;font-style:normal}.gdbl small{font-size:10.5px;color:#9fb3c9;line-height:1.25}.gdbl small.c{color:#cfe0f0}.gdbl .sbtn{margin-top:auto;font-size:11px;min-height:26px;padding:2px 8px}
.gdbl.lk{opacity:.5}.gdbl.busy{border-color:#5fe3ff}
.gdkho{display:grid;grid-template-columns:1fr 1.4fr 1.2fr;gap:6px;flex:1;min-height:0}.gdkho .gdcard{display:flex;flex-direction:column;gap:3px}.gdkho input{width:100%}
.gdits>div{display:grid;grid-template-columns:1fr auto auto auto auto;gap:5px;align-items:center;font-size:11.5px}.gdits span{color:#9fb3c9}
.gdw1{display:flex;gap:4px;align-items:center;font-size:11.5px;flex-wrap:wrap}.gdl1{font-size:11px;color:#9fb3c9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gdshop{flex:1;display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:6px;min-height:0}
.gdsi{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:6px;border-radius:10px;background:linear-gradient(#1c1a10,#0e0c08);border:1px solid #d8a24a55;text-align:center}.gdsi i{font-style:normal;font-size:26px;color:#ffd27a}.gdsi b{font-size:12.5px}.gdsi small{color:#9fb3c9;font-size:10.5px}.gdsi.lk{opacity:.5}
.gdwar{display:grid;grid-template-columns:2fr 1fr;grid-template-rows:1fr 1fr;gap:6px;flex:1;min-height:0}.gdwar>.gdcard:first-child{grid-row:span 2}
.gdops{display:grid;grid-template-columns:1fr 1.4fr;gap:8px}.gdop{display:flex;flex-direction:column;font-size:11.5px;padding:2px 0;border-bottom:1px solid #ffffff10}.gdop span{color:#9fb3c9}.gdop b.me{color:#7dff9a}
.gdmgr{display:grid;grid-template-columns:1fr 1.5fr;grid-template-rows:auto 1fr;gap:6px;flex:1;min-height:0}.gdmgr .gdlog{grid-column:auto}
.gdset{display:flex;flex-direction:column;gap:4px;grid-row:span 2}
@media (max-height:460px){.gdh{padding:3px 8px;gap:8px}.gdh svg,.gdh canvas{max-height:40px}.gdset{display:grid;grid-template-columns:1fr 1fr;gap:3px;align-content:start}.gdset h5,.gdset .gdpick{grid-column:1/-1}.gdset label input{width:auto;height:auto}.gdset button.sbtn{padding:3px;min-height:0}.gdperm th{height:30px!important;font-size:9px}.gdlog>div{display:none}.gdlog{flex-direction:row!important;align-items:center;justify-content:space-between}.gdlog h5{margin:0}.gdlog h5 small{display:none}.gdmgr{grid-template-rows:auto auto!important;align-content:start}.gdperm input{width:12px;height:12px;margin:1px}.gdlog{padding:3px 9px!important}.gdlog button{padding:2px 10px;min-height:0}.gdset input,.gdset select{padding:2px 5px;font-size:11px;min-height:0;height:22px}.gdpick button{width:19px;height:19px;font-size:10px}.gdperm th{height:36px}}.gdset input,.gdset select{width:100%}.gdset label{font-size:12px;display:flex;gap:6px;align-items:center}
.gdperm table{border-collapse:collapse;font-size:10px;width:100%}.gdperm th{font-weight:700;color:#9fb3c9;padding:1px;writing-mode:vertical-rl;transform:rotate(180deg);height:44px}.gdperm td{text-align:center;padding:0}.gdperm td:first-child{text-align:left;font-weight:800;white-space:nowrap;font-size:11px}
.gdperm input{width:13px;height:13px}.gdmgr .gdlog>div{white-space:nowrap}
@media (max-width:760px){.gdmr{grid-template-columns:22px minmax(0,1fr) 44px 80px 60px}.gdmr span:nth-of-type(4),.gdmr small{display:none}.gdt button span{display:none}.gdov{grid-template-columns:1fr 1fr}.gdlog{grid-column:1/3}.gdnote{grid-row:auto}}`;document.head.appendChild(st)}
