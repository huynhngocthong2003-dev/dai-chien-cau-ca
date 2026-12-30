'use strict';
// ================= BẢN ĐỒ CÁC KHU · DẪN ĐƯỜNG · BIỂN TÊN NHÀ · HÀNG NÚT GỌN =================
const DD_AREA=[['farm','Vườn'],['lang','Làng'],['nui','Núi'],['xom','Xóm Mới'],['pho','Phố'],['hoang','Miền Hoang']];
const DD_AN={farm:'Vườn nhà',lang:'Làng',nui:'Núi',xom:'Xóm Mới',pho:'Phú An',hoang:'Miền Hoang'};
// nơi đến trong từng khu: [tên, x, y, có biển tên trên nhà]
function ddPlaces(id){const L=[];
 if(id==='farm'){L.push(['Nhà mình',6.5,7.3,1],['Thùng bán hàng',11.5,7.3],['Giếng',13.5,7.3],['Chuồng gà',28.5,6.3,1]);const b=typeof barnB==='function'&&barnB();if(b)L.push(['Chuồng bò',b.x+3,b.y+3,1]);
  L.push(['Ra làng',39.3,14.5],['Cổng Miền Hoang',19,(typeof wGateY==='function'?wGateY():28)+1.3])}
 else if(id==='lang'){const P=(G.maps.lang&&G.maps.lang.places)||{};L.push(['Tạp hóa Bà Tư',11.5,11.3,1],['Lò rèn',23.5,11.3,1],['Đình làng',37.5,8.3,1],['Trạm xá',61.5,24.3,1],['Bến xe buýt',3.5,13.3],
  ['Tiệm may',53.5,20.3,1,-1.2],['Sạp cây giống',HG_ST[1][0]+.5,HG_ST[1][1]+1.3],['Khu vui chơi',39,22.3,1],['Chòi Bé Tí',3.5,6.3],['Nhà Anh Khoa',10.5,23.3,1],['Nhà Chú Ba',23.5,23.3,1],['Nhà Út Mây',52.5,11.3,1]);
  if(P.benSong)L.push(['Bến câu cá',P.benSong[0]+.5,P.benSong[1]-2]);L.push(['Về vườn',.7,14.5],['Lên núi',65.3,14.5],['Lên Xóm Mới',LX(30)+1,.8])}
 else if(id==='nui')L.push(['Cửa hang mỏ',14.5,6.6],['Về làng',.7,14.5]);
 else if(id==='xom')L.push(['Về làng',31,24.3]);
 else if(id==='pho'){const N={benxe:'Bến xe buýt',vang:'Tiệm vàng',cafe:'Quán cà phê',cho:'Chợ Lớn',bank:'Ngân hàng',buon:'Thương hội',xe:'Tiệm xe',an:'Nhà hàng',san:'Sàn giao dịch'};
  const m=G.maps.pho;if(m)for(const s of m.spots)if(s.shop&&N[s.shop])L.push([(typeof PHO_NAME!=='undefined'&&PHO_NAME[s.shop])||N[s.shop],s.x+.5,s.y+.3,0])}
 return L}
// lối đi giữa các khu
const DD_EXIT={farm:{lang:[39.3,14.5],get hoang(){return[19,(typeof wGateY==='function'?wGateY():28)+1.3]}},lang:{farm:[.7,14.5],nui:[65.3,14.5],xom:null,pho:[3.5,13.3]},nui:{lang:[.7,14.5]},xom:{lang:[31,24.3]},pho:{lang:[9.5,21.3]},hoang:{farm:null}};
function ddExit(a,b){if(a==='lang'&&b==='xom')return[LX(30)+1,.8];if(a==='hoang'&&b==='farm')return[WO+.5,WO+1.3];return DD_EXIT[a]&&DD_EXIT[a][b]}
function ddHop(a,b){if(a===b)return b;if(DD_EXIT[a]&&b in DD_EXIT[a])return b;// tìm đường qua các khu
 const Q=[[a]],seen={[a]:1};while(Q.length){const p=Q.shift(),l=p[p.length-1];for(const n in DD_EXIT[l]||{}){if(seen[n])continue;seen[n]=1;const np=[...p,n];if(n===b)return np[1];Q.push(np)}}return null}
const ddBusy=()=>S.map==='hoang'?0:!G.maps[S.map]||G.maps[S.map].indoor;
// ---------- bảng bản đồ ----------
const DD_TC={G:'#5a9a3c',D:'#b8905a',P:'#c8b08a',W:'#3a78b8',T:'#2c5a26',S:'#e0cc8a',F:'#9a6a3a'};
function ddTabs(){return DD_AREA.filter(a=>a[0]!=='hoang'||(S.wild&&S.wild.seen))}
function ddCur(){const T=ddTabs();if(G.ddTab==null){const i=T.findIndex(a=>a[0]===S.map);G.ddTab=i<0?0:i}return T[Math.min(G.ddTab,T.length-1)][0]}
{const f=PANELS.bando;PANELS.bando=()=>{const T=ddTabs(),id=ddCur();
 const tabs=`<div class="tabs">${T.map((a,i)=>`<button class="${a[0]===id?'on':''}" data-ddt="${i}">${a[1]}</button>`).join('')}</div>`;
 if(id==='hoang'){const r=f();return['Bản đồ',tabs+r[1],1]}
 if(id==='pho'&&typeof ensurePho==='function')ensurePho();if(id==='nui'&&typeof ensureNui==='function')ensureNui();if(id==='xom'&&typeof ensureXom==='function')ensureXom();
 const m=G.maps[id];if(!m)return['Bản đồ',tabs+'<p class="dim">Chưa tới nơi này.</p>',1];
 const L=ddPlaces(id),cur=G.dd&&G.dd.map===id?G.dd.n:'';
 setTimeout(()=>ddDrawMap(id),0);
 return['Bản đồ',tabs+`<div class="ddw"><canvas id="ddmap" class="fcv"></canvas><div class="ddl">${L.map((p,i)=>`<button class="ddb${p[0]===cur?' on':''}" data-dd="${i}"><i>${i+1}</i>${p[0]}</button>`).join('')}</div></div>
  <div class="row c dim">${S.map===id?'Chấm đỏ là bạn đang đứng. ':''}Bấm tên một nơi để được dẫn đường.${G.dd?` <button class="sb alt" data-ddx>Bỏ dẫn đường</button>`:''}</div>`,1]}}
function ddDrawMap(id){const c=document.getElementById('ddmap'),m=G.maps[id];if(!c||!m)return;const box=c.parentNode.getBoundingClientRect(),aw=Math.max(150,box.width-230),ah=Math.max(110,Math.min(innerHeight-150,220));
 const s=Math.max(2,Math.min(6,Math.floor(Math.min(aw/m.w,ah/m.h))));c.width=m.w*s;c.height=m.h*s;const x=c.getContext('2d');
 for(let ty=0;ty<m.h;ty++)for(let tx=0;tx<m.w;tx++){x.fillStyle=DD_TC[m.get(tx,ty)]||'#5a9a3c';x.fillRect(tx*s,ty*s,s,s)}
 for(const k in m.deco){const[a,b]=k.split(',').map(Number);if(m.deco[k]&&/tree|cay|thong/.test(m.deco[k].k||'')){x.fillStyle='#2c5a26';x.fillRect(a*s,b*s,s,s)}}
 for(const b of m.bld){x.fillStyle='#1a0c04';x.fillRect(b.x*s-1,b.y*s-1,b.w*s+2,b.h*s+2);{const D=BLDDEF[b.k]||{},c=[D.roofc,D.roof,D.wall].find(v=>typeof v==='string'&&v[0]==='#');x.fillStyle=c||'#b8442a'};x.fillRect(b.x*s,b.y*s,b.w*s,b.h*s)}
 const L=ddPlaces(id);x.font='bold '+Math.max(8,s*2)+'px sans-serif';x.textAlign='center';x.textBaseline='middle';
 L.forEach((p,i)=>{const r=Math.max(5,s*1.4),X=Math.max(r+1,Math.min(c.width-r-1,p[1]*s)),Y=Math.max(r+1,Math.min(c.height-r-1,p[2]*s)),on=G.dd&&G.dd.map===id&&G.dd.n===p[0];x.fillStyle='#1a0c04';x.beginPath();x.arc(X,Y,r+1,0,7);x.fill();x.fillStyle=on?'#ffd23f':'#fff4d8';x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.fillStyle='#3a1e0c';x.fillText(i+1,X,Y+.5)});
 if(S.map===id){const X=S.px*s,Y=S.py*s;x.fillStyle='#fff';x.beginPath();x.arc(X,Y,s*1.3+2,0,7);x.fill();x.fillStyle='#e8384a';x.beginPath();x.arc(X,Y,s*1.3,0,7);x.fill()}}
$('#pn').addEventListener('click',e=>{if(PN!=='bando')return;const t=e.target.closest('[data-ddt]');if(t){G.ddTab=+t.dataset.ddt;sfx('ui');ui.draw();return}
 const d=e.target.closest('[data-dd]');if(d){const id=ddCur(),p=ddPlaces(id)[+d.dataset.dd];if(!p)return;G.dd={map:id,n:p[0],x:p[1],y:p[2]};sfx('ui');ui.close();toast('Dẫn đường tới '+p[0]+(id!==S.map?' ('+DD_AN[id]+')':'')+'. Đi theo mũi tên vàng.');return}
 if(e.target.closest('[data-ddx]')){G.dd=null;sfx('ui');ui.draw()}});
{const f=ui.open;ui.open=function(k,tab){if(k==='bando')G.ddTab=null;return f.call(this,k,tab)}}
// ---------- mũi tên dẫn đường ----------
function ddTarget(){const D=G.dd;if(!D||ddBusy())return null;if(D.map===S.map)return[D.x,D.y,D.n];const h=ddHop(S.map,D.map);if(!h)return null;
 if(S.map==='lang'&&h==='pho')return[3.5,13.3,'Bến xe buýt (đi '+DD_AN[D.map]+')'];const e=ddExit(S.map,h);return e?[e[0],e[1],'Lối đi '+DD_AN[h]]:null}
{const f=update;update=function(dt){f(dt);try{if(mode!=='play'||!S||!G.dd||G.pause)return;if(G.dd.map===S.map&&!ddBusy()&&Math.hypot(S.px-G.dd.x,S.py-G.dd.y)<1.6){toast('Đã tới '+G.dd.n+'.');sfx('ui');G.dd=null}}catch(e){}}}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);try{
 // biển tên nhà: hiện khi lại gần
 if(m.id===S.map&&!m.indoor&&m.id!=='hoang'){for(const p of ddPlaces(m.id)){if(!p[3])continue;const d=Math.hypot(S.px-p[1],S.py-p[2]);if(d>11)continue;const a=Math.min(1,(11-d)/3);
  D.push([p[2]+.2,9,x=>{x.save();x.globalAlpha=a;x.font='bold 7px sans-serif';const w=x.measureText(p[0]).width+8,X=p[1]*16,Y=(p[2]-2.3+(p[4]||0))*16;x.fillStyle='#3a1e0c';x.fillRect(X-w/2-1,Y-6,w+2,11);x.fillStyle='#f2d9a4';x.fillRect(X-w/2,Y-5,w,9);x.fillStyle='#3a1e0c';x.textAlign='center';x.textBaseline='middle';x.fillText(p[0],X,Y);x.restore()}])}}
 const T=ddTarget();if(!T||m.id!==S.map)return;
 D.push([999,9,x=>{const dx=T[0]-S.px,dy=T[1]-S.py,dist=Math.hypot(dx,dy),a=Math.atan2(dy,dx),pul=Math.sin(G.t*6)*2;
  if(G.dd.map===S.map&&dist<14){const X=T[0]*16,Y=T[1]*16-14-Math.abs(Math.sin(G.t*4))*5;x.fillStyle='#1a0c04';x.beginPath();x.moveTo(X-6,Y-7);x.lineTo(X+6,Y-7);x.lineTo(X,Y+3);x.fill();x.fillStyle='#ffd23f';x.beginPath();x.moveTo(X-4,Y-6);x.lineTo(X+4,Y-6);x.lineTo(X,Y);x.fill()}
  if(dist<1.2)return;const R=22+pul,X=S.px*16+Math.cos(a)*R,Y=S.py*16-8+Math.sin(a)*R;x.save();x.translate(X,Y);x.rotate(a);x.fillStyle='#1a0c04';x.beginPath();x.moveTo(9,0);x.lineTo(-6,-7);x.lineTo(-3,0);x.lineTo(-6,7);x.fill();x.fillStyle='#ffd23f';x.beginPath();x.moveTo(7,0);x.lineTo(-4,-5);x.lineTo(-1.5,0);x.lineTo(-4,5);x.fill();x.restore();
  const tx=T[2]+' · '+Math.round(dist)+'m';x.font='bold 7px sans-serif';const w=x.measureText(tx).width+8,LX0=S.px*16,LY0=S.py*16+10;x.fillStyle='rgba(26,12,4,.8)';x.fillRect(LX0-w/2,LY0-5,w,10);x.fillStyle='#ffd23f';x.textAlign='center';x.textBaseline='middle';x.fillText(tx,LX0,LY0)}])}catch(e){}}}
// ---------- hàng nút gọn: Bản đồ, Sổ tay, Xây + nút Thêm ----------
UIICON.more=x=>{for(let i=0;i<3;i++){P(x,6,7+i*7,20,4,'#3a1e0c');P(x,7,8+i*7,18,2,'#7a4a24')}};
{const f=buildHud;buildHud=function(){f();const h=$('#hbtn');if(!h)return;const keep=['bando','book','build','net'],drop=['bag','bb'];
 const mo=document.createElement('div');mo.id='hmore';mo.hidden=true;
 for(const b of[...h.children]){const o=b.dataset.o;if(keep.includes(o))continue;if(drop.includes(o)){b.remove();continue}mo.appendChild(b)}
 for(const k of keep){const b=h.querySelector(`[data-o="${k}"]`);if(b)h.appendChild(b)}const bm=h.querySelector('[data-o="bando"]');if(bm)bm.title='Bản đồ (M)';
 h.insertAdjacentHTML('beforeend',`<button class="wb" id="hmb" title="Thêm">${img('more')}</button>`);h.appendChild(mo);
 $('#hmb').onclick=()=>{mo.hidden=!mo.hidden;sfx('ui')};mo.addEventListener('click',()=>setTimeout(()=>{mo.hidden=true},50))}}
{const f=hudU;hudU=function(){f();const mo=document.getElementById('hmore');if(!mo)return;if(mo.querySelector('.hdl'))mo.hidden=false;const mb=document.getElementById('hmb');if(mb)mb.hidden=![...mo.children].some(b=>!b.hidden&&getComputedStyle(b).display!=='none');if(mb)mb.classList.toggle('dot',[...mo.children].some(b=>b.classList.contains('new')||b.querySelector('.badge:not([hidden]),.dot')))}}
addEventListener('pointerdown',e=>{const mo=document.getElementById('hmore');if(mo&&!mo.hidden&&!e.target.closest('#hbtn'))mo.hidden=true},true);
document.head.insertAdjacentHTML('beforeend',`<style>
#hmore{position:absolute;left:0;top:56px;display:flex;flex-wrap:wrap;gap:6px;width:max-content;max-width:calc(100vw - 230px);padding:6px;background:#0e2238cc;border:2px solid #4a2e10}
#hmore[hidden]{display:none}
#hmb.dot::after{content:"";position:absolute;right:2px;top:2px;width:9px;height:9px;border-radius:50%;background:#e8384a;border:1px solid #d8a850}
#hmb{position:relative}
.ddw{display:flex;gap:8px;align-items:flex-start;justify-content:center}
#ddmap{image-rendering:pixelated;border:2px solid #4a2e10;flex:none}
.ddl{display:grid;grid-template-columns:1fr 1fr;gap:3px;width:220px;flex:none}
.ddb{display:flex;align-items:center;gap:4px;text-align:left;font-size:11px;line-height:1.1;padding:3px 4px;background:#163454;border:1px solid #6a4618;border-radius:2px;color:#f4d488}
.ddb i{font-style:normal;font-weight:800;min-width:15px;height:15px;display:grid;place-items:center;background:#1e4670;border:1px solid #4a2e10;border-radius:50%;font-size:9px}
.ddb.on{background:#d8a850}
</style>`);
