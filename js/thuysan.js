'use strict';
// ================= THỦY SẢN: thêm loài, vẽ chi tiết, kích cỡ, sổ thủy sản =================
// Quăng càng xa: cá càng to, và có loài chỉ ăn mồi ở chỗ nước sâu xa bờ (far).
Object.assign(FISH,{
 tep:       {n:'Tép',            price:20, s:[0,1,2,3],h:[6,26], w:['ao','song'],d:.1, col:'#d8b8a8'},
 cachach:   {n:'Cá chạch',       price:50, s:[0,1,2],  h:[6,26], w:['ao','song'],d:.35,col:'#8a7a4a'},
 cakeo:     {n:'Cá kèo',         price:55, s:[1,2,3],  h:[6,20], w:['song'],     d:.3, col:'#8a8a6a'},
 carophi:   {n:'Cá rô phi',      price:60, s:[0,1,2,3],h:[6,26], w:['ao'],       d:.3, col:'#6a7a7a'},
 cuadong:   {n:'Cua đồng',       price:75, s:[1,2],    h:[6,26], w:['ao','song'],d:.35,col:'#6a5a3a'},
 catra:     {n:'Cá tra',         price:140,s:[0,1,2,3],h:[6,26], w:['song'],     d:.55,col:'#7a8a9a',far:.5},
 cataituong:{n:'Cá tai tượng',   price:160,s:[0,1,2],  h:[6,26], w:['ao'],       d:.6, col:'#9aa078',far:.45},
 calang:    {n:'Cá lăng',        price:200,s:[0,2,3],  h:[6,26], w:['song'],     d:.7, col:'#8a6a5a',far:.7},
 caho:      {n:'Cá Hô Khổng Lồ', price:1600,s:[0,3],   h:[6,26], w:['song'],     d:.9, col:'#b8b8a8',far:.85,rare:1}});
const FCM={tep:4,cabong:12,caro:16,cachach:18,cakeo:15,carophi:22,cuadong:8,cachep:38,caloc:45,catre:35,tomcang:20,luon:50,catra:60,cataituong:42,calang:70,cavang:30,caho:150};
const FORD=['tep','cabong','caro','cachach','cakeo','carophi','cuadong','tomcang','cachep','catre','caloc','luon','catra','cataituong','calang','cavang','caho'];
for(const k of['tep','cachach','cakeo','carophi','cuadong','catra','cataituong','calang','caho']){const F=FISH[k];ITEMS[k]={n:F.n,t:'fish',price:F.price,e:Math.min(60,Math.round(F.price*.3))};
 ITEMS['say_'+k]={n:'Khô '+F.n.charAt(0).toLowerCase()+F.n.slice(1),t:'artisan',price:Math.round(F.price*2.1+10),e:22,src:k}}
GOALS.push({k:'thuysan12',n:'Câu được 12 loài thủy sản',t:s=>Object.keys(s.fishSeen||{}).length>=12});

// ---- chọn loài: loài nước sâu chỉ cắn khi quăng đủ xa
{const f=pickFish;pickFish=function(){const fr=G.fish&&G.fish.far||0;
 if(fr>=.85&&[0,3].includes(S.season)&&curMap().id!=='farm'&&Math.random()<.025)return'caho';
 for(let i=0;i<8;i++){const k=f();const F=FISH[k];if(k==='caho')continue;if(!F||!F.far||fr>=F.far)return k}return'caro'}}
// ---- kích cỡ: quăng xa thì cá to hơn
{const f=caught;caught=function(id){const F=G.fish,fr=F&&F.far||0;const n0=countItem(id);f(id);if(!FCM[id]||countItem(id)<=n0)return;
 const q=.6+Math.random()*.45+fr*.55,cm=Math.max(1,Math.round(FCM[id]*q));S.fishCm=S.fishCm||{};const best=S.fishCm[id]||0;
 const tier=q>=1.35?'khủng':q>=1.1?'to':q>=.85?'vừa':'nhỏ';
 if(tier==='khủng'){addItem(id,1);toast(FISH[id].n+' khủng '+cm+'cm! Được thêm 1 con.','lv');gainXp('fish',10)}
 else toast(FISH[id].n+' '+cm+'cm ('+tier+')');
 if(cm>best){S.fishCm[id]=cm;if(best)toast('Kỷ lục mới: '+FISH[id].n+' '+cm+'cm','lv')}}}

// ---------- tranh vẽ thủy sản (khung 32×32, nhìn ngang, đầu quay trái) ----------
const FART={};
function fishBody(x,o){const L=o.len,H=o.h,cy=o.cy||16,x0=16-Math.round(L/2),tl=o.tl||Math.round(L*.22),bl=L-tl,c=o.c,dk=shade(c,-.3),dk2=shade(c,-.45),lt=shade(c,.25),bel=o.bel||shade(c,.45);
 const bhh=X=>{const u=(X-x0)/bl;let hh=H/2*Math.pow(Math.sin(Math.PI*Math.min(1,.12+u*.95)),o.blunt||.55);if(u>.7)hh*=Math.max(.32,1-(u-.7)*2.2);return Math.max(1,Math.round(hh))};
 // vây lưng: bám theo mép lưng
 if(o.dor){const a=x0+Math.round(bl*o.dor[0]),b=x0+Math.round(bl*o.dor[1]);for(let X=a;X<=b;X++){const u=(X-a)/Math.max(1,b-a);let hh=o.dorShape==='flat'?Math.round(o.dor[2]*(1-.45*u))-(X%2):Math.round(o.dor[2]*Math.sin(Math.min(1,u*1.15)*Math.PI*.92));
  if(hh<1)continue;const top=cy-bhh(X);P(x,X,top-hh,1,hh+1,o.fin||dk);px(x,X,top-hh,shade(o.fin||dk,.25))}}
 // đuôi
 const tx=x0+bl-1;for(let i=0;i<tl;i++){const X=tx+i,u=i/tl;
  if(o.tail==='round'){const q=(u-.4)/.62,hh=Math.max(1,Math.round(Math.max(H*.16,H*.5*Math.sqrt(Math.max(0,1-q*q)))));P(x,X,cy-hh,1,hh*2+1,o.fin||dk);px(x,X,cy-hh,shade(o.fin||dk,.2))}
  else if(o.tail==='long'){const hh=Math.round(2+u*H*.6);for(let y=-hh;y<=hh;y++)if(Math.abs(y)>u*hh*.35||u<.3)px(x,X,cy+y+Math.round(Math.sin(u*4)*1.5),(y+i)%3?o.fin||dk:lt)}
  else{const hh=Math.round(1+u*H*.62);P(x,X,cy-hh,1,Math.max(1,hh-Math.round(u*hh*.7)),o.fin||dk);P(x,X,cy+hh-Math.max(1,hh-Math.round(u*hh*.7))+1,1,Math.max(1,hh-Math.round(u*hh*.7)),o.fin||dk);if(u<.35)P(x,X,cy-1,1,3,o.fin||dk)}}
 // thân
 for(let X=x0;X<x0+bl;X++){const u=(X-x0)/bl,hh=bhh(X);
  for(let y=-hh;y<=hh;y++){const v=(y+hh)/(2*hh);let col=v<.3?dk:v<.62?c:bel;if(v<.12)col=dk2;
   if(o.scale&&v>.15&&v<.75&&(X+y*2)%4===0)col=lt;if(o.stripe&&v<.75&&Math.floor((X-x0)/3)%o.stripe===0&&u>.2&&u<.85)col=shade(col,-.25);if(o.line&&Math.abs(y)<=0&&u>.25)col=o.line;
   px(x,X,cy+y,col)}}
 // đốm
 if(o.spots)for(let i=0;i<o.spots[0];i++){const X=x0+5+((i*7.3+3)%(bl-7))|0,Y=cy-2+((i*5)%5);P(x,X,Y,o.spots[2]||2,o.spots[2]||2,o.spots[1])}
 // vây ngực, vây bụng
 P(x,x0+Math.round(bl*.3),cy+1,3,2,o.fin||dk);P(x,x0+Math.round(bl*.3)+1,cy+3,2,1,shade(o.fin||dk,-.2));if(o.pel)for(let i=0;i<o.pel;i++)px(x,x0+Math.round(bl*.45)+i,cy+Math.round(H/2)+1+i,o.fin||dk);
 // mang, mắt, miệng
 for(let y=-2;y<=2;y++)px(x,x0+Math.round(bl*.2)+(Math.abs(y)>1?1:0),cy+y-1,dk);
 const ex=x0+2+(o.eyeX||0),ey=cy-Math.round(H*.18)-1;P(x,ex,ey,2,2,o.eyeC||'#fff8e0');px(x,ex,ey+1,'#1a1410');px(x,x0,cy+1,dk2);
 // râu
 if(o.wh){x.strokeStyle=o.whc||dk2;x.lineWidth=1;x.beginPath();for(const[a,b]of o.wh){x.moveTo(x0+.5,cy+1.5);x.quadraticCurveTo(x0-a*.5,cy+1.5+b*.3,x0-a,cy+1.5+b)}x.stroke()}}
const FDRAW={
 cabong:x=>fishBody(x,{len:24,h:8,c:'#b59a6a',bel:'#eadcb8',tail:'round',dor:[.35,.6,3],spots:[6,'#6a5434',1],blunt:.4,cy:17}),
 caro:x=>fishBody(x,{len:24,h:12,c:'#7a8f4a',bel:'#d8d8a0',tail:'fork',dor:[.15,.75,4,'flat'],dorShape:'flat',stripe:2,eyeC:'#ffd23f',fin:'#5a6a3a'}),
 cachep:x=>fishBody(x,{len:29,h:13,c:'#e0a03c',bel:'#f8e0a0',tail:'fork',dor:[.3,.75,4],scale:1,fin:'#e8603a',wh:[[3,1],[2,3]]}),
 caloc:x=>fishBody(x,{len:30,h:9,c:'#5a5f4a',bel:'#c8c8b0',tail:'round',dor:[.25,.95,2],dorShape:'flat',spots:[6,'#2a2e22',3],blunt:.35,fin:'#4a4e3a'}),
 catre:x=>fishBody(x,{len:28,h:8,c:'#4a4038',bel:'#9a8a78',tail:'round',dor:[.3,.95,2],dorShape:'flat',blunt:.3,wh:[[5,-3],[6,1],[5,4],[4,6]],whc:'#2a2420'}),
 cachach:x=>fishBody(x,{len:28,h:6,c:'#8a7a4a',bel:'#d8c898',tail:'round',dor:[.45,.6,2],spots:[9,'#4a3e24',1],blunt:.25,wh:[[3,0],[3,3]]}),
 cakeo:x=>fishBody(x,{len:26,h:6,c:'#8a8a6a',bel:'#d0d0b0',tail:'round',dor:[.25,.45,3],spots:[7,'#4aa8e8',1],blunt:.3,eyeX:1}),
 carophi:x=>fishBody(x,{len:25,h:14,c:'#6a7a7a',bel:'#c8d0c8',tail:'fork',dor:[.15,.8,4],dorShape:'flat',stripe:2,fin:'#c86a5a',eyeC:'#f8d870'}),
 catra:x=>fishBody(x,{len:30,h:10,c:'#7a8a9a',bel:'#eef2f4',tail:'fork',dor:[.35,.5,5],line:'#c8d8e8',wh:[[3,1]],fin:'#5a6a7a'}),
 cataituong:x=>{fishBody(x,{len:26,h:16,c:'#9aa078',bel:'#e0dcb8',tail:'round',dor:[.3,.95,2],dorShape:'flat',blunt:.45,eyeC:'#f0b040'});x.strokeStyle='#c8b878';x.lineWidth=1;x.beginPath();x.moveTo(12,22);x.quadraticCurveTo(18,28,26,27);x.stroke()},
 calang:x=>fishBody(x,{len:31,h:9,c:'#8a6a5a',bel:'#e8d8c8',tail:'fork',dor:[.3,.45,5],blunt:.35,wh:[[7,-2],[8,1],[6,4],[5,6]],whc:'#3a2a20',fin:'#6a4a3a'}),
 cavang:x=>{x.globalAlpha=.35;x.fillStyle='#fff4a0';x.beginPath();x.ellipse(16,16,15,10,0,0,7);x.fill();x.globalAlpha=1;fishBody(x,{len:28,h:12,c:'#ffd94a',bel:'#fff4c0',tail:'long',tl:9,dor:[.25,.7,6],scale:1,fin:'#ffb020',eyeC:'#ffffff'});for(const[a,b]of[[9,10],[15,20],[21,12]])px(x,a,b,'#ffffff')},
 caho:x=>fishBody(x,{len:32,h:16,c:'#b8b8a8',bel:'#f0f0e4',tail:'fork',tl:6,dor:[.3,.6,4],scale:1,blunt:.6,fin:'#8a8a7a',eyeX:1}),
 tomcang:x=>{const c='#e07a5a',d='#b04a30';for(let i=0;i<7;i++){const X=6+i*3,Y=16+Math.round(Math.sin(i*.5)*2);P(x,X,Y-3+(i>4?i-4:0),3,7-(i>4?i-4:0)*2,i%2?c:shade(c,.15));P(x,X,Y-3+(i>4?i-4:0),3,1,d)}
  P(x,27,16,4,3,d);P(x,29,14,2,7,d);for(let i=0;i<4;i++)P(x,9+i*3,22,1,3,d);P(x,4,14,3,4,shade(c,.1));P(x,5,14,2,2,'#1a1410');
  x.strokeStyle='#3a6ab8';x.lineWidth=2;x.beginPath();x.moveTo(6,17);x.lineTo(2,23);x.lineTo(1,28);x.moveTo(7,18);x.lineTo(8,25);x.lineTo(11,29);x.stroke();x.strokeStyle=d;x.lineWidth=.6;x.beginPath();x.moveTo(4,14);x.quadraticCurveTo(12,4,30,6);x.moveTo(4,15);x.quadraticCurveTo(14,8,28,10);x.stroke()},
 tep:x=>{const c='#e8c8b8',l='#f6e2d8',d='#c88a7a';for(let i=0;i<8;i++){const X=6+i*3,o2=i>5?i-5:0,Y=16+Math.round(Math.sin(i*.5)*1.5);P(x,X,Y-3+o2,3,7-o2*2,i%2?c:l);P(x,X,Y-3+o2,3,1,d);if(i>0&&i<6)P(x,X+1,Y+4,1,2,d)}
  P(x,29,14,3,3,d);P(x,29,18,3,3,d);P(x,4,13,4,5,l);P(x,5,14,2,2,'#1a1410');x.globalAlpha=.25;P(x,10,15,14,2,'#ffffff');x.globalAlpha=1;
  x.strokeStyle=d;x.lineWidth=.6;x.beginPath();x.moveTo(4,14);x.quadraticCurveTo(12,5,28,8);x.moveTo(4,15);x.quadraticCurveTo(14,9,26,12);x.stroke()},
 cuadong:x=>{const c='#6a5a3a',l='#8a7a52',d='#3e3220';ball(x,16,17,8,6,[d,c,l]);P(x,11,13,10,2,l);for(const s of[-1,1]){for(let i=0;i<3;i++){P(x,16+s*(8+i),19+i*2,s*3|0||1,1,d);P(x,16+s*(9+i)+(s>0?2:-3),20+i*2,1,2,d)}
   P(x,16+s*7-(s<0?3:0),10,3,3,c);P(x,16+s*9-(s<0?4:0),7,4,4,l);P(x,16+s*9-(s<0?4:0),7,4,1,d)}P(x,13,11,1,2,d);P(x,18,11,1,2,d);px(x,13,10,'#1a1410');px(x,18,10,'#1a1410')},
 luon:x=>{const c='#7a5a2a',b='#c8a058';for(let i=0;i<26;i++){const X=3+i,Y=16+Math.round(Math.sin(i*.42)*4);P(x,X,Y-2,1,4,c);px(x,X,Y+1,b);if(i>2&&i<24&&i%5===0)px(x,X,Y-2,shade(c,-.3))}P(x,2,14+Math.round(0),2,3,c);P(x,3,15,2,1,'#fff8e0');px(x,3,15,'#1a1410')}};
function fishArt(k){if(FART[k])return FART[k];const[c,x]=mkCv(32,32);(FDRAW[k]||FDRAW.caro)(x);return FART[k]=outline(c)}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(!FDRAW[k]||!FISH[k])return f(x,k,X,Y,Sz);const im=x.imageSmoothingEnabled;x.imageSmoothingEnabled=false;x.drawImage(fishArt(k),X,Y,Sz,Sz);x.imageSmoothingEnabled=im}}
for(const k of FORD)delete ICO[k];

// ---------- Sổ thủy sản (tab trong Sổ tay) ----------
{const f=PANELS.book;PANELS.book=()=>{if(PNtab!==6){const r=f();r[1]=r[1].replace('</div>','<button data-tab="6">Thủy sản</button></div>');return r}
 const save=PNtab;PNtab=0;const r=f();PNtab=save;const bar=r[1].slice(0,r[1].indexOf('</div>')).replace(' class="on"',' class=""');
 const seen=S.fishSeen||{},cm=S.fishCm||{};let got=0;
 const cards=FORD.map(k=>{const ok=seen[k];if(ok)got++;const F=FISH[k];const where=(F.w.includes('ao')?'ao':'')+(F.w.length>1?', ':'')+(F.w.includes('song')?'sông':'');
  return`<div class="tsc${ok?'':' no'}"><canvas width="64" height="64" data-ts="${k}"></canvas><b>${ok?esc(F.n):'???'}</b><small>${ok?(cm[k]?cm[k]+'cm':'×'+ok):where}${F.far?' · xa':''}</small></div>`}).join('');
 r[1]=bar+'<button class="on" data-tab="6">Thủy sản</button></div>'+`<div class="tsg">${cards}</div><p class="dim">Đã câu ${got}/${FORD.length} loài · "xa": phải quăng xa mới gặp.</p>`;return r}}
{const f=ui.draw;ui.draw=function(){f.apply(this,arguments);if(PN!=='book'||PNtab!==6)return;const seen=S.fishSeen||{};
 document.querySelectorAll('#pn canvas[data-ts]').forEach(c=>{const x=c.getContext('2d'),k=c.dataset.ts;x.imageSmoothingEnabled=false;x.clearRect(0,0,64,64);x.drawImage(fishArt(k),0,0,64,64);
  if(!seen[k]){x.globalCompositeOperation='source-atop';x.fillStyle='#3a2a1a';x.fillRect(0,0,64,64);x.globalCompositeOperation='source-over'}})}}
{const st=document.createElement('style');st.textContent=`.tsg{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:3px}.tsc{display:flex;flex-direction:column;align-items:center;padding:2px 1px;border:2px solid #d8b070;border-radius:3px;background:#eaf4f8}.tsc.no{background:#efe4cc}.tsc canvas{width:48px;height:48px;image-rendering:pixelated}.tsc b{font-size:11px;text-align:center;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.tsc small{font-size:10px;color:#6a4a2a}@media (max-height:430px){.tsg{grid-template-columns:repeat(9,minmax(0,1fr))!important;gap:2px}.tsc{padding:1px}.tsc canvas{width:40px;height:40px}.tsc b{font-size:10px}.tsc small{font-size:9px}}@media (max-width:640px){.tsg{grid-template-columns:repeat(6,minmax(0,1fr))}}`;document.head.appendChild(st)}
