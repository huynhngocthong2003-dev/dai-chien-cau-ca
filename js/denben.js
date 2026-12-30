'use strict';
// ================= DẪN ĐƯỜNG Ở MIỀN HOANG: bến thuyền, quán hải sản, hang đá =================
// Thẻ Miền Hoang trong Bản đồ có thêm danh sách nơi đến; bấm là có mũi tên vàng dẫn đi, kể cả khi đang ở vườn hay làng.
function hoangPlaces(){const L=[];
 if(typeof BOAT!=='undefined')L.push(['Bến thuyền Biển Lặng',BOAT.x,BOAT.y]);
 if(typeof QHS!=='undefined')L.push(['Quán Hải Sản',QHS.x,QHS.y+1.2]);
 if(typeof HC!=='undefined')L.push(['Hang Đá',HC.mx+.5,HC.y1+1.5]);
 return L}
{const f=PANELS.bando;PANELS.bando=(...a)=>{const r=f(...a);if(typeof ddCur!=='function'||ddCur()!=='hoang')return r;
 const cur=G.dd&&G.dd.map==='hoang'?G.dd.n:'';
 r[1]+=`<div class="row c ddh">${hoangPlaces().map((p,i)=>`<button class="sb${p[0]===cur?'':' alt'}" data-ddh="${i}">${p[0]}</button>`).join('')}${G.dd?'<button class="sb alt" data-ddx>Bỏ dẫn đường</button>':''}</div>`;return r}}
$('#pn').addEventListener('click',e=>{if(PN!=='bando')return;const d=e.target.closest('[data-ddh]');if(!d)return;e.stopPropagation();
 if(typeof ulOn==='function'&&!ulOn('hoang')){toast(ulMsg('hoang'),'bad');sfx('no');return}
 const p=hoangPlaces()[+d.dataset.ddh];if(!p)return;G.dd={map:'hoang',n:p[0],x:p[1],y:p[2]};sfx('ui');ui.close();
 const dx=Math.round(p[1]-(S.map==='hoang'?S.px:WO)),dy=Math.round(p[2]-(S.map==='hoang'?S.py:WO));
 toast('Dẫn đường tới '+p[0]+': '+(dy<0?'bắc ':'nam ')+Math.abs(dy)+', '+(dx<0?'tây ':'đông ')+Math.abs(dx)+' bước. Đi theo mũi tên vàng.')},true);
// chấm vàng các nơi trên bản đồ Miền Hoang
{const f=drawWMap;drawWMap=function(){f();const c=document.getElementById('wmap');if(!c)return;const x=c.getContext('2d'),W=c.width,H=c.height,s=6;
 const ctr=S.map==='hoang'?[S.px,S.py]:[WO,WO],ccx=ctr[0]/16,ccy=ctr[1]/16;
 for(const p of hoangPlaces()){let X=W/2+(p[1]/16-ccx)*s,Y=H/2+(p[2]/16-ccy)*s;X=Math.max(5,Math.min(W-5,X));Y=Math.max(5,Math.min(H-22,Y));
  x.fillStyle='#1a0c04';x.fillRect(X-4,Y-4,8,8);x.fillStyle='#ffd23f';x.fillRect(X-3,Y-3,6,6)}}}
// lần đầu ra Miền Hoang: nhắc chỗ bến thuyền
{const f=wGo;wGo=function(...a){const r=f.apply(this,a);if(S&&!S.benTip){S.benTip=1;setTimeout(()=>toast('Bến thuyền ở phía tây nam Miền Hoang, hoặc đi xe buýt lên Phố Phú An, ra Cảng ở mép đông. Mở Bản đồ để được dẫn đường.'),5500)}return r}}
// ================= CẢNG PHÚ AN: khu riêng, đi từ mép đông Phố sang =================
const CG_W=70,CG_H=46,CG_ROW=[21,23];
const CG_BOAT={x:64.6,y:19.4},CG_DECO=[[61.5,6.6,.9],[58.5,36.6,.9],[56,28.5,1.6],[63,31,1]];// thuyền đánh cá, tàu lớn
function genCang(){const m=mkMap('cang',CG_W,CG_H),r=rng(1717);
 rect(m,0,0,CG_W-1,0,'T');rect(m,0,CG_H-1,CG_W-1,CG_H-1,'T');rect(m,0,0,0,CG_H-1,'T');
 rect(m,42,1,CG_W-1,CG_H-2,'W');rect(m,34,1,37,CG_H-2,'S');rect(m,38,1,41,CG_H-2,'P');// biển, bãi cát, kè đá
 rect(m,0,CG_ROW[0],41,CG_ROW[1],'P');rect(m,1,8,41,9,'P');rect(m,1,34,41,35,'P');rect(m,14,8,15,35,'P');
 rect(m,42,8,62,9,'P');rect(m,42,CG_ROW[0],66,CG_ROW[1],'P');rect(m,42,34,60,35,'P');// ba cầu tàu
 const B=(k,x,y)=>addB(m,k,x,y,null);
 for(const[k,x]of[['phoA',3],['phoC',8],['phoD',18],['phoB',25]])B(k,x,4);
 B('thuonghoi',3,17);B('cholon',18,17);B('phoD',28,17);
 B('phoB',3,30);B('nhahang',18,30);B('phoA',26,30);
 for(let y=3;y<CG_H-2;y+=4)deco(m,37,y,'den');for(let x=3;x<34;x+=5){deco(m,x,20,'den');deco(m,x,24,'den')}
 for(let i=0;i<50;i++){const x=1+r()*33|0,y=1+r()*(CG_H-2)|0;deco(m,x,y,r()<.5?'hoa':'bush',i)}
 rect(m,0,CG_ROW[0]-3,0,CG_ROW[1]+4,'G');rect(m,0,CG_ROW[0],1,CG_ROW[1],'P');m.exits=[{x0:0,y0:CG_ROW[0],y1:CG_ROW[1],to:'pho',tx:PHO_W-2,ty:null}];m.places={};m.farmable=()=>false;return m}
function ensureCang(){if(G.maps&&!G.maps.cang)G.maps.cang=genCang()}
{const f=genPho;genPho=function(){const m=f();rect(m,PHO_W-1,CG_ROW[0]-3,PHO_W-1,CG_ROW[1]+4,'G');rect(m,PHO_W-1,CG_ROW[0],PHO_W-1,CG_ROW[1],'P');m.exits.push({x0:PHO_W-1,y0:CG_ROW[0],y1:CG_ROW[1],to:'cang',tx:1,ty:null});return m}}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(r!==false&&G.maps){delete G.maps.cang;ensureCang()}return r}});
{const f=goMap;goMap=function(id,...a){if(id==='cang')ensureCang();return f(id,...a)}}
// bản đồ, dẫn đường
DD_AREA.splice(DD_AREA.findIndex(a=>a[0]==='pho')+1,0,['cang','Cảng']);DD_AN.cang='Cảng Phú An';
DD_EXIT.pho.cang=[PHO_W-1.3,22.5];DD_EXIT.cang={pho:[.7,22.5]};
{const f=ddPlaces;ddPlaces=function(id){const L=f(id);if(id==='pho')L.push(['Đường ra Cảng',PHO_W-1.5,22.5]);
 if(id==='cang')L.push(['Tàu Ra khơi',CG_BOAT.x-.5,CG_ROW[0]+.6],['Chợ cá',23,21.6,1],['Thương hội cảng',6.5,21.6,1],['Quán ăn bến',21,34.6,1],['Về Phố',.7,22.5]);return L}}
{const f=ensurePho;ensurePho=function(){f();ensureCang()}}
const canGan=()=>S.map==='cang'&&Math.hypot(S.px-CG_BOAT.x,S.py-CG_BOAT.y)<3;
function cgBoat(c,X,Y,k){c.save();c.translate(X,Y);c.scale(k,k);
 P(c,-15,5,30,3,'rgba(14,34,56,.35)');P(c,-14,-5,28,10,'#a8743e');P(c,-12,-7,24,2,'#a8743e');P(c,-12,5,24,2,'#a8743e');
 P(c,-14,-5,28,1,'#d8a850');P(c,-12,-7,24,1,'#f4d488');P(c,-12,6,24,1,'#4e3020');P(c,-15,-4,1,8,'#4e3020');P(c,14,-4,1,8,'#4e3020');
 P(c,-10,-3,20,6,'#7a4e2a');P(c,3,-3,6,6,'#d8a86a');P(c,4,-2,2,2,'#9ae4ff');
 P(c,-3,-14,1,14,'#6e4628');c.fillStyle='#f4f0e0';c.beginPath();c.moveTo(-2,-13);c.lineTo(-2,-2);c.lineTo(8,-4);c.closePath();c.fill();P(c,-2,-15,5,3,'#ff5a4a');c.restore()}
function cgSign(c,X,Y,t){c.font='bold 6px system-ui,sans-serif';const w=Math.ceil(c.measureText(t).width)+8;P(c,X-1,Y+6,2,8,'#4e3020');P(c,X-w/2,Y-3,w,10,'#0e2238');P(c,X-w/2,Y-3,w,1,'#a8762a');P(c,X-w/2,Y+6,w,1,'#a8762a');c.textAlign='center';c.fillStyle='#f4d488';c.fillText(t,X,Y+5)}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);
 if(m.id==='pho'&&Math.abs(S.px-PHO_W)<30)D.push([CG_ROW[0]-.5,9,c=>cgSign(c,(PHO_W-2)*16,(CG_ROW[0]-1)*16-4,'Cảng Phú An')]);
 if(m.id!=='cang')return;
 D.push([0,9,c=>{// ván cầu tàu
  const pl=(x0,x1,y0,y1)=>{for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){P(c,x*16,y*16,16,16,'#a8743e');P(c,x*16,y*16,1,16,'#7a4e2a');P(c,x*16+8,y*16,1,16,'#946238')}P(c,x0*16,(y1+1)*16,(x1-x0+1)*16,3,'#4e3020')};
  pl(42,62,8,9);pl(42,66,CG_ROW[0],CG_ROW[1]);pl(42,60,34,35)}]);
 for(const[x,y,k]of CG_DECO)D.push([y+.4,9,c=>cgBoat(c,x*16|0,y*16+Math.round(Math.sin(G.t*1.6+x)*1)|0,k)]);
 D.push([CG_BOAT.y+.4,9,c=>{const X=CG_BOAT.x*16|0,Y=CG_BOAT.y*16+Math.round(Math.sin(G.t*2))|0;cgBoat(c,X,Y,1.3);
  if(canGan())cgSign(c,X,Y-34,'Ra khơi')}]);
 D.push([16.9,9,c=>{cgSign(c,23*16,15*16,'Chợ cá');cgSign(c,6.5*16,15*16,'Thương hội cảng');cgSign(c,21*16,28*16,'Quán ăn bến')}])}}
{const f=act;act=function(){if(!G.fish&&!G.pause&&!G.place&&canGan()){ui.open('benthuyen');sfx('pick');return}return f.apply(this,arguments)}}
