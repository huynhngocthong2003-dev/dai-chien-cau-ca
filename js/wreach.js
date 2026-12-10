'use strict';
// ================= TẦM KỸ NĂNG THEO VŨ KHÍ =================
// Đòn thường cận chiến đã đo đúng đầu vũ khí (reachOf). Ở đây: kỹ năng cận chiến cũng rộng/xa hơn theo độ dài vũ khí đang cầm
// so với vũ khí khởi đầu của nghề (tối đa +60%). Áp cho vùng sát thương aoe() gọi trong lúc kỹ năng chạy, kể cả đòn tung ra sau tư thế.
let WRF=1,WRON=0;
function wReachF(){const C=CLASSES[S.cls];if(!C||C.kind!=='melee')return 1;try{const a=reachOf()[0],b=reachOf({...visEq(),w:'w0'})[0];return b>0?Math.max(1,Math.min(1.6,a/b)):1}catch(e){return 1}}
function wRun(fn,self,args){const o=WRON,f0=WRF;WRON=1;WRF=wReachF();try{return fn.apply(self,args)}finally{WRON=o;WRF=f0}}
for(const id in SK){const f=SK[id];if(typeof f==='function')SK[id]=function(){return wRun(f,this,arguments)}}
const _poseWR=pose;pose=function(type,dur,at,ev){if(WRON&&typeof ev==='function'){const e0=ev;ev=function(){return wRun(e0,this,arguments)}}return _poseWR(type,dur,at,ev)};
const _aoeWR=aoe;aoe=function(x,y,r,mul,o){if(WRON&&WRF>1&&P){const dx=x-P.x;if(Math.abs(dx)<400)x=P.x+dx*WRF;r*=WRF}return _aoeWR(x,y,r,mul,o)};
