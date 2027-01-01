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
{const f=act;act=function(){if(!G.fish&&!G.pause&&!G.place&&canGan()){sfx('pick');if(typeof vqRaKhoi==='function')vqRaKhoi();return}return f.apply(this,arguments)}}
// ================= NGƯỜI QUA LẠI Ở CẢNG =================
const CG_JOB=[['Phu khuân vác','#8a5a2a','Thùng này toàn cá đông lạnh, nặng muốn gãy lưng.',1],['Phu khuân vác','#6a6a4a','Tàu chiều nay chở gạo ra đảo đó.',1],
 ['Ngư dân','#3a6a9a','Đêm qua trúng mẻ cá thu, mừng hết lớn.'],['Cô bán cá','#c85a5a','Cá mới lên bờ nè, tươi rói luôn.'],['Thuyền trưởng','#f0f0f0','Muốn ra khơi thì lên chiếc tàu đầu cầu giữa.',0,1],
 ['Thủy thủ','#2a4a8a','Gió mùa này thổi mạnh, sóng to lắm.',0,1],['Bà bán nước','#9a7ac8','Nước mía, nước dừa đây, giải khát nè.'],['Anh vá lưới','#5a8a4a','Lưới rách một lỗ là cá chạy hết.'],
 ['Nhà buôn hải sản','#c8a030','Tôm hùm giá lên rồi, bán được lời to.'],['Cậu bé bán báo','#a8a8a8','Báo đây! Bão xa khơi, tàu nhỏ nằm bờ!'],['Phu khuân vác','#7a3a2a','Hàng về ba thuyền liền, làm không kịp thở.',1],
 ['Chú bảo vệ kho','#4a5a3a','Đêm nào chú cũng đi tuần dọc kè đá.',0,1],['Cô du khách','#3ac8c8','Biển ở đây xanh quá, chụp hình mỏi tay.'],['Ông lão kể chuyện','#8a7a5a','Hồi trẻ ông lặn xuống tận xác tàu đắm đó.']];
const CG_CAU=[[62.5,7.6,'Câu cả buổi mới được con cá nục.'],[66.5,20.6,'Đứng yên chút, cá sắp cắn câu rồi.'],[60.5,33.6,'Câu cá là để ngồi nghĩ, không phải để ăn.'],[42.5,10.6,'Cá ở chân cầu nhiều hơn ngoài xa.']];
function cgNpcInit(){const m=G.maps&&G.maps.cang;if(!m||G.cgN&&G.cgN.m===m)return;const r=rng(5151),road=[];
 for(let y=1;y<m.h-1;y++)for(let x=1;x<m.w-1;x++)if((m.get(x,y)==='P'||m.get(x,y)==='S')&&!solidAt(m,x,y))road.push([x,y]);m.road=road;
 const L=CG_JOB.map((j,i)=>{const p=road[r()*road.length|0];return{i,x:p[0]+.5,y:p[1]+.6,dir:0,walk:0,path:null,t:r()*3,job:j,box:j[3],look:{skin:SKINS[r()*5|0],hair:HAIRS[r()*5|0],shirt:j[1],pants:PANTS[r()*5|0],hat:j[4]?1:0,long:/Cô|Bà/.test(j[0])?1:0},say:'',sayT:0}});
 CG_CAU.forEach((c,i)=>L.push({i:100+i,x:c[0],y:c[1],dir:i===3?1:3,walk:0,fix:1,job:['Người câu cá','#4a7aa8',c[2]],look:{skin:SKINS[(i*2)%5],hair:HAIRS[i%5],shirt:['#4a7aa8','#a85a3a','#5a9a4a','#c8a030'][i],pants:PANTS[i%5],hat:1,long:0},say:'',sayT:0}));
 G.cgN=L;G.cgN.m=m}
{const f=goMap;goMap=function(id,...a){const r=f(id,...a);if(id==='cang')cgNpcInit();return r}}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);G.cgN=null;if(S&&S.map==='cang')cgNpcInit();return r}});
{const f=update;update=function(dt){f(dt);try{if(mode!=='play'||!S||S.map!=='cang')return;if(!G.cgN)cgNpcInit();const m=G.maps.cang,h=hour(),n=h<5||h>=22?4:h<7||h>=20?9:99;
 G.cgN.forEach((q,i)=>{q.off=!q.fix&&i>=n;if(q.off)return;if(q.sayT>0)q.sayT-=dt;if(q.fix)return;if(nsMove(q,i,m,m.road,q.box?1.2:1.6,dt,1717,G.cgN.length))return;if(q.stop>0){q.stop-=dt;q.walk=0;return}
  if(!q.path||!q.path.length){q.t-=dt;q.walk=0;if(q.t>0)return;const p=m.road[Math.random()*m.road.length|0];q.path=bfs(m,Math.floor(q.x),Math.floor(q.y),p[0],p[1])||[];q.t=1+Math.random()*4;if(q.path.length>60)q.path=q.path.slice(0,60);return}
  const[nx,ny]=q.path[0],tx=nx+.5,ty=ny+.6,dx=tx-q.x,dy=ty-q.y,d=Math.hypot(dx,dy),sp=(q.box?1.2:1.6)*dt;if(d<=sp){q.x=tx;q.y=ty;q.path.shift();if(q.path.length){const[ux,uy]=q.path[0],ex=ux+.5-q.x,ey=uy+.6-q.y,el=Math.hypot(ex,ey)||1,r=Math.min(sp-d,el);q.x+=ex/el*r;q.y+=ey/el*r}}else{q.x+=dx/d*sp;q.y+=dy/d*sp}
  q.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);q.walk+=dt*1.15})}catch(e){}}}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);try{if(m.id!=='cang'||!G.cgN)return;for(const q of G.cgN){if(q.off)continue;D.push([q.y,9,c=>{const X=q.x*16,Y=q.y*16;drawPerson(c,X,Y,q.look,q.dir,q.walk,0);
  if(q.box){const b=Math.round(Math.sin(q.walk)*.6);P(c,X-6,Y-31+b,12,9,'#a8743e');P(c,X-6,Y-31+b,12,1,'#d8a850');P(c,X-6,Y-27+b,12,1,'#6e4628');P(c,X-1,Y-31+b,2,9,'#6e4628')}
  if(q.fix){const s=q.dir===3?1:-1,tx=q.dir===1?X+2:X+s*22,ty=q.dir===1?Y-30:Y-24;c.strokeStyle='#5a3a20';c.lineWidth=1;c.beginPath();c.moveTo(X+s*4,Y-12);c.lineTo(tx,ty);c.stroke();
   c.strokeStyle='rgba(240,240,240,.7)';c.beginPath();c.moveTo(tx,ty);c.lineTo(tx+(q.dir===1?0:s*2),ty+(q.dir===1?-8:22)+Math.sin(G.t*2+q.i)*1.5);c.stroke()}
  if(q.sayT>0)phoBubble(c,X,Y-(q.box?38:30),q.say)}])}}catch(e){}}}
function cgNear(){if(S.map!=='cang'||!G.cgN)return null;const[dx,dy]=DIRV[S.dir],fx=S.px+dx*.7,fy=S.py+dy*.7;let b=null,bd=1;for(const q of G.cgN){if(q.off)continue;const d=Math.hypot(q.x-fx,q.y-fy);if(d<bd){bd=d;b=q}}return b}
{const f=act;act=function(){if(G.fish||G.pause||G.place||mode!=='play')return f();const q=cgNear();if(q){q.say=q.job[0]+': '+q.job[2];q.sayT=3.5;q.stop=3;if(!q.fix)q.dir=Math.abs(S.px-q.x)>Math.abs(S.py-q.y)?(S.px<q.x?2:3):(S.py<q.y?1:0);sfx('pick');return}return f()}}
// ================= CHỢ CÁ: bán cá giá cao hơn tạp hóa, mua mồi và hải sản =================
const CC_SEA=['canuc','muc','cathu','caduoibien','cangu','tomhum','camap','ghe'];
const CC_BUY=[['moi',10,40],['tep',1,40],['canuc',1,80],['muc',1,180],['cathu',1,300]];// hải sản bán gấp đôi giá gốc, cao hơn giá thu mua cao nhất (x1.875)// món, số lượng, giá
const CC_DOOR={x:22.5,y:21.3};
function ccPool(){return Object.keys(ITEMS).filter(k=>ITEMS[k].t==='fish'&&ITEMS[k].price>0&&ITEMS[k].price<900)}
function ccWant(){const P=ccPool(),r=rng(7000+(S.days|0)),L=[];while(L.length<3&&L.length<P.length){const k=P[r()*P.length|0];if(!L.includes(k))L.push(k)}return L}
function ccPrice(id){const I=ITEMS[id];if(!I||I.t!=='fish'||!(I.price>0))return 0;return Math.round(I.price*(CC_SEA.includes(id)?1.25:1.1)*(ccWant().includes(id)?1.5:1))}
const ccNear=()=>S.map==='cang'&&Math.abs(S.px-CC_DOOR.x)<1.3&&S.py>CC_DOOR.y-.6&&S.py<CC_DOOR.y+1.4;
PANELS.choca=()=>{const T=['Bán cá','Mua'],tabs=`<div class="tabs">${T.map((t,i)=>`<button class="${PNtab===i?'on':''}" data-tab="${i}">${t}</button>`).join('')}</div>`;
 if(PNtab===1)return['Chợ cá',tabs+`<div class="cols">${CC_BUY.map(([id,n,p],i)=>`<div class="sr">${img(id)}<div><b>${esc(ITEMS[id].n)}${n>1?' x'+n:''}</b><small>${ITEMS[id].t==='bait'?'Gắn cần câu, cá cắn nhanh hơn':'Hải sản tươi, về nấu ăn'}</small></div><span>${img('coin','sm')}${fmt(p)}</span><button class="sb" data-ccb="${i}">Mua</button></div>`).join('')}</div>`,1];
 const W=ccWant(),g=S.inv.map((s,i)=>{const p=s&&ccPrice(s.id);return`<div class="sl ${p?'':'off'}" data-ccs="${i}">${s?img(s.id)+(s.n>1?`<b>${s.n}</b>`:''):''}</div>`}).join('');
 return['Chợ cá',tabs+`<p class="dim">Hôm nay cần: <b>${W.map(k=>esc(ITEMS[k].n)).join(', ')}</b> (thêm 50%). Cá biển hơn tạp hóa 25%, cá đồng 10%.</p><p class="dim">Chạm con cá để bán cả chồng.</p><div class="grid g10 svg">${g}</div>`,1]};
$('#pn').addEventListener('click',e=>{if(PN!=='choca')return;const t=e.target.closest('[data-ccb],[data-ccs]');if(!t)return;e.stopPropagation();
 if(t.dataset.ccb!=null){const[id,n,p]=CC_BUY[+t.dataset.ccb];if(S.gold<p){toast('Không đủ tiền.');sfx('no');return}if(!addItem(id,n)){sfx('no');return}S.gold-=p;sfx('coin');toast('Đã mua '+ITEMS[id].n+(n>1?' x'+n:'')+'.');save();ui.draw();return}
 const i=+t.dataset.ccs,s=S.inv[i];if(!s)return;const p=ccPrice(s.id);if(!p){toast('Chợ cá chỉ mua cá.');sfx('no');return}
 const id=s.id,n=s.n,v=p*n;ui.confirm(`Bán ${n>1?n+' ':''}${ITEMS[id].n} được ${fmt(v)}đ?`,()=>{const q=S.inv[i];if(!q||q.id!==id||q.n!==n)return;S.inv[i]=null;S.gold+=v;S.st.shipped=(S.st.shipped||0)+1;sfx('coin');toast('+'+fmt(v)+'đ');save();ui.open('choca',0)})},true);
{const f=act;act=function(){if(!G.fish&&!G.pause&&!G.place&&mode==='play'&&ccNear()&&S.dir===1){ccEnter();return}return f.apply(this,arguments)}}
// cô bán cá đứng trước cửa chợ, quầy cá
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(m.id!=='cang')return;
 D.push([CC_DOOR.y+.3,9,c=>{const X=(CC_DOOR.x+2.4)*16,Y=(CC_DOOR.y+.3)*16;P(c,X-10,Y-6,20,8,'#8a5a2a');P(c,X-10,Y-6,20,1,'#c89a5a');P(c,X-9,Y-9,18,3,'#5ab8e0');
  for(let k=0;k<4;k++){P(c,X-8+k*4,Y-9,3,2,['#c8d0d8','#e8a080','#b8c0c8','#f0b0a0'][k])}P(c,X-9,Y+2,2,5,'#4e3020');P(c,X+7,Y+2,2,5,'#4e3020')}]);
 if(ccNear())D.push([99,9,c=>cgSign(c,CC_DOOR.x*16,(CC_DOOR.y+1.1)*16,'Đi vào chợ')])}}
// ---- bên trong Chợ cá
const CCI_W=16,CCI_H=9,CCI_DOOR=7,CCI_ST=[[2,5],[10,13]],CCI_SELL=[[3.5,3.4,'Cô Sáu bán cá','#c85a5a'],[11.5,3.4,'Chú Bảy hải sản','#3a6a9a']];
function genChoIn(){const m=mkMap('choca_in',CCI_W,CCI_H);m.indoor=1;m.inner=1;m.choca=1;m.farmable=()=>false;m.exits=[];m.places={};
 m.t.fill('h9');for(let x=0;x<CCI_W;x++){m.set(x,0,[3,12].includes(x)?'h4':'h1');m.set(x,1,'h2');m.set(x,CCI_H-1,'hb')}
 for(let y=0;y<CCI_H;y++){m.set(0,y,y<2?'h1':'hl');m.set(CCI_W-1,y,y<2?'h1':'hr')}m.set(CCI_DOOR,CCI_H-1,'h7');m.set(CCI_DOOR+1,CCI_H-1,'h7');
 for(const[a,b]of CCI_ST)for(let x=a;x<=b;x++)m.obj[key(x,4)]={k:'thungkho',fx:1,cc:1};
 for(const[o,x,y]of[['thungkho',1,2],['baogao',2,2],['baogao',13,2],['thungkho',14,2],['chumnuoc',1,6],['chumnuoc',14,6],['baogao',14,7],['thungkho',1,7],['chumnuoc',7,2],['chumnuoc',8,2]])m.obj[key(x,y)]={k:o,fx:1};
 return m}
function ccEnsureIn(){if(G.maps&&!G.maps.choca_in)G.maps.choca_in=genChoIn()}
function ccEnter(){ccEnsureIn();G.ccT=1.2;goMap('choca_in',CCI_DOOR+1,CCI_H-1.35);S.dir=1;sfx('pick');if(!S.ccSeen){S.ccSeen=1;setTimeout(()=>toast('Đến quầy, bấm vào người bán để mua bán cá.'),400)}}
function ccLeave(){G.ccT=1.2;goMap('cang',CC_DOOR.x,CC_DOOR.y+.5);S.dir=0}
{const f=goMap;goMap=function(id,...a){if(id==='choca_in')ccEnsureIn();return f(id,...a)}}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(r!==false&&G.maps){delete G.maps.choca_in;if(S&&S.map==='choca_in')ccEnsureIn()}return r}});
{const f=update;update=function(dt){f(dt);if(mode!=='play'||G.pause||!S)return;G.ccT=Math.max(0,(G.ccT||0)-dt);if(G.ccT)return;
 if(S.map==='cang'&&G.moving&&S.dir===1&&!G.place&&Math.floor(S.px)===Math.floor(CC_DOOR.x)&&S.py<CC_DOOR.y+.15&&S.py>CC_DOOR.y-.6)ccEnter();
 else if(S.map==='choca_in'&&S.py>CCI_H-.62)ccLeave()}}
{const f=act;act=function(){if(G.fish||G.pause||G.place||S.map!=='choca_in')return f.apply(this,arguments);const[tx,ty]=frontTile(),o=curMap().obj[key(tx,ty)];
 const near=CCI_SELL.find(q=>Math.hypot(S.px-q[0],S.py-q[1])<2.2);if((o&&o.cc)||near){ui.open('choca',0);sfx('pick');return}return f.apply(this,arguments)}}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(m.id!=='choca_in')return;
 for(const q of CCI_SELL){const look={skin:'#e8b896',hair:'#2a1a12',shirt:q[3],pants:'#3a3a5a',hat:0,long:0,pony:/Cô/.test(q[2])?1:0,apron:'#e8e8e8',cap:/Chú/.test(q[2])?'#3a6a9a':0};
  D.push([q[1],9,c=>{drawPerson(c,q[0]*16,q[1]*16,look,0,0,0);if(Math.hypot(S.px-q[0],S.py-q[1])<2.2)phoBubble(c,q[0]*16,q[1]*16-30,q[2])}])}
 D.push([4.95,9,c=>{for(const[a,b]of CCI_ST){const X=a*16,W=(b-a+1)*16,Y=4*16;P(c,X-1,Y-3,W+2,12,'#5a3a20');P(c,X,Y-2,W,9,'#d8f0f8');
  for(let k=0;k<(b-a+1)*3;k++){const fx=X+3+k*5,col=['#a8b8c8','#e89a80','#c8d0d8','#f0c080','#9ab0c0'][k%5];P(c,fx,Y,4,2,col);P(c,fx+3,Y-1,1,4,col);P(c,fx,Y+3,4,2,['#c8d0d8','#a8b8c8','#e8a080'][k%3])}
  P(c,X-1,Y+9,W+2,7,'#7a4e2a');P(c,X-1,Y+9,W+2,1,'#a8743e')}
  cgSign(c,CCI_W/2*16,1.2*16,'Chợ cá Phú An')}])}}
// ================= QUÁN ĂN BẾN: vào được bên trong, ăn tại quán hoặc mua mang về =================
const QA_DOOR={x:20.5,y:34.3},QAI_W=14,QAI_H=9,QAI_DOOR=6;
const QA_MENU=['nc_canuc','canhchua','mucnuong','chaca','ghehap','lauhaisan','nuocmia','vecafe'];
const qaEat=id=>Math.max(ITEMS[id].price+5,Math.round(ITEMS[id].price*1.1)),qaBuy=id=>Math.round(ITEMS[id].price*1.3);// luôn cao hơn giá bán lại
const QA_PPL=[[4.5,2.4,'Bà chủ quán','#c8783a',0,'Bà chủ quán: Hôm nay có lẩu hải sản, ngon bá cháy.'],[11.5,4.5,'Khách','#5a8ae8',2,'Khách: Canh chua ở đây chua thanh, ăn hoài không ngán.'],
 [2.5,6.5,'Khách','#8a5a2a',3,'Ngư dân: Ăn no rồi chiều ra khơi tiếp.'],[9.5,6.5,'Khách','#c85a8a',3,'Cô du khách: Mực nướng sa tế cay xè mà ghiền.']];
const qaNear=()=>S.map==='cang'&&Math.abs(S.px-QA_DOOR.x)<1.3&&S.py>QA_DOOR.y-.6&&S.py<QA_DOOR.y+1.4;
function genQuanIn(){const m=mkMap('quan_in',QAI_W,QAI_H);m.indoor=1;m.inner=1;m.quan=1;m.farmable=()=>false;m.exits=[];m.places={};
 m.t.fill('h5');for(let x=0;x<QAI_W;x++){m.set(x,0,[3,10].includes(x)?'h4':'h1');m.set(x,1,'h2');m.set(x,QAI_H-1,'hb')}
 for(let y=0;y<QAI_H;y++){m.set(0,y,y<2?'h1':'hl');m.set(QAI_W-1,y,y<2?'h1':'hr')}m.set(QAI_DOOR,QAI_H-1,'h7');m.set(QAI_DOOR+1,QAI_H-1,'h7');
 for(let x=2;x<=6;x++)m.obj[key(x,3)]={k:'quaygo',fx:1,qa:1};
 for(const[o,x,y]of[['bepcui',1,2],['chumnuoc',7,2],['kehang',2,2],['ban',10,4],['ghe',11,4],['ban',3,6],['ghe',2,6],['ban',10,6],['ghe',9,6],['chumnuoc',12,2]])m.obj[key(x,y)]={k:o,fx:1};
 return m}
function qaEnsureIn(){if(G.maps&&!G.maps.quan_in)G.maps.quan_in=genQuanIn()}
function qaEnter(){qaEnsureIn();G.ccT=1.2;goMap('quan_in',QAI_DOOR+1,QAI_H-1.35);S.dir=1;sfx('pick');if(!S.qaSeen){S.qaSeen=1;setTimeout(()=>toast('Đến quầy, bấm vào bà chủ để gọi món.'),400)}}
function qaLeave(){G.ccT=1.2;goMap('cang',QA_DOOR.x,QA_DOOR.y+.5);S.dir=0}
{const f=goMap;goMap=function(id,...a){if(id==='quan_in')qaEnsureIn();return f(id,...a)}}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(r!==false&&G.maps){delete G.maps.quan_in;if(S&&S.map==='quan_in')qaEnsureIn()}return r}});
{const f=update;update=function(dt){f(dt);if(mode!=='play'||G.pause||!S||G.ccT)return;
 if(S.map==='cang'&&G.moving&&S.dir===1&&!G.place&&Math.floor(S.px)===Math.floor(QA_DOOR.x)&&S.py<QA_DOOR.y+.15&&S.py>QA_DOOR.y-.6)qaEnter();
 else if(S.map==='quan_in'&&S.py>QAI_H-.62)qaLeave()}}
PANELS.quanben=()=>{const T=['Ăn tại quán','Mua mang về'],tabs=`<div class="tabs">${T.map((t,i)=>`<button class="${PNtab===i?'on':''}" data-tab="${i}">${t}</button>`).join('')}</div>`,eat=PNtab!==1;
 return['Quán ăn bến',tabs+`<div class="cols">${QA_MENU.map((id,i)=>`<div class="sr">${img(id)}<div><b>${esc(ITEMS[id].n)}</b><small>+${ITEMS[id].e} sức</small></div><span>${img('coin','sm')}${fmt(eat?qaEat(id):qaBuy(id))}</span><button class="sb" data-qa="${i}">${eat?(ITEMS[id].t==='drink'||/^(nuoc|vecafe|tra|caphe)/.test(id)?'Uống':'Ăn'):'Mua'}</button></div>`).join('')}</div>`,1]};
$('#pn').addEventListener('click',e=>{if(PN!=='quanben')return;const t=e.target.closest('[data-qa]');if(!t)return;e.stopPropagation();const id=QA_MENU[+t.dataset.qa],I=ITEMS[id];
 if(PNtab!==1){const p=qaEat(id);if(S.energy>=S.emax&&(!S.hmax||S.hp>=S.hmax)){toast('Đang no rồi.');sfx('no');return}if(S.gold<p){toast('Không đủ tiền.');sfx('no');return}
  S.gold-=p;S.energy=Math.min(S.emax,S.energy+I.e);if(S.hmax)S.hp=Math.min(S.hmax,(S.hp||0)+Math.round(I.e*.8));sfx('coin');toast('Ăn '+I.n+': +'+I.e+' sức.');save();ui.draw();return}
 const p=qaBuy(id);if(S.gold<p){toast('Không đủ tiền.');sfx('no');return}if(!addItem(id,1)){sfx('no');return}S.gold-=p;sfx('coin');toast('Đã mua '+I.n+'.');save();ui.draw()},true);
{const f=act;act=function(){if(!G.fish&&!G.pause&&!G.place&&mode==='play'){
  if(qaNear()&&S.dir===1){qaEnter();return}
  if(S.map==='quan_in'){const[tx,ty]=frontTile(),o=curMap().obj[key(tx,ty)];if((o&&o.qa)||Math.hypot(S.px-QA_PPL[0][0],S.py-QA_PPL[0][1])<2.2){ui.open('quanben',0);sfx('pick');return}
   const q=QA_PPL.slice(1).find(q=>Math.hypot(S.px-q[0],S.py-q[1])<1.5);if(q){G.qaSay={q,t:3.5};sfx('pick');return}}}
 return f.apply(this,arguments)}}
{const f=update;update=function(dt){f(dt);if(G.qaSay&&(G.qaSay.t-=dt)<=0)G.qaSay=null}}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);
 if(m.id==='cang'&&qaNear())D.push([99,9,c=>cgSign(c,QA_DOOR.x*16,(QA_DOOR.y+1.1)*16,'Đi vào quán')]);
 if(m.id!=='quan_in')return;
 QA_PPL.forEach((q,i)=>{const look={skin:['#e8b896','#f0c8a0','#c89068','#f0c8a0'][i],hair:['#4a4a4a','#2a1a12','#1a1410','#4a2a1a'][i],shirt:q[3],pants:'#3a3a5a',hat:i===2?1:0,long:i===3?1:0,bun:i===0?1:0,apron:i===0?'#c84a4a':0,glass:i===1?1:0,bag:i===3?'#e8a030':0,scarf:i===2?1:0};
  D.push([q[1],9,c=>{drawPerson(c,q[0]*16,q[1]*16,look,q[4],0,0);
   if(i===0&&Math.hypot(S.px-q[0],S.py-q[1])<2.2)phoBubble(c,q[0]*16,q[1]*16-30,q[2]);
   if(G.qaSay&&G.qaSay.q===q)phoBubble(c,q[0]*16,q[1]*16-30,q[5])}])});
 D.push([4.6,9,c=>{// bát đĩa trên bàn, nồi trên bếp
  for(const[x,y]of[[10,4],[3,6],[10,6]]){const X=x*16+8,Y=y*16+4;P(c,X-5,Y,4,3,'#f4f0e0');P(c,X-4,Y,2,1,'#e8783a');P(c,X+1,Y+1,4,3,'#f4f0e0');P(c,X+2,Y+1,2,1,'#5a9a4a');P(c,X-1,Y-3,1,5,'#8a5a2a')}
  const X=1*16+8,Y=2*16-2;P(c,X-5,Y,10,5,'#3a3a3a');P(c,X-4,Y-1,8,1,'#5a5a5a');for(let k=0;k<3;k++)P(c,X-3+k*3,Y-4-((G.t*6+k*3)%6|0),1,2,'rgba(240,240,240,.7)');
  cgSign(c,QAI_W/2*16,1.2*16,'Quán ăn bến')}])}}
// ================= THƯƠNG HỘI CẢNG: vào được bên trong, hợp đồng chở hàng ra đảo =================
const TH_DOOR={x:6.5,y:21.3},THI_W=14,THI_H=9,THI_DOOR=6,TH_CLERK=[7.5,3.4];
const TH_DEST=['Đảo Hòn Tre','Cù lao Xanh','Đảo Ngọc','Hòn Sơn','Bến Côn'];
function thState(){const T=S.thc=S.thc||{rep:0,d:-1,done:[]};if(T.d!==(S.days|0)){T.d=S.days|0;T.done=[]}return T}
function thBonus(){const r=thState().rep;return Math.min(.3,Math.floor(r/5)*.05)}
function thOrders(){const P=Object.keys(ITEMS).filter(k=>['crop','artisan','forage','fish'].includes(ITEMS[k].t)&&ITEMS[k].price>=15&&ITEMS[k].price<=300).sort();
 const r=rng(9100+(S.days|0)),L=[];while(L.length<3){const id=P[r()*P.length|0];if(L.some(o=>o.id===id))continue;const n=Math.max(2,Math.min(20,Math.round(700/ITEMS[id].price)));
  L.push({i:L.length,id,n,to:TH_DEST[r()*TH_DEST.length|0],pay:Math.round(ITEMS[id].price*n*(1.5+thBonus()))})}return L}
const thNear=()=>S.map==='cang'&&Math.abs(S.px-TH_DOOR.x)<1.3&&S.py>TH_DOOR.y-.6&&S.py<TH_DOOR.y+1.4;
function genThIn(){const m=mkMap('th_in',THI_W,THI_H);m.indoor=1;m.inner=1;m.thc=1;m.farmable=()=>false;m.exits=[];m.places={};
 m.t.fill('h9');for(let x=0;x<THI_W;x++){m.set(x,0,[3,10].includes(x)?'h4':'h1');m.set(x,1,'h2');m.set(x,THI_H-1,'hb')}
 for(let y=0;y<THI_H;y++){m.set(0,y,y<2?'h1':'hl');m.set(THI_W-1,y,y<2?'h1':'hr')}m.set(THI_DOOR,THI_H-1,'h7');m.set(THI_DOOR+1,THI_H-1,'h7');
 for(let x=6;x<=9;x++)m.obj[key(x,4)]={k:'quaygo',fx:1,th:1};
 for(const[o,x,y]of[['kehang',1,2],['kehang',2,2],['bang',5,2],['thungkho',11,2],['thungkho',12,2],['thungkho',12,3],['baogao',11,6],['baogao',12,6],['thungkho',12,7],['barrel',1,6],['barrel',1,7],['ghe',3,6]])m.obj[key(x,y)]={k:o,fx:1,th:o==='bang'?1:0};
 return m}
function thEnsureIn(){if(G.maps&&!G.maps.th_in)G.maps.th_in=genThIn()}
function thEnter(){thEnsureIn();G.ccT=1.2;goMap('th_in',THI_DOOR+1,THI_H-1.35);S.dir=1;sfx('pick');if(!S.thSeen){S.thSeen=1;setTimeout(()=>toast('Đến bàn, bấm vào thư ký để nhận hợp đồng chở hàng.'),400)}}
function thLeave(){G.ccT=1.2;goMap('cang',TH_DOOR.x,TH_DOOR.y+.5);S.dir=0}
{const f=goMap;goMap=function(id,...a){if(id==='th_in')thEnsureIn();return f(id,...a)}}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(r!==false&&G.maps){delete G.maps.th_in;if(S&&S.map==='th_in')thEnsureIn()}return r}});
{const f=update;update=function(dt){f(dt);if(mode!=='play'||G.pause||!S||G.ccT)return;
 if(S.map==='cang'&&G.moving&&S.dir===1&&!G.place&&Math.floor(S.px)===Math.floor(TH_DOOR.x)&&S.py<TH_DOOR.y+.15&&S.py>TH_DOOR.y-.6)thEnter();
 else if(S.map==='th_in'&&S.py>THI_H-.62)thLeave()}}
PANELS.thcang=()=>{const T=thState(),O=thOrders(),b=Math.round(thBonus()*100);
 return['Thương hội cảng',`<p class="dim">Chở hàng ra đảo: giao đủ hàng là nhận tiền ngay. Mỗi ngày 3 đơn mới. Uy tín <b>${T.rep}</b>${b?` (thưởng thêm ${b}%)`:''}, cứ 5 đơn tăng 5%, tối đa 30%.</p>`+
 O.map(o=>{const has=countItem(o.id),done=T.done.includes(o.i);return`<div class="sr">${img(o.id)}<div><b>${o.n} ${esc(ITEMS[o.id].n)}</b><small>Đi ${o.to} · có ${has}/${o.n}</small></div><span>${img('coin','sm')}${fmt(o.pay)}</span><button class="sb${done||has<o.n?' alt':''}" data-th="${o.i}"${done?' disabled':''}>${done?'Đã giao':'Giao'}</button></div>`}).join(''),1]};
$('#pn').addEventListener('click',e=>{if(PN!=='thcang')return;const t=e.target.closest('[data-th]');if(!t)return;e.stopPropagation();const T=thState(),o=thOrders()[+t.dataset.th];if(!o||T.done.includes(o.i))return;
 if(countItem(o.id)<o.n){toast('Chưa đủ '+ITEMS[o.id].n+' ('+countItem(o.id)+'/'+o.n+').');sfx('no');return}
 takeItem(o.id,o.n);S.gold+=o.pay;T.done.push(o.i);T.rep++;S.st.shipped=(S.st.shipped||0)+1;sfx('coin');toast('Hàng đã lên tàu đi '+o.to+': +'+fmt(o.pay)+'đ, uy tín +1.');save();ui.draw()},true);
{const f=act;act=function(){if(!G.fish&&!G.pause&&!G.place&&mode==='play'){
  if(thNear()&&S.dir===1){thEnter();return}
  if(S.map==='th_in'){const[tx,ty]=frontTile(),o=curMap().obj[key(tx,ty)];if((o&&o.th)||Math.hypot(S.px-TH_CLERK[0],S.py-TH_CLERK[1])<2.2){ui.open('thcang');sfx('pick');return}}}
 return f.apply(this,arguments)}}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);
 if(m.id==='cang'&&thNear())D.push([99,9,c=>cgSign(c,TH_DOOR.x*16,(TH_DOOR.y+1.1)*16,'Đi vào Thương hội')]);
 if(m.id!=='th_in')return;
 const look={skin:'#f0c8a0',hair:'#1a1410',shirt:'#f0f0f0',pants:'#2a2a3a',hat:0,long:0,glass:1,must:1};
 D.push([TH_CLERK[1],9,c=>{drawPerson(c,TH_CLERK[0]*16,TH_CLERK[1]*16,look,0,0,0);if(Math.hypot(S.px-TH_CLERK[0],S.py-TH_CLERK[1])<2.2)phoBubble(c,TH_CLERK[0]*16,TH_CLERK[1]*16-30,'Anh Tư thư ký')}]);
 D.push([4.7,9,c=>{const X=6*16,Y=4*16;P(c,X+4,Y-1,10,7,'#f4f0e0');P(c,X+5,Y,8,1,'#8a8a8a');P(c,X+5,Y+2,6,1,'#8a8a8a');P(c,X+40,Y-3,4,6,'#2a2a2a');P(c,X+41,Y-6,1,3,'#f4f0e0');// giấy tờ, lọ mực
  cgSign(c,THI_W/2*16,1.2*16,'Thương hội cảng')}])}}
// ================= CÁC NHÀ PHỐ Ở CẢNG: nhà nào cũng vào được =================
// [x cửa, y trước cửa, tên, kiểu, người ở [tên, màu áo, tóc dài], câu nói]
const CG_HOME=[
 [4,8,'Nhà ông lão','gift',['Ông Năm','#8a7a5a',0],['Hồi trẻ ông lặn xuống tận xác tàu đắm ngoài khơi.','Biển hiền mà giận lên thì không ai cản nổi.','Thấy chim hải âu bay thấp là sắp mưa đó con.','Cái la bàn này theo ông bốn chục năm rồi.']],
 [9,8,'Tiệm đồ câu','cau',['Chị Hai','#5a9a4a',1],['Mồi tươi mới về, cá cắn liền tay.','Câu đầu cầu tàu buổi sáng là trúng nhất.']],
 [20,8,'Nhà trọ Hải Âu','tro',['Cô Tám','#c86a8a',1],['Mệt thì nằm nghỉ chút cho lại sức.','Phòng sạch, gió biển mát rượi.']],
 [27,8,'Nhà thuyền trưởng','home',['Bà Ba','#3a6aa8',1],['Ông nhà tui đi biển ba ngày mới về.','Con gái tui đang học ở Phố Phú An.']],
 [30,21,'Xưởng vá lưới','home',['Anh Sơn','#7a5a3a',0],['Một tấm lưới vá cả tuần mới xong.','Lưới cước bền hơn lưới gai nhiều.']],
 [5,34,'Nhà ngư dân','home',['Chú Lộc','#2a4a8a',0],['Mai trời êm, chú ra khơi sớm.','Cá thu mùa này béo lắm.']],
 [27,34,'Nhà cô bán cá','home',['Cô Út','#c85a5a',1],['Sáng nào cô cũng ra chợ từ bốn giờ.','Cá tươi là nhìn mắt cá trong veo.']]];
const HI_W=9,HI_H=7,HI_DOOR=4;
const hiNear=()=>S.map==='cang'?CG_HOME.findIndex(h=>Math.abs(S.px-(h[0]+.5))<1.3&&S.py>h[1]+.7&&S.py<h[1]+2.4):-1;
function genHi(i){const H=CG_HOME[i],m=mkMap('nh_'+i,HI_W,HI_H);m.indoor=1;m.inner=1;m.cgh=i;m.farmable=()=>false;m.exits=[];m.places={};
 m.t.fill(i%2?'h5':'h9');for(let x=0;x<HI_W;x++){m.set(x,0,[2,6].includes(x)?'h4':'h1');m.set(x,1,'h2');m.set(x,HI_H-1,'hb')}
 for(let y=0;y<HI_H;y++){m.set(0,y,y<2?'h1':'hl');m.set(HI_W-1,y,y<2?'h1':'hr')}m.set(HI_DOOR,HI_H-1,'h7');m.set(HI_DOOR+1,HI_H-1,'h7');
 const O={gift:[['ksach',1,2],['ghe',2,3],['ban',6,2],['chau',7,4]],cau:[['kehang',1,2],['kehang',2,2],['quaygo',4,3],['quaygo',5,3],['thungong',7,2],['barrel',7,4]],
  tro:[['giuong',1,2],['giuong',1,4],['quaygo',5,3],['quaygo',6,3],['chau',7,2]],home:[['giuong',1,2],['tugo',3,2],['ban',6,3],['ghe',7,3],['chumnuoc',7,5]]}[H[3]];
 for(const[o,x,y]of O)m.obj[key(x,y)]={k:o,fx:1};return m}
function hiEnter(i){const id='nh_'+i;if(!G.maps[id])G.maps[id]=genHi(i);G.ccT=1.2;goMap(id,HI_DOOR+1,HI_H-1.35);S.dir=1;sfx('pick');toast(CG_HOME[i][2]);
 const H=CG_HOME[i];if(H[3]==='gift'&&!(S.cgGift)){S.cgGift=1;setTimeout(()=>{if(addItem('moi',10))toast(H[4][0]+' tặng 10 mồi câu: "Ghé chơi hoài nghen con."')},500)}}
function hiLeave(){const i=curMap().cgh,H=CG_HOME[i];G.ccT=1.2;goMap('cang',H[0]+.5,H[1]+1.2);S.dir=0}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(r!==false&&G.maps){CG_HOME.forEach((h,i)=>delete G.maps['nh_'+i]);if(S&&/^nh_\d$/.test(S.map)){const i=+S.map.slice(3);G.maps[S.map]=genHi(i)}}return r}});
{const f=goMap;goMap=function(id,...a){if(/^nh_\d$/.test(id)&&!G.maps[id])G.maps[id]=genHi(+id.slice(3));return f(id,...a)}}
const HI_PPL=[4.5,3.2];// người ở đứng giữa phòng phía trên
{const f=update;update=function(dt){f(dt);if(G.hiSay&&(G.hiSay.t-=dt)<=0)G.hiSay=null;if(mode!=='play'||G.pause||!S||G.ccT)return;
 if(S.map==='cang'&&G.moving&&S.dir===1&&!G.place){const i=CG_HOME.findIndex(h=>Math.floor(S.px)===h[0]&&S.py<h[1]+1.15&&S.py>h[1]+.5);if(i>=0)hiEnter(i)}
 else if(/^nh_\d$/.test(S.map)&&S.py>HI_H-.62)hiLeave()}}
PANELS.cgtro=()=>{const p=60;return['Nhà trọ Hải Âu',`<p class="dim">Nằm nghỉ hai tiếng, dậy là đầy sức. Mở cửa tới 8 giờ tối.</p><div class="sr">${img('coin')}<div><b>Nghỉ hai tiếng</b><small>Hồi đầy sức và máu</small></div><span>${img('coin','sm')}${p}</span><button class="sb" data-tro>Nghỉ</button></div>`,1]};
const CAU_SELL=[['moi',10,40],['moi',30,110],['nuocloc',1,20]];
PANELS.cgcau=()=>['Tiệm đồ câu',`<div class="cols">${CAU_SELL.map(([id,n,p],i)=>`<div class="sr">${img(id)}<div><b>${esc(ITEMS[id].n)}${n>1?' x'+n:''}</b><small>${id==='moi'?'Gắn cần câu, cá cắn nhanh hơn':'Uống cho đỡ khát'}</small></div><span>${img('coin','sm')}${fmt(p)}</span><button class="sb" data-cau="${i}">Mua</button></div>`).join('')}</div>`,1];
$('#pn').addEventListener('click',e=>{
 if(PN==='cgtro'&&e.target.closest('[data-tro]')){e.stopPropagation();if(hour()>=20){toast('Tối rồi, về nhà ngủ nha.');sfx('no');return}if(S.gold<60){toast('Không đủ tiền.');sfx('no');return}
  S.gold-=60;S.min+=120;S.energy=S.emax;if(S.hmax)S.hp=S.hmax;ui.close();sfx('down');toast('Ngủ một giấc ngon lành. Đầy sức rồi.');save();return}
 const t=e.target.closest('[data-cau]');if(PN==='cgcau'&&t){e.stopPropagation();const[id,n,p]=CAU_SELL[+t.dataset.cau];if(S.gold<p){toast('Không đủ tiền.');sfx('no');return}if(!addItem(id,n)){sfx('no');return}S.gold-=p;sfx('coin');toast('Đã mua '+ITEMS[id].n+(n>1?' x'+n:'')+'.');save();ui.draw()}},true);
{const f=act;act=function(){if(!G.fish&&!G.pause&&!G.place&&mode==='play'){
  if(S.map==='cang'&&S.dir===1){const i=hiNear();if(i>=0){hiEnter(i);return}}
  const m=curMap();if(m&&m.cgh!=null&&Math.hypot(S.px-HI_PPL[0],S.py-HI_PPL[1])<2.2){const H=CG_HOME[m.cgh];
   if(H[3]==='tro'){ui.open('cgtro');sfx('pick');return}if(H[3]==='cau'){ui.open('cgcau');sfx('pick');return}
   G.hiN=((G.hiN||0)+1)%H[5].length;G.hiSay={t:3.5,s:H[4][0]+': '+H[5][G.hiN]};sfx('pick');return}}
 return f.apply(this,arguments)}}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);
 if(m.id==='cang'){const i=hiNear();if(i>=0)D.push([99,9,c=>cgSign(c,(CG_HOME[i][0]+.5)*16,(CG_HOME[i][1]+2.1)*16,'Vào '+CG_HOME[i][2])]);return}
 if(m.cgh==null)return;const H=CG_HOME[m.cgh],look={skin:['#f0c8a0','#e8b896','#c89068'][m.cgh%3],hair:H[3]==='gift'?'#d8d0c0':'#2a1a12',shirt:H[4][1],pants:'#3a3a5a',hat:0,long:H[4][2]};if(typeof dnStyle==='function'){if(!G.hiLook||G.hiLook.k!==m.cgh)G.hiLook={k:m.cgh,L:dnStyle(look,H[4][0]+' '+H[2],rng(77+m.cgh))};Object.assign(look,G.hiLook.L)}
 D.push([HI_PPL[1],9,c=>{drawPerson(c,HI_PPL[0]*16,HI_PPL[1]*16,look,0,0,0);
  if(G.hiSay)phoBubble(c,HI_PPL[0]*16,HI_PPL[1]*16-30,G.hiSay.s);else if(Math.hypot(S.px-HI_PPL[0],S.py-HI_PPL[1])<2.2)phoBubble(c,HI_PPL[0]*16,HI_PPL[1]*16-30,H[4][0])}]);
}}
