'use strict';
// ================= VÀO NHÀ TRONG LÀNG =================
// Tạp hóa, lò rèn, đình và nhà dân đều vào được. Người trong làng ở đúng chỗ theo giờ: Bà Tư đứng quầy, Chú Ba bên đe...
const ROOMS={
 shop:{w:12,h:8,door:5,win:[2,9],fl:'h5',open:[8,17],seats:[[2.5,3.8],[7.5,5.8],[8.6,4.8]],
  o:[['kehang',1,2],['kehang',2,2],['kehang',3,2],['kehang',8,2],['kehang',9,2],['kehang',10,2],['quaygo',1,4],['quaygo',2,4],['quaygo',3,4],['quaygo',4,4],['baogao',10,5],['baogao',10,6],['baogao',9,6]]},
 smith:{w:12,h:8,door:5,win:[9],fl:'h9',open:[9,16],seats:[[5.5,4.8]],
  o:[['lorenlua',2,2],['lorenlua',3,2],['deban',4,4],['giadc',8,2],['giadc',9,2],['chumnuoc',10,2],['baogao',1,6]]},
 dinh:{w:16,h:9,door:7,win:[2,13],fl:'h8',seats:[[6.5,4.8],[9.5,5.8]],
  o:[['banthodinh',7,2],['banthodinh',8,2],['trongdinh',2,2],['trongdinh',13,2],['cotdo',4,4],['cotdo',11,4],['cotdo',4,7],['cotdo',11,7]]},
 home:{w:10,h:8,door:4,win:[2,7],fl:'h5',open:[7,21],seats:[[4.5,4.8]],
  o:[['giuong',1,2],['kehang',3,2],['banthoba',5,2],['bepcui',8,2],['ban',6,5],['ghe',7,5],['chumnuoc',1,6]]}};
const PLACE_ROOM={quay:'shop',nhaBaTu:'shop',loRen:'smith',trongDinh:'dinh',nhaChuBa:'nhaChuBa',nhaUtMay:'nhaUtMay',nhaAnhKhoa:'nhaAnhKhoa'};
const RSOLID={kehang:1,quaygo:1,baogao:1,lorenlua:1,deban:1,giadc:1,banthodinh:1,trongdinh:1,cotdo:1};Object.assign(SOLID_OBJ,RSOLID);
const roomDef=id=>ROOMS[id]||ROOMS.home;
function genRoom(id){const R=roomDef(id),m=mkMap('r_'+id,R.w,R.h);m.indoor=1;m.inner=1;m.room=id;m.farmable=()=>false;m.exits=[];m.places={};
 m.t.fill(R.fl);for(let x=0;x<R.w;x++){m.set(x,0,R.win.includes(x)?'h4':'h1');m.set(x,1,'h2');m.set(x,R.h-1,'hb')}
 for(let y=0;y<R.h;y++){m.set(0,y,y<2?'h1':'hl');m.set(R.w-1,y,y<2?'h1':'hr')}m.set(R.door,R.h-1,'h7');m.set(R.door+1,R.h-1,'h7');
 if(R===ROOMS.home)rect(m,3,4,5,5,'h6');for(const[k,x,y]of R.o)m.obj[key(x,y)]={k,fx:1};return m}
function roomOfSpot(sp){if(sp.k==='shop')return'shop';if(sp.k==='smith')return'smith';if(sp.k==='dinh')return'dinh';
 if(sp.k==='home'){const P=G.maps.lang.places;for(const pl of['nhaChuBa','nhaUtMay','nhaAnhKhoa'])if(P[pl][0]===sp.x&&P[pl][1]===sp.y)return pl}return null}
function roomMap(id){const k='r_'+id;if(!G.maps[k])G.maps[k]=genRoom(id);return G.maps[k]}
function roomOwner(id){for(const k in NPCS)if(NPCS[k].sched.some(s=>s[1]===id))return k;return null}
function enterRoom(id,sp){const R=roomDef(id);roomMap(id);G.roomFrom=[sp.x,sp.y];goMap('r_'+id,R.door+1,R.h-1.35);S.dir=1;sfx('pick')}
function leaveRoom(){const L=G.maps.lang,id=curMap().room;const sp=L.spots.find(s=>roomOfSpot(s)===id);goMap('lang',(sp?sp.x:20)+.5,(sp?sp.y:14)+.75);S.dir=0;initNpcs()}

const baseSpot=useSpot;
{const f=useSpot;useSpot=function(sp){if(S.map!=='lang')return f(sp);const id=roomOfSpot(sp);if(!id)return f(sp);const R=roomDef(id),h=hour();
 if(id==='shop'||id==='smith'){if(h<R.open[0]||h>=R.open[1])return f(sp);return enterRoom(id,sp)}
 if(id==='dinh')return enterRoom(id,sp);
 const own=roomOwner(id),n=own&&G.npc[own];if(!n||n.map&&!n.rm||npcPlace(own)!==id||h<R.open[0]||h>=R.open[1]){toast('Cửa khóa. Chủ nhà đi vắng hoặc đã ngủ.');return}
 return enterRoom(id,sp)}}
{const f=update;update=function(dt){f(dt);if(mode!=='play'||G.pause||!S)return;G.doorT=Math.max(0,(G.doorT||0)-dt);
 if(S.map==='lang'&&G.moving&&S.dir===1&&!G.doorT){const sp=G.maps.lang.spots.find(s=>roomOfSpot(s)&&Math.floor(S.px)===s.x&&S.py<s.y+.42);if(sp){G.doorT=1.2;useSpot(sp)}}
 else if(S.map.startsWith('r_')&&S.py>curMap().h-.62)leaveRoom()}}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){for(const k in G.maps)if(k.startsWith('r_'))delete G.maps[k];const r=f.apply(this,a);
 if(S&&r!==false&&S.map&&S.map.startsWith('r_')){S.map='lang';S.px=20.5;S.py=14.5}return r}});

// người làng vào trong nhà khi đã tới nơi
{const f=npcU;npcU=function(dt){for(const k in G.npc){const n=G.npc[k];if(n.rm){delete n.map;n.x=n.lx;n.y=n.ly;n.hid=n.lh;n.rm=null}}
 f(dt);const used={};
 for(const k in G.npc){const n=G.npc[k];if(n.map)continue;const id=PLACE_ROOM[n.pl];if(!id)continue;if(n.path&&n.path.length){if(S.map==='lang')continue;n.path=null}
  const R=roomDef(id),i=used[id]=(used[id]||0),seat=R.seats[i%R.seats.length];used[id]++;
  n.lx=n.x;n.ly=n.y;n.lh=n.hid;n.rm=id;n.map='r_'+id;n.x=seat[0];n.y=seat[1];n.hid=false;if(!n.talking)n.dir=0;n.walk=0}}}

// chạm đồ trong nhà người ta
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const m=curMap();if(!m||!m.room)return f();const[tx,ty]=frontTile(),o=m.obj[key(tx,ty)];if(!o)return f();const it=selItem();
 const gift=it&&ITEMS[it.id]&&!['tool','weapon'].includes(ITEMS[it.id].t);
 if(o.k==='quaygo'){if(gift&&npcNear(tx+.5,ty+.6-1))return f();return baseSpot({k:'shop'})}
 if(o.k==='kehang'&&m.room==='shop')return baseSpot({k:'shop'});
 if(o.k==='deban'||o.k==='lorenlua')return baseSpot({k:'smith'});
 if(o.k==='banthodinh')return baseSpot({k:'dinh'});
 if(o.k==='trongdinh'){sfx('rock');G.shake=.12;toast('Tùng... tùng...');return}
 if(o.k==='banthoba'){toast('Bàn thờ gia tiên, nhang khói ấm cúng.');return}
 if(o.k==='giuong'||o.k==='bepcui'||o.k==='chumnuoc'||o.k==='baogao'||o.k==='kehang'||o.k==='giadc'){toast('Đồ nhà người ta, đừng đụng nha.');return}
 return f()}}
{const f=useItem;useItem=function(it,m,tx,ty,o){if(m.room){const I=ITEMS[it.id];if(I&&(['tool','weapon','seed','place'].includes(I.t)||PLACE_OBJ[it.id])){toast('Nhà người ta mà.');return}}return f(it,m,tx,ty,o)}}

// ---------- hình vẽ ----------
{const f=buildTiles;buildTiles=function(season){const was=ART_SEASON;f(season);if(was===season&&TILES.h8)return;
 const mk=(k,fn,n=1)=>{TILES[k]=[];for(let v=0;v<n;v++){const[c,x]=mkCv(16,16);fn(x,rng(v*61+k.charCodeAt(1)*11),v);TILES[k].push(c)}};
 mk('h8',(x,r,v)=>{for(let j=0;j<2;j++)for(let i=0;i<2;i++){const c=['#b8583a','#c0643e','#ac5034'][(i+j+v)%3];P(x,i*8,j*8,8,8,c);P(x,i*8,j*8,8,1,shade(c,.18));P(x,i*8,j*8+7,8,1,shade(c,-.3));P(x,i*8+7,j*8,1,8,shade(c,-.3))}},3);
 mk('h9',(x,r,v)=>{P(x,0,0,16,16,'#7a746c');for(let i=0;i<5;i++){const a=r()*12|0,b=r()*12|0;P(x,a,b,4+(r()*3|0),3,'#8a847a');P(x,a,b+3,4,1,'#5e5852')}for(let i=0;i<10;i++)P(x,r()*16|0,r()*16|0,1,1,'#625c56')},3)}}
{const f=objSprite;objSprite=function(k,v=0){if(!RSOLID[k])return f(k,v);const id='rm|'+k;if(OBJC[id])return OBJC[id];
 const H={kehang:28,quaygo:20,baogao:16,lorenlua:28,deban:16,giadc:26,banthodinh:30,trongdinh:22,cotdo:36}[k];const[c,x]=mkCv(16,H);const p=(a,b,w,h,cl)=>P(x,a,b,w,h,cl);const B=H-16;
 if(k==='kehang'){p(0,0,16,H,'#6e4628');p(1,1,14,H-2,'#4a2c18');for(const y of[1,9,17]){p(1,y+7,14,2,'#a87240');p(1,y+7,14,1,'#c89058')}
  const G2=[['#e8c040','#c8202a','#3a82c8'],['#4aa83a','#e8e0d0','#e85a2a'],['#8a5a32','#f0c020','#6ac04a']];[1,9,17].forEach((y,j)=>{for(let i=0;i<3;i++){const cl=G2[j][i];p(2+i*5,y+2,3,5,cl);p(2+i*5,y+2,3,1,shade(cl,.3));p(3+i*5,y+1,1,1,'#2a1a10')}});p(0,H-2,16,2,'#3a2214')}
 else if(k==='quaygo'){p(0,4,16,5,'#c89058');p(0,4,16,1,'#e8b880');p(0,9,16,11,'#8a5a32');for(let i=2;i<16;i+=5)p(i,10,1,9,'#6e4628');p(0,19,16,1,'#3a2214');if(v%2===0){p(3,1,4,4,'#e8e0d0');p(4,2,2,2,'#f0c020')}else{p(9,2,5,3,'#4aa83a');p(10,1,3,1,'#6ac04a')}}
 else if(k==='baogao'){p(3,3,10,12,'#d8c8a0');p(2,6,12,8,'#e8d8b0');p(5,2,6,2,'#b8a880');p(6,1,4,1,'#8a7a5a');p(4,9,8,1,'#b8a880');p(6,11,4,2,'#c8202a')}
 else if(k==='lorenlua'){p(0,4,16,24,'#8a4a32');for(let y=6;y<28;y+=4)for(let i=((y/4)%2)*4;i<16;i+=8)p(i,y,1,4,'#5a2a1a');for(let y=6;y<28;y+=4)p(0,y,16,1,'#5a2a1a');p(3,0,10,5,'#4a4a52');p(3,0,10,1,'#6a6a72');
  p(3,14,10,9,'#2a1410');const fl=['#e8602a','#ffd23f','#ff9a2a'];p(4,17,8,6,fl[0]);p(5,18,6,4,fl[2]);p(6,19,4,3,fl[1]);p(0,27,16,1,'#3a1a10')}
 else if(k==='deban'){p(2,4,12,4,'#4a4a52');p(0,4,4,2,'#4a4a52');p(2,4,12,1,'#8a8a92');p(5,8,6,3,'#3a3a42');p(3,11,10,4,'#6e4628');p(3,11,10,1,'#8a5a32')}
 else if(k==='giadc'){p(0,2,16,3,'#6e4628');p(0,2,16,1,'#8a5a32');p(2,5,1,14,'#6e4628');p(2,18,4,3,'#a8a8b0');p(7,5,1,12,'#6e4628');p(5,16,5,2,'#a8a8b0');p(5,16,2,4,'#a8a8b0');p(12,5,1,16,'#6e4628');p(11,19,4,4,'#c8c8d0');p(11,19,4,1,'#ffffff')}
 else if(k==='banthodinh'){p(0,16,16,14,'#8a1a12');p(0,16,16,2,'#e8b040');p(0,20,16,1,'#c89030');for(let i=2;i<16;i+=6)p(i,22,3,6,'#6a140c');p(0,29,16,1,'#3a0a06');
  p(3,4,10,12,'#c8902a');p(4,5,8,10,'#8a1a12');p(5,6,6,8,'#e8b040');p(6,8,4,5,'#c8202a');p(7,9,2,2,'#ffd23f');p(1,12,2,4,'#e8b040');p(13,12,2,4,'#e8b040');p(2,10,1,2,'#ff9a2a');p(13,10,1,2,'#ff9a2a')}
 else if(k==='trongdinh'){p(3,2,10,4,'#e8d8b0');p(3,2,10,1,'#f8ecd0');p(2,5,12,10,'#a8402a');p(2,5,12,1,'#c86040');p(2,8,12,1,'#e8b040');p(2,12,12,1,'#e8b040');p(4,15,2,7,'#6e4628');p(10,15,2,7,'#6e4628')}
 else if(k==='cotdo'){p(0,30,16,6,'#7a746c');p(0,30,16,1,'#9a948c');p(4,0,8,31,'#b8201a');p(4,0,2,31,'#d8402a');p(10,0,2,31,'#8a140e');p(3,0,10,3,'#e8b040')}
 return OBJC[id]={c:outline(c),ox:-1,oy:-B-1}}}
