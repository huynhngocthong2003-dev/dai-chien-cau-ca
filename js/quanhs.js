'use strict';
// ================= LÀNG BIỂN B1: Quán Hải Sản Làng (cạnh cầu tàu Biển Lặng) =================
// Nấu món từ hải sản: cá câu ở Biển Lặng hoặc đồ Deep Diver gửi về (hs_*). Mỗi chiều có khách gọi món theo ngày.
// Không đủ món cũng không sao: khách mai lại tới. Món của quán ăn được, bán được, gửi ra khơi được (sql/langbien_b1.sql).
const QH_OPEN=14,QH_CLOSE=22,QH_LV=[0,4,12,25,45];
// sea: các loại hải sản dùng được (đồ biển sâu ghi trước), n: số con; need: nguyên liệu vườn; lv: cấp quán mở món
const QH_DISH={
 qh_canucnuong:{n:'Cá nướng muối ớt',sea:['hs_cathia','hs_cahe','canuc'],sn:2,need:{ot:1},e:70,lv:1,c:['#c8602a','#f4c070']},
 qh_mucnuong:  {n:'Mực nướng sa tế',sea:['hs_mucong','muc'],sn:1,need:{ot:1},e:90,lv:1,c:['#e8a0a0','#c84a2a']},
 qh_ghehap:    {n:'Cua ghẹ hấp hành',sea:['hs_cuada','ghe'],sn:1,need:{hanhla:1},e:100,lv:1,c:['#d8502a','#7fd36a']},
 qh_canhchua:  {n:'Canh chua cá biển',sea:['hs_cabuom','hs_camuhang','cathu'],sn:1,need:{cachua:1},e:110,lv:2,c:['#e88a3a','#f4d060']},
 qh_tomtit:    {n:'Tôm tít rang muối',sea:['hs_tomtit'],sn:1,need:{hanhla:1},e:120,lv:2,c:['#e8702a','#f4e0a0']},
 qh_laucamu:   {n:'Lẩu cá mú',sea:['hs_camu','cangu'],sn:1,need:{cachua:1,raumuong:1},e:200,lv:3,c:['#c84a2a','#7fd36a']},
 qh_baongu:    {n:'Bào ngư hấp',sea:['hs_baongu'],sn:1,need:{hanhla:1},e:220,lv:3,c:['#b8a888','#f4f0e0']},
 qh_bachtuoc:  {n:'Bạch tuộc nướng',sea:['hs_bachtuoc'],sn:1,need:{ot:1},e:180,lv:4,c:['#a85a3a','#e8a070']},
 qh_tomhum:    {n:'Tôm hùm nướng bơ',sea:['hs_tomhum','tomhum'],sn:1,need:{sua:1},e:260,lv:4,c:['#d8502a','#f4e070']},
 qh_chaonhim:  {n:'Cháo nhím biển',sea:['hs_nhimbien'],sn:2,need:{luanep:1},e:150,lv:5,c:['#f4f0e0','#8a5aa0']}};
const qhPrice=k=>{const D=QH_DISH[k],sp=Math.max(...D.sea.map(i=>ITEMS[i]?ITEMS[i].price:40));
 return Math.round((sp*D.sn+Object.entries(D.need).reduce((a,[i,n])=>a+(ITEMS[i]?ITEMS[i].price:10)*n,0))*1.6+20)};
for(const k in QH_DISH)ITEMS[k]={n:QH_DISH[k].n,t:'food',price:qhPrice(k),e:QH_DISH[k].e,d:'Món của Quán Hải Sản Làng. Ăn, bán, giao cho khách hoặc gửi ra khơi.'};
if(typeof LB_FOOD!=='undefined')for(const k in QH_DISH)LB_FOOD.add(k);
const QHS={x:SEA.x-4.5,y:PIER[0]-1.2};
const qhInit=()=>{S.qh=S.qh||{xp:0,day:-1,done:[],n:0}};
const qhLv=()=>{qhInit();let l=1;for(let i=1;i<QH_LV.length;i++)if(S.qh.xp>=QH_LV[i])l=i+1;return l};
const qhOpen=()=>hour()>=QH_OPEN&&hour()<(typeof vilOn==='function'&&vilOn('haidang')?23:QH_CLOSE);
// khách theo ngày: cùng ngày thì cùng thực đơn; món cấp cao hiếm hơn
function qhOrders(day,lv){const ks=Object.keys(QH_DISH).filter(k=>QH_DISH[k].lv<=lv),n=Math.min(5,2+lv),out=[];
 let s=(day*2654435761+lv*97)>>>0;const rnd=()=>{s=(s*1103515245+12345)>>>0;return s/4294967296};
 for(let i=0;i<n;i++){const w=ks.map(k=>1/(1+(QH_DISH[k].lv-1)*.6));let r=rnd()*w.reduce((a,b)=>a+b,0),j=0;while(r>w[j]&&j<ks.length-1){r-=w[j];j++}
  if(i===0){const vq=ks.filter(k=>QH_DISH[k].sea.some(x=>!x.startsWith('hs_')));if(!vq.includes(ks[j]))j=ks.indexOf(vq[Math.floor(rnd()*vq.length)])}
  for(let t=0;t<ks.length&&out.filter(x=>x===ks[j]).length>=2;t++)j=(j+1)%ks.length;out.push(ks[j])}
 return out}
const qhPay=(k,lv)=>Math.round(ITEMS[k].price*(1.3+lv*.1)*(typeof vilOn==='function'&&vilOn('bencang')?1.1:1));
function qhToday(){qhInit();const lv=qhLv();if(S.qh.day!==S.days){S.qh.day=S.days;S.qh.done=[];S.qh.lv=lv}return qhOrders(S.days,S.qh.lv||lv)}
function qhSeaPick(k){const D=QH_DISH[k];let best=null;for(const i of D.sea){const c=countItem(i);if(c>=D.sn&&(!best||c>countItem(best)))best=i}return best}
const qhCan=k=>qhLv()>=QH_DISH[k].lv&&qhSeaPick(k)&&Object.entries(QH_DISH[k].need).every(([i,n])=>countItem(i)>=n);
function qhCook(k){if(!qhCan(k))return;const D=QH_DISH[k],s=qhSeaPick(k);if(!addItem(k,1)){toast('Túi đầy.');return}
 takeItem(s,D.sn);for(const[i,n]of Object.entries(D.need))takeItem(i,n);toast('Đã nấu '+D.n+'.');sfx('coin');save()}
function qhServe(i){const L=qhToday(),k=L[i];if(!k||S.qh.done[i]||!qhOpen()||!countItem(k))return;const l0=qhLv();
 takeItem(k,1);S.qh.done[i]=1;S.qh.xp++;S.qh.n++;const g=qhPay(k,l0);S.gold+=g;
 toast('Khách ăn ngon miệng. +'+fmt(g)+'đ','lv');sfx('coin');const l1=qhLv();
 if(l1>l0){const nw=Object.keys(QH_DISH).filter(x=>QH_DISH[x].lv===l1).map(x=>QH_DISH[x].n);setTimeout(()=>toast('Quán lên cấp '+l1+'. Món mới: '+nw.join(', ')+'.','lv'),900);sfx('lv')}
 if(L.every((_,j)=>S.qh.done[j]))setTimeout(()=>toast('Hết khách hôm nay. Mai quán lại đông.'),1800);save()}
// ---- bảng quán: Khách | Bếp
const seaHTML=k=>{const D=QH_DISH[k];return D.sea.map(i=>`<span class="nd${countItem(i)>=D.sn?'':' no'}">${img(i,'sm')}${countItem(i)}/${D.sn}</span>`).join('<i class="dim">/</i>')};
PANELS.quanhs=()=>{const lv=qhLv(),L=qhToday(),tabs=['Khách','Bếp'].map((t,i)=>`<button class="${i===PNtab?'on':''}" data-tab="${i}">${t}</button>`).join('');
 const a=QH_LV[lv-1],z=QH_LV[lv];const bar=`<div class="row qhh"><b>Quán cấp ${lv}</b><div class="bar"><i style="width:${z?Math.min(100,(S.qh.xp-a)/(z-a)*100):100}%"></i></div><span class="dim">${z?S.qh.xp+'/'+z:'Cấp cao nhất'}</span></div>`;
 let b;
 if(PNtab===0){const op=qhOpen();
  b=`<div class="cols qho">${L.map((k,i)=>{const d=S.qh.done[i],has=countItem(k);
   return`<div class="rc${d?' qd':''}">${img(k)}<div><b>${esc(ITEMS[k].n)}</b><small>${d?'Đã giao':'Trả '+fmt(qhPay(k,S.qh.lv||lv))+'đ · có '+has}</small></div><button class="sb" data-qhs="${i}" ${d||!op||!has?'disabled':''}>${d?'Xong':'Giao'}</button></div>`}).join('')}</div>`;
  const tm=qhOrders(S.days+1,lv).sort((x,y)=>QH_DISH[y].lv-QH_DISH[x].lv)[0];
  b+=`<p class="dim qht">${op?'Quán đang mở đến '+QH_CLOSE+' giờ.':'Khách tới từ '+QH_OPEN+' giờ đến '+QH_CLOSE+' giờ.'} Mai có khách hỏi ${esc(ITEMS[tm].n.toLowerCase())}.</p>`}
 else{const ks=Object.keys(QH_DISH),np=Math.ceil(ks.length/6),pg=Math.min(G.qhPg||0,np-1);
  b=`<div class="cols qhk">${ks.slice(pg*6,pg*6+6).map(k=>{const D=QH_DISH[k],ok=lv>=D.lv;
   return`<div class="rc${ok?'':' lk'}">${img(ok?k:'lock')}<div><b>${ok?esc(D.n):'Quán cấp '+D.lv}</b><div>${ok?seaHTML(k)+needHTML(D.need):''}</div></div><button class="sb" data-qhc="${k}" ${qhCan(k)?'':'disabled'}>Nấu</button></div>`}).join('')}</div>
  <div class="row qhp"><button class="sb" data-qhp="-1" ${pg?'':'disabled'}>Trước</button><span class="dim">Trang ${pg+1}/${np} · cá câu ở Biển Lặng hoặc đồ biển sâu gửi về</span><button class="sb" data-qhp="1" ${pg<np-1?'':'disabled'}>Sau</button></div>`}
 return['Quán Hải Sản Làng',`<div class="tabs">${tabs}</div>${bar}${b}`,1]};
document.addEventListener('click',e=>{const t=e.target.closest('#pn [data-qhs],#pn [data-qhc],#pn [data-qhp]');if(!t||t.disabled)return;e.stopPropagation();
 if(t.dataset.qhs!=null)qhServe(+t.dataset.qhs);else if(t.dataset.qhc)qhCook(t.dataset.qhc);else G.qhPg=Math.max(0,(G.qhPg||0)+ +t.dataset.qhp);if(PN==='quanhs')ui.draw()},true);
// ---- quán: mái hiên, bảng tên, bàn, khách ngồi khi quán mở
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!m.wild||Math.abs(S.px-QHS.x)>30||Math.abs(S.py-QHS.y)>20)return;
 D.push([QHS.y+.5,9,c=>{const X=QHS.x*16|0,Y=QHS.y*16|0,op=qhOpen();
  P(c,X-22,Y+6,44,4,'rgba(14,34,56,.3)');
  P(c,X-20,Y-12,40,18,'#8a5a32');P(c,X-20,Y-12,40,2,'#b07a48');P(c,X-18,Y-8,36,12,'#5a3418');
  P(c,X-14,Y-6,10,8,op?'#ffd88a':'#2a1a10');P(c,X+4,Y-6,10,8,op?'#ffd88a':'#2a1a10');
  for(let i=0;i<5;i++){P(c,X-23+i*9.2,Y-20,9,6,i%2?'#f4f0e0':'#c8402a');P(c,X-23+i*9.2,Y-14,9,2,i%2?'#d8d0c0':'#9a2a1a')}
  P(c,X-24,Y-21,48,1,'#5a3418');P(c,X-21,Y-14,2,20,'#6a4428');P(c,X+19,Y-14,2,20,'#6a4428');
  P(c,X-13,Y-30,26,9,'#0e2238');P(c,X-13,Y-30,26,1,'#a8762a');P(c,X-13,Y-22,26,1,'#a8762a');
  c.font='bold 5px system-ui,sans-serif';c.textAlign='center';c.fillStyle='#f4d488';c.fillText('Quán Hải Sản',X,Y-24);
  P(c,X-16,Y+2,32,4,'#a8743e');P(c,X-16,Y+2,32,1,'#d8a850');
  if(op){const L=qhToday(),left=L.filter((_,i)=>!S.qh.done[i]).length;
   for(let i=0;i<Math.min(3,left);i++){const cx=X-12+i*12,cy=Y+12+Math.round(Math.sin(G.t*3+i)*.6);P(c,cx-3,cy-9,6,6,['#3a6ab8','#7a4a9a','#3a8a5a'][i]);P(c,cx-2,cy-14,4,4,'#e8b890');P(c,cx-2,cy-15,4,2,'#3a2418')}
   if(left){P(c,X+14,Y-38,8,8,'#f4f0e0');P(c,X+17,Y-36,2,3,'#c8402a');P(c,X+17,Y-32,2,1,'#c8402a')}}
  if(Math.hypot(S.px-QHS.x,S.py-QHS.y-.8)<2.6){const w=30;P(c,X-w/2,Y+20,w,9,'#0e2238');P(c,X-w/2,Y+20,w,1,'#a8762a');c.fillStyle='#f4d488';c.font='bold 6px system-ui,sans-serif';c.fillText('Vào quán',X,Y+26.5)}}])}}
{const f=act;act=function(){if(!G.fish&&!G.pause&&!G.place&&S.map==='hoang'&&Math.hypot(S.px-QHS.x,S.py-QHS.y-.8)<2.6){ui.open('quanhs',qhOpen()?0:1);sfx('pick');return}return f.apply(this,arguments)}}
// ---- hình món
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const D=QH_DISH[k];if(!D)return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(a,b,w,h,c)=>P(x,a,b,w,h,c),[a,b]=D.c;
 if(/lau|chao|canh/.test(k)){p(2,6,12,8,'#5a5a62');p(1,7,1,3,'#5a5a62');p(14,7,1,3,'#5a5a62');p(3,6,10,3,a);p(5,6,3,1,b);p(9,7,2,1,b);p(4,2,1,3,'#fff8');p(10,1,1,4,'#fff8')}
 else{p(1,10,14,3,'#e8e4dc');p(2,12,12,1,'#b8b4ac');p(3,6,10,5,a);p(4,5,8,2,shade(a,.2));p(5,7,2,1,b);p(9,8,3,1,b);p(12,6,1,4,'#7fd36a')}
 x.restore()}}
// dọn cây, đá quanh quán cho thoáng
{const f=wObjs;wObjs=function(C){f(C);const x0=Math.floor(QHS.x)-3,x1=Math.floor(QHS.x)+3,y0=Math.floor(QHS.y)-3,y1=Math.floor(QHS.y)+3;
 if(C.cx*16>x1||C.cx*16+15<x0||C.cy*16>y1||C.cy*16+15<y0)return;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)delete C.o[x+','+y]}}
