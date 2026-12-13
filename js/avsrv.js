'use strict';
// ================= LƯU NHÀ THÁM HIỂM TRÊN MÁY CHỦ (supabase/hd-setup-5-npc.sql) =================
// • Con quái nào họ hạ trước mặt người chơi được báo lên máy chủ và cộng thật vào EXP / cấp của họ
//   (mỗi con = 1/95 giờ farm), chung cho mọi người chơi, không bao giờ mất.
// • Chỉ máy đang tính sát thương thật (chơi một mình, hoặc máy chủ quái khi chơi mạng) mới báo → không đếm trùng.
// • Chỉ báo khi đã đăng nhập; máy chủ có trần mỗi giờ. Chưa chạy file SQL thì game vẫn chạy như cũ.
const AVSRV={k:{},pend:{},pb:{},ok:null,loadT:0};
try{const c=JSON.parse(localStorage.getItem('hd_avsrv')||'{}');if(c&&typeof c==='object')for(const id in c)if(AVM[id])AVSRV.k[id]=Math.max(0,+c[id]||0)}catch(e){}
const AVSRV_RATE=95;
function avHB(id){return (AVSRV.k[id]||0)/AVSRV_RATE}
async function avSrvSb(){if(typeof CL_CFG==='undefined'||!CL_CFG)return null;if(typeof sb==='undefined'||!sb){if(typeof clLoad==='function')await clLoad()}return typeof sb!=='undefined'?sb:null}
async function avSrvLoad(){try{const c=await avSrvSb();if(!c)return;const{data,error}=await c.rpc('hd_av_all');if(error){AVSRV.ok=false;return}AVSRV.ok=true;
 let ch=0;for(const r of data||[]){if(!AVM[r.id])continue;const v=Math.max(0,+r.kills||0);if(v!==AVSRV.k[r.id]){AVSRV.k[r.id]=v;ch=1}}
 if(ch){localStorage.setItem('hd_avsrv',JSON.stringify(AVSRV.k));if(typeof AVD_C!=='undefined')AVD_C.clear()}}catch(e){}}
async function avSrvFlush(){if(AVSRV.ok!==true||typeof clUser==='undefined'||!clUser)return;const c=await avSrvSb();if(!c)return;
 for(const id of Object.keys(AVSRV.pend)){let n=AVSRV.pend[id];delete AVSRV.pend[id];
  while(n>0){const k=Math.min(20,n);n-=k;try{const{data,error}=await c.rpc('hd_av_kill',{p_id:id,p_n:k,p_boss:0});if(error||data<0){n=0;break}AVSRV.k[id]=Math.max(AVSRV.k[id]||0,+data||0)}catch(e){n=0;break}}}
 for(const id of Object.keys(AVSRV.pb)){let n=AVSRV.pb[id];delete AVSRV.pb[id];while(n-->0){try{const{error}=await c.rpc('hd_av_kill',{p_id:id,p_n:1,p_boss:1});if(error)break}catch(e){break}}}
 localStorage.setItem('hd_avsrv',JSON.stringify(AVSRV.k))}
// ghi nhận quái họ hạ (không đếm trùng giữa các máy)
{const _h=avHit;avHit=function(o,f,mul,inP){const alive=f&&!f.dead;const r=_h(o,f,mul,inP);
 try{if(alive&&f.dead&&!f.mir&&!(typeof avfCanHit==='function'&&!avfCanHit(f))&&AVM[o.id]&&f.type!=='dummy')AVSRV.pend[o.id]=Math.min(200,(AVSRV.pend[o.id]||0)+1)}catch(e){}return r}}
setTimeout(avSrvLoad,3000);setInterval(avSrvLoad,120000);setInterval(avSrvFlush,30000);
addEventListener('pagehide',()=>{try{avSrvFlush()}catch(e){}});
// trùm hạ cùng tổ đội: chỉ người trong tổ đội mới vào hang đánh trùm cùng người chơi
{const _k=bossKilled;bossKilled=function(f){const r=_k.apply(this,arguments);try{if(!(G&&G.inst))for(const id of avParty)if(AVM[id])AVSRV.pb[id]=(AVSRV.pb[id]||0)+1}catch(e){}return r}}
