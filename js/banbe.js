'use strict';
// ================= BẠN BÈ + THĂM VƯỜN BẠN (cần chạy sql/vuonque_banbe.sql) =================
// Chơi mạng › Bạn bè: tìm người chơi theo tên, gửi lời mời, nhận/từ chối, hủy kết bạn.
// Mỗi tối đi ngủ, game gửi "ảnh chụp" vườn nhà lên máy chủ. Bạn bè bấm Thăm để dạo vườn của nhau (chỉ ngắm, không đụng vào).
const BB={fr:null,busy:0,err:'',off:0,res:null,q:'',pg:0,t:0,own:null,vis:null,pushT:0,say:0};
const BB_K=['bld','coop','ani','pens','cau','season','weather'];
const BB_UI=['bb','net','confirm','book','set'];
const bbOK=()=>NET.sb&&NET.user;
function bbErr(e){if(choMissing(e)){BB.off=1;BB.err='Chưa mở: chủ game cần chạy file sql/vuonque_banbe.sql trong Supabase.'}else BB.err=e?'Lỗi mạng, thử lại sau.':'';if(PN==='bb')ui.draw()}
async function bbLoad(){if(!bbOK()||BB.busy)return;BB.busy=1;try{const{data,error}=await NET.sb.from('vq_friend').select('a,b,a_name,b_name,ok').limit(300);if(error)return bbErr(error);
  const me=NET.user.id;BB.fr=(data||[]).filter(r=>r&&r.a&&r.b).map(r=>{const out=r.a===me;return{id:out?r.b:r.a,n:vqName(out?r.b_name:r.a_name),ok:!!r.ok,out}});BB.err='';BB.off=0;BB.t=performance.now()}
 catch(e){bbErr(e)}finally{BB.busy=0;if(PN==='bb')ui.draw()}}
async function bbSearch(q){if(!bbOK())return;q=String(q||'').replace(/[,()*:"\\%_]/g,'').trim().slice(0,24);BB.q=q;BB.pg=0;if(!q){BB.res=null;ui.draw();return}BB.res='load';ui.draw();
 try{const{data,error}=await NET.sb.from('vq_stats').select('uid,name,days').ilike('name','%'+q+'%').neq('uid',NET.user.id).order('days',{ascending:false}).limit(12);
  if(error){BB.res=[];return bbErr(error)}BB.res=(data||[]).filter(r=>r&&r.uid&&r.name).map(r=>({id:r.uid,n:vqName(r.name),days:r.days||0}))}catch(e){BB.res=[];bbErr(e)}if(PN==='bb')ui.draw()}

// ---- ảnh chụp vườn
function bbSnap(){const O=BB.own||S,d={v:1,md:{farm:O.md.farm},chop:{farm:(O.chop&&O.chop.farm)||{}}};for(const k of BB_K)if(O[k]!==undefined)d[k]=O[k];
 if(O.pet&&O.pet.home)d.pet={k:O.pet.k,n:O.pet.n,home:1,love:O.pet.love};return JSON.parse(JSON.stringify(d))}
async function bbPush(force){if(!bbOK()||BB.off||BB.own)return;const now=Date.now();if(!force&&now-BB.pushT<300000)return;BB.pushT=now;
 try{const data=bbSnap();if(JSON.stringify(data).length>380000)return;const{error}=await NET.sb.from('vq_farm').upsert([{uid:NET.user.id,name:(NET.name||'').slice(0,24),data,updated_at:new Date().toISOString()}]);
  if(error&&choMissing(error))bbErr(error)}catch(e){}}
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);setTimeout(()=>bbPush(1),1500);return r}}

// ---- kiểm dữ liệu vườn bạn (dữ liệu người khác: chỉ giữ thứ game hiểu)
const bbObj=v=>v&&typeof v==='object'&&!Array.isArray(v);
function bbClean(d){if(!bbObj(d)||!bbObj(d.md)||!bbObj(d.md.farm))return null;const F=d.md.farm;if(!bbObj(F.obj))return null;
 const obj={};for(const k in F.obj){const o=F.obj[k];if(/^\d{1,2},\d{1,2}$/.test(k)&&bbObj(o)&&typeof o.k==='string')obj[k]=o}
 const soil={};if(bbObj(F.soil))for(const k in F.soil)if(/^\d{1,2},\d{1,2}$/.test(k)&&bbObj(F.soil[k]))soil[k]=F.soil[k];
 const out={md:{farm:{obj,soil}},chop:{farm:{}}};if(d.chop&&bbObj(d.chop.farm))for(const k in d.chop.farm)if(Array.isArray(d.chop.farm[k]))out.chop.farm[k]=d.chop.farm[k];
 out.bld=Array.isArray(d.bld)?d.bld.filter(b=>bbObj(b)&&BP[b.k]&&Number.isFinite(b.x)&&Number.isFinite(b.y)&&typeof b.st==='string').map(b=>{const c={...b};delete c.mv;return c}):[];
 out.coop=bbObj(d.coop)?d.coop:{ok:0,hay:0,ch:[]};if(!Array.isArray(out.coop.ch))out.coop.ch=[];
 out.ani=Array.isArray(d.ani)?d.ani.filter(bbObj).slice(0,60):[];
 out.pens=bbObj(d.pens)?{vit:Array.isArray(d.pens.vit)?d.pens.vit.filter(bbObj).slice(0,20):[],tho:Array.isArray(d.pens.tho)?d.pens.tho.filter(bbObj).slice(0,20):[]}:{vit:[],tho:[]};
 if(bbObj(d.cau))out.cau=d.cau;out.season=[0,1,2,3].includes(d.season)?d.season:S.season;out.weather=typeof d.weather==='string'&&d.weather.length<12?d.weather:'nang';
 if(bbObj(d.pet)&&PETK[d.pet.k])out.pet={k:d.pet.k,n:vqName(d.pet.n||PETK[d.pet.k].n),home:1,love:Math.max(0,Math.min(1000,+d.pet.love||0)),d:-1,fd:-1};
 return out}

// ---- đi thăm / về nhà
function bbSwap(V){S=V;rebuildFarm();try{initAni()}catch(e){}if(typeof PE!=='undefined')PE.map=''}
async function bbVisit(id,n){if(BB.own||BB.busy)return;if(G.zz){toast('Đang ngủ, không đi được.');return}BB.busy=1;let row;
 try{const{data,error}=await NET.sb.from('vq_farm').select('data,name').eq('uid',id).maybeSingle();if(error){if(choMissing(error))bbErr(error);else toast('Không tải được vườn, thử lại.');return}row=data}
 catch(e){toast('Không tải được vườn, thử lại.');return}finally{BB.busy=0}
 if(!row){toast(n+' chưa gửi ảnh vườn. Chờ bạn ấy ngủ qua một đêm nhé.');return}
 const d=bbClean(row.data);if(!d){toast('Vườn của '+n+' bị lỗi, không xem được.');return}
 const own=S,V=JSON.parse(JSON.stringify(own));V.md.farm=d.md.farm;V.chop=Object.assign({},own.chop||{},{farm:d.chop.farm});
 for(const k of BB_K){if(d[k]!==undefined)V[k]=d[k];else delete V[k]}V.pet=d.pet||null;V.map='farm';
 BB.own=own;BB.vis={id,n:vqName(row.name||n)};
 try{bbSwap(V);const door=typeof homeDoor==='function'&&homeDoor();S.px=door?door.x+.5:6.5;S.py=door?door.y+1.6:8.2;S.dir=0;if(typeof thamFree==='function')thamFree();
  render()}catch(e){console.warn(e);BB.own=null;BB.vis=null;bbSwap(own);toast('Vườn của '+n+' bị lỗi, không xem được.');return}
 ui.close();ui.fadeMap();sfx('down');bbBar();toast('Đang thăm vườn của '+BB.vis.n+'. Đi ra khỏi vườn là về.')}
function bbBack(){if(!BB.own)return;const own=BB.own;BB.own=null;BB.vis=null;bbSwap(own);bbBar();ui.fadeMap();G.place=null;if(!G.maps[S.map]){S.map='farm';S.px=6.5;S.py=8.2}initNpcs();toast('Đã về.')}
function bbBar(){let b=$('#bbv');const q=$('#hdq');if(q)q.style.visibility=BB.vis?'hidden':'';if(!BB.vis){if(b)b.remove();return}
 if(!b){b=document.createElement('div');b.id='bbv';b.style.cssText='position:fixed;top:calc(6px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);z-index:6;display:flex;gap:8px;align-items:center;background:#f4e4c8;border:2px solid #3a1e0c;padding:3px 4px 3px 10px;font:bold 13px sans-serif;color:#3a1e0c;white-space:nowrap';
  document.body.appendChild(b);b.onclick=e=>{if(e.target.closest('button')){sfx('ui');bbBack()}}}
 b.innerHTML=`<span>Vườn ${esc(BB.vis.n)}</span><button class="sb">Về nhà</button>`}

// ---- khi đang thăm: không làm gì được trên vườn bạn, giờ đứng yên, lưu vẫn là của mình
{const f=save;save=function(...a){if(BB.own){const t=S;S=BB.own;try{return f.apply(this,a)}finally{S=t}}return f.apply(this,a)}}
if(typeof clRow==='function'){const f=clRow;clRow=function(...a){if(BB.own){const t=S;S=BB.own;try{return f.apply(this,a)}finally{S=t}}return f.apply(this,a)}}
if(typeof statPush==='function'){const f=statPush;statPush=function(...a){if(BB.own){const t=S;S=BB.own;try{return f.apply(this,a)}finally{S=t}}return f.apply(this,a)}}
{const f=tickTime;tickTime=function(dt){if(BB.own)return;return f(dt)}}
{const f=sleep;sleep=function(...a){if(BB.own)bbBack();return f.apply(this,a)}}
{const f=update;update=function(dt){f(dt);if(BB.own){if(S.map!=='farm')bbBack();else{const q=$('#hdq');if(q&&q.style.visibility!=='hidden')q.style.visibility='hidden'}}}}
const bbNo=()=>{const t=performance.now();if(t-BB.say>2500){BB.say=t;toast('Vườn của '+BB.vis.n+', chỉ ngắm thôi.')}};
{const f=act;act=function(...a){if(!BB.own)return f.apply(this,a);if(G.pause)return;
 if(S.pet&&PE.map==='farm'&&Math.hypot(PE.x-S.px,PE.y-S.py)<1.6){G.fx.push({k:'heart',x:PE.x,y:PE.y-.8,t:0,d:1});sfx('chick');toast(S.pet.n+' vẫy đuôi chào khách.');return}bbNo()}}
{const f=useItem;useItem=function(...a){if(BB.own){bbNo();return}return f.apply(this,a)}}
{const f=ui.open;ui.open=function(k,...a){if(BB.own&&!BB_UI.includes(k)){toast('Về vườn mình rồi hãy làm.');return}return f.call(this,k,...a)}}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){BB.own=null;BB.vis=null;bbBar();return f.apply(this,a)}});

// ---- bảng Bạn bè
const bbOn=id=>NET.on&&NET.peers[id];
function bbPager(n){const np=Math.max(1,Math.ceil(n/4));BB.pg=Math.min(BB.pg,np-1);return np>1?`<div class="row c"><button class="sb alt" data-bpg="-1" ${BB.pg?'':'disabled'}>Trước</button><span class="dim">${BB.pg+1}/${np}</span><button class="sb alt" data-bpg="1" ${BB.pg<np-1?'':'disabled'}>Sau</button></div>`:''}
const bbRow=(n,s,btn)=>`<div class="sr"><div><b>${esc(n)}</b><small>${s}</small></div><div class="row">${btn}</div></div>`;
PANELS.bb=()=>{const T=['Bạn bè','Lời mời','Tìm bạn'],L=BB.fr||[],inc=L.filter(r=>!r.ok&&!r.out).length;
 const tabs=`<div class="tabs">${T.map((t,i)=>`<button class="${PNtab===i?'on':''}" data-tab="${i}">${t}${i===1&&inc?' ('+inc+')':''}</button>`).join('')}</div>`;
 if(!bbOK())return['Bạn bè','<p class="dim">Đăng nhập tài khoản để kết bạn, thăm vườn và dịch chuyển tới bạn bè.</p><div class="row c"><button class="sb" data-open="net">Đăng nhập</button></div>'];
 if(!BB.fr&&!BB.busy&&!BB.off)bbLoad();
 const err=BB.err?`<p class="nmsg">${esc(BB.err)}</p>`:'';let b='',R=[];
 if(PNtab===0){R=L.filter(r=>r.ok).sort((p,q)=>!!bbOn(q.id)-!!bbOn(p.id)||p.n.localeCompare(q.n));
  b=R.slice(BB.pg*4,BB.pg*4+4).map(r=>bbRow(r.n,bbOn(r.id)?bbWhere(r.id):'Vắng',`${bbOn(r.id)?`<button class="sb" data-btele="${esc(r.id)}">Tới</button>`:''}<button class="sb${bbOn(r.id)?' alt':''}" data-bvis="${esc(r.id)}">Thăm</button><button class="sb alt" data-bdel="${esc(r.id)}">Bỏ</button>`)).join('')
   ||`<p class="dim">${BB.fr?'Chưa có bạn. Vào Tìm bạn để kết bạn.':'Đang tải...'}</p>`}
 else if(PNtab===1){R=L.filter(r=>!r.ok).sort((p,q)=>p.out-q.out);
  b=R.slice(BB.pg*4,BB.pg*4+4).map(r=>r.out?bbRow(r.n,'Chờ bạn ấy nhận',`<button class="sb alt" data-bdel="${esc(r.id)}">Hủy</button>`)
   :bbRow(r.n,'Muốn kết bạn',`<button class="sb" data-bok="${esc(r.id)}">Nhận</button><button class="sb alt" data-bdel="${esc(r.id)}">Thôi</button>`)).join('')||'<p class="dim">Không có lời mời nào.</p>'}
 else{const st=id=>{const r=L.find(q=>q.id===id);return r?r.ok?'Bạn bè':r.out?'Đã mời':'Mời bạn':''};
  const src=BB.res&&BB.res!=='load'?BB.res:BB.q?[]:Object.entries(NET.peers||{}).filter(([id,P])=>P&&P.n&&!vqMuted(id)).map(([id,P])=>({id,n:P.n,on:1}));
  R=src;const form=`<div class="row c"><input id="bbq" maxlength="24" placeholder="Tên người chơi" value="${esc(BB.q)}" style="width:150px"><button class="sb" data-bfind>Tìm</button></div>`;
  b=form+(BB.res==='load'?'<p class="dim">Đang tìm...</p>':R.slice(BB.pg*4,BB.pg*4+4).map(r=>{const s=st(r.id);return bbRow(r.n,r.on?'Đang chơi':'Ngày thứ '+((r.days||0)+1),s?`<span class="dim">${s}</span>`:`<button class="sb" data-badd="${esc(r.id)}" data-bn="${esc(r.n)}">Kết bạn</button>`)}).join('')
   ||`<p class="dim">${BB.q?'Không thấy ai tên vậy.':'Gõ tên để tìm.'}</p>`)}
 return['Bạn bè',tabs+err+`<div class="cols">${b}</div>`+bbPager(R.length),1]};
$('#pn').addEventListener('click',async e=>{if(PN!=='bb')return;const t=e.target.closest('button');if(!t)return;const d=t.dataset,me=NET.user&&NET.user.id;
 if(d.tab!=null){BB.pg=0;ui.draw();if(+d.tab!==2&&performance.now()-BB.t>20000)setTimeout(bbLoad,0);return}
 if(d.bpg){BB.pg=Math.max(0,BB.pg+(+d.bpg));ui.draw();return}
 if('bfind' in d){const i=$('#bbq');bbSearch(i?i.value:'');return}
 if(!me||BB.busy)return;
 if(d.btele){const r=(BB.fr||[]).find(q=>q.id===d.btele);if(r)bbTele(r.id,r.n);return}
 if(d.bvis){const r=(BB.fr||[]).find(q=>q.id===d.bvis);if(r)bbVisit(r.id,r.n);return}
 if(d.badd){if((BB.fr||[]).filter(r=>r.out&&!r.ok).length>=20){toast('Đang chờ 20 lời mời rồi.');return}BB.busy=1;t.disabled=true;
  try{const{error}=await NET.sb.from('vq_friend').insert([{a:me,b:d.badd,a_name:(NET.name||'').slice(0,24),b_name:String(d.bn||'').slice(0,24)}]);
   if(error){if(choMissing(error))bbErr(error);else toast(/23505|duplicate/i.test((error.code||'')+error.message)?'Hai bạn đã mời nhau rồi, xem mục Lời mời.':'Không gửi được, thử lại.')}
   else{toast('Đã gửi lời mời kết bạn.');sfx('pick')}}finally{BB.busy=0}bbLoad();return}
 if(d.bok){BB.busy=1;try{const{error}=await NET.sb.from('vq_friend').update({ok:true,b_name:(NET.name||'').slice(0,24)}).eq('a',d.bok).eq('b',me);
   if(error)toast('Không nhận được, thử lại.');else{toast('Đã kết bạn!','lv');sfx('lv');bbPush(1)}}finally{BB.busy=0}bbLoad();return}
 if(d.bdel){const r=(BB.fr||[]).find(q=>q.id===d.bdel);if(!r)return;const go=async()=>{BB.busy=1;try{const{error}=await NET.sb.from('vq_friend').delete().or(`and(a.eq.${me},b.eq.${r.id}),and(a.eq.${r.id},b.eq.${me})`);
   if(error)toast('Không được, thử lại.')}finally{BB.busy=0}PNtab=r.ok?0:1;ui.open('bb',PNtab);bbLoad()};
  if(r.ok)ui.confirm('Bỏ kết bạn với '+r.n+'?',go);else go()}});
$('#pn').addEventListener('keydown',e=>{if(PN==='bb'&&e.target.id==='bbq'&&e.key==='Enter'){e.preventDefault();bbSearch(e.target.value)}});
// nút trong bảng Chơi mạng
{const f=PANELS.net;PANELS.net=()=>{const r=f();if(NET.user){const bt='<button class="sb" data-open="bb">Bạn bè</button>',k='<button class="sb" data-open="cho">';r[1]=r[1].includes(k)?r[1].replace(k,bt+k):r[1]+'<div class="row c">'+bt+'</div>'}return r}}
{const f=ui.open;ui.open=function(k,...a){if(k==='bb'){BB.err='';if(performance.now()-BB.t>20000)setTimeout(bbLoad,0);bbPush()}return f.call(this,k,...a)}}

// ---- dịch chuyển tới bạn bè đang chơi
const BB_MAPN={hoang:'Miền Hoang',lang:'Làng',nha:'Ở nhà'};
function bbWhere(id){const P=NET.peers[id];if(!P)return'Vắng';const m=P.map||'';return'Đang ở '+(BB_MAPN[m]||(/^r_/.test(m)?'trong nhà làng':m.startsWith('lau|')?'nhà riêng':'Vườn'))}
function bbTele(id,n){const P=NET.on&&NET.peers[id];if(!P){toast(n+' đang vắng.');return}if(BB.own){toast('Về vườn mình trước đã.');return}
 if(G.zz||G.fish){toast('Đang bận, chưa đi được.');return}const mp=P.map||'';
 if(mp==='nha'||!mp){ui.confirm(n+' đang ở vườn nhà. Sang thăm vườn?',()=>bbVisit(id,n));return}
 ui.close();const x=P.x+.7,y=P.y+.2;
 if(mp==='hoang'){if(typeof wGo==='function')wGo(x,y,P.dir|0)}
 else if(/^r_/.test(mp)){if(typeof roomMap==='function')roomMap(mp.slice(2));if(!G.maps[mp]){toast('Chỗ này chưa tới được.');return}goMap(mp,x,y)}
 else if(mp==='lang'||mp.startsWith('lau|')){goMap(mp,x,y)}
 else{toast('Chỗ này chưa tới được.');return}
 setTimeout(()=>{const m=curMap();if(m&&typeof ketFree==='function'){const q=ketFree(m,S.px,S.py);if(q){S.px=q[0];S.py=q[1]}}if(typeof netPos==='function')netPos(1)},60);
 sfx('down');toast('Đã tới chỗ '+n+'.')}
// ---- nút Bạn bè trên thanh trên cùng
UIICON.banbe=x=>{P(x,5,10,10,10,'#f0c8a0');P(x,5,8,10,4,'#4a2a18');P(x,7,14,2,2,'#2a1a10');P(x,11,14,2,2,'#2a1a10');P(x,3,21,14,8,'#4a9ae8');
 P(x,17,8,10,10,'#e8b888');P(x,17,6,10,4,'#a8502a');P(x,19,12,2,2,'#2a1a10');P(x,23,12,2,2,'#2a1a10');P(x,15,19,14,10,'#e8504a');P(x,13,23,6,3,'#f0c8a0')};
{const f=buildHud;buildHud=function(){f();const h=$('#hbtn');if(h&&!h.querySelector('[data-o="bb"]')){const n=h.querySelector('[data-o="chat"]');const html=`<button class="wb" data-o="bb" title="Bạn bè">${img('banbe')}</button>`;if(n)n.insertAdjacentHTML('afterend',html);else h.insertAdjacentHTML('beforeend',html)}}}
