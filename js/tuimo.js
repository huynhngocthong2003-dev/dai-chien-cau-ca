'use strict';
// ================= TÚI MANG THÊM + ĐỔI NHIỆM VỤ HẰNG NGÀY =================
// Túi mang thêm: mua ở Xưởng thiết bị, cộng thêm chỗ chứa ngoài cấp Lưới và túi.
const BAGX=[{v:0},{v:8,p:1500},{v:16,p:6000},{v:28,p:18000},{v:40,p:45000}];
const bagX=()=>(BAGX[(S&&S.bagx)|0]||BAGX[0]).v;
{const f=upRows;upRows=function(){const h=f(),l=S.bagx|0,cur=BAGX[l],nx=BAGX[l+1];
 const card=`<div class="uc ${nx?'':'mx'}"><img class="ui" src="${uiIconURL('bag')}" alt=""><b>Túi phụ</b><span class="dots">${BAGX.map((_,i)=>`<i class="${i<=l?'on':''}"></i>`).join('')}</span><span class="uv"><b>+${cur.v}</b>${nx?`<i>+${nx.v}</i>`:''}</span><span class="dim">chỗ chứa thêm</span>${nx?`<button class="b" data-up="bagx" ${S.money>=nx.p?'':'disabled'}><img class="hi" src="${uiIconURL('coin')}" alt="">${fmt(nx.p)}</button>`:'<span class="stamp">TỐI ĐA</span>'}</div>`;
 return h.replace('<div class="ucs">','<div class="ucs u6">').replace(/<\/div>$/,card+'</div>')}}
{const f=upgrade;upgrade=function(k){if(k!=='bagx')return f(k);const l=S.bagx|0,nx=BAGX[l+1];if(!nx)return;
 if(S.money<nx.p){toast('Chưa đủ vàng.','bad');sfx('no');return}S.money-=nx.p;S.bagx=l+1;sfx('coin');toast('Túi rộng thêm: chứa được '+(eqv('net').v+bagX())+' món.','lv');save()}}

// Nhiệm vụ hằng ngày: tự làm mới lúc 0 giờ; ở bảng nhiệm vụ có thể đổi bộ khác (lần đầu mỗi ngày miễn phí)
function dailySet(k,r){let s=strSeed('day'+k+(r?'#'+r:''));const R=()=>(s=(s*1103515245+12345)>>>0,s/4294967296),pick=a=>a[Math.floor(R()*a.length)];
 const zs=ZORDER.filter(zoneOpen),tier=zs.length,sz=eqv('net').sz;
 const pool=CREK.filter(q=>{const C=CREA[q];return zs.includes(zoneOf(q))&&!C.big&&!C.rare&&!C.night&&C.sz<=sz});
 const a=pick(pool),na=CREA[a].ai==='school'?4:CREA[a].price>300?1:2;
 const m=[{id:'d1',t:'catch',k:a,n:na,r:200+120*tier,n0:'Bắt '+na+' '+CREA[a].n},
  {id:'d2',t:'scan',k:'any',n:2+Math.floor(R()*3),r:150+100*tier},
  R()<.5?{id:'d3',t:'sell',n:600*tier*tier,r:250+120*tier}:{id:'d3',t:'treasure',k:'chest',n:2,r:250+140*tier,n0:'Mở 2 rương kho báu'}];
 m[1].n0='Quét '+m[1].n+' lần bất kỳ';if(m[2].t==='sell')m[2].n0='Bán hàng được '+fmt(m[2].n)+' vàng';for(const q of m)q.p=0;return m}
const rerollCost=D0=>D0.r?Math.round(150*ZORDER.filter(zoneOpen).length*D0.r):0;
function dailyReroll(){const D0=daily();if(!atBase()&&!G.hall){toast('Về căn cứ để đổi nhiệm vụ.','bad');return}
 if(D0.m.every(q=>q.claimed||q.done)){toast('Nhiệm vụ hôm nay đã xong hết, mai sẽ có bộ mới.');return}
 const c=rerollCost(D0);if(S.money<c){toast('Chưa đủ vàng.','bad');sfx('no');return}
 S.money-=c;D0.r=(D0.r||0)+1;const nm=dailySet(D0.d,D0.r);D0.m=D0.m.map((q,i)=>q.done||q.claimed?q:nm[i]);sfx('ui');toast(c?'Đã đổi nhiệm vụ, tốn '+fmt(c)+' vàng.':'Đã đổi nhiệm vụ mới.');save()}
const resetLeft=()=>{const n=new Date(),m=new Date(n);m.setHours(24,0,0,0);const s=(m-n)/1000|0;return Math.floor(s/3600)+' giờ '+Math.floor(s%3600/60)+' phút'};
{const f=dailyRows;dailyRows=function(){const D0=daily(),c=rerollCost(D0),all=D0.m.every(q=>q.claimed||q.done);
 return f()+`<div class="row drr"><span class="dim">Bộ mới sau ${resetLeft()}</span>${all?'':`<button class="b sm" data-dreroll ${(atBase()||G.hall)&&S.money>=c?'':'disabled'}>Đổi nhiệm vụ${c?` <img class="hi" src="${uiIconURL('coin')}" alt="">${fmt(c)}`:' (miễn phí)'}</button>`}</div>`}}
document.addEventListener('click',e=>{const t=e.target.closest('[data-dreroll]');if(!t||!t.closest('#pn'))return;e.stopImmediatePropagation();if(t.disabled)return;dailyReroll();ui.draw()},true);
