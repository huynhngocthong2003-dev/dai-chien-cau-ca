'use strict';
// ================= ĐỒ SĂN: BÀN THỦ CÔNG, ÁO GIÁP, BẪY THÚ · TẶNG ĐỒ CHO NGƯỜI CHƠI KHÁC =================
Object.assign(ITEMS,{aoda:{n:'Áo da',t:'gear',price:220,arm:.2},giapnanh:{n:'Giáp nanh',t:'gear',price:520,arm:.35},bay:{n:'Bẫy thú',t:'place',price:30},muilong:{n:'Mũ lông trĩ',t:'gear',price:160,arm:.08}});
SOLID_OBJ.bay=1;
const MAY=[{id:'aoda',n:'Áo da',need:{dathu:4,longvu:6},d:'Bớt 20% sát thương'},{id:'muilong',n:'Mũ lông',need:{longvu:10,dathu:1},d:'Bớt thêm 8% sát thương'},
 {id:'giapnanh',n:'Giáp nanh',need:{dathu:6,nanhheo:4,thoisat:2},d:'Bớt 35% sát thương (thay áo da)'},{id:'bay',n:'Bẫy thú ×2',out:2,need:{go:12,dathu:1},d:'Đặt ở Miền Hoang, để qua đêm'}];
const armor=()=>{let a=countItem('giapnanh')?.35:countItem('aoda')?.2:0;if(countItem('muilong'))a+=.08;return a};
{const f=hurt;hurt=function(n,from){const a=armor();return f(a?Math.max(1,Math.round(n*(1-a))):n,from)}}
GOALS.push({k:'aoda',n:'May một chiếc áo da',t:s=>s.got&&s.got.aoda},{k:'bay',n:'Bẫy được thú',t:s=>s.st&&s.st.trap>=1});

PANELS.may=()=>{const L=MAY.map(r=>{const can=Object.entries(r.need).every(([i,n])=>countItem(i)>=n);return`<div class="rc">${img(r.id)}<div><b>${esc(r.n)}</b><small>${esc(r.d)}</small><div>${needHTML(r.need)}</div></div><button class="sb" data-may="${r.id}" ${can?'':'disabled'}>Làm</button></div>`}).join('');
 return['Bàn thủ công',`<div class="cols ck">${L}</div><p class="dim hint">Đồ mặc chỉ cần để trong túi là có tác dụng. Hiện bớt ${Math.round(armor()*100)}% sát thương.</p>`,1]};
$('#pn').addEventListener('click',e=>{const t=e.target.closest('[data-may]');if(!t)return;const r=MAY.find(q=>q.id===t.dataset.may);if(!r||!Object.entries(r.need).every(([i,n])=>countItem(i)>=n))return;
 if(!addItem(r.id,r.out||1))return;for(const[i,n]of Object.entries(r.need))takeItem(i,n);toast('Đã làm '+r.n);sfx('coin');ui.draw()});

const TRAP_GAME=12*60,TRAP_REAL=15*60*1000;
const trapReady=o=>typeof NET!=='undefined'&&NET.on?Date.now()-(o.rt||0)>=TRAP_REAL:absMin()-(o.at||0)>=TRAP_GAME;
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const m=curMap();if(!m)return f();const[tx,ty]=frontTile(),k=key(tx,ty),o=m.obj[k],it=selItem();
 if(o&&o.k==='ban'&&!(it&&it.id==='riu')&&(m.home||m.wild))return ui.open('may');
 if(o&&o.k==='bay'&&m.wild&&!(it&&it.id==='riu')){if(!trapReady(o)){toast('Bẫy chưa có gì. Để qua đêm rồi quay lại.');return}
  o.at=absMin();o.rt=Date.now();if(m.wild)wDirty(wChunk(tx>>4,ty>>4));
  if(Math.random()<.3){toast('Bẫy trống, thú sổng mất rồi.');return}const b=wInfo(tx,ty)[1],L=b===2?['thitvit','thitvit','thitga']:b===1?['thitga','thitho']:['thitho','thitho','thitga'];const id=L[Math.random()*L.length|0];
  if(addItem(id,1)){S.st.trap=(S.st.trap||0)+1;G.fx.push({k:'item',id,x:tx+.5,y:ty,t:0,d:.9});toast('Bẫy được: '+ITEMS[id].n);sfx('pick');if(Math.random()<.35)addItem('longvu',1)}return}
 return f()}}
{const f=useItem;useItem=function(it,m,tx,ty,o){const k=key(tx,ty);
 if(it.id==='bay'&&!m.wild){toast('Bẫy thú đặt ở Miền Hoang.');return}
 if(it.id==='riu'&&o&&o.k==='bay'){delete m.obj[k];addItem('bay',1);if(m.wild)wDirty(wChunk(tx>>4,ty>>4));sfx('chop');G.swing=.28;return}
 const r=f(it,m,tx,ty,o);const n=m.obj[k];if(it.id==='bay'&&n&&n.k==='bay'&&n.at==null){n.at=absMin();n.rt=Date.now();n.pl=1;if(m.wild)wDirty(wChunk(tx>>4,ty>>4))}return r}}
{const f=objSprite;objSprite=function(k,v=0){if(k!=='bay')return f(k,v);const id='h2|bay';if(OBJC[id])return OBJC[id];const[c,x]=mkCv(16,16);const p=(a,b,w,h,cl)=>P(x,a,b,w,h,cl);
 p(1,12,14,3,'#6e4628');p(1,12,14,1,'#a06c40');for(let i=1;i<16;i+=3)p(i,3,1,10,'#8a5a32');p(1,3,14,1,'#a87240');p(1,7,14,1,'#8a5a32');p(13,1,2,3,'#6e4628');p(5,9,4,3,'#e8c040');
 return OBJC[id]={c:outline(c),ox:-1,oy:-1}}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(!['aoda','giapnanh','bay','muilong'].includes(k))return f(x,k,X,Y,Sz);
 if(k==='bay'){const s=objSprite('bay');x.save();x.translate(X,Y);x.scale(Sz/18,Sz/18);x.drawImage(s.c,0,0);x.restore();return}
 x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);
 if(k==='muilong'){p(3,8,10,5,'#8a5a32');p(2,12,12,2,'#6e4628');p(4,8,8,1,'#a87240');p(9,2,2,7,'#2a6a4a');p(11,1,2,6,'#c8501e');p(10,0,1,3,'#e8a030')}
 else{const a=k==='aoda'?['#a8783a','#c8985a','#7a5228']:['#6a5a4a','#8a7a6a','#4a3a2e'];p(3,3,10,11,a[0]);p(1,3,3,6,a[0]);p(12,3,3,6,a[0]);p(5,2,6,2,a[2]);p(6,3,4,2,'#00000000');p(4,5,8,1,a[1]);p(7,5,2,9,a[2]);p(3,13,10,1,a[2]);
  if(k==='giapnanh'){for(const[i,j]of[[4,7],[10,7],[4,10],[10,10]]){p(i,j,2,2,'#f4ecd0');p(i,j+2,1,1,'#f4ecd0')}p(1,3,3,2,'#a8a8b0');p(12,3,3,2,'#a8a8b0')}else{p(4,8,2,1,a[1]);p(10,10,2,1,a[1])}}
 x.restore()}}

// ---------- tặng đồ cho người chơi khác (Thế giới chung) ----------
function giftPeer(){if(typeof NET==='undefined'||!NET.on||!NET.ch||S.map!=='hoang')return null;const it=selItem();if(!it||!ITEMS[it.id]||['tool','weapon'].includes(ITEMS[it.id].t))return null;
 const[dx,dy]=DIRV[S.dir],hx=S.px+dx*.9,hy=S.py+dy*.9;let best=null,bd=1.1;for(const id in NET.peers){const P=NET.peers[id];if(P.map!=='hoang')continue;const d=Math.hypot(P.x-hx,P.y-hy);if(d<bd){bd=d;best=id}}return best}
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const to=giftPeer();if(!to)return f();const it=selItem(),P=NET.peers[to],id=it.id,n=it.n;
 ui.confirm(`Tặng ${n>1?n+' ':''}${ITEMS[id].n} cho ${P.n||'bạn ấy'}?`,()=>{if(countItem(id)<n)return;takeItem(id,n);NET.ch.send({type:'broadcast',event:'g',payload:{id:NET.user.id,nm:NET.name,to,it:id,n}});toast('Đã tặng '+ITEMS[id].n+' cho '+(P.n||'bạn'));sfx('coin')})}}
function giftMsg(ev,q){if(!q||!NET.user||q.to!==NET.user.id||!ITEMS[q.it])return;const n=Math.max(1,Math.min(999,q.n|0));
 if(ev==='g'){if(addItem(q.it,n)){toast(String(q.nm||'?').slice(0,24)+' tặng bạn '+n+' '+ITEMS[q.it].n,'lv');sfx('coin')}else NET.ch.send({type:'broadcast',event:'gr',payload:{to:q.id,it:q.it,n,nm:NET.name}})}
 else if(ev==='gr'){addItem(q.it,n);toast(String(q.nm||'?').slice(0,24)+' đầy túi, đồ đã trả lại bạn.')}}
// Anh Khoa chỉ cách săn lần đầu đi sâu vào Miền Hoang; chưa có vũ khí thì cho dao rựa
{const f=update;update=function(dt){f(dt);if(mode!=='play'||G.pause||G.dlgNext||!S||S.map!=='hoang'||S.st.huntIntro)return;if(Math.hypot(S.px-WO,S.py-WO)<20)return;
 S.st.huntIntro=1;const arm=['rua','kiemdong','kiemsat','kiemngoc'].some(k=>countItem(k));if(!arm)addItem('rua',1);
 ui.say('anhkhoa',['Ê, đi xa vậy là bắt đầu đụng thú rồi đó.','Thỏ, gà rừng, vịt trời thấy người là chạy. Heo rừng, sói ban đêm với gấu núi thì dữ lắm, coi chừng.',arm?'Cầm dao hay kiếm mà chém, hạ được là có thịt.':'Nè, cầm cây dao rựa này phòng thân. Cầm dao mà chém, hạ được là có thịt.','Thịt đem về bếp nấu, hoặc bỏ thùng bán. Da với lông thì lên cái bàn trong nhà mà may áo, làm bẫy.'],'',1)}}
