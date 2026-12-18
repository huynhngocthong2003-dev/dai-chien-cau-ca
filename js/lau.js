'use strict';
// ================= NHÀ NHIỀU LẦU, ĐUỐC, CỬA SỔ GỖ, ÁNH ĐÈN BAN ĐÊM =================
// Đặt Cầu thang trong nhà tự xây (có mái) rồi chạm để lên lầu. Lầu 2 có cùng khuôn nhà, cửa ra vào thành cửa sổ.
// Trên lầu đặt cầu thang nữa để lên lầu 3. Cầm cửa sổ chạm vào tường là thay tường bằng cửa sổ.
// Đèn, đuốc soi sáng xung quanh khi trời tối; cầm đuốc trên tay cũng sáng.
BLK.push(
 {id:'cuasogo',o:'csgo',n:'Cửa sổ gỗ ×4',out:4,need:{go:3},solid:1,g:0},
 {id:'cauthang',o:'thang',n:'Cầu thang',out:1,need:{go:12},solid:1,g:1},
 {id:'duoc',o:'duoc',n:'Đuốc ×4',out:4,need:{go:1,than:1},solid:0,g:2});
for(const b of BLK)if(b.o&&!BLKO[b.o])BLKO[b.o]=b;
{const i=BLK.findIndex(b=>b.id==='cauthang'),j=BLK.findIndex(b=>b.g===1&&b.id!=='cauthang');if(i>j&&j>=0)BLK.splice(j,0,BLK.splice(i,1)[0])}
Object.assign(ITEMS,{cuasogo:{n:'Cửa sổ gỗ',t:'place',price:3},cauthang:{n:'Cầu thang',t:'place',price:20},duoc:{n:'Đuốc',t:'place',price:3}});
Object.assign(PLACE_OBJ,{cuasogo:'csgo',cauthang:'thang',duoc:'duoc'});
Object.assign(SOLID_OBJ,{csgo:1,thang:1,thangx:1});
if(typeof WALLK!=='undefined')Object.assign(WALLK,{csgo:1});
if(typeof HOME_OK!=='undefined')HOME_OK.push('duoc');
GOALS.push({k:'lau',n:'Xây nhà có lầu',t:s=>s.lau&&Object.keys(s.lau).length>0});

const LAU=()=>S.lau||(S.lau={});
const LAUMAX=3;
// ---- tạo bản đồ một tầng lầu từ dữ liệu đã lưu
function lauMap(id){const L=LAU()[id];if(!L)return null;const F=L.fp,m=mkMap(id,F.w,F.h);m.indoor=1;m.inner=1;m.lau=1;m.exits=[];m.places={};m.farmable=()=>false;
 m.t.fill('V');for(const c of F.inner){const[a,b]=c.split(',').map(Number);m.set(a,b,'h5')}for(const c in L.o)if(L.o[c].ex){const[a,b]=c.split(',').map(Number);m.set(a,b,'h5')}
 m.obj=L.o;G.maps[id]=m;return m}
const lauGet=id=>G.maps[id]||lauMap(id);
function lauFree(m,x,y){const c=[[x,y+1],[x-1,y],[x+1,y],[x,y-1]];for(const[a,b]of c)if(!solidAt(m,a,b)&&!m.obj[key(a,b)])return[a+.5,b+.75];return[x+.5,y+1.75]}
// ---- nhà tự xây: bước qua cửa là vào trong, bên trong rộng gấp 3 mỗi chiều so với bên ngoài
const NHA_K=3;let NHA_MAX=48;const nhaMax=m=>m&&m.wild&&typeof NET!=='undefined'&&NET.on?48:62;const nhaOK=m=>m&&!m.lau&&(m.wild||m.id==='farm');
const lauCellPos=(F,a,b)=>[NHA_K*(a-F.mx)+1,NHA_K*(b-F.my)+1];
// mỗi ô của khối nhà (tính cả tường) thành 3×3 ô bên trong; tường trong là viền ngoài cùng
function nhaLayout(m,R,dx,dy){let mx=1e9,my=1e9,Mx=-1e9,My=-1e9;for(const c of R.cells){const[a,b]=c.split(',').map(Number);mx=Math.min(mx,a);my=Math.min(my,b);Mx=Math.max(Mx,a);My=Math.max(My,b)}
 const W=NHA_K*(Mx-mx+1),H=NHA_K*(My-my+1),MX=nhaMax(m);if(W>MX||H>MX){const n=MX/NHA_K|0;if(G.nhaBig!==R.id){G.nhaBig=R.id;toast('Nhà rộng quá! Tối đa '+n+'×'+n+' ô tính cả tường.')}return null}const F={mx,my,W,H};
 const B=new Set();for(const c of R.cells){const[a,b]=c.split(',').map(Number);for(let u=0;u<NHA_K;u++)for(let v=0;v<NHA_K;v++)B.add((NHA_K*(a-mx)+u)+','+(NHA_K*(b-my)+v))}
 const fl=new Set();for(const c of B){const[a,b]=c.split(',').map(Number);let ok=true;for(let p=-1;p<=1&&ok;p++)for(let q=-1;q<=1;q++)if(!B.has((a+p)+','+(b+q))){ok=false;break}if(ok)fl.add(c)}
 // tường: loại tường nhiều nhất của nhà
 const cnt={};for(const c of R.cells){if(R.inner.has(c))continue;const o=m.obj[c];if(o&&WALLK[o.k]&&!['cua','kinh','csgo'].includes(o.k))cnt[o.k]=(cnt[o.k]||0)+1}
 const wk=Object.keys(cnt).sort((p,q)=>cnt[q]-cnt[p])[0]||'tgo',o={};
 for(const c of fl){const[a,b]=c.split(',').map(Number);for(let p=-1;p<=1;p++)for(let q=-1;q<=1;q++){const kk=(a+p)+','+(b+q);if(!fl.has(kk)&&!o[kk])o[kk]={k:wk,fx:1}}}
 // ô tường ngoài (cửa, cửa sổ) -> ô tường trong gần tâm khối nhất, sát sàn
 const mp=(a,b)=>{const cx=NHA_K*(a-mx)+1,cy=NHA_K*(b-my)+1;let best=[cx,cy],bd=1e9;for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){const x=cx+u,y=cy+v,k=x+','+y;if(!o[k])continue;
  if(![[1,0],[-1,0],[0,1],[0,-1]].some(([p,q])=>fl.has((x+p)+','+(y+q))))continue;const d=u*u+v*v;if(d<bd){bd=d;best=[x,y]}}return best};
 for(const c of R.cells){if(R.inner.has(c))continue;const w=m.obj[c];if(!w||!(w.k==='kinh'||w.k==='csgo'))continue;const[a,b]=c.split(',').map(Number);const kk=mp(a,b).join(',');if(o[kk])o[kk]={k:w.k,fx:1}}
 const dk=mp(dx,dy).join(',');o[dk]={k:'cua',fx:1,ex:1};return{F,fp:{w:W,h:H,inner:[...fl]},o,dk}}
function nhaExitOf(m,R,dx,dy){for(const[p,q]of[[0,1],[0,-1],[-1,0],[1,0]]){const kk=(dx+p)+','+(dy+q);if(!R.cells.has(kk)&&!solidAt(m,dx+p,dy+q))return[dx+p,dy+q]}return[dx,dy+1]}
// chuyển đồ cũ (đặt thẳng trong nhà, lầu kiểu cũ) vào trong nhà mới
const NHA_NAT=new Set(['weed','stone','branch','stump','co','congtru','dabig','gocay']);const nhaNat=o=>o&&!o.pl&&!o.fx&&(NHA_NAT.has(o.k)||(o.f&&!o.f.push));
function nhaMigrate(m,R,F,rootId,root){const moved=[];
 for(const c of R.inner){const ob=m.obj[c];if(!ob||WALLK[ob.k])continue;if(nhaNat(ob)){delete m.obj[c];continue}const[a,b]=c.split(',').map(Number),[x,y]=lauCellPos(F,a,b);
  if(ob.k==='thang'){const old='lau|'+m.id+'|'+a+','+b;if(LAU()[old])nhaMoveFloor(old,rootId+'/'+x+','+y,root,F,a,b);}
  root.o[x+','+y]=ob;delete m.obj[c];moved.push([a,b])}
 for(const[a,b]of moved)if(typeof chunkDirty==='function')chunkDirty(m,a,b)}
function nhaMoveFloor(old,nid,root,F,wa,wb){const L=LAU()[old];const dk=Object.keys(L.o).find(c=>L.o[c].k==='thangx');const[t0,u0]=dk?dk.split(',').map(Number):[0,0];
 const toW=(u,v)=>[wa+u-t0,wb+v-u0],[sx,sy]=lauCellPos(F,wa,wb);const o={};for(const c in root.o){const w=root.o[c];if(w.fx&&WALLK[w.k])o[c]={k:w.k==='cua'?'csgo':w.k,fx:1}}o[sx+','+sy]={k:'thangx',fx:1};
 const P=LAU()[root.id||'']||root;LAU()[nid]={n:(root.n||1)+1,par:nid.slice(0,nid.lastIndexOf('/')),base:'hoang',bx:root.bx,by:root.by,px:sx,py:sy,fp:root.fp,o};
 for(const c in L.o){const ob=L.o[c];if(ob.fx)continue;const[u,v]=c.split(',').map(Number),[a,b]=toW(u,v),[x,y]=lauCellPos(F,a,b);if(x<1||y<1||x>=root.fp.w-1||y>=root.fp.h-1)continue;
  if(ob.k==='thang'){const oc=old+'/'+u+','+v;if(LAU()[oc])nhaMoveFloor2(oc,nid+'/'+x+','+y,LAU()[nid],F,a,b,toW)}o[x+','+y]=ob}
 delete LAU()[old];delete G.maps[old]}
function nhaMoveFloor2(old,nid,par,F,a,b,toW){const L=LAU()[old];const o={};for(const c in par.o){const w=par.o[c];if(w.fx&&WALLK[w.k])o[c]={k:w.k,fx:1}}const[sx,sy]=lauCellPos(F,a,b);o[sx+','+sy]={k:'thangx',fx:1};
 LAU()[nid]={n:par.n+1,par:nid.slice(0,nid.lastIndexOf('/')),base:'hoang',bx:par.bx,by:par.by,px:sx,py:sy,fp:par.fp,o};
 for(const c in L.o){const ob=L.o[c];if(ob.fx)continue;const[u,v]=c.split(',').map(Number),[wa,wb]=toW(u,v),[x,y]=lauCellPos(F,wa,wb);if(x<1||y<1||x>=par.fp.w-1||y>=par.fp.h-1)continue;o[x+','+y]=ob}
 delete LAU()[old];delete G.maps[old]}
function nhaResize(m,R,dx,dy,id){const root=LAU()[id];if(!root||root.n!==1)return true;const Lo=nhaLayout(m,R,dx,dy);if(!Lo)return false;
 const sig=a=>a.slice().sort().join(';');if(Lo.fp.w===root.fp.w&&Lo.fp.h===root.fp.h&&sig(Lo.fp.inner)===sig(root.fp.inner))return true;
 const od=Object.keys(root.o).find(c=>root.o[c].ex),[ox,oy]=od?od.split(',').map(Number):[1,root.fp.h-1],[nx,ny]=Lo.dk.split(',').map(Number),ddx=nx-ox,ddy=ny-oy;
 const fl=new Set(Lo.fp.inner);
 // đặt từng món vào chỗ cũ (dời theo cửa), không được thì tìm ô trống gần nhất
 const put=(O,ob,x,y)=>{const ok=(a,b)=>fl.has(a+','+b)&&!O[a+','+b];if(ok(x,y)){O[x+','+y]=ob;return[x,y]}
  for(let r=1;r<64;r++)for(let a=x-r;a<=x+r;a++)for(let b=y-r;b<=y+r;b++){if(Math.max(Math.abs(a-x),Math.abs(b-y))!==r)continue;if(ok(a,b)){O[a+','+b]=ob;return[a,b]}}
  const back=BLKO[ob.k]?BLKO[ob.k].id:Object.keys(PLACE_OBJ).find(i=>PLACE_OBJ[i]===ob.k)||ob.k;if(ITEMS[back])addItem(back,1);if(ob.k==='rg'&&ob.it)for(const q of ob.it)if(q)addItem(q.id,q.n);return null};
 const walls=O=>{const o={};for(const c in Lo.o){const w=Lo.o[c];if(w.fx&&WALLK[w.k])o[c]={k:w.k==='cua'?'csgo':w.k,fx:1}}return o};
 const redo=(oldId,newId,L,O)=>{const moved=[];for(const c in L.o){const ob=L.o[c];if(ob.fx)continue;const[a,b]=c.split(',').map(Number);const at=put(O,ob,a+ddx,b+ddy);if(ob.k==='thang')moved.push([a,b,at])}
  const kids=Object.keys(LAU()).filter(k=>k.startsWith(oldId+'/')&&!k.slice(oldId.length+1).includes('/'));
  L.o=O;L.fp=Lo.fp;delete G.maps[oldId];if(newId!==oldId){delete LAU()[oldId];LAU()[newId]=L}
  for(const k of kids){const K=LAU()[k];const[sx,sy]=k.slice(oldId.length+1).split(',').map(Number);const mv=moved.find(q=>q[0]===sx&&q[1]===sy);
   if(!mv||!mv[2]){for(const d of Object.keys(LAU()).filter(q=>q===k||q.startsWith(k+'/'))){for(const c in LAU()[d].o){const ob=LAU()[d].o[c];if(ob.fx)continue;const back=BLKO[ob.k]?BLKO[ob.k].id:Object.keys(PLACE_OBJ).find(i=>PLACE_OBJ[i]===ob.k);if(back&&ITEMS[back])addItem(back,1);if(ob.k==='rg'&&ob.it)for(const q of ob.it)if(q)addItem(q.id,q.n)}delete LAU()[d];delete G.maps[d]}continue}
   const[tx,ty]=mv[2],O2=walls();O2[tx+','+ty]={k:'thangx',fx:1};K.px=tx;K.py=ty;K.par=newId;redo(k,newId+'/'+tx+','+ty,K,O2)}};
 redo(id,id,root,Lo.o);const[ex,ey]=nhaExitOf(m,R,dx,dy);root.ex=ex;root.ey=ey;if(m.wild&&typeof lauPush==='function')try{lauPush()}catch(e){}
 toast('Nhà đã nới lại: bên trong '+(Lo.fp.w-2)+'×'+(Lo.fp.h-2)+' ô.');return true}
function nhaEnter(m,R,dx,dy){const id='lau|'+m.id+'|'+dx+','+dy;
 if(LAU()[id]&&!nhaResize(m,R,dx,dy,id))return false;
 if(!LAU()[id]){if(m.wild&&typeof NET!=='undefined'&&NET.on){const c=netOwner(dx,dy);if(c&&c.owner!==NET.user.id){toast('Nhà của '+(c.name||'người khác')+', chủ nhà chưa mở cửa.');return false}}
  const Lo=nhaLayout(m,R,dx,dy);if(!Lo)return false;const[ex,ey]=nhaExitOf(m,R,dx,dy);const root={n:1,par:m.id,base:m.id,bx:dx,by:dy,px:dx,py:dy,ex,ey,fp:Lo.fp,o:Lo.o};
  LAU()[id]=root;nhaMigrate(m,R,Lo.F,id,root);if(!S.st.nhatrong){S.st.nhatrong=1;toast('Nhà mình! Trong nhà rộng rãi, đặt đồ thoải mái.','lv')}}
 const M=lauGet(id);for(const c in M.obj)if(nhaNat(M.obj[c]))delete M.obj[c];const dk=Object.keys(M.obj).find(c=>M.obj[c].ex);const[a,b]=dk?dk.split(',').map(Number):[1,M.h-1];
 let ax=a,ay=b,dir=1;for(const[p,q,d]of[[0,-1,1],[0,1,0],[1,0,3],[-1,0,2]]){if(M.get(a+p,b+q)==='h5'){ax=a+p;ay=b+q;dir=d;break}}
 goMap(id,ax+.5,ay+.75);S.dir=dir;G.lauT=.8;sfx('pick');return true}
function nhaLeave(){const L=LAU()[S.map];if(!L)return;const ex=L.ex!=null?L.ex:L.bx,ey=L.ey!=null?L.ey:L.by+1,d=ey>L.by?0:ey<L.by?1:ex<L.bx?2:3;if(L.base&&L.base!=='hoang'){goMap(L.base,ex+.5,ey+.75);S.dir=d}else wGo(ex+.5,ey+.75,d);G.lauT=.8;sfx('pick')}
{const f=update;update=function(dt){f(dt);if(mode!=='play'||G.pause||!S)return;G.lauT=Math.max(0,(G.lauT||0)-dt);if(G.lauT)return;const m=curMap();if(!m)return;
 const cx=Math.floor(S.px),cy=Math.floor(S.py-.2),o=m.obj[cx+','+cy];
 if(nhaOK(m)&&o&&o.k==='cua'&&G.moving){const[p,q]=DIRV[S.dir];const R=roofScan(m).find(R=>R.cells.has(cx+','+cy)&&R.inner.has((cx+p)+','+(cy+q)));if(!R)return;
  if(m.wild&&typeof LN!=='undefined'&&NET.on&&!LN.off){const ck=(cx>>4)+','+(cy>>4);if(!LN.ck.has(ck)){G.lauT=.4;lauFetch();return}}
  if(!nhaEnter(m,R,cx,cy))G.lauT=2}
 else if(m.lau&&o&&o.ex)nhaLeave()}}
function lauUp(m,tx,ty){let id;
 if(!m.lau){toast('Cầu thang đặt trong nhà mới lên lầu được.');return}
 const P=LAU()[m.id];if(!P)return;if(P.n>=LAUMAX){toast('Nhà cao tối đa '+LAUMAX+' tầng.');return}id=m.id+'/'+tx+','+ty;
 if(!LAU()[id]){const o={};for(const c in P.o){const w=P.o[c];if(w.fx&&WALLK[w.k])o[c]={k:w.k==='cua'?'csgo':w.k,fx:1}}o[key(tx,ty)]={k:'thangx',fx:1};LAU()[id]={n:P.n+1,par:m.id,base:P.base,bx:P.bx,by:P.by,px:tx,py:ty,fp:P.fp,o}}
 const L=LAU()[id],M=lauGet(id),dk=Object.keys(M.obj).find(c=>M.obj[c].k==='thangx'),[sx,sy]=dk?dk.split(',').map(Number):[1,1],[x,y]=lauFree(M,sx,sy);goMap(id,x,y);S.dir=0;sfx('pick');if(L.n===2&&!S.st.lau){S.st.lau=1;toast('Lên lầu! Đặt đồ, cầu thang, gắn cửa sổ thoải mái.','lv')}}
function lauDown(){const L=LAU()[S.map];if(!L){S.map='hoang';return}const P=G.maps[L.par]||(L.par.startsWith('lau|')?lauGet(L.par):null);
 if(!P){if(typeof wGo==='function')wGo(L.bx+.5,L.by+1.75,0);return}const[x,y]=lauFree(P,L.px,L.py);if(P.wild&&typeof wGo==='function'){wGo(x,y,0)}else goMap(L.par,x,y);S.dir=0;sfx('pick')}
const lauHasStuff=id=>{const L=LAU()[id];if(!L)return false;if(Object.values(L.o).some(o=>!o.fx))return true;return Object.keys(LAU()).some(k=>k.startsWith(id+'/')&&lauHasStuff(k))};

// ---- chạm cầu thang
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const m=curMap();if(!m)return f();const[tx,ty]=frontTile(),o=m.obj[key(tx,ty)],it=selItem();
 if(o&&o.k==='thang'&&!(it&&it.id==='riu'))return lauUp(m,tx,ty);
 if(o&&o.k==='thangx')return lauDown();return f()}}
// ---- đặt / gỡ đồ trên lầu, gắn cửa sổ vào tường
const WINK={cuaso:'kinh',cuasogo:'csgo'};
{const f=useItem;useItem=function(it,m,tx,ty,o){const k=key(tx,ty);
 if(WINK[it.id]&&o&&WALLK[o.k]&&o.k!=='cua'&&o.k!==WINK[it.id]&&(o.pl||(m.lau&&o.fx))){const back=!o.fx&&BLKO[o.k]?BLKO[o.k].id:null;
  takeItem(it.id,1);m.obj[k]={k:WINK[it.id],pl:1,fx:o.fx};if(back)addItem(back,1);if(typeof chunkDirty==='function')chunkDirty(m,tx,ty);sfx('plant');G.swing=.28;toast('Đã gắn cửa sổ.');return}
 if(it.id==='riu'&&o&&o.k==='thang'){const id=m.wild?'lau|'+m.id+'|'+tx+','+ty:m.lau?m.id+'/'+tx+','+ty:null;if(id&&lauHasStuff(id)){toast('Trên lầu còn đồ, dọn hết đã.');return}if(id&&LAU()[id]){delete LAU()[id];delete G.maps[id]}}
 if(!m.lau)return f(it,m,tx,ty,o);
 const I=ITEMS[it.id]||{};
 if(it.id==='riu'&&o&&!o.fx){const back=BLKO[o.k]?BLKO[o.k].id:Object.keys(PLACE_OBJ).find(i=>PLACE_OBJ[i]===o.k);if(o.k==='rg'&&o.it&&o.it.some(Boolean)){toast('Rương còn đồ, lấy ra hết đã.');return}
  if(o.k==='thang'){const id=m.id+'/'+tx+','+ty;if(lauHasStuff(id)){toast('Trên lầu còn đồ, dọn hết đã.');return}delete LAU()[id];delete G.maps[id]}
  delete m.obj[k];if(back)addItem(back,1);sfx('chop');G.swing=.28;return}
 if(PLACE_OBJ[it.id]||I.t==='place'){const b=BLK.find(q=>q.id===it.id);const ok=HOME_OK.includes(it.id)||it.id==='cauthang'||(b&&b.g>=1&&!['leu','cotmoc','cokhu'].includes(b.id));
  const up=m.obj[key(tx,ty-1)];if(!ok||o||m.get(tx,ty)!=='h5'||(up&&(up.k==='thang'||up.k==='thangx'))||(Math.floor(S.px)===tx&&Math.floor(S.py-.2)===ty)){toast(ok?'Không đặt được ở đây.':'Món này đặt ngoài trời nha.');return}
  takeItem(it.id,1);const ok2=PLACE_OBJ[it.id]||it.id;m.obj[k]={k:ok2,pl:1,v:Math.random()*5|0};if(ok2==='rg')m.obj[k].it=new Array(9).fill(null);sfx('plant');G.swing=.28;return}
 if(['cuoc','binh','liem'].includes(it.id)||I.t==='seed'){toast('Trên lầu mà.');return}
 return f(it,m,tx,ty,o)}}
// ---- giữ bản đồ lầu khi tải lại / ngủ dậy
{const f=solidAt;solidAt=function(m,x,y){if(m.get(x,y)==='V')return true;return f(m,x,y)}}
{const f=goMap;goMap=function(id,...a){if(typeof id==='string'&&id.startsWith('lau|'))lauGet(id);return f(id,...a)}}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){for(const k in G.maps)if(k.startsWith('lau|'))delete G.maps[k];const r=f.apply(this,a);
 if(S&&S.map&&S.map.startsWith('lau|')&&!lauGet(S.map)){S.map='hoang';S.px=WO+.5;S.py=WO+2.3}return r}});
{const f=update;update=function(dt){if(S&&S.map&&S.map.startsWith('lau|')&&!G.maps[S.map]&&!lauGet(S.map)){S.map='hoang';S.px=WO+.5;S.py=WO+2.3}return f(dt)}}
setTimeout(()=>{if(typeof NEARK!=='undefined')for(const k of['thang','thangx'])NEARK.add(k)},0);

// ---- nhà có lầu: nhìn từ ngoài cao hơn, có hàng cửa sổ
function lauFloors(m,R){if(R.fl!=null)return R.fl;let n=1;R.flo={};R.ix0=R.mx;
 for(const id in LAU()){const L=LAU()[id];if(L.base!==m.id)continue;const k=L.bx+','+L.by;if(R.cells.has(k)||R.inner.has(k)){n=Math.max(n,L.n);if(!R.flo[L.n])R.flo[L.n]=L}}return R.fl=n}
const LAU_SH=20;
function lauWinAt(L,cx,ix0){if(!L||!L.fp)return null;const h=L.fp.h-1;for(let u=0;u<NHA_K;u++){const o=L.o[(NHA_K*(cx-ix0)+u)+','+h];if(o&&(o.k==='kinh'||o.k==='csgo'))return o.k}return 0}
{const f=roofTile;roofTile=function(x,X,Y,c,R,sh){const m=curMap();const n=nhaOK(m)?lauFloors(m,R):1;if(n<2)return f(x,X,Y,c,R,sh);const H=(n-1)*LAU_SH;
 const has=(a,b)=>R.cells.has(a+','+b);
 if(!has(c[0],c[1]+1)){const night=hour()>=18||hour()<6,lf=!has(c[0]-1,c[1]),rt=!has(c[0]+1,c[1]);
  for(let s=0;s<n-1;s++){const lv=n-s,y=Y+4-H+s*LAU_SH,P=(a,b,w,h,cl)=>{x.fillStyle=cl;x.fillRect(X+a,y+b,w,h)};
   P(0,0,16,LAU_SH,'#e6d6b4');for(let i=0;i<6;i++)P((i*7+c[0]*3)%15,2+(i*5)%14,1,1,'#d4c094');
   P(0,LAU_SH-4,16,4,'#6e4628');P(0,LAU_SH-4,16,1,'#a87240');P(0,LAU_SH-1,16,1,'#3a2214');x.fillStyle='rgba(0,0,0,.18)';x.fillRect(X,y+LAU_SH,16,2);
   if(lf){P(0,0,3,LAU_SH-4,'#8a5a32');P(2,0,1,LAU_SH-4,'#6e4628')}if(rt){P(13,0,3,LAU_SH-4,'#8a5a32');P(13,0,1,LAU_SH-4,'#6e4628')}
   let w=lauWinAt(R.flo[lv],c[0],R.ix0);if(w===null)w=(c[0]+s)%2?0:'kinh';
   if(w){P(4,3,8,10,'#5a3418');P(5,4,6,8,night?'#ffd27a':'#8ac8e8');if(!night)P(5,4,6,3,'#c0e8ff');P(7,4,2,8,'#5a3418');P(5,7,6,1,'#5a3418');P(3,13,10,2,'#a87240');
    if(w==='csgo'){P(1,3,3,10,'#6e8a4a');P(12,3,3,10,'#6e8a4a');P(1,6,3,1,'#4e6a32');P(12,6,3,1,'#4e6a32');P(1,10,3,1,'#4e6a32');P(12,10,3,1,'#4e6a32')}}}}
 return f(x,X,Y-H,c,R,sh)}}

// ---- hình vẽ: cửa sổ gỗ, cầu thang, đuốc, ô trống quanh lầu
{const f=objSprite;objSprite=function(k,v=0){const own={csgo:24,thang:26,thangx:16,duoc:22};if(!own[k])return f(k,v);
 const id='lau|'+k;if(OBJC[id])return OBJC[id];const H=own[k];const[c,x]=mkCv(16,H);const p=(a,b,w,h,cl)=>P(x,a,b,w,h,cl);
 if(k==='csgo'){p(0,0,16,24,'#a87240');for(let y=0;y<24;y+=4){p(0,y,16,1,'#8a5a32')}p(0,0,16,1,'#c89058');p(3,5,10,11,'#5a3418');p(4,6,8,9,'#2a3a4a');p(4,6,8,3,'#4a6a8a');p(7,6,2,9,'#5a3418');p(4,10,8,1,'#5a3418');p(1,5,2,11,'#6e8a4a');p(13,5,2,11,'#6e8a4a');p(1,7,2,1,'#4e6a32');p(13,7,2,1,'#4e6a32');p(1,12,2,1,'#4e6a32');p(13,12,2,1,'#4e6a32');p(2,16,12,2,'#c89058');p(0,23,16,1,'#4a2c18')}
 else if(k==='thang'){for(let i=0;i<6;i++){const y=21-i*4;p(1,y,14,5,i%2?'#a87240':'#b88048');p(1,y,14,1,'#d8a068');p(1,y+4,14,1,'#6e4628')}p(0,0,2,26,'#6e4628');p(14,0,2,26,'#6e4628');p(0,0,16,2,'#4a2c18')}
 else if(k==='thangx'){p(0,0,16,16,'#3a2214');for(let i=0;i<4;i++){p(1,1+i*4,14,3,['#8a5a32','#6e4628','#5a3418','#4a2c18'][i]);p(1,1+i*4,14,1,['#a87240','#8a5a32','#6e4628','#5a3418'][i])}p(0,0,1,16,'#2a1810');p(15,0,1,16,'#2a1810')}
 else if(k==='duoc'){p(7,8,2,14,'#6e4628');p(7,8,1,14,'#8a5a32');p(6,7,4,3,'#4a3a2a');p(5,2,6,6,'#e8602a');p(6,0,4,4,'#ff9a3a');p(7,2,2,4,'#ffe080');p(6,21,4,1,'#3a2214')}
 return OBJC[id]={c:outline(c),ox:-1,oy:-(H-16)-1}}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const b=['cuasogo','cauthang','duoc'].includes(k)&&BLK.find(q=>q.id===k);
 if(!b)return f(x,k,X,Y,Sz);const s=objSprite(b.o,0);x.save();x.translate(X,Y);const h=s.c.height,sc=Sz/Math.max(h,18);x.scale(sc,sc);x.drawImage(s.c,(Math.max(h,18)-s.c.width)/2,(Math.max(h,18)-h)/2);x.restore()}}
{const f=buildTiles;buildTiles=function(season){f(season);if(TILES.V)return;const[c,x]=mkCv(16,16);P(x,0,0,16,16,'#16120e');TILES.V=[c]}}
if(typeof ART_SEASON!=='undefined'&&ART_SEASON>=0&&typeof TILES!=='undefined'&&!TILES.V){const[c,x]=mkCv(16,16);P(x,0,0,16,16,'#16120e');TILES.V=[c]}
// lửa đuốc lay động
{const f=extraDraw;extraDraw=function(D,m){f(D,m);const v=G.cam||[0,0],x0=Math.floor(v[0]/16)-1,y0=Math.floor(v[1]/16)-1,x1=x0+Math.ceil(cv.width/K/16)+3,y1=y0+Math.ceil(cv.height/K/16)+3;
 for(let y=y0;y<y1;y++)for(let X=x0;X<x1;X++){const o=m.obj[X+','+y];if(!o||o.k!=='duoc')continue;
  D.push([y+.02,9,x=>{const t=G.t*9+X*1.7+y,a=Math.sin(t)*.5+.5,bx=X*16+4,by=y*16-7;x.fillStyle='#ff7a2a';x.fillRect(bx+1,by-1-(a*2|0),5,4);x.fillStyle='#ffd04a';x.fillRect(bx+2+(Math.sin(t*1.3)>0?1:0),by-(a*3|0),3,4);x.fillStyle='#fff4c0';x.fillRect(bx+3,by+1,1,2)}])}}}

// ---- ánh sáng khi trời tối (render.js gọi lightList)
const LIGHTR={duoc:3.4,den:3.6,dlong:3.2,longden:3,lonung:2.4,bepcui:2.6,leu:1.6};
function lightList(m){if(!m||m.cave)return[];const out=[],v=G.cam||[0,0],x0=Math.floor(v[0]/16)-4,y0=Math.floor(v[1]/16)-4,x1=x0+Math.ceil(cv.width/K/16)+8,y1=y0+Math.ceil(cv.height/K/16)+9;const wins=[];
 for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const o=m.obj[x+','+y];if(!o)continue;const r=LIGHTR[o.k];if(r){const fl=o.k==='duoc'?Math.sin(G.t*7+x*3)*.15:0;out.push({x:x*16+8,y:y*16-(o.k==='den'?10:4),r:r*16*(1+fl)})}else if(o.k==='kinh'||o.k==='csgo')wins.push([x,y])}
 for(const[x,y]of wins)if(out.some(l=>Math.abs(l.x-(x*16+8))<96&&Math.abs(l.y-y*16)<96))out.push({x:x*16+8,y:y*16+4,r:22,w:1});
 const it=selItem();if(it&&it.id==='duoc')out.push({x:S.px*16,y:S.py*16-14,r:3.6*16*(1+Math.sin(G.t*8)*.06)});
 return out}
