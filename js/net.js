'use strict';
// ================= NHIỀU NGƯỜI CHƠI: phòng 4 người bằng mã 6 ký tự (Supabase Realtime) =================
// Chủ phòng = người vào phòng sớm nhất. Chủ phòng mô phỏng sinh vật, quyết định bắt / mở rương / nhặt đồ.
// Mọi máy gửi vị trí của mình; sự kiện quan trọng (bắt, mở rương, cứu, chia tiền) gửi dạng sự kiện riêng.
// Chỉ dùng khóa công khai (publishable) của Supabase.
const NET_CFG={url:'https://iqkooicoswwxcdooxzty.supabase.co',key:'sb_publishable_kv7uLBazyDa0wy4kUtFhEQ_NdE_tAl3'};
const NT={sb:null,ch:null,code:'',id:'d'+Math.random().toString(36).slice(2,10),host:null,mem:[],peers:{},st:'',mode:'deu',ready:0,joinT:0,posT:0,crT:0,seed:0};
const myId=()=>NT.id;
const netOn=()=>!!(NT.ch&&NT.st==='ok');
const isHost=()=>!netOn()||NT.host===NT.id;
const netPeersArr=()=>netOn()?Object.values(NT.peers).filter(p=>p.sess===G.sess&&G.t-p.seen<6):[];
const netMates=()=>netPeersArr().length;
const allDivers=()=>[Object.assign(D,{id:myId()}),...netPeersArr()];
function netSend(ev,o){if(!netOn())return;try{NT.ch.send({type:'broadcast',event:ev,payload:Object.assign({from:NT.id},o)})}catch(e){}}
function netEv(e){netSend('st',e)}
function netShare(v){if(!netOn()||NT.mode!=='deu')return v;const n=1+netMates();const s=Math.floor(v/n);if(n>1)netSend('share',{v:s,by:S.name});return s}
function roomCode(){const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<6;i++)s+=A[Math.floor(Math.random()*A.length)];return s}
function netClient(){if(NT.sb)return NT.sb;if(!window.supabase)return null;
 NT.sb=window.supabase.createClient(NET_CFG.url,NET_CFG.key,{auth:{persistSession:false},realtime:{params:{eventsPerSecond:20}}});return NT.sb}
async function netJoin(code){code=String(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);if(code.length!==6){toast('Mã phòng gồm 6 ký tự.','bad');return}
 const sb=netClient();if(!sb){toast('Không tải được thư viện mạng.','bad');return}await netLeave(1);
 NT.code=code;NT.seed=strSeed('dd'+code);NT.st='join';NT.peers={};NT.mem=[];NT.ready=0;NT.joinT=Date.now();ui.draw();
 const ch=NT.ch=sb.channel('dd_'+code,{config:{broadcast:{self:false},presence:{key:NT.id}}});
 ch.on('presence',{event:'sync'},()=>{const st=ch.presenceState();NT.mem=Object.entries(st).map(([k,v])=>Object.assign({id:k},v[0]||{})).sort((a,b)=>(a.t-b.t)||(a.id<b.id?-1:1));
   const me=NT.mem.findIndex(m=>m.id===NT.id);if(me>=4){toast('Phòng đã đủ 4 người.','bad');netLeave();return}
   const h0=NT.host;NT.host=NT.mem[0]&&NT.mem[0].id;if(h0&&h0!==NT.host&&NT.host===NT.id)toast('Bạn trở thành chủ phòng.');
   for(const m of NT.mem)if(m.id!==NT.id){const p=NT.peers[m.id]||(NT.peers[m.id]={id:m.id,x:0,y:0,tx:0,ty:0,dir:1,fr:0,seen:-99,sess:-1});p.name=m.n;p.col=m.c;p.ready=m.r;p.look=m.l|0}
   for(const id in NT.peers)if(!NT.mem.some(m=>m.id===id))delete NT.peers[id];
   const host=NT.mem[0];if(host&&host.mode)NT.mode=host.mode;ui.draw()})
  .on('broadcast',{event:'p'},({payload:q})=>{const p=NT.peers[q.from];if(!p)return;Object.assign(p,{tx:q.x,ty:q.y,vx:q.vx,vy:q.vy,dir:q.d,state:q.s,land:q.l,tool:q.tl,act:q.a,sess:q.se,seen:G.t});if(p.seen0==null){p.seen0=1;p.x=q.x;p.y=q.y}})
  .on('broadcast',{event:'cr'},({payload:q})=>{if(isHost()||q.se!==G.sess||!W)return;const M=new Map(W.cr.map(c=>[c.id,c]));const L=[];
   for(const a of q.c){let c=M.get(a[0]);if(!c){c={id:a[0],k:a[1],x:a[2],y:a[3],vx:0,vy:0,hx:a[2],hy:a[3],cd:0,t:0,fr:0};}c.k=a[1];c.tx=a[2];c.ty=a[3];c.dir=a[4];c.s=a[5];c.stun=a[6];c.st=a[7];c.hide=a[8];c.tagP=a[9]||0;c.tagged=a[10]||0;L.push(c)}W.cr=L;W.nextId=Math.max(W.nextId,q.n||0)})
  .on('broadcast',{event:'req'},({payload:q})=>{if(!isHost())return;const p=NT.peers[q.from];let pos=p&&p.seen>0?{x:p.tx,y:p.ty,name:p.name}:null;if(pos&&isFinite(q.px)&&dist(q.px,q.py,pos.x,pos.y)<140){pos.x=q.px;pos.y=q.py}hostHandle(q.a,q,q.from,pos)})
  .on('broadcast',{event:'ev'},({payload:e})=>{if(e.from===NT.host)applyEv(e)})
  .on('broadcast',{event:'st'},({payload:e})=>{const p=NT.peers[e.from];if(!p)return;p.state=e.a==='down'?'down':'swim';if(e.a==='down')toast((p.name||'Đồng đội')+' ngất! Tới gần giữ nút Cứu.','bad')})
  .on('broadcast',{event:'rescue'},({payload:e})=>{if(e.to===NT.id)revive(e.by)})
  .on('broadcast',{event:'hurt'},({payload:e})=>{if(e.to===NT.id&&e.from===NT.host)hurtDiver(D,e.d|0,e.s)})
  .on('broadcast',{event:'share'},({payload:e})=>{const v=clamp(e.v|0,0,100000);S.money+=v;toast((e.by||'Đồng đội')+' bán hàng, chia cho bạn '+fmt(v)+' vàng.','lv');save()})
  .on('broadcast',{event:'go'},({payload:e})=>{if(e.from!==NT.host)return;startDive(NT.seed,e.se,e.z);ui.close();toast('Chủ phòng bắt đầu chuyến lặn! Cùng xuống biển.','lv')})
  .on('broadcast',{event:'hello'},({payload:e})=>{if(!isHost()||!W)return;netSend('state',{to:e.from,se:G.sess,ss:G.sessSt,z:G.zone})})
  .on('broadcast',{event:'state'},({payload:e})=>{if(e.to!==NT.id||e.from!==NT.host)return;startDive(NT.seed,e.se,e.z);Object.assign(G.sessSt,e.ss||{});ui.draw()})
  .subscribe(async st=>{if(st==='SUBSCRIBED'){NT.st='ok';await ch.track(netMeta());setTimeout(()=>{if(!netOn())return;if(isHost()){startDive(NT.seed,(Date.now()/1000|0)%100000);}else netSend('hello',{})},700);toast('Đã vào phòng '+code+'.','lv');ui.draw()}
   else if(st==='CHANNEL_ERROR'||st==='TIMED_OUT'){NT.st='err';toast('Không kết nối được máy chủ phòng.','bad');ui.draw()}})}
const netMeta=()=>({n:S.name,l:S.look|0,c:NT.mem.length?NT.mem.findIndex(m=>m.id===NT.id):0,t:NT.joinT,r:NT.ready,mode:NT.mode});
async function netLeave(quiet){if(NT.ch){try{await NT.ch.untrack();await NT.sb.removeChannel(NT.ch)}catch(e){}NT.ch=null}const was=NT.st==='ok';NT.st='';NT.code='';NT.peers={};NT.mem=[];NT.host=null;
 if(was&&!quiet){startDive(S.seed,(Date.now()/1000|0)%100000);toast('Đã rời phòng, về đại dương của bạn.')}if(typeof ui!=='undefined')ui.draw()}
function netSetReady(){NT.ready=NT.ready?0:1;if(NT.ch)NT.ch.track(netMeta());ui.draw()}
function netSetMode(m){if(!isHost())return;NT.mode=m;if(NT.ch)NT.ch.track(netMeta());ui.draw()}
function netStart(){if(!isHost()||!netOn())return;const se=(Date.now()/1000|0)%100000;netSend('go',{se,z:G.zone});startDive(NT.seed,se,G.zone);ui.close();toast('Bắt đầu chuyến lặn cùng cả phòng!','lv')}
// mỗi khung hình: gửi vị trí, chủ phòng gửi sinh vật, nội suy người khác
function netUpdate(dt){if(!netOn()||!D)return;NT.posT-=dt;NT.crT-=dt;
 if(NT.posT<=0){NT.posT=.15;netSend('p',{x:Math.round(D.x),y:Math.round(D.y),vx:Math.round(D.vx),vy:Math.round(D.vy),d:D.dir,s:D.state,l:D.land?1:0,tl:D.tool,a:D.act,se:G.sess})}
 if(isHost()&&NT.crT<=0&&netMates()){NT.crT=.25;netSend('cr',{se:G.sess,n:W.nextId,c:W.cr.map(c=>[c.id,c.k,Math.round(c.x),Math.round(c.y),c.dir,c.s,c.stun>0?+c.stun.toFixed(1):0,Math.round(c.st||0),c.hide>0?1:0,c.tagP?+c.tagP.toFixed(2):0,c.tagged?1:0])})}
 for(const p of Object.values(NT.peers)){p.x=lerp(p.x,p.tx,Math.min(1,dt*10));p.y=lerp(p.y,p.ty,Math.min(1,dt*10));p.ft=(p.ft||0)+dt*(1.5+Math.hypot(p.vx||0,p.vy||0)/22);p.fr=(p.ft|0)%4}
 if(!isHost())for(const c of W.cr){if(c.tx==null)continue;c.vx=(c.tx-c.x)*8;c.vy=(c.ty-c.y)*8;c.x=lerp(c.x,c.tx,Math.min(1,dt*8));c.y=lerp(c.y,c.ty,Math.min(1,dt*8));c.fr=((G.t*6+c.id)|0)%2}}
