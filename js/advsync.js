'use strict';
// ================= NHÀ THÁM HIỂM ẢO: MỌI NGƯỜI CHƠI THẤY CHUNG =================
// Ai có mặt ở vùng nào, đứng ở đâu, đi đâu đều tính từ ĐỒNG HỒ CHUNG (giờ Việt Nam) + mã vùng, không dùng số ngẫu nhiên:
// hai người chơi cùng vùng nhìn thấy cùng một nhà thám hiểm ở cùng chỗ, cùng lúc.
// Họ luôn đi bộ/chạy: mới tới thì bước vào từ mép bản đồ, rời đi thì bước ra mép rồi mới biến mất, không dịch chuyển tức thời.
// Người trong tổ đội của bạn vẫn đi theo bạn (riêng mỗi người chơi), rời tổ đội thì tự đi bộ về lộ trình chung.
const AVS_SEG=24,AVS_KNOT=300,AVS_BLK=1800;
const avNow=()=>Date.now()/1000;
function avH(...a){let h=2166136261;for(const v of a){const s=String(v);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}h^=124;h=Math.imul(h,16777619)}return((h>>>0)%1000003)/1000003}
const avVNH=()=>Math.floor(Date.now()/36e5+7)%24;
const avOnVN=a=>{const h=avVNH();return a.hrs.some(([s,e])=>(h>=s&&h<e)||(h+24>=s&&h+24<e))};
const avRid=()=>REGIONS.indexOf(REG);
// ---- 10 nhân vật cố định, duy nhất, không reset ----
// Cấp độ là của chung: tính từ ngày ra mắt + số giờ họ đã online (theo khung giờ riêng), ai mở game cũng thấy cùng một cấp, không bao giờ về lại cấp cũ.
// Khởi đầu như người chơi mới: Lv1, đồ trắng, vào game cùng lúc (00:00 13/12 giờ VN). Sau đó chỉ lên cấp khi đang online theo khung giờ riêng (farm quái),
// tốc độ khác nhau theo tính cách, và không vượt giới hạn tiến trình thế giới.
const AVS_EPOCH=Date.UTC(2026,11,12,17);
const avDayH=a=>a.hrs.reduce((s,[x,y])=>s+(y-x),0);
const avWCap=t=>{const d=(t*1000-AVS_EPOCH)/864e5;return d<7?40:d<14?80:d<21?110:d<35?150:d<60?200:270};
function avGLv(a,t){const H=Math.max(0,(t*1000-AVS_EPOCH)/36e5)*avDayH(a)/24+(typeof avHB==='function'?avHB(a.id):0);return Math.min(avWCap(t),1+Math.floor(2.2*Math.pow(H,.6)*(1+a.lo*.03)))}
// trang bị: mỗi món tự nhặt được ở một thời điểm riêng (trễ hơn cấp vài bậc, khác nhau từng món), bắt đầu từ đồ trắng như người chơi
const AVS_RT=[[4,0],[10,1],[22,2],[40,3],[65,4],[100,5],[150,7],[200,8],[1e9,9]];
const avTier=lv=>AVS_RT.findIndex(([m])=>lv<m);
function avEqOf(id,lv){const o={};for(const sl of SLOTS){let ti=avTier(lv);while(ti>0&&lv-Math.floor(avH(id,sl,ti)*9)<AVS_RT[ti-1][0])ti--;const r=AVS_RT[ti][1];
 let k=sl+r;if(!CATM[k]){const vs=['a','b','c'].filter(v=>CATM[sl+r+v]);k=vs.length?sl+r+vs[Math.floor(avH(id,sl,r,'v')*vs.length)]:sl+'0'}o[sl]=k}return o}
let avEqId=null;{const _e=avEq;avEq=function(lv){return avEqId?avEqOf(avEqId,lv):_e(lv)}}
{const _d=avDraw;avDraw=function(c,o){avEqId=o&&o.id;try{return _d.apply(this,arguments)}finally{avEqId=null}}}
{const _p=avPortrait;avPortrait=function(cv,a){avEqId=a&&a.id;try{return _p.apply(this,arguments)}finally{avEqId=null}}}
const avRL=()=>avRL.c||(avRL.c=REGIONS.map(R=>{const m=((R.zones&&R.zones.field&&R.zones.field[1])||'').match(/(\d+)\D+(\d+)/);return m?[+m[1],+m[2]]:[1,999]}));
// mỗi lúc một người chỉ ở ĐÚNG MỘT vùng (đổi vùng mỗi 30 phút): phần lớn ở vùng hợp cấp, đôi khi về vùng thấp hơn dạo chơi
function avRegAt(a,t){const blk=Math.floor(t/AVS_BLK),lv=avGLv(a,t),L=avRL();let b=0;for(let i=0;i<L.length;i++)if(L[i][0]<=lv+2&&L[i][1]<900)b=i;
 return avH(a.id,blk,'g')<.65?Math.max(0,b-Math.floor(avH(a.id,blk,'o')*2)):Math.floor(avH(a.id,blk,'v')*(b+1))}
const regNm=i=>{const R=REGIONS[i];return R&&R.zones?R.zones.field[0]:'Vùng '+(i+1)};
// ai có mặt ở vùng này lúc này
function avWho(rid,t){return AV.filter(a=>avOnVN(a)&&avRegAt(a,t)===rid)}
{const _s=avS;let ct=-1;avS=function(){const o=_s();const t=Math.floor(avNow());if(t!==ct||!o._g){ct=t;o._g=1;for(const a of AV)if(o.m[a.id])o.m[a.id].lv=avGLv(a,t)}return o}}
avGain=function(){};
// lộ trình chung: tâm hoạt động trôi chậm trên bản đồ, mỗi 24 giây đi tới một điểm gần tâm rồi dừng lại làm việc
function avCx(id,rid,k){const lo=200,hi=ARENA[0]-300;return lo+avH(id,rid,'c',k)*(hi-lo)}
function avCenter(id,rid,t){const k=Math.floor(t/AVS_KNOT),f=t/AVS_KNOT-k,s=(1-Math.cos(Math.PI*f))/2;return avCx(id,rid,k)*(1-s)+avCx(id,rid,k+1)*s}
function avWp(id,rid,i){const x=clamp(avCenter(id,rid,i*AVS_SEG)+(avH(id,rid,'w',i)-.5)*600,160,ARENA[0]-220);return{x,y:TOP+30+avH(id,rid,'y',i)*(BOT-TOP-60)}}
function avPos(id,rid,t){const i=Math.floor(t/AVS_SEG),f=t/AVS_SEG-i,b=avWp(id,rid,i);if(f>=.45)return{x:b.x,y:b.y,mv:0,dw:f};
 const a=avWp(id,rid,i-1),u=f/.45,s=u*u*(3-2*u);return{x:a.x+(b.x-a.x)*s,y:a.y+(b.y-a.y)*s,mv:1,face:Math.sign(b.x-a.x)||1}}
const avShared=()=>typeof mpMatesHere==='function'&&mpMatesHere().length>0;
function avPlace(o,t){const p=avPos(o.id,avRid(),t);o.x=p.x;o.y=p.y;o.mv=p.mv;if(p.face)o.face=p.face}
function avEnter(a,t,edge){const o=avMk(a,0),rid=avRid();o.sync=1;o.st='farm';o.stT=99;o.hp=100;o.tgt=null;o.wait=0;o.pick=0;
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
  // đi từng chặng dứt khoát như người chơi (không lết theo đích đang trôi chậm): cách >70px mới cất bước, tới nơi thì đứng
  const go=o.walking?l>6:l>(o.leaving?6:90);o.walking=go;
  if(go){const sp=o.leaving?210:l>500?360:215;const k=Math.min(l,sp*dt);o.x+=dx/l*k;o.y+=dy/l*k;o.mv=1;o.walk+=dt;if(Math.abs(dx)>3)o.face=Math.sign(dx)}
  else{if(l<=6&&dw){o.x=gx;o.y=gy}o.mv=0}
  if(o.leaving&&(o.x<-100||o.x>ARENA[0]+100)){o.gone=1;continue}
  // đang dừng làm việc: vung vũ khí vào quái gần đó (chơi đơn mới gây sát thương, chơi mạng thì chỉ là động tác)
  o.acd2=(o.acd2??avH(o.id,'a')*1.2)-dt;
  if(dw&&o.acd2<=0&&!o.leaving){const f=avFoesNear(o,a.c==='archer'?360:a.c==='mage'||a.c==='cleric'?300:110,1).sort((x,y)=>Dd(x,o)-Dd(y,o))[0];
   if(f){o.acd2=1+avH(o.id,Math.floor(t))*.4;o.face=Math.sign(f.x-o.x)||o.face;o.atk={p0:0,t0:G.t,st:(o.ast=(o.ast||0)+1)%3};if(!avShared())try{avHit(o,f,1,false)}catch(e){}}else o.acd2=.5}}
 G.av=G.av.filter(o=>!o.gone);
 // người mới có mặt theo lịch: bước vào từ mép bản đồ
 for(const a of avWho(rid,t))if(!G.av.some(o=>o.id===a.id))G.av.push(avEnter(a,t,1));
 // tự lên cấp / nhặt đồ mới: ai đang ở gần thì thấy
 if((G.avCk=(G.avCk||0)-dt)<=0){G.avCk=1;for(const o of G.av){const a=AVM[o.id],lv=avGLv(a,t),sg=Object.values(avEqOf(o.id,lv)).join();
  if(o.lv0&&lv>o.lv0&&Math.abs(o.x-P.x)<W){callout(a.n+' Lv'+lv,'#ffe9a8',o.x,o.y-140);sparkRise(o.x,o.y,'#ffe48a',14)}
  else if(o.sg0&&sg!==o.sg0&&Math.abs(o.x-P.x)<W)avSay(o,avPick(AVS_LOOT));o.lv0=lv;o.sg0=sg}}}}
const AVS_LOOT=['Lụm được đồ mới nè, mặc liền!','Ơ rớt đồ xịn kìa, của tui nha!','Đồ mới nè, nhìn ngầu hơn chưa?','Cuối cùng cũng đổi được cái đồ cũ mèm!'];
// bảng Bạn Đường: cấp chung, khung giờ riêng, đang ở vùng nào (để người chơi rủ nhau tới gặp)
const avHrs=a=>a.hrs.map(([x,y])=>x+'–'+(y%24)+'h').join(', ');
if(typeof EXTRA_P!=='undefined')EXTRA_P.adv=function(){const s=avS().set,t=avNow(),rid=avRid();
 const rows=AV.map(a=>{const m=avM(a.id),o=G.av.find(q=>q.id===a.id),inP=avParty.includes(a.id),on=avOnVN(a),r=avRegAt(a,t),here=on&&!!o,st=inP?(o&&o.st)||'party':on?(here?'farm':'travel'):'off',I=AV_ST[st]||AV_ST.off;
  const btn=inP?`<button class="sbtn" data-avk="${a.id}">${icSvg('x')}</button>`:here?`<button class="sbtn" data-avi="${a.id}">${icSvg('users')}</button>`:'';
  const wh=inP?'Đi cùng bạn':on?(r===rid?'Ở đây':esc(regNm(r))):avHrs(a);
  return`<div class="avr ${inP?'pt':''} ${on?'':'off'}"><canvas width="80" height="80" data-avp="${a.id}"></canvas><div><b>${esc(a.n)}</b><small>Lv${m.lv} · ${esc(CLASSES[a.c].n)} <span class="avh">${icSvg('heart','#ff8ab0')}${Math.floor(m.aff)}</span></small><small>${icSvg(I[0],I[1])} ${wh}</small></div>${btn}</div>`}).join('');
 return`<div class="avw"><div class="avs"><button class="sbtn ${s.inv?'on':''}" data-avs="inv">${icSvg(s.inv?'mail':'x')} Lời mời</button><button class="sbtn" data-avs="max">${icSvg('users')} ${avParty.length}/${s.max}</button></div><div class="avg">${rows}</div></div>`};
{const st=document.createElement('style');st.textContent='.avr small{overflow:hidden;text-overflow:ellipsis}.avr small+small{color:#c8b8e8}';document.head.appendChild(st)}
