'use strict';
// ================= KHỐI XÂY DỰNG & KHAI THÁC TỰ DO =================
// Chặt cây lấy gỗ, đào vách núi lấy đá/quặng, đặt từng khối để tự dựng nhà: tường, cửa, cửa sổ, rương, giường, bàn ghế.
const BLK=[
 {id:'tuonggo',o:'tgo',n:'Tường gỗ ×5',out:5,need:{go:4},solid:1},
 {id:'tuonggach',o:'tgach',n:'Tường gạch ×5',out:5,need:{da:6,than:1},solid:1},
 {id:'tuongda',o:'tuong',n:'Tường đá ×5',out:5,need:{da:10},solid:1},
 {id:'cuaso',o:'kinh',n:'Cửa sổ ×4',out:4,need:{da:2,thachanh:1},solid:1},
 {id:'cuago',o:'cua',n:'Cửa gỗ',out:1,need:{go:6},solid:0},
 {id:'daplat',n:'Đá lát ×10',out:10,need:{da:10}},
 {id:'sango',n:'Sàn gỗ ×10',out:10,need:{go:10}},
 {id:'ruonggo',o:'rg',n:'Rương gỗ',out:1,need:{go:12},solid:1},
 {id:'giuong',o:'giuong',n:'Giường',out:1,need:{go:10,co:10},solid:1},
 {id:'ban',o:'ban',n:'Bàn gỗ',out:1,need:{go:6},solid:1},
 {id:'ghe',o:'ghe',n:'Ghế gỗ',out:1,need:{go:3},solid:1},
 {id:'leu',o:'leu',n:'Lều trại',out:1,need:{go:25,co:20}},
 {id:'cotmoc',o:'cotmoc',n:'Cột mốc',out:1,need:{da:30,quangdong:5}},
 {id:'cokhu',o:'co',n:'Cờ giữ đất',out:1,need:{go:10,co:5},gold:500}];
const BLKO={};for(const b of BLK)if(b.o)BLKO[b.o]=b;
Object.assign(ITEMS,{tuonggo:{n:'Tường gỗ',t:'place',price:2},tuonggach:{n:'Tường gạch',t:'place',price:4},cuaso:{n:'Cửa sổ',t:'place',price:6},cuago:{n:'Cửa gỗ',t:'place',price:8},
 ruonggo:{n:'Rương gỗ',t:'place',price:15},giuong:{n:'Giường',t:'place',price:20},ban:{n:'Bàn gỗ',t:'place',price:8},ghe:{n:'Ghế gỗ',t:'place',price:4},cokhu:{n:'Cờ giữ đất',t:'place',price:0},caynon:{n:'Cây non',t:'place',price:10}});
for(const b of BLK)if(b.o&&!PLACE_OBJ[b.id]&&!['leu','cotmoc'].includes(b.id))PLACE_OBJ[b.id]=b.o;PLACE_OBJ.caynon='cayn';
Object.assign(SOLID_OBJ,{tgo:1,tgach:1,kinh:1,rg:1,giuong:1,ban:1,ghe:1,co:1});
// các món này chuyển sang tab "Khối xây" cho gọn
{const mv=['leu','cotmoc','daplat','sango','tuongda'];for(let i=BP_ITEM.length-1;i>=0;i--)if(mv.includes(BP_ITEM[i].id))BP_ITEM.splice(i,1)}
GOALS.push({k:'chat',n:'Chặt một cây lớn ở Miền Hoang',t:s=>s.st&&s.st.tree>=1},{k:'nha',n:'Tự xây nhà: 12 khối tường',t:s=>s.st&&s.st.wall>=12});

// ---- bảng thiết kế: tab Khối xây
{const f=PANELS.build;PANELS.build=()=>{if(PNtab!==4){const r=f();r[1]=r[1].replace('</div>','<button data-tab="4">Khối xây</button></div>');return r}
 const sv=PNtab;PNtab=2;const r=f();PNtab=sv;const bar=r[1].slice(0,r[1].indexOf('</div>')).replace(' class="on"',' class=""');
 const L=BLK.map(b=>{const can=S.gold>=(b.gold||0)&&Object.entries(b.need).every(([id,n])=>countItem(id)>=n);return`<div class="rc">${img(b.id)}<div><b>${esc(b.n)}</b><div>${needHTML(b.need)}${b.gold?`<span class="nd">${img('coin','sm')}${b.gold}</span>`:''}</div></div><button class="sb" data-bpk="${b.id}" ${can?'':'disabled'}>Làm</button></div>`}).join('');
 r[1]=bar+'<button class="on" data-tab="4">Khối xây</button></div><div class="cols c3 bk">'+L+'</div><p class="dim">Đặt như hạt giống. Rìu gỡ khối, cuốc gỡ nền lát. Chặt cây (rìu) và đào vách núi (cuốc) ở Miền Hoang.</p>';return r}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('button');if(!t||!t.dataset.bpk)return;const b=BLK.find(q=>q.id===t.dataset.bpk);
 if(!b||S.gold<(b.gold||0)||!Object.entries(b.need).every(([id,n])=>countItem(id)>=n))return;if(!addItem(b.id,b.out))return;for(const[id,n]of Object.entries(b.need))takeItem(id,n);S.gold-=b.gold||0;toast('Đã làm '+b.n);sfx('coin');ui.draw()});

// ---- khai thác: chặt cây lớn, đào vách núi (chỉ ở Miền Hoang)
const HIT={};
function chunkDirty(m,x,y){if(m.wild)wDirty(wChunk(x>>4,y>>4))}
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const m=curMap();if(!m||!m.wild)return blkAct(m,f);const[tx,ty]=frontTile(),k=key(tx,ty),t=m.get(tx,ty),it=selItem();
 if(it&&it.id==='riu'&&t==='T'&&!m.obj[k]){if(G.atk>0)return;G.atk=.25;if(!useEnergy(3))return;sfx('chop');G.swing=.28;G.shake=.1;pop(tx,ty,'#5a8a3a');const need=Math.max(1,4-S.tools.riu);HIT[k]=(HIT[k]||0)+1;if(HIT[k]<need)return;delete HIT[k];
  m.set(tx,ty,'G');m.obj[k]={k:'stump',hp:2};const n=5+(Math.random()*3|0);addItem('go',n);G.fx.push({k:'item',id:'go',x:tx+.5,y:ty,t:0,d:1});if(Math.random()<.4)addItem('caynon',1);gainXp('forage',8);S.st.tree=(S.st.tree||0)+1;toast('+'+n+' Gỗ');return}
 if(it&&it.id==='cuoc'&&(t==='k0'||t==='j0')){if(G.atk>0)return;G.atk=.25;if(!useEnergy(3))return;sfx('rock');G.swing=.28;G.shake=.08;pop(tx,ty,'#8a7a6a');const need=Math.max(1,4-S.tools.cuoc);HIT[k]=(HIT[k]||0)+1;if(HIT[k]<need)return;delete HIT[k];
  m.set(tx,ty,'R');if(m.get(tx,ty-1)==='k0')m.set(tx,ty-1,'j0');const d=Math.hypot(tx-WO,ty-WO),tier=d<120?0:d<320?1:2,L=[['da',2+(Math.random()*2|0)]];const q=Math.random();
  if(q<.12)L.push([rareCut(['quangdong','quangsat','quangvang'][tier]),1]);else if(q<.2)L.push(['than',1]);else if(q<.215)L.push([['thachanh','ngoclam','hongngoc'][tier],1]);
  for(const[id,n]of L)if(addItem(id,n))G.fx.push({k:'item',id,x:tx+.5,y:ty+.3,t:0,d:.9});gainXp('mine',4+tier*2);return}
 return blkAct(m,f)}}
// chạm khối: mở rương, ngủ giường, mở/đóng cửa
function blkAct(m,f){if(!m)return f();const[tx,ty]=frontTile(),k=key(tx,ty),o=m.obj[k];
 if(o&&o.k==='rg'){const it=selItem();if(it&&it.id==='riu')return f();G.rg={m,k,x:tx,y:ty};return ui.open('rg')}
 if(o&&o.k==='giuong'){const it=selItem();if(it&&it.id==='riu')return f();return ui.confirm('Ngủ ở giường này? Sáng mai thức dậy tại đây.',()=>{G.tent={map:S.map,x:tx+.5,y:ty+1.85};sleep(0)})}
 return f()}
// gỡ khối bằng rìu (mọi nơi), đếm tường đã xây
{const f=useItem;useItem=function(it,m,tx,ty,o){const k=key(tx,ty);
 if(it.id==='riu'&&o&&(BLKO[o.k]&&!(m.wild&&['leu','cotmoc','tuong'].includes(o.k))&&(o.pl||o.k!=='tuong')||o.k==='cayn')){if(o.k==='rg'&&o.it&&o.it.some(Boolean)){toast('Rương còn đồ, lấy ra hết đã.');return}if(o.k==='co'&&typeof netUnclaim==='function'&&!netUnclaim(m,tx,ty,o))return;
  delete m.obj[k];addItem(o.k==='cayn'?'caynon':BLKO[o.k].id,1);sfx('chop');G.swing=.28;return}
 if(it.id==='caynon'&&!m.wild){toast('Cây non trồng ở Miền Hoang, vài ngày sẽ thành cây lớn.');return}
 if(it.id==='cokhu'&&!(m.wild&&typeof NET!=='undefined'&&NET.on)){toast('Cờ giữ đất dùng ở Thế giới chung (nút Mạng trên góc).');return}
 const had=m.obj[k];const r=f(it,m,tx,ty,o);const now=m.obj[k];if(!had&&now&&(now.k==='tgo'||now.k==='tgach'||now.k==='tuong'||now.k==='kinh')){S.st.wall=(S.st.wall||0)+1}if(!had&&now&&now.k==='rg'&&!now.it)now.it=new Array(9).fill(null);return r}}
// cây non lớn dần (chơi một mình: sau 3 đêm)
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);if(S.wild&&!(typeof NET!=='undefined'&&NET.on))for(const ck in S.wild.ch){const C=S.wild.ch[ck];for(const k in C.o){const o=C.o[k];if(o.k!=='cayn')continue;o.g=(o.g||0)+1;if(o.g>=3){const[x,y]=k.split(',').map(Number);delete C.o[k];const i=(y&15)*16+(x&15);C.t[i]='T';const L=WC.get(ck);if(L){L.t[i]='T';L.tm[i]='T'}}}}return r}}
// ---- rương chứa đồ
PANELS.rg=()=>{const R=G.rg;if(!R)return['Rương',''];const o=R.m.obj[R.k];if(!o){return['Rương','']}o.it=o.it||new Array(9).fill(null);
 const cs=o.it.map((s,i)=>`<div class="sl" data-rgc="${i}">${s?img(s.id)+(s.n>1?`<b>${s.n}</b>`:''):''}</div>`).join('');
 const bs=S.inv.map((s,i)=>`<div class="sl" data-rgb="${i}">${s?img(s.id)+(s.n>1?`<b>${s.n}</b>`:''):''}</div>`).join('');
 return['Rương gỗ',`<div class="rgg">${cs}</div><p class="dim">Chạm đồ trong túi để cất, chạm đồ trong rương để lấy.</p><div class="rgb">${bs}</div>`,1]};
$('#pn').addEventListener('click',e=>{if(PN!=='rg')return;const t=e.target.closest('[data-rgc],[data-rgb]');if(!t)return;const R=G.rg,o=R&&R.m.obj[R.k];if(!o)return;
 if(t.dataset.rgc!=null){const i=+t.dataset.rgc,s=o.it[i];if(!s)return;if(addItem(s.id,s.n))o.it[i]=null}
 else{const i=+t.dataset.rgb,s=S.inv[i];if(!s||ITEMS[s.id].t==='tool')return;let j=o.it.findIndex(q=>q&&q.id===s.id&&q.n+s.n<=99);if(j<0)j=o.it.indexOf(null);if(j<0){toast('Rương đầy.');return}
  if(o.it[j])o.it[j].n+=s.n;else o.it[j]={id:s.id,n:s.n};S.inv[i]=null}
 sfx('pick');chunkDirty(R.m,R.x,R.y);ui.draw()});

// ---- hình vẽ khối (mỗi khối 16×24: mặt trên + mặt trước, xếp cạnh nhau thành bức tường liền)
{const f=objSprite;objSprite=function(k,v=0){if(!BLKO[k]&&k!=='cayn'||k==='leu'||k==='cotmoc'||k==='tuong')return f(k,v);const id='blk|'+k;if(OBJC[id])return OBJC[id];
 let H=24;const[c,x]=mkCv(16,30);const p=(a,b,w,h,cl)=>P(x,a,b,w,h,cl);
 if(k==='tgo'){p(0,0,16,8,'#c89a64');p(0,0,16,1,'#e8c08a');for(let i=0;i<16;i+=4)p(i,1,1,7,'#a87a48');p(0,8,16,16,'#9a6a3a');for(let y=8;y<24;y+=4){p(0,y,16,1,'#6e4628');p(((y/4)%2)*8+3,y+1,1,3,'#6e4628')}p(0,23,16,1,'#4a2c18')}
 else if(k==='tgach'){p(0,0,16,8,'#d89070');p(0,0,16,1,'#f0b090');p(0,8,16,16,'#b85a3a');for(let y=8;y<24;y+=4){p(0,y,16,1,'#e8d8c8');for(let i=((y/4)%2)*4;i<16;i+=8)p(i,y,1,4,'#e8d8c8')}p(0,23,16,1,'#6a2a1a')}
 else if(k==='kinh'){p(0,0,16,8,'#c89a64');p(0,0,16,1,'#e8c08a');p(0,8,16,16,'#9a6a3a');p(2,10,12,12,'#8ad0f0');p(3,11,4,4,'#d8f4ff');p(7,10,1,12,'#9a6a3a');p(2,15,12,1,'#9a6a3a');p(0,23,16,1,'#4a2c18')}
 else if(k==='cua'){p(0,0,16,3,'#8a5a32');p(0,0,2,24,'#8a5a32');p(14,0,2,24,'#8a5a32');p(2,3,12,21,'#5a3418');p(3,4,10,19,'#7a4a24');p(3,4,4,19,'#9a6a3a');p(11,13,1,2,'#ffd23f')}
 else if(k==='rg'){H=18;p(1,4,14,13,'#8a5a32');p(1,4,14,5,'#a87240');p(1,4,14,1,'#c89058');p(1,9,14,1,'#5a3418');p(7,8,2,3,'#ffd23f');p(1,16,14,1,'#4a2c18');p(1,4,1,13,'#6e4628');p(14,4,1,13,'#6e4628')}
 else if(k==='giuong'){H=26;p(1,0,14,6,'#8a5a32');p(2,1,12,4,'#a87240');p(1,6,14,18,'#8a5a32');p(2,6,12,6,'#f4f0e8');p(2,12,12,11,'#c8484a');p(2,12,12,1,'#e86a6a');p(1,24,2,2,'#4a2c18');p(13,24,2,2,'#4a2c18')}
 else if(k==='ban'){H=18;p(0,4,16,6,'#a87240');p(0,4,16,1,'#c89058');p(0,10,16,2,'#6e4628');p(1,12,2,6,'#6e4628');p(13,12,2,6,'#6e4628')}
 else if(k==='ghe'){H=20;p(3,0,10,9,'#8a5a32');p(4,1,8,7,'#a87240');p(2,9,12,4,'#a87240');p(2,9,12,1,'#c89058');p(3,13,2,7,'#6e4628');p(11,13,2,7,'#6e4628')}
 else if(k==='co'){H=30;p(7,0,2,30,'#6e4628');p(7,0,1,30,'#a06c40');p(9,1,7,9,v?'#3a82c8':'#c8202a');p(9,1,7,1,'#fff6');p(5,27,6,3,'#5e5c58')}
 else if(k==='cayn'){H=16;p(7,8,2,8,'#6e4628');p(4,3,8,6,'#4a9a3a');p(5,2,6,2,'#6ac04a');p(3,5,2,3,'#3a7a2a');p(11,5,2,3,'#3a7a2a')}
 const[c2,x2]=mkCv(16,H);x2.drawImage(c,0,0);return OBJC[id]={c:outline(c2),ox:-1,oy:-(H-16)-1}}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const b=BLK.find(q=>q.id===k&&q.o&&!['leu','cotmoc','tuong'].includes(q.o));const o=b?b.o:k==='caynon'?'cayn':null;
 if(o){const s=objSprite(o,0);x.save();x.translate(X,Y);const h=s.c.height,sc=Sz/Math.max(h,18);x.scale(sc,sc);x.drawImage(s.c,(Math.max(h,18)-s.c.width)/2,(Math.max(h,18)-h)/2);x.restore();return}
 if(k==='tuongda'){const s=objSprite('tuong',0);x.save();x.translate(X,Y);const h=s.c.height,sc=Sz/h;x.scale(sc,sc);x.drawImage(s.c,(h-s.c.width)/2,0);x.restore();return}
 return f(x,k,X,Y,Sz)}}
