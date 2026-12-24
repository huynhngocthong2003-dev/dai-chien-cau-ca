'use strict';
// ================= SẠP CÂY GIỐNG BÀ LÀI =================
// Sạp nhỏ ở góc đông bắc làng, mở 6:00–18:00. Bán cây giống rừng thường (mua bao nhiêu cũng được)
// và mỗi ngày hai loại cây giống quý, mỗi loại một cây. Thẻ thứ hai bán hạt rau củ đúng mùa. Cây giống trồng y như cây hái ở rừng.
const HG_COM=['lalot','sim','gunggio','rausang','namhuong','hoamua'];
const HG_RARE=['linhchi','lanhai','thatdiep','samnl','tramhuong'];
const HG_N={lalot:'Cây giống lá lốt',sim:'Cây giống sim',gunggio:'Củ giống gừng gió',rausang:'Cây giống rau sắng',namhuong:'Phôi nấm hương',hoamua:'Cây giống hoa mua',
 linhchi:'Phôi nấm linh chi',lanhai:'Giò lan hài',thatdiep:'Củ giống thất diệp',samnl:'Cây giống sâm núi',tramhuong:'Cây giống trầm hương'};
const hgP=b=>HG_RARE.includes(b)?ITEMS[b].price*2:Math.round((ITEMS[b].price*1.5+20)/5)*5;
for(const b of[...HG_COM,...HG_RARE])ITEMS['g_'+b]={n:HG_N[b],t:'giong',price:hgP(b)>>1,d:'Trồng trên đất cuốc trong vườn hoặc nhà kính, lớn thành '+ITEMS[b].n.toLowerCase()+' ('+CQ[b].days+' ngày).'};
const hgBase=id=>id&&id.startsWith('g_')&&CQ[id.slice(2)]?id.slice(2):null;

// trồng cây giống
{const f=useItem;useItem=function(it,m,tx,ty,o){const b=it&&hgBase(it.id);if(!b)return f(it,m,tx,ty,o);const k=key(tx,ty);
 if(m.id!=='farm'&&m.id!=='kinh'){toast('Cây giống trồng trong vườn nhà hoặc nhà kính.');return}
 if(!m.soil[k]){toast('Phải cuốc đất trước khi trồng.');return}if(m.obj[k]){toast('Ô này đã có cây.');return}
 if(!useEnergy(1))return;takeItem(it.id,1);const c={k:'cq',q:b,d:0,ripe:0};c.v=cqV(c);m.obj[k]=c;S.st.cqtrong=(S.st.cqtrong||0)+1;S.st.hgtrong=(S.st.hgtrong||0)+1;sfx('plant');pop(tx,ty,'#7fd36a');
 toast('Đã trồng '+ITEMS[b].n.toLowerCase()+'. Tưới mỗi ngày, '+CQ[b].days+' ngày nữa là hái được.')}}

// ---- sạp ở làng
const HG_ST=[[46,12],[47,12],[48,12]];// sát đường làng, cạnh sân đình
const HG_NV={skin:'#e0b090',hair:'#9a9a9a',shirt:'#4a7a3a',pants:'#2a2a2a',long:1,bun:1};
{const f=genLang;genLang=function(){const m=f();for(const[a,b]of HG_ST){m.solidB.add(key(a,b));delete m.deco[key(a,b)];delete m.deco[key(a,b+1)];m.spots.push({x:a,y:b,k:'hatgiong'})}return m}}
const hgOpen=()=>hour()>=6&&hour()<18;
{const f=useSpot;useSpot=function(sp){if(sp.k==='hatgiong'){if(!hgOpen()){toast('Sạp cây giống mở 6:00–18:00.');return}return ui.open('hatgiong')}return f(sp)}}
function drawHgStall(x){const X=HG_ST[0][0]*16,Y=HG_ST[0][1]*16;
 if(hgOpen())drawPerson(x,X+24,Y+1,HG_NV,0,0,Math.sin(G.t*1.1)>.9?4:0);
 // chậu cây hai bên sạp
 for(const[a,c]of[[-10,'#4aa83a'],[-4,'#2e7a32'],[49,'#c84ab8'],[55,'#4a9a3a']]){P(x,X+a,Y+8,6,6,'#b8643a');P(x,X+a,Y+8,6,1,'#d8845a');P(x,X+a+1,Y+14,4,1,'#7a3a1a');P(x,X+a+1,Y+2,4,6,c);px(x,X+a+2,Y+1,shade(c,.3));px(x,X+a+3,Y+3,shade(c,.3))}
 // quầy tre
 P(x,X+1,Y+2,46,14,'#b89a52');P(x,X+1,Y+2,46,2,'#e0c878');P(x,X+1,Y+15,46,1,'#5a4420');for(let i=0;i<8;i++)P(x,X+3+i*6,Y+5,1,10,'#8a7034');
 // bầu cây con trên quầy
 for(const[a,c]of[[4,'#5aaa4a'],[11,'#7ad04a'],[18,'#4a9a3a'],[30,'#5aaa4a'],[37,'#8ad06a']]){P(x,X+a,Y-1,5,4,'#3a2a1a');P(x,X+a,Y-1,5,1,'#5a4430');P(x,X+a+2,Y-5,1,4,c);px(x,X+a+1,Y-4,c);px(x,X+a+3,Y-5,c)}
 // mái lá
 for(const a of[1,44])P(x,X+a,Y-22,3,24,'#6e4628');
 for(let i=0;i<8;i++){P(x,X-1+i*6.25|0,Y-26,7,7,i%2?'#8ab850':'#5a8a32');P(x,X-1+i*6.25|0,Y-26,7,1,'#ffffff44')}
 for(let i=0;i<8;i++){x.fillStyle=i%2?'#8ab850':'#5a8a32';x.beginPath();x.moveTo(X-1+i*6.25,Y-19);x.lineTo(X+2.5+i*6.25,Y-15);x.lineTo(X+6+i*6.25,Y-19);x.fill()}
 // bảng hiệu: chồi non
 P(x,X+18,Y-34,12,9,'#f4e4c0');P(x,X+18,Y-34,12,1,'#6e4628');P(x,X+18,Y-26,12,1,'#6e4628');P(x,X+23,Y-31,2,5,'#4a8a3a');P(x,X+20,Y-32,3,2,'#5aaa4a');P(x,X+25,Y-33,3,2,'#5aaa4a')}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(m.id==='lang')D.push([HG_ST[0][1]+.95,9,drawHgStall])}}

// ---- hàng quý mỗi ngày
const hgDay=()=>(S.year||1)*1000+S.season*100+S.day;
function hgRare(){const d=hgDay(),a=hash2(d,31)*5|0;let b=hash2(d,57)*4|0;if(b>=a)b++;return[HG_RARE[a],HG_RARE[b]]}
function hgSold(){if(!S.hg||S.hg.d!==hgDay())S.hg={d:hgDay(),b:[]};return S.hg.b}
PANELS.hatgiong=()=>{const sold=hgSold();
 const row=(b,rare)=>{const id='g_'+b,p=hgP(b),out=rare&&sold.includes(b);
  return`<div class="sr">${img(id)}<div><b>${esc(ITEMS[id].n)}</b><small>${rare?(out?'Hết hàng hôm nay':'Hàng quý, còn 1'):CQ[b].days+' ngày · '+cqLan(b)}</small></div><span>${img('coin','sm')}${fmt(p)}</span>${out?'<button class="sb" disabled>Hết</button>':`<button class="sb" data-hgb="${b}" data-n="1"${S.gold<p?' disabled':''}>Mua</button>`}${rare?'':`<button class="sb" data-hgb="${b}" data-n="5"${S.gold<p*5?' disabled':''}>×5</button>`}</div>`};
 const tabs=`<div class="tabs">${['Cây rừng','Rau củ mùa này'].map((t,i)=>`<button class="${i===PNtab?'on':''}" data-tab="${i}">${t}</button>`).join('')}</div>`;
 if(PNtab===1){const sd=Object.keys(CROPS).filter(k=>CROPS[k].s.includes(S.season)&&ITEMS['h_'+k]);
  const r2=k=>{const id='h_'+k,C=CROPS[k],p=C.seed;return`<div class="sr">${img(id)}<div><b>${esc(ITEMS[id].n)}</b><small>${C.days} ngày · ${cropLan(k)}</small></div><span>${img('coin','sm')}${fmt(p)}</span><button class="sb" data-buy="${id}" data-p="${p}" data-n="1"${S.gold<p?' disabled':''}>Mua</button><button class="sb" data-buy="${id}" data-p="${p}" data-n="5"${S.gold<p*5?' disabled':''}>×5</button></div>`};
  return['Sạp cây giống Bà Lài',tabs+'<div class="cols">'+sd.map(r2).join('')+'</div>',1]}
 return['Sạp cây giống Bà Lài',tabs+'<div class="cols">'+HG_COM.map(b=>row(b,0)).join('')+hgRare().map(b=>row(b,1)).join('')+'</div>',1]};
$('#pn').addEventListener('click',e=>{if(PN!=='hatgiong')return;const t=e.target.closest('[data-hgb]');if(!t||t.disabled)return;const b=t.dataset.hgb,n=+t.dataset.n||1;
 const rare=HG_RARE.includes(b);if(rare&&(!hgRare().includes(b)||hgSold().includes(b)))return;if(!rare&&!HG_COM.includes(b))return;
 const p=hgP(b)*n;if(S.gold<p){toast('Không đủ tiền.');sfx('no');return}if(!addItem('g_'+b,n)){toast('Túi đầy rồi.');return}
 S.gold-=p;if(rare)hgSold().push(b);S.st.hgmua=(S.st.hgmua||0)+n;sfx('coin');toast('Đã mua '+n+' '+ITEMS['g_'+b].n.toLowerCase()+'.');if(typeof save==='function')save();ui.draw()});

// ---- hình: bầu đất nhỏ, cây con mọc lên
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const b=hgBase(k);if(!b)return f(x,k,X,Y,Sz);const s=Sz/16;
 f(x,b,X+3*s,Y,Sz*.62);x.save();x.translate(X,Y);x.scale(s,s);
 P(x,3,10,10,6,'#3a2a1a');P(x,3,10,10,1,'#6a5038');P(x,2,11,1,4,'#3a2a1a');P(x,13,11,1,4,'#3a2a1a');P(x,4,12,3,1,'#5a4430');P(x,9,14,3,1,'#5a4430');
 if(HG_RARE.includes(b)){P(x,13,1,2,2,'#fff4b0');px(x,12,2,'#ffd23f');px(x,15,2,'#ffd23f')}x.restore()}}

GOALS.push({k:'hgtrong',n:'Mua cây giống ở sạp Bà Lài, trồng xuống vườn',t:s=>s.st&&s.st.hgtrong>=1});
