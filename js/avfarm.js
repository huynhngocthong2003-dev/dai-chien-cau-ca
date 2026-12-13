'use strict';
// ================= NHÀ THÁM HIỂM ẢO KHÔNG TRONG TỔ ĐỘI: TỰ ĐI FARM, VƯỢT ẢI =================
// Lộ trình chung chỉ nằm trong bãi quái (không lòng vòng trong làng, không vào sân trùm), tìm quái xa hơn để đánh liên tục.
// Vượt ải (đánh trùm một mình, mở vùng mới) do avstage.js tính; bảng Bạn Đường ghi rõ đang farm ở vùng nào.
const AVFM_LEASH=480;
avCx=function(id,rid,k){const R=REGIONS[rid]||REG,v=(R&&R.vend)||VEND,ar=(R&&R.arena)||ARENA;let lo=v+250,hi=ar[0]-350;if(hi-lo<300){lo=200;hi=ARENA[0]-300}return lo+avH(id,rid,'c',k)*(hi-lo)};
{const _u=avU;avU=function(dt){if(G&&G.av)for(const o of G.av)if(!avParty.includes(o.id))o.leash=AVFM_LEASH;return _u.apply(this,arguments)}}
// dòng trạng thái ở bảng Bạn Bè: đang farm ở đâu, đã vượt mấy ải
function avWhat(a,t,here,r){let n=0;try{n=avStage(a,t).n}catch(e){}const tw=avTownF(a,t);
 return(tw?'Ghé làng':'Đang farm')+' · '+(here?'cùng vùng với bạn':esc(regNm(r)))+(n?' · qua '+n+' ải':'')}
// ghé làng ít đi (còn ~1/3 so với trước); lúc đi farm thì điểm đến luôn ở trong bãi quái
const avTownF=(a,t)=>avTown(a,t)&&avH(a.id,Math.floor(t/AVS_BLK),'twf')<.35;
{const _w=avWp;avWp=function(id,rid,i){const a=AVM[id],t=i*AVS_SEG;const p=_w(id,rid,i);if(!a||avTownF(a,t))return p;
 const q=AVP[id]||{},R=REGIONS[rid]||REG,v=(R&&R.vend)||VEND,ar=(R&&R.arena)||ARENA;
 if(p.x<v+150)p.x=clamp(avCenter(id,rid,t)+(avH(id,rid,'w',i)-.5)*(q.wide?1100:600),v+150,ar[0]-220);return p}}
