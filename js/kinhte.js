'use strict';
// ================= TRANG SỨC & BÁN NGAY =================
// Vàng, kim cương giờ hiếm hơn: dùng để làm trang sức ở Lò rèn Chú Ba. Trang sức bán giá cao, tặng ai người đó cũng thích.
// Tạp hóa Bà Tư có tab Bán: chạm món trong túi để bán ngay cả chồng.
const TS=[{id:'nhanvang',n:'Nhẫn vàng',need:{thoivang:2},gold:200,price:1100},
 {id:'bongtai',n:'Bông tai ngọc lam',need:{thoivang:1,ngoclam:2},gold:200,price:1000},
 {id:'vonghong',n:'Vòng tay hồng ngọc',need:{thoivang:2,hongngoc:1},gold:300,price:1700},
 {id:'daychuyen',n:'Dây chuyền vàng',need:{thoivang:4},gold:400,price:2200},
 {id:'nhankc',n:'Nhẫn kim cương',need:{thoivang:2,kimcuong:1},gold:500,price:3600},
 {id:'nhanbac',n:'Nhẫn bạc',need:{thoibac:2},gold:100,price:550},
 {id:'nhanhong',n:'Nhẫn hồng ngọc',need:{thoibac:2,hongngoc:1},gold:200,price:1000},
 {id:'nhanbk',n:'Nhẫn bạch kim',need:{thoibk:2,ngoclam:1},gold:400,price:1800},
 {id:'taibac',n:'Bông tai thạch anh',need:{thoibac:1,thachanh:2},gold:100,price:520},
 {id:'taihong',n:'Bông tai hồng ngọc',need:{thoivang:1,hongngoc:2},gold:300,price:1500},
 {id:'taikc',n:'Bông tai kim cương',need:{thoibk:1,kimcuong:1},gold:500,price:2400},
 {id:'vongbac',n:'Vòng bạc',need:{thoibac:3},gold:100,price:800},
 {id:'vonglam',n:'Vòng ngọc lam',need:{thoibac:2,ngoclam:2},gold:250,price:1100},
 {id:'lackc',n:'Lắc tay kim cương',need:{thoibk:2,kimcuong:1},gold:600,price:3000},
 {id:'daybac',n:'Dây chuyền bạc',need:{thoibac:3,thachanh:1},gold:150,price:900},
 {id:'kieng',n:'Kiềng vàng',need:{thoivang:5},gold:500,price:2600},
 {id:'daykc',n:'Dây chuyền kim cương',need:{thoibk:3,kimcuong:1},gold:800,price:4000}];
for(const T of TS)ITEMS[T.id]={n:T.n,t:'trangsuc',price:T.price,d:'Trang sức. Bán được giá cao, tặng ai người đó cũng thích.'};
for(const k in NPCS){const N=NPCS[k];if(N&&Array.isArray(N.love))for(const T of TS)if(!N.love.includes(T.id))N.love.push(T.id)}
GOALS.push({k:'trangsuc',n:'Làm một món trang sức ở lò rèn',t:s=>s.st&&s.st.ts>=1});
// ---- tab Trang sức ở lò rèn
{const f=PANELS.smith;PANELS.smith=()=>{if(PNtab!==3){const r=f();r[1]=r[1].replace('</div>','<button data-tab="3">Trang sức</button></div>');return r}
 const sv=PNtab;PNtab=0;const r=f();PNtab=sv;const bar=r[1].slice(0,r[1].indexOf('</div>')).replace(' class="on"',' class=""')+'<button class="on" data-tab="3">Trang sức</button></div>';
 const rows=TS.map(T=>{const can=S.gold>=T.gold&&Object.entries(T.need).every(([id,n])=>countItem(id)>=n);
  return`<div class="sr">${img(T.id)}<div><b>${esc(T.n)}</b><div>${needHTML(T.need)}</div></div><span>${img('coin','sm')}${fmt(T.gold)}</span><button class="sb" data-tsr="${T.id}" ${can?'':'disabled'}>Làm</button></div>`}).join('');
 return[r[0],bar+`<div class="cols smt">${rows}</div>`,1]}}
$('#pn').addEventListener('click',e=>{if(PN!=='smith')return;const t=e.target.closest('[data-tsr]');if(!t)return;const T=TS.find(q=>q.id===t.dataset.tsr);if(!T)return;
 if(S.gold<T.gold||!Object.entries(T.need).every(([id,n])=>countItem(id)>=n))return;if(!addItem(T.id,1)){toast('Túi đầy rồi.');return}
 S.gold-=T.gold;for(const[id,n]of Object.entries(T.need))takeItem(id,n);S.st.ts=(S.st.ts||0)+1;sfx('lv');toast('Chú Ba làm xong '+T.n.toLowerCase()+'!','lv');ui.draw()});
// ---- hình
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const D={
 nhanvang:p=>{p(4,7,8,2,'#c89a20');p(3,9,2,4,'#c89a20');p(11,9,2,4,'#c89a20');p(4,13,8,2,'#c89a20');p(5,7,6,1,'#ffe07a');p(6,3,4,4,'#ffcc33');p(7,4,2,2,'#fff4b0')},
 bongtai:p=>{for(const a of[3,10]){p(a+1,2,2,3,'#ffcc33');p(a,5,4,4,'#3ab8c8');p(a+1,6,1,1,'#c8f4ff');p(a+1,9,2,3,'#ffcc33');p(a+1,12,2,2,'#3ab8c8')}},
 vonghong:p=>{p(3,5,10,2,'#c89a20');p(2,7,2,4,'#c89a20');p(12,7,2,4,'#c89a20');p(3,11,10,2,'#c89a20');p(3,5,10,1,'#ffe07a');p(6,9,4,4,'#d82838');p(7,10,1,1,'#ffb0b8')},
 daychuyen:p=>{for(let i=0;i<7;i++){p(2+i,2+i,1,1,'#ffcc33');p(13-i,2+i,1,1,'#ffcc33')}p(6,9,4,5,'#e8a820');p(7,10,2,3,'#ffe07a')},
 nhankc:p=>{p(4,8,8,2,'#c8c8d4');p(3,10,2,3,'#c8c8d4');p(11,10,2,3,'#c8c8d4');p(4,13,8,2,'#c8c8d4');p(5,2,6,2,'#c8f4ff');p(4,4,8,2,'#9ad8f0');p(6,6,4,2,'#6ab8e0');p(6,2,2,1,'#ffffff')}};
 if(D[k]){x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);D[k]((a,b,w,h,c)=>P(x,a,b,w,h,c));x.restore();return}return f(x,k,X,Y,Sz)}}
// ---- tab Bán ở tạp hóa
const sellOk=s=>s&&ITEMS[s.id]&&ITEMS[s.id].price>0&&!['tool','weapon','special'].includes(ITEMS[s.id].t);
{const f=PANELS.shop;PANELS.shop=()=>{const r=f();r[1]=r[1].replace(/(<div class="tabs">[\s\S]*?)(<\/div>)/,(m,a,b)=>a+`<button class="${PNtab===4?'on':''}" data-tab="4">Bán</button>`+b);
 if(PNtab!==4)return r;const g=S.inv.map((s,i)=>`<div class="sl ${sellOk(s)?'':'off'}" data-sv="${i}">${s?img(s.id)+(s.n>1?`<b>${s.n}</b>`:''):''}</div>`).join('');
 r[1]=r[1].replace(/(<\/div>)[\s\S]*(<p class="dim">Muốn bán)[\s\S]*$/,`$1<p class="dim">Chạm món để bán ngay cả chồng.</p><div class="grid g10 svg">${g}</div>`);return r}}
$('#pn').addEventListener('click',e=>{if(PN!=='shop'||PNtab!==4)return;const c=e.target.closest('[data-sv]');if(!c)return;const i=+c.dataset.sv,s=S.inv[i];if(!sellOk(s))return;
 const v=ITEMS[s.id].price*s.n,id=s.id,n=s.n;ui.confirm(`Bán ${n>1?n+' ':''}${ITEMS[id].n} được ${fmt(v)}đ?`,()=>{const q=S.inv[i];if(!q||q.id!==id||q.n!==n)return;S.inv[i]=null;S.gold+=v;S.st.shipped=(S.st.shipped||0)+1;sfx('coin');toast('+'+fmt(v)+'đ');save();ui.open('shop',4)})});
{const st=document.createElement('style');st.textContent=`.smt .sr>div{min-width:0}.smt .sr small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.smt .sr .sb.alt{padding-left:6px;padding-right:6px}
#pn .grid.svg{grid-template-columns:repeat(15,minmax(0,1fr))}`;document.head.appendChild(st)}
// ================= ĐEO TRANG SỨC =================
// 4 chỗ đeo: nhẫn, tai, tay, cổ. Cầm món trang sức rồi bấm hành động (hoặc chọn trong túi, bấm Đeo) để đeo. Chỉ số cộng khi đang đeo.
const TS_FX={nhanvang:{slot:'nhan',e:20},bongtai:{slot:'tai',sp:.08},vonghong:{slot:'tay',hp:25},daychuyen:{slot:'co',def:.1,e:10},nhankc:{slot:'nhan',e:30,hp:20,sp:.05},
 nhanbac:{slot:'nhan',e:10},nhanhong:{slot:'nhan',e:10,hp:15},nhanbk:{slot:'nhan',e:25,def:.05},
 taibac:{slot:'tai',sp:.05},taihong:{slot:'tai',sp:.06,hp:15},taikc:{slot:'tai',sp:.1,e:15},
 vongbac:{slot:'tay',hp:15},vonglam:{slot:'tay',hp:20,e:10},lackc:{slot:'tay',hp:35,def:.05},
 daybac:{slot:'co',def:.06,e:5},kieng:{slot:'co',def:.15},daykc:{slot:'co',def:.12,e:20,hp:20}};
/* kim loại (m) + đá (g) để vẽ */
const TS_LOOK={nhanvang:['vang'],bongtai:['vang','lam'],vonghong:['vang','hong'],daychuyen:['vang'],nhankc:['bk','kc'],
 nhanbac:['bac'],nhanhong:['bac','hong'],nhanbk:['bk','lam'],taibac:['bac','thach'],taihong:['vang','hong'],taikc:['bk','kc'],
 vongbac:['bac'],vonglam:['bac','lam'],lackc:['bk','kc'],daybac:['bac','thach'],kieng:['vang',null,'kieng'],daykc:['bk','kc']};
const TS_SLOT={nhan:'Nhẫn',tai:'Tai',tay:'Tay',co:'Cổ'};
const tsWorn=()=>(S&&S.ts)||{};
function tsSum(k){let v=0;const W=tsWorn();for(const s in W){const F=TS_FX[W[s]];if(F&&F[k])v+=F[k]}return v}
function tsFxText(id){const F=TS_FX[id];if(!F)return'';const a=[];if(F.e)a.push('+'+F.e+' sức lực');if(F.hp)a.push('+'+F.hp+' máu');if(F.sp)a.push('chạy nhanh +'+Math.round(F.sp*100)+'%');if(F.def)a.push('bớt '+Math.round(F.def*100)+'% sát thương');return a.join(', ')}
for(const id in TS_FX)if(ITEMS[id])ITEMS[id].d='Đeo ('+TS_SLOT[TS_FX[id].slot].toLowerCase()+'): '+tsFxText(id)+'.';
function tsSync(){if(!S)return;if(S.look){const w=Object.values(S.ts||{}).filter(id=>TS_FX[id]);if(w.length)S.look.tsw=w;else delete S.look.tsw}S.emax=emaxCalc();const hm=hmaxCalc()+tsSum('hp');if(S.hmax!==hm){S.hmax=hm;if(S.hp>hm)S.hp=hm}if(S.energy>S.emax)S.energy=S.emax}
{const f=emaxCalc;emaxCalc=function(){return f()+tsSum('e')}}
function tsWear(id,from){const F=TS_FX[id];if(!F)return false;S.ts=S.ts||{};const old=S.ts[F.slot];if(from!=null){const s=S.inv[from];if(!s||s.id!==id)return false;s.n--;if(s.n<=0)S.inv[from]=null}else if(!takeItem(id,1))return false;
 S.ts[F.slot]=id;if(old&&!addItem(old,1))S.gold+=ITEMS[old].price;tsSync();sfx('lv');toast('Đã đeo '+ITEMS[id].n.toLowerCase()+': '+tsFxText(id)+'.','lv');return true}
function tsOff(slot){const W=S.ts||{},id=W[slot];if(!id)return;if(!addItem(id,1)){toast('Túi đầy rồi.');return}delete W[slot];tsSync();sfx('ui');toast('Đã tháo '+ITEMS[id].n.toLowerCase()+'.')}
// cầm trên tay rồi bấm hành động
{const f=useItem;useItem=function(it,...a){if(it&&TS_FX[it.id]){tsWear(it.id,S.inv.indexOf(it));return}return f(it,...a)}}
// chỉ số
{const f=movePlayer;movePlayer=function(dt){const k=1+tsSum('sp');return f(k!==1?dt*k:dt)}}
{const f=hurt;hurt=function(n,from){const d=tsSum('def');return f(d?Math.max(1,Math.round(n*(1-d))):n,from)}}
let tsT=0;{const f=update;update=function(dt){f(dt);if(mode!=='play'||!S)return;tsT-=dt;if(tsT<=0){tsT=1;const hm=hmaxCalc()+tsSum('hp');if(S.hmax!==hm){S.hmax=hm;if(S.hp>hm)S.hp=hm}}}}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);try{tsSync()}catch(e){}return r}});
// trong túi đồ
{const f=PANELS.bag;PANELS.bag=()=>{const r=f();const it=PNsel>=0&&S.inv[PNsel];
 if(it&&TS_FX[it.id]){r[1]=r[1].replace('<button class="sb alt" data-trash>Bỏ</button>','<button class="sb" data-tsdeo>Đeo</button>');return r}
 const W=tsWorn();if(!it&&Object.keys(W).length){const sl=Object.keys(TS_SLOT).map(s=>W[s]?`<div class="sl" data-tsoff="${s}" title="Tháo">${img(W[s])}</div>`:'').join('');
  r[1]=r[1].replace(/<div class="inf dim">[\s\S]*?<\/div>/,`<div class="inf tsw"><b>Đang đeo</b>${sl}<small>chạm để tháo</small></div>`)}return r}}
$('#pn').addEventListener('click',e=>{if(PN!=='bag')return;const a=e.target.closest('[data-tsdeo]'),b=e.target.closest('[data-tsoff]');
 if(a){const it=PNsel>=0&&S.inv[PNsel];if(it&&TS_FX[it.id]&&tsWear(it.id,PNsel)){PNsel=-1;ui.draw()}e.stopPropagation();return}
 if(b){tsOff(b.dataset.tsoff);ui.draw();e.stopPropagation()}},true);
{const st=document.createElement('style');st.textContent=`.inf.tsw{display:flex;align-items:center;gap:6px}.inf.tsw .sl{width:30px;height:30px;flex:none}.inf.tsw small{opacity:.7}`;document.head.appendChild(st)}
// ---- vẽ trang sức lên người (của mình và của người chơi khác, theo look.tsw)
const TS_M={vang:['#a87a10','#ffcc33','#fff4b0'],bac:['#6e7480','#d0d4dc','#ffffff'],bk:['#8080a0','#e4e4f4','#ffffff']};
const TS_G={kc:'#c8f4ff',lam:'#3ab8c8',hong:'#e8283a',thach:'#d0a8f0'};
function tsDrawOn(x,X,Y,L,dir,walk,act){const W=(L.tsw||[]).filter(id=>TS_FX[id]);if(!W.length)return;const pose=act===true?2:+act||0,fr=walk&&(!pose||pose===4)?((walk*7|0)%4):0,bob=fr%2?1:0;
 const ox=Math.round(X)-10+1,oy=Math.round(Y)-31-bob+1,side=dir>=2,p=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(ox+(dir===3?17-a-w+1:a),oy+b,w,h)};
 const at=sl=>{const id=W.find(i=>TS_FX[i].slot===sl);if(!id)return null;const k=TS_LOOK[id]||['vang'];return{M:TS_M[k[0]]||TS_M.vang,g:k[1]&&TS_G[k[1]],st:k[2]}};
 /* cổ */
 const C=at('co');if(C){const M=C.M;if(C.st==='kieng'){if(dir===0){p(5,14,8,1,M[0]);p(5,13,1,1,M[1]);p(12,13,1,1,M[1]);p(6,15,6,1,M[1]);p(7,16,4,1,M[0]);p(7,15,2,1,M[2])}
   else if(dir===1)p(5,14,8,1,M[0]);else{p(5,14,2,1,M[1]);p(4,15,3,1,M[0]);p(4,15,1,1,M[2])}}
  else{const pd=C.g||M[0],hi=C.g?'#ffffff':M[2];if(dir===0){p(5,14,1,1,M[1]);p(6,15,1,1,M[1]);p(7,16,4,1,M[1]);p(11,15,1,1,M[1]);p(12,14,1,1,M[1]);p(8,17,2,2,pd);p(8,17,1,1,hi)}
   else if(dir===1){p(5,14,8,1,M[0])}else{p(6,14,1,1,M[1]);p(5,15,1,1,M[1]);p(4,16,2,2,pd);p(4,16,1,1,hi)}}}
 /* tai */
 const T=at('tai');if(T){const g=T.g||T.M[1];if(dir===0||dir===1){p(2,11,1,1,T.M[1]);p(2,12,1,2,g);p(15,11,1,1,T.M[1]);p(15,12,1,2,g)}else{p(10,11,1,1,T.M[1]);p(10,12,1,2,g)}}
 /* vòng tay, nhẫn: ở bàn tay */
 const R=at('nhan'),V=at('tay');
 if((R||V)&&typeof HAND!=='undefined'){const t=side?'side':dir===0?'front':'back';const[hx,hy]=HAND[t][pose]||HAND[t][0];
  if(dir===1&&pose===0)return;/* quay lưng: tay khuất */
  if(V){p(hx-1,hy-1,3,1,V.M[0]);p(hx,hy-1,1,1,V.g||V.M[2])}if(R){p(hx+(side?0:1),hy+1,1,1,R.g||R.M[1])}}}
{const f=drawPerson;drawPerson=function(x,X,Y,L,dir,walk,act){f(x,X,Y,L,dir,walk,act);if(L&&L.tsw&&!L.kid)try{tsDrawOn(x,X,Y,L,dir,walk,act)}catch(e){}}}
// ---- hình chung cho các mẫu mới (theo kim loại + đá)
{const f=drawIcon;const OLD=['nhanvang','bongtai','vonghong','daychuyen','nhankc'];drawIcon=function(x,k,X,Y,Sz){const F=TS_FX[k],K=TS_LOOK[k];if(!F||!K||OLD.includes(k))return f(x,k,X,Y,Sz);
 const M=TS_M[K[0]],g=K[1]&&TS_G[K[1]];x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);
 if(F.slot==='nhan'){p(4,8,8,2,M[0]);p(3,10,2,3,M[0]);p(11,10,2,3,M[0]);p(4,13,8,2,M[0]);p(5,8,6,1,M[1]);
  if(g){p(5,3,6,5,M[1]);p(6,4,4,3,g);p(6,4,1,1,'#ffffff')}else{p(6,5,4,3,M[1]);p(7,5,2,1,M[2])}}
 else if(F.slot==='tai'){for(const a of[3,10]){p(a+1,2,2,2,M[1]);p(a+1,4,1,2,M[0]);if(g){p(a,6,4,4,g);p(a+1,7,1,1,'#ffffff');p(a+1,10,2,2,M[1])}else{p(a,6,4,5,M[1]);p(a+1,7,1,2,M[2])}}}
 else if(F.slot==='tay'){p(3,5,10,2,M[0]);p(2,7,2,4,M[0]);p(12,7,2,4,M[0]);p(3,11,10,2,M[0]);p(3,5,10,1,M[1]);p(3,11,10,1,M[1]);
  if(g){p(5,9,2,2,g);p(9,9,2,2,g);p(7,10,2,3,g);p(7,10,1,1,'#ffffff')}else{p(6,10,4,2,M[1]);p(7,10,2,1,M[2])}}
 else if(K[2]==='kieng'){p(2,3,2,6,M[0]);p(12,3,2,6,M[0]);p(3,9,2,2,M[0]);p(11,9,2,2,M[0]);p(5,11,6,2,M[0]);p(3,3,1,5,M[1]);p(12,3,1,5,M[1]);p(5,11,6,1,M[1]);p(7,11,2,1,M[2]);p(1,2,3,2,M[1]);p(12,2,3,2,M[1])}
 else{for(let i=0;i<7;i++){p(2+i,2+i,1,1,M[1]);p(13-i,2+i,1,1,M[1])}const pd=g||M[1];p(6,9,4,5,pd);p(7,10,2,2,g?'#ffffff':M[2]);p(6,9,4,1,M[0])}
 x.restore()}}
// ---- lọc theo chỗ đeo trong tab Trang sức
{const f=PANELS.smith;PANELS.smith=()=>{const r=f();if(PNtab!==3)return r;const g=G.tsG||'nhan';
 const chips=Object.keys(TS_SLOT).map(s=>`<button class="${s===g?'on':''}" data-tsg="${s}">${TS_SLOT[s]}</button>`).join('');
 r[1]=r[1].replace('data-tab="3">Trang sức</button>',`$&<span class="tsg">${chips}</span>`);
 r[1]=r[1].replace(/<div class="sr">(?:(?!<div class="sr">)[\s\S])*?data-tsr="(\w+)"[\s\S]*?<\/button><\/div>/g,(m,id)=>TS_FX[id]&&TS_FX[id].slot===g?m:'');return r}}
$('#pn').addEventListener('click',e=>{if(PN!=='smith')return;const t=e.target.closest('[data-tsg]');if(!t)return;G.tsG=t.dataset.tsg;ui.draw();e.stopPropagation()},true);
{const st=document.createElement('style');st.textContent=`.tsg{display:flex;gap:3px;margin-left:auto;flex:0 1 38%;align-self:center}#pn .tsg button{flex:1;min-width:0;padding:3px 0;margin:0;font:inherit;font-size:11px;border-radius:6px;border:1px solid #4a2e1044;background:#1e467066;color:inherit}#pn .tsg button.on{background:#d8a850;color:#f4f0e0;font-weight:bold}`;document.head.appendChild(st)}
