'use strict';
// ================= CHẶT CÂY: rìu chặt được mọi cây, bụi cây =================
// Miền Hoang: cây thường (blocks.js), thêm cây ăn trái và bụi cây.
// Vườn nhà: cây trong vườn, cây ăn trái, bụi cây chặt xong là mất hẳn (để lại gốc).
// Làng, núi: chặt được, không để gốc, vài ngày sau cây mọc lại cho làng khỏi trọc.
// Hàng cây sát mép bản đồ giữ nguyên để không hở đường ra ngoài.
const CC_REGROW=6,CC_MAPS=['farm','lang','nui'],CC_DECO={bush:1,huongduong:1};
const ccEdge=(m,x,y)=>x<2||y<2||x>=m.w-2||y>=m.h-2;
const ccStore=()=>{S.chop=S.chop||{};return S.chop};
// áp lại các cây đã chặt khi dựng bản đồ (lúc tải game)
function ccApply(m){if(!m||G.ccNew||typeof S==='undefined'||!S||!S.chop||!S.chop[m.id])return m;const L=S.chop[m.id];
 for(const k in L){const e=L[k],[x,y]=k.split(',').map(Number);
  if(m.id!=='farm'&&S.days-e[0]>=CC_REGROW){delete L[k];continue}
  if(e[1]==='t')m.set(x,y,'G');else delete m.deco[k]}return m}
for(const g of['genFarm','genLang','genNui'])if(typeof window[g]==='function'){const f=window[g];window[g]=function(...a){return ccApply(f.apply(this,a))}}
{const f=newGame;newGame=function(...a){G.ccNew=1;try{return f.apply(this,a)}finally{G.ccNew=0}}}
// qua đêm: cây ở làng, núi mọc lại
function ccRegrow(){if(!S.chop)return;for(const id in S.chop){if(id==='farm')continue;const L=S.chop[id],m=G.maps&&G.maps[id];
 for(const k in L){const e=L[k];if(S.days-e[0]<CC_REGROW)continue;const[x,y]=k.split(',').map(Number);
  if(m){if(m.obj[k]||(S.map===id&&Math.floor(S.px)===x&&Math.floor(S.py)===y))continue;if(e[1]==='t')m.set(x,y,e[2]);else m.deco[k]=e[2]}
  delete L[k]}}}
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);try{ccRegrow()}catch(e){}return r}}
const CC_HIT={};
function ccHit(k,need){CC_HIT[k]=(CC_HIT[k]||0)+1;if(CC_HIT[k]<need)return false;delete CC_HIT[k];return true}
function ccWood(tx,ty,n){addItem('go',n);G.fx.push({k:'item',id:'go',x:tx+.5,y:ty,t:0,d:1});toast('+'+n+' Gỗ')}
{const f=act;act=function(){if(G.fish||G.pause||G.place||G.atk>0)return f();const m=curMap(),it=selItem();if(!m||!it||it.id!=='riu'||m.indoor)return f();
 const[tx,ty]=frontTile(),k=key(tx,ty),t=m.get(tx,ty),dc=m.deco[k];
 const wild=!!m.wild,here=wild||CC_MAPS.includes(m.id);if(!here)return f();
 if(wild&&typeof NET!=='undefined'&&NET.on&&typeof netBlocked==='function'&&netBlocked(tx,ty))return f();
 // bụi cây, hướng dương: một nhát
 if(dc&&CC_DECO[dc.k]&&!m.obj[k]){if(!wild&&ccEdge(m,tx,ty))return f();G.atk=.25;if(!useEnergy(1))return;sfx('cut');G.swing=.28;pop(tx,ty,'#5a8a3a');
  delete m.deco[k];if(!wild)ccStore()[m.id]=Object.assign(ccStore()[m.id]||{},{[k]:[S.days,'d',{k:dc.k,v:dc.v}]});
  if(dc.k==='bush'){addItem('go',1);if(Math.random()<.5)addItem('co',1)}else if(Math.random()<.5&&ITEMS.hathuongduong)addItem('hathuongduong',1);
  gainXp('forage',2);return}
 // cây lớn, cây ăn trái
 const tree=t==='A'?'A':t==='T'&&!wild?'T':null;if(!tree||m.obj[k])return f();
 if(!wild&&ccEdge(m,tx,ty)){toast('Hàng cây ranh giới, để nguyên nha.');return}
 G.atk=.25;if(!useEnergy(3))return;sfx('chop');G.swing=.28;G.shake=.1;pop(tx,ty,tree==='A'?'#d0a040':'#5a8a3a');
 const need=Math.max(1,(tree==='A'?5:4)-S.tools.riu);if(!ccHit(m.id+k,need))return;
 m.set(tx,ty,'G');const n=tree==='A'?7+(Math.random()*4|0):5+(Math.random()*3|0);ccWood(tx,ty,n);
 if(wild||m.id==='farm')m.obj[k]={k:'stump',hp:2};
 if(!wild)ccStore()[m.id]=Object.assign(ccStore()[m.id]||{},{[k]:[S.days,'t',tree]});else if(typeof chunkDirty==='function')chunkDirty(m,tx,ty);
 if(Math.random()<.4)addItem('caynon',1);gainXp('forage',tree==='A'?10:8);S.st.tree=(S.st.tree||0)+1}}
// ---- rìu chặt bỏ cây rau củ người chơi trồng, trả lại hạt giống
{const f=useItem;useItem=function(it,m,tx,ty,o){if(!(it&&it.id==='riu'&&o&&o.k==='crop'&&o.c))return f(it,m,tx,ty,o);
 if(m.wild&&typeof NET!=='undefined'&&NET.on&&typeof netBlocked==='function'&&netBlocked(tx,ty))return;
 if(o.c.ripe){toast('Cây chín rồi, thu hoạch đi đã.');sfx('no');return}
 const sd='h_'+o.c.k;G.swing=.28;if(ITEMS[sd]&&!addItem(sd,1))return;delete m.obj[key(tx,ty)];if(m.wild&&typeof wDirty==='function')wDirty(wChunk(tx>>4,ty>>4));
 sfx('chop');pop(tx,ty,'#7fd36a');toast(ITEMS[sd]?'Đã chặt bỏ cây, lấy lại '+ITEMS[sd].n.toLowerCase()+'.':'Đã chặt bỏ cây.')}}
