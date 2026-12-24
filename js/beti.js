'use strict';
// ================= BÉ TÍ & GẤU MUN =================
// Bé Tí: cô bé nghịch ngợm sống trong chòi gỗ ở góc tây bắc làng, cạnh rừng.
// Gấu Mun: con gấu núi to xác, hiền khô, bé Tí nuôi từ hồi nó lạc mẹ. Bé đi đâu gấu lẽo đẽo theo đó.
// Mỗi ngày bé thèm một món; cho đúng món thì được quà từ Gấu Mun. Thân rồi thì Gấu Mun tự tặng mật ong.
// Thỉnh thoảng bé lẻn vào vườn hái trộm một quả chín, sáng ra Gấu Mun mang mật ong tới xin lỗi.
const CHOI={x:2,y:5,w:3,door:[3,6],seat:[5.6,7.7]};
const BT_WANT=['mattong','xoi','dautay','bap','khoailang','trung','sua','mamxoi','sim','che','nammoi'];
const btWant=()=>BT_WANT[(S.days*7+3)%BT_WANT.length];
function btS(){S.beti=S.beti||{wd:-1,gau:-1,n:0,g:0,tr:0};return S.beti}

NPCS.beti={n:'Bé Tí',role:'Cô bé bìa rừng',look:{skin:'#f0c8a0',hair:'#4a2a18',shirt:'#e8504a',pants:'#f0c040',long:1,kid:1},
 sched:[[7,'sanChoi'],[9,'kvcTi'],[12,'quayTi'],[15,'bauTi'],[18,'sanChoi'],[20,'trongChoi']],
 love:['mattong','dautay','xoi'],like:['bap','khoailang','mamxoi','sim','che','sua'],hate:['da','co','ot','dep'],
 lines:['Gấu Mun hổng có dữ đâu. Ảnh chỉ dữ với hũ mật ong thôi.','Tui năm tuổi rưỡi rồi đó nha, đừng có kêu tui con nít.','Hôm qua tui với Gấu Mun leo cây hái trái, cây gãy cái rắc. Hổng ai thấy hết.','Bà Tư nói tui lanh chanh. Tui hổng lanh chanh, tui lanh lẹ!','Gấu Mun ngáy to lắm, cả cái chòi rung rinh luôn.','Ủa vườn của bạn có trái chín chưa? Hỏi chơi thôi à nha.'],
 ev:{2:['Bé Tí kéo tay bạn ra sau chòi, chỉ một gốc cây cháy đen.','"Hồi đó trời mưa to, sét đánh cây này. Tui gặp Gấu Mun nằm co ở đây, nhỏ xíu à, ướt nhẹp."','"Tui đem ảnh về nuôi. Giờ ảnh bự hơn cái chòi luôn rồi."'],
  4:['Bé Tí chìa ra một gói lá chuối buộc dây.','"Xôi của tui nè. Tui chia bạn phân nửa. Phân nửa lớn đó!"'],
  6:['Gấu Mun nằm phịch xuống trước mặt bạn.','Bé Tí cười khúc khích: "Ảnh cho bạn cưỡi một vòng đó. Ảnh chỉ cho người ảnh thương thôi."','Bạn ngồi lên lưng Gấu Mun đi một vòng quanh chòi. Lông ảnh ấm và thơm mùi cỏ.'],
  8:['"Bạn ơi, tui kể bí mật nè."','"Tui hái trộm trái bên vườn bạn mấy lần rồi. Gấu Mun la tui quá trời."','"Tui hứa bớt hái. Bớt thôi nha, hổng phải thôi luôn."'],
  10:['Bé Tí và Gấu Mun đứng trước chòi, tay bé cầm một hũ sành nặng trịch.','"Mật ong rừng sâu đó. Gấu Mun đi ba ngày mới lấy được."','"Bạn là bạn thân nhất của tui với Gấu Mun. Chỉ có hai người thôi đó!"']},
 evr:{4:['xoi',2],6:['mattong',2],10:['mattong',6]}};
GOALS.push({k:'beti',n:'Cho Bé Tí đúng món bé thèm',t:s=>s.beti&&s.beti.n>=1},{k:'gaumun',n:'Được Gấu Mun tặng quà',t:s=>s.beti&&s.beti.g>=1});
// bản lưu cũ chưa có Bé Tí
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S){S.rel=S.rel||{};if(!S.rel.beti)S.rel.beti={pts:0,met:0,talk:-1,gift:-1,ev:[],known:[]};btS();try{initNpcs()}catch(e){}}return r}});

// ---- bản đồ làng: chòi gỗ + chỗ đứng
{const f=genLang;genLang=function(){const m=f();
 Object.assign(m.places,{sanChoi:LP([4,8]),kvcTi:LP([27,22]),quayTi:LP([11,13]),bauTi:LP([36,22]),trongChoi:[CHOI.door[0],CHOI.door[1],1]});
 for(let a=CHOI.x-1;a<CHOI.x+CHOI.w+3;a++)for(let b=CHOI.y-1;b<CHOI.y+6;b++){const k=key(a,b);if(m.get(a,b)==='T')m.set(a,b,'G');delete m.deco[k];delete m.obj[k]}
 for(let a=CHOI.x;a<CHOI.x+CHOI.w;a++)for(let b=CHOI.y;b<CHOI.y+2;b++)m.solidB.add(key(a,b));
 m.spots.push({x:CHOI.door[0],y:CHOI.door[1],k:'choigau'});return m}}
{const f=useSpot;useSpot=function(sp){if(sp.k!=='choigau')return f(sp);const n=G.npc&&G.npc.beti,h=hour();
 if(n&&n.hid&&n.pl==='trongChoi'){if(h>=20||h<7)return toast('Trong chòi có tiếng ngáy khò khò. Bé Tí với Gấu Mun ngủ rồi.');return toast('Bé Tí hé cửa: "Tui đang bận, lát ra chơi!"')}
 toast('Chòi của Bé Tí và Gấu Mun. Cửa khép hờ, mùi mật ong thơm lừng.')}}

// ---- Bé Tí nhỏ hơn người lớn, tóc buộc nơ đỏ
{const f=drawPerson;drawPerson=function(x,X,Y,L,dir,walk,act){if(!L||!L.kid)return f(x,X,Y,L,dir,walk,act);x.save();x.translate(Math.round(X),Math.round(Y));x.scale(.78,.78);f(x,0,0,L,dir,walk,act);
 if(dir!==1){x.fillStyle='#e8203a';x.fillRect(-8,-30,3,3);x.fillRect(5,-30,3,3);x.fillStyle='#ff6a7a';x.fillRect(-7,-30,1,1);x.fillRect(6,-30,1,1)}else{x.fillStyle='#e8203a';x.fillRect(-2,-31,4,3)}x.restore()}}

// ---- Gấu Mun
const GAUC={};
function gauCv(side,fr){const id=side+'|'+fr;if(GAUC[id])return GAUC[id];let c,x;const B='#6a4228',Bd='#4e2e18',Bl='#8a5a36',Mz='#c8a070',K='#1a100a';
 if(!side){[c,x]=mkCv(24,24);// ngồi, nhìn thẳng
  P(x,3,10,18,13,B);P(x,4,22,6,2,Bd);P(x,14,22,6,2,Bd);P(x,7,13,10,9,'#a87a50');P(x,1,13,4,7,Bd);P(x,19,13,4,7,Bd);
  P(x,5,1,14,11,B);P(x,4,0,4,4,B);P(x,16,0,4,4,B);P(x,5,1,2,2,Bl);P(x,17,1,2,2,Bl);P(x,6,3,12,2,Bl);
  P(x,8,6,8,5,Mz);P(x,10,6,4,2,K);P(x,11,9,2,1,'#5a2a14');P(x,7,4,2,2,K);P(x,15,4,2,2,K);px(x,7,4,'#ffffff');px(x,15,4,'#ffffff');
  if(fr)P(x,10,9,4,2,'#d85a5a')}
 else{[c,x]=mkCv(28,20);const l=fr%2;// đi ngang, mặt quay trái
  P(x,6,5,20,10,B);P(x,7,5,18,2,Bl);P(x,22,4,4,5,B);
  P(x,7,14,4,5-l,Bd);P(x,12,14,4,4+l,Bd);P(x,18,14,4,5-l,Bd);P(x,23,14,3,4+l,Bd);
  P(x,0,4,9,9,B);P(x,1,1,3,4,B);P(x,6,1,3,4,B);P(x,2,2,1,1,Bl);P(x,0,8,4,4,Mz);P(x,0,8,2,2,K);P(x,4,6,2,2,K);px(x,4,6,'#ffffff')}
 return GAUC[id]=outline(c)}
const GAU={x:CHOI.seat[0],y:CHOI.seat[1],dir:0,walk:0,path:null,tick:0,map:'lang'};
function gauGoal(){const n=G.npc&&G.npc.beti;if(n&&!n.hid&&n.pl!=='trongChoi'){const m=G.maps.lang;for(const[dx,dy]of[[n.x<LX(20)?1.8:-1.8,.05],[1.3,1.2],[-1.3,1.2],[0,1.4],[n.x<LX(20)?-1.8:1.8,.05]]){const gx=n.x+dx,gy=n.y+dy;if(!solidAt(m,Math.floor(gx),Math.floor(gy))&&!solidAt(m,Math.floor(gx+.6),Math.floor(gy))&&!solidAt(m,Math.floor(gx-.6),Math.floor(gy)))return[gx,gy]}return[n.x,n.y+1]};return CHOI.seat}
function gauU(dt){if(!G.maps.lang)return;const m=G.maps.lang,[gx,gy]=gauGoal(),d=Math.hypot(gx-GAU.x,gy-GAU.y);
 if(S.map!=='lang'){GAU.x=gx;GAU.y=gy;GAU.walk=0;GAU.path=null;return}
 if(d<.6){GAU.walk=0;GAU.path=null;GAU.side=0;return}
 GAU.tick-=dt;if(GAU.tick<=0||!GAU.path){GAU.tick=1;GAU.path=bfs(m,Math.floor(GAU.x),Math.floor(GAU.y),Math.floor(gx),Math.floor(gy))||[]}
 let tx=gx,ty=gy;if(GAU.path.length){tx=GAU.path[0][0]+.5;ty=GAU.path[0][1]+.7}
 const dx=tx-GAU.x,dy=ty-GAU.y,l=Math.hypot(dx,dy),sp=(d>6?3.4:2.1)*dt;
 if(l<=sp){GAU.x=tx;GAU.y=ty;if(GAU.path.length)GAU.path.shift()}else{GAU.x+=dx/l*sp;GAU.y+=dy/l*sp}
 GAU.walk+=dt;GAU.side=Math.abs(dx)>=Math.abs(dy)*.6?(dx<0?-1:1):0}
{const f=npcU;npcU=function(dt){f(dt);try{gauU(dt)}catch(e){}}}
{const f=initNpcs;initNpcs=function(){f();const[gx,gy]=gauGoal();GAU.x=gx;GAU.y=gy;GAU.path=null;GAU.walk=0;GAU.side=0}}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(m.id!=='lang')return;D.push([CHOI.y+1.95,9,drawChoi]);
 D.push([GAU.y,9,x=>{const X=GAU.x*16,Y=GAU.y*16;x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(X,Y,10,3,0,0,7);x.fill();
  if(GAU.side){const s=gauCv(1,GAU.walk?(GAU.walk*6|0)%2:0);x.save();x.translate(Math.round(X),Math.round(Y));if(GAU.side>0)x.scale(-1,1);x.drawImage(s,-15,-20);x.restore()}
  else{const yawn=Math.sin(G.t*.5)>.96;x.drawImage(gauCv(0,yawn?1:0),Math.round(X)-13,Math.round(Y)-25+(Math.sin(G.t*2)>0?0:1))}
  if(Math.hypot(GAU.x-S.px,GAU.y-S.py)<2.4&&!G.pause&&btS().gau!==S.days&&S.rel.beti&&hearts('beti')>=3){x.fillStyle='#ffd23f';x.fillRect(X-1,Y-31+Math.sin(G.t*4),3,3)}}])}}
function drawChoi(x){const X=CHOI.x*16,Y=(CHOI.y+2)*16,W=CHOI.w*16;
 // vách gỗ tròn
 for(let i=0;i<5;i++){P(x,X+1,Y-26+i*5,W-2,5,i%2?'#8a5a32':'#9a6a3a');P(x,X+1,Y-26+i*5,W-2,1,'#b0804a')}
 for(let i=0;i<5;i++){P(x,X-1,Y-26+i*5,3,4,'#c89a60');P(x,X+W-2,Y-26+i*5,3,4,'#c89a60')}
 // cửa
 P(x,X+W/2-7,Y-18,14,18,'#3a2210');P(x,X+W/2-6,Y-17,12,17,'#6a4224');P(x,X+W/2-6,Y-10,12,1,'#4a2c14');P(x,X+W/2+3,Y-9,2,2,'#e0c060');
 // cửa sổ
 P(x,X+5,Y-20,9,7,'#3a2210');P(x,X+6,Y-19,7,5,'#ffe08a');P(x,X+9,Y-19,1,5,'#3a2210');
 // mái lá
 x.fillStyle='#7a6a3a';x.beginPath();x.moveTo(X-5,Y-24);x.lineTo(X+W/2,Y-46);x.lineTo(X+W+5,Y-24);x.fill();
 x.fillStyle='#9a8a4a';for(let i=0;i<7;i++){x.beginPath();x.moveTo(X-5+i*(W+10)/7,Y-24);x.lineTo(X+W/2,Y-46);x.lineTo(X-5+(i+.5)*(W+10)/7,Y-24);x.fill()}
 P(x,X-5,Y-25,W+10,2,'#5a4a28');
 // ống khói + khói
 P(x,X+W-14,Y-44,5,10,'#6a6a6a');if(hour()>=6&&hour()<21){x.fillStyle='rgba(230,230,230,.5)';for(let i=0;i<3;i++){const t=(G.t*.5+i/3)%1;x.globalAlpha=.6*(1-t);x.beginPath();x.arc(X+W-11+Math.sin(t*5+i)*2,Y-46-t*14,1.5+t*3,0,7);x.fill()}x.globalAlpha=1}
 // hũ mật ong + tổ ong treo + khúc gỗ
 P(x,X+W-9,Y-7,7,7,'#b8642a');P(x,X+W-10,Y-8,9,2,'#8a4a1a');P(x,X+W-8,Y-5,5,2,'#ffc83a');
 P(x,X-3,Y-22,1,4,'#5a3418');P(x,X-6,Y-18,7,7,'#e8a830');P(x,X-6,Y-16,7,1,'#a8701a');P(x,X-6,Y-13,7,1,'#a8701a');
 const bz=G.t*3;x.fillStyle='#2a1a0a';x.fillRect(X-2+Math.sin(bz)*4|0,Y-15+Math.cos(bz*1.3)*3|0,1,1);x.fillRect(X-4+Math.cos(bz*.8)*5|0,Y-20+Math.sin(bz)*2|0,1,1);
 P(x,X+W+3,Y-4,12,5,'#7a4a24');P(x,X+W+3,Y-4,2,5,'#c89a60');P(x,X+W+13,Y-4,2,5,'#c89a60')}

// ---- nói chuyện: món bé thèm
{const f=talkNpc;talkNpc=function(n){if(n.k!=='beti')return f(n);const R=S.rel.beti,B=btS(),it=selItem(),w=btWant();
 if(R.met&&it&&it.id===w&&B.wd!==S.days){n.dir=Math.abs(S.px-n.x)>Math.abs(S.py-n.y)?(S.px<n.x?2:3):(S.py<n.y?1:0);takeItem(w,1);B.wd=S.days;B.n++;R.gift=S.days;R.pts=Math.min(2500,R.pts+120);if(!R.known.includes(w))R.known.push(w);
  const Q=hearts('beti')>=5?[['mattong',2],['nammoi',1]]:hearts('beti')>=2?[['mattong',1]]:[['mamxoi',2]];for(const[id,c]of Q)if(!addItem(id,c))S.gold+=ITEMS[id].price*c;
  B.g++;sfx('lv');G.fx.push({k:'heart',x:n.x,y:n.y-1.4,t:0,d:1.2});
  return ui.say('beti',['A! '+ITEMS[w].n+'! Đúng món tui thèm luôn!','Gấu Mun ơi, đem quà ra cảm ơn bạn nè!','(Gấu Mun lạch bạch đưa bạn '+Q.map(([id,c])=>c+' '+ITEMS[id].n).join(' và ')+'.)'],'happy')}
 if(R.met&&!(it&&ITEMS[it.id]&&!['tool','place','special','chick'].includes(ITEMS[it.id].t))){const L0=NPCS.beti.lines;const base=L0[(S.days+4)%L0.length];
  NPCS.beti.lines=[B.wd===S.days?base+' Bụng tui no căng rồi nè.':base+' Mà nè... hôm nay tui thèm '+ITEMS[w].n.toLowerCase()+' quá à.'];try{return f(n)}finally{NPCS.beti.lines=L0}}
 if(!R.met){R.met=1;R.pts+=20;R.talk=S.days;n.dir=0;return ui.say('beti',['Ê! Bạn là người mới về ở khu vườn cũ hả?','Tui là Bé Tí. Còn con gấu bự bự đằng kia là Gấu Mun, anh hai của tui.','Đừng sợ nha, ảnh hiền lắm. Chỉ hơi... ham ăn.'],'happy')}
 return f(n)}}

// ---- Gấu Mun tặng quà
{const f=act;act=function(){if(G.fish||G.pause||G.place||S.map!=='lang')return f();if(Math.hypot(GAU.x-S.px,GAU.y-.3-S.py)>1.7)return f();
 const[ftx,fty]=frontTile(),n=npcNear(ftx+.5,fty+.8)||npcNear(S.px,S.py);if(n)return f();const B=btS(),R=S.rel.beti;
 G.fx.push({k:'heart',x:GAU.x,y:GAU.y-1.8,t:0,d:1});
 if(!R||!R.met)return toast('Một con gấu bự! Nó nhìn bạn rồi ngáp một cái thật dài.');
 if(hearts('beti')<3)return toast('Gấu Mun khịt khịt mũi ngửi bạn. Thân với Bé Tí hơn thì ảnh mới tặng quà.');
 if(B.gau===S.days)return toast('Gấu Mun gãi lưng vô thân cây, sướng híp mắt.');
 B.gau=S.days;B.g++;const Q=[['mattong',1]];if(hearts('beti')>=6)Q.push([['nammoi','mamxoi','sim'][S.days%3],2]);
 for(const[id,c]of Q)if(!addItem(id,c))S.gold+=ITEMS[id].price*c;sfx('pick');toast('Gấu Mun tặng bạn '+Q.map(([id,c])=>c+' '+ITEMS[id].n).join(', ')+'!','lv');try{save()}catch(e){}}}

// ---- hái trộm trái chín ban đêm
{const f=sleep;sleep=function(...a){const R=S.rel&&S.rel.beti,farm=G.maps.farm;let note=null;
 if(R&&R.met&&farm&&Math.random()<.12){const ks=Object.keys(farm.obj).filter(k=>{const o=farm.obj[k];return o.k==='crop'&&o.c&&o.c.ripe});
  if(ks.length>=4){const k=ks[Math.random()*ks.length|0],c=farm.obj[k].c.k;delete farm.obj[k];btS().tr++;const ok=addItem('mattong',2);if(!ok)S.gold+=ITEMS.mattong.price*2;
   note='Bé Tí lẻn vào vườn hái trộm một '+(CROPS[c]?CROPS[c].n.toLowerCase():'quả')+'. Gấu Mun mang 2 hũ mật ong tới xin lỗi.'}}
 const r=f.apply(this,a);if(note&&S.summary){S.summary.notes.push(note);if(PN==='summary')ui.draw()}return r}}

UIICON.beti=x=>{const Q=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};Q(9,6,14,13,'#4a2a18');Q(10,10,12,10,'#f0c8a0');Q(12,13,2,2,'#2a1a10');Q(18,13,2,2,'#2a1a10');Q(14,17,4,1,'#c8504a');Q(5,6,5,5,'#e8203a');Q(22,6,5,5,'#e8203a');Q(10,21,12,8,'#e8504a')};
{const st=document.createElement('style');st.textContent='.cols:has(> .nr){grid-template-columns:repeat(3,minmax(0,1fr))!important;column-gap:10px}.cols>.nr>div{min-width:0}.cols>.nr small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}';document.head.appendChild(st)}
