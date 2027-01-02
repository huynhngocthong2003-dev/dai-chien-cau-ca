'use strict';
// ================= THÀNH PHỐ PHÚ AN =================
// Mua vé xe buýt ở Bến xe đầu làng, lên xe (6h–22h) thì xé một vé để lên phố. Phố rộng, đông người, mỗi người một nghề.
// Tiệm vàng (mua bán đá quý giá tốt), Chợ Lớn (đồ cao cấp), Thương hội (đổi nông sản lấy vật liệu, đổi mỗi ngày),
// Nhà hàng, Quán cà phê, Ngân hàng (gửi tiền lấy lãi), Sàn giao dịch (chợ người chơi), Tiệm xe đạp & giáp.
const PHO_W=74,PHO_H=46,XE_GIA=30,XE_H=[6,22];
Object.assign(BLDDEF,{
 benxe:{w:3,h:2,roof:2,wall:'#d8d0b8',wt:'plank',roofc:'#3a6a9a',door:1,win:[]},
 phoA:{w:4,h:4,roof:2,wall:'#f2e2c4',roofc:'#b84a32',door:1,win:[1,2],win2:[3],floors:1,shut:'#3a7a5a'},
 phoB:{w:4,h:4,roof:2,wall:'#d8e8f0',roofc:'#4a5a7a',door:2,win:[1,2],win2:[0],floors:1,shut:'#c87a3a'},
 phoC:{w:4,h:4,roof:2,wall:'#f0d0d8',roofc:'#8a3a4a',door:1,win:[0,2,3],win2:[3],floors:1},
 phoD:{w:5,h:4,roof:2,wall:'#e8e0a8',roofc:'#5a7a3a',door:2,win:[1,3],win2:[0,4],floors:1,awning:1},
 tiemvang:{w:5,h:4,roof:2,wall:'#f6e8b8',roofc:'#c89a28',door:2,win:[1,3],win2:[0,4],floors:1,sign:1,lantern:1},
 cholon:{w:10,h:4,roof:3,wall:'#ecdcc0',wt:'brick',roofc:'#a8402a',door:4,win:[1,3,6,8],floors:1,awning:1,sign:1},
 thuonghoi:{w:7,h:4,roof:3,wall:'#c8a878',roofc:'#5a3a2a',door:3,win:[1,5],win2:[1,5],floors:1,curl:1,doorc:'#5a2a14'},
 nhahang:{w:6,h:4,roof:2,wall:'#f4c8a0',roofc:'#8a2a1e',door:2,win:[1,4],win2:[0,5],floors:1,lantern:1,awning:1},
 nganhang:{w:7,h:4,roof:3,wall:'#eef0f4',wt:'brick',roofc:'#2a3a5a',door:3,win:[1,2,4,5],floors:1,sign:1,doorc:'#3a3a4a'},
 cafe:{w:4,h:3,roof:2,wall:'#e8d8c8',roofc:'#6a4a3a',door:1,win:[2,3],awning:1},
 sangd:{w:6,h:4,roof:3,wall:'#d0e0d8',wt:'brick',roofc:'#2a6a5a',door:2,win:[1,4],win2:[0,5],floors:1,sign:1},
 tiemxe:{w:5,h:3,roof:2,wall:'#dcd0f0',roofc:'#5a4a8a',door:2,win:[0,4],awning:1}});
Object.assign(ITEMS,{
 xedap:{n:'Xe đạp',t:'special',price:0,d:'Đi đường nhanh hơn 25% ở mọi nơi ngoài trời. Chỉ cần để trong túi.'},
 giapthep:{n:'Giáp thép phố',t:'gear',price:1200,d:'Bớt thêm 25% sát thương. Chỉ cần để trong túi.'},
 vecafe:{n:'Cà phê sữa đá',t:'food',price:20,e:35,d:'Tỉnh cả người.'}});
const PHO_SP={};// ô cửa → loại tiệm
// ---- bản đồ
function genPho(){const m=mkMap('pho',PHO_W,PHO_H),r=rng(909);m.city=1;
 rect(m,0,0,PHO_W-1,0,'T');rect(m,0,PHO_H-1,PHO_W-1,PHO_H-1,'T');rect(m,0,0,0,PHO_H-1,'T');rect(m,PHO_W-1,0,PHO_W-1,PHO_H-1,'T');
 // phố: đường lớn ngang, 4 đường dọc, 2 đường nhánh
 const H=[[7,8],[21,23],[37,38]],V=[[5,6],[24,25],[48,49],[67,68]];
 for(const[a,b]of H)rect(m,1,a,PHO_W-2,b,'P');for(const[a,b]of V)rect(m,a,1,b,PHO_H-2,'P');
 // quảng trường + đài phun nước
 rect(m,30,25,43,34,'P');rect(m,35,28,38,31,'W');
 for(const[x,y]of[[31,26],[42,26],[31,33],[42,33]])deco(m,x,y,'den');
 // công viên góc dưới phải
 for(let y=39;y<PHO_H-1;y++)for(let x=50;x<66;x++){const v=r();if(v<.08)m.set(x,y,'T');else if(v<.16)deco(m,x,y,'hoa',x+y);else if(v<.2)deco(m,x,y,'bush',x)}
 rect(m,55,40,60,43,'W');
 const B=(k,x,y,sp)=>{const b=addB(m,k,x,y,sp?'pho':null);if(sp){const s=m.spots[m.spots.length-1];s.shop=sp;rect(m,s.x,s.y,s.x,s.y,'P')}return b};
 // dãy nhà phía bắc đường lớn (cửa nhìn xuống đường y21)
 B('benxe',8,19,'benxe');B('tiemvang',12,17,'vang');B('phoA',18,17);B('cafe',27,18,'cafe');B('cholon',32,17,'cho');B('phoB',43,17);
 B('nganhang',51,17,'bank');B('phoC',59,17);B('phoA',63,17);
 // dãy nhà phía nam đường lớn (cửa nhìn xuống đường y37)
 B('thuonghoi',8,33,'buon');B('tiemxe',16,34,'xe');B('nhahang',50,33,'an');B('sangd',58,33,'san');B('phoB',26,33);
 // dãy trên cùng (cửa nhìn xuống đường y7)
 for(const[k,x]of[['phoA',8],['phoC',13],['phoB',18],['phoD',27],['phoA',33],['phoC',38],['phoB',43],['phoD',51],['phoA',57],['phoC',62]])B(k,x,3);
 // dãy giữa (cửa nhìn xuống đường y21 từ hàng y9..20 đã có) và hàng phía dưới cùng
 for(const[k,x]of[['phoB',8],['phoA',13],['phoC',18],['phoD',27],['phoA',33],['phoB',38],['phoC',43]])B(k,x,39);
 rect(m,1,43,47,43,'P');
 // vỉa hè + đèn + cây
 for(let x=2;x<PHO_W-2;x+=5){deco(m,x,20,'den');deco(m,x,36,'den');deco(m,x,24,'den')}
 for(let x=3;x<PHO_W-2;x+=6){if(m.get(x,9)==='G')m.set(x,9,'A')}
 for(let i=0;i<60;i++){const x=1+r()*(PHO_W-2)|0,y=1+r()*(PHO_H-2)|0;if(m.get(x,y)==='G'&&!m.solidB.has(key(x,y)))deco(m,x,y,r()<.5?'hoa':'bush',i)}
 m.exits=[];m.places={};m.farmable=()=>false;
 return m}
function ensurePho(){if(G.maps&&!G.maps.pho)G.maps.pho=genPho()}
['loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(r!==false){if(G.maps)delete G.maps.pho;ensurePho();phoNpcInit()}return r}});
{const f=newGame;newGame=function(...a){const r=f.apply(this,a);if(G.maps)delete G.maps.pho;ensurePho();return r}}
{const f=goMap;goMap=function(id,...a){if(id==='pho'){ensurePho();phoNpcInit()}return f(id,...a)}}
if(typeof BB_MAPN!=='undefined')BB_MAPN.pho='Thành phố';
// ---- bến xe trong làng
const BX=()=>[LX(2),LY(11)];
{const f=genLang;genLang=function(){const m=f();const[x,y]=BX();for(let yy=y;yy<y+3;yy++)for(let xx=x;xx<x+3;xx++){delete m.deco[key(xx,yy)];if(m.get(xx,yy)!=='P'&&m.get(xx,yy)!=='D')m.set(xx,yy,'G')}
 addB(m,'benxe',x,y,'benxe');return m}}
const xeOpen=()=>{const h=hour();return h>=XE_H[0]&&h<XE_H[1]};
ITEMS.vexe={n:'Vé xe buýt',t:'special',price:0,d:'Mỗi lần lên xe buýt (làng ↔ thành phố) xé một vé. Mua ở Bến xe.'};
PANELS.benxe=()=>{const inPho=S.map==='pho',open=xeOpen(),v=countItem('vexe');
 return['Bến xe buýt',`<div class="sr">${img('vexe')}<div><b>Vé xe buýt</b><small>Đang có ${v} vé</small></div><button class="sb alt" data-vx="1" ${S.gold<XE_GIA?'disabled':''}>1 vé ${XE_GIA}đ</button><button class="sb alt" data-vx="10" ${S.gold<XE_GIA*9?'disabled':''}>10 vé ${fmt(XE_GIA*9)}đ</button></div>
  <p class="dim">${open?(inPho?'Xe về Làng Sen Hạ':'Xe lên Thành phố Phú An')+', mất chừng 1 giờ.':'Xe buýt chạy từ 6 giờ sáng tới 10 giờ tối. Giờ này hết xe rồi.'}</p>
  <div class="row c"><button class="sb" data-xe ${open&&v?'':'disabled'}>${v?(inPho?'Lên xe về làng':'Lên xe lên phố'):'Cần mua vé trước'}</button></div>`]};
$('#pn').addEventListener('click',e=>{if(PN!=='benxe')return;const vb=e.target.closest('[data-vx]');if(vb&&!vb.disabled){const n=+vb.dataset.vx,g=n===10?XE_GIA*9:XE_GIA*n;if(S.gold<g)return;if(!addItem('vexe',n)){toast('Túi đầy rồi.');return}S.gold-=g;sfx('coin');toast('Đã mua '+n+' vé xe buýt.');save();ui.draw();return}
 const t=e.target.closest('[data-xe]');if(!t||t.disabled)return;if(!countItem('vexe')||!xeOpen())return;
 takeItem('vexe',1);S.min+=60;ui.close();sfx('down');const up=S.map!=='pho';busRide(up,()=>{if(!up){const[x,y]=BX();goMap('lang',x+1.5,y+2.8);S.dir=0}else{ensurePho();const sp=G.maps.pho.spots.find(s=>s.shop==='benxe');goMap('pho',sp.x+.5,sp.y+.8);S.dir=0;if(!S.phoSeen){S.phoSeen=1;toast('Khám phá: Thành phố Phú An','lv');sfx('lv')}}ui.fadeMap()})});
{const f=useSpot;useSpot=function(sp){if(sp&&sp.k==='benxe')return ui.open('benxe');if(sp&&sp.k==='pho'){if(sp.shop==='benxe')return ui.open('benxe');return phoShop(sp.shop)}return f.apply(this,arguments)}}

// ---- người đi phố: mỗi người một nghề
const PHO_JOB=[['Cảnh sát giao thông','#2a4a8a','Đi đường nhớ nhìn trước ngó sau nghe.'],['Cô bán bánh mì','#e8a050','Bánh mì nóng giòn nè, ăn không con?'],['Anh thợ điện','#e8c030','Cả dãy phố cúp điện, chạy muốn xỉu.'],
 ['Chị nhân viên ngân hàng','#3a6aa8','Gửi tiền bên chị lãi đều mỗi ngày đó.'],['Ông bán vé số','#8a7a5a','Vé số đây, mua giùm ông tờ.'],['Cô giáo','#c86a8a','Chiều nay chấm bài tới khuya luôn.'],
 ['Anh xe ôm công nghệ','#2a9a5a','Kẹt xe quá trời, giao đơn không kịp.'],['Đầu bếp nhà hàng','#f0f0f0','Phố này ai cũng ghiền món cá kho của tui.'],['Thợ may','#9a4ac8','Vải lụa tơ tằm mới về, đẹp lắm.'],
 ['Nhà buôn gỗ','#7a4a2a','Gỗ lim trên rừng giờ hiếm, giá lên vùn vụt.'],['Kỹ sư xây dựng','#e8783a','Cuối năm khu này mọc thêm tòa nhà mới.'],['Họa sĩ đường phố','#3ac8c8','Ngồi yên chút, để tui vẽ bạn nè.'],
 ['Bác bảo vệ','#4a5a3a','Đêm nào bác cũng đi tuần quanh quảng trường.'],['Sinh viên','#5a8ae8','Đi làm thêm kiếm tiền đóng học phí.'],['Thợ kim hoàn','#c8a030','Hồng ngọc mà có vết nứt là mất nửa giá.'],
 ['Người giao báo','#a8a8a8','Báo sáng đây! Giá đá quý lại tăng!']];
const HAIRS=['#1a1410','#2a1a12','#4a2a1a','#6a4a2a','#d8d0c0'],SKINS=['#f0c8a0','#e8b896','#c89068','#b8845a','#8a5a3a'],PANTS=['#2a2a3a','#3a3a5a','#4a3a2a','#2a4a3a','#5a5a5a'];
function phoNpcInit(){const m=G.maps&&G.maps.pho;if(!m)return;if(G.phoN&&G.phoN.length)return;G.phoN=[];const r=rng(4141);const road=[];for(let y=1;y<m.h-1;y++)for(let x=1;x<m.w-1;x++)if(m.get(x,y)==='P'&&!solidAt(m,x,y))road.push([x,y]);m.road=road;
 PHO_JOB.forEach((j,i)=>{const p=road[r()*road.length|0];G.phoN.push({i,x:p[0]+.5,y:p[1]+.6,dir:0,walk:0,path:null,t:r()*3,job:j,look:{skin:SKINS[r()*5|0],hair:HAIRS[r()*5|0],shirt:j[1],pants:PANTS[r()*5|0],hat:j[0]==='Cảnh sát giao thông'||j[0]==='Ông bán vé số'?1:0,long:r()<.4?1:0},say:'',sayT:0})})}
{const f=update;update=function(dt){f(dt);try{if(mode!=='play'||!S||S.map!=='pho'||!G.phoN)return;const m=G.maps.pho,h=hour(),n=h<6||h>=22?6:h<8||h>=20?11:G.phoN.length;
 G.phoN.forEach((q,i)=>{q.off=i>=n;if(q.off)return;if(q.sayT>0)q.sayT-=dt;if(nsMove(q,i,m,m.road,1.6,dt,4141,G.phoN.length))return;if(q.stop>0){q.stop-=dt;q.walk=0;return}
  if(!q.path||!q.path.length){q.t-=dt;q.walk=0;if(q.t>0)return;const p=m.road[Math.random()*m.road.length|0];q.path=bfs(m,Math.floor(q.x),Math.floor(q.y),p[0],p[1])||[];q.t=1+Math.random()*4;if(q.path.length>60)q.path=q.path.slice(0,60);return}
  const[nx,ny]=q.path[0],tx=nx+.5,ty=ny+.6,dx=tx-q.x,dy=ty-q.y,d=Math.hypot(dx,dy),sp=1.6*dt;if(d<=sp){q.x=tx;q.y=ty;q.path.shift();if(q.path.length){const[ux,uy]=q.path[0],ex=ux+.5-q.x,ey=uy+.6-q.y,el=Math.hypot(ex,ey)||1,r=Math.min(sp-d,el);q.x+=ex/el*r;q.y+=ey/el*r}}else{q.x+=dx/d*sp;q.y+=dy/d*sp}
  q.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);q.walk+=dt*1.15})}catch(e){}}}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);try{if(m.id==='lang'){const[x,y]=BX();D.push([y+6,9,c=>phoSign(c,(x+1.8)*16,(y+2)*16-34,'Bến xe')])}if(m.id!=='pho'||!G.phoN)return;for(const q of G.phoN){if(q.off)continue;D.push([q.y,9,x=>{drawPerson(x,q.x*16,q.y*16,q.look,q.dir,q.walk,0);if(q.sayT>0)phoBubble(x,q.x*16,q.y*16-30,q.say)}])}
 for(const s of m.spots)if(s.shop&&PHO_NAME[s.shop]){const b=s.b,X=(b.x+b.w/2)*16,Y=(b.y+b.h)*16-36;D.push([b.y+b.h+.05,9,x=>phoSign(x,X,Y,PHO_NAME[s.shop])])}}catch(e){}}}
function phoBubble(x,X,Y,t){x.font='bold 7px sans-serif';const w=Math.min(150,x.measureText(t).width+8);x.fillStyle='rgba(255,252,240,.95)';x.fillRect(X-w/2,Y-10,w,11);x.strokeStyle='#5a3a20';x.lineWidth=1;x.strokeRect(X-w/2+.5,Y-9.5,w-1,10);x.fillStyle='#3a2410';x.textAlign='center';x.fillText(t,X,Y-2,w-6)}
function phoSign(x,X,Y,t){x.font='bold 7px sans-serif';const w=x.measureText(t).width+8;x.fillStyle='#3a2410';x.fillRect(X-w/2-1,Y-9,w+2,12);x.fillStyle='#f4e4b0';x.fillRect(X-w/2,Y-8,w,10);x.fillStyle='#3a2410';x.textAlign='center';x.fillText(t,X,Y)}
const PHO_NAME={benxe:'Bến xe',vang:'Tiệm vàng Kim Hoa',cafe:'Cà phê Gió',cho:'Chợ Lớn',bank:'Ngân hàng Phú An',buon:'Thương hội',an:'Nhà hàng Phố Biển',san:'Sàn giao dịch',xe:'Xe đạp & Giáp'};
function phoNear(){if(S.map!=='pho'||!G.phoN)return null;const[dx,dy]=DIRV[S.dir],fx=S.px+dx*.7,fy=S.py+dy*.7;let b=null,bd=1;for(const q of G.phoN){if(q.off)continue;const d=Math.hypot(q.x-fx,q.y-fy);if(d<bd){bd=d;b=q}}return b}
{const f=act;act=function(){if(G.fish||G.pause||G.place||mode!=='play')return f();const q=phoNear();if(q){q.say=q.job[0]+': '+q.job[2];q.sayT=3.5;q.stop=3;q.dir=Math.abs(S.px-q.x)>Math.abs(S.py-q.y)?(S.px<q.x?2:3):(S.py<q.y?1:0);sfx('pick');return}return f()}}
// đi xe đạp nhanh hơn
{const f=movePlayer;movePlayer=function(dt){const m=curMap();return f(countItem('xedap')&&m&&!m.indoor?dt*1.25:dt)}}
{const f=hurt;hurt=function(n,from){return f(countItem('giapthep')?Math.max(1,Math.round(n*.75)):n,from)}}

// ---- các tiệm
const phoDay=()=>(S.year||1)*1000+S.season*100+S.day;
function phoShop(k){if(k==='san'){ui.open('cho');return}if(k==='cafe'){ui.open('phocafe');return}G.phoK=k;ui.open('phoshop')}
const GEMS=['thachanh','ngoclam','hongngoc','kimcuong','tinhbong'].filter(k=>ITEMS[k]);
const CHO_LON=[['golim',260],['thoibk',650],['thoivang',320],['thoibac',220],['muiten',60,20],['phan',40,10],['caogung',260]].filter(([k])=>ITEMS[k]);
const BVAL={golim:260,thoisat:120,thoivang:320,thoibk:650,dathu:80};for(const g of['thachanh','ngoclam','hongngoc','kimcuong'])if(ITEMS[g])BVAL[g]=ITEMS[g].price*2;
function buonOffers(){const d=phoDay(),r=rng(d*13+7);const IN=Object.keys(ITEMS).filter(k=>{const I=ITEMS[k];return I.price>=20&&I.price<=400&&['crop','fish','animal','artisan','forage'].includes(I.t)});
 const OUT=[['golim',1],['thoisat',3],['thoivang',2],['thachanh',1],['ngoclam',1],['thoibk',1],['dathu',2]].filter(([k])=>ITEMS[k]);const L=[];
 for(let i=0;i<4&&IN.length;i++){const a=IN[r()*IN.length|0],o=OUT[r()*OUT.length|0],val=(BVAL[o[0]]||ITEMS[o[0]].price)*o[1]*1.25,n=Math.max(3,Math.min(60,Math.round(val/ITEMS[a].price)));L.push({i,a,n,o:o[0],on:o[1]})}return L}
function anList(){const d=phoDay(),r=rng(d*7+3);const L=Object.keys(ITEMS).filter(k=>{const I=ITEMS[k];return I.e&&I.price>=60&&I.t!=='forage'&&I.t!=='crop'&&I.t!=='fish'});const out=[];while(out.length<4&&L.length){out.push(L.splice(r()*L.length|0,1)[0])}return out}
const bankS=()=>{const B=S.bank=S.bank||{g:0,d:-1};if(B.lo==null)B.lo=B.g;return B};
// lãi tính trên số dư thấp nhất kể từ lần trả lãi trước: rút ra rồi gửi lại trong ngày không được lãi cao
const bankLai=B=>Math.floor(Math.min(B.g,B.lo==null?B.g:B.lo)*.01);
PANELS.phoshop=()=>{const k=G.phoK,T=PNtab||0,tabs=(L)=>`<div class="tabs">${L.map((t,i)=>`<button class="${i===T?'on':''}" data-tab="${i}">${t}</button>`).join('')}</div>`;
 const row=(id,sub,btn,dis,data)=>`<div class="sr">${img(id)}<div><b>${esc(ITEMS[id].n)}</b><small>${sub}</small></div><button class="sb" ${data} ${dis?'disabled':''}>${btn}</button></div>`;
 if(k==='vang'){if(T===0)return[PHO_NAME.vang,tabs(['Mua đá','Bán đá'])+GEMS.filter(g=>g!=='tinhbong').map(g=>{const p=Math.round(ITEMS[g].price*2);return row(g,'Có '+countItem(g),fmt(p)+'đ',S.gold<p,`data-pb="${g}" data-p="${p}"`)}).join(''),1];
  return[PHO_NAME.vang,tabs(['Mua đá','Bán đá'])+GEMS.map(g=>{const p=Math.round(ITEMS[g].price*1.4);return row(g,'Có '+countItem(g)+' · thu giá cao hơn thùng hàng',fmt(p)+'đ',!countItem(g),`data-ps="${g}" data-p="${p}"`)}).join(''),1]}
 if(k==='cho')return[PHO_NAME.cho,tabs(['Kim loại, gỗ','Đồ dùng'])+CHO_LON.filter((q,i)=>T?i>=4:i<4).map(([id,p,n])=>row(id,(n?'×'+n+' · ':'')+'Có '+countItem(id),fmt(p)+'đ',S.gold<p,`data-pb="${id}" data-p="${p}" data-n="${n||1}"`)).join(''),1];
 if(k==='buon'){const O=buonOffers(),done=(S.buon&&S.buon.d===phoDay())?S.buon.L:[];return['Thương hội',`<p class="dim">Đổi hàng mỗi ngày một khác. Mỗi mối đổi một lần.</p>`+O.map(o=>{const ok=countItem(o.a)>=o.n&&!done.includes(o.i);
   return`<div class="sr">${img(o.a)}<div><b>${o.n} ${esc(ITEMS[o.a].n)} → ${o.on} ${esc(ITEMS[o.o].n)}</b><small>Có ${countItem(o.a)}/${o.n}</small></div>${img(o.o)}<button class="sb" data-pd="${o.i}" ${ok?'':'disabled'}>${done.includes(o.i)?'Đã đổi':'Đổi'}</button></div>`}).join(''),1]}
 if(k==='an')return[PHO_NAME.an,`<p class="dim">Món ngon đổi theo ngày.</p>`+anList().map(id=>{const p=Math.round(ITEMS[id].price*1.6);return row(id,'+'+ITEMS[id].e+' sức',fmt(p)+'đ',S.gold<p,`data-pb="${id}" data-p="${p}"`)}).join(''),1];
 if(k==='bank'){const B=bankS();return[PHO_NAME.bank,`<p>Tiền gửi: <b>${fmt(B.g)}đ</b> · lãi đêm nay: <b class="g">+${fmt(bankLai(B))}đ</b></p><p class="dim">Lãi 1% mỗi đêm trên số dư thấp nhất trong ngày, không giới hạn. Tiền gửi thêm hôm nay tính lãi từ đêm mai. Đã nhận lãi tổng cộng ${fmt(B.lai||0)}đ.</p><div class="row c"><input id="bkn" type="number" inputmode="numeric" min="1" step="1" placeholder="Nhập số tiền" style="width:130px;font-size:16px"><button class="sb" data-bk="in" data-v="inp">Gửi</button><button class="sb alt" data-bk="out" data-v="inp">Rút</button></div>
  <div class="row c">${[['in',1000],['in','all'],['out',1000],['out','all']].map(([a,v])=>`<button class="sb${a==='out'?' alt':''}" data-bk="${a}" data-v="${v}" ${(a==='in'?S.gold:B.g)<(v==='all'?1:v)?'disabled':''}>${a==='in'?'Gửi':'Rút'} ${v==='all'?'hết':fmt(v)}</button>`).join('')}</div>`]}
 if(k==='xe')return[PHO_NAME.xe,row('xedap','Đi nhanh hơn 25% · '+(countItem('xedap')?'Đã có':'5.000đ'),countItem('xedap')?'Đã có':'5.000đ',countItem('xedap')||S.gold<5000,'data-pb="xedap" data-p="5000"')+row('giapthep','Bớt thêm 25% sát thương · '+(countItem('giapthep')?'Đã có':'2.400đ'),countItem('giapthep')?'Đã có':'2.400đ',countItem('giapthep')||S.gold<2400,'data-pb="giapthep" data-p="2400"')];
 return['Thành phố','']};
PANELS.phocafe=()=>{const done=S.cafeD===S.days;return['Cà phê Gió',`<p>Ngồi ghế đẩu ngắm phố, nghe nhạc, uống ly cà phê sữa đá.</p><div class="row c"><button class="sb" data-cf ${done||S.gold<40?'disabled':''}>${done?'Hôm nay uống rồi':'Uống tại quán 40đ (+40 sức)'}</button><button class="sb alt" data-pb="vecafe" data-p="30" ${S.gold<30?'disabled':''}>Mua mang đi 30đ</button></div>`]};
$('#pn').addEventListener('click',e=>{if(PN!=='phoshop'&&PN!=='phocafe')return;const t=e.target.closest('button');if(!t||t.disabled)return;const d=t.dataset;
 if(d.pb){const p=+d.p,n=+(d.n||1);if(S.gold<p)return;if(!addItem(d.pb,n)){toast('Túi đầy rồi.');return}S.gold-=p;sfx('coin');toast('Đã mua '+ITEMS[d.pb].n+(n>1?' ×'+n:'')+'.');save();ui.draw();return}
 if(d.ps){const p=+d.p;if(!countItem(d.ps))return;takeItem(d.ps,1);S.gold+=p;S.earn=(S.earn||0)+p;sfx('coin');save();ui.draw();return}
 if(d.pd!=null){const o=buonOffers().find(q=>q.i===+d.pd);S.buon=S.buon&&S.buon.d===phoDay()?S.buon:{d:phoDay(),L:[]};if(!o||S.buon.L.includes(o.i)||countItem(o.a)<o.n)return;if(!addItem(o.o,o.on)){toast('Túi đầy rồi.');return}takeItem(o.a,o.n);S.buon.L.push(o.i);sfx('coin');toast('Đổi xong!');save();ui.draw();return}
 if(d.bk){const B=bankS();let v=d.v==='all'?(d.bk==='in'?S.gold:B.g):+d.v;if(d.v==='inp'){const el=document.getElementById('bkn');v=Math.floor(+(el&&el.value)||0);const mx=d.bk==='in'?S.gold:B.g;if(v<=0){toast('Nhập số tiền trước đã.');sfx('no');return}if(v>mx){toast(d.bk==='in'?'Không đủ tiền mặt, chỉ có '+fmt(S.gold)+'đ.':'Tiền gửi chỉ còn '+fmt(B.g)+'đ.');sfx('no');return}}if(d.bk==='in'){if(S.gold<v||v<=0)return;S.gold-=v;B.g+=v}else{if(B.g<v||v<=0)return;B.g-=v;B.lo=Math.min(B.lo,B.g);S.gold+=v}sfx('coin');save();ui.draw();return}
 if('cf' in d){if(S.cafeD===S.days||S.gold<40)return;S.gold-=40;S.cafeD=S.days;S.energy=Math.min(S.emax,S.energy+40);sfx('eat');toast('Thơm quá! +40 sức');save();ui.draw()}});
{const f=sleep;sleep=function(...a){const d0=S.days,r=f.apply(this,a);try{if(S.days!==d0&&S.bank){const B=bankS(),l=bankLai(B);if(l>0){S.bank.g+=l;S.bank.lai=(S.bank.lai||0)+l;setTimeout(()=>toast('Ngân hàng Phú An trả lãi +'+fmt(l)+'đ vào tài khoản.','lv'),1500);if(S.summary)S.summary.notes.push('Ngân hàng Phú An trả lãi '+fmt(l)+'đ.')}B.lo=B.g}}catch(e){}return r}}
// ngủ quên ngoài phố: về nhà như thường (sleep của game lo); thoát phố khi ngất
// ---- biểu tượng
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(!['xedap','giapthep','vecafe','vexe'].includes(k))return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);
 if(k==='xedap'){x.strokeStyle='#2a2a30';x.lineWidth=1.4;for(const cx of[4,12]){x.beginPath();x.arc(cx,11,3,0,7);x.stroke()}x.strokeStyle='#c8382a';x.lineWidth=1.2;x.beginPath();x.moveTo(4,11);x.lineTo(7,6);x.lineTo(11,6);x.lineTo(12,11);x.moveTo(7,6);x.lineTo(8,11);x.lineTo(11,6);x.stroke();P(x,6,4,3,1,'#2a2a30');P(x,10,4,1,2,'#2a2a30')}
 else if(k==='giapthep'){P(x,3,3,10,11,'#6e747e');P(x,4,4,8,9,'#a8aeb8');P(x,3,3,3,4,'#4a5058');P(x,10,3,3,4,'#4a5058');P(x,7,5,2,7,'#e4e8ee');P(x,5,12,6,2,'#4a5058')}
 else if(k==='vexe'){P(x,1,4,14,9,'#f4e8c0');P(x,1,4,14,2,'#3a7ab0');P(x,3,8,6,1,'#5a4a3a');P(x,3,10,4,1,'#5a4a3a');for(let i=5;i<13;i+=2)px(x,11,i,'#c8b890');P(x,12,8,2,3,'#d8402a')}
 else{P(x,5,3,6,11,'#e8e0d0');P(x,6,6,4,7,'#8a5a2c');P(x,6,4,4,2,'#f4f0e8');P(x,8,1,1,4,'#2a9a5a')}
 x.restore()}}
