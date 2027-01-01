'use strict';
// ================= XẺNG BỨNG CÂY: dời cây trồng sang ô đất khác =================
// Cầm Xẻng chạm vào cây trồng (vườn, nhà kính, Miền Hoang): bứng cả bầu đất lên tay, giữ nguyên ngày tuổi, độ chín, phân bón.
// Chạm Xẻng vào ô đất đã cuốc còn trống để trồng lại. Mỗi lần cầm một cây; đi ngủ mà chưa trồng thì cây héo mất.
const xcMapOk=m=>m&&(m.id==='farm'||m.id==='kinh'||m.wild);
{const f=useItem;useItem=function(it,m,tx,ty,o){if(!it||it.id!=='xeng'||!xcMapOk(m))return f(it,m,tx,ty,o);const k=key(tx,ty);
 if(m.wild&&typeof NET!=='undefined'&&NET.on&&typeof netBlocked==='function'&&netBlocked(tx,ty))return;
 // trồng lại cây đang cầm
 if(S.xCrop){if(o&&o.k!=='weed'){toast('Ô này đã có thứ khác. Chọn ô đất cuốc còn trống.');sfx('no');return}
  if(!m.soil||!m.soil[k]){toast('Cuốc đất trước rồi mới trồng lại cây được.');sfx('no');return}
  if(!useEnergy(1))return;G.swing=.28;if(o)delete m.obj[k];const c=S.xCrop;m.obj[k]=c.o;if(c.fert)m.soil[k].fert=1;S.xCrop=null;
  sfx('plant');pop(tx,ty,'#7fd36a');if(typeof irrDirty==='function')irrDirty(m,tx,ty);if(m.wild&&typeof chunkDirty==='function')try{chunkDirty(m,tx,ty)}catch(e){}
  toast('Đã trồng '+xcName(c.o)+' sang chỗ mới.');return}
 // bứng cây lên
 if(o&&o.k==='crop'&&o.c){if(o.xk!=null){toast('Cây ở ruộng thuê, không bứng được.');sfx('no');return}
  if(!useEnergy(2))return;G.swing=.28;const s=m.soil&&m.soil[k];S.xCrop={o:JSON.parse(JSON.stringify(o)),fert:s&&s.fert?1:0};delete m.obj[k];if(s)s.fert=0;
  sfx('hoe');pop(tx,ty,'#9c6a3c');if(typeof irrDirty==='function')irrDirty(m,tx,ty);if(m.wild&&typeof chunkDirty==='function')try{chunkDirty(m,tx,ty)}catch(e){}
  toast('Đã bứng '+xcName(o)+'. Chạm xẻng vào ô đất cuốc trống để trồng lại.');return}
 return f(it,m,tx,ty,o)}}
const xcName=o=>{const C=o&&o.c&&CROPS[o.c.k];return(C&&C.n)||(ITEMS[o.c.k]&&ITEMS[o.c.k].n)||'cây'};
// đi ngủ mà còn cầm cây: cây héo
{const f=sleep;sleep=function(...a){let lost=null;if(S&&S.xCrop){lost=xcName(S.xCrop.o);S.xCrop=null}const r=f.apply(this,a);if(lost&&S.summary)S.summary.notes.push('Cây '+lost+' bứng lên mà chưa trồng lại nên đã héo.');return r}}
// vẽ bầu cây trên tay
{const f=render;render=function(){f();try{if(mode!=='play'||!S||!S.xCrop)return;const o=S.xCrop.o,id=ITEMS[o.c.k]?o.c.k:null;ctx.save();ctx.setTransform(K,0,0,K,-G.cam[0]*K,-G.cam[1]*K);
 const X=S.px*16,Y=S.py*16-34+Math.sin(G.t*4)*1;ctx.fillStyle='#6a4424';ctx.beginPath();ctx.ellipse(X,Y+6,6,3,0,0,7);ctx.fill();ctx.fillStyle='#8a5a34';ctx.beginPath();ctx.ellipse(X,Y+5,5,2,0,0,7);ctx.fill();
 ctx.fillStyle='#2e8a2a';ctx.fillRect(X-.5,Y-6,1.4,10);ctx.fillStyle='#4ab83a';for(const[a,b,r]of[[-3,-3,.5],[3,-5,-.5],[-2,-8,.3],[2,1,-.3]]){ctx.save();ctx.translate(X+a,Y+b);ctx.rotate(r);ctx.beginPath();ctx.ellipse(0,0,2.8,1.4,0,0,7);ctx.fill();ctx.restore()}if(id&&o.c.d>0)drawIcon(ctx,id,X+1,Y-9,7);ctx.restore()}catch(e){ctx.restore()}}}
if(typeof HOW!=='undefined')HOW.push(['xeng','Bứng cây: cầm Xẻng chạm vào cây để bứng lên, chạm vào ô đất cuốc trống để trồng lại. Giữ nguyên tuổi cây.']);
