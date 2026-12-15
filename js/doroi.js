'use strict';
// ================= ĐỒ RƠI DÙNG CHUNG (THẾ GIỚI CHUNG) =================
// Trong Thế giới chung, đồ bỏ xuống đất ở Miền Hoang, làng và nhà trong làng nằm trên máy chủ (bảng vq_gnd, xem sql/vuonque_doroi.sql):
// ai đi ngang qua cũng nhặt được, kể cả người bỏ. Nhặt là xoá dòng trên máy chủ nên không ai nhặt trùng được.
// Đồ nằm đất quá 3 ngày (giờ thật) thì mất. Chưa có bảng thì đồ rơi vẫn giữ riêng như cũ.
const GN={L:[],map:'',t:0,busy:0,off:0,ch:null,take:new Set()};
const GN_TTL=3*864e5;
const gnMapOk=id=>id==='hoang'||id==='lang'||/^r_[a-z0-9_]{1,24}$/.test(id||'');
const gnOn=()=>typeof NET!=='undefined'&&NET.on&&NET.sb&&NET.user&&!GN.off&&gnMapOk(S&&S.map);
const gnErr=e=>/vq_gnd|42P01|PGRST20[25]|does not exist|schema cache/i.test((e&&(e.code||'')+' '+(e.message||''))||'');
function gnClean(r){if(!r||typeof r.id!=='string'||!gnMapOk(r.map)||!ITEMS[r.item])return null;const x=+r.x,y=+r.y,n=r.n|0;if(!isFinite(x)||!isFinite(y)||n<1||n>999)return null;
 return{gid:r.id,map:r.map,x,y,id:r.item,n,who:r.by===NET.user.id?'':vqName(r.by_name||''),at:Date.parse(r.created_at)||Date.now(),t:Math.random()*6}}
function gnAdd(g){if(!g||GN.L.some(q=>q.gid===g.gid))return;const p=GN.L.find(q=>q.pend&&q.id===g.id&&q.map===g.map&&Math.abs(q.x-g.x)<.05&&Math.abs(q.y-g.y)<.05);if(p){p.gid=g.gid;p.pend=0;return}GN.L.push(g)}
function gnDel(gid){const i=GN.L.findIndex(q=>q.gid===gid);if(i>=0)GN.L.splice(i,1)}
// tải đồ quanh chỗ đứng
async function gnFetch(){if(!gnOn()||GN.busy)return;GN.busy=1;const mp=S.map;
 try{let q=NET.sb.from('vq_gnd').select('id,map,x,y,item,n,by,by_name,created_at').eq('map',mp);
  if(mp==='hoang')q=q.gte('x',S.px-60).lte('x',S.px+60).gte('y',S.py-45).lte('y',S.py+45);
  const{data,error}=await q.limit(400);if(error)throw error;const now=Date.now(),keep=GN.L.filter(g=>g.pend||g.map!==mp),seen=new Set();
  for(const r of data||[]){const g=gnClean(r);if(!g)continue;if(now-g.at>GN_TTL){NET.sb.from('vq_gnd').delete().eq('id',g.gid).then(()=>{},()=>{});continue}
   const old=GN.L.find(q=>q.gid===g.gid);if(old){old.n=g.n;keep.push(old)}else keep.push(g);seen.add(g.gid)}
  GN.L=keep;GN.map=mp}
 catch(e){if(gnErr(e)){GN.off=1;console.warn('Chưa có bảng vq_gnd: chạy sql/vuonque_doroi.sql để đồ rơi dùng chung.')}}GN.busy=0}
function gnSub(){if(GN.ch||!NET.sb||GN.off)return;
 GN.ch=NET.sb.channel('vq_gnd',{config:{broadcast:{self:false},presence:{key:NET.user.id+'_g'}}}).on('postgres_changes',{event:'*',schema:'public',table:'vq_gnd'},p=>{if(!NET.on)return;
  if(p.eventType==='DELETE'){const id=p.old&&p.old.id;if(id)gnDel(id);return}if(p.eventType==='INSERT'){const g=gnClean(p.new);if(g&&g.map===S.map)gnAdd(g)}}).subscribe()}
function gnUnsub(){if(GN.ch&&NET.sb){NET.sb.removeChannel(GN.ch)}GN.ch=null;GN.L=[];GN.map=''}
{const f=netLeave;netLeave=function(...a){gnUnsub();return f.apply(this,a)}}
// bỏ đồ: lên máy chủ
{const f=dropItem;dropItem=function(id,n){if(!gnOn())return f(id,n);if(!ITEMS[id]||n<=0)return;const m=curMap(),[dx,dy]=DIRV[S.dir];let x=S.px+dx*.7,y=S.py+dy*.5;
 if(!m||blocked(m,x,y)){x=S.px;y=S.py}x=+x.toFixed(2);y=+y.toFixed(2);const mp=S.map;const g={gid:'p'+Math.random(),pend:1,map:mp,x,y,id,n,who:'',lock:1,at:Date.now(),t:0};GN.L.push(g);
 G.fx.push({k:'item',id,x,y:y-.6,t:0,d:.35});sfx('pick');
 NET.sb.from('vq_gnd').insert({map:mp,x,y,item:id,n,by:NET.user.id,by_name:String(NET.name||'').slice(0,24)}).select().single().then(({data,error})=>{
  if(error||!data){const i=GN.L.indexOf(g);if(i>=0)GN.L.splice(i,1);if(error&&gnErr(error))GN.off=1;
   // không lên được máy chủ: giữ riêng như cũ, đồ không mất
   const sv=S.map;S.map=mp;try{f(id,n)}finally{S.map=sv}if(!(error&&gnErr(error)))toast(/row-level|policy/i.test(error&&error.message||'')?'Bạn đã bỏ quá nhiều đồ ngoài đất. Món này giữ riêng.':'Mạng chập chờn, món này chỉ mình bạn thấy.');return}
  if(g.gid===data.id)return;if(GN.L.some(q=>q!==g&&q.gid===data.id)){const i=GN.L.indexOf(g);if(i>=0)GN.L.splice(i,1)}else{g.gid=data.id;g.pend=0}},()=>{})}}
// nhặt: ai xoá được dòng thì người đó có đồ
async function gnPick(g){if(GN.take.has(g.gid)||g.pend)return;GN.take.add(g.gid);
 try{const{data,error}=await NET.sb.from('vq_gnd').delete().eq('id',g.gid).select();if(error)throw error;gnDel(g.gid);
  const r=data&&data[0];if(!r){return}// người khác nhặt trước
  const it=r.item,n=r.n|0;if(!ITEMS[it]||n<1)return;if(addItem(it,n)){G.fx.push({k:'item',id:it,x:g.x,y:g.y-.6,t:0,d:.6});sfx('pick');if(g.who)toast('Nhặt được '+ITEMS[it].n.toLowerCase()+(n>1?' ×'+n:'')+' của '+g.who+'.')}
  else{dropItem(it,n)}}
 catch(e){}finally{GN.take.delete(g.gid)}}
{const f=update;update=function(dt){f(dt);if(mode!=='play'||!S)return;if(!gnOn()){if(GN.L.length&&!(typeof NET!=='undefined'&&NET.on))GN.L=[];return}gnSub();
 GN.t-=dt;if(GN.t<=0||GN.map!==S.map){GN.t=4;gnFetch()}if(G.pause)return;
 for(const g of GN.L){if(g.map!==S.map)continue;g.t=(g.t||0)+dt;const d=Math.hypot(g.x-S.px,g.y-S.py);if(g.lock){if(d>1.1)g.lock=0;continue}if(d>.6||g.pend)continue;
  if(bagRoom(g.id)<g.n){if(!G.gndFull||G.t-G.gndFull>4){G.gndFull=G.t;toast('Túi đầy, chưa nhặt được.')}continue}gnPick(g)}}}
// vẽ (người khác bỏ thì có tên nhỏ)
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!GN.L.length||m!==curMap())return;for(const g of GN.L){if(g.map!==m.id)continue;
 D.push([g.y,9,x=>{const b=Math.sin((g.t||0)*3)*1.5;x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(g.x*16,g.y*16,5,1.8,0,0,7);x.fill();drawIcon(x,g.id,g.x*16-7,g.y*16-15+b,14);
  if(g.n>1){x.font='bold 6px monospace';x.fillStyle='#2a1a10';x.fillText(g.n,g.x*16+3,g.y*16-1+b);x.fillStyle='#fff';x.fillText(g.n,g.x*16+2.5,g.y*16-1.5+b)}
  if(g.who&&Math.hypot(g.x-S.px,g.y-S.py)<3){x.font='5px sans-serif';x.textAlign='center';x.fillStyle='rgba(0,0,0,.5)';const w=x.measureText(g.who).width+4;x.fillRect(g.x*16-w/2,g.y*16-24+b,w,7);x.fillStyle='#fff';x.fillText(g.who,g.x*16,g.y*16-18.5+b);x.textAlign='left'}}])}}}
