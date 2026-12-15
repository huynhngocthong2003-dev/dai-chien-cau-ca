'use strict';
// ================= BỂ CÁ CẢNH & MÓN HẢI SẢN =================
// Bể cá: đặt trong nhà (hoặc ngoài vườn), thả tối đa 4 con cá đã câu để ngắm. Cá to quá (trên 80cm) không vừa bể.
Object.assign(ITEMS,{beca:{n:'Bể cá cảnh',t:'place',price:60}});PLACE_OBJ.beca='beca';SOLID_OBJ.beca=1;
BP_ITEM.push({id:'beca',n:'Bể cá cảnh',out:1,need:{go:8,da:6,thachanh:1},gold:100});
if(typeof HOME_OK!=='undefined')HOME_OK.push('beca');
const BECA_MAX=4,becaOk=k=>FISH[k]&&!FISH[k].rel&&(FCM[k]||0)<=80&&!['cuadong','ghe','tomhum','baba'].includes(k)||k==='cuadong';
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const m=curMap();if(!m)return f();const[tx,ty]=frontTile(),o=m.obj[key(tx,ty)],it=selItem();
 if(o&&o.k==='beca'&&!(it&&it.id==='riu')){if(typeof lauLocked==='function'&&m.lau&&lauLocked(m)){toast('Bể cá nhà người ta, ngắm thôi nha.');return}G.becaAt=[m.id,key(tx,ty)];return ui.open('beca')}return f()}}
{const f=useItem;useItem=function(it,m,tx,ty,o){if(it.id==='riu'&&o&&o.k==='beca'&&o.f&&o.f.length){toast('Vớt hết cá ra trước đã.');return}return f(it,m,tx,ty,o)}}
const becaObj=()=>{const a=G.becaAt;if(!a||S.map!==a[0])return null;const o=curMap().obj[a[1]];return o&&o.k==='beca'?o:null};
PANELS.beca=()=>{const o=becaObj();if(!o)return['Bể cá cảnh','<p>Bể cá không còn ở đây.</p>'];o.f=o.f||[];
 const slots=Array.from({length:BECA_MAX},(_,i)=>{const k=o.f[i];return`<div class="bcs"><canvas width="48" height="48" data-bcf="${k||''}"></canvas><b>${k?esc(FISH[k].n):'Trống'}</b>${k?`<button class="sb" data-bcout="${i}">Vớt</button>`:'<span class="dim">·</span>'}</div>`}).join('');
 const inv=[...new Set(S.inv.filter(s=>s&&becaOk(s.id)).map(s=>s.id))];
 const L=inv.length?inv.map(k=>`<button class="bci" data-bcin="${k}" title="${esc(FISH[k].n)}"${o.f.length>=BECA_MAX?' disabled':''}>${img(k)}</button>`).join(''):'<span class="dim">Trong túi chưa có cá nào vừa bể.</span>';
 return['Bể cá cảnh',`<div class="bcg">${slots}</div><p class="dim" style="margin:4px 0 2px">Chạm cá trong túi để thả vào bể:</p><div class="bcl">${L}</div>`]};
{const f=ui.draw;ui.draw=function(){f.apply(this,arguments);if(PN!=='beca')return;document.querySelectorAll('#pn canvas[data-bcf]').forEach(c=>{const x=c.getContext('2d'),k=c.dataset.bcf;x.fillStyle='#3a82c8';x.fillRect(0,0,48,48);x.fillStyle='#5aa83c';x.fillRect(4,38,3,10);x.fillRect(40,34,3,14);x.fillStyle='#d8c890';x.fillRect(0,44,48,4);if(k){x.imageSmoothingEnabled=false;x.drawImage(fishArt(k),4,4,40,40)}})}}
$('#pn').addEventListener('click',e=>{if(PN!=='beca')return;const o=becaObj();if(!o)return;o.f=o.f||[];const t=e.target.closest('[data-bcin],[data-bcout]');if(!t||t.disabled)return;
 if(t.dataset.bcin){const k=t.dataset.bcin;if(o.f.length>=BECA_MAX||!countItem(k))return;takeItem(k,1);o.f.push(k);sfx('water');toast('Thả '+FISH[k].n+' vào bể.')}
 else{const i=+t.dataset.bcout,k=o.f[i];if(!k)return;if(!addItem(k,1))return;o.f.splice(i,1);sfx('pick')}
 const m=curMap();if(m.wild)wDirty(wChunk(+G.becaAt[1].split(',')[0]>>4,+G.becaAt[1].split(',')[1]>>4));if(m.lau&&typeof lauPush==='function')try{lauPush(m.id)}catch(_){}
 if(typeof save==='function')save();ui.draw()});
{const st=document.createElement('style');st.textContent=`.bcg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.bcs{display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px;border:2px solid #d8b070;border-radius:3px;background:#eaf4f8}.bcs canvas{width:64px;height:64px;image-rendering:pixelated;border:2px solid #6e4628}.bcs b{font-size:12px}.bcs .sb{padding:2px 9px;font-size:12px}
.bcl{display:flex;flex-wrap:wrap;gap:4px}.bci{background:#fff6e0;border:2px solid #d8b070;border-radius:3px;padding:2px;width:40px;height:40px}.bci .pi{width:32px;height:32px}.bci:disabled{opacity:.4}@media (max-height:430px){.bcs canvas{width:48px;height:48px}.bci{width:34px;height:34px}.bci .pi{width:26px;height:26px}}`;document.head.appendChild(st)}
// vẽ bể
{const f=objSprite;objSprite=function(k,v=0){if(k!=='beca')return f(k,v);const id='beca|'+v;if(OBJC[id])return OBJC[id];const H=24,[c,x]=mkCv(16,H);
 P(x,0,16,16,8,'#7a4a24');P(x,0,16,16,2,'#a87a48');P(x,2,20,3,4,'#5a3418');P(x,11,20,3,4,'#5a3418');
 P(x,0,2,16,14,'#a8d8f0');P(x,1,4,14,11,'#4a9ad8');P(x,1,4,14,2,'#7ac0f0');P(x,1,13,14,2,'#e0d098');P(x,3,9,1,4,'#3a8a3a');P(x,4,8,1,5,'#5aa83c');P(x,12,10,1,3,'#5aa83c');P(x,0,1,16,2,'#5a3418');px(x,13,6,'#ffffff');px(x,10,7,'#d8f0ff');
 return OBJC[id]={c:outline(c),ox:-1,oy:-(H-16)-1}}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(k!=='beca')return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);p(1,2,14,10,'#a8d8f0');p(2,4,12,7,'#4a9ad8');p(2,9,12,2,'#e0d098');p(5,6,4,2,'#f08a2a');p(4,6,1,2,'#f08a2a');p(1,12,14,3,'#7a4a24');x.restore()}}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);const[cx,cy]=G.cam,vw=cv.width/K,vh=cv.height/K;
 for(let y=Math.floor(cy/16)-1;y<=Math.ceil((cy+vh)/16)+2;y++)for(let x=Math.floor(cx/16)-1;x<=Math.ceil((cx+vw)/16)+1;x++){const o=m.obj[key(x,y)];if(!o||o.k!=='beca'||!o.f||!o.f.length)continue;
  D.push([y+.95,9,c=>{c.save();c.beginPath();c.rect(x*16+1,y*16+3,14,9);c.clip();o.f.forEach((k,i)=>{const t=G.t*(.4+i*.13)+i*2,X=x*16+8+Math.sin(t)*4,Y=y*16+5+i*1.8+Math.sin(t*1.7)*.8,dir=Math.cos(t)>0?-1:1;
   c.save();c.translate(X,Y);c.scale(dir,1);c.imageSmoothingEnabled=false;c.drawImage(fishArt(k),-4,-4,8,8);c.restore()});c.restore();
   if(Math.sin(G.t*2+x)>.7){c.fillStyle='rgba(255,255,255,.8)';c.fillRect(x*16+11,y*16+4+((G.t*6)%6),1,1)}}])}}}

// ---------- món hải sản ----------
Object.assign(DISH,{
 mucnuong:   {n:'Mực nướng sa tế',need:{muc:1,ot:1},e:120,buff:'fish',c:['#c8502a','#f0b8b0']},
 ghehap:     {n:'Ghẹ hấp sả',need:{ghe:2},e:140,c:['#d84a2a','#f4d0a0']},
 chaca:      {n:'Chả cá thu',need:{cathu:1,hanhla:1},e:150,buff:'sp',c:['#e0a050','#f4e0b0']},
 catrakho:   {n:'Cá tra kho tiêu',need:{catra:1,ot:1},e:140,buff:'mine',c:['#6a3a1a','#c88a4a']},
 lauhaisan:  {n:'Lẩu hải sản',need:{canuc:1,muc:1,ghe:1,raumuong:1},e:260,buff:'fish',c:['#d8402a','#f4d060']},
 tomhumnuong:{n:'Tôm hùm nướng bơ',need:{tomhum:1,sua:1},e:300,buff:'mine',c:['#d8602a','#f8e0a0']}});
for(const k of['mucnuong','ghehap','chaca','catrakho','lauhaisan','tomhumnuong']){const D=DISH[k];ITEMS[k]={n:D.n,t:'food',price:Math.round(Object.entries(D.need).reduce((a,[i,n])=>a+(ITEMS[i]?ITEMS[i].price:5)*n,0)*1.6+20),e:D.e,buff:D.buff}}
const DISH_BY={muc:'mucnuong',ghe:'ghehap',cathu:'chaca',catra:'catrakho',canuc:'lauhaisan',tomhum:'tomhumnuong'};
{const f=caught;caught=function(id){f(id);const d=DISH_BY[id];if(d&&countItem(id)&&learnDish(d))setTimeout(()=>toast('Anh Khoa chỉ cho cách nấu: '+DISH[d].n+'!','lv'),900)}}
// đồ đã nấu chín không làm đau bụng
{const f=dauRisk;dauRisk=function(id){if(DISH[id])return 0;return f(id)}}
// bếp: chia trang 12 món
{const f=PANELS.bep;PANELS.bep=()=>{cookInit();if(PNtab===1)return f();const MD=typeof MEATDISH!=='undefined'?MEATDISH:{},all=Object.keys(DISH).filter(k=>!MD[k]),np=Math.ceil(all.length/9),pg=Math.min(G.bepPg||0,np-1),keep={};
 for(const k of all)keep[k]=DISH[k];const show=all.slice(pg*9,pg*9+9);for(const k of all)if(!show.includes(k))delete DISH[k];let r;try{r=f()}finally{for(const k of all)if(!DISH[k])DISH[k]=keep[k]}
 const order={};all.forEach((k,i)=>order[k]=i);// giữ đúng thứ tự cũ
 const tmp=Object.entries(DISH).sort((a,b)=>(order[a[0]]??999)-(order[b[0]]??999));for(const[k]of tmp)delete DISH[k];for(const[k,v]of tmp)DISH[k]=v;
 if(np>1)r[1]=r[1].replace(/<p class="dim hint">[^<]*<\/p>/,`<div class="row c" style="margin-top:2px"><button class="sb" data-bpg="-1"${pg?'':' disabled'} style="padding:1px 10px">‹</button><span class="dim">Trang ${pg+1}/${np} · công thức mới đến qua thư và khi câu được hải sản</span><button class="sb" data-bpg="1"${pg<np-1?'':' disabled'} style="padding:1px 10px">›</button></div>`);return r}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('[data-bpg]');if(!t||t.disabled||PN!=='bep')return;G.bepPg=Math.max(0,(G.bepPg||0)+ +t.dataset.bpg);ui.draw()});
