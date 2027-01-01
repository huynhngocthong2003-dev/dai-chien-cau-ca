'use strict';
// ================= THẾ GIỚI CHUNG: MIỀN HOANG NHIỀU NGƯỜI CHƠI =================
// Máy chủ Supabase, chỉ dùng khóa CÔNG KHAI (publishable/anon). Quyền sửa đất được máy chủ kiểm bằng RLS (xem sql/vuonque_online.sql).
// Mọi người cùng một hạt giống địa hình; chỉ những ô bị đổi mới gửi lên bảng vq_edits.
const NET_CFG={url:'https://iqkooicoswwxcdooxzty.supabase.co',key:'sb_publishable_kv7uLBazyDa0wy4kUtFhEQ_NdE_tAl3'};
const NET_SEED=271828,NET_GROW=15*60000;// 1 ngày cây = 15 phút thật
const NET={sb:null,user:null,name:'',on:0,ch:null,peers:{},dirty:new Set(),want:new Set(),claims:{},chat:[],msg:'',busy:0,online:0,lastPos:'',posT:0,hbT:0,ready:0};
function netLoad(){if(NET.sb)return Promise.resolve(NET.sb);return NET.ld||(NET.ld=new Promise(res=>{const go=()=>{try{NET.sb=window.supabase.createClient(NET_CFG.url,NET_CFG.key,{auth:{persistSession:true,autoRefreshToken:true,storageKey:'vq_auth'}});
  NET.sb.auth.onAuthStateChange((ev,ses)=>{NET.user=ses&&ses.user||null;NET.name=NET.user?(NET.user.user_metadata&&(NET.user.user_metadata.display_name||NET.user.user_metadata.name))||(S&&S.name)||'Người chơi':'';if(PN==='net')ui.draw()});res(NET.sb)}catch(e){NET.ld=null;res(null)}};
 if(window.supabase&&window.supabase.createClient)return go();const s=document.createElement('script');s.src='js/vendor-supabase.js';s.onload=go;s.onerror=()=>{NET.ld=null;res(null)};document.head.appendChild(s)}))}
// tự kết nối lại nếu đã từng đăng nhập trên máy này
try{if(localStorage.getItem('vq_auth'))netLoad().then(sb=>sb&&sb.auth.getSession().then(({data})=>{NET.user=data&&data.session&&data.session.user||null;if(NET.user)NET.name=(NET.user.user_metadata&&NET.user.user_metadata.display_name)||NET.name}))}catch(e){}

// ---- vào / rời thế giới chung (giữ riêng Miền Hoang của bạn khi chơi một mình)
function netSwapWorld(on){if(on){S.wildSolo=S.wild;S.wild=S.wildNet||{seed:NET_SEED,ch:{},seen:{},way:[],found:0,far:0,tents:[],intro:1};S.wild.seed=NET_SEED;S.wild.ch={};S.netIn=1}
 else{S.wildNet=S.wild;S.wildNet.ch={};S.wild=S.wildSolo||S.wild;delete S.wildSolo;S.netIn=0}NET.on=on?1:0;NET.noperm=0;WC.clear();NET.dirty.clear();NET.want.clear();G.maps.hoang=mkWild()}
async function netEnter(){if(!NET.user){toast('Đăng nhập trước đã.');return}if(NET.on)return;netSwapWorld(1);netSub();ui.close();wGo(WO+.5,WO+2.3,0);toast('Vào Thế giới chung. Cẩn thận: ai cũng thấy bạn!','lv')}
function netLeave(){if(!NET.on)return;const inW=S.map==='hoang';netSwapWorld(0);if(NET.ch){NET.sb.removeChannel(NET.ch);NET.ch=null}NET.peers={};if(inW){goMap('farm',19,28.4);S.dir=1}toast('Đã rời Thế giới chung.')}
['loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S&&r!==false&&S.netIn){S.wildNet=S.wild;S.wildNet.ch={};S.wild=S.wildSolo||S.wild;delete S.wildSolo;S.netIn=0;WC.clear();G.maps.hoang=mkWild();if(S.map==='hoang'){S.map='farm';S.px=19;S.py=28.4}}return r}});
{const f=showTitle;showTitle=function(...a){if(NET.on)netLeave();return f.apply(this,a)}}

// ---- đồng bộ ô đất
const netRep=function(k,v){if(k&&k[0]==='_')return undefined;if(this&&this.t0!==undefined&&(k==='d'||k==='ripe'))return undefined;if(k==='wet')return undefined;return v};
function netState(C,i){const x=C.cx*16+(i&15),y=C.cy*16+(i>>4),k=x+','+y;return JSON.stringify({t:C.tm[i]===undefined?null:C.tm[i],o:C.o[k]===undefined?null:C.o[k],s:C.s[k]===undefined?null:C.s[k]},netRep)}
{const f=wDirty;wDirty=function(C){if(!NET.on)return f(C);C.saved=1;NET.dirty.add(C.k)}}
{const f=wChunk;wChunk=function(cx,cy){const k=cx+','+cy,had=WC.has(k);const C=f(cx,cy);if(!had&&NET.on){C.base=C.t.slice();C.ld=0;C.snap=null;NET.want.add(k)}return C}}
function netApply(C,r){const i=(r.y&15)*16+(r.x&15),k=r.x+','+r.y,d=r.d||{};
 if(d.t!=null){C.t[i]=d.t;C.tm[i]=d.t}else{delete C.tm[i];C.t[i]=C.base?C.base[i]:C.t[i]}
 if(d.o!=null){C.o[k]=d.o;delete C.d[k]}else delete C.o[k];if(d.s!=null)C.s[k]=d.s;else delete C.s[k];if(d.t!=null)delete C.d[k];
 if(C.snap)C.snap[i]=netState(C,i)}
// đi tới đâu tải tới đó: vùng gần nhân vật tải trước
const netNear=()=>{const px=Math.floor(S.px)>>4,py=Math.floor(S.py)>>4;return k=>{const[a,b]=k.split(',').map(Number);return Math.max(Math.abs(a-px),Math.abs(b-py))}};
const netPerm=e=>/42501|permission denied/i.test((e&&((e.code||'')+' '+(e.message||'')))||'');
function netLocal(keys){for(const k of keys){NET.want.delete(k);const C=WC.get(k);if(C&&!C.ld){C.snap=new Array(256);for(let i=0;i<256;i++)C.snap[i]=netState(C,i);C.ld=1}}}
async function netFetch(){if(!NET.on||!NET.sb||!NET.want.size||NET.fetching)return;const dist=netNear();const keys=[...NET.want].sort((a,b)=>dist(a)-dist(b)).slice(0,6);
 if(NET.noperm)return netLocal(keys);NET.fetching=1;
 try{const[a,b]=await Promise.all([NET.sb.from('vq_edits').select('x,y,d').in('ck',keys).limit(5000),NET.sb.from('vq_claims').select('ck,owner,name').in('ck',keys)]);
  if(a.error||b.error)throw a.error||b.error;for(const k of keys)NET.want.delete(k);
  for(const c of b.data||[])NET.claims[c.ck]=c;for(const k of keys){if(!NET.claims[k])delete NET.claims[k]}
  const by={};for(const r of a.data||[]){const ck=(r.x>>4)+','+(r.y>>4);(by[ck]=by[ck]||[]).push(r)}
  for(const k of keys){const C=WC.get(k);if(!C)continue;for(const r of by[k]||[])netApply(C,r);C.snap=new Array(256);for(let i=0;i<256;i++)C.snap[i]=netState(C,i);C.ld=1}}
 catch(e){NET.err=(e&&e.message)||'lỗi mạng';if(netPerm(e)){NET.noperm=1;netLocal(keys);toast('Máy chủ chưa mở quyền: đất sửa tạm giữ trên máy này.')}}NET.fetching=0}
async function netPush(){if(!NET.on||!NET.sb||!NET.user||!NET.dirty.size||NET.pushing||NET.noperm)return;const rows=[],mine=NET.user.id;
 for(const ck of NET.dirty){const C=WC.get(ck);if(!C||!C.ld||!C.snap)continue;NET.dirty.delete(ck);for(let i=0;i<256;i++){const s=netState(C,i);if(s!==C.snap[i]){C.snap[i]=s;rows.push({x:C.cx*16+(i&15),y:C.cy*16+(i>>4),ck,d:JSON.parse(s),by:mine})}}}
 if(!rows.length)return;NET.pushing=1;try{const{error}=await NET.sb.from('vq_edits').upsert(rows);if(error){toast('Máy chủ từ chối: đất này có chủ.');for(const r of rows){const C=WC.get(r.ck);if(C){C.ld=0;NET.want.add(r.ck)}}}}catch(e){toast('Mất mạng, sẽ thử lại.');for(const r of rows)NET.dirty.add(r.ck)}NET.pushing=0}

// ---- kênh thời gian thực: ô đất, đất có chủ, vị trí người chơi, trò chuyện
function netSub(){if(NET.ch||!NET.sb)return;const uid=NET.user.id;
 NET.ch=NET.sb.channel('vq_world',{config:{broadcast:{self:false},presence:{key:uid}}})
 .on('postgres_changes',{event:'*',schema:'public',table:'vq_edits'},p=>{const r=p.new;if(!r||r.x==null)return;const C=WC.get((r.x>>4)+','+(r.y>>4));if(!C||!C.ld)return;
   const i=(r.y&15)*16+(r.x&15);if(C.snap&&C.snap[i]===JSON.stringify(r.d))return;netApply(C,r)})
 .on('postgres_changes',{event:'*',schema:'public',table:'vq_claims'},p=>{if(p.eventType==='DELETE'){const o=p.old||{};if(o.ck)delete NET.claims[o.ck]}else if(p.new&&p.new.ck)NET.claims[p.new.ck]=p.new})
 .on('broadcast',{event:'p'},({payload:q})=>{if(!q||!q.id)return;const P=NET.peers[q.id]||(NET.peers[q.id]={x:q.x,y:q.y,walk:0});Object.assign(P,{n:vqName(q.n),tx:q.x,ty:q.y,dir:q.d,mv:q.m,map:q.map,seen:performance.now(),h:q.h,v:q.v,pt:q.pt,z:q.z?1:0});if(q.w&&!P.wOn)P.sw=.28;P.wOn=q.w;if(q.l)P.look=q.l;if(P.map==='nha')P.x=q.x,P.y=q.y})
 .on('broadcast',{event:'tm'},({payload:q})=>{if(typeof tmGot==='function')tmGot(q)})
 .on('broadcast',{event:'h'},({payload:q})=>{if(typeof pvpGot==='function')pvpGot(q)})
 .on('broadcast',{event:'k'},({payload:q})=>{if(typeof pvpKo==='function')pvpKo(q)})
 .on('broadcast',{event:'b'},({payload:q})=>{if(typeof bstNetMsg==='function')bstNetMsg('b',q)})
 .on('broadcast',{event:'bh'},({payload:q})=>{if(typeof bstNetMsg==='function')bstNetMsg('bh',q)})
 .on('broadcast',{event:'bk'},({payload:q})=>{if(typeof bstNetMsg==='function')bstNetMsg('bk',q)})
 .on('broadcast',{event:'bhu'},({payload:q})=>{if(typeof bstNetMsg==='function')bstNetMsg('bhu',q)})
 .on('broadcast',{event:'g'},({payload:q})=>{if(typeof giftMsg==='function')giftMsg('g',q)})
 .on('broadcast',{event:'gr'},({payload:q})=>{if(typeof giftMsg==='function')giftMsg('gr',q)})
 .on('broadcast',{event:'kx'},({payload:q})=>{if(typeof kxNetMsg==='function')kxNetMsg('kx',q)})
 .on('broadcast',{event:'kxh'},({payload:q})=>{if(typeof kxNetMsg==='function')kxNetMsg('kxh',q)})
 .on('broadcast',{event:'kxd'},({payload:q})=>{if(typeof kxNetMsg==='function')kxNetMsg('kxd',q)})
 .on('broadcast',{event:'kxa'},({payload:q})=>{if(typeof kxNetMsg==='function')kxNetMsg('kxa',q)})
 .on('broadcast',{event:'kxs'},({payload:q})=>{if(typeof kxNetMsg==='function')kxNetMsg('kxs',q)})
 .on('broadcast',{event:'c'},({payload:q})=>{if(!q||!q.t||vqMuted(q.id))return;const t=vqClean(String(q.t).slice(0,80)),n=vqClean(String(q.n||'?').slice(0,24));NET.chat.push([n,t,q.id]);if(NET.chat.length>30)NET.chat.shift();const P=NET.peers[q.id];if(P){P.say=t;P.sayT=6}toast(n+': '+t);if(PN==='chat')ui.draw()})
 .on('presence',{event:'sync'},()=>{NET.online=Object.keys(NET.ch.presenceState()).length})
 .subscribe(st=>{if(st==='SUBSCRIBED'){NET.ch.track({n:NET.name});netPos(1)}})}
// chỗ riêng của từng người (vườn, nhà mình, hầm mỏ ngẫu nhiên): không thấy nhau; còn lại (làng, phố, xóm, núi, cảng, chợ, quán, nhà hàng xóm...) thấy nhau hết
const netPriv=id=>!id||id==='farm'||id==='nhatrong'||id==='nhatren'||id==='kinh'||id==='hang'||/^fr_/.test(id);
function netPos(force){if(!NET.ch||!NET.on)return;const hi=selItem(),hid=hi&&ITEMS[hi.id]&&['tool','weapon'].includes(ITEMS[hi.id].t)?hi.id:0,sw=G.swing>0?1:0;const s=[S.map,S.px.toFixed(2),S.py.toFixed(2),S.dir,G.moving,hid,sw,S.pvp?1:0,typeof PE!=='undefined'&&S.pet?PE.x.toFixed(1)+PE.y.toFixed(1):0].join('|');const now=performance.now();
 if(!force&&(s===NET.lastPos&&now-NET.hbT<2500||now-NET.posT<120))return;const hb=force||now-NET.hbT>2500;NET.lastPos=s;NET.posT=now;if(hb)NET.hbT=now;
 NET.ch.send({type:'broadcast',event:'p',payload:{id:NET.user.id,n:NET.name,x:+S.px.toFixed(2),y:+S.py.toFixed(2),d:S.dir,m:G.moving?1:0,h:hid||undefined,w:sw,v:S.pvp?1:0,z:G.zz?1:0,pt:typeof PE!=='undefined'&&S.pet&&PE.map==='hoang'?[+PE.x.toFixed(1),+PE.y.toFixed(1),S.pet.k,PE.f]:0,map:netPriv(S.map)?'nha':S.map,l:hb?S.look:undefined}})}
function netSay(t){t=vqClean(String(t||'').trim().slice(0,80));if(!t||!NET.ch)return;NET.ch.send({type:'broadcast',event:'c',payload:{id:NET.user.id,n:NET.name,t}});NET.chat.push([NET.name,t]);if(NET.chat.length>30)NET.chat.shift();G.mySay=t;G.mySayT=6}

// ---- vòng cập nhật: gửi/nhận, nội suy người chơi khác, cây lớn theo giờ thật
let netT=0,netCT=0;
{const f=update;update=function(dt){f(dt);if(!NET.on||mode!=='play')return;netT+=dt;netCT+=dt;if(netT>.35){netT=0;if(S.map==='hoang'){const cx=Math.floor(S.px)>>4,cy=Math.floor(S.py)>>4;for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)wChunk(cx+a,cy+b)}netFetch();netPush()}netPos(0);
 const now=performance.now();for(const id in NET.peers){const P=NET.peers[id];if(now-P.seen>8000){delete NET.peers[id];continue}const dx=P.tx-P.x,dy=P.ty-P.y,l=Math.hypot(dx,dy);
  if(l>6){P.x=P.tx;P.y=P.ty}else if(l>.01){const sp=Math.min(l,6*dt);P.x+=dx/l*sp;P.y+=dy/l*sp}P.walk=P.mv||l>.05?(P.walk||0)+dt:0;if(P.sayT>0)P.sayT-=dt;if(P.sw>0)P.sw-=dt}if(G.mySayT>0)G.mySayT-=dt;
 if(netCT>3){netCT=0;const t=Date.now(),px=Math.floor(S.px)>>4,py=Math.floor(S.py)>>4;for(const C of WC.values()){if(!C.ld||Math.abs(C.cx-px)>3||Math.abs(C.cy-py)>3)continue;
  for(const k in C.o){const o=C.o[k];if(o.k==='crop'&&o.c){if(o.c.t0===undefined){o.c.t0=t-(o.c.d||0)*NET_GROW;wDirty(C)}const Cr=CROPS[o.c.k];const d=Math.min(Cr.days,Math.floor((t-o.c.t0)/NET_GROW));o.c.d=d;o.c.ripe=d>=Cr.days?1:0}
   else if(o.k==='cayn'){if(o.t0===undefined){o.t0=t;wDirty(C)}else if(t-o.t0>2*NET_GROW){const[x,y]=k.split(',').map(Number);delete C.o[k];const i=(y&15)*16+(x&15);C.t[i]='T';C.tm[i]='T';wDirty(C)}}}}}}}
{const f=harvest;harvest=function(m,tx,ty,o){const r=f(m,tx,ty,o);if(NET.on&&m.wild){const q=m.obj[key(tx,ty)];if(q&&q.c){q.c.t0=Date.now()-q.c.d*NET_GROW;wDirty(wChunk(tx>>4,ty>>4))}}return r}}

// ---- đất có chủ
const netOwner=(x,y)=>NET.claims[(x>>4)+','+(y>>4)];
function netBlocked(x,y){if(!NET.on||S.map!=='hoang')return false;const C=WC.get((x>>4)+','+(y>>4));if(!C||!C.ld){const k=(x>>4)+','+(y>>4);if(!C)wChunk(x>>4,y>>4);NET.want.add(k);netFetch();toast('Đang tải vùng đất này...');return true}
 const c=netOwner(x,y);if(c&&c.owner!==NET.user.id){toast('Đất của '+(c.name||'người khác')+', không đụng được.');return true}return false}
{const f=useItem;useItem=function(it,m,tx,ty,o){if(m&&m.wild&&NET.on){if(netBlocked(tx,ty))return;if(it.id==='cokhu')return netClaim(m,tx,ty)}return f(it,m,tx,ty,o)}}
{const f=act;act=function(){if(G.fish||G.pause||G.place||!NET.on||S.map!=='hoang')return f();const[tx,ty]=frontTile(),o=curMap().obj[key(tx,ty)];
 if(o&&(o.k==='cong'||o.k==='congtru'||o.k==='cotmoc'))return f();if(netBlocked(tx,ty))return;return f()}}
async function netClaim(m,tx,ty){const ck=(tx>>4)+','+(ty>>4);if(NET.claims[ck]){toast(NET.claims[ck].owner===NET.user.id?'Khối đất này đã là của bạn.':'Đã có chủ.');return}
 if(!wPlaceOk(m,tx,ty)){toast('Không cắm cờ ở đây được.');return}const{data,error}=await NET.sb.from('vq_claims').insert({ck,owner:NET.user.id,name:NET.name.slice(0,24)}).select().single();
 if(error){toast(/row-level|policy/i.test(error.message)?'Mỗi người giữ tối đa 16 khối đất.':'Không cắm được cờ: '+error.message);return}
 NET.claims[ck]=data;takeItem('cokhu',1);m.obj[key(tx,ty)]={k:'co',pl:1,v:1,own:NET.user.id};sfx('lv');toast('Khối đất 16×16 quanh cờ giờ là của bạn. Người khác không phá được.','lv')}
function netUnclaim(m,tx,ty,o){if(!NET.on||!m.wild){return true}const ck=(tx>>4)+','+(ty>>4),c=NET.claims[ck];if(c&&c.owner!==NET.user.id){toast('Không phải cờ của bạn.');return false}
 NET.sb.from('vq_claims').delete().eq('ck',ck).then(()=>{delete NET.claims[ck]});toast('Đã bỏ giữ khối đất này.');return true}

// ---- vẽ người chơi khác trong làng và trong các nhà của làng (làng giống nhau với mọi người)
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!NET.on||m.wild||m.lau||netPriv(m.id))return;for(const id in NET.peers){const P=NET.peers[id];if(P.map!==m.id)continue;D.push([P.y,9,x=>{peerDraw(P);netTag(x,P.x*16,P.y*16-30,P.n||'?',P.sayT>0?P.say:'')}])}
 if(G.mySayT>0)D.push([S.py+.01,9,x=>netTag(x,S.px*16,S.py*16-30,'',G.mySay)])}}
// ---- vẽ: người chơi khác, tên, lời nói, ranh giới đất có chủ
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!NET.on||!m.wild)return;
 for(const id in NET.peers){const P=NET.peers[id];if(P.map!=='hoang'||Math.abs(P.x-S.px)>20||Math.abs(P.y-S.py)>14)continue;D.push([P.y,9,x=>{peerDraw(P);netTag(x,P.x*16,P.y*16-30,P.n||'?',P.sayT>0?P.say:'')}])}
 if(G.mySayT>0)D.push([S.py+.01,9,x=>netTag(x,S.px*16,S.py*16-30,'',G.mySay)]);
 const px=Math.floor(S.px)>>4,py=Math.floor(S.py)>>4;for(let j=-1;j<=1;j++)for(let i=-2;i<=2;i++){const ck=(px+i)+','+(py+j),c=NET.claims[ck];if(!c)continue;const mine=c.owner===NET.user.id,X=(px+i)*16*16,Y=(py+j)*16*16;
  D.push([(py+j)*16-.5,9,x=>{x.strokeStyle=mine?'rgba(90,224,255,.55)':'rgba(232,56,74,.5)';x.lineWidth=1;x.setLineDash([4,3]);x.strokeRect(X+.5,Y+.5,255,255);x.setLineDash([]);
   x.font='bold 6px sans-serif';x.textAlign='left';x.fillStyle='rgba(20,12,6,.6)';const t='Đất của '+(mine?'bạn':c.name);x.fillRect(X+2,Y+2,x.measureText(t).width+4,8);x.fillStyle=mine?'#bff4ff':'#ffd0d0';x.fillText(t,X+4,Y+8)}])}}}
function netTag(x,X,Y,n,say){x.font='bold 6px sans-serif';x.textAlign='center';if(n){const w=x.measureText(n).width+4;x.fillStyle='rgba(20,12,6,.65)';x.fillRect(X-w/2,Y-2,w,8);x.fillStyle='#fff4d0';x.fillText(n,X,Y+4)}
 if(say){const s=say.length>28?say.slice(0,27)+'…':say,w=x.measureText(s).width+6;x.fillStyle='#fff8e8';x.fillRect(X-w/2,Y-14,w,10);x.fillStyle='#2a1a10';x.fillRect(X-w/2,Y-4,w,1);x.fillRect(X-1,Y-4,2,2);x.fillText(s,X,Y-7)}}

// ---- giao diện: nút Mạng, bảng tài khoản, trò chuyện
UIICON.net=x=>{P(x,6,6,20,20,'#2a5a8a');P(x,7,7,18,18,'#4a9ae8');P(x,9,12,14,2,'#9ad0ff');P(x,9,18,14,2,'#9ad0ff');P(x,15,7,2,18,'#9ad0ff');P(x,11,8,2,16,'#7ab8f0');P(x,19,8,2,16,'#7ab8f0');P(x,6,6,20,1,'#1a3a5a')};
UIICON.chat=x=>{P(x,4,6,24,15,'#3a2a1a');P(x,5,7,22,13,'#fff4dc');P(x,8,21,5,5,'#3a2a1a');P(x,9,20,3,4,'#fff4dc');P(x,8,11,16,2,'#8a6a4a');P(x,8,15,11,2,'#8a6a4a')};
{const f=buildHud;buildHud=function(){f();$('#hbtn').insertAdjacentHTML('beforeend',`<button class="wb" data-o="net" title="Chơi mạng">${img('net')}</button><button class="wb" data-o="chat" id="chatb" title="Trò chuyện (T)">${img('chat')}</button>`)}}
{const f=hudU;hudU=function(){f();const b=document.getElementById('chatb');if(b)b.hidden=!NET.on}}
addEventListener('keydown',e=>{if(mode!=='play'||e.target.tagName==='INPUT')return;if(e.key.toLowerCase()==='t'&&NET.on&&!PN){e.preventDefault();ui.open('chat')}});
PANELS.net=()=>{if(!NET.sb&&!NET.loadFail){netLoad().then(sb=>{if(!sb)NET.loadFail=1;if(PN==='net')ui.draw()});return['Chơi mạng','<p class="dim">Đang kết nối máy chủ...</p>']}
 if(!NET.sb)return['Chơi mạng','<p>Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.</p>'];const m=NET.msg?`<p class="nmsg">${esc(NET.msg)}</p>`:'';
 if(!NET.user)return['Chơi mạng',`<p class="dim">Đăng nhập là chơi chung với mọi người: gặp nhau ở làng, phố, cảng, Miền Hoang; cùng khai thác, xây nhà, trò chuyện.</p>${m}
  <div class="nf"><input id="nem" type="email" placeholder="Email" autocomplete="email"><input id="npw" type="password" placeholder="Mật khẩu (từ 6 ký tự)" autocomplete="current-password"><input id="nnm" maxlength="20" placeholder="Tên hiển thị (khi đăng ký)" value="${esc(S.name||'')}"></div>
  <div class="row c"><button class="sb" data-nau="in" ${NET.busy?'disabled':''}>Đăng nhập</button><button class="sb alt" data-nau="up" ${NET.busy?'disabled':''}>Đăng ký</button></div>`];
 const mc=Object.values(NET.claims).filter(c=>c.owner===NET.user.id).length;
 return['Chơi mạng',`<p>Xin chào <b>${esc(NET.name)}</b>.${NET.on?` Đang ở Thế giới chung · ${Math.max(1,NET.online)} người trực tuyến.`:''}</p>${m}
  <p class="dim">Cả làng, phố, cảng và Miền Hoang đều chung; vườn và nhà riêng của bạn thì riêng. Cắm <b>Cờ giữ đất</b> ở Miền Hoang để giữ khối 16×16.</p>
  <div class="row c"><button class="sb alt" data-nau="out">Đăng xuất</button></div>`]};
PANELS.chat=()=>['Trò chuyện',`<div class="chl">${NET.chat.slice(-7).map(([n,t,id])=>`<div><b${id?` class="chn" data-chmute="${esc(id)}"`:''}>${esc(n)}:</b> ${esc(t)}</div>`).join('')||'<div class="dim">Chưa có ai nói gì. Chào mọi người đi!</div>'}</div>
 <div class="row"><input id="chi" maxlength="80" placeholder="Nhập lời nhắn..." autocomplete="off"><button class="sb" data-csend>Gửi</button>${(S.mute||[]).length?`<button class="sb alt" data-unmute>Bỏ chặn (${S.mute.length})</button>`:''}</div>`];
new MutationObserver(()=>{const i=document.getElementById('chi');if(i&&!i.dataset.ok){i.dataset.ok=1;setTimeout(()=>i.focus(),50);i.addEventListener('keydown',e=>{if(e.key==='Enter'){netSay(i.value);ui.close()}if(e.key==='Escape')ui.close()})}}).observe($('#pn'),{childList:true,subtree:true});
$('#pn').addEventListener('click',async e=>{const t=e.target.closest('button');if(!t)return;
 if('csend' in t.dataset){const i=document.getElementById('chi');netSay(i&&i.value);ui.close();return}
 const a=t.dataset.nau;if(!a)return;
 if(a==='enter')return netEnter();if(a==='leave'){netLeave();ui.draw();return}
 if(a==='out'){if(NET.on)netLeave();await NET.sb.auth.signOut().catch(()=>{});NET.user=null;NET.msg='Đã đăng xuất.';ui.draw();return}
 const em=($('#nem').value||'').trim(),pw=$('#npw').value||'',nm=($('#nnm').value||'').trim().slice(0,20);
 if(!/^\S+@\S+\.\S+$/.test(em)||pw.length<6){NET.msg='Nhập email hợp lệ và mật khẩu từ 6 ký tự.';ui.draw();return}
 NET.busy=1;NET.msg='';ui.draw();
 try{const r=a==='in'?await NET.sb.auth.signInWithPassword({email:em,password:pw}):await NET.sb.auth.signUp({email:em,password:pw,options:{data:{display_name:nm||S.name}}});if(r.error)throw r.error;
  if(a==='up'&&!r.data.session)NET.msg='Đã tạo tài khoản. Mở email để xác nhận rồi đăng nhập.';else{NET.user=r.data.user;NET.name=(NET.user.user_metadata&&NET.user.user_metadata.display_name)||nm||S.name;NET.msg='Đăng nhập thành công!'}}
 catch(err){const s=String(err&&err.message||err);NET.msg=/Invalid login/i.test(s)?'Sai email hoặc mật khẩu.':/registered/i.test(s)?'Email này đã có tài khoản, hãy đăng nhập.':'Lỗi: '+s}
 NET.busy=0;ui.draw()});
function peerDraw(P){const X=P.x*16,Y=P.y*16,d=P.dir||0,L=P.look||LOOKS[0],id=P.h;
 if(!id||!ITEMS[id]||typeof drawHeld!=='function'){drawPerson(ctx,X,Y,L,d,P.walk,0);return}
 const kind=TOOLKIND[id]||'pour';let T;if(P.sw>0){const p=1-P.sw/.28,ph=p<.3?0:p<.6?1:2;const[a,pose]=SWING[kind][ph];T={kind,pose,a,ph}}else T={kind,pose:0,a:kind==='pour'?0:-.3,idle:1};
 const rt=G.rodTip,behind=d===1||T.pose===1;if(behind)drawHeld(id,X,Y,d,T);drawPerson(ctx,X,Y,L,d,P.walk,T.pose);if(!behind)drawHeld(id,X,Y,d,T);G.rodTip=rt}

// ---- vào game là chơi chung luôn (đã đăng nhập): không cần bật Thế giới chung
let netAutoT=0;{const f=update;update=function(dt){f(dt);if(mode!=='play'||!S||NET.on||!NET.user||!NET.sb)return;netAutoT-=dt;if(netAutoT>0)return;netAutoT=5;
 try{const inW=S.map==='hoang';netSwapWorld(1);netSub();if(inW)wGo(WO+.5,WO+2.3,0)}catch(e){}}}
