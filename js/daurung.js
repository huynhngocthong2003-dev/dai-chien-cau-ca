'use strict';
// ================= DÂU RỪNG =================
// Mùa hè, một số bụi cây ra quả dâu rừng đỏ. Tay không (hoặc cầm đồ không phải công cụ) chạm vào để hái; 3 ngày sau quả chín lại.
// Hoa sen chỉ mọc dưới nước: dọn những bông sen "đồ hái" cũ còn nằm trên cỏ.
Object.assign(ITEMS,{daurung:{n:'Dâu rừng',t:'forage',price:30,e:12}});
GOALS.push({k:'daurung',n:'Hái 10 chùm dâu rừng',t:s=>s.st&&s.st.dau>=10});
const DAU_DAYS=3;
const dauBush=d=>d&&d.k==='bush'&&((d.v||0)%5)%2===1;
const dauReady=(k,d)=>S.season===1&&dauBush(d)&&!(S.dauR&&S.dauR[S.map+'|'+k]>S.days-DAU_DAYS);
{const f=act;act=function(){if(G.fish||G.pause||G.place||G.zz)return f();const m=curMap();if(!m)return f();const[tx,ty]=frontTile(),k=key(tx,ty),d=m.deco[k],it=selItem();
 if(!dauBush(d)||S.season!==1)return f();const tool=it&&ITEMS[it.id]&&['tool','weapon'].includes(ITEMS[it.id].t);if(tool)return f();
 if(!dauReady(k,d)){toast('Bụi này mới hái, '+DAU_DAYS+' ngày sau quả mới chín lại.');return}
 const n=1+(Math.random()<.35?1:0);if(!addItem('daurung',n))return;S.dauR=S.dauR||{};S.dauR[S.map+'|'+k]=S.days;S.st.dau=(S.st.dau||0)+1;
 G.swing=.25;sfx('pick');pop(tx,ty,'#e8384a');if(typeof gainXp==='function')gainXp('forage',4);G.fx.push({k:'item',id:'daurung',x:tx+.5,y:ty+.4,t:0,d:.8});
 if(!S.dauTip){S.dauTip=1;toast('Hái được dâu rừng. Bụi này '+DAU_DAYS+' ngày sau lại có quả.')}}}
// quả trên bụi: vẽ đè lên hình bụi cây khi còn quả
{const f=drawObj;drawObj=function(x,k,X,Y,t,v){f(x,k,X,Y,t,v);if(k!=='bush'||!S||S.season!==1||!(v%2))return;const m=curMap();if(!m)return;
 const tx=Math.floor(X/16),ty=Math.floor(Y/16),kk=key(tx,ty),d=m.deco[kk];if(!d||d.k!=='bush'||!dauReady(kk,d))return;
 let h=(tx*73856093^ty*19349663)>>>0;const R=()=>{h=(h*1103515245+12345)>>>0;return(h>>>8)/16777216};
 for(let i=0;i<5;i++){const a=X-1+3+(R()*10|0),b=Y-7+9+(R()*8|0);x.fillStyle='#e8384a';x.fillRect(a,b,2,2);x.fillStyle='#ffb0b0';x.fillRect(a,b,1,1)}}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(k!=='daurung')return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);
 p(6,1,4,2,'#3f8a2e');p(7,0,2,4,'#2a6a20');for(const[a,b]of[[3,5],[8,4],[5,9],[10,9]]){p(a,b,4,4,'#c8203a');p(a+1,b-1,2,1,'#c8203a');p(a,b,1,1,'#ff8aa0');p(a+2,b+2,1,1,'#ffd0a0')}x.restore()}}
// dọn dấu hái cũ, dọn sen nằm trên cỏ
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);try{if(S&&S.dauR)for(const k in S.dauR)if(S.dauR[k]<S.days-DAU_DAYS)delete S.dauR[k]}catch(e){}return r}}
function dauSenLand(){try{for(const id in G.maps){const m=G.maps[id];if(!m||m.wild||!m.obj)continue;for(const k in m.obj){const o=m.obj[k];if(o&&o.k==='hoasen'&&o.f&&!o.f.push)delete m.obj[k]}}}catch(e){}}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);dauSenLand();return r}});
// ================= TÁO MÈO: quả trên cây lớn =================
// Cây ăn trái lớn (ô 'A') ra quả táo mèo đỏ vào mùa hè. Tay không chạm gốc cây để hái; 4 ngày sau ra quả lại. Cầm rìu thì vẫn chặt cây như cũ.
Object.assign(ITEMS,{taomeo:{n:'Táo mèo',t:'forage',price:40,e:16},camsanh:{n:'Cam sành',t:'forage',price:45,e:18}});
const TAO_DAYS=4,TAO_Q=()=>S.season===2?'camsanh':'taomeo';
function taoBare(x,y){if(!S||(S.season!==1&&S.season!==2))return true;const t=S.tao&&S.tao[S.map+'|'+key(x,y)];return t!=null&&t>S.days-TAO_DAYS}
{const f=act;act=function(){if(G.fish||G.pause||G.place||G.zz)return f();const m=curMap();if(!m)return f();const[tx,ty]=frontTile(),it=selItem();
 if(m.get(tx,ty)!=='A')return f();const I=it&&ITEMS[it.id];if(I&&(it.id==='riu'||I.t==='weapon'||typeof WEAP!=='undefined'&&WEAP[it.id]))return f();
 if(taoBare(tx,ty)){toast(S.season===0?'Cây đang ra hoa, hè có táo mèo, thu có cam.':S.season===3?'Mùa đông cây nghỉ, hè và thu mới có quả.':'Cây này mới hái, '+TAO_DAYS+' ngày sau mới có quả lại.');return}
 const q=TAO_Q(),n=2+(Math.random()<.4?1:0);if(!addItem(q,n))return;S.tao=S.tao||{};S.tao[S.map+'|'+key(tx,ty)]=S.days;S.st.tao=(S.st.tao||0)+1;
 G.swing=.25;G.shake=.06;sfx('pick');pop(tx,ty,q==='camsanh'?'#f8a830':'#e8384a');if(typeof gainXp==='function')gainXp('forage',5);G.fx.push({k:'item',id:q,x:tx+.5,y:ty-.6,t:0,d:.9});
 toast('Hái được '+n+' quả '+ITEMS[q].n.toLowerCase()+'.'+(S.taoTip?'':' Cây này '+TAO_DAYS+' ngày sau lại có quả.'));S.taoTip=1}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(k!=='camsanh')return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);
 p(7,1,1,3,'#5a3a1a');p(8,2,4,2,'#3f8a2e');p(3,5,10,9,'#2a6a1a');p(4,4,8,11,'#2a6a1a');p(4,5,8,8,'#d8901a');p(5,5,6,5,'#f8b030');p(5,6,2,2,'#ffe0a0');p(9,10,3,3,'#5a9a2a');x.restore()}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(k!=='taomeo')return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);
 p(7,1,1,3,'#5a3a1a');p(8,2,3,2,'#3f8a2e');p(3,5,10,9,'#a8182a');p(4,4,8,11,'#a8182a');p(4,5,8,8,'#d8283a');p(5,6,2,2,'#ff8a9a');p(6,13,4,1,'#7a1020');x.restore()}}
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);try{if(S&&S.tao)for(const k in S.tao)if(S.tao[k]<S.days-TAO_DAYS)delete S.tao[k]}catch(e){}return r}}
// bản lưu cũ: lịch hái dâu từng nằm chung tên S.dau với cơn đau bụng (cầu cá tra) khiến nhân vật đau bụng mãi, mất sức
function dauFix(){if(S&&S.dau&&typeof S.dau==='object'&&typeof S.dau.left!=='number'){S.dauR=Object.assign(S.dauR||{},S.dau);S.dau=null}}
['loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);try{if(r!==false)dauFix()}catch(e){}return r}});
{const f=update;update=function(dt){try{dauFix()}catch(e){}return f(dt)}}
