'use strict';
// ================= TRỒNG CÂY QUÝ TRONG VƯỜN =================
// Cầm cây quý hái ở rừng, đứng trước ô đất đã cuốc, bấm nút: trồng xuống. Tưới mỗi ngày cho lớn (mùa đông ngủ yên, trừ trong nhà kính).
// Lớn rồi thì hái; linh chi, lan hài, thất diệp, trầm hương hái xong lại ra tiếp. Sâm hái một lần được nhiều củ.
// Cây quý không sợ quạ, không bị kẻ trộm nhổ. Muốn dời chỗ thì cầm rìu đào lên, cây trả lại vào túi.
const CQ={
 linhchi: {days:10,re:6, n:[1,2]},
 lanhai:  {days:14,re:7, n:[1,1]},
 thatdiep:{days:16,re:8, n:[1,1]},
 samnl:   {days:28,re:0, n:[2,3]},
 tramhuong:{days:40,re:20,n:[1,1]},
 // cây rừng thường
 lalot:{days:4,re:3,n:[1,2]},sim:{days:7,re:4,n:[2,3]},gunggio:{days:6,re:0,n:[2,3]},rausang:{days:5,re:3,n:[1,2]},namhuong:{days:6,re:4,n:[1,2]},hoamua:{days:4,re:3,n:[1,1]}};
for(const k in CQ)if(ITEMS[k])ITEMS[k].d=((ITEMS[k].d||'')+' Trồng được trên đất cuốc trong vườn ('+CQ[k].days+' ngày).').trim();
const cqSt=o=>o.ripe?2:o.d<CQ[o.q].days/3?0:1;
const cqV=o=>o.q+'|'+cqSt(o);
const cqMaps=()=>['farm','kinh'].map(id=>G.maps[id]).filter(Boolean);
// trồng
{const f=useItem;useItem=function(it,m,tx,ty,o){if(!it||!CQ[it.id])return f(it,m,tx,ty,o);const k=key(tx,ty);
 if((m.id!=='farm'&&m.id!=='kinh')||!m.soil[k]||m.obj[k])return f(it,m,tx,ty,o);
 if(!useEnergy(1))return;takeItem(it.id,1);const c={k:'cq',q:it.id,d:0,ripe:0};c.v=cqV(c);m.obj[k]=c;S.st.cqtrong=(S.st.cqtrong||0)+1;sfx('plant');pop(tx,ty,'#7fd36a');
 toast('Đã trồng '+ITEMS[it.id].n.toLowerCase()+'. Tưới mỗi ngày, '+CQ[it.id].days+' ngày nữa là hái được.')}}
// hái, đào lên
function cqFront(){const m=curMap();if(!m||(m.id!=='farm'&&m.id!=='kinh'))return null;const[tx,ty]=frontTile(),o=m.obj[key(tx,ty)];return o&&o.k==='cq'&&CQ[o.q]?[m,tx,ty,o]:null}
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const h=cqFront();if(!h)return f();const[m,tx,ty,o]=h,T=CQ[o.q],it=selItem();
 if(o.ripe){const n=T.n[0]+(Math.random()*(T.n[1]-T.n[0]+1)|0);if(!addItem(o.q,n))return;gainXp('farm',20);sfx('pick');pop(tx,ty,'#ffd23f');S.st.cqhai=(S.st.cqhai||0)+1;
  G.fx.push({k:'item',id:o.q,x:tx+.5,y:ty,t:0,d:1});toast('Hái được '+n+' '+ITEMS[o.q].n.toLowerCase()+'!');
  if(T.re){o.ripe=0;o.d=T.days-T.re;o.v=cqV(o)}else delete m.obj[key(tx,ty)];return}
 if(it&&(it.id==='riu'||it.id==='xeng')){if(!addItem(o.q,1))return;delete m.obj[key(tx,ty)];sfx('hoe');pop(tx,ty,'#9c6a3c');toast('Đã đào '+ITEMS[o.q].n.toLowerCase()+' lên, cây về lại túi.');G.swing=.28;return}
 if(it&&(it.id==='binh'||it.id==='phan'))return f();
 toast(ITEMS[o.q].n+': còn '+Math.max(1,T.days-o.d)+' ngày'+(S.season===3&&m.id!=='kinh'?' (mùa đông cây ngủ, chưa lớn)':'')+'.')}}
setTimeout(()=>{if(typeof abKey==='function'){const f=abKey;abKey=function(){if(S&&mode==='play'&&!G.dlg){const h=cqFront();if(h&&h[3].ripe)return'hand'}return f()}}},0);
// lớn qua đêm: tính trước khi đất khô lại
{const f=sleep;sleep=function(...a){try{for(const m of cqMaps())for(const k in m.obj){const o=m.obj[k];if(o.k!=='cq'||!CQ[o.q]||o.ripe)continue;const s=m.soil[k];
  if(!s||!s.wet)continue;if(S.season===3&&m.id!=='kinh')continue;o.d+=1+(s.fert&&Math.random()<.35?1:0);if(o.d>=CQ[o.q].days){o.d=CQ[o.q].days;o.ripe=1}o.v=cqV(o)}}catch(e){console.warn(e)}return f.apply(this,a)}}
GOALS.push({k:'cqtrong',n:'Trồng một cây quý trong vườn',t:s=>s.st&&s.st.cqtrong>=1},{k:'cqhai',n:'Hái cây quý tự tay trồng',t:s=>s.st&&s.st.cqhai>=1});

// ---------- hình ----------
const CQC={};
function cqSprite(q,st){const id=q+st;if(CQC[id])return CQC[id];const[c,x]=mkCv(16,16);
 if(st===0){P(x,7,9,2,6,'#4a8a3a');P(x,4,8,4,2,'#5aaa4a');P(x,9,7,4,2,'#5aaa4a');px(x,5,8,'#8ad06a');px(x,11,7,'#8ad06a')}
 else if(st===1){const[c2,x2]=mkCv(16,16);CR_SPR[q](x2);x.drawImage(c2,3,5,11,11)}
 else CR_SPR[q](x);
 return CQC[id]={c:outline(c),ox:0,oy:-2}}
{const f=drawObj;drawObj=function(x,k,X,Y,t,v){if(k!=='cq'||typeof v!=='string')return f(x,k,X,Y,t,v);const[q,s]=v.split('|'),st=+s;if(!CR_SPR[q])return;
 x.fillStyle='rgba(60,30,10,.35)';x.fillRect(X+3,Y+12,10,3);const sp=cqSprite(q,st);x.drawImage(sp.c,X+sp.ox,Y+sp.oy);
 if(st===2&&((t*2+X)|0)%2){x.fillStyle='rgba(255,255,210,.95)';x.fillRect(X+13,Y-1,2,2);x.fillRect(X+1,Y+4,1,1)}}}
