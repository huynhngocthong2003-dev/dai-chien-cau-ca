'use strict';
// ================= THÚ TRONG CHUỒNG SINH CON =================
// Chuồng có từ 2 con lớn đủ 2 tim trở lên, còn chỗ trống: mỗi đêm có thể có một con mang thai (gà, vịt, công thì ấp trứng).
// Vài ngày sau sinh một con nhỏ, lớn dần như con mua về. Chuồng đầy thì thôi.
const SC_GEST={ga:3,vit:3,cong:4,tho:3,nai:5,heo:4,bo:6,de:5};
const SC_EGG={ga:1,vit:1,cong:1};
const SC_NAME={ga:'Gà',vit:'Vịt',cong:'Công',tho:'Thỏ',nai:'Nai',heo:'Heo',bo:'Bò',de:'Dê'};
const SC_GA=['Mơ','Mận','Bông','Tí','Sún','Na','Mít','Cốm','Nhí','Lúa','Thóc','Bắp'];
// con nai, heo, công thuần về giờ cũng có lúc nhỏ
for(const k of['nai','heo','cong'])if(K2[k])K2[k].adult=3;
function scGroups(){const G2=[];if(!S)return G2;
 if(S.pens)for(const k in K2){if(!p2B(k)||!S.pens[k])continue;const T=K2[k];G2.push({k,arr:S.pens[k],all:S.pens[k],cap:T.cap,adult:T.adult,names:T.names,mk:n=>({n,age:0,love:0,pet:0,prod:null}),fix:()=>p2Init()})}
 if(S.ani&&typeof barnCap==='function'&&barnCap())for(const t of['bo','de']){const T=ANI[t];G2.push({k:t,arr:S.ani.filter(a=>a.t===t),all:S.ani,cap:barnCap(),adult:T.adult,names:T.names,mk:n=>({t,n,age:0,love:0,pet:0,prod:null}),fix:()=>{try{initAni()}catch(e){}}})}
 if(S.coop&&S.coop.ok&&S.coop.ch)G2.push({k:'ga',arr:S.coop.ch,all:S.coop.ch,cap:coopCap(),adult:3,names:SC_GA,mk:n=>({n,love:0,age:0,pet:0}),fix:()=>{try{initChk()}catch(e){}}});
 return G2}
function scName(g){const used=g.all.map(a=>a.n);return g.names.find(x=>!used.includes(x))||(g.names[0]+' '+(g.all.length+1))}
function scNight(notes){let born=0;
 for(const g of scGroups()){const nm=SC_NAME[g.k],egg=SC_EGG[g.k];
  for(const a of g.arr){if(!(a.preg>0))continue;a.preg--;if(a.preg>0)continue;a.preg=0;
   if(g.all.length>=g.cap){notes.push(nm+' '+a.n+(egg?' ấp nở':' đẻ')+' con nhưng chuồng hết chỗ, con nhỏ theo bầy đi mất.');continue}
   const n=scName(g);g.all.push(g.mk(n));born++;S.st.born=(S.st.born||0)+1;notes.push(nm+' '+a.n+(egg?' ấp nở':' đẻ')+' một con: "'+n+'"!');g.fix()}
  const busy=g.arr.filter(a=>a.preg>0).length,ad=g.arr.filter(a=>a.age>=g.adult&&!(a.preg>0)&&(a.love||0)>=200);
  if(ad.length>=2&&g.all.length+busy<g.cap&&!busy&&Math.random()<.35){const m=ad.reduce((x,y)=>(y.love||0)>(x.love||0)?y:x);m.preg=SC_GEST[g.k]||4;
   notes.push(nm+' '+m.n+(egg?' đang ấp trứng.':' đang mang thai.'))}}
 return born}
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);try{const sum=S.summary;const notes=sum?sum.notes:[];scNight(notes);if(PN==='summary')ui.draw();save()}catch(e){console.warn(e)}return r}}
// bản lưu cũ: nai, heo, công thuần về trước đây đã lớn
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);try{if(S&&S.pens)for(const k of['nai','heo','cong'])for(const x of S.pens[k]||[])if(x.wild&&x.age<3)x.age=3}catch(e){}return r}});
GOALS.push({k:'sinhcon',n:'Thú trong chuồng sinh con',t:s=>s.st&&s.st.born>=1});

// ---------- bảng chuồng: ghi con đang mang thai / ấp trứng ----------
function scMark(html,arr,egg){for(const a of arr){if(!(a.preg>0))continue;const t=(egg?'Đang ấp trứng':'Đang mang thai')+' · còn '+a.preg+' ngày';
 html=html.replace(new RegExp('(<b>'+esc(a.n).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'</b><small>)[^<]*'),'$1'+t)}return html}
{const f=p2Panel;p2Panel=function(k){const r=f(k);r[1]=scMark(r[1],S.pens[k]||[],SC_EGG[k]).replace('Vuốt ve mỗi ngày cho thương bạn.','Vuốt ve mỗi ngày: 2 con lớn đủ 2 tim thì sinh con.');return r}}
{const f=PANELS.barn;PANELS.barn=()=>{const r=f();r[1]=scMark(r[1],S.ani||[],0);return r}}
{const f=PANELS.coop;PANELS.coop=()=>{const r=f();if(S.coop&&S.coop.ok){r[1]=scMark(r[1],S.coop.ch,1).replace('Vuốt ve gà mỗi ngày để gà đẻ trứng to.','Vuốt ve gà: trứng to, đủ 2 tim thì ấp con.')}return r}}

// ---------- chuồng gà đông: chia trang cho vừa màn hình ----------
G.scPg=0;
const scPager=(pg,np,key)=>`<div class="row c" style="margin:0;padding:0;gap:8px;min-height:0">${[[-1,'Trước',pg>0],[1,'Sau',pg<np-1]].map(([d,t,on],i)=>(i?`<span class="dim">${pg+1}/${np}</span>`:'')+`<button class="sb alt" style="padding:0 12px;min-height:0;height:18px;line-height:16px;font-size:11px" data-${key}="${d}" ${on?'':'disabled'}>${t}</button>`).join('')}</div>`;
{const f=PANELS.coop;PANELS.coop=()=>{if(!S.coop||!S.coop.ok)return f();const all=S.coop.ch,per=6,np=Math.max(1,Math.ceil(all.length/per));G.scPg=Math.min(G.scPg,np-1);
 S.coop.ch=all.slice(G.scPg*per,G.scPg*per+per);let r;try{r=f()}finally{S.coop.ch=all}r[0]+=' ('+all.length+'/'+coopCap()+')';if(np>1)r[1]+=scPager(G.scPg,np,'scpg');return r}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('[data-scpg]');if(!t)return;G.scPg=Math.max(0,G.scPg+(+t.dataset.scpg));ui.draw()});
G.scPgB=0;
{const f=PANELS.barn;PANELS.barn=()=>{const all=S.ani||[],per=6,np=Math.max(1,Math.ceil(all.length/per));G.scPgB=Math.min(G.scPgB,np-1);
 S.ani=all.slice(G.scPgB*per,G.scPgB*per+per);let r;try{r=f()}finally{S.ani=all}r[1]=r[1].replace(/>\d+\/(\d+) con</,'>'+all.length+'/$1 con<');r[1]=r[1].replace(/<p class="dim">Mỗi con ăn 1 cỏ khô mỗi đêm[^<]*<\/p>/,'<p class="dim">Mỗi con ăn 1 cỏ khô mỗi đêm. Vuốt ve hằng ngày, 2 con đủ 2 tim thì sinh con. Cầm Xô vắt sữa.</p>');if(np>1)r[1]+=scPager(G.scPgB,np,'scpgb');return r}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('[data-scpgb]');if(!t)return;G.scPgB=Math.max(0,G.scPgB+(+t.dataset.scpgb));ui.draw()});
