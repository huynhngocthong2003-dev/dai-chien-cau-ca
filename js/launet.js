'use strict';
// ================= LẦU NHÀ ĐỒNG BỘ TRONG THẾ GIỚI CHUNG =================
// Mỗi tầng lầu là một dòng trong bảng vq_lau (xem sql/vuonque_lau.sql). Đất có chủ thì chỉ chủ sửa được, người khác vẫn lên chơi được.
// Lầu ở Miền Hoang riêng (chơi một mình) và lầu ở Thế giới chung được giữ tách nhau.
const LN={ck:new Set(),snap:{},busy:0,pushing:0,t:0,ft:0,ch:null,off:0};
const LAU_ID=/^lau\|hoang\|(\d{1,5}),(\d{1,5})((?:\/\d{1,2},\d{1,2}){0,3})$/;
const lauCk=id=>{const m=LAU_ID.exec(id);return m?((+m[1])>>4)+','+((+m[2])>>4):null};
let LAUOK=null;
// dữ liệu từ máy chủ: chỉ nhận những gì hợp lệ
function lauClean(id,d){const M=LAU_ID.exec(id);if(!M||!d||typeof d!=='object')return null;const fp=d.fp;
 if(!fp||!(fp.w>0&&fp.w<=48&&fp.h>0&&fp.h<=48)||!Array.isArray(fp.inner)||fp.inner.length>2304)return null;
 if(!LAUOK){LAUOK=new Set([...Object.keys(BLKO),...Object.values(PLACE_OBJ),'thangx'])}
 const re=/^\d{1,2},\d{1,2}$/,inner=fp.inner.filter(c=>typeof c==='string'&&re.test(c)),o={};const src=d.o&&typeof d.o==='object'?d.o:{};
 for(const k of Object.keys(src)){if(!re.test(k))continue;const v=src[k];if(!v||typeof v!=='object'||typeof v.k!=='string'||!LAUOK.has(v.k))continue;
  const q={k:v.k};if(v.fx)q.fx=1;if(v.ex&&v.k==='cua')q.ex=1;if(v.pl)q.pl=1;if(v.v!=null)q.v=(+v.v||0)|0;
  if(v.k==='rg')q.it=(Array.isArray(v.it)?v.it:new Array(9).fill(null)).slice(0,18).map(s=>s&&typeof s.id==='string'&&ITEMS[s.id]&&s.n>0?{id:s.id,n:Math.min(999,s.n|0)}:null);
  if(v.k==='beca'&&Array.isArray(v.f))q.f=v.f.filter(x=>typeof x==='string'&&FISH[x]).slice(0,4);
  if(v.m&&typeof v.m.id==='string'&&ITEMS[v.m.id])q.m={id:v.m.id,n:Math.max(1,Math.min(99,v.m.n|0)),done:+v.m.done||0};o[k]=q}
 const segs=M[3]?M[3].slice(1).split('/'):[],last=segs.length?segs[segs.length-1].split(',').map(Number):[+M[1],+M[2]];
 const bx=+M[1],by=+M[2],L={n:1+segs.length,par:segs.length?id.slice(0,id.lastIndexOf('/')):'hoang',base:'hoang',bx,by,px:last[0],py:last[1],fp:{w:fp.w|0,h:fp.h|0,inner},o};
 if(!segs.length){const ex=d.ex|0,ey=d.ey|0;L.ex=Math.abs(ex-bx)<=1&&Math.abs(ey-by)<=1?ex:bx;L.ey=Math.abs(ex-bx)<=1&&Math.abs(ey-by)<=1?ey:by+1}return L}
function lauSet(id,d){const L=lauClean(id,d);if(!L)return;LAU()[id]=L;LN.snap[id]=JSON.stringify(L);const m=G.maps[id];if(m)m.obj=L.o}
function lauDrop(id){const L=LAU()[id];delete LAU()[id];delete LN.snap[id];delete G.maps[id];
 if(L&&S.map===id){wGo(L.bx+.5,L.by+1.75,0);toast('Tầng này đã bị dỡ.')}}
const lauErr=e=>/vq_lau|42P01|PGRST20[25]|does not exist|schema cache/i.test((e&&(e.code||'')+' '+(e.message||''))||'');

// ---- vào / rời thế giới chung: đổi bộ lầu
{const f=netSwapWorld;netSwapWorld=function(on){for(const k in G.maps)if(k.startsWith('lau|'))delete G.maps[k];
 const own=o=>{const r={};for(const k in o||{})if(!k.startsWith('lau|hoang|'))r[k]=o[k];return r};
 if(on){if(S.lauSolo===undefined)S.lauSolo=S.lau||{};S.lau=own(S.lauSolo);LN.ck.clear();LN.snap={}}
 else{if(S.lauSolo!==undefined){const keep=own(S.lau);for(const k in S.lauSolo)if(!k.startsWith('lau|hoang|'))delete S.lauSolo[k];S.lau=Object.assign(S.lauSolo,keep);delete S.lauSolo}LN.ck.clear();LN.snap={};if(LN.ch&&NET.sb){NET.sb.removeChannel(LN.ch);LN.ch=null}}
 return f(on)}}
{const f=netLeave;netLeave=function(...a){const inL=S&&S.map&&S.map.startsWith('lau|')&&NET.on;const r=f.apply(this,a);if(inL){goMap('farm',19,(typeof wGateY==='function'?wGateY():28)+.4);S.dir=1}return r}}
{const f=loadGame;loadGame=function(...a){const r=f.apply(this,a);if(S&&r!==false&&S.lauSolo!==undefined){const keep={};for(const k in S.lau||{})if(!k.startsWith('lau|hoang|'))keep[k]=S.lau[k];S.lau=Object.assign(S.lauSolo,keep);delete S.lauSolo;for(const k in G.maps)if(k.startsWith('lau|'))delete G.maps[k];if(S.map&&S.map.startsWith('lau|')){S.map='farm';S.px=19;S.py=28.4}}return r}}
// ---- kênh thời gian thực của lầu
function lauSub(){if(LN.ch||!NET.sb||LN.off)return;
 LN.ch=NET.sb.channel('vq_lau',{config:{broadcast:{self:false},presence:{key:NET.user.id+'_l'}}}).on('postgres_changes',{event:'*',schema:'public',table:'vq_lau'},p=>{if(!NET.on)return;
  if(p.eventType==='DELETE'){const id=p.old&&p.old.id;if(id&&LAU()[id])lauDrop(id);return}
  const r=p.new;if(!r||!r.id||!LN.ck.has(lauCk(r.id)))return;if(LN.snap[r.id]===JSON.stringify(lauClean(r.id,r.d)))return;lauSet(r.id,r.d)}).subscribe()}
// ---- tải lầu quanh chỗ đứng
function lauCenter(){if(S.map==='hoang')return[Math.floor(S.px),Math.floor(S.py)];const L=LAU()[S.map];return L?[L.bx,L.by]:null}
async function lauFetch(){if(!NET.on||!NET.sb||LN.off||LN.busy)return;const c=lauCenter();if(!c)return;const cx=c[0]>>4,cy=c[1]>>4,keys=[];
 for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const k=(cx+i)+','+(cy+j);if(!LN.ck.has(k))keys.push(k)}if(!keys.length)return;LN.busy=1;
 try{const{data,error}=await NET.sb.from('vq_lau').select('id,ck,d').in('ck',keys).limit(500);if(error)throw error;
  for(const k of keys){LN.ck.add(k);for(const id in LAU())if(lauCk(id)===k&&!(data||[]).some(r=>r.id===id))lauDrop(id)}
  for(const r of data||[])lauSet(r.id,r.d)}
 catch(e){if(lauErr(e)){LN.off=1;console.warn('Chưa có bảng vq_lau: chạy sql/vuonque_lau.sql để đồng bộ lầu.')}}LN.busy=0}
// ---- gửi thay đổi
async function lauPush(){if(!NET.on||!NET.sb||!NET.user||LN.off||LN.pushing)return;const rows=[],dels=[];
 for(const id in LAU()){if(!LN.ck.has(lauCk(id)))continue;const s=JSON.stringify(LAU()[id]);if(s!==LN.snap[id]){LN.snap[id]=s;const L=LAU()[id];rows.push({id,ck:lauCk(id),d:L.n===1?{fp:L.fp,o:L.o,ex:L.ex,ey:L.ey}:{fp:L.fp,o:L.o},by:NET.user.id})}}
 for(const id in LN.snap)if(!LAU()[id]){dels.push(id);delete LN.snap[id]}
 if(!rows.length&&!dels.length)return;LN.pushing=1;
 try{if(rows.length){const{error}=await NET.sb.from('vq_lau').upsert(rows);if(error)throw error}
  for(const id of dels){const{error}=await NET.sb.from('vq_lau').delete().eq('id',id);if(error)throw error}}
 catch(e){if(lauErr(e)){LN.off=1}else{toast(/row-level|policy/i.test(String(e&&e.message))?'Nhà này có chủ, lầu không đổi được.':'Mất mạng, lầu sẽ gửi lại sau.');
  for(const r of rows){LN.ck.delete(r.ck);delete LN.snap[r.id]}for(const id of dels)LN.ck.delete(lauCk(id))}}LN.pushing=0}
{const f=update;update=function(dt){f(dt);if(!NET.on||mode!=='play'||!NET.sb)return;if(!LN.ch&&NET.user)lauSub();LN.t+=dt;if(LN.t>.8){LN.t=0;lauFetch();lauPush()}}}

// ---- đất có chủ: khách lên lầu chơi được nhưng không sửa, không mở rương
function lauLocked(m){if(!NET.on||!m||!m.lau)return false;const L=LAU()[m.id];if(!L)return false;const c=netOwner(L.bx,L.by);if(c&&c.owner!==NET.user.id){toast('Nhà của '+(c.name||'người khác')+', chỉ ngắm thôi nha.');return true}return false}
{const f=useItem;useItem=function(it,m,tx,ty,o){if(NET.on&&m){if(m.wild&&netBlocked(tx,ty))return;if(lauLocked(m))return}return f(it,m,tx,ty,o)}}
{const f=act;act=function(){if(G.fish||G.pause||G.place||!NET.on)return f();const m=curMap();if(!m)return f();const[tx,ty]=frontTile(),o=m.obj[key(tx,ty)];
 if(o&&o.k==='thang'){const ck=m.wild?(tx>>4)+','+(ty>>4):m.lau&&LAU()[m.id]?lauCk(m.id):null;if(!LN.off&&ck&&!LN.ck.has(ck)){toast('Đang tải lầu...');lauFetch();return}}
 if(m.lau&&o&&o.k==='rg'&&lauLocked(m))return;return f()}}
// ---- thấy người khác trên lầu
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!NET.on||!m.lau)return;for(const id in NET.peers){const P=NET.peers[id];if(P.map!==m.id)continue;D.push([P.y,9,x=>{peerDraw(P);netTag(x,P.x*16,P.y*16-30,P.n||'?',P.sayT>0?P.say:'')}])}}}
