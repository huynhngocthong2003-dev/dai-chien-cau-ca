'use strict';
// ================= THĂM NHÀ BẠN (THẾ GIỚI CHUNG) =================
// Chơi mạng › Thăm nhà: danh sách người đang chơi (tới chỗ họ) và nhà của mọi người (lầu, đất cắm cờ) để ghé chơi.
const TH={busy:0,list:null,err:'',t:0,pg:0};
async function thamLoad(force){if(!NET.on||!NET.sb||TH.busy)return;if(!force&&TH.list&&performance.now()-TH.t<30000)return;TH.busy=1;TH.err='';
 try{const[a,b]=await Promise.all([NET.sb.from('vq_claims').select('ck,owner,name').limit(1000),NET.sb.from('vq_lau').select('id,by').limit(2000)]);
  if(a.error)throw a.error;const H={};
  for(const c of a.data||[]){if(!c||!c.owner||typeof c.ck!=='string')continue;const[cx,cy]=c.ck.split(',').map(Number);if(!(cx>=0&&cy>=0))continue;
   const h=H[c.owner]||(H[c.owner]={id:c.owner,n:vqName(c.name||'?'),cks:[]});h.cks.push([cx,cy])}
  if(!b.error)for(const r of b.data||[]){if(!r||!r.by||typeof r.id!=='string'||r.id.includes('/'))continue;const M=LAU_ID.exec(r.id);if(!M)continue;
   const h=H[r.by]||(H[r.by]={id:r.by,n:'',cks:[]});(h.lau=h.lau||[]).push([+M[1],+M[2]])}
  for(const id in H){const h=H[id];if(!h.n){const P=NET.peers[id];h.n=P&&P.n?P.n:id===NET.user.id?NET.name:''}if(!h.n)delete H[id]}
  TH.list=Object.values(H).sort((p,q)=>(q.id===NET.user.id)-(p.id===NET.user.id)||(!!q.lau)-(!!p.lau)||p.n.localeCompare(q.n));TH.t=performance.now()}
 catch(e){TH.err='Không tải được danh sách nhà.'}TH.busy=0;if(PN==='tham')ui.draw()}
const thamWhere=P=>P.map==='hoang'?'Miền Hoang':P.map==='lang'?'Làng':/^r_|^lau\|/.test(P.map||'')?'Trong nhà':'Vườn riêng';
PANELS.tham=()=>{if(!NET.on)return['Thăm nhà','<p class="dim">Vào Thế giới chung trước (Chơi mạng) để thăm nhà người khác.</p>'];thamLoad();
 const ps=Object.entries(NET.peers).filter(([id,P])=>P&&P.n&&!vqMuted(id)).slice(0,4);
 const pr=ps.map(([id,P])=>`<div class="sr"><div><b>${esc(P.n)}</b><small>Đang ở ${thamWhere(P)}</small></div><button class="sb" data-tgo="${esc(id)}" ${P.map==='nha'?'disabled':''}>Tới chỗ</button></div>`).join('');
 const L=TH.list||[],per=4,np=Math.max(1,Math.ceil(L.length/per));TH.pg=Math.min(TH.pg,np-1);
 const hr=L.slice(TH.pg*per,TH.pg*per+per).map(h=>`<div class="sr"><div><b>${h.id===NET.user.id?'Nhà bạn':esc(h.n)}</b><small>${h.lau?'Có nhà lầu':'Đất cắm cờ'}</small></div><button class="sb" data-tnha="${esc(h.id)}">Thăm</button></div>`).join('');
 const pager=np>1?`<div class="row c"><button class="sb alt" data-tpg="-1" ${TH.pg?'':'disabled'}>Trước</button><span class="dim">${TH.pg+1}/${np}</span><button class="sb alt" data-tpg="1" ${TH.pg<np-1?'':'disabled'}>Sau</button></div>`:'';
 return['Thăm nhà',`${pr?'<h4>Đang chơi</h4><div class="cols">'+pr+'</div>':''}<h4>Nhà mọi người</h4>${TH.err?`<p class="dim">${TH.err}</p>`:TH.busy&&!TH.list?'<p class="dim">Đang tải...</p>':hr?'<div class="cols">'+hr+'</div>':'<p class="dim">Chưa ai dựng nhà hay cắm cờ.</p>'}${pager}`,1]};
// tới nơi: nếu đứng kẹt trong tường thì dời ra ô trống gần nhất
function thamFree(){const m=curMap();if(!m||!blocked(m,S.px,S.py))return true;
 for(let r=1;r<=7;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const x=Math.floor(S.px)+dx+.5,y=Math.floor(S.py)+dy+.6;
  if(!blocked(m,x,y)&&m.get(Math.floor(x),Math.floor(y))!=='W'){S.px=x;S.py=y;return true}}return false}
function thamGo(x,y,msg){if(G.zz){toast('Đang ngủ, không đi được.');return}ui.close();wGo(x,y,0);TH.fix=4;sfx('down');if(msg)toast(msg)}
{const f=update;update=function(dt){f(dt);if(TH.fix>0&&mode==='play'){TH.fix-=dt;if(S.map==='hoang')thamFree()}}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.tpg){TH.pg=Math.max(0,TH.pg+(+d.tpg));ui.draw();return}
 if(d.tgo){const P=NET.peers[d.tgo];if(!P){toast('Người này vừa rời đi.');return}
  if(P.map==='hoang')return thamGo(P.x+.9,P.y+.2,'Đã tới chỗ '+P.n+'.');
  if(P.map==='lang'){ui.close();goMap('lang',P.x+.9,P.y+.2);toast('Đã tới chỗ '+P.n+' ở làng.');return}
  const M=LAU_ID.exec(P.map||'');if(M)return thamGo(+M[1]+.5,+M[2]+1.75,P.n+' đang trong nhà này. Vào cửa để gặp.');
  toast(P.n+' đang trong nhà ở làng. Ra làng tìm nhé.');return}
 if(d.tnha){const h=(TH.list||[]).find(q=>q.id===d.tnha);if(!h)return;
  if(h.lau){const[bx,by]=h.lau[0];return thamGo(bx+.5,by+1.75,'Tới nhà '+(h.id===NET.user.id?'bạn':h.n)+'.')}
  const[cx,cy]=h.cks[0];return thamGo(cx*16+8.5,cy*16+9.6,'Tới đất của '+(h.id===NET.user.id?'bạn':h.n)+'.')}});
// nút trong bảng Chơi mạng
{const f=PANELS.net;PANELS.net=()=>{const r=f();if(NET.user&&NET.on){const bt='<button class="sb" data-open="tham">Thăm nhà</button>',k='<button class="sb" data-open="cho">';r[1]=r[1].includes(k)?r[1].replace(k,bt+k):r[1]+'<div class="row c">'+bt+'</div>'}return r}}
