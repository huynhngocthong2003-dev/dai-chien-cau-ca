'use strict';
// ================= BẾP & MÁY CHẾ BIẾN =================
// Bếp củi: nấu món ăn hồi sức và có hiệu ứng cả ngày. Hũ muối: rau thành dưa muối. Nồi sên: trái/củ thành mứt.
const DISH={
 rauxao:   {n:'Rau muống xào tỏi',need:{raumuong:1},e:55,c:['#3a8a3a','#7fd36a']},
 khoainuong:{n:'Khoai lang nướng',need:{khoailang:1,go:1},e:60,c:['#7a3a4a','#f0b050']},
 trungchien:{n:'Trứng chiên hành',need:{trung:1,hanhla:1},e:65,c:['#f4e090','#7fd36a']},
 canhchua: {n:'Canh chua cá',need:{cachua:1,cabong:1},e:90,buff:'fish',c:['#e88a3a','#f4d060']},
 cakho:    {n:'Cá kho tộ',need:{caloc:1,ot:1},e:110,buff:'mine',c:['#6a3a1a','#b86a2a']},
 chebap:   {n:'Chè bắp',need:{bap:2,sua:1},e:95,buff:'sp',c:['#f4e8c8','#f2c94c']},
 goicuon:  {n:'Gỏi cuốn',need:{tomcang:1,rauma:1,trung:1},e:120,buff:'sp',c:['#f4f0e8','#e07a5a']},
 xoinep:   {n:'Xôi nếp than',need:{luanep:2},e:85,c:['#4a2a4a','#8a5aa0']},
 canhbi:   {n:'Canh bí đỏ tôm',need:{bido:1,tomcang:1},e:160,buff:'mine',c:['#f08c2e','#f4c070']},
 lauca:    {n:'Lẩu cá đồng',need:{caro:1,caloc:1,catim:1,raumuong:1},e:220,buff:'fish',c:['#c84a2a','#f4d060']},
 suhaoxao: {n:'Su hào xào',need:{suhao:1,trung:1},e:90,buff:'sp',c:['#a5d68a','#f4e090']},
 namkho:   {n:'Nấm mối kho',need:{nammoi:2},e:100,buff:'mine',c:['#7a5a3a','#d8c0a0']}};
const BUFFN={sp:'Chạy nhanh',fish:'Câu dễ',mine:'Khai mỏ mạnh'};
const DISH_START=['rauxao','khoainuong','trungchien'];
for(const k in DISH){const D=DISH[k];ITEMS[k]={n:D.n,t:'food',price:Math.round(Object.entries(D.need).reduce((a,[i,n])=>a+(ITEMS[i]?ITEMS[i].price:5)*n,0)*1.6+20),e:D.e,buff:D.buff}}
// đồ chế biến: dưa muối từ rau, mứt từ trái/củ
const MUT_SRC=['duahau','cachua','bido','khoailang','bap','dautay'];
const MUOI_SRC=['raumuong','caingot','dauque','ot','catim','suhao','hanhla'];
for(const k of MUOI_SRC)if(CROPS[k])ITEMS['mu_'+k]={n:'Dưa '+CROPS[k].n.toLowerCase()+' muối',t:'artisan',price:Math.round(CROPS[k].price*2+25),e:20,src:k};
for(const k of MUT_SRC)if(CROPS[k])ITEMS['mt_'+k]={n:'Mứt '+CROPS[k].n.toLowerCase(),t:'artisan',price:Math.round(CROPS[k].price*2.3+30),e:30,src:k};
Object.assign(ITEMS,{bepcui:{n:'Bếp củi',t:'place',price:40},humuoi:{n:'Hũ muối dưa',t:'place',price:30},noimut:{n:'Nồi sên mứt',t:'place',price:35}});
Object.assign(SOLID_OBJ,{bepcui:1,humuoi:1,noimut:1});
BP_ITEM.push({id:'bepcui',n:'Bếp củi',out:1,need:{da:20,go:20},gold:200},{id:'humuoi',n:'Hũ muối dưa',out:1,need:{da:10,go:5},gold:150},{id:'noimut',n:'Nồi sên mứt',out:1,need:{da:15,quangdong:5},gold:250});
const MACH={humuoi:{src:MUOI_SRC,pre:'mu_',min:2*1440,verb:'muối'},noimut:{src:MUT_SRC,pre:'mt_',min:1440,verb:'sên'}};

function cookInit(){S.rec=S.rec||DISH_START.slice();S.buff=S.buff||null;S.cooked=S.cooked||{}}
for(const fn of['newGame','loadGame']){const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S)cookInit();return r}}
function learnDish(k){cookInit();if(S.rec.includes(k))return false;S.rec.push(k);return true}
const buffOn=k=>S&&S.buff&&S.buff.k===k&&S.buff.d===S.days;

// ---- chạm vào bếp/hũ/nồi (mọi bản đồ có đồ đặt)
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const m=curMap();const[tx,ty]=frontTile();const o=m&&m.obj[key(tx,ty)];
 if(o&&o.k==='bepcui'){const it=selItem();if(it&&it.id==='riu')return f();cookInit();return ui.open('bep')}
 if(o&&MACH[o.k]){const it=selItem();if(it&&it.id==='riu'&&!o.m)return f();return machine(m,o,tx,ty)}
 return f()}}
function machine(m,o,tx,ty){const M=MACH[o.k],it=selItem();
 if(o.m){if(o.m.done<=absMin()){if(addItem(o.m.id,o.m.n)){toast('Nhận '+o.m.n+' '+ITEMS[o.m.id].n);G.fx.push({k:'item',id:o.m.id,x:tx+.5,y:ty-.5,t:0,d:1});o.m=null;sfx('coin');if(m.wild)wDirty(wChunk(tx>>4,ty>>4))}return}
  toast('Đang '+M.verb+' '+ITEMS[o.m.id].n.toLowerCase()+', còn khoảng '+Math.ceil((o.m.done-absMin())/60)+' giờ.');return}
 if(!it||!M.src.includes(it.id)){toast((o.k==='humuoi'?'Cầm rau (muống, cải, đậu, ớt, cà, su hào, hành)':'Cầm trái hoặc củ (dưa, cà chua, bí, khoai, bắp, dâu)')+' rồi chạm vào.');return}
 const n=Math.min(5,countItem(it.id));takeItem(it.id,n);o.m={id:M.pre+it.id,n,done:absMin()+M.min};sfx('plant');toast('Bỏ vào '+n+' '+ITEMS[it.id].n.toLowerCase()+'. Xong sau '+(M.min/1440)+' ngày.');if(m.wild)wDirty(wChunk(tx>>4,ty>>4))}
// rìu gỡ máy đang trống
{const f=useItem;useItem=function(it,m,tx,ty,o){
 if(it.id==='riu'&&o&&(o.k==='bepcui'||MACH[o.k])){if(o.m){toast('Đang chế biến, chờ xong đã.');return}delete m.obj[key(tx,ty)];addItem(o.k,1);sfx('chop');G.swing=.28;return}
 const I=ITEMS[it.id];if(I&&I.t==='food'&&I.e){takeItem(it.id,1);S.energy=Math.min(S.emax,S.energy+I.e);if(I.hp!==undefined||S.hmax)S.hp=Math.min(S.hmax||100,(S.hp||0)+Math.round(I.e*.8));
  if(I.buff){S.buff={k:I.buff,d:S.days};toast('Ăn '+I.n+': +'+I.e+' sức · '+BUFFN[I.buff]+' cả ngày','lv')}else toast('Ăn '+I.n+': +'+I.e+' sức');sfx('eat');return}
 return f(it,m,tx,ty,o)}}
// hiệu ứng món ăn
{const f=movePlayer;movePlayer=function(dt){return f(buffOn('sp')?dt*1.25:dt)}}
{const f=fishPress;fishPress=function(){const F=G.fish,was=F&&F.phase;f();if(was==='bite'&&G.fish&&G.fish.phase==='reel'&&buffOn('fish'))G.fish.zw=Math.min(.6,G.fish.zw+.1)}}
if(typeof mineHit==='function'){const f=mineHit;mineHit=function(m,tx,ty,o){if(buffOn('mine')&&o)o.hp-=1;return f(m,tx,ty,o)}}

PANELS.bep=()=>{cookInit();const L=Object.keys(DISH).map(k=>{const D=DISH[k],ok=S.rec.includes(k),can=ok&&Object.entries(D.need).every(([i,n])=>countItem(i)>=n);
 return`<div class="rc${ok?'':' lk'}">${img(ok?k:'lock')}<div><b>${ok?esc(D.n):'???'}</b><small>${ok?'+'+D.e+' sức'+(D.buff?' · '+BUFFN[D.buff]:''):'Chưa biết cách nấu'}</small><div>${ok?needHTML(D.need):''}</div></div><button class="sb" data-cook="${k}" ${can?'':'disabled'}>Nấu</button></div>`}).join('');
 return['Bếp củi',`<div class="cols c3 ck">${L}</div><p class="dim hint">Công thức mới đến qua thư của dân làng.</p>`,1]};
$('#pn').addEventListener('click',e=>{const t=e.target.closest('button');if(!t||!t.dataset.cook)return;const k=t.dataset.cook,D=DISH[k];
 if(!Object.entries(D.need).every(([i,n])=>countItem(i)>=n))return;if(!addItem(k,1))return;for(const[i,n]of Object.entries(D.need))takeItem(i,n);
 S.cooked[k]=(S.cooked[k]||0)+1;toast('Đã nấu '+D.n);sfx('coin');ui.draw()});

// ---- hình vẽ
{const f=objSprite;objSprite=function(k,v=0){if(k!=='bepcui'&&!MACH[k])return f(k,v);const id='ck|'+k;if(OBJC[id])return OBJC[id];
 const H=k==='bepcui'?20:18;const[c,x]=mkCv(16,H);
 if(k==='bepcui'){P(x,1,8,14,10,'#9a5a3a');P(x,1,8,14,2,'#c07a52');P(x,2,17,12,3,'#6a3a22');P(x,5,12,6,5,'#2a1410');P(x,6,13,4,3,'#e8602a');P(x,7,13,2,2,'#ffd23f');
  P(x,2,4,12,4,'#4a4a52');P(x,3,4,10,1,'#7a7a82');P(x,3,2,10,2,'#5a5a62');P(x,7,0,2,2,'#3a3a40');P(x,1,9,1,8,'#7a4028')}
 else if(k==='humuoi'){P(x,3,4,10,13,'#8a5a32');P(x,2,7,12,8,'#8a5a32');P(x,4,5,3,10,'#b07a48');P(x,3,15,10,2,'#5a3418');P(x,4,1,8,4,'#6a3a1a');P(x,5,1,6,1,'#a06a3a');P(x,6,0,4,1,'#4a2a12');P(x,2,10,12,1,'#d8b088')}
 else{P(x,1,11,14,7,'#5a5a62');P(x,2,12,12,1,'#8a8a92');P(x,4,14,8,3,'#e8602a');P(x,5,15,6,1,'#ffd23f');P(x,2,4,12,7,'#c8a040');P(x,2,4,12,2,'#e8c860');P(x,1,4,14,1,'#8a6a20');P(x,14,6,2,1,'#8a6a20')}
 return OBJC[id]={c:outline(c),ox:-1,oy:-(H-16)-1}}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const I=ITEMS[k];let fn=null;
 if(DISH[k]){const[a,b]=DISH[k].c;fn=p=>{if(k==='cakho'){p(3,6,10,8,'#6a3a22');p(2,7,12,6,'#8a4a2a');p(4,5,8,3,a);p(5,5,4,1,b);p(1,8,1,3,'#6a3a22');p(14,8,1,3,'#6a3a22')}
  else if(k==='goicuon'){p(1,9,14,4,'#e8e8e8');for(const o of[2,7]){p(o,5,6,5,a);p(o+1,6,2,2,b);p(o+3,7,1,2,'#7fd36a')}}
  else if(k==='khoainuong'){p(2,6,12,6,a);p(3,5,10,2,'#9a4a5a');p(5,7,5,3,b);p(6,8,2,1,'#ffe080')}
  else if(k==='trungchien'){p(1,8,14,5,'#d8d8e0');p(3,6,10,6,'#fff8e0');p(6,7,4,3,'#f4b020');p(4,6,1,1,b);p(11,9,1,1,b);p(9,10,1,1,b)}
  else if(k==='lauca'){p(2,5,12,9,'#5a5a62');p(1,6,1,3,'#5a5a62');p(14,6,1,3,'#5a5a62');p(3,5,10,3,a);p(5,5,3,1,b);p(9,6,2,1,'#7fd36a');p(4,13,8,2,'#e8602a')}
  else if(k==='xoinep'||k==='rauxao'||k==='suhaoxao'){p(1,10,14,3,'#e8e4dc');p(2,12,12,1,'#b8b4ac');p(3,6,10,5,a);p(4,5,8,2,b);p(6,7,2,1,b);p(9,8,2,1,'#fff')}
  else{p(2,7,12,6,'#e8e4dc');p(3,12,10,2,'#b8b4ac');p(3,6,10,3,a);p(5,6,3,1,b);p(9,7,2,1,b);p(4,2,1,3,'#fff8');p(8,1,1,4,'#fff8')}}}
 else if(I&&I.src&&(k.startsWith('mu_')||k.startsWith('mt_'))){const C=CROPS[I.src],fc=C.fruit,mt=k.startsWith('mt_');fn=p=>{p(3,4,10,11,mt?'#e8e0d0':'#a06a3a');p(2,6,12,7,mt?'#e8e0d0':'#a06a3a');p(4,6,8,7,fc);p(5,7,2,4,'#fff6');p(4,2,8,3,mt?'#c84a3a':'#6a3a1a');p(5,2,6,1,mt?'#e86a5a':'#8a5a2a');if(mt)p(3,4,10,1,'#f4f0e8')}}
 else if(k==='bepcui'||MACH[k]){const s=objSprite(k);x.save();x.translate(X,Y);const sc=Sz/(s.c.height);x.scale(sc,sc);x.drawImage(s.c,(s.c.height-s.c.width)/2,0);x.restore();return}
 if(fn){x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);fn((a,b,w,h,c)=>P(x,a,b,w,h,c));x.restore();return}return f(x,k,X,Y,Sz)}}
// bong bóng báo xong
function machBubbles(D,obj){for(const k in obj){const o=obj[k];if(!o||!MACH[o.k]||!o.m||o.m.done>absMin())continue;const[X,Y]=k.split(',').map(Number);D.push([Y+.95,9,x=>bubble(x,X*16+8,Y*16-14,o.m.id)])}}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(m.wild){const cx=Math.floor(S.px)>>4,cy=Math.floor(S.py)>>4;for(let j=-1;j<=1;j++)for(let i=-2;i<=2;i++){const C=WC.get((cx+i)+','+(cy+j));if(C)machBubbles(D,C.o)}}else if(m.obj)machBubbles(D,m.obj)}}
