'use strict';
// ================= NHÀ NÀO CÓ CỬA CŨNG VÀO ĐƯỢC =================
// Chuồng gà, chuồng bò dê, nhà kho, chòi nghỉ, vựa cỏ, lò sấy trong vườn đều có trong nhà.
// Đứng trong nhà chạm đồ (ổ gà, máng cỏ, thùng kho, ghế dài, giàn sấy...) là mở đúng bảng như trước.
const FROOM={
 coop:{w:10,h:7,door:4,win:[2,7],fl:'h5',o:[['oga',1,2],['oga',2,2],['oga',3,2],['mangco',6,2],['mangco',7,2],['rom',8,5],['rom',1,5]]},
 barn:{w:12,h:8,door:5,win:[2,9],fl:'h9',o:[['mangco',1,2],['mangco',2,2],['mangco',3,2],['mangco',4,2],['rom',9,2],['rom',10,2],['rom',10,3],['chumnuoc',7,2],['rom',1,6]]},
 kho:{w:10,h:7,door:4,win:[7],fl:'h5',o:[['thungkho',1,2],['thungkho',2,2],['thungkho',3,2],['kehang',6,2],['kehang',7,2],['baogao',8,5],['baogao',1,5]]},
 nghi:{w:8,h:6,door:3,win:[1,6],fl:'h5',o:[['ghedai',2,2],['ghedai',3,2],['ghedai',4,2],['chumnuoc',6,2]]},
 vuaco:{w:7,h:6,door:2,win:[],fl:'h5',o:[['rom',1,2],['rom',2,2],['rom',4,2],['rom',5,2],['rom',1,3],['rom',5,3]]},
 say:{w:7,h:6,door:2,win:[],fl:'h9',o:[['kesay',1,2],['kesay',2,2],['kesay',4,2],['kesay',5,2],['baogao',5,4]]}};
// đồ nào trong nhà thì mở bảng gì
const FUSE={coop:{oga:1,mangco:1,rom:1},barn:{mangco:1,rom:1,chumnuoc:1},kho:{thungkho:1,kehang:1,baogao:1},nghi:{ghedai:1},vuaco:{rom:1},say:{kesay:1,baogao:1}};
const FSOLID={oga:1,mangco:1,rom:1,thungkho:1,ghedai:1,kesay:1};Object.assign(SOLID_OBJ,FSOLID);
const FRNAME={coop:'Chuồng gà',barn:'Chuồng bò dê',kho:'Nhà kho',nghi:'Chòi nghỉ',vuaco:'Vựa cỏ khô',say:'Lò sấy'};

function genFRoom(k){const R=FROOM[k],m=mkMap('fr_'+k,R.w,R.h);m.indoor=1;m.inner=1;m.froom=k;m.farmable=()=>false;m.exits=[];m.places={};
 m.t.fill(R.fl);for(let x=0;x<R.w;x++){m.set(x,0,R.win.includes(x)?'h4':'h1');m.set(x,1,'h2');m.set(x,R.h-1,'hb')}
 for(let y=0;y<R.h;y++){m.set(0,y,y<2?'h1':'hl');m.set(R.w-1,y,y<2?'h1':'hr')}m.set(R.door,R.h-1,'h7');m.set(R.door+1,R.h-1,'h7');
 for(const[o,x,y]of R.o)m.obj[key(x,y)]={k:o,fx:1};return m}
const frId=sp=>'fr_'+sp.k+(sp.id!=null?'_'+sp.id:'');
function frEnter(sp){const id=frId(sp),R=FROOM[sp.k];if(!G.maps[id]){const m=genFRoom(sp.k);m.id=id;G.maps[id]=m}
 S.frIn={k:sp.k,id:sp.id,x:sp.x,y:sp.y};goMap(id,R.door+1,R.h-1.35);S.dir=1;sfx('pick')}
function frLeave(){const F=S.frIn||{x:7,y:7};S.frIn=null;goMap('farm',F.x+.5,F.y+.75);S.dir=0}

// vựa cỏ chưa có cửa vào: thêm chỗ đứng trước cửa
{const f=rebuildFarm;rebuildFarm=function(...a){const r=f.apply(this,a);const m=G.maps.farm;if(m)for(const b of S.bld||[]){if(b.k!=='vua'||b.st!=='done'||b.mv)continue;
 const D=BLDDEF.vua;if(!m.spots.some(s=>s.k==='vuaco'&&s.id===b.id))m.spots.push({x:b.x+D.door,y:b.y+D.h,k:'vuaco',id:b.id})}return r}}

{const f=useSpot;useSpot=function(sp){
 if(sp.k==='vuaco'&&G.frUse){toast('Vựa cỏ: '+(S.coop.hay||0)+'/240 bó. Cắt cỏ bằng liềm là tự đổ vào.');sfx('pick');return}
 if(S.map==='farm'&&FROOM[sp.k]&&!G.frUse&&!(sp.k==='coop'&&!S.coop.ok))return frEnter(sp);return f(sp)}}
// đi thẳng vào cửa là vào nhà; bước ra mép dưới là ra vườn
{const f=update;update=function(dt){f(dt);if(mode!=='play'||G.pause||!S)return;G.frT=Math.max(0,(G.frT||0)-dt);
 if(S.map==='farm'&&G.moving&&S.dir===1&&!G.frT&&!G.place){const sp=G.maps.farm.spots.find(s=>FROOM[s.k]&&Math.floor(S.px)===s.x&&S.py<s.y+.42&&S.py>s.y);if(sp){G.frT=1.2;useSpot(sp)}}
 else if(S.map.startsWith('fr_')&&S.py>curMap().h-.62)frLeave()}}
// chạm đồ trong nhà
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const m=curMap();if(!m||!m.froom)return f();const[tx,ty]=frontTile(),o=m.obj[key(tx,ty)];
 if(!o||!(FUSE[m.froom]||{})[o.k])return f();const F=S.frIn||{};G.frUse=1;try{useSpot({k:m.froom,id:F.id,x:F.x,y:F.y})}finally{G.frUse=0}}}
{const f=useItem;useItem=function(it,m,tx,ty,o){if(m.froom){const I=ITEMS[it.id];if(I&&(['seed','place'].includes(I.t)||PLACE_OBJ[it.id])){toast('Đặt đồ ở ngoài vườn nha.');return}}return f(it,m,tx,ty,o)}}
// lưu khi đang ở trong: tải lại vẫn ở trong
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){for(const k in G.maps)if(k.startsWith('fr_'))delete G.maps[k];const r=f.apply(this,a);
 if(S&&r!==false&&S.map&&S.map.startsWith('fr_')){const F=S.frIn;if(F&&FROOM[F.k]){const m=genFRoom(F.k);m.id=S.map;G.maps[S.map]=m}else{S.map='farm';S.px=7.5;S.py=8.5;S.frIn=null}}return r}});
// điện thoại: đứng sát là dùng được, nút tay hiện hình cửa
setTimeout(()=>{if(typeof NEARK!=='undefined')for(const k of['oga','mangco','rom','thungkho','ghedai','kesay','baogao'])NEARK.add(k);if(typeof DOORSP!=='undefined')DOORSP.add('vuaco')},0);

// ---------- hình vẽ ----------
{const f=objSprite;objSprite=function(k,v=0){if(!FSOLID[k])return f(k,v);const id='fr|'+k;if(OBJC[id])return OBJC[id];
 const H={oga:18,mangco:14,rom:18,thungkho:20,ghedai:14,kesay:26}[k];const[c,x]=mkCv(16,H);const p=(a,b,w,h,cl)=>P(x,a,b,w,h,cl);const B=H-16;
 if(k==='oga'){p(0,4,16,14,'#8a5a32');p(0,4,16,1,'#c89058');p(1,5,14,8,'#4a2c18');p(2,8,12,5,'#d8b458');p(3,7,10,2,'#e8c870');for(let i=3;i<13;i+=3)p(i,8,1,1,'#a88a38');
  p(5,6,3,3,'#f4ecd8');p(5,6,3,1,'#ffffff');p(9,7,3,2,'#e8d8b8');p(0,13,16,1,'#6e4628');p(0,17,16,1,'#3a2214');p(7,14,2,3,'#6e4628')}
 else if(k==='mangco'){p(0,4,16,9,'#7a4e2a');p(0,4,16,1,'#a87240');p(1,5,14,3,'#4a2c18');p(1,3,14,3,'#9ac04a');for(let i=1;i<15;i+=2)p(i,1+(i%3),1,3,i%4?'#c8c050':'#7aa83a');p(2,12,2,2,'#4a2c18');p(12,12,2,2,'#4a2c18')}
 else if(k==='rom'){p(0,3,16,15,'#d8b450');p(0,3,16,1,'#f0d070');for(let y=5;y<17;y+=2)for(let i=(y%4);i<16;i+=4)p(i,y,2,1,'#b89438');p(4,3,1,15,'#8a5a32');p(11,3,1,15,'#8a5a32');p(0,17,16,1,'#8a6a28');p(2,1,2,2,'#e8c860');p(9,0,1,3,'#e8c860')}
 else if(k==='thungkho'){p(0,2,16,18,'#8a5a32');p(0,2,16,2,'#c89058');p(1,4,14,15,'#a87240');for(const y of[8,14])p(1,y,14,1,'#6e4628');p(1,4,1,15,'#6e4628');p(14,4,1,15,'#6e4628');p(6,9,4,3,'#c8a040');p(7,10,2,1,'#3a2214');p(0,19,16,1,'#3a2214')}
 else if(k==='ghedai'){p(0,3,16,4,'#a87240');p(0,3,16,1,'#c89058');p(0,7,16,2,'#6e4628');p(1,9,2,5,'#6e4628');p(13,9,2,5,'#6e4628');p(4,4,8,1,'#8a5a32')}
 else if(k==='kesay'){p(1,0,2,26,'#6e4628');p(13,0,2,26,'#6e4628');for(const y of[3,11,19]){p(1,y,14,1,'#a87240');const cl=y===3?'#c8302a':y===11?'#a8a8b0':'#e8a040';for(let i=3;i<13;i+=3){p(i,y+1,2,5,cl);p(i,y+1,2,1,shade(cl,.3))}}p(0,25,16,1,'#3a2214')}
 return OBJC[id]={c:outline(c),ox:-1,oy:-B-1}}}
