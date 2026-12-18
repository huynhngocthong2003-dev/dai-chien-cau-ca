'use strict';
// ================= BẪY GIỮ NHÀ, GIỮ VƯỜN =================
// Ba loại bẫy làm ở Bảng thiết kế (thẻ đồ dùng), đặt trong vườn như bù nhìn:
//  Bẫy chông tre: kẻ xấu giẫm lên bị đâm, đi chậm hẳn. Dùng mãi.
//  Bẫy kẹp sắt: kẹp chặt kẻ xấu mấy giây, đau hơn. Sập rồi phải tới bấm nút giương lại.
//  Chuông lon báo động: có kẻ lạ tới gần là reo, kẻ trộm hay giật mình bỏ chạy.
// Ban đêm lúc ngủ: ruộng gần bẫy ít bị trộm, phá; bẫy hay chuông gần cửa nhà giữ nhà khỏi bị cạy.
Object.assign(ITEMS,{
 baychong:{n:'Bẫy chông tre',t:'place',price:20,d:'Đặt ở vườn hoặc Miền Hoang. Kẻ xấu giẫm lên bị đâm, đi chậm hẳn.'},
 baykep:{n:'Bẫy kẹp sắt',t:'place',price:80,d:'Đặt ở vườn hoặc Miền Hoang. Kẹp chặt kẻ xấu vài giây. Sập rồi tới bấm nút để giương lại.'},
 chuongbao:{n:'Chuông lon báo động',t:'place',price:15,d:'Đặt gần nhà, gần ruộng. Có kẻ lạ là reo, kẻ trộm hay bỏ chạy.'}});
const BAY_K=['baychong','baykep','chuongbao'];
BP_ITEM.push({id:'baychong',n:'Bẫy chông tre',out:1,need:{go:8},gold:0},{id:'chuongbao',n:'Chuông lon báo động',out:1,need:{go:3,da:4},gold:0},{id:'baykep',n:'Bẫy kẹp sắt',out:1,need:{thoidong:1,go:4},gold:50});

// ---- bẫy hoạt động khi kẻ xấu tới
let bayL=[],bayT=0;
function bayScan(m){bayL=[];if(m.wild){const X=Math.floor(S.px),Y=Math.floor(S.py);for(let y=Y-16;y<=Y+16;y++)for(let x=X-20;x<=X+20;x++){const o=m.obj[key(x,y)];if(o&&BAY_K.includes(o.k))bayL.push([x,y,o])}return}for(const k in m.obj){const o=m.obj[k];if(o&&BAY_K.includes(o.k)){const[x,y]=k.split(',').map(Number);bayL.push([x,y,o])}}}
{const f=update;update=function(dt){f(dt);if(!S||mode!=='play'||G.pause||(S.map!=='farm'&&S.map!=='hoang')||!G.kx||G.kxRole==='peer')return;const m=curMap();bayT-=dt;if(bayT<=0){bayT=.5;bayScan(m)}
 for(const q of G.kx){if(q.hp<=0)continue;
  if(q.stuck>0){q.stuck-=dt;q.x=q.sx;q.y=q.sy;if(q.stuck<=0)q.stuck=0}
  if(q.slow>0){q.slow-=dt;if(q.slow<=0){q.sp=q.sp0;q.slow=0}}
  if(q.ct>0)q.ct-=dt;
  const tx=Math.floor(q.x),ty=Math.floor(q.y);
  for(const[x,y,o]of bayL){
   if(o.k==='chuongbao'){if(!q.rung&&Math.hypot(x+.5-q.x,y+.5-q.y)<3.2){q.rung=1;o.rt=1.2;sfx('no');toast('Chuông lon reo! '+KX[q.k].n+' đang vào vườn!');
     if(q.k==='trom'&&q.st!=='flee'&&Math.random()<.6){q.st='flee';q.life=0}}continue}
   if(x!==tx||y!==ty)continue;
   if(o.k==='baychong'&&!(q.ct>0)){q.ct=1.6;kxHit(q,Math.max(3,Math.round(5*(1+kxLv()*.1))));if(!(q.slow>0)){q.sp0=q.sp||KX[q.k].sp;q.sp=q.sp0*.4}q.slow=3;toast(KX[q.k].n+' giẫm phải chông tre!')}
   if(o.k==='baykep'&&!o.v&&!(q.stuck>0)){o.v=1;if(m.wild)chunkDirty(m,x,y);kxHit(q,Math.max(6,Math.round(10*(1+kxLv()*.1))));q.kb=0;q.sx=q.x;q.sy=q.y;q.stuck=KX[q.k].boss?2.5:4.5;sfx('hit');toast(KX[q.k].n+' dính bẫy kẹp! Lại đánh ngay!','lv')}}}
 for(const[,,o]of bayL)if(o.rt>0)o.rt-=dt}}
KX.sautheo.boss=1;
// giương lại bẫy kẹp, nhặt bẫy lên
{const f=act;act=function(){if(G.fish||G.pause||G.place||(S.map!=='farm'&&S.map!=='hoang'))return f();const m=curMap(),[tx,ty]=frontTile(),k=key(tx,ty),o=m.obj[k];
 if(!o||!BAY_K.includes(o.k))return f();const it=selItem();
 if(it&&(it.id==='binh'||KX_TOOL[it.id]||typeof WEAP!=='undefined'&&WEAP[it.id])&&G.kx&&G.kx.length)return f();
 if(m.wild&&typeof netBlocked==='function'&&netBlocked(tx,ty))return;if(o.k==='baykep'&&o.v){o.v=0;chunkDirty(m,tx,ty);sfx('hoe');toast('Đã giương lại bẫy kẹp.');return}
 delete m.obj[k];addItem(o.k,1);chunkDirty(m,tx,ty);sfx('pick');toast('Đã nhặt lại '+ITEMS[o.k].n.toLowerCase()+'.');bayT=0}}

// ---- ban đêm khi ngủ: bẫy giữ vườn, giữ nhà
{const f=sleep;sleep=function(...a){const d0=S&&S.days,F=G.maps.farm;let tr=[];
 if(F){for(const k in F.obj){const o=F.obj[k];if(o&&BAY_K.includes(o.k)&&!(o.k==='baykep'&&o.v))tr.push(k.split(',').map(Number).concat(o.k))}}
 // ruộng gần bẫy được coi như có đèn: kẻ trộm, côn đồ ngại vào
 const add=tr.length?['baychong','baykep']:[];for(const k of add)KX_LIGHT.push(k);
 let r;try{r=f.apply(this,a)}finally{for(const k of add){const i=KX_LIGHT.lastIndexOf(k);if(i>=0)KX_LIGHT.splice(i,1)}}
 try{if(!S||!F||S.days===d0||S.days<3)return r;const lv=kxLv(),notes=S.summary&&S.summary.notes;
  // bẫy kẹp tóm được kẻ trộm
  const kep=tr.filter(t=>t[2]==='baykep');if(kep.length&&Math.random()<Math.min(.6,.2+lv*.04)){const[x,y]=kep[Math.random()*kep.length|0];const o=F.obj[key(x,y)];if(o)o.v=1;
   const g=40+(Math.random()*(60+lv*20)|0);S.gold+=g;S.st.baytom=(S.st.baytom||0)+1;if(notes)notes.push('Đêm qua bẫy kẹp tóm được một tên trộm. Nó giãy ra bỏ chạy, rơi lại '+g+'đ. Nhớ giương lại bẫy.')}
  // trộm cạy cửa nhà
  const door=typeof homeDoor==='function'&&homeDoor();
  if(door&&lv>=2&&Math.random()<Math.min(.35,.05+lv*.03)){const dog=typeof ptGuard==='function'&&ptGuard(),safe=dog||tr.some(([x,y,k])=>(k==='chuongbao'||k==='baykep')&&Math.hypot(x-door.x,y-door.y)<6);
   if(dog){if(notes)notes.push('Nửa đêm '+S.pet.n+' sủa vang trước cửa. Kẻ trộm định cạy cửa nhà, hoảng hồn bỏ chạy.')}
   else if(safe){if(notes)notes.push('Nửa đêm chuông lon ngoài cửa reo inh ỏi. Kẻ trộm định cạy cửa nhà, hoảng hồn bỏ chạy.')}
   else{const g=Math.min(500+lv*100,Math.floor(S.gold*.08));if(g>0){S.gold-=g;if(notes)notes.push('Đêm qua trộm cạy cửa nhà, lấy mất '+g+'đ. Đặt chuông lon hoặc bẫy kẹp gần cửa nhà để giữ nhà.')}}}}catch(e){console.warn(e)}return r}}

// ---- hình
const BAY_SPR={
 baychong:x=>{P(x,2,10,12,4,'#6a4a24');P(x,2,10,12,1,'#8a6a3a');for(let i=0;i<5;i++){P(x,3+i*2.4|0,5,1,5,'#d8c070');px(x,3+i*2.4|0,4,'#f0e0a0')}},
 baykep:(x,v)=>{P(x,3,9,10,5,'#3a3a40');P(x,4,10,8,3,'#6a5a3a');px(x,8,11,'#c8c8d0');
  if(v){P(x,3,6,10,3,'#8a8a92');for(let i=0;i<5;i++)px(x,4+i*2,9,'#d8d8e0')}else{P(x,1,10,2,4,'#8a8a92');P(x,13,10,2,4,'#8a8a92');for(let i=0;i<3;i++){px(x,1,9-i,'#d8d8e0');px(x,14,9-i,'#d8d8e0')}}},
 chuongbao:x=>{P(x,7,3,2,12,'#6e4628');P(x,2,4,12,1,'#8a6a3a');for(const a of[3,7,11]){P(x,a,5,3,4,'#b8bcc4');P(x,a,5,3,1,'#e0e4ea');px(x,a+1,9,'#6a6e76')}}};
{const f=objSprite;objSprite=function(k,v=0){if(!BAY_SPR[k])return f(k,v);const id=k+'|'+v;if(OBJC[id])return OBJC[id];const[c,x]=mkCv(16,16);BAY_SPR[k](x,v);return OBJC[id]={c:outline(c),ox:0,oy:0}}}
// chuông đang reo thì rung
{const f=drawObj;drawObj=function(x,k,X,Y,t,v){if(k==='chuongbao'&&bayL.some(b=>b[2].rt>0&&b[0]*16===X&&b[1]*16===Y)){return f(x,k,X+((t*40|0)%2?1:-1),Y,t,v)}return f(x,k,X,Y,t,v)}}
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(!BAY_SPR[k])return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);BAY_SPR[k](x,0);x.restore()}}
GOALS.push({k:'baydat',n:'Đặt một cái bẫy giữ vườn',t:s=>{const F=G.maps&&G.maps.farm;return!!F&&Object.values(F.obj).some(o=>o&&BAY_K.includes(o.k))}});
// thẻ "Đồ đặt" nhiều món: chia trang 9 món (màn thấp 6)
G.biPg=0;
{const f=PANELS.build;PANELS.build=()=>{if(PNtab!==2)return f();const all=BP_ITEM.slice(),per=innerHeight<400?6:9,np=Math.ceil(all.length/per);G.biPg=Math.min(G.biPg,np-1);
 BP_ITEM.length=0;BP_ITEM.push(...all.slice(G.biPg*per,G.biPg*per+per));let r;try{r=f()}finally{BP_ITEM.length=0;BP_ITEM.push(...all)}
 if(np>1)r[1]=r[1].replace(/(<p class="dim hint">[^<]*<\/p>)?$/,`<div class="row c" style="margin:0;padding:0;gap:8px;min-height:0">${[[-1,'Trước',G.biPg],[1,'Sau',G.biPg<np-1]].map(([d,t,on],i)=>(i?`<span class="dim">${G.biPg+1}/${np}</span>`:'')+`<button class="sb alt" style="padding:0 12px;min-height:0;height:18px;line-height:16px;font-size:11px" data-bipg="${d}" ${on?'':'disabled'}>${t}</button>`).join('')}</div>`);return r}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('[data-bipg]');if(!t)return;G.biPg=Math.max(0,G.biPg+(+t.dataset.bipg));ui.draw()});
