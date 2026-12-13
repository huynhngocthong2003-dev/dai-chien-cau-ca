'use strict';
// ================= NHÀ THÁM HIỂM ẢO: MỌI NGƯỜI CHƠI THẤY CHUNG =================
// Ai có mặt ở vùng nào, đứng ở đâu, đi đâu đều tính từ ĐỒNG HỒ CHUNG (giờ Việt Nam) + mã vùng, không dùng số ngẫu nhiên:
// hai người chơi cùng vùng nhìn thấy cùng một nhà thám hiểm ở cùng chỗ, cùng lúc.
// Họ luôn đi bộ/chạy: mới tới thì bước vào từ mép bản đồ, rời đi thì bước ra mép rồi mới biến mất, không dịch chuyển tức thời.
// Người trong tổ đội của bạn vẫn đi theo bạn (riêng mỗi người chơi), rời tổ đội thì tự đi bộ về lộ trình chung.
const AVS_SEG=24,AVS_KNOT=300,AVS_BLK=1800,AVS_MAX=3;
const avNow=()=>Date.now()/1000;
function avH(...a){let h=2166136261;for(const v of a){const s=String(v);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}h^=124;h=Math.imul(h,16777619)}return((h>>>0)%1000003)/1000003}
const avVNH=()=>Math.floor(Date.now()/36e5+7)%24;
const avOnVN=a=>{const h=avVNH();return a.hrs.some(([s,e])=>(h>=s&&h<e)||(h+24>=s&&h+24<e))};
const avRid=()=>REGIONS.indexOf(REG);
// ai có mặt ở vùng này trong khung 30 phút hiện tại (tối đa 3)
function avWho(rid,t){const blk=Math.floor(t/AVS_BLK);return AV.filter(a=>avOnVN(a)&&avH(a.id,rid,blk)<.6).sort((x,y)=>avH(x.id,rid,blk,'r')-avH(y.id,rid,blk,'r')).slice(0,AVS_MAX)}
// lộ trình chung: tâm hoạt động trôi chậm trên bản đồ, mỗi 24 giây đi tới một điểm gần tâm rồi dừng lại làm việc
function avCx(id,rid,k){const lo=200,hi=ARENA[0]-300;return lo+avH(id,rid,'c',k)*(hi-lo)}
function avCenter(id,rid,t){const k=Math.floor(t/AVS_KNOT),f=t/AVS_KNOT-k,s=(1-Math.cos(Math.PI*f))/2;return avCx(id,rid,k)*(1-s)+avCx(id,rid,k+1)*s}
function avWp(id,rid,i){const x=clamp(avCenter(id,rid,i*AVS_SEG)+(avH(id,rid,'w',i)-.5)*600,160,ARENA[0]-220);return{x,y:TOP+30+avH(id,rid,'y',i)*(BOT-TOP-60)}}
function avPos(id,rid,t){const i=Math.floor(t/AVS_SEG),f=t/AVS_SEG-i,b=avWp(id,rid,i);if(f>=.45)return{x:b.x,y:b.y,mv:0,dw:f};
 const a=avWp(id,rid,i-1),u=f/.45,s=u*u*(3-2*u);return{x:a.x+(b.x-a.x)*s,y:a.y+(b.y-a.y)*s,mv:1,face:Math.sign(b.x-a.x)||1}}
// cấp hiển thị chung: theo vùng + tính cách
function avLvHere(a){const [l0,l1]=avRegLv();const mid=l1>900?S.lv:(l0+l1)/2;return clamp(Math.round(mid+a.lo),1,999)}
const avShared=()=>typeof mpMatesHere==='function'&&mpMatesHere().length>0;
function avPlace(o,t){const p=avPos(o.id,avRid(),t);o.x=p.x;o.y=p.y;o.mv=p.mv;if(p.face)o.face=p.face}
function avEnter(a,t,edge){const o=avMk(a,0),rid=avRid();o.sync=1;o.st='farm';o.stT=99;o.hp=100;o.tgt=null;o.wait=0;o.pick=0;
 const m=avM(a.id);if(m&&!avParty.includes(a.id))m.lv=avLvHere(a);
 if(edge){const p=avPos(a.id,rid,t);o.x=p.x<VEND?Math.max(G.cam-80,-40):Math.min(G.cam+W+80,ARENA[0]+60);o.y=p.y;o.face=Math.sign(p.x-o.x)||1}else avPlace(o,t);return o}
// đổi vùng: thay người một mình bằng đúng những người đang có mặt theo lịch chung
{const _p=avPopulate;avPopulate=function(){_p();try{const t=avNow();const keep=G.av.filter(o=>avParty.includes(o.id));G.av=keep.concat(avWho(avRid(),t).filter(a=>!avParty.includes(a.id)).map(a=>avEnter(a,t,0)))}catch(e){}}}
{const _u=avU;avU=function(dt){if(!G.av)G.av=[];const t=avNow(),rid=avRid();
 const solo=G.av.filter(o=>!avParty.includes(o.id));
 // không cho logic cũ tự quyết định/đánh/biến mất với người một mình
 for(const o of solo){o.st='farm';o.stT=99;o.tgt=null;o.acd=9;o.down=0;o.hp=Math.max(o.hp,60);o.gone=0;o.wait=0;o.pick=0;o._x=o.x;o._y=o.y}
 G.avT=999;_u(dt);G.avT=999;
 const want=new Set(avWho(rid,t).map(a=>a.id));
 for(const o of solo){if(!G.av.includes(o))G.av.push(o)}
 for(const o of G.av){if(avParty.includes(o.id))continue;o.x=o._x??o.x;o.y=o._y??o.y;const a=AVM[o.id];
  if(!want.has(o.id)){o.leaving=1}
  // đích: lộ trình chung, hoặc mép bản đồ khi rời đi
  let gx,gy,dw=0;if(o.leaving){gx=o.x<(VEND+ARENA[0])/2?-120:ARENA[0]+120;gy=o.y}else{const p=avPos(o.id,rid,t);gx=p.x;gy=p.y;dw=p.mv?0:1}
  const dx=gx-o.x,dy=gy-o.y,l=Math.hypot(dx,dy);
  if(l>6){const sp=o.leaving?200:l>500?360:l>120?240:Math.max(60,l*2);const k=Math.min(l,sp*dt);o.x+=dx/l*k;o.y+=dy/l*k;o.mv=1;o.walk+=dt;if(Math.abs(dx)>3)o.face=Math.sign(dx)}
  else{o.x=gx;o.y=gy;o.mv=0}
  if(o.leaving&&(o.x<-100||o.x>ARENA[0]+100)){o.gone=1;continue}
  // đang dừng làm việc: vung vũ khí vào quái gần đó (chơi đơn mới gây sát thương, chơi mạng thì chỉ là động tác)
  o.acd2=(o.acd2??avH(o.id,'a')*1.2)-dt;
  if(dw&&o.acd2<=0&&!o.leaving){const f=avFoesNear(o,a.c==='archer'?360:a.c==='mage'||a.c==='cleric'?300:110,1).sort((x,y)=>Dd(x,o)-Dd(y,o))[0];
   if(f){o.acd2=1+avH(o.id,Math.floor(t))*.4;o.face=Math.sign(f.x-o.x)||o.face;o.atk={p0:0,t0:G.t,st:(o.ast=(o.ast||0)+1)%3};if(!avShared())try{avHit(o,f,1,false)}catch(e){}}else o.acd2=.5}}
 G.av=G.av.filter(o=>!o.gone);
 // người mới có mặt theo lịch: bước vào từ mép bản đồ
 for(const a of avWho(rid,t))if(!G.av.some(o=>o.id===a.id))G.av.push(avEnter(a,t,1))}}
