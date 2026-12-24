'use strict';
// ================= ĐẦM SEN & CẦU GỖ =================
// Sen mọc trên mặt nước ở đầm (Miền Hoang), ao vườn, sông làng. Bông nở xuân–thu; đứng cạnh, bấm hành động để hái (4 ngày nở lại).
// Cầu gỗ: làm ở Bảng thiết kế › Khối xây, đặt lên ô nước để đi qua. Rìu gỡ cầu (trả lại tấm cầu).
ITEMS.caugo={n:'Cầu gỗ',t:'place',price:3,d:'Đặt lên mặt nước để bắc cầu đi qua.'};
BLK.splice(BLK.findIndex(b=>b.id==='sango')+1,0,{id:'caugo',n:'Cầu gỗ ×4',out:4,need:{go:6}});
GOALS.push({k:'cau',n:'Bắc cầu gỗ qua nước (5 tấm)',t:s=>s.st&&s.st.cau>=5},{k:'sen',n:'Hái 5 bông sen',t:s=>s.st&&s.st.sen>=5});
const SEN_MAPS=['farm','lang','kinh'];
// ---- sen mọc ở đâu
function senWild(x,y){const sd=S.wild.seed;if(Math.hypot(x-WO,y-WO)<16)return false;const e=fbm(x/38,y/38,sd);return e<.3&&e>.12&&hash2(x,y,sd+31)<.42}
{const f=wDeco;wDeco=function(C){f(C);for(let j=0;j<16;j++)for(let i=0;i<16;i++){if(C.t[j*16+i]!=='W')continue;const x=C.cx*16+i,y=C.cy*16+j,k=x+','+y;
 if(!C.d[k]&&wInfo(x,y)[1]===2&&senWild(x,y))C.d[k]={k:'sen',v:(hash2(x,y,S.wild.seed+33)*1000|0)}}}}
function senStatic(m){const W=(x,y)=>m.get(x,y)==='W';for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){if(!W(x,y))continue;const k=key(x,y);if(m.deco[k])continue;
 const h=hash2(x,y,m.id.length*7+5);// ao vườn: rải đều; sông làng: chỉ khúc bên trái, gần bờ
 if(m.id==='farm'&&h<.34)m.deco[k]={k:'sen',v:h*1000|0};
 else if(m.id==='lang'&&x<LX(15)&&(!W(x,y-1)||!W(x,y+1))&&h<.5)m.deco[k]={k:'sen',v:h*1000|0}}}
{const f=genFarm;genFarm=function(){const m=f();senStatic(m);return m}}
{const f=genLang;genLang=function(){const m=f();senStatic(m);return m}}
const senBloom=(d)=>S.season!==3&&d.v%3!==1;
const senReady=(k,d)=>senBloom(d)&&!(S.senp&&S.senp[S.map+'|'+k]>S.days-4);
// ---- hái sen
{const f=act;act=function(){if(G.fish||G.pause||G.place||G.zz)return f();const m=curMap();if(!m)return f();const[tx,ty]=frontTile(),k=key(tx,ty),d=m.deco[k],it=selItem();
 if(!d||d.k!=='sen'||(it&&(it.id==='cau'||it.id==='caugo')))return f();
 if(!senReady(k,d)){if(it&&ITEMS[it.id]&&ITEMS[it.id].t==='tool')return f();toast(S.season===3?'Mùa đông sen không nở.':senBloom(d)?'Bông này mới hái, vài ngày nữa mới nở lại.':'Chỉ có lá sen, chưa có bông.');return}
 if(!addItem('hoasen',1))return;S.senp=S.senp||{};S.senp[S.map+'|'+k]=S.days;S.st.sen=(S.st.sen||0)+1;G.swing=.25;sfx('pick');pop(tx,ty,'#ff9ac0');
 G.fx.push({k:'item',id:'hoasen',x:tx+.5,y:ty+.6,t:0,d:.8});if(!S.senTip){S.senTip=1;toast('Hái được hoa sen. Bông nở lại sau 4 ngày.')}}}
// dọn dấu hái cũ
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);if(S&&S.senp)for(const k in S.senp)if(S.senp[k]<=S.days-4)delete S.senp[k];return r}}
// ---- cầu gỗ
const CAU_T='B';
function cauSave(m,x,y,on){if(m.wild)return;S.cau=S.cau||{};const L=S.cau[m.id]=S.cau[m.id]||{};if(on)L[key(x,y)]=1;else delete L[key(x,y)]}
function cauApply(m){if(!m||!S.cau||!S.cau[m.id])return;for(const k in S.cau[m.id]){const[x,y]=k.split(',').map(Number);if(m.get(x,y)==='W'){m.set(x,y,CAU_T);delete m.deco[k]}}}
{const f=rebuildFarm;rebuildFarm=function(...a){const r=f.apply(this,a);try{cauApply(G.maps.farm)}catch(e){}return r}}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);if(S&&r!==false&&G.maps)for(const id of SEN_MAPS)cauApply(G.maps[id]);return r}});
{const f=useItem;useItem=function(it,m,tx,ty,o){if(!it||!m)return f(it,m,tx,ty,o);const t=m.get(tx,ty),k=key(tx,ty);
 if(it.id==='caugo'){G.swing=.25;
  if(!(m.wild||SEN_MAPS.includes(m.id))){toast('Chỉ bắc cầu ở vườn, làng hoặc Miền Hoang.');sfx('no');return}
  if(m.wild&&typeof NET!=='undefined'&&NET.on&&typeof netBlocked==='function'&&netBlocked(tx,ty))return;
  if(t!=='W'||o||m.solidB.has(k)){toast(t===CAU_T?'Đã có cầu ở đây.':'Cầu chỉ đặt lên mặt nước.');sfx('no');return}
  if(!useEnergy(1))return;takeItem('caugo',1);m.set(tx,ty,CAU_T);delete m.deco[k];cauSave(m,tx,ty,1);S.st.cau=(S.st.cau||0)+1;sfx('plant');pop(tx,ty,'#b07840');
  if(!S.cauTip){S.cauTip=1;toast('Đã bắc cầu. Rìu gỡ cầu ra được.')}return}
 if(it.id==='riu'&&t===CAU_T&&!o){if(m.wild&&typeof NET!=='undefined'&&NET.on&&typeof netBlocked==='function'&&netBlocked(tx,ty))return;
  if(!useEnergy(1))return;m.set(tx,ty,'W');cauSave(m,tx,ty,0);addItem('caugo',1);sfx('chop');G.swing=.28;pop(tx,ty,'#9a6634');return}
 return f(it,m,tx,ty,o)}}
// ---- vẽ cầu (gọi từ render.js)
function drawCau(c,m,x,y,X,Y){const W=(a,b)=>m.get(a,b)==='W',B=(a,b)=>m.get(a,b)===CAU_T;
 // hướng cầu: nối với cầu/bờ trái phải → ngang; ngược lại dọc
 let hz=(B(x-1,y)||B(x+1,y))&&!(B(x,y-1)||B(x,y+1));if(!B(x-1,y)&&!B(x+1,y)&&!B(x,y-1)&&!B(x,y+1))hz=W(x,y-1)&&W(x,y+1)&&!(W(x-1,y)&&W(x+1,y));
 if(!hz&&!(B(x,y-1)||B(x,y+1))&&!(W(x-1,y)&&W(x+1,y))&&(B(x-1,y)||B(x+1,y)))hz=true;
 const pl=['#a8703c','#b87e46','#9a6634','#b07840'],dk='#5a3a1e',rl='#7a4e28';
 c.fillStyle='rgba(10,30,60,.35)';if(hz)c.fillRect(X,Y+14,16,2);else c.fillRect(X+14,Y,2,16);
 if(hz){for(let i=0;i<4;i++){c.fillStyle=pl[(i+x)&3];c.fillRect(X+i*4,Y+2,4,12);c.fillStyle=dk;c.fillRect(X+i*4+3,Y+2,1,12);c.fillStyle='rgba(255,230,180,.25)';c.fillRect(X+i*4,Y+2,1,12)}
  c.fillStyle=rl;c.fillRect(X,Y+1,16,2);c.fillRect(X,Y+13,16,2);c.fillStyle=dk;c.fillRect(X,Y+3,16,1);
  if(!B(x-1,y)||(x&1)===0){c.fillStyle=dk;c.fillRect(X,Y,2,4);c.fillRect(X,Y+12,2,4)}}
 else{for(let i=0;i<4;i++){c.fillStyle=pl[(i+y)&3];c.fillRect(X+2,Y+i*4,12,4);c.fillStyle=dk;c.fillRect(X+2,Y+i*4+3,12,1);c.fillStyle='rgba(255,230,180,.25)';c.fillRect(X+2,Y+i*4,12,1)}
  c.fillStyle=rl;c.fillRect(X+1,Y,2,16);c.fillRect(X+13,Y,2,16);
  if(!B(x,y-1)||(y&1)===0){c.fillStyle=dk;c.fillRect(X,Y,4,2);c.fillRect(X+12,Y,4,2)}}}
// ---- vẽ sen
{const f=objSprite;objSprite=function(k,v=0){if(k!=='sen')return f(k,v);const id='sen|0';if(OBJC[id])return OBJC[id];const[c]=mkCv(1,1);return OBJC[id]={c,ox:0,oy:0}}}
function senPad(x,cx,cy,r,a,c1,c2){x.fillStyle=c1;x.beginPath();x.ellipse(cx,cy,r,r*.62,0,a+.35,a+6.0);x.lineTo(cx,cy);x.closePath();x.fill();x.fillStyle=c2;x.fillRect(Math.round(cx-r*.5),Math.round(cy-1),Math.max(1,r*.5|0),1)}
{const f=drawObj;drawObj=function(x,k,X,Y,t,v){if(k!=='sen')return f(x,k,X,Y,t,v);const m=curMap();const tx=X/16|0,ty=Y/16|0,d=m&&m.deco[key(tx,ty)];const vv=d?d.v:0;
 const win=S.season===3,au=S.season===2,g1=win?'#6a7a4a':au?'#5c8a2e':'#3f9a3a',g2=win?'#4a5a34':au?'#3e6a20':'#2a7428';
 const bob=Math.sin(t*1.6+tx*.7+ty*.3)*.6,r=(vv*7)%5;
 senPad(x,X+5+(r&1),Y+10+bob,4.5,vv%6,g1,g2);senPad(x,X+11,Y+5-bob*.5,3.5+(r>2?1:0),vv%5+2,g1,g2);
 if(r>1)senPad(x,X+12,Y+12+bob*.5,2.6,vv%4+1,g1,g2);
 if(!d)return;const ready=senReady(key(tx,ty),d),bud=senBloom(d)&&!ready;
 if(ready){const bx=X+8,by=Y+6+bob;x.fillStyle='#3f8a2e';x.fillRect(bx,by+2,1,4);
  x.fillStyle='#ff9ac0';x.fillRect(bx-3,by-1,3,3);x.fillRect(bx+1,by-1,3,3);x.fillStyle='#ffc0d8';x.fillRect(bx-1,by-3,3,4);x.fillStyle='#f07aa8';x.fillRect(bx-2,by+1,5,2);
  x.fillStyle='#ffe066';x.fillRect(bx,by-1,1,1)}
 else if(bud&&!win){const bx=X+8,by=Y+7+bob;x.fillStyle='#3f8a2e';x.fillRect(bx,by+1,1,4);x.fillStyle='#e88aa8';x.fillRect(bx-1,by-1,3,3);x.fillStyle='#ffc0d8';x.fillRect(bx,by-2,1,1)}}}
// ---- biểu tượng
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(k!=='caugo')return f(x,k,X,Y,Sz);const s=(Sz||16)/16;x.save();x.translate(X,Y);x.scale(s,s);
 const pl=['#a8703c','#b87e46','#9a6634','#b07840'];x.fillStyle='#3a82c8';x.fillRect(1,10,14,5);for(let i=0;i<4;i++){x.fillStyle=pl[i];x.fillRect(1+i*3.5,5,3.5,8);x.fillStyle='#5a3a1e';x.fillRect(4+i*3.5,5,.6,8)}
 x.fillStyle='#7a4e28';x.fillRect(1,3,14,2);x.fillRect(1,12,14,1.5);x.fillStyle='#5a3a1e';x.fillRect(1,2,2,4);x.fillRect(13,2,2,4);x.restore()}}
