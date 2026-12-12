'use strict';
// ================= BẬC IV · CHIÊU CUỐI BIẾN HÌNH =================
// Chọn Đạo Thiên Mệnh thì chiêu cuối cũ được THAY HẲN bằng một chiêu mới, biến hình từ chính chiêu cũ:
// giữ hình dáng đặc trưng (kiếm, tên, rìu, lông vũ, lưỡi hái, lửa rồng…) nhưng lối đánh, hoạt cảnh, biểu tượng đều mới.
//  · Phá Quân — Diệt: dồn toàn lực thành một đòn giáng khổng lồ vào kẻ địch gần nhất.
//  · Bất Động — Trận: dựng pháo đài quanh thân, vũ khí của chiêu cũ xoay quanh nghiền nát kẻ địch áp sát.
//  · Huyền Cơ — Vũ: mở trận đồ trên trời, trút mưa vũ khí lên cả chiến trường.
// Sức mạnh tăng theo Thiên Ấn: Giai I khi chọn Đạo, Giai II ở 10 Ấn, Giai III ở 25 Ấn.
// motif: hình vũ khí vẽ trong hoạt cảnh · col/c2: màu chính/phụ · names: [Phá Quân, Bất Động, Huyền Cơ]
const UF={
 judge:{motif:'sword',col:'#ffe48a',c2:'#fff6d0',names:['Phán Quyết Diệt Thế','Thánh Kiếm Trấn Thành','Vạn Kiếm Phán Quyết']},
 storm:{motif:'arrow',col:'#8fe388',c2:'#e9ffd9',names:['Tiễn Bão Xuyên Thiên','Tiễn Trận Hộ Thân','Tiễn Vũ Cửu Tiêu']},
 fury:{motif:'axe',col:'#ff5a3a',c2:'#ffc9a0',names:['Cuồng Nộ Phá Sơn','Cuồng Phủ Luân Hồi','Phủ Vũ Cuồng Phong']},
 thousand:{motif:'knife',col:'#c48bff',c2:'#efe0ff',names:['Nhất Trảm Đoạn Hồn','Vạn Nhận Hộ Ảnh','Thiên Nhận Loạn Vũ']},
 meteor:{motif:'flame',col:'#ff9a3a',c2:'#ffe0a0',names:['Diệt Tinh Thiên Thạch','Hoả Tinh Kết Giới','Lưu Tinh Hoả Vũ']},
 angel:{motif:'feather',col:'#fff0a8',c2:'#ffffff',names:['Thiên Sứ Phán Phạt','Dực Thuẫn Thiên Thần','Thiên Vũ Lông Thánh']},
 heaven:{motif:'sword',col:'#9fe8ff',c2:'#e6fbff',names:['Nhất Kiếm Khai Thiên','Kiếm Trận Quy Tông','Vạn Kiếm Lâm Thế']},
 reaper:{motif:'scythe',col:'#9cff7a',c2:'#d8ffc8',names:['Tử Thần Đoạt Mệnh','Minh Liêm Hộ Hồn','Liêm Vũ U Minh']},
 dragon:{motif:'flame',col:'#ff6a2a',c2:'#ffd27a',names:['Long Hồn Diệt Địa','Long Lân Hộ Thể','Long Hoả Thiên Vũ']},
 ragnarok:{motif:'axe',col:'#ff7a2a',c2:'#ffd0a0',names:['Thiên Băng Nhất Kích','Địa Liệt Trận Phủ','Thiên Băng Phủ Vũ']},
 eclipse:{motif:'knife',col:'#b06cff',c2:'#ff9ad8',names:['Huyết Nguyệt Tuyệt Sát','Nhật Thực Ảnh Trận','Huyết Ảnh Nhận Vũ']},
 genesis:{motif:'feather',col:'#fff3c4',c2:'#ffffff',names:['Sáng Thế Thần Phạt','Thánh Đường Kết Giới','Thiên Đường Quang Vũ']},
 skyrain:{motif:'arrow',col:'#8fffe0',c2:'#e0fff6',names:['Phong Tiễn Diệt Không','Phong Trận Hộ Thể','Cửu Thiên Phong Vũ']}};
const UF_TM=['pha','bat','huyen'],UF_TAG={pha:'Diệt',bat:'Trận',huyen:'Vũ'};
const UF_G=[0,10,25];
const ufG=()=>{const n=typeof tmN==='function'?tmN():0;return n>=UF_G[2]?3:n>=UF_G[1]?2:1};
const ufId=(u,tm)=>u+'__'+tm;
const ufDesc={
 pha:g=>`Tối thượng biến hình (Phá Quân). Tụ lực rồi giáng một đòn khổng lồ vào kẻ địch gần nhất: ${[0,750,975,1200][g]}% sát thương diện rộng, choáng 2 giây. 6 giây sau đó +${[0,40,70,100][g]}% sát thương${g>=3?', mọi đòn đều chí mạng':''}.`,
 bat:g=>`Tối thượng biến hình (Bất Động). Dựng pháo đài quanh thân trong 5 giây: khiên ${[0,30,45,60][g]}% máu, giảm 40% sát thương nhận vào, ${[0,4,5,6][g]} vũ khí xoay quanh chém kẻ địch áp sát (90% mỗi nhịp).${g>=3?' Kết thúc bằng một cú nổ làm choáng.':''}`,
 huyen:g=>`Tối thượng biến hình (Huyền Cơ). Mở trận đồ trên trời, trút ${[0,8,10,13][g]} vũ khí xuống các kẻ địch quanh mình (160% mỗi đòn), hoàn lại ${[0,30,45,60][g]} Nộ.`};
// ---- đăng ký 39 chiêu mới ----
for(const u in UF){const B=SKILLS[u];if(!B)continue;UF_TM.forEach((tm,i)=>{const id=ufId(u,tm);
 SKILLS[id]={...B,n:UF[u].names[i],ult:1,uf:{u,tm},get d(){return ufDesc[tm](ufG())}};SK[id]=()=>ufCast(u,tm);
 if(typeof SKMUL!=='undefined')Object.defineProperty(SKMUL,id,{get:()=>tm==='pha'?[0,7.5,9.75,12][ufG()]:tm==='bat'?.9:1.6,configurable:true});
 if(typeof ICT!=='undefined'&&ICT[u])ICT[id]=ICT[u]})}
// tên chiêu không còn ghép hậu tố kiểu cũ (tmult.js) vì chiêu đã được thay hẳn
if(typeof tmuName==='function')tmuName=function(){};
// chiêu cuối đang dùng → chiêu biến hình theo Đạo
const _sklUF=skl;skl=function(){const L=_sklUF();if(!S||!S.tm||!UF_TM.includes(S.tm))return L;return L.map(id=>SKILLS[id]&&SKILLS[id].ult&&UF[id]?ufId(id,S.tm):id)};

// ---- hoạt cảnh: danh sách hiệu ứng riêng ----
function ufFx(k,x,y,o={}){(G.uf||(G.uf=[])).push({k,x,y,t:0,d:o.d||.8,...o})}
const _updUF=update;update=function(rdt){_updUF(rdt);if(G&&G.uf&&G.uf.length){for(const e of G.uf){e.t+=rdt;if(e.follow&&P){e.x=P.x;e.y=P.y}}G.uf=G.uf.filter(e=>e.t<e.d)}};
function ufGrad(c,x,y,r,col,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=a;c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
// hình vũ khí đặc trưng, vẽ dựng đứng, mũi hướng xuống (y dương), dài khoảng L
function ufBlade(c,m,L,col,c2){c.lineJoin='round';c.lineCap='round';c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=2;
 const fill=(f)=>{c.fillStyle=f;c.fill();c.stroke()};
 if(m==='sword'){c.beginPath();c.moveTo(-L*.07,-L*.5);c.lineTo(L*.07,-L*.5);c.lineTo(L*.05,L*.38);c.lineTo(0,L*.5);c.lineTo(-L*.05,L*.38);c.closePath();fill(c2);
  c.beginPath();c.rect(-L*.2,-L*.56,L*.4,L*.07);fill(col);c.beginPath();c.rect(-L*.04,-L*.74,L*.08,L*.18);fill(col)}
 else if(m==='arrow'){c.strokeStyle=col;c.lineWidth=Math.max(3,L*.05);c.beginPath();c.moveTo(0,-L*.5);c.lineTo(0,L*.32);c.stroke();c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=2;
  c.beginPath();c.moveTo(0,L*.5);c.lineTo(L*.12,L*.28);c.lineTo(-L*.12,L*.28);c.closePath();fill(c2);
  c.beginPath();c.moveTo(0,-L*.5);c.lineTo(L*.12,-L*.62);c.lineTo(L*.1,-L*.4);c.closePath();fill(col);c.beginPath();c.moveTo(0,-L*.5);c.lineTo(-L*.12,-L*.62);c.lineTo(-L*.1,-L*.4);c.closePath();fill(col)}
 else if(m==='axe'){c.strokeStyle='#6b4210';c.lineWidth=Math.max(4,L*.07);c.beginPath();c.moveTo(0,-L*.55);c.lineTo(0,L*.45);c.stroke();c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=2;
  c.beginPath();c.moveTo(L*.03,L*.05);c.quadraticCurveTo(L*.48,L*.12,L*.42,L*.5);c.quadraticCurveTo(L*.2,L*.38,L*.03,L*.4);c.closePath();fill(c2);
  c.beginPath();c.moveTo(-L*.03,L*.05);c.quadraticCurveTo(-L*.48,L*.12,-L*.42,L*.5);c.quadraticCurveTo(-L*.2,L*.38,-L*.03,L*.4);c.closePath();fill(col)}
 else if(m==='knife'){c.beginPath();c.moveTo(0,L*.5);c.quadraticCurveTo(L*.16,L*.05,L*.06,-L*.18);c.lineTo(-L*.06,-L*.18);c.quadraticCurveTo(-L*.02,L*.15,0,L*.5);fill(c2);
  c.beginPath();c.rect(-L*.12,-L*.24,L*.24,L*.06);fill(col);c.beginPath();c.rect(-L*.04,-L*.46,L*.08,L*.22);fill(col)}
 else if(m==='feather'){c.beginPath();c.moveTo(0,L*.5);c.bezierCurveTo(L*.28,L*.2,L*.22,-L*.3,0,-L*.5);c.bezierCurveTo(-L*.22,-L*.3,-L*.28,L*.2,0,L*.5);fill(c2);
  c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.moveTo(0,L*.5);c.lineTo(0,-L*.5);for(let i=-3;i<=3;i++){c.moveTo(0,i*L*.12);c.lineTo(L*.16,i*L*.12-L*.08);c.moveTo(0,i*L*.12);c.lineTo(-L*.16,i*L*.12-L*.08)}c.stroke()}
 else if(m==='scythe'){c.strokeStyle='#3a2a1a';c.lineWidth=Math.max(4,L*.06);c.beginPath();c.moveTo(0,L*.5);c.lineTo(0,-L*.5);c.stroke();c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=2;
  c.beginPath();c.moveTo(0,-L*.48);c.quadraticCurveTo(L*.62,-L*.5,L*.6,L*.05);c.quadraticCurveTo(L*.42,-L*.3,0,-L*.32);c.closePath();fill(c2);c.strokeStyle=col;c.lineWidth=2;c.stroke()}
 else{/* flame */c.beginPath();c.moveTo(0,L*.5);c.bezierCurveTo(L*.4,L*.3,L*.3,-L*.15,0,-L*.5);c.bezierCurveTo(-L*.05,-L*.2,-L*.4,L*.1,-L*.3,L*.3);c.quadraticCurveTo(-L*.2,L*.48,0,L*.5);fill(col);
  c.beginPath();c.moveTo(0,L*.42);c.bezierCurveTo(L*.2,L*.3,L*.15,0,0,-L*.2);c.bezierCurveTo(-L*.15,L*.05,-L*.18,L*.3,0,L*.42);c.fillStyle=c2;c.fill()}}
function ufRune(c,e,p){const a=p<.15?p/.15:p>.8?(1-p)/.2:1;c.save();c.translate(e.x,e.y);c.scale(1,.38);c.globalCompositeOperation='lighter';
 ufGrad(c,0,0,e.r*1.1,e.col,.35*a);c.globalAlpha=a;c.strokeStyle=e.col;c.lineWidth=4;c.beginPath();c.arc(0,0,e.r,0,7);c.stroke();c.lineWidth=2;c.beginPath();c.arc(0,0,e.r*.72,0,7);c.stroke();
 c.rotate(G.t*(e.spin||1.6));for(let i=0;i<12;i++){c.rotate(Math.PI/6);c.beginPath();c.moveTo(e.r*.74,0);c.lineTo(e.r*.98,0);c.moveTo(e.r*.84,-8);c.lineTo(e.r*.9,8);c.stroke()}
 c.beginPath();for(let i=0;i<=6;i++){const q=i*Math.PI*2/6*2;c.lineTo(Math.cos(q)*e.r*.7,Math.sin(q)*e.r*.7)}c.stroke();c.restore()}
function ufDraw(c){if(!G.uf)return;for(const e of G.uf){const p=e.t/e.d;c.save();
 if(e.k==='rune')ufRune(c,e,p);
 else if(e.k==='fall'){/* vũ khí rơi từ trời cắm xuống */const k=Math.min(1,p/.4),y=e.y-(1-k*k)*620,s=e.s||1;const a=p>.75?(1-p)/.25:1;c.globalAlpha=a;
  c.globalCompositeOperation='lighter';ufGrad(c,e.x,y-20*s,70*s,e.col,.5*a);c.globalCompositeOperation='source-over';c.globalAlpha=a;c.translate(e.x,y-60*s);c.rotate(e.rot||0);ufBlade(c,e.m,140*s,e.col,e.c2);
  if(k>=1){c.setTransform(c.getTransform());}}
 else if(e.k==='crack'){const a=1-p;c.translate(e.x,e.y);c.scale(1,.4);c.globalCompositeOperation='lighter';c.strokeStyle=e.col;c.globalAlpha=a;c.lineWidth=5;
  for(let i=0;i<10;i++){const q=i*Math.PI/5+(e.seed||0);c.beginPath();c.moveTo(0,0);let x=0,y=0;for(let j=1;j<=4;j++){x=Math.cos(q+(j%2?.2:-.2))*e.r*j/4*Math.min(1,p*4);y=Math.sin(q+(j%2?.2:-.2))*e.r*j/4*Math.min(1,p*4);c.lineTo(x,y)}c.stroke()}
  ufGrad(c,0,0,e.r*.5,e.col,.5*a)}
 else if(e.k==='dome'){const a=p<.1?p/.1:p>.9?(1-p)/.1:1;c.translate(e.x,e.y);c.globalCompositeOperation='lighter';c.globalAlpha=.22*a;
  const g=c.createRadialGradient(0,-e.r*.3,e.r*.2,0,-e.r*.3,e.r);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.8,e.col);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;
  c.beginPath();c.ellipse(0,0,e.r,e.r*.95,0,Math.PI,0);c.ellipse(0,0,e.r,e.r*.32,0,0,Math.PI);c.fill();c.globalAlpha=.7*a;c.strokeStyle=e.col;c.lineWidth=2.5;
  c.beginPath();c.ellipse(0,0,e.r,e.r*.95,0,Math.PI,0);c.stroke();for(let i=1;i<4;i++){c.beginPath();c.ellipse(0,0,e.r*(1-i*.22),e.r*.95*(1-i*.22)+((G.t*20)%10),0,Math.PI,0);c.stroke()}}
 else if(e.k==='orbit'){/* vũ khí xoay quanh thân */const a=p<.08?p/.08:p>.92?(1-p)/.08:1;c.globalAlpha=a;for(let i=0;i<e.n;i++){const q=G.t*3.2+i*Math.PI*2/e.n,x=e.x+Math.cos(q)*e.r,y=e.y+Math.sin(q)*e.r*.36-40;
  c.save();c.globalCompositeOperation='lighter';ufGrad(c,x,y,40,e.col,.35*a);c.restore();c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(q+Math.PI);ufBlade(c,e.m,70,e.col,e.c2);c.restore()}}
 else if(e.k==='aura'){const a=1-p;c.translate(e.x,e.y-70);c.globalCompositeOperation='lighter';ufGrad(c,0,0,e.r*(0.6+p*.6),e.col,.55*a);c.globalAlpha=a;c.strokeStyle=e.c2||'#fff';c.lineWidth=3;
  for(let i=0;i<10;i++){const q=i*Math.PI/5+p*2;c.beginPath();c.moveTo(Math.cos(q)*e.r*.3,Math.sin(q)*e.r*.3);c.lineTo(Math.cos(q)*e.r*(0.5+p*.6),Math.sin(q)*e.r*(0.5+p*.6));c.stroke()}}
 c.restore()}}
const _dfUF=drawFx;drawFx=function(c){_dfUF(c);ufDraw(c)};

// ---- lối đánh ----
function ufNear(R=800){return G.foes.filter(f=>!f.dead&&f.type!=='dummy'&&Dd(f,P)<R).sort((a,b)=>Dd(a,P)-Dd(b,P))}
function ufCast(u,tm){const M=UF[u],g=ufG(),T=(typeof TMD!=='undefined'&&TMD[tm])||{col:M.col};
 ufFx('aura',P.x,P.y,{r:150,col:M.col,c2:M.c2,d:.7,follow:1});
 if(tm==='pha'){pose('raise',.9,.75,()=>{const f=ufNear(760)[0],x=f?f.x:P.x+P.face*220,y=f?f.y:P.y;
   ufFx('rune',x,y,{r:210,col:T.col,d:1.3,spin:4});
   ufFx('fall',x,y,{m:M.motif,col:M.col,c2:M.c2,s:2.4,d:1.1});
   later(.45,()=>{aoe(x,y,210,[0,7.5,9.75,12][g],{stun:2,kb:50,stagM:3});ufFx('crack',x,y,{r:260,col:T.col,d:1.1,seed:Math.random()});fx('boom',x,y,{r:210,col:M.col,d:.6});
    fx('pillar',x,y,{col:M.col,d:.6,r:60});G.shake=Math.max(G.shake,22);sparkRise(x,y,M.c2,30);dustRing(x,y);sfx('boom');
    G.tmuPha=G.t+6;G.tmuPhaM=[0,.4,.7,1][g]})})}
 else if(tm==='bat'){pose('guard',.6,.25,()=>{const D5=5;P.shield=Math.max(P.shield||0,Math.round(D.hp*[0,.3,.45,.6][g]));G.tmuBat=G.t+D5;
   ufFx('dome',P.x,P.y,{r:190,col:T.col,d:D5,follow:1});ufFx('orbit',P.x,P.y,{r:170,n:[0,4,5,6][g],m:M.motif,col:M.col,c2:M.c2,d:D5,follow:1});
   ufFx('rune',P.x,P.y,{r:200,col:M.col,d:D5,follow:1,spin:-1});G.shake=Math.max(G.shake,10);sfx('ult');
   for(let j=0;j<10;j++)later(.5*j+.3,()=>{if(!P||P.dead)return;aoe(P.x,P.y-10,185,.9,{kb:18});if(j%3===0)sparks(P.x,P.y-60,M.c2,6)});
   if(g>=3)later(D5,()=>{if(!P)return;aoe(P.x,P.y,240,2.5,{stun:1.5,kb:44});fx('boom',P.x,P.y,{r:240,col:M.col,d:.6});ufFx('crack',P.x,P.y,{r:240,col:M.col,d:.9});G.shake=Math.max(G.shake,14);sfx('boom')})})}
 else{pose('raise',.7,.35,()=>{const n=[0,8,10,13][g];ufFx('rune',P.x,P.y-260,{r:260,col:T.col,d:.6+n*.16+.6,spin:2.4});
   later(.2,()=>{if(P)P.rage=Math.min(100,(P.rage||0)+[0,30,45,60][g])});
   for(let j=0;j<n;j++)later(.35+j*.16,()=>{if(!P)return;const L=ufNear(900);const f=L.length?L[j%L.length]:null;
    const x=f?f.x+rand(-30,30):P.x+P.face*rand(80,620),y=f?f.y:clamp(P.y+rand(-120,120),TOP,BOT);
    ufFx('fall',x,y,{m:M.motif,col:M.col,c2:M.c2,s:1.1,d:.7,rot:rand(-.25,.25)});
    later(.28,()=>{aoe(x,y,95,1.6,{kb:16});ring(x,y,95,M.col);sparks(x,y-30,M.c2,8);if(j%3===0)G.shake=Math.max(G.shake,5);sfx('hit')})})})}}

// ---- biểu tượng chiêu mới: vẽ lại từ chiêu cũ ----
const _diUF=drawIcon;drawIcon=function(c,id,s){const Q=SKILLS[id]&&SKILLS[id].uf;if(!Q)return _diUF(c,id,s);const M=UF[Q.u],T=(typeof TMD!=='undefined'&&TMD[Q.tm])||{col:'#fff'};
 _diUF(c,Q.u,s);c.save();c.globalCompositeOperation='source-atop';c.globalAlpha=.5;c.fillStyle='#0b0814';c.fillRect(0,0,s,s);c.globalAlpha=.3;c.fillStyle=T.col;c.fillRect(0,0,s,s);c.restore();
 c.save();c.globalCompositeOperation='lighter';ufGrad(c,s/2,s/2,s*.5,T.col,.35);c.restore();
 c.save();c.translate(s/2,s/2);
 if(Q.tm==='pha'){c.rotate(-.35);ufBlade(c,M.motif,s*.78,M.col,M.c2)}
 else if(Q.tm==='bat'){for(let i=0;i<4;i++){c.save();c.rotate(i*Math.PI/2+Math.PI/4);c.translate(0,-s*.26);ufBlade(c,M.motif,s*.34,M.col,M.c2);c.restore()}}
 else{for(let i=-1;i<=1;i++){c.save();c.translate(i*s*.22,(i===0?-1:1)*s*.08);ufBlade(c,M.motif,s*.42,M.col,M.c2);c.restore()}}
 c.restore();c.save();c.strokeStyle=T.col;c.lineWidth=Math.max(3,s*.045);c.beginPath();c.arc(s/2,s/2,s*.44,0,7);c.stroke();
 c.lineWidth=Math.max(3,s*.05);c.strokeStyle='rgba(10,6,20,.9)';c.font=`900 ${Math.round(s*.2)}px 'Baloo 2',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.strokeText(UF_TAG[Q.tm],s*.5,s*.86);c.fillStyle=T.col;c.font=`900 ${Math.round(s*.2)}px 'Baloo 2',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(UF_TAG[Q.tm],s*.5,s*.86);c.restore()};
