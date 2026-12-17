'use strict';
// ================= ĐẠO CỤ: HÌNH VẼ MỚI + ĐỘNG TÁC CẦM =================
// Tư thế tay: 0 thả tay, 1 giơ lên, 2 bổ/đưa ra trước, 3 cầm trước ngực, 4 bê trên đầu.
// Đạo cụ vẽ riêng ở dạng "cầm trên tay" (cán ở dưới, đầu hướng lên), gắn đúng vào bàn tay rồi xoay theo động tác.
const MET=[['#3e424a','#6e747e','#a8aeb8','#e4e8ee'],['#5e2c12','#9a5026','#d8844a','#ffc890'],['#4a5868','#8a9aac','#ccd8e6','#ffffff']];
const WD=['#3e2210','#6e4220','#9a6a38','#c89660'];
const tlv=k=>S&&S.tools&&S.tools[k]||0;
function pxl(x,x0,y0,x1,y1,c,w=1){const dx=Math.abs(x1-x0),dy=Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx-dy;for(;;){P(x,x0,y0,w,w,c);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>-dy){e-=dy;x0+=sx}if(e2<dx){e+=dx;y0+=sy}}}

// ---- dạng cầm trên tay (khung 24×24, chỗ nắm ghi trong g)
const HELD={};
function heldSprite(id){const lv=['cuoc','riu','binh','cau'].includes(id)?tlv(id):0,key=id+lv;if(HELD[key])return HELD[key];const[c,x]=mkCv(24,26);const p=(a,b,w,h,cl)=>P(x,a,b,w,h,cl);const M=MET[lv];let g=[12,21];
 const shaft=(y0,y1)=>{p(11,y0,2,y1-y0,WD[2]);p(11,y0,1,y1-y0,WD[3]);p(12,y0,1,y1-y0,WD[1]);p(11,y1-4,2,4,WD[0])};
 if(id==='cuoc'){shaft(4,22);p(7,2,6,3,M[1]);p(7,2,6,1,M[2]);p(4,3,4,8,M[2]);p(4,3,1,8,M[3]);p(7,4,1,7,M[0]);p(4,10,4,1,M[3]);p(12,3,1,2,M[0])}
 else if(id==='riu'){shaft(4,22);p(6,2,7,5,M[1]);p(6,2,7,1,M[2]);p(3,1,4,8,M[2]);p(3,1,1,8,M[3]);p(6,7,5,1,M[0]);p(13,3,1,3,M[0]);p(9,3,2,2,M[0])}
 else if(id==='liem'){p(11,13,2,9,WD[2]);p(11,13,1,9,WD[3]);p(11,12,2,2,MET[0][0]);const B=MET[0];for(const[a,b,w,h]of[[12,6,2,6],[11,4,2,3],[9,3,3,2],[6,3,3,2],[4,4,2,2],[3,6,2,2]])p(a,b,w,h,B[2]);for(const[a,b]of[[12,7],[11,5],[9,4],[6,4],[4,5],[3,7]])p(a,b,1,1,B[3]);p(13,6,1,6,B[0])}
 else if(id==='binh'){const C=lv===0?['#2a5a80','#3e7ab0','#6aa8d8','#bfe4ff']:M;p(5,10,10,9,C[1]);p(6,11,2,7,C[2]);p(14,10,1,9,C[0]);p(5,9,10,1,C[2]);p(5,18,10,1,C[0]);p(8,5,7,2,C[0]);p(8,5,2,5,C[0]);p(13,5,2,5,C[0]);p(8,5,7,1,C[2]);pxl(x,4,12,0,8,C[1],2);p(0,5,3,3,C[2]);p(0,5,3,1,C[3]);g=[11,11]}
 else if(id==='cau'){for(let y=1;y<22;y++)p(12,y,1,1,y%5===0?'#8a6a2a':y<8?'#d8b870':'#c8a050');p(11,15,1,7,'#a8803a');p(13,15,2,3,'#4a4a52');p(14,16,1,1,'#9a9aa4');p(12,0,1,1,'#e8e8e8');g=[12,21]}
 else if(id==='rua'){p(11,16,2,6,WD[1]);p(11,16,1,6,WD[2]);p(9,15,6,1,'#2a1e14');const B=MET[0];p(10,5,4,10,B[2]);p(9,8,1,7,B[2]);p(9,8,1,7,B[3]);p(13,5,1,10,B[1]);p(11,3,3,2,B[2]);p(12,2,2,1,B[3]);p(11,10,1,3,B[1])}
 else if(WEAP[id]){const pal={kiemdong:['#6a3418','#b8682e','#f0a060','#ffe0b8'],kiemsat:MET[2],kiemngoc:['#145a40','#2e9a6e','#78e0b0','#e0fff4'],kiembk:['#3a6a70','#7ad8c8','#c8fff4','#ffffff']}[id]||MET[0];
  p(11,16,2,5,'#4a2a1a');p(11,17,2,1,'#8a5a3a');p(11,19,2,1,'#8a5a3a');p(11,21,2,1,'#d8a838');p(8,15,8,1,'#d8a838');p(8,14,1,2,'#a87820');p(15,14,1,2,'#a87820');
  p(11,3,2,12,pal[1]);p(11,3,1,12,pal[2]);p(11,4,1,9,pal[3]);p(12,3,1,12,pal[0]);p(11,2,2,1,pal[2]);p(11,1,1,1,pal[3]);if(id==='kiemngoc'){x.globalAlpha=.35;p(10,2,4,13,'#9affd0');x.globalAlpha=1}}
 else{drawIcon(x,id,4,6,16);g=[12,20]}
 return HELD[key]={c:outline(c,.75),g:[g[0]+1,g[1]+1]}}

// ---- biểu tượng trong túi: vẽ chéo, có màu theo cấp nâng cấp
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const own=['cuoc','riu','binh','liem','cau','rua','kiemdong','kiemsat','kiemngoc','xo'];if(!own.includes(k))return f(x,k,X,Y,Sz);
 const lv=['cuoc','riu','binh','cau'].includes(k)?tlv(k):0,M=MET[lv];const[c,q]=mkCv(16,16);const p=(a,b,w,h,cl)=>P(q,a,b,w,h,cl);
 const handle=(x0,y0,x1,y1)=>{pxl(q,x0,y0,x1,y1,WD[1],2);pxl(q,x0,y0,x1,y1,WD[3]);pxl(q,x0,y0+1,x0+2,y0-1,WD[0],2)};
 if(k==='cuoc'){handle(2,13,10,5);p(9,2,4,3,M[1]);p(9,2,4,1,M[2]);p(12,3,3,8,M[2]);p(14,3,1,8,M[0]);p(12,3,1,8,M[3]);p(12,10,3,1,M[3])}
 else if(k==='riu'){handle(2,13,10,5);p(8,1,6,5,M[1]);p(8,1,6,1,M[2]);p(12,0,3,8,M[2]);p(14,0,1,8,M[3]);p(8,5,5,1,M[0]);p(7,2,1,3,M[0])}
 else if(k==='liem'){pxl(q,2,14,6,10,WD[2],2);p(6,9,2,2,MET[0][0]);const B=MET[0];for(const[a,b,w,h]of[[7,7,2,2],[8,5,2,2],[9,3,3,2],[12,2,2,2],[14,3,1,3]])p(a,b,w,h,B[2]);for(const[a,b]of[[7,8],[8,6],[9,4],[12,3]])p(a,b,1,1,B[3])}
 else if(k==='binh'){const C=lv===0?['#2a5a80','#3e7ab0','#6aa8d8','#bfe4ff']:M;p(4,7,9,7,C[1]);p(5,8,2,5,C[2]);p(12,7,1,7,C[0]);p(4,6,9,1,C[2]);p(4,13,9,1,C[0]);p(6,3,6,1,C[0]);p(6,3,1,4,C[0]);p(11,3,1,4,C[0]);pxl(q,3,9,0,6,C[1],2);p(0,4,2,3,C[2]);p(0,4,2,1,C[3])}
 else if(k==='cau'){for(let i=0;i<13;i++){p(2+i,14-i,1,1,i%4===3?'#8a6a2a':'#d8b060')}p(3,11,3,3,'#4a4a52');p(4,12,1,1,'#9a9aa4');q.globalAlpha=.8;pxl(q,14,1,15,9,'#e8e8e8');q.globalAlpha=1;p(14,9,2,2,'#e33a2a');p(14,11,2,1,'#fff')}
 else if(k==='rua'){pxl(q,2,14,4,12,WD[1],2);p(4,10,3,3,'#2a1e14');const B=MET[0];for(let i=0;i<8;i++){p(6+i,9-i,2,3,B[2]);p(6+i,9-i,1,1,B[3])}p(13,1,2,2,B[3])}
 else if(WEAP[k]){const pal={kiemdong:['#6a3418','#b8682e','#f0a060','#ffe0b8'],kiemsat:MET[2],kiemngoc:['#145a40','#2e9a6e','#78e0b0','#e0fff4']}[k];
  pxl(q,2,14,4,12,'#4a2a1a',2);p(1,14,2,2,'#d8a838');pxl(q,3,9,7,13,'#d8a838');for(let i=0;i<9;i++){p(5+i,10-i,2,2,pal[1]);p(5+i,10-i,1,1,pal[3])}p(14,1,1,1,pal[3]);if(k==='kiemngoc'){q.globalAlpha=.3;q.fillStyle='#9affd0';q.beginPath();q.arc(10,6,6,0,7);q.fill();q.globalAlpha=1}}
 else if(k==='xo'){p(3,6,10,8,'#7a7a82');p(4,7,8,6,'#b4b4bc');p(4,7,2,6,'#d8d8e0');p(3,5,10,1,'#d8d8e0');p(4,13,8,1,'#5a5a62');p(5,7,6,2,'#f4f4f0');q.strokeStyle='#5a5a62';q.lineWidth=1;q.beginPath();q.arc(8,6,4.5,Math.PI,0);q.stroke()}
 const o=outline(c,.8);x.save();x.imageSmoothingEnabled=false;x.drawImage(o,X,Y,Sz*18/16,Sz*18/16);x.restore()}}
// cấp công cụ đổi thì vẽ lại biểu tượng
{let last='';const f=hudU;hudU=function(){const k=S?JSON.stringify(S.tools):'';if(k!==last){last=k;for(const id of['cuoc','riu','binh','cau'])delete ICO[id];for(const id in HELD)delete HELD[id];if(typeof hud!=='undefined')hud.k=''}return f()}}

// ---- nhân vật với tư thế tay mới
function personRaw2(L,dir,fr,pose){const[c,x]=mkCv(18,30);const sk=[shade(L.skin,-.22),L.skin,shade(L.skin,.18)],hr=[shade(L.hair,-.35),L.hair,shade(L.hair,.28)],sh=[shade(L.shirt,-.3),L.shirt,shade(L.shirt,.22)],pn=[shade(L.pants,-.3),L.pants,shade(L.pants,.18)];
 const step=fr===1?1:fr===3?-1:0,side=dir>=2;
 if(side){const a=pose?0:step,b=-a;P(x,7+a,23,3,5,pn[1]);P(x,7+a,23,1,5,pn[2]);P(x,7+a,27,4,2,'#3a2418');P(x,8+b,23,3,5,pn[0]);P(x,8+b,27,4,2,'#2a1810');if(pose===2){P(x,5,23,3,5,pn[1]);P(x,4,27,4,2,'#3a2418')}}
 else{P(x,5,22,3,6-(step>0?1:0),pn[1]);P(x,5,22,1,6,pn[2]);P(x,10,22,3,6-(step<0?1:0),pn[1]);P(x,12,22,1,6,pn[0]);P(x,5,27-(step>0?1:0),3,2,'#3a2418');P(x,10,27-(step<0?1:0),3,2,'#3a2418')}
 P(x,4,14,10,9,sh[1]);P(x,4,14,2,9,sh[2]);P(x,12,14,2,9,sh[0]);P(x,4,21,10,2,pn[1]);P(x,4,21,10,1,shade(L.pants,-.45));
 if(dir===0){P(x,7,14,4,2,sk[1]);px(x,8,16,sk[0]);P(x,8,17,1,3,sh[0])}
 const sw=pose?0:step,late=[];
 if(side){if(pose===0){const ay=15+sw;P(x,8,ay,3,6,sh[0]);P(x,8,ay,1,6,sh[1]);P(x,8,ay+6,3,2,sk[1])}
  else if(pose===1){P(x,10,6,3,10,sh[0]);P(x,10,6,1,10,sh[1]);late.push([11,2,3,3,sk[1]],[11,4,3,1,sk[0]])}
  else if(pose===2){P(x,3,16,7,3,sh[0]);P(x,3,16,7,1,sh[1]);P(x,0,16,3,3,sk[1]);P(x,0,18,3,1,sk[0])}
  else if(pose===3){P(x,4,17,6,3,sh[0]);P(x,4,17,6,1,sh[1]);P(x,1,17,3,3,sk[1]);P(x,1,19,3,1,sk[0])}
  else{P(x,7,6,3,10,sh[0]);P(x,7,6,1,10,sh[1]);late.push([7,2,3,3,sk[1]])}}
 else{P(x,2,15+(pose===4?0:sw),2,6,sh[2]);if(pose!==4)P(x,2,21+sw,2,2,sk[1]);
  if(pose===0){P(x,14,15-sw,2,6,sh[0]);P(x,14,21-sw,2,2,sk[0])}
  else if(pose===1){P(x,14,6,2,10,sh[0]);late.push([14,2,3,3,sk[1]])}
  else if(pose===2){if(dir===0){P(x,11,16,4,4,sh[0]);P(x,11,16,4,1,sh[1]);P(x,11,20,4,2,sk[1])}else{P(x,14,12,2,5,sh[0]);late.push([14,11,2,2,sh[0]])}}
  else if(pose===3){P(x,12,15,3,4,sh[0]);P(x,12,15,3,1,sh[1]);P(x,12,19,3,2,sk[dir===0?1:0])}
  else{P(x,1,6,2,10,sh[2]);P(x,15,6,2,10,sh[0]);late.push([1,3,2,3,sk[1]],[15,3,2,3,sk[0]])}}
 P(x,3,3,12,11,sk[1]);P(x,3,3,1,11,sk[2]);P(x,14,3,1,11,sk[0]);P(x,4,13,10,1,sk[0]);
 if(L.long&&dir!==1){P(x,2,5,2,12,hr[1]);P(x,14,5,2,12,hr[0])}if(L.long&&dir===1)P(x,3,12,12,6,hr[1]);
 P(x,2,1,14,5,hr[1]);P(x,4,0,10,1,hr[1]);P(x,4,1,6,1,hr[2]);P(x,3,2,3,1,hr[2]);P(x,2,5,14,1,hr[0]);
 if(dir===1){P(x,2,1,14,12,hr[1]);P(x,4,3,3,6,hr[2]);P(x,13,3,2,9,hr[0])}else if(dir===0){P(x,2,5,2,5,hr[1]);P(x,14,5,2,5,hr[0]);P(x,5,5,4,1,hr[1]);px(x,5,6,hr[1])}else{P(x,10,1,6,10,hr[1]);P(x,13,3,3,8,hr[0]);P(x,2,5,2,2,hr[1])}
 if(L.bun)ball(x,9,0,3,2,hr);const E='#2a1a14';
 if(dir===0){P(x,5,8,2,3,E);P(x,11,8,2,3,E);px(x,5,8,'#fff');px(x,11,8,'#fff');P(x,4,11,2,1,'#f09a8a');P(x,12,11,2,1,'#f09a8a');P(x,8,11,2,1,shade(L.skin,-.4));if(L.beard){P(x,5,11,8,3,hr[1]);P(x,5,11,8,1,hr[2]);P(x,8,12,2,1,'#8a4a3a')}}
 else if(dir===2){P(x,4,8,2,3,E);px(x,4,8,'#fff');px(x,2,10,sk[1]);P(x,3,11,2,1,'#f09a8a');if(L.beard)P(x,3,11,6,3,hr[1])}
 if(L.hat){const hc=['#a8823a','#d4ae5a','#ecd088','#fff0b8'];for(let i=0;i<6;i++){P(x,9-i*1.6-1|0,-1+i,(i*1.6|0)*2+2+(i>3?2:0),1,hc[i<2?3:i<4?2:1])}P(x,0,5,18,1,hc[0]);P(x,0,4,18,1,hc[1])}
 if(L.khan){P(x,2,0,14,4,'#2a2a4a');P(x,2,1,14,1,'#4a4a7a');P(x,2,3,14,1,'#1a1a30')}
 for(const a of late)P(x,...a);return c}
personRaw=function(L,dir,fr,act){return personRaw2(L,dir,fr,act===true?2:+act||0)};
personSprite=function(L,dir,fr,act){const id=JSON.stringify(L)+dir+fr+'p'+(+act||0);if(PERC[id])return PERC[id];
 if(dir===3){const[c2,x2]=mkCv(18,30);x2.translate(18,0);x2.scale(-1,1);x2.drawImage(personRaw(L,2,fr,act),0,0);return PERC[id]=outline(c2)}return PERC[id]=outline(personRaw(L,dir,fr,act))};
drawPerson=function(x,X,Y,L,dir,walk,act){const fr=walk&&(!act||act===4)?((walk*7|0)%4):0;const bob=fr%2?1:0;
 x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(X,Y,6.5,2.4,0,0,7);x.fill();x.drawImage(personSprite(L,dir,fr,act===true?2:act||0),Math.round(X)-10,Math.round(Y)-31-bob)};

// ---- vị trí bàn tay theo hướng và tư thế (điểm ảnh trong sprite 18×30)
const HAND={side:[[9,22],[12,3],[1,17],[2,18],[8,3]],front:[[15,22],[15,3],[13,21],[13,20],[9,3]],back:[[15,22],[15,3],[15,12],[13,19],[9,3]]};
function handAt(X,Y,dir,pose){const t=dir>=2?'side':dir===0?'front':'back';let[hx,hy]=HAND[t][pose];if(dir===3)hx=17-hx;return[Math.round(X)-10+1+hx,Math.round(Y)-31+1+hy]}
const TOOLKIND={cuoc:'chop',riu:'chop',liem:'sweep',binh:'pour',cau:'cast',rua:'slash',kiemdong:'slash',kiemsat:'slash',kiemngoc:'slash'};
// góc cho hướng nhìn sang trái (âm = ra phía trước); các hướng khác suy ra từ đây
const SWING={chop:[[.9,1],[-.6,2],[-1.9,2]],slash:[[1.3,1],[-.4,2],[-2.3,2]],sweep:[[-.3,3],[-1.4,2],[-2.5,2]],pour:[[0,3],[-.5,3],[-.8,3]],cast:[[.9,1],[-.2,2],[-1.1,2]],item:[[0,3],[0,3],[0,3]]};
function toolPose(id){const it=ITEMS[id];if(!it)return null;const kind=TOOLKIND[id]||(it.t==='tool'?'pour':'item');
 if(G.fish)return{kind,pose:3,a:-1.0,ph:2};if(G.swing>0){const p=1-G.swing/.28,ph=p<.3?0:p<.6?1:2;const[a,pose]=SWING[kind][ph];return{kind,pose,a,ph}}
 if(it.t==='tool'||it.t==='weapon')return{kind,pose:0,a:kind==='pour'?0:-.3,idle:1};
 return null}
const qa=a=>Math.round(a/(Math.PI/8))*(Math.PI/8);
function drawHeld(id,X,Y,dir,T){const H=heldSprite(id),[hx,hy]=handAt(X,Y,dir,T.pose);let a=T.a;
 if(dir===0)a=T.idle?.25:-a;else if(dir===1)a=T.idle?-.25:a*.35;else if(T.idle&&id==='cau')a=-.95;
 ctx.save();ctx.translate(hx,hy);if(dir===3)ctx.scale(-1,1);ctx.rotate(qa(a));const s=id==='binh'?.6:T.idle?.8:1;ctx.scale(s,s);ctx.drawImage(H.c,-H.g[0],-H.g[1]);ctx.restore();
 if(id==='cau'){const r=qa(a),L=H.g[1]-2;G.rodTip=[hx+(dir===3?-1:1)*L*Math.sin(r)*s,hy-L*Math.cos(r)*s]}}
drawPlayer=function(){const X=S.px*16,Y=S.py*16,it=selItem(),T=it&&!G.pause?toolPose(it.id):null;
 const carry=it&&!T&&['crop','fish','forage','animal','artisan','food','meat'].includes((ITEMS[it.id]||{}).t)&&G.swing<=0&&!G.fish;
 const pose=T?T.pose:carry?4:(G.swing>0?3:0);
 const behind=T&&(S.dir===1||(T.pose===1&&S.dir!==1));
 if(T&&behind)drawHeld(it.id,X,Y,S.dir,T);
 drawPerson(ctx,X,Y,PLOOK(),S.dir,G.moving?G.walk:0,pose);
 if(T&&!behind)drawHeld(it.id,X,Y,S.dir,T);
 if(carry){const b=G.moving?Math.abs(Math.sin(G.walk*14)):0;drawIcon(ctx,it.id,Math.round(X)-6,Math.round(Y)-43-b,12)}
 if(T&&T.kind==='slash'&&T.ph>=1&&S.map!=='hang'){ctx.save();ctx.globalAlpha=.45*(T.ph===1?1:.5);ctx.strokeStyle='#ffffff';ctx.lineWidth=2;const ang=[Math.PI/2,-Math.PI/2,Math.PI,0][S.dir];ctx.beginPath();ctx.arc(X,Y-10,13,ang-1,ang+1);ctx.stroke();ctx.restore()}
 if(T&&T.kind==='pour'&&T.ph>=1&&it.id==='binh'&&Math.random()<.5){const[dx,dy]=DIRV[S.dir];G.fx.push({k:'drop',x:S.px+dx*.9,y:S.py-.5+dy*.6,vx:dx*.5+(Math.random()-.5),vy:.5+Math.random(),t:0,d:.35})}};
