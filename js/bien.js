'use strict';
// ================= BIỂN LẶNG: vùng biển trong Miền Hoang + hải sản =================
// Phía Tây Nam cổng có một vịnh biển lớn với bãi cát và cầu tàu. Câu ở biển ra hải sản; rùa biển, cá heo câu được thì thả về.
const SEA={x:WO-70,y:WO+60,rx:50,ry:34};
BIOME.push('Biển Lặng');BIOC.push('#2a6ab8');const SEAB=BIOME.length-1;
const seaE=(x,y)=>{const dx=(x-SEA.x)/SEA.rx,dy=(y-SEA.y)/SEA.ry;return Math.sqrt(dx*dx+dy*dy)+(vnoise(x/7,y/7,5151)-.5)*.14};
const PIER=[SEA.y-SEA.ry+1,SEA.y-SEA.ry+11];
const isPier=(x,y)=>(x===SEA.x||x===SEA.x+1)&&y>=PIER[0]&&y<=PIER[1];
{const f=wInfo;wInfo=function(x,y){if(isPier(x,y))return['F',SEAB];const e=seaE(x,y);if(e>=1)return f(x,y);
 if(e<.86)return['W',SEAB];return[hash2(x,y,5152)<.03?'R':'S',SEAB]}}
{const f=wObjs;wObjs=function(C){f(C);for(let j=0;j<16;j++)for(let i=0;i<16;i++){if(C.b[j*16+i]!==SEAB)continue;const x=C.cx*16+i,y=C.cy*16+j,k=x+','+y,t=C.t[j*16+i];
  if(t!=='S'){delete C.o[k];continue}if(C.o[k]&&C.o[k].k!=='ocbuou')delete C.o[k];if(!C.o[k]&&hash2(x,y,5153)<.025)C.o[k]={k:'ocbuou',f:1}}}}
const seaAt=(x,y)=>seaE(Math.floor(x),Math.floor(y))<.9;

// ---- loài
Object.assign(FISH,{
 baba:      {n:'Ba ba',         price:180,s:[0,1,2],  h:[6,26],w:['ao','song'],d:.5, col:'#6a7a4a'},
 caduoisong:{n:'Cá đuối sông',  price:300,s:[1,2,3],  h:[6,26],w:['song'],     d:.65,col:'#8a6a4a',far:.5},
 canuc:     {n:'Cá nục',        price:40, s:[0,1,2,3],h:[6,26],w:['bien'],     d:.2, col:'#5a8ab8'},
 muc:       {n:'Mực ống',       price:90, s:[0,1,2,3],h:[6,26],w:['bien'],     d:.35,col:'#f0b8b0'},
 ghe:       {n:'Ghẹ xanh',      price:120,s:[1,2,3],  h:[6,26],w:['bien'],     d:.4, col:'#3a6ab8'},
 cathu:     {n:'Cá thu',        price:150,s:[0,1,2,3],h:[6,26],w:['bien'],     d:.45,col:'#3a6a9a',far:.3},
 caduoibien:{n:'Cá đuối ó',     price:260,s:[1,2],    h:[6,26],w:['bien'],     d:.6, col:'#2a3a4a',far:.5},
 cangu:     {n:'Cá ngừ',        price:420,s:[0,1,2,3],h:[6,26],w:['bien'],     d:.65,col:'#1e3a6a',far:.6},
 tomhum:    {n:'Tôm hùm',       price:700,s:[0,3],    h:[6,26],w:['bien'],     d:.7, col:'#c8602a',far:.55},
 camap:     {n:'Cá mập con',    price:1100,s:[1,2],   h:[6,26],w:['bien'],     d:.85,col:'#7a8a98',far:.75},
 ruabien:   {n:'Rùa biển',      price:0,  s:[0,1,2,3],h:[6,26],w:['bien'],     d:.6, col:'#5a7a3a',far:.5,rel:1},
 caheo:     {n:'Cá heo',        price:0,  s:[0,1,2,3],h:[6,26],w:['bien'],     d:.8, col:'#8a9ab0',far:.8,rel:1}});
Object.assign(FCM,{baba:30,caduoisong:60,canuc:18,muc:25,ghe:15,cathu:60,caduoibien:120,cangu:90,tomhum:35,camap:110,ruabien:80,caheo:200});
FORD.splice(FORD.indexOf('luon')+1,0,'baba','caduoisong');
FORD.push('canuc','muc','ghe','cathu','tomhum','caduoibien','cangu','camap','ruabien','caheo');
for(const k of['baba','caduoisong','canuc','muc','ghe','cathu','caduoibien','cangu','tomhum','camap','ruabien','caheo']){const F=FISH[k];ITEMS[k]={n:F.n,t:'fish',price:F.price,e:F.rel?0:Math.min(60,Math.round(F.price*.3))};
 if(!F.rel&&!['tomhum','ghe','baba'].includes(k))ITEMS['say_'+k]={n:(k==='muc'?'Khô mực':'Khô '+F.n.charAt(0).toLowerCase()+F.n.slice(1)),t:'artisan',price:Math.round(F.price*2.1+10),e:22,src:k}}
GOALS.push({k:'bien',n:'Câu cá ở Biển Lặng',t:s=>['canuc','muc','ghe','cathu'].some(k=>(s.fishSeen||{})[k])},{k:'thaorua',n:'Thả một chú rùa biển về biển',t:s=>(s.fishSeen||{}).ruabien});

// ---- chọn loài ở biển
{const f=pickFish;pickFish=function(){const F=G.fish;if(!F||S.map!=='hoang'||!seaAt(F.x,F.y)){for(let i=0;i<6;i++){const k=f();if(!FISH[k]||!FISH[k].w.includes('bien'))return k}return'caro'}
 const fr=F.far||0;if(Math.random()<.05)return'dep';if(fr>=.8&&Math.random()<.03)return'caheo';if(fr>=.5&&Math.random()<.04)return'ruabien';if(fr>=.75&&[1,2].includes(S.season)&&Math.random()<.04)return'camap';
 const L=Object.keys(FISH).filter(k=>{const q=FISH[k];return q.w.includes('bien')&&!q.rel&&k!=='camap'&&q.s.includes(S.season)&&(!q.far||fr>=q.far)});
 const w=L.map(k=>1.4-FISH[k].d);let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<L.length;i++){r-=w[i];if(r<=0)return L[i]}return'canuc'}}
// ---- rùa biển, cá heo: ghi vào sổ rồi thả về
{const f=caught;caught=function(id){const Q=FISH[id];if(!Q||!Q.rel)return f(id);S.st.fish++;S.fishSeen[id]=(S.fishSeen[id]||0)+1;gainXp('fish',30);
 const fr=G.fish&&G.fish.far||0,cm=Math.round(FCM[id]*(.7+Math.random()*.4+fr*.4));S.fishCm=S.fishCm||{};if(cm>(S.fishCm[id]||0))S.fishCm[id]=cm;
 S.gold+=150;sfx('lv');toast('Đã thả '+Q.n+' ('+cm+'cm) về biển. Phúc lành: +150đ','lv')}}
// ---- khám phá, dịch chuyển, bản đồ
{const f=update;update=function(dt){f(dt);if(mode!=='play'||!S||S.map!=='hoang')return;S.sea=S.sea||{};if(!S.sea.seen&&seaE(Math.floor(S.px),Math.floor(S.py))<1){S.sea.seen=1;toast('Khám phá: Biển Lặng','lv');sfx('lv')}}}
{const f=PANELS.wtravel;PANELS.wtravel=()=>{const r=f();if(S.sea&&S.sea.seen)r[1]=r[1].replace('<button class="sb alt" data-wt="gate">','<button class="sb alt" data-wt="sea">Biển Lặng</button><button class="sb alt" data-wt="gate">');return r}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('[data-wt="sea"]');if(!t)return;wGo(SEA.x+1,PIER[0]+1.6,0);sfx('down')},true);
{const f=drawWMap;drawWMap=function(){f();const c=document.getElementById('wmap');if(!c)return;const x=c.getContext('2d'),W=c.width,H=c.height,s=6;const ctr=S.map==='hoang'?[S.px,S.py]:[WO,WO];
 const X=W/2+(SEA.x-ctr[0])/16*s,Y=H/2+(SEA.y-ctr[1])/16*s;x.strokeStyle='#5aa8f0';x.lineWidth=1;x.setLineDash([2,2]);x.beginPath();x.ellipse(X,Y,SEA.rx/16*s,SEA.ry/16*s,0,0,7);x.stroke();x.setLineDash([]);
 if(S.sea&&S.sea.seen){x.fillStyle='#9ad0ff';x.font='bold 10px sans-serif';x.textAlign='center';x.fillText('Biển Lặng',X,Y+3)}}}
// sóng trắng vỗ bờ, cột cầu tàu
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!m.wild||Math.abs(S.px-SEA.x)>SEA.rx+30||Math.abs(S.py-SEA.y)>SEA.ry+24)return;
 const[cx,cy]=G.cam,vw=cv.width/K,vh=cv.height/K,x0=Math.floor(cx/16)-1,x1=Math.ceil((cx+vw)/16)+1,y0=Math.floor(cy/16)-1,y1=Math.ceil((cy+vh)/16)+1;
 D.push([-1e9,9,c=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(m.get(x,y)!=='W'||seaE(x,y)<.8)continue;const t=G.t*1.5+x*.7+y*.3,a=(Math.sin(t)+1)/2;c.globalAlpha=.35+a*.4;c.fillStyle='#f4faff';
   if(m.get(x,y-1)==='S')c.fillRect(x*16+2,y*16+1+a*2,12,1);if(m.get(x,y+1)==='S')c.fillRect(x*16+2,y*16+13-a*2,12,1);if(m.get(x-1,y)==='S')c.fillRect(x*16+1+a*2,y*16+3,1,10);if(m.get(x+1,y)==='S')c.fillRect(x*16+14-a*2,y*16+3,1,10)}c.globalAlpha=1}]);
 for(let y=PIER[0];y<=PIER[1];y+=3)for(const x of[SEA.x,SEA.x+1])if(m.get(x,y+1)==='W')D.push([y+.2,9,c=>{P(c,x*16+(x===SEA.x?1:12),y*16+14,3,6,'#5a3a20')}]);
 D.push([PIER[0]-.5,9,c=>{const X=SEA.x*16,Y=(PIER[0]-1)*16;P(c,X+4,Y-6,2,18,'#6e4628');P(c,X-4,Y-10,26,8,'#e8d8b0');P(c,X-4,Y-10,26,1,'#6e4628');c.font='bold 5px sans-serif';c.textAlign='center';c.fillStyle='#1e3a6a';c.fillText('BIỂN LẶNG',X+9,Y-4)}])}}

// ---------- tranh vẽ ----------
Object.assign(FDRAW,{
 canuc:x=>{fishBody(x,{len:24,h:8,c:'#5a8ab8',bel:'#e8f0f4',tail:'fork',dor:[.35,.55,3],line:'#f0d040',fin:'#4a7aa8'})},
 cathu:x=>{fishBody(x,{len:30,h:9,c:'#3a6a9a',bel:'#eef2f6',tail:'fork',dor:[.3,.45,4],fin:'#2a4a6a'});tsPaint(x,()=>{x.strokeStyle='#1a2a4a';x.lineWidth=1;x.beginPath();for(let i=0;i<7;i++){x.moveTo(8+i*3,11);x.quadraticCurveTo(10+i*3,13,8+i*3,15)}x.stroke()})},
 cangu:x=>{fishBody(x,{len:30,h:14,c:'#1e3a6a',bel:'#e8eef4',tail:'fork',tl:6,dor:[.3,.45,5],fin:'#2a4a7a',blunt:.7});for(let i=0;i<5;i++){px(x,19+i*2,9+Math.round(i*.6),'#f0d040');px(x,19+i*2,23-Math.round(i*.6),'#f0d040')}},
 camap:x=>{fishBody(x,{len:32,h:10,c:'#7a8a98',bel:'#f0f2f4',tail:'fork',tl:8,dor:[.38,.52,7],fin:'#6a7a88',blunt:.5,eyeC:'#1a1a1a'});for(let i=0;i<3;i++)P(x,8+i*2,14,1,4,'#4a5a68');P(x,2,17,4,1,'#4a5a68')},
 muc:x=>{const c='#f0b8b0',d='#d88a80';for(let i=0;i<16;i++){const hh=Math.round(2+Math.min(i,10)*.35);P(x,14+i,16-hh,1,hh*2,i%3?c:d)}P(x,28,10,3,12,c);P(x,29,9,2,14,d);P(x,11,13,4,6,'#f8d0c8');P(x,12,14,2,2,'#1a1410');
  x.strokeStyle=d;x.lineWidth=1;x.beginPath();for(let i=0;i<5;i++){const y=13+i*1.5;x.moveTo(11,y);x.quadraticCurveTo(6,y+Math.sin(i)*3,1,y+(i-2)*2)}x.stroke()},
 ghe:x=>{const c='#3a6ab8',l='#6a9ae0',d='#1e3a7a';x.fillStyle=c;x.beginPath();x.moveTo(4,16);x.lineTo(16,11);x.lineTo(28,16);x.lineTo(20,22);x.lineTo(12,22);x.closePath();x.fill();for(const[a,b]of[[11,16],[16,14],[21,16],[14,19],[19,19]])P(x,a,b,2,1,'#e8f0ff');P(x,4,15,2,2,l);P(x,26,15,2,2,l);
  for(const s of[-1,1]){P(x,16+s*7-(s<0?3:0),8,3,3,l);P(x,16+s*10-(s<0?4:0),5,4,4,c);P(x,16+s*10-(s<0?4:0),5,4,1,'#c84a4a');for(let i=0;i<3;i++)P(x,16+s*(7+i*2)-(s<0?1:0),22+i,1,3,d)}px(x,14,12,'#1a1410');px(x,18,12,'#1a1410')},
 tomhum:x=>{const c='#c8602a',d='#7a3010',l='#e8904a';for(let i=0;i<7;i++){const X=8+i*3,o2=i>4?i-4:0,Y=16+Math.round(Math.sin(i*.5)*1.5);P(x,X,Y-4+o2,3,8-o2*2,i%2?c:l);P(x,X,Y-4+o2,3,1,d);px(x,X+1,Y-2+o2,'#f8d8a0');if(i<5)P(x,X+1,Y+4,1,3,d)}
  P(x,29,14,3,3,d);P(x,29,18,3,3,d);P(x,30,16,2,2,c);P(x,3,12,6,8,c);P(x,3,12,6,1,d);for(const a of[4,6])px(x,a,11,d);px(x,4,14,'#1a1410');
  x.strokeStyle=d;x.lineWidth=1;x.beginPath();x.moveTo(4,13);x.quadraticCurveTo(10,1,30,2);x.moveTo(5,13);x.quadraticCurveTo(14,5,31,7);x.stroke();x.strokeStyle=c;x.lineWidth=1.5;x.beginPath();x.moveTo(5,19);x.lineTo(2,24);x.moveTo(7,19);x.lineTo(6,26);x.stroke()},
 caduoisong:x=>{const c='#8a6a4a',d='#5a4a30';x.fillStyle=c;x.beginPath();x.ellipse(13,16,10,9,0,0,7);x.fill();x.fillStyle=d;for(const[a,b]of[[9,12],[14,11],[17,15],[11,18],[15,20],[8,16]]){x.beginPath();x.arc(a,b,1.3,0,7);x.fill()}
  x.strokeStyle=c;x.lineWidth=2;x.beginPath();x.moveTo(22,16);x.quadraticCurveTo(28,15,31,19);x.stroke();P(x,8,13,2,1,'#1a1410');P(x,15,13,2,1,'#1a1410')},
 caduoibien:x=>{const c='#2a3a4a';x.fillStyle=c;x.beginPath();x.moveTo(4,12);x.quadraticCurveTo(10,8,15,10);x.lineTo(20,8);x.quadraticCurveTo(26,10,28,6);x.quadraticCurveTo(27,16,20,21);x.lineTo(14,21);x.quadraticCurveTo(6,18,4,12);x.fill();
  for(const[a,b]of[[9,13],[13,12],[17,12],[21,11],[24,9],[15,16],[19,16],[11,16]])px(x,a,b,'#f4f8ff');P(x,4,12,3,3,'#3a4a5a');x.strokeStyle=c;x.lineWidth=1;x.beginPath();x.moveTo(17,21);x.quadraticCurveTo(16,27,10,31);x.stroke()},
 baba:x=>{const c='#6a7a4a',l='#8a9a5a';x.fillStyle=c;x.beginPath();x.ellipse(17,16,10,8,0,0,7);x.fill();x.fillStyle=l;x.beginPath();x.ellipse(17,15,7,5,0,0,7);x.fill();for(const[a,b]of[[14,13],[19,14],[17,17]])px(x,a,b,'#4a5a30');
  P(x,3,14,5,3,c);P(x,1,15,2,1,c);px(x,5,14,'#1a1410');for(const[a,b]of[[9,10],[24,10],[9,21],[24,21]])P(x,a,b,3,2,c);P(x,26,15,3,2,c)},
 ruabien:x=>{const c='#5a7a3a',sh='#7a5a2a',l='#a8803a';x.fillStyle=sh;x.beginPath();x.ellipse(16,16,10,8,0,0,7);x.fill();x.strokeStyle='#4a3218';x.lineWidth=1;for(const[a,b]of[[16,16],[11,13],[21,13],[11,19],[21,19]]){x.beginPath();for(let i=0;i<6;i++){const q=i/6*6.283;x.lineTo(a+Math.cos(q)*3,b+Math.sin(q)*2.5)}x.closePath();x.stroke()}
  x.fillStyle=l;x.globalAlpha=.4;x.beginPath();x.ellipse(14,13,5,3,0,0,7);x.fill();x.globalAlpha=1;P(x,2,14,5,4,c);px(x,3,15,'#1a1410');x.fillStyle=c;for(const[a,b,r]of[[8,8,-.6],[8,24,.6]]){x.save();x.translate(a,b);x.rotate(r);x.fillRect(-5,-2,9,4);x.restore()}P(x,24,11,4,3,c);P(x,24,19,4,3,c)},
 caheo:x=>{const c='#8a9ab0',d='#6a7a90',b='#e8eef4';x.fillStyle=c;x.beginPath();x.moveTo(1,17);x.quadraticCurveTo(6,9,16,10);x.quadraticCurveTo(26,11,30,15);x.lineTo(30,17);x.quadraticCurveTo(20,22,8,20);x.quadraticCurveTo(4,20,1,18);x.fill();
  x.fillStyle=b;x.beginPath();x.moveTo(3,18);x.quadraticCurveTo(12,21,22,18);x.quadraticCurveTo(12,23,3,18);x.fill();x.fillStyle=d;x.beginPath();x.moveTo(14,10);x.lineTo(19,4);x.lineTo(20,11);x.fill();
  x.beginPath();x.moveTo(29,15);x.lineTo(32,10);x.lineTo(31,16);x.lineTo(32,22);x.lineTo(29,17);x.fill();P(x,12,18,4,2,d);P(x,6,14,2,2,'#1a1410');px(x,6,14,'#ffffff');P(x,1,17,4,1,d)},
 carong:x=>{x.globalAlpha=.3;x.fillStyle='#ffd88a';x.beginPath();x.ellipse(16,16,15,10,0,0,7);x.fill();x.globalAlpha=1;
  fishBody(x,{len:32,h:12,c:'#e8b040',bel:'#f8e8b0',tail:'round',tl:7,dor:[.62,.95,4],dorShape:'flat',fin:'#d84a2a',wh:[[3,-4],[3,-2]],whc:'#c89020',eyeC:'#ffffff',blunt:.45});
  tsPaint(x,()=>{for(let X=7;X<25;X+=3)for(let Y=11;Y<21;Y+=3){P(x,X,Y,3,2,'#f8d878');P(x,X,Y+1,3,1,'#c86a20')}})}});
for(const k of FORD){delete ICO[k];delete FART[k]}
