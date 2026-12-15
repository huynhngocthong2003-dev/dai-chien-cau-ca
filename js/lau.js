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
 m.t.fill('V');for(const c of F.inner){const[a,b]=c.split(',').map(Number);m.set(a,b,'h5')}
 m.obj=L.o;G.maps[id]=m;return m}
const lauGet=id=>G.maps[id]||lauMap(id);
function lauFree(m,x,y){const c=[[x,y+1],[x-1,y],[x+1,y],[x,y-1]];for(const[a,b]of c)if(!solidAt(m,a,b)&&!m.obj[key(a,b)])return[a+.5,b+.75];return[x+.5,y+1.75]}
function lauWallsOf(m,R){const all=new Set(R.cells);for(const c0 of R.inner){const[c,d]=c0.split(',').map(Number);for(const p of[-1,1])for(const q of[-1,1]){const kk=(c+p)+','+(d+q),o=m.obj[kk];if(o&&WALLK[o.k])all.add(kk)}}for(const c of R.inner)all.delete(c);return all}
function lauUp(m,tx,ty){let id,L0;
 if(m.wild){const R=roofScan(m).find(R=>R.inner.has(key(tx,ty)));if(!R){toast('Cầu thang phải ở trong nhà có mái (tường kín, có cửa).');return}
  id='lau|'+m.id+'|'+tx+','+ty;if(!LAU()[id]){const ws=lauWallsOf(m,R);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const c of[...ws,...R.inner]){const[a,b]=c.split(',').map(Number);x0=Math.min(x0,a);y0=Math.min(y0,b);x1=Math.max(x1,a);y1=Math.max(y1,b)}
   const rel=c=>{const[a,b]=c.split(',').map(Number);return(a-x0)+','+(b-y0)};const o={};for(const c of ws){const w=m.obj[c];const k=w&&WALLK[w.k]?w.k:'tgo';o[rel(c)]={k:k==='cua'?'csgo':k,fx:1}}
   o[(tx-x0)+','+(ty-y0)]={k:'thangx',fx:1};LAU()[id]={n:2,par:m.id,base:m.id,bx:tx,by:ty,px:tx,py:ty,fp:{w:x1-x0+1,h:y1-y0+1,inner:[...R.inner].map(rel)},o}}}
 else if(m.lau){const P=LAU()[m.id];if(!P)return;if(P.n>=LAUMAX){toast('Nhà cao tối đa '+LAUMAX+' tầng.');return}id=m.id+'/'+tx+','+ty;
  if(!LAU()[id]){const o={};for(const c in P.o){const w=P.o[c];if(w.fx&&WALLK[w.k])o[c]={k:w.k,fx:1}}o[key(tx,ty)]={k:'thangx',fx:1};LAU()[id]={n:P.n+1,par:m.id,base:P.base,bx:P.bx,by:P.by,px:tx,py:ty,fp:P.fp,o}}}
 else return;
 const L=LAU()[id],M=lauGet(id),dk=Object.keys(M.obj).find(c=>M.obj[c].k==='thangx'),[sx,sy]=dk?dk.split(',').map(Number):[1,1],[x,y]=lauFree(M,sx,sy);goMap(id,x,y);S.dir=0;sfx('pick');if(L.n===2&&!S.st.lau){S.st.lau=1;toast('Lên lầu! Đặt đồ, cầu thang, gắn cửa sổ thoải mái.','lv')}}
function lauDown(){const L=LAU()[S.map];if(!L){S.map='hoang';return}const P=G.maps[L.par]||(L.par.startsWith('lau|')?lauGet(L.par):null);
 if(!P){if(typeof wGo==='function')wGo(L.px+.5,L.py+1.75,0);return}const[x,y]=lauFree(P,L.px,L.py);if(P.wild&&typeof wGo==='function'){wGo(x,y,0)}else goMap(L.par,x,y);S.dir=0;sfx('pick')}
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
  if(!ok||o||m.get(tx,ty)!=='h5'||(Math.floor(S.px)===tx&&Math.floor(S.py-.2)===ty)){toast(ok?'Không đặt được ở đây.':'Món này đặt ngoài trời nha.');return}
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
function lauFloors(m,R){if(R.fl!=null)return R.fl;let n=1;for(const id in LAU()){const L=LAU()[id];if(L.base===m.id&&R.inner.has(L.bx+','+L.by))n=Math.max(n,L.n)}return R.fl=n}
{const f=roofTile;roofTile=function(x,X,Y,c,R,sh){const m=curMap();const n=m&&m.wild?lauFloors(m,R):1;if(n<2)return f(x,X,Y,c,R,sh);const H=(n-1)*14;
 if(!R.cells.has(key(c[0],c[1]+1))){const night=hour()>=18||hour()<6;for(let s=0;s<n-1;s++){const y=Y-H+s*14+3;x.fillStyle='#c8a878';x.fillRect(X,y,16,14);x.fillStyle='#8a5a32';x.fillRect(X,y,16,2);x.fillRect(X,y+12,16,2);
  if((c[0]+s)%2===0){x.fillStyle='#5a3418';x.fillRect(X+4,y+3,8,8);x.fillStyle=night?'#ffd27a':'#9ad8f0';x.fillRect(X+5,y+4,6,6);x.fillStyle='#5a3418';x.fillRect(X+7,y+4,2,6)}else{x.fillStyle='#6e4628';x.fillRect(X+7,y+2,2,10)}}}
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
