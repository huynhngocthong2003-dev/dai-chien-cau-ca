'use strict';
// ================= XÓM MỚI: NHÀ NGƯỜI CHƠI TRONG LÀNG (cần chạy sql/vuonque_xom.sql) =================
// Đường đất phía bắc Làng Sen Hạ dẫn lên Xóm Mới: 8 lô đất, mỗi người chơi (đã đăng nhập) có một nhà.
// Ghé nhà người khác: xem vườn, tưới cây giúp, bắt sâu (được mồi câu), dùng cầu cá tra, câu cá ở ao, mua hàng họ bày ở chợ.
// Sâu: mỗi sáng có thể bám vào vài cây trong vườn nhà, cây có sâu không lớn tới khi bắt đi.
const XLOT=[[33,13],[20,13],[11,13],[2,13],[33,2],[20,2],[11,2],[2,2]];
const XM={lots:[],t:0,pushT:0,busy:0,off:0,err:'',sel:0,shop:{},caught:new Set(),gave:new Set(),loaded:0};
const xomOK=()=>typeof NET!=='undefined'&&NET.sb&&NET.user&&!XM.off;
function xomErr(e){if(typeof choMissing==='function'&&choMissing(e)){XM.off=1;XM.err='Xóm chưa mở: chủ game cần chạy file sql/vuonque_xom.sql trong Supabase.'}
 else{const m=((e&&(e.message||e.code))||'lỗi mạng')+'';XM.err='Không tải được xóm: '+m.slice(0,80);if(S&&S.map==='xom'&&!XM.errT){XM.errT=1;toast(XM.err)}}}
const xDay=()=>new Date().toISOString().slice(0,10);

// ---- đường lên xóm trong làng
{const f=genLang;genLang=function(){const m=f();rect(m,LX(30),0,LX(31),10,'D');for(let y=0;y<=10;y++)for(const x of[LX(30),LX(31)]){delete m.deco[key(x,y)]}
 for(const[x,y]of[[29,5],[32,4]].map(LP))if(m.get(x,y)==='A')m.set(x,y,'G');return m}}
function genXom(){const m=mkMap('xom',44,25),r=rng(512);
 rect(m,0,0,43,1,'T');rect(m,0,0,1,24,'T');rect(m,42,0,43,24,'T');rect(m,0,24,43,24,'T');
 rect(m,2,11,41,12,'D');rect(m,30,12,31,24,'D');
 XLOT.forEach(([x,y],i)=>{const b=addB(m,i%2?'nhago':'nhanho',x,y,'xnha');m.spots[m.spots.length-1].lot=i;b.lot=i;
  rect(m,x+5,y+4,x+7,y+6,'W');if(y<11)rect(m,x+1,y+3,x+1,10,'D')});
 m.exits=[];m.places={};m.farmable=()=>false;
 for(const x of[6,15,24,36])deco(m,x,10,'den');for(const x of[9,18,28,40])deco(m,x,13,'den');
 XLOT.forEach(([x,y])=>{deco(m,x+4,y+1,'hoa',x+y);deco(m,x+7,y+2,'bush',x*y);deco(m,x+4,y+7,'hoa',x);deco(m,x+6,y+8,'hoa',y)});
 return m}
function ensureXom(){if(!G.maps)return;if(!G.maps.xom){G.maps.xom=genXom();xomFill()}const L=G.maps.lang;if(L)for(let y=0;y<=10;y++)for(const x of[LX(30),LX(31)]){const k=key(x,y);if(L.obj[k]&&L.obj[k].k!=='crop')delete L.obj[k]}}
if(typeof CAU_MAPS!=='undefined')CAU_MAPS.push('xom');
if(typeof BB_MAPN!=='undefined')BB_MAPN.xom='Xóm Mới';

// ---- sâu trong vườn nhà
function bugCount(){const F=G.maps.farm;let n=0;for(const k in F.obj)if(F.obj[k].bug)n++;return n}
{const f=sleep;sleep=function(...a){const F=G.maps&&G.maps.farm,d0=S.days,keep=[];
 if(F)for(const k in F.obj){const o=F.obj[k];if(o.k==='crop'&&o.bug)keep.push([k,o,o.c.d,o.c.ripe])}
 const r=f.apply(this,a);
 try{if(F){for(const[k,o,d,rp]of keep)if(F.obj[k]===o){o.c.d=d;o.c.ripe=rp}
  if(S.days!==d0){let n=bugCount(),add=0;const L=Object.keys(F.obj).filter(k=>{const o=F.obj[k];return o.k==='crop'&&!o.c.ripe&&!o.bug});
   const nTM=L.filter(k=>tmOff(F.obj[k])).length,cap=3+Math.ceil(nTM/2);for(const k of L){if(n>=cap)break;if(Math.random()<(tmOff(F.obj[k])?.3:.06)){F.obj[k].bug=1;n++;add++}}
   if(add&&S.summary&&S.summary.notes)S.summary.notes.push('Sâu bám '+add+' cây ngoài vườn. Bắt đi kẻo cây không lớn.')}}
  XM.pushT=0}catch(e){}
 return r}}
function catchBug(m,tx,ty,o){delete o.bug;sfx('pick');pop(tx,ty,'#7fd36a');const got=addItem('moi',1);
 toast('Bắt được con sâu'+(got?' (+1 Mồi câu)':''));S.st.bat=(S.st.bat||0)+1}

// ---- bản chụp nhà mình gửi lên
function xomSnap(){const F=G.maps.farm,L=[];
 for(const k in F.obj){const o=F.obj[k];if(o.k==='crop'&&CROPS[o.c.k])L.push([k,o])}
 const h=k=>{let v=0;for(const c of k)v=v*31+c.charCodeAt(0)|0;return v};
 L.sort((a,b)=>(b[1].bug?1:0)-(a[1].bug?1:0)||h(a[0])-h(b[0]));
 const crops=L.slice(0,8).map(([k,o])=>{const s=F.soil[k];return[k,o.c.k,o.c.d|0,o.c.ripe?1:0,s&&s.wet?1:0,o.bug?1:0]});
 let cau=0;for(const k in F.obj)if(F.obj[k].k==='cauca'){cau=1;break}
 return{look:S.look,crops,cau,nv:(S.days|0)+1,gi:xBeds()}}
function xBeds(){let n=0;for(const k in S.md||{}){const O=S.md[k]&&S.md[k].obj;if(O)for(const q in O)if(O[q]&&O[q].k==='giuong')n++}return Math.min(20,n)}
async function xomPush(){if(!xomOK())return;XM.pushT=performance.now();
 const{error}=await NET.sb.from('vq_nha').upsert([{uid:NET.user.id,name:(NET.name||S.name||'').slice(0,24),d:xomSnap(),updated_at:new Date().toISOString()}]);if(error)xomErr(error)}
// lời giúp của khách: tưới vườn, bắt sâu
async function xomHelps(){if(!xomOK())return;const{data,error}=await NET.sb.from('vq_giup').select('id,by_name,kind,k').eq('owner',NET.user.id).limit(200);if(error)return xomErr(error);
 if(!data||!data.length)return;const F=G.maps.farm,who=new Set();let tuoi=0,bo=0;
 for(const r of data){who.add(vqName(r.by_name||'?'));if(r.kind==='tuoi'){tuoi=1}else if(r.kind==='bo'){const o=F.obj[r.k];if(o&&o.bug){delete o.bug;bo++}}}
 if(tuoi)for(const k in F.soil){if(F.obj[k]&&F.obj[k].k==='crop')F.soil[k].wet=1}
 await NET.sb.from('vq_giup').delete().in('id',data.map(r=>r.id));
 const n=[...who].slice(0,3).join(', ');if(tuoi||bo){toast(n+' ghé '+(tuoi?'tưới vườn':'')+(tuoi&&bo?', ':'')+(bo?'bắt '+bo+' con sâu':'')+' giúp bạn.','lv');save()}}
const XLOOK0={skin:'#e8b896',hair:'#2a2420',shirt:'#5a8a5a',pants:'#3a3430'};
// thiếu trường nào thì lấy mặc định (rồi tới ngoại hình máy này) để vẽ không hỏng
const xLook=L=>{const o=Object.assign({},(typeof S!=='undefined'&&S&&S.look)||{},XLOOK0);if(!L||typeof L!=='object')return o;
 for(const k of Object.keys(L).slice(0,24)){if(!/^[a-z0-9_]{1,12}$/i.test(k))continue;const v=L[k];
  if(typeof v==='string'&&/^(#[0-9a-f]{3,8}|[a-z0-9_]{1,16})$/i.test(v))o[k]=v;else if(typeof v==='number'&&isFinite(v)&&Math.abs(v)<100)o[k]=v;else if(typeof v==='boolean')o[k]=v}return o};
async function xomLoad(){if(!xomOK()||XM.busy)return;XM.busy=1;
 try{await xomHelps();await xomPush();if(XM.off)return;
  const{data,error}=await NET.sb.from('vq_nha').select('uid,name,d,updated_at').order('updated_at',{ascending:false}).limit(24);if(error)return xomErr(error);
  const g=await NET.sb.from('vq_giup').select('owner,kind,k').eq('by',NET.user.id).eq('day',xDay()).limit(200);
  XM.caught=new Set();XM.gave=new Set();for(const r of g.data||[]){if(r.kind==='bo')XM.caught.add(r.owner+'|'+r.k);else XM.gave.add(r.owner)}
  const me=NET.user.id,mine=(data||[]).find(r=>r.uid===me),oth=(data||[]).filter(r=>r.uid!==me&&!(typeof vqMuted==='function'&&vqMuted(r.uid))).slice(0,7);
  XM.lots=[mine||{uid:me,name:NET.name,d:xomSnap(),updated_at:new Date().toISOString()}].concat(oth).map(r=>{const d=r.d&&typeof r.d==='object'?r.d:{};
   return{uid:r.uid,n:vqName(r.name||'?'),look:xLook(d.look),cau:!!d.cau,nv:+d.nv||1,gi:Math.max(0,Math.min(20,d.gi|0)),upd:Date.parse(r.updated_at)||0,
    crops:(Array.isArray(d.crops)?d.crops:[]).slice(0,8).filter(c=>Array.isArray(c)&&typeof c[0]==='string'&&/^\d{1,3},\d{1,3}$/.test(c[0])&&CROPS[c[1]])}});
  const first=!XM.loaded;XM.loaded=1;XM.err='';XM.errT=0;XM.nOth=oth.length;xomFill();
  if(first&&S.map==='xom')toast(oth.length?'Xóm Mới có '+oth.length+' nhà hàng xóm.':'Xóm chưa có hàng xóm. Người khác cần đăng nhập ở nút Mạng thì nhà họ mới hiện ở đây.')}catch(e){}finally{XM.busy=0;XM.t=performance.now()}}
// dựng lô đất theo dữ liệu
function xomFill(){const m=G.maps&&G.maps.xom;if(!m)return;
 XLOT.forEach(([x,y],i)=>{for(let j=0;j<8;j++){const k=key(x+(j%4),y+5+(j/4|0));delete m.obj[k];delete m.soil[k]}delete m.obj[key(x+5,y+4)];
  const H=XM.lots[i];if(!H)return;
  H.crops.forEach((c,j)=>{const k=key(x+(j%4),y+5+(j/4|0)),C=CROPS[c[1]];m.soil[k]={wet:c[4]?1:0};
   m.obj[k]={k:'crop',c:{k:c[1],d:Math.max(0,Math.min(C.days,c[2]|0)),ripe:c[3]?1:0},xk:c[0],lot:i,bug:c[5]&&!XM.caught.has(H.uid+'|'+c[0])?1:0}});
  if(H.cau)m.obj[key(x+5,y+4)]={k:'cauca',pl:1}})}
const xLotAt=(tx,ty)=>XLOT.findIndex(([x,y])=>tx>=x&&tx<x+8&&ty>=y&&ty<y+9);
async function xomGive(i,kind,k){const H=XM.lots[i];if(!H||!xomOK()||H.uid===NET.user.id)return false;
 const{error}=await NET.sb.from('vq_giup').insert([{owner:H.uid,by_name:(NET.name||'').slice(0,24),kind,k:k||''}]);if(error){xomErr(error);return!!/23505|duplicate/.test((error.code||'')+(error.message||''))}return true}

// ---- đi lại làng <-> xóm, đồng bộ định kỳ
{const f=update;update=function(dt){f(dt);if(mode!=='play'||!S||G.pause)return;try{
 if(S.map==='lang'&&S.py<.6&&S.px>=LX(30)&&S.px<LX(30)+2){ensureXom();goMap('xom',S.px-LX(30)+30,23.9);S.dir=1;XM.t=0;
  if(!NET.user)toast('Đăng nhập ở nút Mạng để thấy nhà hàng xóm.');else if(XM.off)toast(XM.err)}
 else if(S.map==='xom'&&S.py>24.4&&S.px>=30&&S.px<32){goMap('lang',S.px-30+LX(30),.9);S.dir=0}
 if(S.map==='xom'){ensureXom();if(xomOK()&&(!XM.t||performance.now()-XM.t>60000))xomLoad()}
 else if(xomOK()&&performance.now()-XM.pushT>180000&&!document.hidden){XM.pushT=performance.now();xomHelps().then(xomPush).catch(()=>{})}}catch(e){}}}
['loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(r!==false){XM.lots=[];XM.pushT=0;if(G.maps)delete G.maps.xom;ensureXom()}return r}});
{const f=newGame;newGame=function(...a){const r=f.apply(this,a);XM.lots=[];XM.pushT=0;if(G.maps)delete G.maps.xom;ensureXom();return r}}
{const f=goMap;goMap=function(id,...a){if(id==='xom')ensureXom();return f(id,...a)}}

// ---- hành động: bắt sâu, không hái/cuốc vườn người khác, tưới giúp
{const f=act;act=function(){if(G.fish||G.pause||G.place||mode!=='play')return f();const m=curMap();if(!m||(m.id!=='farm'&&m.id!=='xom'))return f();
 const[tx,ty]=frontTile(),o=m.obj[key(tx,ty)];
 if(o&&o.k==='crop'&&o.bug){if(m.id==='xom'){const i=o.lot,H=XM.lots[i];if(H&&NET.user&&H.uid===NET.user.id){toast('Sâu vườn nhà: về vườn mà bắt.');return}
   catchBug(m,tx,ty,o);if(H){XM.caught.add(H.uid+'|'+o.xk);xomGive(i,'bo',o.xk).then(ok=>{if(ok)toast('Đã bắt sâu giúp '+H.n+'.')})}return}
  catchBug(m,tx,ty,o);return}
 return f()}}
{const f=harvest;harvest=function(m,tx,ty,o){if(m&&m.id==='xom'){const H=XM.lots[o&&o.lot];toast('Vườn của '+(H?H.n:'hàng xóm')+', không hái được.');return}return f.apply(this,arguments)}}
{const f=useItem;useItem=function(it,m,tx,ty,o){if(!m||m.id!=='xom')return f.apply(this,arguments);const I=ITEMS[it.id]||{};
 if(it.id==='cau'||I.e||it.id==='suong')return f.apply(this,arguments);
 if(it.id!=='binh'){G.swing=.28;toast('Đây là đất nhà người khác.');return}
 const i=xLotAt(tx,ty),H=XM.lots[i],dry=Object.keys(m.soil).filter(k=>!m.soil[k].wet);const r=f.apply(this,arguments);
 if(H&&NET.user&&H.uid!==NET.user.id&&dry.some(k=>m.soil[k].wet)&&!XM.gave.has(H.uid)){XM.gave.add(H.uid);xomGive(i,'tuoi').then(ok=>{if(ok){toast('Đã tưới vườn giúp '+H.n+'.','lv');gainXp&&gainXp('farm',5)}})}
 return r}}
{const f=useSpot;useSpot=function(sp){if(sp&&sp.k==='xnha'){XM.sel=sp.lot;XM.shop[sp.lot]=null;ui.open('xnha');xomShop(sp.lot);return}return f.apply(this,arguments)}}

// ---- bảng nhà: hàng họ bày ở chợ, mua
async function xomShop(i){const H=XM.lots[i];if(!H||!xomOK()||H.uid===NET.user.id)return;
 const{data,error}=await NET.sb.from('vq_market').select('*').eq('seller',H.uid).is('buyer',null).order('created_at',{ascending:false}).limit(8);
 XM.shop[i]=error?[]:(data||[]).filter(r=>ITEMS[r.item]);if(PN==='xnha'&&XM.sel===i)ui.draw()}
const xAgo=t=>{const s=(Date.now()-t)/1000;return s<360?'đang chơi':s<3600?(s/60|0)+' phút trước':s<86400?(s/3600|0)+' giờ trước':(s/86400|0)+' ngày trước'};
PANELS.xnha=()=>{const i=XM.sel,H=XM.lots[i];
 if(!H)return['Đất trống',`<p class="dim">${NET.user?(XM.err?esc(XM.err):'Chưa có ai dọn tới. Người chơi khác đăng nhập ở nút Mạng thì nhà họ hiện ở đây.'):'Đăng nhập ở nút Mạng để thấy nhà hàng xóm.'}</p>`];
 const me=NET.user&&H.uid===NET.user.id,bug=H.crops.filter(c=>c[5]&&!XM.caught.has(H.uid+'|'+c[0])).length,dry=H.crops.filter(c=>!c[4]).length;
 const info=`<p class="dim">${me?'Nhà bạn':xAgo(H.upd)} · ngày thứ ${H.nv} ở làng · vườn ${H.crops.length} luống${bug?' · '+bug+' con sâu':''}${dry?' · '+dry+' luống khô':''}${H.cau?' · có cầu cá tra':''}</p>`;
 if(me)return['Nhà '+H.n,info+`<p class="dim">Hàng bạn bày ở Chợ (mục Trong làng) hiện ở đây cho hàng xóm ghé mua.</p><div class="row c"><button class="sb" data-open="cho">Chợ</button></div>`];
 const fr=typeof BB!=='undefined'&&(BB.fr||[]).some(r=>r.id===H.uid&&r.ok),hh=hour(),dem=hh>=18||hh<2,ke=fr&&dem&&H.gi>=2;
 const keRow=`<div class="row c"><button class="sb alt" data-xke ${ke?'':'disabled'}>Ngủ ké</button><span class="dim">${!fr?'Chỉ ngủ ké được nhà bạn bè.':H.gi<2?'Nhà có '+H.gi+' giường, không dư chỗ.':!dem?'Từ 18:00 mới xin ngủ ké được.':'Nhà có '+H.gi+' giường, còn chỗ cho bạn.'}</span></div>`;
 const L=XM.shop[i];const rows=(L||[]).slice(0,6).map(r=>`<div class="rc">${img(r.item)}<div><b>${esc(ITEMS[r.item].n)}${r.n>1?' ×'+r.n:''}</b><small>${fmt(r.price)}đ</small></div><button class="sb" data-xbuy="${r.id}" ${S.gold<r.price?'disabled':''}>Mua</button></div>`).join('');
 return['Nhà '+H.n,info+keRow+`<div class="cols ck">${rows||'<p class="dim">'+(L?H.n+' chưa bày món nào.':'Đang xem hàng...')+'</p>'}</div>`,1]};
$('#pn').addEventListener('click',e=>{if(PN!=='xnha'||!e.target.closest('[data-xke]'))return;const H=XM.lots[XM.sel];if(!H)return;const sp=G.maps.xom&&G.maps.xom.spots.find(q=>q.k==='xnha'&&q.lot===XM.sel);
 G.keNha={n:H.n,x:sp?sp.x+.5:31,y:sp?sp.y+.8:22};ui.close();toast('Bạn ngủ ké nhà '+H.n+'.');sfx('ui');sleep(0)});
{const f=sleep;sleep=function(...a){const k=G.keNha;G.keNha=null;const r=f.apply(this,a);if(k){try{ensureXom();S.map='xom';S.px=k.x;S.py=k.y;S.dir=0;if(S.summary)S.summary.notes.push('Ngủ ké nhà '+k.n+', sáng dậy ở Xóm Mới.')}catch(e){}}return r}}
$('#pn').addEventListener('click',async e=>{if(PN!=='xnha')return;const t=e.target.closest('[data-xbuy]');if(!t||XM.busy)return;const i=XM.sel,L=XM.shop[i]||[],r=L.find(q=>String(q.id)===t.dataset.xbuy);if(!r||S.gold<r.price)return;
 if(!S.inv.some(s=>!s||s.id===r.item)){toast('Túi đầy rồi.');return}
 XM.busy=1;t.disabled=true;try{const{error}=await NET.sb.rpc('vq_buy',{p_id:r.id,p_name:(NET.name||'').slice(0,24)});
  if(error)toast(/het_hang/.test(error.message||'')?'Món này vừa có người mua mất rồi.':'Không mua được, thử lại.');
  else{S.gold-=r.price;addItem(r.item,r.n);toast('Đã mua '+ITEMS[r.item].n+(r.n>1?' ×'+r.n:''));sfx('coin');save()}
  XM.shop[i]=L.filter(q=>q!==r)}finally{XM.busy=0;ui.draw()}});

// ---- vẽ: sâu trên cây, tên nhà, chủ nhà đang chơi, bảng chỉ đường
function drawBug(x,tx,ty){const w=Math.sin(G.t*5+tx*3+ty)*1.5,X=tx*16+5+w,Y=ty*16+5;
 x.fillStyle='#2a4a12';x.fillRect(X-1,Y-1,9,4);x.fillStyle='#8ad84a';for(let i=0;i<4;i++)x.fillRect(X+i*2,Y+(i%2?0:-1)+((G.t*6|0)%2&&i%2?-1:0),2,2);x.fillStyle='#e8402a';x.fillRect(X+6,Y-1,2,2)}
function xLabel(x,t,cx,Y,bg){x.save();x.font='bold 5px sans-serif';x.textAlign='left';x.textBaseline='alphabetic';const w=Math.ceil(x.measureText(t).width)+6,X=Math.round(cx-w/2);
 x.fillStyle='#2a1a10';x.fillRect(X-1,Y-1,w+2,9);x.fillStyle=bg||'#f4e4b8';x.fillRect(X,Y,w,7);x.fillStyle='#2a1a10';x.fillText(t,X+3,Y+5.5);x.restore()}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);try{
 if(m.id==='farm'||m.id==='xom')for(const k in m.obj){const o=m.obj[k];if(o&&o.bug&&o.k==='crop'){const[x0,y0]=k.split(',').map(Number);D.push([y0+.95,9,x=>drawBug(x,x0,y0)])}}
 if(m.id==='lang')D.push([2.9,9,x=>{const X=LX(29)*16+4,Y=2*16;x.fillStyle='#6a4424';x.fillRect(X+3,Y+4,2,12);x.fillStyle='#8a5a2c';x.fillRect(X-8,Y-2,26,9);x.fillStyle='#5a3a1c';x.fillRect(X-8,Y+6,26,1);
  x.save();x.font='bold 5px sans-serif';x.textAlign='center';x.fillStyle='#fff0c8';x.fillText('Xóm Mới',X+5,Y+4.5);x.restore()}]);
 if(m.id==='xom')XLOT.forEach(([lx,ly],i)=>{const H=XM.lots[i];
  if(!H){D.push([ly+3.2,9,x=>{const X=(lx+1)*16+8,Y=(ly+3)*16+2;x.fillStyle='#6a4424';x.fillRect(X+2,Y+3,2,10);x.fillStyle='#a87a44';x.fillRect(X-8,Y-2,22,8);
   x.save();x.font='bold 4px sans-serif';x.textAlign='center';x.fillStyle='#2a1a10';x.fillText('Đất trống',X+3,Y+3.5);x.restore()}]);return}
  const me=NET.user&&H.uid===NET.user.id;D.push([ly+3.95,9,x=>xLabel(x,me?'Nhà bạn':H.n,(lx+2)*16,(ly-2)*16+8,me?'#cfe8b0':null)]);
  if(!me&&Date.now()-H.upd<360000)D.push([ly+3.9,9,x=>{drawPerson(x,(lx+2.6)*16,(ly+3.8)*16,H.look,0,0,0)}])})}catch(e){}}}
// ---- bản lưu cũ (làng nhỏ 44x30): dời đồ trong làng và chỗ đứng sang làng rộng
{const f=loadGame;loadGame=function(...a){const r=f.apply(this,a);try{if(r!==false&&S&&S.langV!==2){S.langV=2;const L=G.maps.lang;
 for(const src of[L.obj,L.soil]){const ks=Object.keys(src),tmp={};for(const k of ks){const[x,y]=k.split(',').map(Number);tmp[key(LX(x),LY(y))]=src[k];delete src[k]}
  for(const k in tmp){const[x,y]=k.split(',').map(Number);if(!solidAt(L,x,y)&&L.get(x,y)!=='D'&&L.get(x,y)!=='P')src[k]=tmp[k]}}
 if(S.map==='lang'){S.px=LX(Math.floor(S.px))+(S.px%1);S.py=LY(Math.floor(S.py))+(S.py%1);if(blocked(L,S.px,S.py)){S.px=2.5;S.py=14.6}}save()}}catch(e){console.warn(e)}return r}}
