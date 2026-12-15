'use strict';
// ================= THỦY SẢN 2: cá hổ, cá koi, cá cảnh và cá đồng bằng =================
Object.assign(FISH,{
 caho2:     {n:'Cá hổ',          price:85, s:[0,1,2,3],h:[6,26], w:['song'],     d:.4, col:'#e8a040'},
 casac:     {n:'Cá sặc rằn',     price:50, s:[0,1,2],  h:[6,26], w:['ao'],       d:.25,col:'#7a8a5a'},
 calia:     {n:'Cá lia thia',    price:70, s:[1,2],    h:[6,20], w:['ao'],       d:.3, col:'#c8203a'},
 cadieuhong:{n:'Cá điêu hồng',   price:95, s:[0,1,2,3],h:[6,26], w:['ao'],       d:.35,col:'#e8806a'},
 cathatlat: {n:'Cá thát lát',    price:110,s:[0,2,3],  h:[6,26], w:['song'],     d:.45,col:'#a8a8a0'},
 cachimtrang:{n:'Cá chim trắng', price:130,s:[1,2],    h:[6,26], w:['song'],     d:.5, col:'#c8ccd0',far:.35},
 catram:    {n:'Cá trắm cỏ',     price:150,s:[0,1,2,3],h:[6,26], w:['ao','song'],d:.55,col:'#6a7a4a',far:.4},
 cakoi1:    {n:'Koi đỏ trắng',   price:260,s:[0,1,2,3],h:[6,20], w:['ao'],       d:.5, col:'#f4f0e8',far:.3},
 cakoi2:    {n:'Koi tam sắc',    price:380,s:[0,1,2],  h:[6,20], w:['ao'],       d:.6, col:'#f4f0e8',far:.45},
 cakoi3:    {n:'Koi vàng kim',   price:520,s:[1,2],    h:[6,20], w:['ao'],       d:.7, col:'#f0c040',far:.55},
 carong:    {n:'Cá Rồng Kim',    price:1400,s:[1,2],   h:[6,26], w:['song'],     d:.88,col:'#e8b040',far:.8,rare:1}});
Object.assign(FCM,{caho2:7,casac:15,calia:6,cadieuhong:30,cathatlat:40,cachimtrang:28,catram:80,cakoi1:45,cakoi2:50,cakoi3:55,carong:70});
FORD.splice(FORD.indexOf('cuadong'),0,'calia','caho2','casac');FORD.splice(FORD.indexOf('cachep'),0,'cadieuhong');FORD.splice(FORD.indexOf('luon')+1,0,'cathatlat','cachimtrang','catram');
FORD.splice(FORD.indexOf('cavang'),0,'cakoi1','cakoi2','cakoi3');FORD.push('carong');
for(const k of['caho2','casac','calia','cadieuhong','cathatlat','cachimtrang','catram','cakoi1','cakoi2','cakoi3','carong']){const F=FISH[k];ITEMS[k]={n:F.n,t:'fish',price:F.price,e:Math.min(60,Math.round(F.price*.3))};
 ITEMS['say_'+k]={n:'Khô '+F.n.charAt(0).toLowerCase()+F.n.slice(1),t:'artisan',price:Math.round(F.price*2.1+10),e:22,src:k}}
// cá koi là cá cảnh: không làm khô
for(const k of['cakoi1','cakoi2','cakoi3','calia'])delete ITEMS['say_'+k];
GOALS.push({k:'koi3',n:'Câu đủ 3 loại cá koi',t:s=>['cakoi1','cakoi2','cakoi3'].every(k=>(s.fishSeen||{})[k])});
// Cá Rồng Kim: chỉ ở sông, quăng rất xa, hè hoặc thu
{const f=pickFish;pickFish=function(){const fr=G.fish&&G.fish.far||0;if(fr>=.8&&[1,2].includes(S.season)&&curMap().id!=='farm'&&Math.random()<.02)return'carong';
 for(let i=0;i<6;i++){const k=f();if(k!=='carong')return k}return'caro'}}
// ---- vẽ
function tsPaint(x,fn){x.save();x.globalCompositeOperation='source-atop';fn();x.restore()}
Object.assign(FDRAW,{
 caho2:x=>{fishBody(x,{len:22,h:12,c:'#e8a040',bel:'#f8e0a0',tail:'fork',dor:[.3,.65,4],fin:'#e83a2a',eyeC:'#ffd23f'});tsPaint(x,()=>{for(const a of[8,13,18,23])P(x,a,6,2,20,'#1a1a1a')})},
 casac:x=>{fishBody(x,{len:24,h:12,c:'#7a8a5a',bel:'#d8d8b0',tail:'round',dor:[.3,.9,2],dorShape:'flat',pel:6});tsPaint(x,()=>{x.strokeStyle='#3a4a2a';x.lineWidth=1;x.beginPath();for(let i=0;i<6;i++){x.moveTo(8+i*3,10);x.lineTo(5+i*3,22)}x.stroke()})},
 calia:x=>{fishBody(x,{len:24,h:7,c:'#c8203a',bel:'#e85a6a',tail:'long',tl:12,dor:[.35,.95,6],fin:'#3a5ad8',eyeC:'#ffffff'});for(let i=0;i<10;i++){P(x,9+i,20+Math.round(i*.4),1,3+Math.round(i*.3),i%2?'#5a7af0':'#c8203a')}},
 cadieuhong:x=>fishBody(x,{len:26,h:14,c:'#e8806a',bel:'#fcd8c8',tail:'fork',dor:[.15,.8,4],dorShape:'flat',scale:1,fin:'#d85a4a'}),
 cathatlat:x=>{fishBody(x,{len:30,h:12,c:'#a8a8a0',bel:'#e8e8e0',tail:'round',tl:3,dor:[.35,.45,4],blunt:.75});for(let i=0;i<18;i++)px(x,10+i,22-Math.round(i*.3),'#7a7a72')},
 cachimtrang:x=>fishBody(x,{len:24,h:17,c:'#c8ccd0',bel:'#f4f6f8',tail:'fork',tl:6,dor:[.4,.7,5],blunt:.8,fin:'#9aa0a8',line:'#e8ecf0'}),
 catram:x=>fishBody(x,{len:31,h:10,c:'#6a7a4a',bel:'#e0dcb0',tail:'fork',dor:[.38,.55,4],scale:1,fin:'#5a6a3a'}),
 cakoi1:x=>{fishBody(x,{len:29,h:12,c:'#f4f0e8',bel:'#ffffff',tail:'fork',tl:7,dor:[.3,.75,4],fin:'#f4e8e0',wh:[[2,1]],scale:1});tsPaint(x,()=>{x.fillStyle='#e8302a';for(const[a,b,w,h]of[[6,9,7,5],[14,8,6,6],[20,11,5,4]]){x.beginPath();x.ellipse(a+w/2,b+h/2,w/2,h/2,0,0,7);x.fill()}})},
 cakoi2:x=>{fishBody(x,{len:29,h:12,c:'#f4f0e8',bel:'#ffffff',tail:'fork',tl:7,dor:[.3,.75,4],fin:'#f4e8e0',wh:[[2,1]],scale:1});tsPaint(x,()=>{for(const[a,b,w,h,c]of[[7,9,6,5,'#e8302a'],[16,8,7,5,'#e8302a'],[12,12,4,3,'#1a1a1a'],[20,13,4,3,'#1a1a1a'],[24,10,3,3,'#1a1a1a']]){x.fillStyle=c;x.beginPath();x.ellipse(a+w/2,b+h/2,w/2,h/2,0,0,7);x.fill()}})},
 cakoi3:x=>{fishBody(x,{len:29,h:12,c:'#f0c040',bel:'#fff0a0',tail:'fork',tl:7,dor:[.3,.75,4],fin:'#f8d860',wh:[[2,1]],scale:1});tsPaint(x,()=>{x.fillStyle='rgba(255,255,255,.7)';for(const[a,b]of[[10,10],[16,12],[22,10],[13,14]])x.fillRect(a,b,1,1)})},
 carong:x=>{x.globalAlpha=.3;x.fillStyle='#ffd88a';x.beginPath();x.ellipse(16,16,15,9,0,0,7);x.fill();x.globalAlpha=1;
  fishBody(x,{len:32,h:9,c:'#e8b040',bel:'#f8e0a0',tail:'round',tl:6,dor:[.62,.95,3],dorShape:'flat',scale:1,fin:'#d84a2a',wh:[[3,-4],[3,-2]],whc:'#c89020',eyeC:'#ffffff'});
  tsPaint(x,()=>{for(let X=6;X<26;X+=3)for(let Y=13;Y<20;Y+=3)P(x,X,Y,2,1,'#c8501a')})}});
for(const k of FORD){delete ICO[k];delete FART[k]}
// ---- sổ thủy sản: chia trang 18 loài
{const f=PANELS.book;PANELS.book=()=>{if(PNtab!==6)return f();const all=FORD.slice(),pg=Math.min(G.tsPg||0,Math.ceil(all.length/18)-1);
 FORD.length=0;FORD.push(...all.slice(pg*18,pg*18+18));let r;try{r=f()}finally{FORD.length=0;FORD.push(...all)}
 const seen=S.fishSeen||{},got=all.filter(k=>seen[k]).length,np=Math.ceil(all.length/18);
 r[1]=r[1].replace(/<p class="dim">[^<]*<\/p>$/,`<div class="row c"><button class="sb" data-tspg="-1"${pg?'':' disabled'}>‹</button><span class="dim">Trang ${pg+1}/${np} · Đã câu ${got}/${all.length} loài · "xa": phải quăng xa</span><button class="sb" data-tspg="1"${pg<np-1?'':' disabled'}>›</button></div>`);return r}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('[data-tspg]');if(!t||t.disabled)return;G.tsPg=Math.max(0,(G.tsPg||0)+ +t.dataset.tspg);ui.draw()});
