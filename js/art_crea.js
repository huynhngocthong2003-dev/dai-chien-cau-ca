'use strict';
// ================= SINH VẬT RẠN SAN HÔ: 15 loài, mỗi loài 4 khung bơi + trạng thái riêng =================
// Dáng theo ảnh thật trong assets/references/creatures/. Quay mặt phải, quay trái = lật ngang.
const DK='#18203a',EYEW=['#fff4d0','#fff4d0','#dcb878'];
// biến đổi toàn bộ khối (dùng để nghiêng con vật khi bị mê)
function xformParts(parts,cx,cy,ang){if(!ang)return parts;const T=(x,y)=>{const[a,b]=rot(x-cx,y-cy,ang);return[a+cx,b+cy]};
 return parts.map(p=>{const q=Object.assign({},p);if(p.seg){const[a,b]=T(p.seg[0],p.seg[1]),[c,d]=T(p.seg[2],p.seg[3]);q.seg=[a,b,c,d]}
  if(p.ell){const[a,b]=T(p.ell[0],p.ell[1]);q.ell=[a,b,p.ell[2],p.ell[3],(p.ell[4]||0)+ang]}if(p.poly)q.poly=p.poly.map(([x,y])=>T(x,y));return q})}
// ---- khung cá chung: sống lưng uốn sóng, thân thuôn, vây, đuôi, mắt ----
function fishParts(S,fr,o={}){const n=4,ph=fr/4*Math.PI*2,L=S.L,H=S.H,cy=S.cy??Math.ceil(H+ (S.dor?S.dor.h:0)+1),x0=2+(S.tail?S.tail.len:0)*.0;
 const amp=(o.flee?1.6:1)*(S.amp??1),pts=[];for(let i=0;i<=n;i++){const u=i/n;pts.push([x0+(S.tail?S.tail.len:2)+(L-(S.tail?S.tail.len:2))*(1-u),cy+Math.sin(ph-u*2.2)*amp*Math.pow(u,1.6)])}
 const R=u=>{const pr=S.prof,f=u*(pr.length-1),i=Math.min(pr.length-2,Math.floor(f)),t=f-i;return(pr[i]+(pr[i+1]-pr[i])*t)*H/Math.max(...pr)};
 const parts=[],at=u=>{const f=u*n,i=Math.min(n-1,Math.floor(f)),t=f-i,a=pts[i],b=pts[i+1];return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]};
 for(let i=0;i<n;i++){const a=pts[i],b=pts[i+1],u0=i/n;parts.push({seg:[a[0],a[1],b[0],b[1]],r0:R(u0),r1:R(u0+1/n),ramp:S.ramp,z:5,g:'body',
  pat:(t,v,px,py,bb)=>{const ug=u0+t/n,vb=-v;let r=null;if(S.belly&&vb>S.belly.t)r={r:RAMP[S.belly.r]||S.belly.r};if(S.pat){const q=S.pat(ug,vb,px,py,bb);if(q!=null)r=q}return r}})}
 // vây lưng, vây hậu môn
 const fin=(F,top)=>{const pts2=[];for(let k=0;k<=6;k++){const u=F.u0+(F.u1-F.u0)*k/6,p=at(u),r=R(u)*.8;pts2.push([p[0],p[1]+(top?-r:r)])}
  for(let k=6;k>=0;k--){const u=F.u0+(F.u1-F.u0)*k/6,p=at(u),r=R(u);const prof=F.shape?F.shape(k/6):Math.sin(k/6*Math.PI);pts2.push([p[0]-(F.sweep||1.5)*prof,p[1]+(top?-1:1)*(r+F.h*prof)])}
  parts.push({poly:pts2,ramp:RAMP[F.r]||F.r||S.ramp,z:4,g:top?'dor':'anal',pat:F.pat})};
 if(S.dor)fin(S.dor,true);if(S.anal)fin(S.anal,false);
 // đuôi
 if(S.tail){const tb=pts[n],pv=pts[n-1],ang=Math.atan2(tb[1]-pv[1],tb[0]-pv[0]),fl=Math.sin(ph-2.6)*.35*(o.flee?1.5:1);const a=ang+fl,Lt=S.tail.len,Ht=S.tail.h;
  const P=(l,w)=>{const[x,y]=rot(l,w,a);return[tb[0]+x,tb[1]+y]};let poly;
  if(S.tail.type==='fork')poly=[P(-.5,-1.2),P(Lt,-Ht),P(Lt*.55,0),P(Lt,Ht),P(-.5,1.2)];
  else if(S.tail.type==='lunate')poly=[P(-.5,-1),P(Lt*.7,-Ht),P(Lt,-Ht*1.05),P(Lt*.35,0),P(Lt,Ht*.8),P(Lt*.7,Ht*.75),P(-.5,1)];
  else poly=[P(-.5,-1.2),P(Lt*.7,-Ht),P(Lt,-Ht*.5),P(Lt,Ht*.5),P(Lt*.7,Ht),P(-.5,1.2)];
  parts.push({poly,ramp:RAMP[S.tail.r]||S.tail.r||S.ramp,z:4,g:'tail',pat:S.tail.pat})}
 // vây ngực
 if(S.pect){const p=at(S.pect.u),fl=Math.sin(ph*2)*.4;parts.push({ell:[p[0]-1.5,p[1]+R(S.pect.u)*.35,S.pect.l||2.4,S.pect.w||1,.5+fl],ramp:RAMP[S.pect.r]||S.ramp,z:6,g:'pect',off:S.pect.off??0})}
 // mắt
 const e=S.eye||{u:.12,v:.25,r:1.2},ep=at(e.u),er=R(e.u),ex=ep[0]-0,ey=ep[1]-er*e.v;
 parts.push({ell:[ex,ey,e.r,e.r],ramp:EYEW,z:8,g:'eye',noLine:true,outline:RAMP.dark});
 parts.push({ell:[ex+e.r*.25,ey,Math.max(.55,e.r*.55),Math.max(.55,e.r*.6)],ramp:[DK,DK],z:9,g:'pup',noOutline:true,flat:0,pat:(u,v)=>u<-.2&&v<-.2&&e.r>1.3?'#fff4d0':null});
 return{parts,cy,at,R,pts}}
function stripeAt(u,list,w){for(const c of list){const d=Math.abs(u-c);if(d<w)return d>w*.62?'edge':'in'}return null}
// ---- định nghĩa từng loài ----
const RCV={pink:['#fff4f4','#f0c8c8','#d0a0a8','#8a5a6a','#4a2a38'],lob:['#f4b070','#d8803a','#a8502a','#6a2a14','#3a1408'],spid:['#f8d8a0','#e0a870','#b8784a','#7a4a28','#3a2010'],worm:['#fff0b0','#ffc860','#f0803a','#a8401a','#5a2010'],eel:['#c8d4e0','#98a8b8','#6a7a8a','#3e4a58','#1a2028'],frog:['#d8b888','#b08a5a','#8a6a4a','#5a4030','#2a1a10'],sq:['#e8faff','#9ae4ff','#4aa8e8','#1a5aa8','#0c2a5a']};
const CSPEC={
 cahe:{L:13,H:3.6,prof:[1.4,3.2,3.6,2.8,1.4],ramp:RAMP.orange,tail:{type:'round',len:3.2,h:2.8},dor:{u0:.25,u1:.8,h:1.6},anal:{u0:.55,u1:.8,h:1.2},pect:{u:.3},eye:{u:.1,v:.2,r:1.05},
  pat:u=>{const s=stripeAt(u,[.22,.52,.84],.075);return s==='in'?{r:RAMP.cream,i:0}:s==='edge'?{r:RAMP.dark,i:1}:null}},
 cabuom:{L:14,H:5.4,prof:[1.6,4.6,5.4,4.8,1.8],ramp:RAMP.silver,tail:{type:'round',len:3,h:3.2,r:'yellow'},dor:{u0:.2,u1:.92,h:2.4,r:'yellow',pat:(u,v)=>u>.78&&u<.92&&v<.5?{r:RAMP.dark,i:1}:null},anal:{u0:.45,u1:.9,h:1.8,r:'yellow'},pect:{u:.35,r:'yellow'},eye:{u:.14,v:.05,r:1},
  pat:(u,v,px,py)=>{if(u>.12&&u<.2)return{r:RAMP.dark,i:1};if(u>.62)return{r:RAMP.yellow};if(u>.25&&((Math.floor(px*.9)+Math.floor(py))%4===0))return{r:RAMP.silver,i:2};return null}},
 cathia:{L:9,H:2.4,prof:[1,2.2,2.4,1.8,.9],ramp:RAMP.glow,belly:{t:.35,r:RAMP.glow},tail:{type:'fork',len:2.6,h:2.2},dor:{u0:.3,u1:.75,h:1},eye:{u:.12,v:.2,r:.8},pat:(u,v)=>v>.3?{o:-1}:null},
 casonda:{L:11,H:3.6,prof:[1.6,3.4,3.6,2.6,1.2],ramp:RAMP.brick,tail:{type:'fork',len:3,h:2.8},dor:{u0:.25,u1:.8,h:1.8,pat:(u,v)=>v<.4?{r:RAMP.brick,i:0}:null},anal:{u0:.6,u1:.8,h:1.2},pect:{u:.3},eye:{u:.12,v:.25,r:1.3},pat:(u,v,px,py)=>Math.floor(py)%3===0?{o:-1}:null},
 cachimden:{L:12,H:6.4,prof:[2,5.6,6.4,5,1.6],ramp:RAMP.navy,tail:{type:'fork',len:3.4,h:3.4},dor:{u0:.3,u1:.75,h:3.4},anal:{u0:.4,u1:.8,h:3},pect:{u:.3},eye:{u:.12,v:.25,r:.9},pat:(u,v)=>v>.3?{o:-1}:null},
 cabop:{L:24,H:3.8,prof:[1.6,3.4,3.8,2.8,1.2],ramp:RAMP.wood,off:1,belly:{t:.4,r:'cream'},tail:{type:'lunate',len:5,h:4.6,r:'wood'},dor:{u0:.3,u1:.8,h:1.4,r:'wood'},anal:{u0:.6,u1:.82,h:1.2,r:'wood'},pect:{u:.28,l:3.4,w:1.2},eye:{u:.06,v:.25,r:.9},pat:(u,v)=>Math.abs(v+.1)<.12?{r:RAMP.dark,i:1}:null},
 cabohom:{L:12,H:5.4,prof:[4.4,5.4,5.4,5,2.4],ramp:RAMP.yellow,tail:{type:'round',len:2.6,h:2.4},dor:{u0:.7,u1:.85,h:1.2},anal:{u0:.7,u1:.85,h:1.2},pect:{u:.4,l:2,w:1.2},eye:{u:.18,v:.35,r:1.1},pat:(u,v,px,py)=>hashf(Math.floor(px/2),Math.floor(py/2),73)<.28&&Math.floor(px)%2===0?{r:RAMP.dark,i:1}:null},
 camatquy:{L:14,H:5,prof:[3.8,5,4.8,3.6,1.4],ramp:RAMP.rock,off:1,tail:{type:'round',len:3,h:2.6},dor:{u0:.2,u1:.85,h:2.4,pat:(u,v,px)=>Math.floor(px)%2?{o:1}:null},anal:{u0:.6,u1:.85,h:1.4},pect:{u:.4,l:3.4,w:2,off:1},eye:{u:.18,v:.45,r:.8},pat:(u,v,px,py)=>hashf(Math.floor(px),Math.floor(py),74)<.25?{r:RAMP.sand,i:2}:hashf(Math.floor(px),Math.floor(py),75)<.12?{r:RAMP.brick,i:2}:null},
 nhamvoi:{L:64,H:10,prof:[7,9.6,10,7,2.4],ramp:RAMP.navy,off:1,amp:.7,belly:{t:.38,r:'cream'},tail:{type:'lunate',len:12,h:12,r:'navy'},dor:{u0:.42,u1:.56,h:6,sweep:3,shape:t=>t<.5?t/.5:Math.max(0,1-(t-.5)/.5*1.3)},anal:{u0:.76,u1:.82,h:2},pect:{u:.28,l:9,w:3,off:1},eye:{u:.06,v:.5,r:.9},
  pat:(u,v,px,py)=>u<.04&&Math.abs(v)<.3?{r:RAMP.navy,i:3}:v<.3&&(Math.floor(px)%4===0&&Math.floor(py)%3===0)?'#e8eef4':v<.3&&Math.floor(px)%9===0?{r:RAMP.navy,i:0}:null},
 caden:{L:8,H:2.2,prof:[1.4,2,2.2,1.6,.8],ramp:RAMP.navy,tail:{type:'fork',len:2.4,h:2},dor:{u0:.35,u1:.65,h:.9},eye:{u:.12,v:.2,r:.9},pat:(u,v,px,py)=>v>.1&&v<.45&&Math.floor(px)%2===0?'#9ae4ff':null},
 camattrang:{L:26,H:13,prof:[8,12.6,13,12,8],ramp:RAMP.silver,off:1,amp:.3,tail:{type:'round',len:3,h:12,r:'silver'},dor:{u0:.72,u1:.86,h:9,shape:t=>Math.sin(t*Math.PI)},anal:{u0:.72,u1:.86,h:9,shape:t=>Math.sin(t*Math.PI)},pect:{u:.3,l:3,w:1.6},eye:{u:.12,v:.4,r:1.1},pat:(u,v,px,py)=>hashf(Math.floor(px/3),Math.floor(py/3),81)<.2?{r:RAMP.silver,i:2}:null},
 carangnanh:{L:14,H:5,prof:[4,5,4.6,3,1.2],ramp:RAMP.dark,off:1,tail:{type:'fork',len:3,h:3},dor:{u0:.35,u1:.7,h:1.4},anal:{u0:.55,u1:.75,h:1.2},pect:{u:.35,l:2.4,w:1.2},eye:{u:.14,v:.4,r:.9},pat:(u,v,px,py)=>u<.08&&Math.abs(v)<.5&&Math.floor(py)%2===0?'#f0e8d8':null},
 carIU:{L:8,H:4.4,prof:[2,4.2,4.4,3,1],ramp:RAMP.silver,tail:{type:'fork',len:2,h:2},dor:{u0:.4,u1:.6,h:1},anal:{u0:.4,u1:.75,h:1.4},eye:{u:.14,v:.2,r:1.2},pat:(u,v,px,py)=>v>.45&&Math.floor(px)%2===0?'#7af4ff':null},
 carongden:{L:22,H:2.8,prof:[2.4,2.6,2.8,2.2,1],ramp:RAMP.dark,amp:.8,tail:{type:'round',len:3,h:2.6},dor:{u0:.78,u1:.9,h:1.6},anal:{u0:.76,u1:.9,h:1.4},eye:{u:.08,v:.2,r:.9},pat:(u,v,px,py)=>v>.1&&v<.3&&Math.floor(px)%3===0?'#7af4ff':u<.12&&v>.6?'#ff4a4a':null},
 caanko:{L:16,H:6.4,prof:[5.6,6.4,5.4,3.6,1.4],ramp:RAMP.wood,off:1,tail:{type:'round',len:3,h:2.8},dor:{u0:.5,u1:.8,h:1.6},anal:{u0:.6,u1:.85,h:1.4},pect:{u:.4,l:2.4,w:1.4},eye:{u:.2,v:.35,r:.7},pat:(u,v,px,py)=>u<.1&&v>.1&&v<.5&&Math.floor(py)%2===0?'#f0e8d8':hashf(Math.floor(px),Math.floor(py),91)<.15?{r:RAMP.wood,i:3}:null},
 chinhnuot:{L:30,H:4,prof:[4,3.2,1.6,1,.5],ramp:RAMP.purple,off:1,amp:1.3,tail:{type:'round',len:2,h:1.4,pat:()=>'#ff7ab0'},eye:{u:.03,v:.3,r:.6},pat:(u,v)=>u<.12&&v>0?{r:RAMP.dark,i:1}:null},
 camuhang:{L:9,H:2.4,prof:[1,2.2,2.4,1.8,.9],ramp:RCV.pink,tail:{type:'fork',len:2.6,h:2.2},dor:{u0:.35,u1:.7,h:.9},eye:{u:.12,v:.2,r:.45},pat:(u,v)=>v>.35?{r:RCV.pink,i:0}:null},
 cacoc:{L:13,H:5.2,prof:[3.6,5,5.2,4,1.6],ramp:RCV.frog,tail:{type:'round',len:3,h:2.6},dor:{u0:.35,u1:.85,h:1.8},anal:{u0:.6,u1:.85,h:1.4},pect:{u:.4,l:3.4,w:1.8,off:1},eye:{u:.16,v:.35,r:.9},
  pat:(u,v,px,py)=>hashf(Math.floor(px/2),Math.floor(py/2),31)<.3?{r:RCV.frog,i:3}:hashf(Math.floor(px),Math.floor(py),32)<.1?{r:RCV.frog,i:0}:null},
 tomhum:'special',bachtuoctai:'special',giunong:'special',cuayeti:'special',mucthan:'special',sualua:'special',suahop:'special',suadia:'special',sualuoc:'special',suabom:'special',saobien:'special',cuaanso:'special',bachtuockl:'special',cuanhen:'special',giunlua:'special',mucdom:'special',chinhhang:'special',
 cuada:'special',cangua:'special',mucnang:'special',nhimbien:'special',caduoidien:'special',baongu:'special',
cadia:{L:15,H:4.8,prof:[1.4,4.2,4.8,3.8,1.4],ramp:RAMP.yellow,belly:{t:.45,r:'silver'},tail:{type:'fork',len:3.4,h:3},dor:{u0:.15,u1:.85,h:1.8,r:'kelp',pat:(u,v,px)=>Math.floor(px)%2?{o:1}:null},anal:{u0:.5,u1:.85,h:1.4},pect:{u:.3},eye:{u:.1,v:.2,r:1.05},
  pat:(u,v,px,py)=>u<.14&&v<.2&&v>-.5?{r:RAMP.dark,i:1}:v<.35&&hashf(Math.floor(px/1.5),Math.floor(py/1.5),12)<.16?{r:RAMP.yellow,i:3}:null},
 cachivoi:{L:24,H:1.3,prof:[.9,1.2,1.3,1.1,.7],ramp:RAMP.kelp,amp:.45,tail:{type:'round',len:2.4,h:1.8,r:'orange'},eye:{u:.06,v:.1,r:.75},
  pat:(u,v,px)=>Math.floor(px)%3===0?{r:RAMP.kelp,i:3}:null},
 camaotien:{L:16,H:4.4,prof:[1.6,4,4.4,3.4,1.3],ramp:RAMP.cream,tail:{type:'round',len:4,h:3.6,r:'cream',pat:(u,v,px)=>Math.floor(px)%2?{r:RAMP.brick,i:1}:null},
  dor:{u0:.12,u1:.88,h:6.5,sweep:2.5,shape:t=>.55+.45*Math.abs(Math.sin(t*Math.PI*4.5)),r:'cream',pat:(u,v,px)=>Math.floor(px*.7)%2?{r:RAMP.brick,i:1}:null},anal:{u0:.6,u1:.88,h:2.6,r:'brick'},
  pect:{u:.32,l:6.5,w:2.6,r:'brick',off:0},eye:{u:.1,v:.15,r:1.15},
  pat:(u,v,px)=>{const s=Math.floor(px*.55)%2;return s?{r:RAMP.brick,i:1}:null}},
cadUoi:'special',tomtit:'special',mucong:'special',bachtuoc:'special',ruabien:'special',suatrang:'special',luonvan:'special',
 canoc:{L:15,H:4.8,prof:[3,4.6,4.8,3.6,1.4],ramp:RAMP.sand,belly:{t:.35,r:'cream'},tail:{type:'round',len:3,h:2.4},dor:{u0:.6,u1:.85,h:1.6},anal:{u0:.6,u1:.85,h:1.4},pect:{u:.3,l:2.6,w:1.4},eye:{u:.16,v:.15,r:1.9},
  pat:(u,v,px,py)=>v<.3&&hashf(Math.floor(px/2),Math.floor(py/2),5)<.28?{r:RAMP.wood,i:3}:null},
 camu:{L:26,H:6.4,prof:[2,5.8,6.4,5,2.2],ramp:RAMP.orange,off:1,tail:{type:'round',len:5,h:4,pat:(u)=>u>.8?{r:RAMP.pink,i:3}:null},dor:{u0:.22,u1:.85,h:2.4},anal:{u0:.6,u1:.88,h:2},pect:{u:.33,l:3.6,w:1.6},eye:{u:.1,v:.3,r:1.4},
  pat:(u,v,px,py,b)=>hashf(Math.floor(px),Math.floor(py),9)<.13?'#9ae4ff':{o:1}},
 canhong:{L:34,H:3.2,prof:[1.2,3,3.2,2.6,1],ramp:RAMP.silver,amp:.7,tail:{type:'fork',len:6,h:4.4,r:'rock'},dor:{u0:.35,u1:.5,h:2.6,r:'rock'},anal:{u0:.68,u1:.78,h:1.6,r:'rock'},pect:{u:.25,r:'rock'},eye:{u:.08,v:.25,r:1.2},
  pat:(u,v,px)=>{if(v<-.25&&u>.2&&u<.92&&Math.floor(px)%5<1)return{r:RAMP.rock,i:4};if(u>.75&&v<-.1)return{r:RAMP.rock,i:4};return null}},
 camukl:{L:56,H:12,prof:[5,11,12,10,4],ramp:RAMP.wood,off:1,belly:{t:.5,r:'sand'},amp:.8,tail:{type:'round',len:9,h:8,r:'wood'},dor:{u0:.2,u1:.86,h:3.6,r:'wood',pat:(u,v,px)=>Math.floor(px)%3===0?{o:1}:null},anal:{u0:.6,u1:.88,h:3,r:'wood'},pect:{u:.3,l:7,w:3,r:'wood',off:1},eye:{u:.07,v:.4,r:1.3},
  pat:(u,v,px,py)=>u<.05&&v>.05?{r:RAMP.wood,i:3}:hashf(Math.floor(px/4),Math.floor(py/4),21)<.3?{r:RAMP.wood,i:3}:hashf(Math.floor(px),Math.floor(py),22)<.05?{r:RAMP.sand,i:1}:null},
 camap:{L:58,H:7.2,prof:[2,6.4,7.2,4.6,1.4],ramp:RAMP.rock,off:1,amp:1.3,belly:{t:.3,r:'silver'},tail:{type:'lunate',len:11,h:9,r:'rock',pat:(u,v)=>v<.14&&u>.6?{r:RAMP.silver,i:0}:null},
  dor:{u0:.3,u1:.48,h:8,sweep:5,shape:t=>t<.55?t/.55:Math.max(0,1-(t-.55)/.45*1.4),pat:(u,v)=>v<.25?{r:RAMP.silver,i:0}:null},anal:{u0:.72,u1:.8,h:2},pect:{u:.3,l:7,w:2,off:1},eye:{u:.08,v:.3,r:1},
  pat:(u,v,px)=>u>.15&&u<.2&&v<.2&&v>-.4&&Math.floor(px)%2===0?{r:RAMP.rock,i:5}:null},
};
function fishSprite(k,fr,st){const S=CSPEC[k],tail=S.tail?S.tail.len:2,w=Math.ceil(S.L+tail+5),h=Math.ceil((S.H+(S.dor?S.dor.h:0)+2)*2+2);
 const{parts,cy}=fishParts(S,st==='stun'?1:fr,{flee:st==='flee'});const ps=st==='stun'?xformParts(parts,w/2,cy,.5):parts;
 return pxRender(w,Math.max(h,cy*2+2),ps.map(p=>S.off&&p.g==='body'?Object.assign(p,{off:S.off}):p))}
// ---- các loài có dáng riêng ----
const JELLY={sualua:{s:1,wd:1,ht:1,tl:12,n:6,a:.75,o:8,b:['#ffe0c0','#ff9a5a','#e85a2a','#8a2a10'],r:RAMP.yellow,t:['#ffd0a0','#ff8a4a','#c84a1a']},
 suahop:{s:1,wd:.8,ht:1.5,tl:16,n:4,a:.42,o:0,b:RAMP.glass,r:null,t:['#ffffff','#d0f0ff','#8ab8d8']},
 suadia:{s:1.1,wd:1.15,ht:.75,tl:5,n:8,a:.7,o:4,b:['#d0e8ff','#7ab0ff','#3a6ad8','#1a2a7a'],r:['#ffffff','#b8d8ff','#6a8ad8'],t:['#b8d8ff','#7ab0ff','#3a6ad8']},
 sualuoc:{s:.9,wd:.75,ht:1.4,tl:3,n:2,a:.5,o:0,comb:1,b:['#ffffff','#f0d8ff','#c8a0f0','#7a5ab0'],r:null,t:['#f0d8ff','#c8a0f0','#7a5ab0']},
 suabom:{s:2.4,wd:1.2,ht:1,tl:22,n:9,a:.5,thin:.55,o:12,b:['#ffe8b0','#f8b860','#d87a2a','#7a3a10'],r:['#ffd0a0','#e88a3a','#a84a1a'],t:['#ffd890','#f0a040','#b8641a']}};
function specialSprite(k,fr,st){const ph=fr/4*Math.PI*2,P=[];let w=20,h=12;
 if(k==='bachtuoctai'){w=18;h=16;const R=['#ffe4e8','#f0a8b0','#c86a7a','#6a2a3a'],fl=Math.sin(ph)*1.5;
  for(let i=0;i<5;i++)P.push({seg:[5+i*2,9,4+i*2.4+Math.sin(ph+i)*.6,14],r0:1.2,r1:.7,ramp:R,z:1,g:'a'+i});
  P.push({ell:[9,7,5,4.6],ramp:R,z:3,g:'b',pat:(u,v)=>v<-.4?{r:R,i:0}:null},{ell:[4.4,3.6-fl*.4,2.2,1.4+fl*.2,-.5],ramp:R,z:2,g:'el'},{ell:[13.6,3.6-fl*.4,2.2,1.4+fl*.2,.5],ramp:R,z:2,g:'er'},{ell:[7.4,7.4,.8,.8],ramp:[DK,DK],z:5,g:'e1'},{ell:[10.6,7.4,.8,.8],ramp:[DK,DK],z:5,g:'e2'})}
 else if(k==='giunong'){w=16;h=16;const Tb=['#ffffff','#e8e0d0','#b8ae98','#6a6250'],Rd=['#ff9a8a','#e83a3a','#a81a1a','#4a0808'];
  for(let i=0;i<4;i++){const x=3+i*3.4,ht=8+((i*5)%4)*1.5;P.push({seg:[x,16,x+Math.sin(ph*.5+i)*.4,16-ht],r0:1.3,r1:1.1,ramp:Tb,z:1,g:'t'+i},{ell:[x+Math.sin(ph*.5+i)*.4,15.5-ht,1.9,1.3+Math.sin(ph+i)*.3],ramp:Rd,z:2,g:'h'+i})}}
 else if(k==='cuayeti'){w=22;h=14;const R=['#ffffff','#f0ece4','#c8c0b0','#6a6458'],st2=Math.sin(ph)*.8;
  for(let i=0;i<3;i++)for(const s of[-1,1])P.push({seg:[11+s*2,9,11+s*(5+i*1.6),13+(i%2?st2:-st2)*.4],r0:.7,r1:.5,ramp:R,z:1,g:'l'+i+s});
  P.push({ell:[11,8,4.6,3.4],ramp:R,z:3,g:'b',pat:(u,v,px,py)=>hashf(px|0,py|0,92)<.25?{o:1}:null});
  for(const s of[-1,1])P.push({seg:[11+s*3.6,7,11+s*8,4],r0:1.6,r1:1.8,ramp:R,z:4,g:'c'+s,pat:(u,v,px,py)=>hashf(px|0,py|0,93)<.4?{r:R,i:0}:Math.floor(px+py)%2?{o:1}:null});
  P.push({ell:[9.6,5.4,.6,.6],ramp:[DK,DK],z:5,g:'e1'},{ell:[12.4,5.4,.6,.6],ramp:[DK,DK],z:5,g:'e2'})}
 else if(k==='mucthan'){w=86;h=30;const R=['#ffc8b8','#e87a60','#c84a3a','#7a2418','#3a0e08'],bite=st==='bite',my=14,hx=52;
  // áo (thân) hướng ra sau bên trái, đầu và tay bên phải
  P.push({ell:[30,my,22,6.4],ramp:R,z:5,g:'m',pat:(u,v,px,py)=>hashf(Math.floor(px/2),Math.floor(py/2),94)<.2?{r:R,i:3}:v<-.5?{r:R,i:0}:null});
  P.push({poly:[[6,my],[14,my-9-Math.sin(ph)*1.5],[16,my]],ramp:R,z:4,g:'f1'},{poly:[[6,my],[14,my+9+Math.sin(ph)*1.5],[16,my]],ramp:R,z:4,g:'f2'});
  P.push({ell:[hx,my+.5,5,4.6],ramp:R,z:6,g:'h'},{ell:[hx-.5,my-.6,2.4,2.4],ramp:['#fff4d0','#f0d070','#a87a20','#3a2a08'],z:7,g:'eye'},{ell:[hx-.2,my-.6,1.1,1.4],ramp:[DK,DK],z:8,g:'pu',noOutline:true});
  for(let i=0;i<8;i++){let px=hx+4,py=my-2+i*.6,a=(i-3.5)*.09;for(let j=0;j<6;j++){a+=Math.sin(ph+i+j*.8)*.06;const nx=px+Math.cos(a)*3.4,ny=py+Math.sin(a)*3.4;P.push({seg:[px,py,nx,ny],r0:1.5*(1-j/7)+.4,r1:1.5*(1-(j+1)/7)+.4,ramp:R,z:i%2?3:6.5,g:'a'+i,off:i%2});px=nx;py=ny}}
  for(let i=0;i<2;i++){let px=hx+4,py=my+(i?1.2:-1.2),a=bite?(i?.02:-.02):(i?.18:-.18);const n=bite?10:8;for(let j=0;j<n;j++){a+=bite?0:Math.sin(ph*1.5+i*2+j)*.12;const nx=px+Math.cos(a)*3,ny=Math.max(1,Math.min(h-2,py+Math.sin(a)*3));P.push({seg:[px,py,nx,ny],r0:j>n-3?1.3:.6,r1:j>n-3?1.1:.6,ramp:R,z:2,g:'tt'+i});px=Math.min(w-2,nx);py=ny}}}
 else if(JELLY[k]){const J=JELLY[k],sc=J.s;w=Math.round(22*sc);h=Math.round((14+J.tl)*sc);const pu=(Math.cos(ph)+1)/2,rx=(7.4-pu*1.6)*sc*J.wd,ry=(5+pu*1.2)*sc*J.ht,cx=w/2,cy=7*sc;
  P.push({ell:[cx,cy+ry*.2,rx,ry],ramp:J.b,alpha:J.a,z:5,g:'bell',noLine:true,pat:(u,v,px,py)=>v>.25?'skip':J.comb&&Math.floor(px*1.3+py)%4===0?['#ff8ab0','#ffd860','#7af4ff','#a0ff8a'][(Math.floor(px)+fr)&3]:null});
  if(J.r)for(let i=0;i<4;i++){const a=(i-1.5)*.62;P.push({ell:[cx+Math.sin(a)*rx*.45,cy+1.6*sc,1.4*sc,1.1*sc],ramp:J.r,z:6,g:'ring'+i,pat:(u,v)=>u*u+v*v<.25?'skip':null})}
  const nt=J.n;for(let i=0;i<nt;i++){const x=cx+(i-(nt-1)/2)*rx*2/(nt+.6),y0=cy+ry*.6,sg=Math.ceil(J.tl/2.6);for(let s=0;s<sg;s++)P.push({seg:[x+Math.sin(ph+i+s*.6)*.7*sc*(1+s*.15),y0+s*2.6*sc,x+Math.sin(ph+i+s*.6+.6)*.7*sc*(1+s*.15),y0+(s+1)*2.6*sc],r0:.45*sc*(J.thin||1),r1:.42*sc*(J.thin||1),ramp:J.t,alpha:J.a,z:4,g:'t'+i,noLine:true})}
  if(J.o)for(let i=0;i<3;i++)P.push({seg:[cx+(i-1)*1.4*sc,cy+3*sc,cx+(i-1)*2*sc+Math.sin(ph+i)*1.2*sc,cy+(4+J.o)*sc],r0:.9*sc,r1:.5*sc,ramp:J.t,alpha:.8,z:4.5,g:'oral'+i,noLine:true})}
 else if(k==='saobien'){w=14;h=10;const R=['#ffd0b0','#ff8a5a','#d84a2a','#7a1a10'];for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*2/5+Math.sin(ph+i)*.05;P.push({seg:[7,5.4,7+Math.cos(a)*6,5.2+Math.sin(a)*4.4],r0:1.8,r1:.6,ramp:R,z:1,g:'a'+i,pat:(u,v,px,py)=>hashf(px|0,py|0,76)<.22?{r:R,i:0}:null})}P.push({ell:[7,5.4,2,1.8],ramp:R,z:2,g:'c'})}
 else if(k==='cuaanso'){w=14;h=11;const S2=RAMP.cream,R=['#ffc890','#e8803a','#a84a1a','#4a2010'],st2=Math.sin(ph)*.8;
  P.push({ell:[5,5,4.6,4],ramp:S2,z:3,g:'sh',pat:(u,v,px,py)=>Math.abs(Math.hypot(px-5,py-5)%2.4-1.2)<.4?{o:2}:null});
  for(let i=0;i<3;i++)P.push({seg:[8+i*1.2,8,9+i*1.6,10.4+(i%2?st2:-st2)*.5],r0:.6,r1:.5,ramp:R,z:2,g:'l'+i});
  P.push({ell:[10,6.6,2.4,2],ramp:R,z:4,g:'cl'},{ell:[12,5.6,1.4,1.1],ramp:R,z:5,g:'cl2'},{seg:[10.4,4.8,10.8,2.6],r0:.3,r1:.3,ramp:[DK,DK],z:5,g:'e',noOutline:true},{ell:[10.8,2.4,.6,.6],ramp:[DK,DK],z:6,g:'e2'})}
 else if(k==='bachtuockl'){w=64;h=40;const R=['#ffc8b0','#f0a080','#c86a50','#8a3a2a','#4a1a14'],bite=st==='bite',mx=48,my=14;
  const spot=(u,v,px,py)=>hashf(Math.floor(px/2),Math.floor(py/2),51)<.22?{r:R,i:3}:v<-.4?{r:R,i:0}:null;
  // 8 tua: gốc dưới thân, cong về phía sau; khi chộp thì 2 tua trước vươn thẳng tới trước
  for(let i=0;i<8;i++){const far=i%2,base=mx-6+i*.8,n=7;let px=base,py=my+7,a=Math.PI*(.62+i*.06),len=bite&&i<2?5.8:4.2;
   for(let j=0;j<n;j++){const wv=Math.sin(ph+i*.9+j*.7)*.35;if(bite&&i<2)a=lerp(a,-.15+i*.25,.35);else a+=wv*.4+(j>3?.18:0);const nx=px+Math.cos(a)*len,ny=py+Math.sin(a)*len*.8,r0=2.6*(1-j/n)+.5,r1=2.6*(1-(j+1)/n)+.4;
    P.push({seg:[px,py,nx,ny],r0,r1,ramp:R,off:far,z:far?1:6,g:'t'+i,pat:(u,v)=>v>.3&&j%1===0?{r:R,i:0}:null});px=nx;py=Math.min(h-2,ny)}}
  P.push({ell:[mx,my,11,8.5,-.35],ramp:R,z:5,g:'m',pat:spot});
  P.push({ell:[mx-8,my+3,4,3],ramp:R,z:5.5,g:'hd'});
  for(const[ex,ey]of[[mx-7,my+1],[mx-3,my+3]])P.push({ell:[ex,ey,1.5,1.3],ramp:['#fff4b0','#f0d070','#c8a040','#6a5018'],z:7,g:'e'+ex},{seg:[ex-.8,ey,ex+.8,ey],r0:.45,r1:.45,ramp:[DK,DK],flat:0,z:8,g:'p'+ex,noOutline:true})}
 else if(k==='tomhum'){w=32;h=16;const cy=9,R=RCV.lob,sp=(u,v,px,py)=>hashf(Math.floor(px),Math.floor(py),33)<.16?{r:R,i:0}:null;
  for(let i=0;i<4;i++){const x0=15+i*1.6,a=Math.sin(ph+i*1.4)*.8;P.push({seg:[x0,cy+1.5,x0-1+a,cy+5],r0:.5,r1:.4,ramp:R,off:1,z:2,g:'lg'+i})}
  for(const[x0,rx,ry]of[[11,2.6,2.6],[7.4,2.2,2.3],[4.4,1.8,2]])P.push({ell:[x0,cy+.3,rx,ry],ramp:R,z:4,g:'ab'+x0,pat:sp});
  P.push({poly:[[3,cy],[0,cy-2.6],[0,cy+3],[3,cy+1.4]],ramp:R,off:1,z:3,g:'fan'});
  P.push({ell:[17.5,cy,5.4,3.3],ramp:R,z:5,g:'car',pat:(u,v,px,py)=>v<-.3&&Math.floor(px)%2?{r:R,i:0}:sp(u,v,px,py)});
  const aw=Math.sin(ph)*.6;P.push({seg:[21,cy-2,26,cy-6+aw],r0:.5,r1:.35,ramp:R,z:6,g:'an1'},{seg:[26,cy-6+aw,31,cy-4+aw],r0:.35,r1:.25,ramp:R,z:6,g:'an1'},{seg:[21.5,cy-1,27,cy-3-aw],r0:.4,r1:.3,ramp:R,off:1,z:4,g:'an2'},{seg:[27,cy-3-aw,31,cy-1],r0:.3,r1:.2,ramp:R,off:1,z:4,g:'an2'});
  P.push({ell:[21.6,cy-2.2,.8,.8],ramp:[DK,DK],flat:0,z:7,g:'e'})}
 else if(k==='cuanhen'){w=32;h=18;const cx=16,cy=8,R=RCV.spid;
  for(let i=0;i<4;i++)for(const sd of[-1,1]){const wg=Math.sin(ph+i*1.3+(sd>0?0:Math.PI))*.8,hx=cx+sd*(.8+i*.5),hy=cy+.5+i*.3,kx=hx+sd*(4.2+i*.9),ky=cy-3+i*.9+wg*.5,tx=kx+sd*(2.2+i*.5),ty=h-1.5-Math.max(0,wg)*1.2;
   P.push({seg:[hx,hy,kx,ky],r0:.65,r1:.5,ramp:R,off:i%2,z:i%2?1:3,g:'l'+i+sd},{seg:[kx,ky,tx,ty],r0:.5,r1:.3,ramp:R,off:i%2,z:i%2?1:3,g:'l'+i+sd})}
  P.push({poly:[[cx-3.4,cy-2.4],[cx+3.4,cy-2.4],[cx+1.8,cy+3.2],[cx-1.8,cy+3.2]],ramp:R,z:5,g:'b',pat:(u,v,px,py)=>hashf(Math.floor(px),Math.floor(py),34)<.2?{r:R,i:3}:v<-.4?{r:R,i:0}:null});
  for(const sd of[-1,1])P.push({ell:[cx+sd*1.3,cy-3.6,.7,.7],ramp:[DK,DK],flat:0,z:6,g:'e'+sd})}
 else if(k==='giunlua'){w=16;h=9;const R=RCV.worm;for(let i=0;i<7;i++){const x0=2.5+i*1.8,y0=5+Math.sin(i*.9+ph)*1.4;P.push({ell:[x0,y0,1.4,1.6],ramp:R,z:4+i*.01,g:'s'+i,pat:(u,v)=>v<-.3?{r:R,i:0}:null});
   for(const sd of[-1,1])P.push({seg:[x0,y0+sd*1.2,x0+.4,y0+sd*2.6],r0:.25,r1:.2,ramp:['#ffffff','#fff4d0','#f8e0a0','#c8a060','#6a4a20'],z:3,g:'h'+i+sd,noLine:true})}
  P.push({ell:[14.2,5+Math.sin(6*.9+ph)*1.4,1.3,1.3],ramp:R,z:5,g:'hd'})}
 else if(k==='mucdom'){w=16;h=8;const cy=4,R=RCV.sq,pu=Math.sin(ph)*.4;
  P.push({seg:[2,cy,9,cy],r0:.8,r1:1.9,ramp:R,z:5,g:'m',pat:(u,v,px,py)=>hashf(Math.floor(px),Math.floor(py),35)<.25?'#ffffff':null});
  for(const sd of[-1,1])P.push({poly:[[1,cy],[3,cy+sd*(2.2+pu)],[5,cy+sd*1.2]],ramp:R,alpha:.6,z:4,g:'f'+sd,noLine:true});
  P.push({ell:[10.2,cy,1.3,1.3],ramp:R,z:6,g:'h'},{ell:[10.4,cy-.4,.55,.55],ramp:[DK,DK],flat:0,z:7,g:'e'});
  for(let i=0;i<3;i++)P.push({seg:[11,cy-.8+i*.8,14.5,cy-1+i*1+Math.sin(ph+i)*.6],r0:.35,r1:.25,ramp:R,off:1,z:4,g:'a'+i})}
 else if(k==='chinhhang'){w=46;h=14;const cy=7,n=10,R=RCV.eel;let pts=[];for(let i=0;i<=n;i++){const u=i/n;pts.push([42-u*40,cy+Math.sin(ph-u*4)*1.8*u])}
  for(let i=0;i<n;i++){const u=i/n,r0=i===0?2.4:2.8-u*1.7,r1=2.8-(u+1/n)*1.7;P.push({seg:[...pts[i],...pts[i+1]],r0,r1,ramp:R,z:5,g:'b',pat:(uu,v)=>v>.4?{r:R,i:0}:null})}
  for(let i=2;i<n;i++)P.push({seg:[pts[i][0],pts[i][1]-2.4+i*.15,pts[i+1][0],pts[i+1][1]-2.3+i*.15],r0:.6,r1:.5,ramp:R,off:1,z:4,g:'df'});
  const hp=pts[0],mo=st==='bite'?1.4:.5;P.push({poly:[[hp[0]-2,hp[1]+.6],[hp[0]+3,hp[1]+.2+mo],[hp[0]+2,hp[1]+2+mo],[hp[0]-3,hp[1]+1.8]],ramp:R,z:6,g:'jaw'});
  P.push({ell:[hp[0]-1.2,hp[1]-1.3,.8,.8],ramp:EYEW,z:7,g:'eye'},{ell:[hp[0]-1,hp[1]-1.3,.45,.45],ramp:[DK,DK],flat:0,z:8,g:'p',noOutline:true})}
 if(k==='cuada'){w=18;h=12;const cx=9,cy=6.5;
  for(let i=0;i<4;i++)for(const sd of[-1,1]){const bx=cx+sd*(1.5+i*.9),a=(sd>0?.4:Math.PI-.4)+(i-1.5)*.25*sd+Math.sin(ph+i*1.3+(sd>0?0:Math.PI))*.25,kx=bx+Math.cos(a)*3,ky=cy+1+Math.sin(Math.abs(a-Math.PI/2)>1?.3:.6)*2.2,tx=kx+Math.cos(a+sd*.9)*2.6,ty=ky+2.6;
   P.push({seg:[bx,cy+.5,kx,ky],r0:.75,r1:.6,ramp:RAMP.orange,off:1,z:sd>0?2:1,g:'leg'+i+sd},{seg:[kx,ky,tx,ty],r0:.6,r1:.4,ramp:RAMP.orange,off:1,z:sd>0?2:1,g:'leg'+i+sd})}
  P.push({ell:[cx,cy,5,3],ramp:RAMP.orange,z:5,g:'body',pat:(u,v)=>v>.4?{r:RAMP.pink,i:2}:null});
  const cl=Math.sin(ph)*.5;for(const sd of[-1,1])P.push({ell:[cx+sd*6,cy-2.2-cl*sd,2.2,1.5,sd*.5],ramp:RAMP.orange,z:6,g:'claw'+sd},{seg:[cx+sd*3.6,cy-.5,cx+sd*5.4,cy-1.8],r0:.8,r1:.8,ramp:RAMP.orange,off:1,z:5.5,g:'claw'+sd});
  for(const sd of[-1,1])P.push({seg:[cx+sd*1.3,cy-2.6,cx+sd*1.6,cy-4],r0:.5,r1:.5,ramp:RAMP.dark,z:6,g:'eye'+sd},{ell:[cx+sd*1.6,cy-4.2,.8,.8],ramp:[DK,DK],flat:0,z:7,g:'eyeb'+sd,pat:(u,v)=>u<0&&v<0?'#fff4d0':null})}
 else if(k==='cadUoi'){w=30;h=12;const cy=6,buried=st==='hide';const fl=Math.sin(ph)*1.1;
  P.push({seg:[3,cy+.5,13,cy],r0:.5,r1:.9,ramp:RAMP.sand,off:1,z:2,g:'tail',pat:(u)=>Math.floor(u*8)%2?'#2ad0f0':null});
  P.push({ell:[19,cy,9.5,3.2+fl*.25],ramp:RAMP.sand,z:5,g:'disc',pat:(u,v,px,py)=>{if(Math.abs(v)>.75-fl*.08)return{o:1};return hashf(Math.floor(px/2),Math.floor(py/2),3)<.22?'#2ad0f0':null}});
  P.push({poly:[[11,cy],[16,cy-3.2-fl],[24,cy-3.4-fl],[28,cy]],ramp:RAMP.sand,z:4,g:'wing',pat:(u,v,px,py)=>hashf(Math.floor(px/2),Math.floor(py/2),4)<.2?'#2ad0f0':null});
  for(const ex of[23.5,25.5])P.push({ell:[ex,cy-2.2,.8,.8],ramp:EYEW,z:7,g:'eye'+ex},{ell:[ex+.2,cy-2.2,.5,.5],ramp:[DK,DK],flat:0,z:8,g:'p'+ex,noOutline:true});
  if(buried)P.forEach(p=>{p.off=(p.off||0)+1});
  if(buried){const c=pxRender(w,h,P),[o,x]=mkCv(c.width,c.height);x.drawImage(c,0,0);x.fillStyle=RAMP.sand[2];for(let i=0;i<w;i+=2)if(hashf(i,1,7)<.7)x.fillRect(i+1,cy+2+(hashf(i,2,7)*2|0),2,6);return o}}
 else if(k==='tomtit'){w=20;h=12;const cy=6.5;
  for(let i=0;i<5;i++){const x=4+i*2.6,y=cy+Math.sin(ph-i*.8)*.4;P.push({ell:[x,y,1.8,2.4-i*.08],ramp:i%2?RAMP.jade:RAMP.algae,z:5,g:'s'+i,pat:(u,v,px,py)=>hashf(Math.floor(px),Math.floor(py),2)<.18?'#ff9a4a':null})}
  P.push({poly:[[0,cy-2.5],[3.5,cy-.8],[3.5,cy+.8],[0,cy+2.5],[1.2,cy]],ramp:RAMP.pink,z:4,g:'fan'});
  P.push({ell:[17,cy-.5,2.4,2],ramp:RAMP.algae,z:6,g:'head'});
  P.push({seg:[17.6,cy-2,18.2,cy-4.4],r0:.5,r1:.5,ramp:RAMP.dark,z:6,g:'st'},{ell:[18.4,cy-4.8,1.2,1.1],ramp:RAMP.glow,z:7,g:'eye',pat:(u)=>Math.abs(u)<.3?{r:RAMP.glow,i:3}:null});
  const pu=st==='hit'?1:0;P.push({seg:[16,cy+1.4,18.5+pu*2,cy+2.6],r0:.9,r1:.7,ramp:RAMP.orange,z:7,g:'raptor'},{seg:[18.5+pu*2,cy+2.6,17+pu*3,cy+.6],r0:.7,r1:1.1,ramp:RAMP.pink,z:7.1,g:'raptor'});
  for(let i=0;i<3;i++)P.push({seg:[7+i*3,cy+2,6.5+i*3+Math.sin(ph+i)*.6,cy+4.2],r0:.45,r1:.4,ramp:RAMP.orange,z:3,g:'leg'+i})}
 else if(k==='mucong'){w=24;h=12;const cy=6;const pu=Math.sin(ph)*.5;
  P.push({seg:[3,cy,15,cy],r0:1.4,r1:2.8,ramp:RAMP.silver,z:5,g:'mantle',pat:(u,v,px,py)=>hashf(Math.floor(px),Math.floor(py),6)<.14?{r:RAMP.pink,i:1}:null});
  for(const sd of[-1,1])P.push({poly:[[2,cy],[6,cy+sd*(3.6+pu)],[13,cy+sd*(3.4-pu)],[14,cy+sd*2]],ramp:RAMP.glow,alpha:.5,z:sd>0?6:3,g:'fin'+sd,noLine:true});
  P.push({ell:[15.8,cy,1.9,1.9],ramp:RAMP.silver,z:6,g:'head'},{ell:[16,cy-.3,1.1,1.1],ramp:RAMP.glow,z:7,g:'eye',pat:(u,v)=>u*u+v*v<.25?DK:null});
  for(let i=0;i<4;i++){const y=cy-1.2+i*.8,a=Math.sin(ph+i*1.3)*.25;P.push({seg:[17,y,21.5,y+a*4],r0:.55,r1:.35,ramp:RAMP.silver,off:1,z:4,g:'arm'+i})}}
 else if(k==='cangua'){w=18;h=26;const sw=Math.sin(ph)*.5,pts=[[9,5],[10,8],[10.4,11],[9.6,14.2],[8.4,16.8],[8.6,19.4],[10.6,21.4],[12.6,20.8],[12.6,18.8],[11,18.6]],rr=[2.3,2.8,3,2.8,2.3,1.6,1.1,.8,.6,.5];
  for(let i=0;i<pts.length-1;i++)P.push({seg:[pts[i][0]+(i<5?sw:0),pts[i][1],pts[i+1][0]+(i<4?sw:0),pts[i+1][1]],r0:rr[i],r1:rr[i+1],ramp:RAMP.orange,z:5,g:'b',pat:(u,v,px,py)=>Math.floor(py)%2===0?{r:RAMP.orange,i:2}:hashf(Math.floor(px),Math.floor(py),14)<.12?'#fff4d0':null});
  P.push({ell:[9.4+sw,4,2.6,2.1,-.2],ramp:RAMP.orange,z:6,g:'h'},{seg:[11.4+sw,4.4,15.6+sw,5.2],r0:.9,r1:.7,ramp:RAMP.orange,z:6,g:'h'},{seg:[8.6+sw,2.2,8+sw,.6],r0:.7,r1:.4,ramp:RAMP.orange,z:6,g:'h'});
  P.push({poly:[[6.6,10],[4.2+Math.sin(ph*2),11],[4.4-Math.sin(ph*2),13.2],[7,13.4]],ramp:RAMP.glass,alpha:.65,z:4,g:'fin',noLine:true});
  P.push({ell:[10.2+sw,3.6,.9,.9],ramp:EYEW,z:8,g:'e'},{ell:[10.5+sw,3.6,.5,.5],ramp:[DK,DK],flat:0,z:9,g:'p',noOutline:true})}
 else if(k==='mucnang'){w=26;h=14;const cy=7,cam=st==='hide',R0=cam?RAMP.kelp:RAMP.rust,pu=Math.sin(ph)*.6;
  const zb=(u,v,px,py)=>cam?(hashf(Math.floor(px/2),Math.floor(py/2),15)<.3?{r:RAMP.kelp,i:3}:null):(Math.floor(px*.6+py*.3)%3===0?{r:RAMP.cream,i:1}:null);
  for(const sd of[-1,1])P.push({poly:[[2,cy],[3,cy+sd*(4.4+pu)],[10,cy+sd*(4.8-pu)],[16,cy+sd*(4.2+pu)],[17,cy+sd*2]],ramp:cam?RAMP.kelp:RAMP.rust,alpha:.85,z:sd>0?6:3,g:'fr'+sd,noLine:true,off:1});
  P.push({ell:[9.6,cy,8,3.8],ramp:R0,z:5,g:'m',pat:zb},{ell:[18.2,cy,2.4,2.4],ramp:R0,z:6,g:'hd',pat:zb});
  P.push({ell:[18.6,cy-1,1.2,.9],ramp:EYEW,z:7,g:'e',pat:(u,v)=>Math.abs(v)<.35?DK:null});
  for(let i=0;i<4;i++){const y=cy-1+i*.7,a=Math.sin(ph+i)*.2;P.push({seg:[19.5,y,25,y+a*4+(i-1.5)*.9],r0:.8,r1:.35,ramp:R0,off:1,z:4,g:'a'+i})}}
 else if(k==='nhimbien'){w=20;h=14;const cx=10,cy=10;for(let i=0;i<15;i++){const a=Math.PI+.1+i/14*(Math.PI-.2),l=7.6+Math.sin(ph+i*1.7)*.5+(i%2)*1.2;P.push({seg:[cx+Math.cos(a)*3.5,cy+Math.sin(a)*3,cx+Math.cos(a)*l,cy+Math.sin(a)*l*.9],r0:.55,r1:.25,ramp:RAMP.purple,off:1,z:i%2?3:6,g:'s'+i})}
  P.push({ell:[cx,cy,4.8,3.6],ramp:RAMP.purple,off:1,z:5,g:'b',pat:(u,v,px,py)=>(Math.floor(px)+Math.floor(py))%3===0?{r:RAMP.purple,i:1}:null})}
 else if(k==='caduoidien'){w=26;h=14;const cy=7,buried=st==='hide',fl=Math.sin(ph)*.8;
  P.push({seg:[2,cy+.5,9,cy],r0:.7,r1:1.4,ramp:RAMP.wood,z:2,g:'t'},{poly:[[1,cy-1.6],[3.5,cy],[1,cy+1.6]],ramp:RAMP.wood,z:2,g:'t'});
  P.push({ell:[16,cy,9,4.2+fl*.2],ramp:RAMP.wood,z:5,g:'d',pat:(u,v,px,py)=>{const a=Math.hypot(px-12,py-cy),b=Math.hypot(px-20,py-cy);if(a<1.6||b<1.6)return{r:RAMP.wood,i:3};return hashf(Math.floor(px/2),Math.floor(py/2),16)<.15?{r:RAMP.wood,i:0}:null}});
  for(const ex of[20.5,22.5])P.push({ell:[ex,cy-2.6,.75,.75],ramp:EYEW,z:7,g:'e'+ex},{ell:[ex+.2,cy-2.6,.45,.45],ramp:[DK,DK],flat:0,z:8,g:'p'+ex,noOutline:true});
  if(buried){P.forEach(p=>{p.off=(p.off||0)+1});const c=pxRender(w,h,P),[o,x]=mkCv(c.width,c.height);x.drawImage(c,0,0);x.fillStyle=RAMP.sand[2];for(let i=0;i<w;i+=2)if(hashf(i,1,9)<.7)x.fillRect(i+1,cy+1+(hashf(i,2,9)*2|0),2,7);return o}}
 else if(k==='baongu'){w=18;h=10;P.push({ell:[9,6,7.4,3.4,-.08],ramp:RAMP.rock,off:1,z:4,g:'s',pat:(u,v,px,py)=>{if(v<-.35&&Math.floor(px)%3===0&&px>4&&px<15)return{r:RAMP.dark,i:1};const q=Math.sin(px*.9+py*1.3);return q>.6?{r:RAMP.jade,i:1}:q<-.7?{r:RAMP.purple,i:1}:null}});
  P.push({ell:[9,8.4,6.4,1.2],ramp:RAMP.jade,z:3,g:'f',pat:(u,v,px)=>Math.floor(px+fr)%2?{r:RAMP.jade,i:2}:null})}
 else if(k==='bachtuoc'){w=26;h=22;const cam=st==='hide',R0=cam?RAMP.rock:RAMP.rust,pat=(u,v,px,py)=>{const q=hashf(Math.floor(px/2),Math.floor(py/2),cam?11:8);return q<.18?{r:R0,i:cam?4:3}:q>.86?{r:cam?RAMP.rock:RAMP.cream,i:cam?1:1}:null};
  for(let a=0;a<6;a++){let x=12+(a-2.5)*1.6,y=14,ang=Math.PI/2+(a-2.5)*.38;for(let s=0;s<5;s++){const nx=x+Math.cos(ang)*2.2,ny=y+Math.sin(ang)*2.2;P.push({seg:[x,y,nx,ny],r0:1.5-s*.25,r1:1.25-s*.25,ramp:R0,z:a%2?3:4,g:'arm'+a,pat});x=nx;y=ny;ang+=Math.sin(ph+a*1.1+s*.7)*.45+(a<3?.18:-.18)}}
  P.push({ell:[12,9,5.6,6.2,-.25],ramp:R0,z:5,g:'mantle',pat},{ell:[12.6,13.5,4.6,2.6],ramp:R0,z:5.5,g:'web',pat});
  for(const ex of[10,15])P.push({ell:[ex,12.4,1.2,1],ramp:EYEW,z:7,g:'e'+ex},{seg:[ex-.6,12.4,ex+.6,12.4],r0:.45,r1:.45,ramp:[DK,DK],flat:0,z:8,g:'p'+ex,noOutline:true})}
 else if(k==='ruabien'){w=44;h=26;const cx=20,cy=12,fl=Math.sin(ph)*.6;
  P.push({seg:[cx+6,cy+3,cx+14+Math.cos(fl)*2,cy+9+fl*6],r0:2.2,r1:1.2,ramp:RAMP.algae,off:2,z:2,g:'ffar'},{seg:[cx-9,cy+3,cx-14,cy+6-fl*2],r0:1.8,r1:1,ramp:RAMP.algae,off:2,z:2,g:'rfar'});
  P.push({ell:[cx,cy+2.6,12.5,3.2],ramp:RAMP.cream,z:4,g:'plastron'});
  P.push({ell:[cx,cy,13,6.4],ramp:RAMP.wood,z:5,g:'shell',pat:(u,v,px,py)=>{const gx=u*3.2,gy=(v+1)*1.6+((Math.floor(u*3.2+10)%2)*.5),fx=gx-Math.floor(gx),fy=gy-Math.floor(gy);if(fx<.13||fy<.12)return{r:RAMP.cream,i:2};return(fx-.5)*(fx-.5)+(fy-.5)*(fy-.5)<.06?{o:-1}:null}});
  P.push({seg:[cx+12,cy+1,cx+16,cy+.5],r0:2.2,r1:2.4,ramp:RAMP.algae,off:2,z:6,g:'neck'},{ell:[cx+17.6,cy+.2,3.1,2.4],ramp:RAMP.algae,off:2,z:6.5,g:'head',pat:(u,v,px,py)=>(Math.floor(px)+Math.floor(py))%3===0&&v<.3?{r:RAMP.cream,i:2}:null});
  P.push({ell:[cx+18.8,cy-.6,.8,.8],ramp:[DK,DK],flat:0,z:7,g:'eye',pat:(u,v)=>u<0&&v<0?'#fff4d0':null});
  P.push({seg:[cx+7,cy+3,cx+15+Math.cos(fl)*2,cy+10+fl*7],r0:2.6,r1:1.4,ramp:RAMP.algae,off:1,z:8,g:'fnear',pat:(u,v,px,py)=>(Math.floor(px)+Math.floor(py))%3===0?{r:RAMP.cream,i:2}:null},{seg:[cx-9,cy+3.5,cx-14.5,cy+7-fl*2],r0:2,r1:1.2,ramp:RAMP.algae,off:1,z:8,g:'rnear'})}
 else if(k==='suatrang'){w=22;h=28;const pu=(Math.cos(ph)+1)/2,rx=7.4-pu*1.6,ry=5+pu*1.2,cy=7;
  P.push({ell:[11,cy+ry*.2,rx,ry],ramp:RAMP.glass,alpha:.5,z:5,g:'bell',noLine:true,pat:(u,v)=>v>.25?'skip':null});
  for(let i=0;i<4;i++){const a=(i-1.5)*.62;P.push({ell:[11+Math.sin(a)*rx*.45,cy+1.6,1.4,1.1],ramp:RAMP.pink,z:6,g:'ring'+i,pat:(u,v)=>u*u+v*v<.25?'skip':null})}
  for(let i=0;i<7;i++){const x=11+(i-3)*rx/3.6,y0=cy+ry*.2+ry*.4;for(let s=0;s<4;s++)P.push({seg:[x+Math.sin(ph+i+s)*.6,y0+s*2.6,x+Math.sin(ph+i+s+1)*.6,y0+s*2.6+2.6],r0:.42,r1:.42,ramp:RAMP.glass,alpha:.5,z:4,g:'t'+i,noLine:true})}
  for(let i=0;i<3;i++)P.push({seg:[11+(i-1)*1.4,cy+3,11+(i-1)*2+Math.sin(ph+i)*1.2,cy+12],r0:.9,r1:.5,ramp:RAMP.glass,alpha:.75,z:4.5,g:'oral'+i,noLine:true})}
 else if(k==='luonvan'){w=44;h=14;const cy=7,n=9;let pts=[];for(let i=0;i<=n;i++){const u=i/n;pts.push([40-u*38,cy+Math.sin(ph-u*4)*1.6*u])}
  const net=(u,v,px,py)=>{const gx=px/3.2,gy=py/3.2+(Math.floor(px/3.2)%2)*.5,fx=gx-Math.floor(gx)-.5,fy=gy-Math.floor(gy)-.5;return fx*fx+fy*fy<.12?{r:RAMP.cream,i:0}:{r:RAMP.dark,i:1}};
  for(let i=0;i<n;i++){const u=i/n,r0=i===0?2.6:3.1-u*1.6,r1=3.1-(u+1/n)*1.6;P.push({seg:[...pts[i],...pts[i+1]],r0,r1,ramp:RAMP.cream,z:5,g:'b',pat:net})}
  const hp=pts[0],mo=st==='bite'?1.4:.6;P.push({poly:[[hp[0]-2,hp[1]+.6],[hp[0]+3,hp[1]+.2+mo],[hp[0]+2,hp[1]+2.2+mo],[hp[0]-3,hp[1]+2]],ramp:RAMP.cream,z:6,g:'jaw',pat:net});
  P.push({ell:[hp[0]-1.2,hp[1]-1.4,.85,.85],ramp:EYEW,z:7,g:'eye'},{ell:[hp[0]-1,hp[1]-1.4,.5,.5],ramp:[DK,DK],flat:0,z:8,g:'p',noOutline:true})}
 const c=pxRender(w,h,st==='stun'?xformParts(P,w/2,h/2,.45):P);return c}
const CREA_SPECIAL=new Set(['bachtuoctai','giunong','cuayeti','mucthan','sualua','suahop','suadia','sualuoc','suabom','saobien','cuaanso','bachtuockl','tomhum','cuanhen','giunlua','mucdom','chinhhang','cuada','cadUoi','tomtit','mucong','bachtuoc','ruabien','suatrang','luonvan','cangua','mucnang','nhimbien','caduoidien','baongu']);
function puffSprite(fr){const P=[],c=12,ph=fr/4*Math.PI*2;for(let i=0;i<16;i++){const a=i/16*Math.PI*2;P.push({seg:[c+Math.cos(a)*7,c+Math.sin(a)*7,c+Math.cos(a)*10.2,c+Math.sin(a)*10.2],r0:.6,r1:.3,ramp:RAMP.cream,z:3,g:'sp'+i})}
 P.push({ell:[c,c,8,8],ramp:RAMP.sand,z:5,g:'b',pat:(u,v,px,py)=>v>.35?{r:RAMP.cream}:hashf(Math.floor(px/2),Math.floor(py/2),5)<.25?{r:RAMP.wood,i:3}:null});
 P.push({ell:[c+4,c-2,2.1,2.1],ramp:EYEW,z:7,g:'e'},{ell:[c+4.6,c-2,1.2,1.3],ramp:[DK,DK],flat:0,z:8,g:'p',noOutline:true,pat:(u,v)=>u<-.2&&v<-.2?'#fff4d0':null});
 P.push({ell:[c-8.2,c,1.4,2.6+Math.sin(ph)*.6],ramp:RAMP.sand,z:4,g:'t'});return pxRender(24,24,P)}
// fr 0..3, st: '', 'flee', 'stun', 'hide', 'puff', 'bite'
function creaSprite(k,fr,st){fr=(fr|0)%4;return cache('cr'+k+fr+(st||''),()=>{
 if(CREA[k]&&CREA[k].base){const s=creaSprite(CREA[k].base,fr,st),[o,x]=mkCv(s.width,s.height);x.drawImage(s,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=.55;x.fillStyle=CREA[k].tint;x.fillRect(0,0,s.width,s.height);x.globalAlpha=.35;x.globalCompositeOperation='lighter';x.drawImage(s,0,0);return o}
 if(k==='canoc'&&st==='puff')return puffSprite(fr);
 if(k==='camukl'&&st==='bite'){const s=fishSprite(k,fr,''),[o,x]=mkCv(s.width,s.height);x.drawImage(s,0,0);const mx=s.width-6,my=Math.round(s.height/2)+2;x.fillStyle=RAMP.wood[3];x.fillRect(mx-1,my-4,6,9);x.fillStyle=DK;x.fillRect(mx,my-3,5,7);x.fillStyle='#5a2020';x.fillRect(mx+1,my-1,3,3);return o}
 if(CREA_SPECIAL.has(k))return specialSprite(k,fr,st);
 return fishSprite(k,fr,st)})}
