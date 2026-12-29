'use strict';
// ================= GIAI ĐOẠN 2: nhiệm vụ hằng ngày =================
const dayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const ZORDER=['reef','kelp','cave','wreck','jelly','abyss'];
// 3 nhiệm vụ mỗi ngày, cùng ngày thì như nhau; độ khó và thưởng theo số vùng đã mở
function daily(){const k=dayKey();if(S.daily&&S.daily.d===k)return S.daily;
 let s=strSeed('day'+k);const r=()=>(s=(s*1103515245+12345)>>>0,s/4294967296),pick=a=>a[Math.floor(r()*a.length)];
 const zs=ZORDER.filter(zoneOpen),tier=zs.length,sz=eqv('net').sz;
 const pool=CREK.filter(q=>{const C=CREA[q];return zs.includes(zoneOf(q))&&!C.big&&!C.rare&&!C.night&&C.sz<=sz});
 const a=pick(pool),z=zoneOf(a),na=CREA[a].ai==='school'?4:CREA[a].price>300?1:2;
 const m=[{id:'d1',t:'catch',k:a,n:na,r:200+120*tier,n0:'Bắt '+na+' '+CREA[a].n},
  {id:'d2',t:'scan',k:'any',n:2+Math.floor(r()*3),r:150+100*tier},
  r()<.5?{id:'d3',t:'sell',n:600*tier*tier,r:250+120*tier}:{id:'d3',t:'treasure',k:'chest',n:2,r:250+140*tier,n0:'Mở 2 rương kho báu'}];
 m[1].n0='Quét '+m[1].n+' lần bất kỳ';if(m[2].t==='sell')m[2].n0='Bán hàng được '+fmt(m[2].n)+' vàng';
 for(const q of m){q.p=0}S.daily={d:k,m,b:0};return S.daily}
function dailyAdd(t,k,n){if(!S||!S.daily)return;const D0=S.daily;if(D0.d!==dayKey())return;
 for(const M of D0.m){if(M.done||M.t!==t)continue;if(M.k&&M.k!=='any'&&M.k!==k)continue;if(t==='scan'&&k==='all')continue;
  M.p+=n;if(M.p>=M.n){M.done=1;toast('Xong nhiệm vụ hôm nay: '+M.n0,'lv')}}}
function dailyClaim(id){const D0=daily(),M=D0.m.find(q=>q.id===id);if(!M||!M.done||M.claimed)return;M.claimed=1;S.money+=M.r;gainXp(M.r/5|0);sfx('coin');
 if(D0.m.every(q=>q.claimed)&&!D0.b){D0.b=1;const bo=Math.round(D0.m.reduce((a,q)=>a+q.r,0)*.5);S.money+=bo;S.streak=(S.lastDay===dayKeyPrev()?(S.streak||0):0)+1;S.lastDay=D0.d;toast('Xong cả 3 nhiệm vụ hôm nay! Thưởng thêm '+fmt(bo)+' vàng. Chuỗi '+S.streak+' ngày.','lv')}
 else toast('Nhận '+fmt(M.r)+' vàng.','lv');save()}
const dayKeyPrev=()=>{const d=new Date(Date.now()-864e5);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function dailyRows(){const D0=daily(),sea=CREK.find(q=>CREA[q].season===seasonNow()),C=CREA[sea];
 const rows=D0.m.map(M=>{const n=Math.min(M.p,M.n),f=n/M.n;return`<div class="ms ${M.claimed?'dn':''}"><img class="ic" src="${missIcon(M)}" alt=""><div class="mt"><span>${esc(M.n0)}</span><div class="pg"><div style="width:${f*100}%"></div></div></div><em><img class="hi" src="${uiIconURL('coin')}" alt="">${fmt(M.r)}</em>${M.claimed?'<b class="stamp">XONG</b>':M.done?`<button class="b" data-dclaim="${M.id}" ${atBase()?'':'disabled'}>Nhận</button>`:`<span class="dim">${M.t==='sell'?fmt(n):n}/${M.t==='sell'?fmt(M.n):M.n}</span>`}</div>`}).join('');
 const cd=cdx(sea);return`<div class="grid g2">${rows}<div class="ms sea"><img class="ic" src="${iconURL(sea)}" alt=""><div class="mt"><span>Cá hiếm mùa ${SEASONS[seasonNow()]}: <b>${cd.seen?C.n:'???'}</b></span><span class="dim">${ZONES[zoneOf(sea)].n}, ${C.d[0]}–${C.d[1]} m</span></div><em>${cd.caught?'<b class="stamp">ĐÃ BẮT</b>':''}</em></div></div><p class="dim">Xong cả 3: thưởng thêm 50%.${S.streak?' Chuỗi '+S.streak+' ngày.':''}${atBase()?'':' Về căn cứ để nhận thưởng.'}</p>`}
