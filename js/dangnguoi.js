'use strict';
// ================= NHIỀU DÁNG NGƯỜI: thêm chi tiết ngoại hình cho người qua đường =================
// cap (màu mũ lưỡi trai), glass, must (ria), bald (hói), pony (đuôi ngựa), apron (màu tạp dề), stripe (áo sọc),
// skirt (màu váy), scarf (khăn rằn), bag (màu túi đeo chéo), towel (khăn vắt vai). kid: trẻ con (có sẵn).
{const f=personRaw;personRaw=function(L,dir,fr,act){const c=f(L,dir,fr,act);
 if(!L||!(L.cap||L.glass||L.must||L.bald||L.pony||L.apron||L.stripe||L.skirt||L.scarf||L.bag||L.towel)||L.out)return c;
 const x=c.getContext('2d'),side=dir>=2,front=dir===0,back=dir===1,hd=shade(L.hair,-.35),sk=L.skin;
 if(L.skirt){const s=L.skirt;if(side){P(x,5,21,8,4,s);P(x,5,21,8,1,shade(s,.2))}else{P(x,3,21,12,4,s);P(x,3,21,12,1,shade(s,.2));P(x,3,24,12,1,shade(s,-.25))}}
 if(L.stripe){for(const y of[15,17,19])P(x,4,y,10,1,'#f4f4f4');if(front){P(x,7,14,4,1,'#2a4a8a')}}
 if(L.apron){const a=L.apron;if(front){P(x,5,15,8,8,a);P(x,5,15,8,1,shade(a,.2));P(x,6,14,1,1,a);P(x,11,14,1,1,a)}else if(side)P(x,4,15,3,7,a);else P(x,4,18,10,1,a)}
 if(L.scarf){P(x,4,13,10,2,'#2a2a2a');for(let i=0;i<5;i++)px(x,5+i*2,13+(i%2),'#e8e8e8');if(front)P(x,10,15,2,3,'#2a2a2a')}
 if(L.towel&&!back){const X=side?9:12;P(x,X,13,3,6,'#f4f4f4');P(x,X,13,1,6,'#d8d8d8')}
 if(L.bag){const b=L.bag;if(front){for(let i=0;i<7;i++)P(x,5+i,14+i,1,1,shade(b,-.2));P(x,10,20,4,3,b);P(x,10,20,4,1,shade(b,.25))}else if(side){P(x,5,19,4,3,b)}else for(let i=0;i<7;i++)P(x,12-i,14+i,1,1,shade(b,-.2))}
 if(L.bald){if(back)P(x,4,0,10,4,shade(sk,.05));else P(x,4,0,10,3,shade(sk,.05));P(x,5,0,4,1,shade(sk,.2))}
 if(L.pony){if(back){P(x,7,5,4,8,L.hair);P(x,7,5,4,1,'#c83a4a')}else if(side){P(x,14,4,3,7,L.hair);P(x,14,4,3,1,'#c83a4a')}else{P(x,15,4,2,5,hd)}}
 if(L.cap){const k=L.cap,kd=shade(k,-.3);if(back){P(x,2,0,14,5,k);P(x,2,4,14,1,kd)}else if(side){P(x,3,0,13,4,k);P(x,3,3,13,1,kd);P(x,0,4,6,1,kd)}else{P(x,2,0,14,4,k);P(x,2,0,14,1,shade(k,.25));P(x,3,4,12,2,kd)}}
 if(L.glass){if(front){P(x,4,7,4,1,'#1a1a1a');P(x,10,7,4,1,'#1a1a1a');P(x,4,10,4,1,'#1a1a1a');P(x,10,10,4,1,'#1a1a1a');P(x,4,7,1,4,'#1a1a1a');P(x,7,7,1,4,'#1a1a1a');P(x,10,7,1,4,'#1a1a1a');P(x,13,7,1,4,'#1a1a1a');P(x,8,8,2,1,'#1a1a1a')}else if(side){P(x,2,7,5,1,'#1a1a1a');P(x,2,10,5,1,'#1a1a1a');P(x,2,7,1,4,'#1a1a1a');P(x,6,7,1,4,'#1a1a1a');P(x,7,8,6,1,'#1a1a1a')}}
 if(L.must&&!back){if(front)P(x,6,10,6,1,hd);else P(x,2,10,4,1,hd)}
 return c}}
// ---- phối dáng người
const DN_HAIR=['#1a1410','#2a1a12','#4a2a1a','#6a4a2a','#8a5a3a','#3a2a2a'],DN_OLD=['#d8d0c0','#b8b0a8','#e8e4dc'],DN_SKIN=['#f0c8a0','#e8b896','#c89068','#b8845a','#8a5a3a','#f4d4b4'];
const DN_COL=['#c83a3a','#3a6ac8','#3a9a5a','#e8a030','#8a4ac8','#2a8a9a','#e86a8a','#5a5a5a','#f0f0f0','#c8b060'];
function dnStyle(L,job,r){const n=(job||'').toLowerCase(),pick=a=>a[r()*a.length|0];const isF=!!L.long||/cô |bà |chị |cô$|^cô|^bà|^chị/.test(n);
 if(isF){L.long=1;const v=r();if(v<.25){L.pony=1;L.long=0}else if(v<.4){L.bun=1;L.long=0}}
 if(/cảnh sát/.test(n)){L.cap='#2a3a6a';L.hat=0}
 else if(/đầu bếp/.test(n)){L.cap='#f4f4f4';L.apron='#f4f4f4'}
 else if(/thủy thủ/.test(n)){L.stripe=1;L.cap='#f4f4f4';L.shirt='#2a4a8a'}
 else if(/thuyền trưởng/.test(n)){L.cap='#1a2a4a';L.beard=1;L.hair=pick(DN_OLD);L.hat=0}
 else if(/ông|bác/.test(n)){L.hair=pick(DN_OLD);if(r()<.5)L.bald=1;if(r()<.6)L.must=1;if(r()<.4)L.glass=1}
 else if(/bà /.test(n)||n.startsWith('bà')){L.hair=pick(DN_OLD);L.bun=1;L.long=0;L.pony=0}
 else if(/cô giáo|kỹ sư|thư ký|ngân hàng/.test(n)){if(r()<.7)L.glass=1;if(isF)L.skirt=pick(['#2a2a3a','#5a3a5a','#3a4a6a'])}
 else if(/sinh viên|du khách|giao báo|bán báo/.test(n)){L.bag=pick(DN_COL);if(r()<.6)L.cap=pick(DN_COL);if(r()<.3)L.glass=1}
 else if(/ngư dân|vá lưới|người câu/.test(n)){if(r()<.5)L.scarf=1;else L.hat=1}
 else if(/khuân vác|thợ/.test(n)){L.towel=1;if(r()<.4)L.cap=pick(['#e8c030','#c85a2a'])}
 else if(/bán cá|bán bánh|bán nước|bán vé/.test(n)){L.apron=pick(['#4a7aa8','#c84a4a','#5a9a4a']);if(r()<.4)L.hat=1}
 else{if(r()<.25)L.cap=pick(DN_COL);if(r()<.2)L.glass=1;if(r()<.2)L.bag=pick(DN_COL);if(!isF&&r()<.15)L.must=1;if(isF&&r()<.3)L.skirt=pick(DN_COL)}
 if(L.hat&&L.cap)L.hat=0;return L}
// ---- áp vào người đi phố và người ở Cảng
const DN_KIDS=[['Bé Na','#e86a8a','Anh chơi đuổi bắt với em không?'],['Thằng Tèo','#e8a030','Em đi lượm vỏ ốc ngoài bãi.'],['Bé Bông','#8a4ac8','Mẹ em bán cá trong chợ đó.'],['Cu Tí','#3a9a5a','Lớn lên em làm thuyền trưởng!']];
{const f=phoNpcInit;phoNpcInit=function(){const had=G.phoN&&G.phoN.length;f();if(had||!G.phoN)return;const r=rng(4242);
 for(const q of G.phoN){q.look.skin=DN_SKIN[r()*DN_SKIN.length|0];q.look.hair=DN_HAIR[r()*DN_HAIR.length|0];dnStyle(q.look,q.job[0],r)}}}
{const f=cgNpcInit;cgNpcInit=function(){const was=G.cgN;f();if(!G.cgN||G.cgN===was||G.cgN.dn)return;const r=rng(5353),m=G.maps.cang;
 for(const q of G.cgN){q.look.skin=DN_SKIN[r()*DN_SKIN.length|0];if(!q.fix)q.look.hair=DN_HAIR[r()*DN_HAIR.length|0];dnStyle(q.look,q.job[0],r)}
 DN_KIDS.forEach((k,i)=>{const p=m.road[r()*m.road.length|0];G.cgN.push({i:200+i,x:p[0]+.5,y:p[1]+.6,dir:0,walk:0,path:null,t:r()*3,job:[k[0],k[1],k[2]],kid:1,
  look:{skin:DN_SKIN[r()*DN_SKIN.length|0],hair:DN_HAIR[r()*3|0],shirt:k[1],pants:['#3a4a6a','#c8b060','#2a2a3a'][i%3],kid:1,long:i%2?0:1,pony:i===2?1:0,cap:i===3?'#c83a3a':0},say:'',sayT:0})});
 G.cgN.dn=1}}
// ---- nhân vật chính ở Làng: thêm chi tiết hợp nghề, giữ dáng cũ
if(typeof NPCS!=='undefined'){const A=(k,o)=>{if(NPCS[k]&&NPCS[k].look)Object.assign(NPCS[k].look,o)};
 A('batu',{apron:'#e8e0d0'});A('chuba',{apron:'#5a3a24',towel:1});A('utmay',{bag:'#c8783a'});A('cudo',{glass:1})}
// ---- dân làng đi lại
const LG_JOB=[['Bác nông dân','#6a8a3a','Mưa thuận gió hòa, năm nay lúa trúng.'],['Cô bán chè','#e86a8a','Chè đậu xanh nước cốt dừa nè con.'],['Chú xe ôm','#3a5a8a','Lên Phố hả? Đi xe buýt cho rẻ.'],
 ['Bà bán xôi','#c8783a','Xôi gấc nóng hổi, ăn cho chắc bụng.'],['Thầy giáo làng','#f0f0f0','Học đi đôi với hành nghe con.'],['Anh bưu tá','#2a6a4a','Thư từ Phố gửi về nè, ký nhận giùm.'],
 ['Chị hái rau','#5a9a4a','Rau muống bờ ao non mướt luôn.'],['Ông câu cá','#8a7a5a','Câu cá là tập tính nhẫn nại đó.'],['Anh thợ hồ','#c8a060','Đình làng sắp sửa lại mái ngói.'],
 ['Cô thợ may','#9a4ac8','Tết này may áo mới cho cả nhà.'],['Bé Bin','#3a8ae8','Em đi thả diều ngoài đồng.',1],['Bé Su','#f0a040','Bé Tí là bạn thân của em đó!',1]];
function lgNpcInit(){const m=G.maps&&G.maps.lang;if(!m||G.lgN&&G.lgN.m===m)return;const r=rng(6161),road=[];
 for(let y=1;y<m.h-1;y++)for(let x=1;x<m.w-1;x++)if(['P','D'].includes(m.get(x,y))&&!solidAt(m,x,y))road.push([x,y]);m.lgRoad=road;if(!road.length)return;
 G.lgN=LG_JOB.map((j,i)=>{const p=road[r()*road.length|0],L={skin:DN_SKIN[r()*DN_SKIN.length|0],hair:DN_HAIR[r()*DN_HAIR.length|0],shirt:j[1],pants:PANTS[r()*5|0],hat:0,long:0,kid:j[3]?1:0};
  dnStyle(L,j[0],r);if(/nông dân|hái rau|câu cá/.test(j[0])&&!L.cap)L.hat=1;return{i,x:p[0]+.5,y:p[1]+.6,dir:0,walk:0,path:null,t:r()*3,job:j,look:L,say:'',sayT:0}});G.lgN.m=m}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);G.lgN=null;return r}});
{const f=update;update=function(dt){f(dt);try{if(mode!=='play'||!S||S.map!=='lang')return;if(!G.lgN)lgNpcInit();if(!G.lgN)return;const m=G.maps.lang,h=hour(),n=h<6||h>=21?0:h<7||h>=19?5:99;
 G.lgN.forEach((q,i)=>{q.off=i>=n;if(q.off)return;if(q.sayT>0)q.sayT-=dt;if(nsMove(q,i,m,m.lgRoad,q.look.kid?1.9:1.4,dt,6161,G.lgN.length))return;if(q.stop>0){q.stop-=dt;q.walk=0;return}
  if(!q.path||!q.path.length){q.t-=dt;q.walk=0;if(q.t>0)return;const p=m.lgRoad[Math.random()*m.lgRoad.length|0];q.path=bfs(m,Math.floor(q.x),Math.floor(q.y),p[0],p[1])||[];q.t=1.5+Math.random()*5;if(q.path.length>50)q.path=q.path.slice(0,50);return}
  const[nx,ny]=q.path[0],tx=nx+.5,ty=ny+.6,dx=tx-q.x,dy=ty-q.y,d=Math.hypot(dx,dy),sp=(q.look.kid?1.9:1.4)*dt;if(d<=sp){q.x=tx;q.y=ty;q.path.shift();if(q.path.length){const[ux,uy]=q.path[0],ex=ux+.5-q.x,ey=uy+.6-q.y,el=Math.hypot(ex,ey)||1,r=Math.min(sp-d,el);q.x+=ex/el*r;q.y+=ey/el*r}}else{q.x+=dx/d*sp;q.y+=dy/d*sp}
  q.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);q.walk+=dt*1.15})}catch(e){}}}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);try{if(m.id!=='lang'||!G.lgN)return;for(const q of G.lgN){if(q.off)continue;D.push([q.y,9,c=>{drawPerson(c,q.x*16,q.y*16,q.look,q.dir,q.walk,0);if(q.sayT>0)phoBubble(c,q.x*16,q.y*16-(q.look.kid?24:30),q.say)}])}}catch(e){}}}
function lgNear(){if(S.map!=='lang'||!G.lgN)return null;const[dx,dy]=DIRV[S.dir],fx=S.px+dx*.7,fy=S.py+dy*.7;let b=null,bd=.9;for(const q of G.lgN){if(q.off)continue;const d=Math.hypot(q.x-fx,q.y-fy);if(d<bd){bd=d;b=q}}return b}
{const f=act;act=function(){if(G.fish||G.pause||G.place||mode!=='play')return f.apply(this,arguments);const q=lgNear();
 if(q){q.say=q.job[0]+': '+q.job[2];q.sayT=3.5;q.stop=3;q.dir=Math.abs(S.px-q.x)>Math.abs(S.py-q.y)?(S.px<q.x?2:3):(S.py<q.y?1:0);sfx('pick');return}return f.apply(this,arguments)}}
