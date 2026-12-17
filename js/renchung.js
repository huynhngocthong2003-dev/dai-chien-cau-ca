'use strict';
// ================= TỰ RÈN VŨ KHÍ, NUNG QUẶNG Ở THẾ GIỚI CHUNG =================
// Đe rèn: đặt ở vườn hay ở Miền Hoang (kể cả Thế giới chung). Chạm đe để tự rèn vũ khí:
// không mất tiền công Chú Ba, nhưng tốn thêm than đá đốt lửa.
// Lò nung quặng giờ đặt và dùng được ở Miền Hoang. Ở Thế giới chung, lò ghi tên chủ: chỉ chủ lò lấy được thỏi.
ITEMS.deren={n:'Đe rèn',t:'place',price:60,d:'Đặt ở vườn hoặc Miền Hoang. Chạm đe để tự rèn vũ khí, tốn thêm than đá.'};
SOLID_OBJ.deren=1;
BP_ITEM.push({id:'deren',n:'Đe rèn',out:1,need:{da:20,go:10,thoidong:2},gold:0});
ITEMS.lonung.d='Đặt ở vườn hoặc Miền Hoang. Cầm 5 quặng, có 1 than đá, chạm lò để nung ra thỏi. Lấy rìu để dời lò.';
// tự rèn: vật liệu như ở lò rèn Chú Ba, thêm than, không mất tiền công
const tuNeed=F=>Object.assign({},F.need,F.id==='rua'?{}:{than:2});
PANELS.deren=()=>{const rows=forgeList().map(F=>{const N=tuNeed(F),has=countItem(F.id)>0,can=!has&&Object.entries(N).every(([i,n])=>countItem(i)>=n);
 return`<div class="sr">${img(F.id)}<div><b>${esc(ITEMS[F.id].n)}</b><small>Sát thương ${WEAP[F.id].dmg}</small><div>${needHTML(N)}</div></div><button class="sb" data-turen="${F.id}" ${can?'':'disabled'}>${has?'Đã có':'Rèn'}</button></div>`}).join('');
 return['Đe rèn',`<div class="cols">${rows}</div>`,1]};
$('#pn').addEventListener('click',e=>{if(PN!=='deren')return;const t=e.target.closest('[data-turen]');if(!t||t.disabled)return;const F=FORGE.find(q=>q.id===t.dataset.turen);if(!F||countItem(F.id))return;
 const N=tuNeed(F);if(!Object.entries(N).every(([i,n])=>countItem(i)>=n)){toast('Chưa đủ vật liệu.');sfx('no');return}
 for(const[i,n]of Object.entries(N))takeItem(i,n);addItem(F.id,1);S.st.turen=(S.st.turen||0)+1;sfx('lv');toast('Tự tay rèn xong '+ITEMS[F.id].n+'!','lv');if(typeof save==='function')save();ui.draw()});

// ---- lò nung ở Miền Hoang: tính giờ thật để ai xem cũng như nhau
const RC_MS={quangdong:126000,quangsat:210000,quangvang:294000,quangbac:252000,quangbk:378000};// ~3, 5, 7 giờ trong game
const rcMine=o=>!o.by||!(typeof NET!=='undefined'&&NET.on&&NET.user)||o.by===NET.user.id;
function rcFurnace(m,o,tx,ty){const it=selItem();
 if(o.m){if(!rcMine(o)){toast('Lò của '+(o.bn||'người khác')+'.');return}
  const left=o.m.rt?o.m.rt-Date.now():(o.m.done-absMin())*700;
  if(left<=0){if(addItem(o.m.id,o.m.n||1)){toast('Nhận '+(o.m.n||1)+' '+ITEMS[o.m.id].n);G.fx.push({k:'item',id:o.m.id,x:tx+.5,y:ty-.5,t:0,d:1});o.m=null;o.v=0;sfx('coin');chunkDirty(m,tx,ty)}return}
  toast('Đang nung '+ITEMS[o.m.id].n.toLowerCase()+', còn khoảng '+Math.max(1,Math.ceil(left/42000))+' giờ.');return}
 if(!it||!SMELT[it.id]){toast('Cầm 5 quặng rồi chạm lò (cần thêm 1 than đá).');return}
 if(countItem(it.id)<5){toast('Cần 5 '+ITEMS[it.id].n.toLowerCase()+' cho một thỏi.');sfx('no');return}
 if(countItem('than')<1){toast('Cần 1 than đá để đốt lò.');sfx('no');return}
 takeItem(it.id,5);takeItem('than',1);o.m={id:SMELT[it.id],n:1,rt:Date.now()+RC_MS[it.id]};o.v=1;
 if(typeof NET!=='undefined'&&NET.on&&NET.user){o.by=NET.user.id;o.bn=NET.name||''}S.st.smelt=(S.st.smelt||0)+1;sfx('plant');chunkDirty(m,tx,ty);toast('Đã cho quặng vào lò. Chờ vài tiếng rồi quay lại lấy thỏi.')}
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const m=curMap();if(!m)return f();const[tx,ty]=frontTile(),o=m.obj[key(tx,ty)];if(!o)return f();const it=selItem();
 if(o.k==='deren'){if(it&&it.id==='riu'){if(typeof netBlocked==='function'&&netBlocked(tx,ty))return;delete m.obj[key(tx,ty)];addItem('deren',1);sfx('chop');G.swing=.28;chunkDirty(m,tx,ty);return}return ui.open('deren')}
 if(o.k==='lonung'&&m.wild){if(it&&it.id==='riu'){if(o.m){toast('Lò đang nung, chờ xong đã.');return}if(typeof netBlocked==='function'&&netBlocked(tx,ty))return;delete m.obj[key(tx,ty)];addItem('lonung',1);sfx('chop');G.swing=.28;chunkDirty(m,tx,ty);return}
  return rcFurnace(m,o,tx,ty)}
 return f()}}
// khói, thỏi xong ở lò ngoài Miền Hoang
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!m||!m.wild)return;const px0=Math.floor(S.px),py0=Math.floor(S.py);
 for(let y=py0-12;y<=py0+12;y++)for(let x=px0-18;x<=px0+18;x++){const o=m.obj[key(x,y)];if(!o||o.k!=='lonung'||!o.m)continue;
  D.push([y+.95,9,c=>{const ready=o.m.rt?o.m.rt<=Date.now():o.m.done<=absMin();if(ready&&rcMine(o))bubble(c,x*16+8,y*16-18,o.m.id);else{c.fillStyle='rgba(200,200,200,.5)';for(let i=0;i<3;i++){const t=(G.t*.7+i/3)%1;c.globalAlpha=.6*(1-t);c.beginPath();c.arc(x*16+8+Math.sin(t*6+i)*2,y*16-12-t*14,1.5+t*3,0,7);c.fill()}c.globalAlpha=1}}])}}}
// hình đe rèn
function rcDe(x){P(x,2,5,12,3,'#5a5e66');P(x,2,5,12,1,'#9aa0aa');P(x,0,6,3,2,'#5a5e66');P(x,5,8,6,3,'#4a4e56');P(x,3,11,10,3,'#3a3e46');P(x,3,14,10,1,'#2a2a30');px(x,6,6,'#c8ced8');px(x,9,6,'#c8ced8')}
{const f=objSprite;objSprite=function(k,v=0){if(k!=='deren')return f(k,v);const id='deren|0';if(OBJC[id])return OBJC[id];const[c,x]=mkCv(16,16);P(x,1,14,14,2,'#6e4628');rcDe(x);return OBJC[id]={c:outline(c),ox:0,oy:-2}}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(k!=='deren')return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);rcDe(x);x.restore()}}
GOALS.push({k:'turen',n:'Làm Đe rèn, tự tay rèn một vũ khí',t:s=>s.st&&s.st.turen>=1});
