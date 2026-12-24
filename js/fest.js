'use strict';
// ================= LỄ HỘI LÀNG: bốn mùa, bốn hội =================
// Ngày hội làng được trang hoàng, cả làng tụ về sân Đình. Nói chuyện với Cụ Đồ để vào trò chơi chính, ghé sạp Bà Tư mua hàng chỉ bán ngày hội.
const FESTS=[
 {d:13,n:'Hội Đình Xuân',h:[9,15],g:'nemcon',intro:['Đầu xuân năm mới, làng mở hội ném còn!','Còn lọt qua vòng trên ngọn tre là cả năm may mắn. Cháu thử năm lượt xem.'],
  shop:[['h_dautay',90],['xoi',60],['luonghoa',40]],line:'Đầu xuân vui vẻ nha! Ra ném còn với Cụ Đồ đi.'},
 {d:11,n:'Hội Đua Ghe',h:[9,15],g:'ghe',intro:['Hội đua ghe trên sông Sen! Bốn ghe bốn xóm.','Cháu chọn một ghe, rồi hò chèo thật hăng cho ghe đó về nhất.'],
  shop:[['che',45],['moi',10],['h_duahau',120]],line:'Ghe xóm mình năm nay chèo hăng lắm, ráng cổ vũ nghen!'},
 {d:15,n:'Tết Trung Thu',h:[17,23],g:'mam',intro:['Rằm tháng Tám, làng bày mâm ngũ quả dưới trăng.','Cháu chọn năm món ngon nhất của nhà mình đặt lên mâm. Mâm nào đẹp, đủ vị thì được giải.'],
  shop:[['banhtrung',70],['longden',250]],line:'Trăng rằm tròn quá ha. Bánh nướng sạp Bà Tư ngon lắm đó.'},
 {d:25,n:'Chợ Tết',h:[9,16],g:'banhchung',intro:['Chợ Tết đông vui quá! Năm nay làng gói bánh chưng chung.','Cháu phụ một tay: lót lá, đổ nếp, thêm nhân, buộc lạt. Làm khéo thì bánh vuông đẹp.'],
  shop:[['banhchung',90],['chaumai',400],['h_suhao',35]],line:'Chúc mừng năm mới! Năm mới mạnh khỏe, làm ăn phát đạt nghe.'}];
CROPS.dautay={n:'Dâu tây',s:[0],days:9,regrow:4,seed:90,price:75,fruit:'#e8384a',shape:'round',fest:1};
Object.assign(ITEMS,{h_dautay:{n:'Hạt dâu tây',t:'seed',crop:'dautay',price:45},dautay:{n:'Dâu tây',t:'crop',price:75,e:28},say_dautay:{n:'Dâu tây sấy',t:'artisan',price:180,e:18,src:'dautay'},
 xoi:{n:'Xôi gấc',t:'food',price:30,e:50},che:{n:'Chè đậu xanh',t:'food',price:25,e:40},banhtrung:{n:'Bánh trung thu',t:'food',price:40,e:70},banhchung:{n:'Bánh chưng',t:'food',price:50,e:90},
 longden:{n:'Lồng đèn ông sao',t:'place',price:60},chaumai:{n:'Chậu mai vàng',t:'place',price:100}});
PLACE_OBJ.longden='longden';PLACE_OBJ.chaumai='chaumai';Object.assign(SOLID_OBJ,{longden:1,chaumai:1});
NPCS.utmay.love.push('dautay');NPCS.batu.like.push('banhchung','xoi');NPCS.cudo.like.push('banhtrung','banhchung');NPCS.anhkhoa.like.push('che');NPCS.chuba.like.push('banhchung');
GOALS.push({k:'fest',n:'Tham gia một lễ hội làng',t:s=>s.fest&&Object.keys(s.fest).some(k=>k[0]==='y')});
const festOf=()=>FESTS[S.season];
const festDay=()=>S&&S.day===festOf().d;
const festOn=()=>festDay()&&hour()>=festOf().h[0]&&hour()<festOf().h[1];
const festKey=()=>'y'+S.year+'s'+S.season;
// cửa hàng thường không bán hạt hàng hội
{const f=PANELS.shop;PANELS.shop=()=>{const hid=[];for(const k in CROPS)if(CROPS[k].fest){hid.push([k,CROPS[k].s]);CROPS[k].s=[]}const r=f();for(const[k,s]of hid)CROPS[k].s=s;return r}}

// ---------- làng ngày hội ----------
{const f=genLang;genLang=function(){const m=f();Object.assign(m.places,{fest_batu:LP([24,15]),fest_chuba:LP([20,13]),fest_utmay:LP([28,13]),fest_anhkhoa:LP([21,17]),fest_cudo:LP([24,11]),festh_anhkhoa:LP([20,23]),festh_cudo:LP([22,22])});return m}}
{const f=npcPlace;npcPlace=function(k){if(S&&festOn()){const m=G.maps.lang;const hk='festh_'+k;if(S.season===1&&m.places[hk])return hk;if(m.places['fest_'+k])return'fest_'+k}return f(k)}}
const STALL=[[23,15],[24,15],[25,15]].map(LP);
function festSetup(){const m=G.maps.lang;if(!m)return;const k=festDay()?S.season:-1;if(m.festK===k)return;m.festK=k;
 m.spots=m.spots.filter(s=>s.k!=='fshop');for(const[a,b]of STALL)m.solidB.delete(key(a,b));
 if(k>=0){m.spots.push({x:LX(24),y:16,k:'fshop'});for(const[a,b]of STALL)m.solidB.add(key(a,b))}}
{const f=update;update=function(dt){f(dt);if(mode==='play'&&S)festSetup()}}
{const f=useSpot;useSpot=function(sp){if(sp.k==='fshop'){if(!festOn()){toast('Sạp hội mở lúc '+festOf().h[0]+':00.');return}return ui.open('fshop')}return f(sp)}}
// nói chuyện ngày hội
{const f=talkNpc;talkNpc=function(n){if(!festOn())return f(n);const F=festOf(),R=S.rel[n.k],K=festKey();S.fest=S.fest||{};
 if(!R.met)return f(n);
 n.dir=Math.abs(S.px-n.x)>Math.abs(S.py-n.y)?(S.px<n.x?2:3):(S.py<n.y?1:0);
 if(n.k==='cudo'){if(S.fest[K])return ui.say('cudo',['Cháu chơi hết mình rồi. Ở lại vui hội với bà con nghe.'],'happy');
  G.fg=null;ui.say('cudo',F.intro,'happy');const go=()=>{if(G.dlgNext){setTimeout(go,120);return}ui.open('fest')};setTimeout(go,120);return}
 if(n.k==='batu'&&Math.abs(S.px-n.x)<2){return ui.open('fshop')}
 const it=selItem();if(it&&ITEMS[it.id]&&!['tool','place','special','chick','weapon'].includes(ITEMS[it.id].t))return f(n);
 if(R.talk!==S.days){R.talk=S.days;R.pts=Math.min(2500,R.pts+30)}
 const L=[F.line];if(S.season===3&&!S.fest['lx'+K+n.k]){S.fest['lx'+K+n.k]=1;const v=100+hearts(n.k)*40;S.gold+=v;L.push('Nè, lì xì đầu năm cho con '+fmt(v)+'đ. Năm mới may mắn!');sfx('coin')}
 ui.say(n.k,L,'happy')}}

// ---------- trang trí ----------
{const f=objSprite;objSprite=function(k,v=0){if(k!=='longden'&&k!=='chaumai')return f(k,v);const id=k+'|'+v;if(OBJC[id])return OBJC[id];let c,x,H;
 if(k==='longden'){H=32;[c,x]=mkCv(16,H);P(x,7,6,2,26,'#6e4628');P(x,7,6,1,26,'#a06c40');P(x,5,30,6,2,'#5e3a20');x.fillStyle='#e8384a';x.beginPath();for(let i=0;i<10;i++){const a=i/10*6.283-1.57,r=i%2?3:7;x.lineTo(8+Math.cos(a)*r,9+Math.sin(a)*r)}x.fill();P(x,7,8,2,2,'#ffe066');P(x,6,16,4,3,'#c82a3a');px(x,8,19,'#ffd23f')}
 else{H=30;[c,x]=mkCv(16,H);P(x,3,22,10,8,'#b8442a');P(x,2,22,12,2,'#d86a4a');P(x,4,25,8,1,'#ffd23f');P(x,7,10,2,12,'#5a3a20');x.strokeStyle='#5a3a20';x.lineWidth=1;x.beginPath();x.moveTo(8,14);x.lineTo(3,8);x.moveTo(8,12);x.lineTo(13,6);x.moveTo(8,10);x.lineTo(7,3);x.stroke();
  for(const[a,b]of[[3,8],[13,6],[7,3],[5,6],[11,9],[9,4],[2,11],[14,10],[6,10]]){P(x,a-1,b,3,1,'#ffd23f');P(x,a,b-1,1,3,'#ffd23f');px(x,a,b,'#f08a1a')}}
 return OBJC[id]={c:outline(c),ox:-1,oy:-(H-16)-1}}}
{const f=useItem;useItem=function(it,m,tx,ty,o){if(it.id==='riu'&&o&&o.pl&&(o.k==='longden'||o.k==='chaumai')){delete m.obj[key(tx,ty)];addItem(o.k,1);sfx('chop');G.swing=.28;return}return f(it,m,tx,ty,o)}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const D={xoi:p=>{p(2,8,12,6,'#f4ece0');p(3,6,10,4,'#e8384a');p(4,6,4,1,'#ff8a8a');p(2,13,12,2,'#5aa83c')},che:p=>{p(4,3,8,11,'#e8f4f0');p(5,7,6,6,'#c8a040');p(5,5,6,2,'#f4ece0');p(10,1,1,6,'#c84a3a')},
  banhtrung:p=>{p(2,4,12,10,'#c8802a');p(3,5,10,8,'#e0a048');for(const[a,b]of[[5,7],[9,7],[7,9],[5,11],[9,11]])p(a,b,2,1,'#a8601a')},banhchung:p=>{p(2,3,12,11,'#3a7a2a');p(3,4,10,9,'#5aa83c');p(2,8,12,1,'#d8c8a0');p(7,3,1,11,'#d8c8a0')}};
 if(D[k]){x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);D[k]((a,b,w,h,c)=>P(x,a,b,w,h,c));x.restore();return}return f(x,k,X,Y,Sz)}}
function drawStall(x){const X=LX(23)*16,Y=15*16,cl=[['#e8384a','#fff4dc'],['#3a82c8','#fff4dc'],['#e08a2a','#ffe8a0'],['#c8202a','#ffd23f']][S.season];
 P(x,X+1,Y+2,46,14,'#8a5a32');P(x,X+1,Y+2,46,2,'#b07a46');P(x,X+1,Y+15,46,1,'#3a2414');for(const a of[1,44])P(x,X+a,Y-20,3,22,'#6e4628');
 for(let i=0;i<8;i++){P(x,X-1+i*6.25|0,Y-24,7,7,cl[i%2][0]);P(x,X-1+i*6.25|0,Y-24,7,1,'#ffffff55')}for(let i=0;i<8;i++){x.fillStyle=cl[i%2][0];x.beginPath();x.moveTo(X-1+i*6.25,Y-17);x.lineTo(X+2.5+i*6.25,Y-13);x.lineTo(X+6+i*6.25,Y-17);x.fill()}
 const g=festOf().shop;g.forEach(([id],i)=>drawIcon(x,id,X+5+i*14,Y+1,11))}
function bunting(x,x0,x1,y,ph){const cols=['#e8384a','#ffd23f','#3a82c8','#5aa83c','#ff8ac0'];x.strokeStyle='#5a3a20';x.lineWidth=.6;x.beginPath();for(let X=x0;X<=x1;X+=2){const s=Math.sin((X-x0)/(x1-x0)*Math.PI)*8;X===x0?x.moveTo(X,y+s):x.lineTo(X,y+s)}x.stroke();
 for(let X=x0+5,i=0;X<x1-3;X+=8,i++){const s=Math.sin((X-x0)/(x1-x0)*Math.PI)*8,w=Math.sin(G.t*3+i+ph)*1.2;x.fillStyle=cols[i%5];x.beginPath();x.moveTo(X-3,y+s);x.lineTo(X+3,y+s);x.lineTo(X+w,y+s+6);x.fill()}}
function lantern(x,X,Y,c,glow){x.fillStyle='#3a2414';x.fillRect(X,Y-4,1,4);x.fillStyle=c;x.beginPath();x.ellipse(X+.5,Y+3,3,4,0,0,7);x.fill();x.fillStyle='#ffd23f';x.fillRect(X-1,Y-1,3,1);x.fillRect(X-1,Y+7,3,1);if(glow){x.globalAlpha=.25;x.fillStyle='#ffd88a';x.beginPath();x.arc(X+.5,Y+3,9,0,7);x.fill();x.globalAlpha=1}}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(m.id!=='lang'||!festDay())return;const s=S.season,night=hour()>=17.5;
 D.push([15.95,9,drawStall]);
 D.push([10.5,9,x=>{for(const p of[19.2,29.8]){P(x,(p+13)*16,8*16,2,40,'#6e4628')}bunting(x,32.2*16,42.8*16,8*16,0);if(s===1||s===2)for(let i=0;i<6;i++)lantern(x,(32.8+i*1.9)*16,9*16+Math.sin(i*1.3)*3,s===2?['#e8384a','#ffd23f','#ff8a3a'][i%3]:'#e8384a',night)}]);
 D.push([LY(18)+.6,9,x=>{for(const p of[19.2,29.8])P(x,(p+13)*16,15.5*16,2,80,'#6e4628');bunting(x,32.2*16,42.8*16,15.5*16,2)}]);
 if(s===0)D.push([12.9,9,x=>{const X=LX(31)*16,Y=12*16;P(x,X,Y-80,3,96,'#7a9a3a');P(x,X+1,Y-80,1,96,'#a8c860');x.strokeStyle='#e8384a';x.lineWidth=2;x.beginPath();x.arc(X+1.5,Y-86,7,0,7);x.stroke();x.strokeStyle='#ffd23f';x.lineWidth=.8;x.stroke();for(let i=0;i<4;i++){P(x,X-4+i*3,Y-78+i*5,2,4,['#e8384a','#ffd23f','#3a82c8','#5aa83c'][i])}}]);
 if(s===1)D.push([LY(26)+.5,9,x=>{const C=['#c8202a','#2a6ac8','#d8a020','#7a3aa8'];for(let i=0;i<4;i++){const X=(6+i*14)*16+Math.sin(G.t+i)*4,Y=(LY(25)+.6+(i%2)*1.4)*16+Math.sin(G.t*2+i)*1.5;x.fillStyle='#5a3418';x.beginPath();x.moveTo(X-22,Y);x.lineTo(X+24,Y);x.lineTo(X+18,Y+5);x.lineTo(X-16,Y+5);x.fill();x.fillStyle=C[i];x.fillRect(X-18,Y-1,38,2);x.fillRect(X+22,Y-6,2,6);P(x,X+20,Y-8,6,4,C[i])}}]);
 if(s===3)for(const[a,b]of[[19,11],[29,11],[19,18],[29,18]].map(LP))D.push([b+.9,9,x=>{const sp=objSprite('chaumai',0);x.drawImage(sp.c,a*16+sp.ox,b*16+sp.oy)}]);
 if(s===2&&night)D.push([998,9,x=>{for(let i=0;i<14;i++){const X=(LX(14)+((i*37)%30)+Math.sin(G.t*.5+i)*.6)*16,Y=((8+((i*53)%9))-((G.t*.25+i*.37)%6))*16;lantern(x,X,Y,['#e8384a','#ffd23f','#ff8a3a','#ff6ac0'][i%4],1)}}])}}

// ---------- lịch, ghi chú buổi sáng ----------
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);const F=festOf();if(S.summary){if(S.day===F.d)S.summary.notes.push('Hôm nay có '+F.n+' ở sân Đình ('+F.h[0]+':00–'+F.h[1]+':00)!');else if(S.day+1===F.d)S.summary.notes.push('Ngày mai làng mở '+F.n+'.');if(PN==='summary')ui.draw()}return r}}
{const f=PANELS.book;PANELS.book=()=>{const r=f();if(PNtab===3){const F=festOf();r[1]=r[1].replace('</p>',' · Lễ hội: <b>'+esc(F.n)+'</b> ngày '+F.d+' ('+F.h[0]+':00–'+F.h[1]+':00).</p>')}return r}}

// ---------- sạp hội ----------
PANELS.fshop=()=>{const F=festOf();return['Sạp hội · '+F.n,'<div class="cols">'+F.shop.map(([id,p])=>`<div class="sr">${img(id)}<div><b>${esc(ITEMS[id].n)}</b><small>${ITEMS[id].e?'+'+ITEMS[id].e+' sức':ITEMS[id].t==='seed'?'Hạt hiếm, chỉ bán ngày hội':ITEMS[id].t==='place'?'Đồ trang trí':''}</small></div><span>${img('coin','sm')}${p}</span><button class="sb" data-buy="${id}" data-p="${p}" data-n="1">Mua</button><button class="sb" data-buy="${id}" data-p="${p}" data-n="5">×5</button></div>`).join('')+'</div>',1]};

// ---------- trò chơi hội ----------
// G.fg: trạng thái trò chơi đang mở
const BC_STEPS=['Lót lá dong','Đổ nếp','Thêm đậu, thịt','Buộc lạt'];
function fgNew(){const g=festOf().g;if(g==='nemcon'||g==='banhchung')return{g,round:0,n:g==='nemcon'?5:4,score:0,pos:0,v:.9,zw:.26,zc:.5,anim:0,res:null,last:null};
 if(g==='ghe')return{g,pick:-1,t:-3,boats:[0,1,2,3].map(i=>({x:0,v:.06+Math.random()*.02,b:0})),done:0,rank:0};
 return{g,sel:[],res:null}}
function fgTick(){if(PN!=='fest'||!G.fg){G.fgRaf=0;return}const g=G.fg,dt=1/60;
 if(g.g==='nemcon'||g.g==='banhchung'){if(!g.res&&!g.anim){g.pos+=g.v*dt;if(g.pos>1){g.pos=1;g.v=-g.v}if(g.pos<0){g.pos=0;g.v=-g.v}}if(g.anim>0){g.anim-=dt;if(g.anim<=0){g.anim=0;if(g.round>=g.n)fgEnd()}}}
 if(g.g==='ghe'&&g.pick>=0&&!g.done){g.t+=dt;if(g.t>0){g.boats.forEach((b,i)=>{if(i===g.pick){b.b=Math.max(0,b.b-b.b*1.2*dt);b.x+=(.045+b.b)*dt}else{b.v+=(Math.random()-.5)*.01;b.v=Math.max(.05,Math.min(.095,b.v));b.x+=b.v*dt}});
  if(g.boats.some(b=>b.x>=1)){g.done=1;const order=g.boats.map((b,i)=>[b.x,i]).sort((a,b)=>b[0]-a[0]).map(q=>q[1]);g.rank=order.indexOf(g.pick)+1;fgEnd()}}}
 fgDraw();G.fgRaf=requestAnimationFrame(fgTick)}
function fgDraw(){const c=document.getElementById('fcv');if(!c)return;const x=c.getContext('2d'),W=c.width,H=c.height,g=G.fg;x.imageSmoothingEnabled=false;
 if(g.g==='nemcon'){const sky=x.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#8ad0f4');sky.addColorStop(1,'#d8f0ff');x.fillStyle=sky;x.fillRect(0,0,W,H);P(x,0,H-24,W,24,'#6fbf4a');P(x,0,H-24,W,2,'#86d35c');
  const px0=W-70;P(x,px0,22,4,H-46,'#7a9a3a');x.strokeStyle='#e8384a';x.lineWidth=4;x.beginPath();x.arc(px0+2,18,12,0,7);x.stroke();x.strokeStyle='#ffd23f';x.lineWidth=1.5;x.stroke();
  drawPerson(x,40,H-14,S.look,3,0,g.anim>0?1:0);
  if(g.anim>0){const t=1-g.anim/.7,hit=g.last;const ex=hit?px0+2:px0+(g.lastOff>0?24:-20),ey=hit?18:30+(g.lastOff>0?-10:10);const bx=50+(ex-50)*t,by=H-40+(ey-(H-40))*t-Math.sin(t*Math.PI)*50;x.fillStyle='#e8384a';x.beginPath();x.arc(bx,by,4,0,7);x.fill();P(x,bx-1,by+3,2,6,'#ffd23f')}
  fgBar(x,W,H)}
 else if(g.g==='banhchung'){P(x,0,0,W,H,'#f2d9a4');P(x,W/2-50,30,100,70,'#8a5a32');P(x,W/2-46,34,92,62,'#c89a5a');const st=g.round;if(st>0){P(x,W/2-32,42,64,48,'#3a7a2a');P(x,W/2-28,46,56,40,'#5aa83c')}if(st>1)P(x,W/2-22,52,44,28,'#f4ece0');if(st>2){P(x,W/2-14,58,28,14,'#c8a040');P(x,W/2-6,61,12,8,'#c86a4a')}if(st>3){P(x,W/2-32,64,64,2,'#d8c8a0');P(x,W/2-1,42,2,48,'#d8c8a0')}
  x.fillStyle='#3a2414';x.font='bold 13px sans-serif';x.textAlign='center';x.fillText(g.round<g.n?'Bước '+(g.round+1)+': '+BC_STEPS[g.round]:'Xong!',W/2,20);fgBar(x,W,H)}
 else if(g.g==='ghe'){P(x,0,0,W,H,'#2e6cb4');for(let i=0;i<20;i++)P(x,(i*53+G.t*30)%W,(i*29)%H,6,1,'#4a8ad0');P(x,W-16,0,4,H,'#fff');const C=['#c8202a','#2a6ac8','#d8a020','#7a3aa8'];
  g.boats.forEach((b,i)=>{const X=10+b.x*(W-50),Y=18+i*(H-24)/4;x.fillStyle='#5a3418';x.beginPath();x.moveTo(X,Y+8);x.lineTo(X+34,Y+8);x.lineTo(X+30,Y+13);x.lineTo(X+4,Y+13);x.fill();P(x,X+3,Y+6,28,2,C[i]);for(let k=0;k<4;k++){P(x,X+6+k*6,Y+1,3,5,'#e8b896');P(x,X+5+k*6,Y,5,2,C[i])}if(i===g.pick){x.fillStyle='#ffd23f';x.beginPath();x.moveTo(X+17,Y-6);x.lineTo(X+21,Y-1);x.lineTo(X+13,Y-1);x.fill()}});
  if(g.pick>=0&&g.t<0){x.fillStyle='#fff';x.font='bold 28px sans-serif';x.textAlign='center';x.fillText(Math.ceil(-g.t),W/2,H/2+10)}}}
function fgBar(x,W,H){const g=G.fg,bw=W-40,by=H-14;P(x,18,by-2,bw+4,12,'#3a2414');P(x,20,by,bw,8,'#2a4a6a');P(x,20+(g.zc-g.zw/2)*bw,by,g.zw*bw,8,'rgba(120,230,120,.9)');P(x,20+g.pos*bw-2,by-4,4,16,'#fff')}
function fgPress(){const g=G.fg;if(!g)return;
 if((g.g==='nemcon'||g.g==='banhchung')&&!g.anim&&!g.res&&g.round<g.n){const off=g.pos-g.zc,hit=Math.abs(off)<=g.zw/2;g.last=hit;g.lastOff=off;g.round++;if(hit){g.score++;sfx('pick')}else sfx('no');g.anim=.7;g.zw=Math.max(.1,g.zw*.85);g.zc=g.zw/2+Math.random()*(1-g.zw);g.v*=1.12;fgUI()}
 else if(g.g==='ghe'&&g.pick>=0&&g.t>0&&!g.done){g.boats[g.pick].b=Math.min(.09,g.boats[g.pick].b+.012)}}
function fgEnd(){const g=G.fg,K=festKey();S.fest=S.fest||{};S.fest[K]=1;let rw=[],msg='';
 if(g.g==='nemcon'){msg=g.score+'/5 lần lọt vòng';if(g.score>=5)rw=[['gold',1000],['h_dautay',10]];else if(g.score>=3)rw=[['gold',500],['h_dautay',5]];else if(g.score>=1)rw=[['gold',200],['h_dautay',2]];else rw=[['xoi',1]]}
 else if(g.g==='banhchung'){msg='Gói được bánh '+['méo xệch','hơi méo','khá vuông','vuông vức','đẹp như tranh'][g.score];rw=[['banhchung',1+g.score],['gold',150*g.score]]}
 else if(g.g==='ghe'){msg='Ghe bạn cổ vũ về hạng '+g.rank;rw=g.rank===1?[['gold',1000],['longden',1]]:g.rank===2?[['gold',400]]:[['gold',100],['che',1]]}
 else if(g.g==='mam')return;
 g.res={msg,rw};for(const[id,n]of rw)if(id==='gold')S.gold+=n;else addItem(id,n);sfx('lv');for(const k in S.rel)S.rel[k].pts=Math.min(2500,S.rel[k].pts+15);save();fgUI()}
function mamScore(ids){let s=0;const types=new Set();for(const id of ids){const I=ITEMS[id];s+=I.price;types.add(I.t)}return s+types.size*80+(ids.length===5?150:0)}
function fgUI(){if(PN==='fest')ui.draw()}
PANELS.fest=()=>{const F=festOf();if(!G.fg)G.fg=fgNew();const g=G.fg;let b='';
 const res=g.res?`<div class="row c">${g.res.rw.map(([id,n])=>id==='gold'?`${img('coin','sm')}<b>${fmt(n)}đ</b>`:`${img(id,'sm')}<b>${esc(ITEMS[id].n)} ×${n}</b>`).join(' ')}</div><p style="text-align:center"><b>${esc(g.res.msg)}</b></p><div class="row c"><button class="sb" data-x>Về vui hội</button></div>`:'';
 if(g.g==='nemcon'||g.g==='banhchung'){b=`<canvas id="fcv" width="360" height="150" class="fcv"></canvas>${res||`<div class="row c"><span class="dim">${g.g==='nemcon'?'Lượt':'Bước'} ${Math.min(g.round+1,g.n)}/${g.n} · ${g.score} lần khéo</span><button class="sb big" data-fp>${g.g==='nemcon'?'Ném!':'Làm!'}</button></div><p class="dim" style="text-align:center">Bấm khi vạch trắng nằm trong ô xanh.</p>`}`}
 else if(g.g==='ghe'){const C=['Ghe Đỏ','Ghe Xanh','Ghe Vàng','Ghe Tím'];b=`<canvas id="fcv" width="360" height="150" class="fcv"></canvas>`+(res||(g.pick<0?`<div class="row c">${C.map((n,i)=>`<button class="sb" data-boat="${i}">${n}</button>`).join('')}</div><p class="dim" style="text-align:center">Chọn ghe để cổ vũ.</p>`:`<div class="row c"><button class="sb big" data-fp>Hò dô ta! Chèo!</button></div><p class="dim" style="text-align:center">Bấm thật nhanh để ghe của bạn bứt lên.</p>`))}
 else{const inv=S.inv.map((s,i)=>{const ok=s&&ITEMS[s.id].price>0&&['crop','fish','forage','animal','artisan','gem','food'].includes(ITEMS[s.id].t);return`<div class="sl${ok?'':' off'}${g.sel.includes(i)?' pick':''}" data-mam="${ok?i:''}">${s?img(s.id)+(s.n>1?`<b>${s.n}</b>`:''):''}</div>`}).join('');
  const ids=g.sel.map(i=>S.inv[i]&&S.inv[i].id).filter(Boolean);
  b=g.res?`<div class="cols">${g.res.board.map((r,i)=>`<div class="sr"><b>${i+1}.</b><div><b>${esc(r[0])}</b><small>${fmt(r[1])} điểm</small></div></div>`).join('')}</div>`+res
   :`<div class="two"><div><div class="grid g10">${inv}</div></div><div><h4>Mâm của bạn (${ids.length}/5) · ${fmt(ids.length?mamScore(ids):0)} điểm</h4><div class="row">${ids.map(id=>img(id)).join('')||'<span class="dim">Chạm món trong túi để đặt lên mâm.</span>'}</div><p class="dim">Món càng quý, càng nhiều loại khác nhau (nông sản, cá, trứng sữa, đồ sấy...) thì điểm càng cao. Trả lại đồ sau khi chấm.</p><div class="row c"><button class="sb" data-mamgo ${ids.length?'':'disabled'}>Dâng mâm</button></div></div></div>`}
 if(!G.fgRaf&&g.g!=='mam')G.fgRaf=requestAnimationFrame(fgTick);setTimeout(fgDraw,0);
 return[F.n,b,1]};
$('#pn').addEventListener('click',e=>{const t=e.target.closest('button,[data-mam]');if(!t||PN!=='fest')return;const d=t.dataset,g=G.fg;if(!g)return;
 if('fp' in d){fgPress();return}
 if(d.boat){g.pick=+d.boat;g.t=-3;ui.draw();return}
 if(d.mam!=null&&d.mam!==''){const i=+d.mam;const j=g.sel.indexOf(i);if(j>=0)g.sel.splice(j,1);else if(g.sel.length<5)g.sel.push(i);ui.draw();return}
 if('mamgo' in d){const ids=g.sel.map(i=>S.inv[i].id),me=mamScore(ids),base=500+S.year*300;const board=[['Mâm của '+S.name,me],['Bà Tư',base+Math.random()*400|0],['Út Mây',base-100+Math.random()*500|0],['Anh Khoa',base-200+Math.random()*450|0]].sort((a,b)=>b[1]-a[1]);
  const rank=board.findIndex(r=>r[0]==='Mâm của '+S.name)+1;const rw=rank===1?[['gold',1500],['longden',1]]:rank===2?[['gold',700],['banhtrung',2]]:rank===3?[['gold',300],['banhtrung',1]]:[['banhtrung',1]];
  for(const[id,n]of rw)if(id==='gold')S.gold+=n;else addItem(id,n);S.fest=S.fest||{};S.fest[festKey()]=1;for(const k in S.rel)S.rel[k].pts=Math.min(2500,S.rel[k].pts+15);g.res={msg:'Mâm của bạn đạt hạng '+rank+'!',rw,board};sfx('lv');save();ui.draw();return}});
addEventListener('keydown',e=>{if(PN==='fest'&&(e.key===' '||e.key==='Enter')){e.preventDefault();e.stopImmediatePropagation();fgPress()}},true);
{const f=ui.close.bind(ui);ui.close=function(){if(PN==='fest'){G.fg=null;if(G.fgRaf)cancelAnimationFrame(G.fgRaf);G.fgRaf=0}return f()}}
