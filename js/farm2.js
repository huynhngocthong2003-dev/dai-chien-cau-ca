'use strict';
// ================= CHĂN NUÔI · NHÀ KÍNH · LÒ SẤY · AO CÁ · NÂNG CẤP =================

// ---------- dữ liệu ----------
Object.assign(BP,{
 chuonglon:{cat:1,n:'Chuồng bò dê',d:'Nuôi bò vàng, dê: vắt sữa mỗi ngày (4 con)',w:6,h:3,need:{go:150,da:50},gold:3000,days:3,spot:'barn',max:1},
 nhakinh:{n:'Nhà kính',d:'Trồng mọi loại cây quanh năm, không sợ trái mùa',w:6,h:3,need:{go:150,da:120},gold:6000,days:3,spot:'kinh',max:1},
 losay:{cat:1,n:'Lò sấy',d:'Sấy nông sản, cá: giá bán gấp đôi',w:2,h:2,need:{da:40,go:20},gold:600,days:1,spot:'say',max:4},
 aoca:{cat:1,n:'Ao cá',d:'Thả một con cá: cá sinh sôi, cho trứng cá',w:3,h:3,need:{da:60},gold:1000,days:2,spot:'ao',max:3}});
const UPGB={
 kho:{to:'kho2',n:'Nhà kho lớn',d:'Thêm 36 ô (tổng 72 ô)',need:{go:100,da:50},gold:1500,days:2},
 chuonglon:{to:'chuonglon2',n:'Chuồng bò dê cấp 2',d:'Nuôi tới 8 con, máng tự đổ cỏ',need:{go:150,da:80},gold:4000,days:3},
 coop:{to:'chuong2',n:'Chuồng gà lớn',d:'Nuôi tới 12 gà, đẻ trứng to nhiều hơn',need:{go:80,da:30},gold:2000,days:2}};
Object.assign(BLDDEF,{
 kho2:{w:4,h:2,roof:2,wall:'#a8743e',wt:'log',roofc:'#a83a2a',door:1,win:[0,3],shut:'#5a3a20',doorc:'#5e3a20'},
 chuong2:{w:5,h:2,roof:2,wall:'#ecdcb8',tim:1,roofc:'#c86a3a',door:1,win:[3],shut:'#c84a3a',doorc:'#8a4a24'},
 chuonglon:{w:6,h:3,roof:3,wall:'#c8a464',wt:'plank',roofc:'#d4b050',thatch:1,door:2,win:[0,4],doorc:'#8a5a32'},
 chuonglon2:{w:6,h:3,roof:3,wall:'#c8a088',wt:'brick',roofc:'#8a3a2a',door:2,win:[0,4,5],doorc:'#6e3a20',shut:'#3f6a8a'},
 nhakinh:{w:6,h:3,roof:3,door:2,win:[]},
 losay:{w:2,h:2,roof:1,wall:'#b86a4a',wt:'brick',roofc:'#5a4a3a',door:0,win:[],chim:1,doorc:'#3a2418'},
 aoca:{w:3,h:3,roof:0,door:1,win:[]}});
const ANI={bo:{n:'Bò vàng',price:1500,adult:5,every:1,p:['sua','sualon'],names:['Vàng','Mập','Bông','Ú','Na','Mít','Bơ','Lu']},
 de:{n:'Dê',price:1200,adult:4,every:2,p:['suade','suadelon'],names:['Râu','Tũn','Cốm','Đen','Sừng','Nhí','Tí','Bin']}};
Object.assign(ITEMS,{xo:{n:'Xô vắt sữa',t:'tool'},sua:{n:'Sữa bò',t:'animal',price:125,e:30},sualon:{n:'Sữa bò hảo hạng',t:'animal',price:190,e:45},
 suade:{n:'Sữa dê',t:'animal',price:225,e:35},suadelon:{n:'Sữa dê thượng hạng',t:'animal',price:345,e:50},trungca:{n:'Trứng cá',t:'animal',price:90,e:10},
 becon:{n:'Bê con',t:'chick',price:0},decon:{n:'Dê con',t:'chick',price:0}});
// hàng sấy: mỗi nông sản, cá có một món sấy riêng
for(const k in CROPS)ITEMS['say_'+k]={n:CROPS[k].n+' sấy',t:'artisan',price:Math.round(CROPS[k].price*2.2+15),e:18,src:k};
for(const k in FISH)ITEMS['say_'+k]={n:'Khô '+FISH[k].n.charAt(0).toLowerCase()+FISH[k].n.slice(1),t:'artisan',price:Math.round(FISH[k].price*2.1+10),e:22,src:k};
GOALS.push({k:'xay',n:'Xây một công trình từ bảng thiết kế',t:s=>(s.bld||[]).some(b=>b.st==='done')},
 {k:'nuoi',n:'Nuôi một con bò hoặc dê',t:s=>(s.ani||[]).length>0},{k:'kinh',n:'Trồng cây trong nhà kính',t:s=>s.st.kinh>0},
 {k:'say',n:'Sấy một mẻ nông sản hoặc cá',t:s=>s.st.say>0},{k:'ao',n:'Thả cá vào ao',t:s=>(s.bld||[]).some(b=>b.p&&b.p.f)});
const coopCap=()=>S.coop.lv===2?12:8;
const barnCap=()=>{const b=S.bld.find(q=>q.k==='chuonglon'&&q.st==='done');return b?(b.lv===2?8:4):0};

// ---------- biểu tượng mới ----------
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const I=ITEMS[k]||{};
 if(I.t==='artisan'){const[c,t]=mkCv(16,16);f(t,I.src,0,0,16);t.globalCompositeOperation='source-atop';t.fillStyle='rgba(130,60,10,.42)';t.fillRect(0,0,16,16);
  x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);x.fillStyle='#7a5228';x.beginPath();x.ellipse(8,11,7.5,4,0,0,7);x.fill();x.fillStyle='#c89a58';x.beginPath();x.ellipse(8,10.5,6.5,3.2,0,0,7);x.fill();
  x.strokeStyle='#a87a40';x.lineWidth=.5;for(let i=-5;i<=5;i+=2.5){x.beginPath();x.moveTo(8+i,8);x.lineTo(8+i,13);x.stroke()}x.drawImage(c,3,1,10,10);x.restore();return}
 const D={xo:p=>{p(3,5,10,9,'#6a6a70');p(4,6,8,7,'#a8a8b0');p(4,6,8,2,'#d8d8e0');p(4,1,1,5,'#5a5a60');p(11,1,1,5,'#5a5a60');p(4,1,8,1,'#5a5a60')},
  sua:p=>{p(5,2,6,2,'#c84a3a');p(6,4,4,2,'#f4f4f0');p(4,6,8,9,'#f4f4f0');p(4,6,2,9,'#ffffff');p(10,6,2,9,'#d0d0c8');p(5,9,6,3,'#3a82c8')},
  sualon:p=>{D.sua(p);p(11,1,4,4,'#ffd23f');p(12,2,2,2,'#fff4b0')},
  suade:p=>{p(5,2,6,2,'#6a8a3a');p(6,4,4,2,'#f0e8d4');p(4,6,8,9,'#f0e8d4');p(4,6,2,9,'#fffaf0');p(10,6,2,9,'#c8bca0');p(5,9,6,3,'#8a5a32')},
  suadelon:p=>{D.suade(p);p(11,1,4,4,'#ffd23f');p(12,2,2,2,'#fff4b0')},
  trungca:p=>{p(2,9,12,5,'#8a6a4a');p(3,9,10,3,'#c8a070');for(const[a,b]of[[4,7],[7,6],[10,7],[5,9],[8,8],[11,9],[6,4],[9,5]]){p(a,b,2,2,'#f08a3a');p(a,b,1,1,'#ffd0a0')}},
  becon:p=>{p(3,6,10,6,'#d8a050');p(11,3,4,5,'#d8a050');p(13,5,1,1,'#2a1a10');p(4,12,1,3,'#8a5a30');p(10,12,1,3,'#8a5a30')},
  decon:p=>{p(3,6,9,5,'#5a4030');p(10,3,4,5,'#5a4030');p(12,4,1,1,'#fff');p(12,8,2,2,'#f0f0e8');p(4,11,1,3,'#3a2a1a');p(10,11,1,3,'#3a2a1a')}};
 if(D[k]){x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);D[k]((a,b,w,h,c)=>P(x,a,b,w,h,c));x.restore();return}return f(x,k,X,Y,Sz)}}

// ---------- nhà kính & ao cá: hình riêng ----------
{const f=bldSprite;bldSprite=function(k,season){if(k!=='nhakinh'&&k!=='aoca')return f(k,season);const id=k+season;if(BLD[id])return BLD[id];const D=BLDDEF[k],w=D.w*16,rh=D.roof*16,h=D.h*16+rh;
 const[c,x]=mkCv(w+8,h+12);x.save();x.translate(4,10);const r=rng(41+season),sn=season===3;
 if(k==='aoca'){const st=['#5e5c58','#86837c','#aca8a0','#d4d0c8'];for(let y=0;y<h;y+=4)for(let i=0;i<w;i+=5){const edge=y<4||y>=h-4||i<5||i>=w-5;if(!edge)continue;const cc=st[1+(r()*2|0)];P(x,i,y,5,4,cc);P(x,i,y,5,1,st[3]);P(x,i+4,y,1,4,st[0])}
  const wc=sn?['#8ab0d0','#b8d4ea']:['#2e6cb4','#4a8ad0'];P(x,5,4,w-10,h-8,wc[0]);P(x,5,4,w-10,3,'#1e4a80');for(let i=0;i<8;i++)P(x,7+r()*(w-18)|0,9+r()*(h-18)|0,4,1,wc[1]);
  if(!sn)for(const[a,b]of[[9,30],[33,12]]){ball(x,a,b,3,2,['#2a6a2a','#3c8a32','#5fb33e','#9bdc5c']);P(x,a,b,3,1,wc[0])}if(season<2)P(x,32,11,2,2,'#ff9ac0');x.restore();return BLD[id]=outline(c)}
 // nhà kính: khung trắng, kính xanh nhạt, cây xanh bên trong
 const top=rh;P(x,0,h-5,w,5,'#8a867c');P(x,0,h-5,w,1,'#b4b0a6');
 P(x,0,top,w,h-top-5,'#a8dcea');for(let i=0;i<14;i++){const a=2+r()*(w-6)|0;ball(x,a,h-11-(r()*6|0),3,3,['#2a6a2a','#3c8a32','#5fb33e','#9bdc5c'])}
 x.globalAlpha=.45;P(x,0,top,w,h-top-5,'#d8f4fc');x.globalAlpha=1;for(let i=0;i<w;i+=12)P(x,i,top,2,h-top-5,'#f4f4f0');for(let y=top;y<h-5;y+=12)P(x,0,y,w,2,'#f4f4f0');
 for(let i=0;i<w;i+=12){x.fillStyle='rgba(255,255,255,.55)';x.fillRect(i+4,top+4,2,8);x.fillRect(i+6,top+4,1,4)}
 for(let y=2;y<top+3;y++){const t=(y-2)/(top+1),ins=Math.round((1-t)*w*.2);for(let X=ins-3;X<w+3-ins;X++){const g=(X%10===0)||((y-2)%7===0);P(x,X,y,1,1,g?'#f4f4f0':sn&&(y%3===0)?'#f4f8fc':((X+y)%9<2?'#e8fbff':'#98d0e4'))}}
 P(x,w*.2-3|0,top+2,w-(w*.4|0)+6,2,'#f4f4f0');const dx=D.door*16;P(x,dx,h-24,32,19,'#f4f4f0');P(x,dx+2,h-22,13,17,'#8ac8dc');P(x,dx+17,h-22,13,17,'#8ac8dc');P(x,dx+4,h-20,2,6,'#e8fbff');
 x.restore();return BLD[id]=outline(c)}}

// ---------- bản đồ bên trong nhà kính ----------
function genKinh(){const m=mkMap('kinh',14,11);m.indoor=1;m.t.fill('O');rect(m,0,0,13,1,'X');rect(m,0,0,0,10,'X');rect(m,13,0,13,10,'X');rect(m,0,10,13,10,'X');m.set(6,10,'O');m.set(7,10,'O');rect(m,2,3,11,8,'Q');
 m.farmable=(x,y)=>x>=2&&x<=11&&y>=3&&y<=8;m.exits=[];return m}
function kinhMap(){if(!G.maps.kinh){const m=genKinh();S.md.kinh=S.md.kinh||{obj:{},soil:{}};m.obj=S.md.kinh.obj;m.soil=S.md.kinh.soil;m.obj[key(12,2)]={k:'well'};m.spots.push({x:12,y:3,k:'well'});G.maps.kinh=m}return G.maps.kinh}
{const f=buildTiles;buildTiles=function(season){const was=ART_SEASON;f(season);if(was===season&&TILES.O)return;
 const mk=(k,fn,n=1)=>{TILES[k]=[];for(let v=0;v<n;v++){const[c,x]=mkCv(16,16);fn(x,rng(v*37+k.charCodeAt(0)));TILES[k].push(c)}};
 mk('O',(x,r)=>{for(let i=0;i<4;i++){const c=['#b88a58','#a87a48','#c49464','#b08050'][i];P(x,0,i*4,16,4,c);P(x,0,i*4,16,1,shade(c,.2));P(x,0,i*4+3,16,1,shade(c,-.3));P(x,(i*7+3)%16,i*4,1,4,shade(c,-.3))}},2);
 mk('Q',(x,r)=>{P(x,0,0,16,16,'#7a5232');for(let i=0;i<24;i++)px(x,r()*16|0,r()*16|0,r()<.5?'#6a4428':'#8e6440')},2);
 mk('X',(x,r)=>{P(x,0,0,16,16,'#a8dcea');P(x,0,0,16,2,'#f4f4f0');P(x,0,14,16,2,'#d8d4cc');P(x,0,0,2,16,'#f4f4f0');P(x,7,0,2,16,'#f4f4f0');P(x,3,3,2,6,'#e8fbff');P(x,10,4,1,5,'#e8fbff')},1)}}
// vào/ra nhà kính
function goMap(id,x,y){S.map=id;S.px=x;S.py=y;ui.fadeMap();G.place=null;if(typeof plcBar==='function')plcBar()}
{const f=update;update=function(dt){f(dt);if(S.map==='kinh'&&S.py>10.25){const b=S.bld.find(q=>q.k==='nhakinh'&&q.st==='done');if(b)goMap('farm',b.x+BLDDEF.nhakinh.door+1,b.y+BP.nhakinh.h+.9)}
 if(mode==='play'&&!G.pause)aniU(dt)}}

// ---------- dựng lại vườn: chuồng gà cấp 2, nhà kính, vật nuôi ----------
{const f=rebuildFarm;rebuildFarm=function(){f();const m=G.maps.farm;
 if(S.coop.lv===2)m.bld=m.bld.map(b=>b.k==='chuong'?{...b,k:'chuong2'}:b);
 if(S.coop.upg){const c=m.bld.find(b=>b.k==='chuong'||b.k==='chuong2');if(c)m.spots.unshift({x:c.x+BLDDEF.chuong.door,y:c.y+c.h,k:'upsite',id:'coop'})}
 if(S.bld.some(q=>q.k==='nhakinh'&&q.st==='done'))kinhMap();initAni()}}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S&&r!==false){S.ani=S.ani||[];S.coop.lv=S.coop.lv||1;S.st.kinh=S.st.kinh||0;S.st.say=S.st.say||0;
 if(S.bld.some(q=>q.k==='kho'&&q.lv===2))while(S.kho.length<72)S.kho.push(null);rebuildFarm()}return r}});
{const f=initChk;initChk=function(){f();if(S&&G.maps.farm)initAni()}}

// ---------- vật nuôi lớn ----------
let GA=[];
function barnB(){return(S.bld||[]).find(q=>q.k==='chuonglon'&&q.st==='done')}
function aniArea(){const b=barnB();if(!b)return null;return[b.x-1,b.y+3,b.x+6,b.y+6]}
function aniFree(x,y){const m=G.maps.farm,X=Math.floor(x),Y=Math.floor(y),k=key(X,Y);return!solidAt(m,X,Y)&&!m.soil[k]&&!m.obj[k]&&m.get(X,Y)!=='W'}
function initAni(){GA=[];if(!S.bld)return;const A=aniArea();if(!A||!S.ani)return;for(const a of S.ani){let x,y,t=0;do{x=A[0]+.5+Math.random()*(A[2]-A[0]);y=A[1]+.8+Math.random()*(A[3]-A[1]);t++}while(!aniFree(x,y)&&t<30);GA.push({a,x,y,tx:null,ty:null,tt:Math.random()*3,f:1,w:0})}}
function aniU(dt){if(S.map!=='farm')return;const A=aniArea();if(!A)return;for(const g of GA){g.tt-=dt;if(g.tt<=0){g.tt=3+Math.random()*5;if(Math.random()<.45){g.tx=null}else{g.tx=A[0]+.5+Math.random()*(A[2]-A[0]);g.ty=A[1]+.8+Math.random()*(A[3]-A[1])}}
 if(g.tx!=null){const dx=g.tx-g.x,dy=g.ty-g.y,l=Math.hypot(dx,dy);if(l<.05){g.tx=null;g.w=0;continue}const s=Math.min(l,.8*dt),nx=g.x+dx/l*s,ny=g.y+dy/l*s;if(!aniFree(nx,ny)||Math.hypot(nx-S.px,ny-S.py)<.7){g.tx=null;g.w=0;continue}g.x=nx;g.y=ny;g.w+=dt;g.f=dx<0?-1:1}else g.w=0}}
const ANIC={};
function aniSprite(t,baby,fr){const id=t+baby+fr;if(ANIC[id])return ANIC[id];const big=t==='bo';const W=big?28:20,H=big?22:18;const[c,x]=mkCv(W,H);
 const col=big?['#9a6a2a','#c48a3c','#dcaa5c','#f0cc88']:['#2e2018','#4a3426','#6a4e38','#8a6a50'];
 // chân
 const lg=fr?1:0;for(const[a,o]of[[4,lg],[8,-lg],[W-11,-lg],[W-7,lg]])P(x,a,H-7+(o>0?0:0),2,6-(o>0?1:0),col[0]);
 ball(x,(W>>1)-2,H-11,big?10:7,big?6:5,col);
 if(big){P(x,8,H-14,6,4,col[3]);ball(x,10,H-9,3,2,['#f0e8d4','#f0e8d4','#fff8ec','#fff'])}
 const hx=W-6,hy=big?7:6;ball(x,hx,hy,big?5:4,big?4:4,col);
 if(big){P(x,hx+2,hy+2,4,3,'#e8b890');px(x,hx+4,hy+3,'#5a3a2a');P(x,hx-3,hy-6,2,3,'#f0e8d4');P(x,hx+2,hy-6,2,3,'#f0e8d4');P(x,hx-5,hy-2,3,2,col[1])}
 else{x.strokeStyle='#c8b894';x.lineWidth=1;x.beginPath();x.arc(hx-1,hy-3,3,3.4,5.6);x.stroke();P(x,hx+1,hy+3,2,4,'#f0f0e8');P(x,hx-4,hy-1,2,3,col[1])}
 px(x,hx+1,hy-1,'#1a1008');px(x,hx+1,hy-2,'#fff');P(x,1,H-14,2,4,col[0]);
 return ANIC[id]=outline(c)}
function drawAni(x,g){const a=g.a,T=ANI[a.t],baby=a.age<T.adult,s=baby?.7:1,sp=aniSprite(a.t,baby?1:0,g.w?((g.w*6|0)%2):0);
 x.save();x.translate(g.x*16|0,g.y*16|0);x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.ellipse(0,0,(a.t==='bo'?11:8)*s,2.6*s,0,0,7);x.fill();x.scale(g.f*s,s);x.drawImage(sp,-sp.width/2,-sp.height+2);x.restore();
 if(a.prod){const bx=g.x*16,by=g.y*16-(a.t==='bo'?26:20)*s-Math.abs(Math.sin(G.t*3))*2;x.fillStyle='#2a1a10';x.fillRect(bx-6,by-7,12,10);x.fillStyle='#fff8e8';x.fillRect(bx-5,by-6,10,8);drawIcon(x,a.prod,bx-4,by-6,8)}
 else if(!a.pet&&Math.hypot(g.x-S.px,g.y-S.py)<2.5){drawHeart(x,g.x*16-3,g.y*16-(a.t==='bo'?24:18)*s,6)}}
// chạm vào thú: vuốt ve, hoặc vắt sữa nếu cầm xô
{const f=act;act=function(){if(G.place||G.fish||G.pause||S.map!=='farm'||!GA.length)return f();const[tx,ty]=frontTile();const g=GA.find(g=>Math.hypot(g.x-(tx+.5),g.y-(ty+.5))<1.1);if(!g)return f();const a=g.a,it=selItem();
 g.f=S.px<g.x?-1:1;g.tx=null;g.tt=2;
 if(it&&it.id==='xo'){if(!a.prod){toast(a.n+' chưa có sữa.');return}if(!useEnergy(2))return;if(addItem(a.prod)){G.fx.push({k:'item',id:a.prod,x:g.x,y:g.y-1.2,t:0,d:1});a.prod=null;gainXp('farm',6);sfx('pick');G.swing=.28}return}
 if(a.pet){toast(a.n+' đang vui.');return}a.pet=1;a.love=Math.min(1000,a.love+15);sfx('chick');G.fx.push({k:'heart',x:g.x,y:g.y-1.3,t:0,d:1})}}

// ---------- vẽ thêm: thú, khói lò sấy, cá trong ao, giàn giáo nâng cấp ----------
function extraDraw(D,m){if(m.id!=='farm')return;
 for(const g of GA)D.push([g.y,9,x=>drawAni(x,g)]);
 for(const b of S.bld){if(b.st!=='done')continue;
  if(b.k==='losay'&&b.m&&b.m.n){D.push([b.y+2.1,9,x=>{const X=b.x*16+10,Y=b.y*16-10;if(!b.m.done){x.fillStyle='rgba(230,230,230,.55)';for(let i=0;i<3;i++){const t=(G.t*.6+i/3)%1;x.globalAlpha=.6*(1-t);x.beginPath();x.arc(X+Math.sin(t*6+i)*3,Y-t*16,2+t*3,0,7);x.fill()}x.globalAlpha=1}
   else bubble(x,b.x*16+16,b.y*16+4,'say_'+b.m.id)}])}
  if(b.k==='aoca'&&b.p&&b.p.f){D.push([b.y+3.02,9,x=>{const n=Math.min(6,b.p.n),fa=fishArt(b.p.f);x.save();x.beginPath();x.rect(b.x*16+5,b.y*16+4,38,38);x.clip();x.imageSmoothingEnabled=false;
    for(let i=0;i<n;i++){const s=.4+i*.07,a=G.t*s+i*1.7,X=b.x*16+24+Math.cos(a)*13,Y=b.y*16+24+Math.sin(a*1.3)*9,dx=-Math.sin(a),dy=1.3*Math.cos(a*1.3)*.7;
     x.fillStyle='rgba(10,30,60,.25)';x.fillRect(X-4,Y+3,8,2);x.save();x.translate(X,Y);x.scale(dx>0?-1:1,1);x.rotate(Math.max(-.5,Math.min(.5,(dx>0?-1:1)*dy/Math.max(.3,Math.abs(dx))*.5)));x.globalAlpha=.9;x.drawImage(fa,-5,-5,10,10);x.restore()}
    x.globalAlpha=1;const rp=(G.t*.7)%1,rx=b.x*16+24+Math.cos(G.t*.4)*13,ry=b.y*16+24+Math.sin(G.t*.4*1.3)*9;x.lineWidth=1;x.strokeStyle='rgba(255,255,255,'+(.5*(1-rp))+')';x.beginPath();x.ellipse(rx,ry-2,2+rp*6,1+rp*3,0,0,7);x.stroke();x.restore();
   if(b.p.prod)bubble(x,b.x*16+24,b.y*16+4,b.p.prod)}])}}
 const ups=S.bld.filter(b=>b.upg).map(b=>({b,B:BP[b.k],u:b.upg}));if(S.coop.upg){const c=m.bld.find(q=>q.k==='chuong'||q.k==='chuong2');if(c)ups.push({b:c,B:{w:5,h:2},u:S.coop.upg})}
 for(const{b,B,u}of ups)D.push([b.y+B.h+.15,9,x=>{const s=siteSprite(B.w,B.h,S.season,1);x.drawImage(s,b.x*16-1,b.y*16-23);if(u.st==='build')drawPerson(x,(b.x+B.w-.4)*16,(b.y+B.h+.6)*16,WORKER,1,0,(G.t*3.5|0)%2);
  const need=UPGB[b.k||'coop']?UPGB[b.k||'coop'].need:{},tot=Object.values(need).reduce((a,c)=>a+c,0)||1,got=Object.values(u.got).reduce((a,c)=>a+c,0),p=u.st==='site'?got/tot:1,bw=B.w*16-6,bx=b.x*16+3,by=b.y*16-30;
  x.fillStyle='#2a1a10';x.fillRect(bx-1,by-1,bw+2,5);x.fillStyle='#5a4030';x.fillRect(bx,by,bw,3);x.fillStyle=u.st==='site'?'#ffcc33':'#5ad85a';x.fillRect(bx,by,bw*p,3)}])}
function bubble(x,X,Y,id){const b=Math.abs(Math.sin(G.t*3))*2;x.fillStyle='#2a1a10';x.fillRect(X-7,Y-9-b,14,12);x.fillStyle='#fff8e8';x.fillRect(X-6,Y-8-b,12,10);x.fillRect(X-2,Y+2-b,4,2);drawIcon(x,id,X-5,Y-8-b,10)}

// ---------- qua đêm ----------
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);const sum=S.summary||{notes:[]};
 // nhà kính: cây lớn khi được tưới, không héo theo mùa, đất khô lại mỗi sáng
 const K=G.maps.kinh;if(K){for(const k in K.obj){const o=K.obj[k];if(o.k!=='crop')continue;const s=K.soil[k],C=CROPS[o.c.k];if(s&&s.wet&&!o.c.ripe){o.c.d+=1+(s.fert&&Math.random()<.35?1:0);if(o.c.d>=C.days){o.c.d=C.days;o.c.ripe=1}}}
  for(const k in K.soil)K.soil[k].wet=0;for(const k in K.obj)if(K.obj[k].k==='voi'){const[x,y]=k.split(',').map(Number);for(const[p,q]of[[1,0],[-1,0],[0,1],[0,-1]]){const s=K.soil[key(x+p,y+q)];if(s)s.wet=1}}}
 // vật nuôi lớn
 let milk=0,hungry=0;const auto=barnB()&&barnB().lv===2;
 for(const an of S.ani){const T=ANI[an.t];an.age++;let fed=false;if(S.coop.hay>0){S.coop.hay--;fed=true}else if(S.season<3&&Math.random()<.5)fed=true;if(!fed)hungry++;
  an.love=Math.max(0,Math.min(1000,an.love+(fed?6:-25)+(an.pet?0:-6)));an.pet=0;
  if(fed&&an.age>=T.adult&&!an.prod&&(an.age%T.every===0)){an.prod=T.p[an.love>=500&&Math.random()<.4+an.love/2500?1:0];milk++}}
 if(S.ani.length)sum.notes.push((milk?milk+' con có sữa, cầm xô ra vắt nhé.':'')+(hungry?' '+hungry+' con thiếu cỏ khô!':''));
 if(auto&&S.coop.hay<20)sum.notes.push('Máng cỏ sắp hết.');
 // chuồng gà lớn: trứng to nhiều hơn
 if(S.coop.lv===2){const F=G.maps.farm;for(const k in F.obj)if(F.obj[k].k==='egg'&&Math.random()<.3)F.obj[k].k='eggbig'}
 // lò sấy, ao cá
 for(const b of S.bld){if(b.k==='losay'&&b.m&&b.m.n&&!b.m.done){b.m.done=1;sum.notes.push('Lò sấy: '+b.m.n+' '+ITEMS['say_'+b.m.id].n+' đã xong.')}
  if(b.k==='aoca'&&b.p&&b.p.f){const P=b.p;P.day++;if(P.day>=3&&P.n<6){P.n++;P.day=0;sum.notes.push('Ao cá có thêm một con '+ITEMS[P.f].n.toLowerCase()+'.')}if(!P.prod&&Math.random()<.12+P.n*.1)P.prod=Math.random()<.65?'trungca':P.f}}
 // nâng cấp
 const ups=S.bld.filter(b=>b.upg).map(b=>[b,b.k]);if(S.coop.upg)ups.push([S.coop,'coop']);let ch=0;
 for(const[t,k]of ups){const u=t.upg;if(u.st!=='build')continue;u.days--;if(u.days<=0){t.lv=2;delete t.upg;ch=1;sum.notes.push('Thợ đã nâng cấp xong: '+UPGB[k].n+'!');if(k==='kho')while(S.kho.length<72)S.kho.push(null)}else sum.notes.push(UPGB[k].n+': còn '+u.days+' ngày.')}
 if(ch)rebuildFarm();initAni();if(PN==='summary')ui.draw();save();return r}}

// ---------- điểm tương tác ----------
{const f=useSpot;useSpot=function(sp){
 if(sp.k==='kinh'){const m=kinhMap();goMap('kinh',7,9.4);S.dir=1;return}
 if(sp.k==='barn')return ui.open('barn');if(sp.k==='say'){G.machId=sp.id;return ui.open('say')}if(sp.k==='ao'){G.machId=sp.id;return ui.open('ao')}
 if(sp.k==='upsite'){G.upId=sp.id;return ui.open('upsite')}return f(sp)}}
// trồng trong nhà kính được ghi lại
{const f=useItem;useItem=function(it,m,tx,ty,o){const before=S.st.plant;const r=f(it,m,tx,ty,o);if(m.id==='kinh'&&S.st.plant>before)S.st.kinh++;return r}}

// ---------- bảng ----------
const AIMG={};function aniImg(t,baby){const id=t+baby;if(AIMG[id])return AIMG[id];const sp=aniSprite(t,baby,0);const[c,x]=mkCv(32,32);const s=Math.min(30/sp.width,30/sp.height);x.drawImage(sp,(32-sp.width*s)/2,32-sp.height*s,sp.width*s,sp.height*s);return AIMG[id]=c.toDataURL()}
PANELS.barn=()=>{const cap=barnCap(),L=S.ani.map((a,i)=>{const T=ANI[a.t],baby=a.age<T.adult;return`<div class="sr"><img class="pi" src="${aniImg(a.t,baby?1:0)}"><div><b>${esc(a.n)}</b><small>${T.n}${baby?' con · lớn sau '+(T.adult-a.age)+' ngày':a.prod?' · có sữa':' · '+(T.every>1?'cho sữa 2 ngày một lần':'cho sữa mỗi ngày')}${a.pet?' · đã vuốt ve':''}</small></div><span>${Array.from({length:5},(_,j)=>img(a.love>=j*200+100?'heart':'heart0','xs')).join('')}</span></div>`}).join('')||'<p class="dim">Chưa có con nào. Mua bê, dê con ở tạp hóa Bà Tư.</p>';
 return['Chuồng bò dê',`<div class="row">${img('co')}<b>Máng cỏ chung: ${S.coop.hay}</b><button class="sb" data-hay ${countItem('co')?'':'disabled'}>Bỏ cỏ khô vào máng</button><span class="dim">${S.ani.length}/${cap} con</span></div><p class="dim">Mỗi con ăn 1 cỏ khô mỗi đêm (xuân–thu thiếu cỏ thì tự gặm ngoài bãi). Vuốt ve hằng ngày, cầm Xô vắt sữa để lấy sữa.</p><div class="cols">${L}</div>`,1]};
PANELS.say=()=>{const b=S.bld.find(q=>q.id===G.machId);if(!b)return['Lò sấy',''];const M=b.m||{};
 if(M.n&&M.done)return['Lò sấy',`<div class="row c">${img('say_'+M.id)}<b>${M.n} × ${esc(ITEMS['say_'+M.id].n)}</b></div><div class="row c"><button class="sb" data-saytake>Lấy hàng</button></div>`];
 if(M.n)return['Lò sấy',`<div class="row c">${img(M.id)}<b>Đang sấy ${M.n} × ${esc(ITEMS[M.id].n)}</b></div><p class="dim" style="text-align:center">Sáng mai là xong. Thành phẩm: ${esc(ITEMS['say_'+M.id].n)} (${fmt(ITEMS['say_'+M.id].price)}đ/món).</p>`];
 const inv=S.inv.map((s,i)=>{const ok=s&&ITEMS['say_'+s.id];return`<div class="sl${ok?'':' off'}" data-sayput="${ok?i:''}">${s?img(s.id)+(s.n>1?`<b>${s.n}</b>`:''):''}</div>`}).join('');
 return['Lò sấy',`<p class="dim">Chạm nông sản hoặc cá để cho vào lò (tối đa 10 món một mẻ). Sáng hôm sau lấy hàng sấy, bán giá gấp đôi.</p><div class="grid g10">${inv}</div>`,1]};
PANELS.ao=()=>{const b=S.bld.find(q=>q.id===G.machId);if(!b)return['Ao cá',''];const P=b.p||{};
 if(!P.f){const inv=S.inv.map((s,i)=>{const ok=s&&FISH[s.id];return`<div class="sl${ok?'':' off'}" data-pf="${ok?i:''}">${s?img(s.id)+(s.n>1?`<b>${s.n}</b>`:''):''}</div>`}).join('');
  return['Ao cá',`<p class="dim">Chạm một con cá trong túi để thả xuống ao. Cá sẽ sinh sôi (tối đa 6 con) và cho trứng cá.</p><div class="grid g10">${inv}</div>`,1]}
 return['Ao cá · '+ITEMS[P.f].n,`<div class="row">${img(P.f)}<b>${P.n}/6 con</b><div class="bar" style="flex:1"><i style="width:${P.n>=6?100:P.day/3*100}%"></i></div><span class="dim">${P.n>=6?'Ao đã đầy':'Thêm cá sau '+(3-P.day)+' ngày'}</span></div>
  <div class="row c">${P.prod?`${img(P.prod)}<button class="sb" data-aotake>Lấy ${esc(ITEMS[P.prod].n)}</button>`:'<span class="dim">Chưa có gì để lấy. Ao càng đông cá càng hay cho trứng.</span>'}</div><div class="row c"><button class="sb alt" data-aocatch>Bắt một con lên</button></div>`]};
PANELS.upsite=()=>{const t=G.upId==='coop'?S.coop:S.bld.find(q=>q.id===G.upId),k=G.upId==='coop'?'coop':t&&t.k;if(!t||!t.upg)return['Nâng cấp','<p class="dim">Không có việc nâng cấp nào.</p>'];const U=UPGB[k],u=t.upg;
 if(u.st==='build')return['Nâng cấp · '+U.n,`<p>Đã đủ vật liệu. Thợ đang làm, còn <b>${u.days}</b> ngày.</p>`];
 const rows=Object.entries(U.need).map(([id,n])=>{const g=u.got[id]||0,h=countItem(id);return`<div class="sr">${img(id)}<div><b>${esc(ITEMS[id].n)}</b><small>Đã góp ${g}/${n} · trong túi ${h}</small><div class="bar"><i style="width:${g/n*100}%"></i></div></div><button class="sb" data-ug1="${id}" ${g<n&&h?'':'disabled'}>${g>=n?'Đủ':'Góp'}</button></div>`}).join('');
 return['Nâng cấp · '+U.n,`${rows}<div class="row c"><button class="sb" data-ugall>Góp tất cả</button><button class="sb alt" data-ugcancel>Hủy nâng cấp</button></div><p class="dim">Trong lúc nâng cấp, công trình tạm đóng cửa.</p>`]};
{const f=PANELS.kho;PANELS.kho=()=>{const r=f();if(S.kho.length>36)r[1]=r[1].replace('class="grid g9"','class="grid g12"');return r}}
// tạp hóa: theo mùa · trái mùa (nhà kính) · chăn nuôi
PANELS.shop=()=>{const tabs=['Hạt theo mùa','Hạt trái mùa','Chăn nuôi'];const hasK=S.bld.some(q=>q.k==='nhakinh'&&q.st==='done'),hasB=!!barnB();
 const row=(id,p,sub,one,attr='buy')=>`<div class="sr">${img(id)}<div><b>${esc(ITEMS[id].n)}</b><small>${sub||''}</small></div><span>${img('coin','sm')}${fmt(p)}</span><button class="sb" data-${attr}="${id}" data-p="${p}" data-n="1">Mua</button>${one?'':`<button class="sb" data-${attr}="${id}" data-p="${p}" data-n="5">×5</button>`}</div>`;
 const seed=k=>CROPS[k].days+' ngày · '+cropLan(k);let b='';
 if(PNtab===0)b='<div class="cols">'+Object.keys(CROPS).filter(k=>CROPS[k].s.includes(S.season)).map(k=>row('h_'+k,CROPS[k].seed,seed(k))).join('')+row('moi',10,'Cá cắn nhanh gấp đôi')+row('phan',15,'Cây có thể lớn nhanh hơn')+'</div>';
 else if(PNtab===1)b=true?'<div class="cols">'+Object.keys(CROPS).filter(k=>!CROPS[k].s.includes(S.season)&&!CROPS[k].fest).map(k=>row('h_'+k,Math.round(CROPS[k].seed*1.5),seed(k)+' · ngoài vườn lâu lớn gấp đôi, dễ sâu; nhà kính thì bình thường')).join('')+'</div>':'<p class="dim">Xây Nhà kính trong vườn thì Bà Tư mới nhập hạt trái mùa về bán.</p>';
 else{b='<div class="cols">'+row('co',50,'Cho gà, bò, dê ăn')+(S.coop.ok?row('gacon',300,'Về chuồng ('+S.coop.ch.length+'/'+coopCap()+')',1):'')+(countItem('xo')?'':row('xo',500,'Dùng để vắt sữa',1))+
  (hasB?row('becon',ANI.bo.price,'Về chuồng ('+S.ani.length+'/'+barnCap()+') · sữa mỗi ngày',1,'buya')+row('decon',ANI.de.price,'Về chuồng ('+S.ani.length+'/'+barnCap()+') · sữa 2 ngày/lần, giá cao',1,'buya'):'')+'</div>'+(hasB?'':'<p class="dim">Xây Chuồng bò dê thì có thể mua bê, dê con.</p>')}
 return['Tạp hóa Bà Tư',`<div class="tabs">${tabs.map((t,i)=>`<button class="${i===PNtab?'on':''}" data-tab="${i}">${t}</button>`).join('')}</div>${b}<p class="dim">Muốn bán đồ: tab Bán, hoặc thùng gỗ ở nhà.</p>`,1]};
// bảng thiết kế: nút nâng cấp ở thẻ "Của bạn"
{const f=PANELS.build;PANELS.build=()=>{const r=f();if(PNtab!==3)return r;const L=[];for(const b of S.bld)if(b.st==='done'&&UPGB[b.k]&&(b.lv||1)<2&&!b.upg)L.push([b.id,UPGB[b.k]]);if(S.coop.ok&&S.coop.lv<2&&!S.coop.upg)L.push(['coop',UPGB.coop]);
 if(L.length)r[1]+='<h4>Nâng cấp</h4><div class="cols">'+L.map(([id,U])=>`<div class="rc">${img('hammer')}<div><b>${esc(U.n)}</b><small>${esc(U.d)}</small><div>${Object.entries(U.need).map(([i,n])=>`<span class="nd">${img(i,'xs')}${n}</span>`).join('')}<span class="nd">${img('coin','xs')}${fmt(U.gold)}</span></div></div><button class="sb" data-upstart="${id}" ${S.gold<U.gold?'disabled':''}>Nâng cấp</button></div>`).join('')+'</div>';return r}}

$('#pn').addEventListener('click',e=>{const t=e.target.closest('button,[data-sayput],[data-pf]');if(!t)return;const d=t.dataset;
 if(d.buya){const T=ANI[d.buya==='becon'?'bo':'de'],p=+d.p;if(S.ani.length>=barnCap()){toast('Chuồng đầy rồi.');return}if(S.gold<p){toast('Không đủ tiền.');sfx('no');return}
  S.gold-=p;const used=S.ani.map(a=>a.n);const nm=T.names.find(n=>!used.includes(n))||T.names[0];S.ani.push({t:d.buya==='becon'?'bo':'de',n:nm,age:0,love:0,pet:0,prod:null});initAni();sfx('coin');toast(T.n+' con "'+nm+'" đã về chuồng!','lv');ui.draw();return}
 if('hay' in d&&PN==='barn'){ui.draw();return}
 if(d.sayput!=null&&d.sayput!==''){const b=S.bld.find(q=>q.id===G.machId),s=S.inv[+d.sayput];if(!b||!s)return;const n=Math.min(10,s.n);takeItem(s.id,n);b.m={id:s.id,n,done:0};S.st.say++;sfx('plant');toast('Đã cho '+n+' '+ITEMS[s.id].n+' vào lò.');ui.draw();return}
 if('saytake' in d){const b=S.bld.find(q=>q.id===G.machId);if(b&&b.m&&addItem('say_'+b.m.id,b.m.n)){toast('Nhận '+b.m.n+' '+ITEMS['say_'+b.m.id].n);b.m=null;sfx('coin')}ui.draw();return}
 if(d.pf!=null&&d.pf!==''){const b=S.bld.find(q=>q.id===G.machId),s=S.inv[+d.pf];if(!b||!s)return;takeItem(s.id,1);b.p={f:s.id,n:1,day:0,prod:null};sfx('water');toast('Đã thả '+ITEMS[s.id].n+' xuống ao.');ui.draw();return}
 if('aotake' in d){const b=S.bld.find(q=>q.id===G.machId);if(b&&b.p.prod&&addItem(b.p.prod)){b.p.prod=null;sfx('pick')}ui.draw();return}
 if('aocatch' in d){const b=S.bld.find(q=>q.id===G.machId);if(b&&b.p.f&&addItem(b.p.f)){b.p.n--;if(b.p.n<=0)b.p={};sfx('pick')}ui.draw();return}
 if(d.upstart){const id=d.upstart==='coop'?'coop':+d.upstart,t=id==='coop'?S.coop:S.bld.find(q=>q.id===id),k=id==='coop'?'coop':t.k,U=UPGB[k];
  ui.confirm('Nâng cấp thành '+U.n+'? Trả '+fmt(U.gold)+'đ tiền công, rồi mang vật liệu tới công trình.',()=>{S.gold-=U.gold;t.upg={got:{},days:U.days,st:'site'};rebuildFarm();save();toast('Thợ đã dựng giàn giáo. Mang vật liệu tới nhé!','lv')});return}
 const ut=G.upId==='coop'?S.coop:S.bld.find(q=>q.id===G.upId),uk=G.upId==='coop'?'coop':ut&&ut.k;
 const give=id=>{const U=UPGB[uk],u=ut.upg,n=Math.min(U.need[id]-(u.got[id]||0),countItem(id));if(n<=0)return 0;takeItem(id,n);u.got[id]=(u.got[id]||0)+n;return n};
 const chk=()=>{const U=UPGB[uk],u=ut.upg;if(Object.entries(U.need).every(([i,n])=>(u.got[i]||0)>=n)){u.st='build';toast('Đủ vật liệu! Thợ sẽ xong sau '+U.days+' ngày.','lv');sfx('lv');save();ui.close();return 1}};
 if(d.ug1&&ut&&ut.upg){if(give(d.ug1))sfx('pick');if(!chk())ui.draw();return}
 if('ugall' in d&&ut&&ut.upg){let n=0;for(const i in UPGB[uk].need)n+=give(i);if(!n){toast('Trong túi chưa có vật liệu cần.');sfx('no')}else sfx('pick');if(!chk())ui.draw();return}
 if('ugcancel' in d&&ut&&ut.upg){const u=ut.upg;ui.confirm('Hủy nâng cấp? Nhận lại vật liệu đã góp và nửa tiền công.',()=>{for(const[i,n]of Object.entries(u.got))addItem(i,n);S.gold+=Math.floor(UPGB[uk].gold/2);delete ut.upg;rebuildFarm();save()});return}});
