'use strict';
// ================= TRÙM CHỌN MỤC TIÊU =================
// Trùm ưu tiên người chơi đánh tầm xa (cung, phép, thánh quang) đang ở gần đấu trường, kể cả đồng đội trực tuyến cùng vùng.
// Bị "thu hút" thì đổi mục tiêu: nghề cận chiến dùng kỹ năng thứ hai (hoặc tuyệt kỹ) sẽ KHIÊU KHÍCH trùm trong 4 giây,
// hoặc ai gây sát thương dồn dập (≥6% máu trùm trong 3 giây) cũng kéo trùm về phía mình.
// Mỗi máy tự chọn theo cùng một luật; nếu mục tiêu là người chơi khác, trùm trên máy này chỉ đuổi/đánh "hình ảnh" của họ — máy của họ tự tính sát thương.
const BT={tg:null,tgT:0,px:null,last:null,dmg:[],showT:0};
const btRanged=c=>{const C=CLASSES[c];return !!C&&(C.kind==='bow'||C.kind==='magic'||(C.rng||0)>=300)};
const btMelee=c=>{const C=CLASSES[c];return !!C&&!btRanged(c)};
function btCands(f){const now=performance.now(),L=[];
 if(!P.dead)L.push({me:1,id:MP&&MP.pid||'me',x:P.x,y:P.y,c:S.cls,n:S.name,tt:P.tauntT>0,th:btThreat(f)});
 if(typeof MP!=='undefined'&&MP.others)for(const o of MP.others.values()){if(o.d||!o.c||Math.abs(o.x-f.x)>900||o.x<ARENA[0]-120)continue;L.push({id:o.id,o,x:o.x,y:o.y,c:o.c,n:o.n,tt:o.tt&&o.tt>now,th:0})}
 return L}
function btThreat(f){const t=performance.now();BT.dmg=BT.dmg.filter(d=>t-d[0]<3000);if(!BT.dmg.length)return 0;return BT.dmg.reduce((s,d)=>s+d[1],0)/Math.max(1,f.max)}
function btPick(f){const L=btCands(f);if(!L.length)return null;const cur=BT.tg&&L.find(q=>q.id===BT.tg);
 // 1) bị khiêu khích: người khiêu khích gần nhất
 const tt=L.filter(q=>q.tt);if(tt.length)return tt.sort((a,b)=>Math.abs(a.x-f.x)-Math.abs(b.x-f.x))[0];
 // 2) bị dồn sát thương
 const me=L.find(q=>q.me);if(me&&me.th>=.06)return me;
 // 3) giữ mục tiêu hiện tại một lúc cho khỏi chập chờn
 if(cur&&performance.now()<BT.tgT)return cur;
 // 4) ưu tiên tầm xa, rồi tới người gần nhất (cùng điều kiện thì mã nhỏ hơn để mọi máy chọn giống nhau)
 const rg=L.filter(q=>btRanged(q.c)),pool=rg.length?rg:L;
 return pool.sort((a,b)=>(Math.abs(a.x-f.x)-Math.abs(b.x-f.x))||(a.id<b.id?-1:1))[0]}
const _fuBT=fu;fu=function(f,dt){const F=FOES[f.type];if(!F||!F.boss||f.dead||f.hb||!G.arena||f.mode==='idle'||f.mode==='intro'||P.dead&&!(MP&&MP.others&&MP.others.size))return _fuBT(f,dt);
 const tg=btPick(f);if(!tg)return _fuBT(f,dt);
 if(tg.id!==BT.tg){const first=BT.tg==null;BT.tg=tg.id;BT.tgT=performance.now()+2500;BT.showT=1.6;if(!first||!tg.me)callout(tg.tt?'Trùm bị khiêu khích → '+(tg.me?'bạn':tg.n):'Trùm nhắm vào '+(tg.me?'bạn':tg.n)+(btRanged(tg.c)?' (tầm xa)':''),tg.me?'#ff6b6b':'#ffd166',f.x,f.y-200)}
 BT.last=tg;if(tg.me)return _fuBT(f,dt);
 const real=P,px=Object.create(real);px.x=tg.x;px.y=tg.y;px.dead=0;px.inv=0;px.hidden=0;px.btProxy=1;BT.px=px;P=px;
 try{return _fuBT(f,dt)}finally{P=real;BT.px=null}};
const _hurtPBT=hurtP;hurtP=function(d,src){if(BT.px&&P===BT.px)return;return _hurtPBT(d,src)};
// sát thương dồn dập của mình lên trùm
const _dmgFoeBT=dmgFoe;dmgFoe=function(f,mul,o){const h0=f&&!f.dead?f.hp:0;const r=_dmgFoeBT(f,mul,o);if(f&&FOES[f.type]&&FOES[f.type].boss&&h0>f.hp)BT.dmg.push([performance.now(),h0-Math.max(0,f.hp)]);return r};
// khiêu khích: nghề cận chiến dùng kỹ năng thứ hai hoặc tuyệt kỹ
const _castBT=cast;cast=function(i){const c0=P&&P.cd?P.cd[i]:0,r0=P?P.rage:0;const r=_castBT(i);if(!P||!btMelee(S.cls))return r;const id=skl()[i],sk=SKILLS[id];
 const used=(P.cd[i]||0)>(c0||0)+.01||(sk&&sk.ult&&r0>=100&&P.rage<r0);if(used&&(i===1||(sk&&sk.ult))){P.tauntT=4;if(G.arena&&G.boss&&!G.boss.dead){callout('KHIÊU KHÍCH!','#ff9a5c',P.x,P.y-140);ring(P.x,P.y,90,'#ff9a5c')}}return r};
const _puBT=typeof pu==='function'?pu:null;if(_puBT)pu=function(dt){if(P&&P.tauntT>0)P.tauntT-=dt;return _puBT.apply(this,arguments)};
// gửi trạng thái khiêu khích cho người chơi khác
if(typeof mpState==='function'){const _msBT=mpState;mpState=function(full){const o=_msBT(full);if(P&&P.tauntT>0)o.tt=Math.round(P.tauntT*10)/10;return o}}
if(typeof mpRecv==='function'){const _mrBT=mpRecv;mpRecv=function(q){_mrBT(q);try{const o=q&&MP.others.get(q.id);if(o)o.tt=q.tt>0?performance.now()+Math.min(4,+q.tt)*1000:0}catch(e){}}}
// dấu ▼ đỏ trên đầu người đang bị trùm nhắm
const _drawTeleBT=drawTele;drawTele=function(c){_drawTeleBT(c);const b=G&&G.boss;if(!b||b.dead||!G.arena||!BT.last)return;let x,y;
 if(BT.last.me){x=P.x;y=P.y}else{const o=MP.others.get(BT.last.id);if(!o)return;x=o.x;y=o.y}
 const t=G.t,bob=Math.sin(t*6)*4;c.save();c.translate(x,y-150+bob);c.fillStyle=BT.last.tt?'#ff9a5c':'#ff4d4d';c.strokeStyle='#1a0a10';c.lineWidth=2.5;c.beginPath();c.moveTo(-9,-8);c.lineTo(9,-8);c.lineTo(0,6);c.closePath();c.fill();c.stroke();c.restore()};
const _newWorldBT=newWorld;newWorld=function(){BT.tg=null;BT.last=null;BT.dmg=[];return _newWorldBT.apply(this,arguments)};
