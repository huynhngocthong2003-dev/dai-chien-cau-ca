'use strict';
// ================= MÔI TRƯỜNG: ô địa hình tự ghép, tường hang, san hô, rong, hải quỳ, rương, trai, kho báu =================
const SUITC=['#ff8a2a','#2ad0b0','#e85ab0','#f0d040'];
// ---- ô địa hình: m = 8 bit hàng xóm đặc (T, TR, R, BR, B, BL, L, TL), moss = gần mặt nước ----
const NB=[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]];
function tileMask(tx,ty){let m=0;for(let i=0;i<8;i++)if(SOLID[W.at(tx+NB[i][0],ty+NB[i][1])])m|=1<<i;return m}
function tileSprite(v,m,vr,moss){return cache('t'+v+'_'+m+'_'+vr+(moss?1:0),()=>{const[c,x]=mkCv(T,T),img=x.createImageData(T,T),Dd=img.data;
 const R=v===1?RAMP.rock:v===6?RAMP.wood:RAMP.sand,open=i=>!(m&(1<<i));
 for(let y=0;y<T;y++)for(let X=0;X<T;X++){const px=X+.5,py=y+.5;
  // khoảng cách tới ô trống gần nhất và hướng của nó
  let d=99,dir=-1;for(let i=0;i<8;i++){if(!open(i))continue;const[dx,dy]=NB[i],rx0=dx*T,ry0=dy*T,ex=Math.max(rx0-px,0,px-(rx0+T)),ey=Math.max(ry0-py,0,py-(ry0+T)),e=Math.hypot(ex,ey);if(e<d){d=e;dir=i}}
  // bo góc ngoài
  const tO=open(0),bO=open(4),lO=open(6),rO=open(2);
  if((tO&&lO&&X+y<3)||(tO&&rO&&(T-1-X)+y<3)||(bO&&lO&&X+(T-1-y)<2)||(bO&&rO&&(T-1-X)+(T-1-y)<2))continue;
  let i;const up=dir===0||dir===1||dir===7,dn=dir===3||dir===4||dir===5;
  const n=hashf(Math.floor((X+(Math.floor(y/4)%2)*4)/8)+vr*3,Math.floor(y/4),v),grain=hashf(X,y,vr+v*7);
  if(v===6){// gỗ tàu đắm: ván ngang 4px, đường ghép, đinh
   i=(y%4===3)?3:(n<.3?2:1);if(y%4===0&&grain<.3)i=0;if((X+vr*5)%16===2&&y%4===1)i=4;}
  else if(v===1){// đá vôi rạn: phiến đá, khe nứt
   const bx=X+vr*7,blob=hashf(Math.floor((bx+Math.floor(y/5)*3)/6),Math.floor(y/5),v+vr),crack=((bx+Math.floor(y/5)*3)%6===0&&blob<.5)||(y%5===0&&blob>.7);
   i=d<6?(blob<.4?2:3):(blob<.3?3:4);if(crack)i=Math.min(5,i+1);if(grain>.95)i=Math.max(1,i-1);}
  else{// cát: hạt lấm tấm, gợn
   i=1+((y+Math.floor(Math.sin(X*.7+vr)*1.2))%5===0?1:0);if(grain<.14)i=2;if(grain>.94)i=0;if(v===3)i=Math.max(0,i-1);}
  // ánh sáng theo hướng mặt hở: trên sáng, dưới tối, bên tối vừa; sâu trong khối tối dần
  if(d<99){if(up){if(d<1)i=0;else if(d<3)i=Math.min(i,1);else if(d<5)i=Math.min(i,2)}else if(dn){if(d<1)i=R.length-1;else if(d<3)i=Math.max(i,R.length-2)}else{if(d<1)i=R.length-1;else if(d<2)i=Math.max(i,R.length-2)}}
  else if(v!==1)i=Math.min(R.length-1,i+1);
  let col=R[Math.max(0,Math.min(R.length-1,i))];
  if(moss&&v===1&&up&&d<4){const a=hashf(X,0,vr+11);if(d<1.5+a*2.5)col=d<1?RAMP.algae[1]:RAMP.algae[a<.5?2:3]}
  const[r,g,b]=rgbOf(col),j=(y*T+X)*4;Dd[j]=r;Dd[j+1]=g;Dd[j+2]=b;Dd[j+3]=255}
 x.putImageData(img,0,0);return c})}
// tường hang phía sau (tối hơn 40%, không va chạm)
function wallSprite(vr){return cache('wl'+vr,()=>{const[c,x]=mkCv(T,T),R=['#29273e','#18203a','#13407a'];for(let y=0;y<T;y++)for(let X=0;X<T;X++){const n=hashf(Math.floor((X+(Math.floor(y/4)%2)*4)/8)+vr,Math.floor(y/4),21),e=(X+(Math.floor(y/4)%2)*4)%8===0||y%4===0;P(x,X,y,1,1,e?R[1]:n<.5?R[0]:R[1])}return c})}
// ---- san hô: v 0 sừng hươu, 1 não, 2 quạt biển, 3 ống ngón tay; c 0..4 dải màu ----
const CORAL_R=['pink','orange','purple','jade','yellow'];
function coralSprite(v,ci){return cache('co'+v+ci,()=>{const R=RAMP[CORAL_R[ci%5]],P0=[];
 if(v===0){const w=22,h=22,r=rng(ci*31+7);const br=(x0,y0,a,len,rad,dep)=>{const x1=x0+Math.cos(a)*len,y1=y0+Math.sin(a)*len;P0.push({seg:[x0,y0,x1,y1],r0:rad,r1:rad*.8,ramp:R,z:dep,g:'b'+P0.length,pat:(u)=>u>.85?{o:-1}:null});
   if(dep<3&&len>3){br(x1,y1,a-.5-r()*.3,len*.72,rad*.82,dep+1);br(x1,y1,a+.45+r()*.3,len*.68,rad*.8,dep+1)}else P0.push({ell:[x1,y1,rad*.9,rad*.9],ramp:R,z:dep+.5,g:'tip'+P0.length,flat:1})};
  br(11,21,-Math.PI/2,6,1.7,0);br(9,21,-Math.PI/2-.7,4.5,1.4,1);br(13,21,-Math.PI/2+.75,4.5,1.4,1);return pxRender(w,h,P0)}
 if(v===1){const w=20,h=13;P0.push({ell:[10,9,9,6.5],ramp:R,z:1,g:'b',pat:(u,vv,px,py)=>{const q=Math.sin(px*1.3+Math.sin(py*.9)*2.2)+Math.sin(py*1.6+px*.3);return q>.9?{o:1}:q<-1.1?{o:2}:null}});
  P0.push({poly:[[1,13],[19,13],[17,10],[3,10]],ramp:R,z:0,g:'base',off:2});return pxRender(w,h,P0)}
 if(v===2){const w=22,h=22;const net=(u,vv,px,py)=>{const a=Math.atan2(py-21,px-11),rr=Math.hypot(px-11,py-21);const ray=Math.abs(((a*7.5)%1+1)%1-.5)<.16,ring=Math.abs((rr/3.2)%1-.5)<.17;return ray||ring?null:'skip'};
  const pts=[[11,21]];for(let k=0;k<=12;k++){const a=-Math.PI+.35+k/12*(Math.PI-.7),rr=17+Math.sin(k*1.7+ci)*2.4;pts.push([11+Math.cos(a)*rr*.6,21+Math.sin(a)*rr])}
  P0.push({poly:pts,ramp:R,z:1,g:'fan',pat:net});P0.push({seg:[11,21,11,16],r0:1.4,r1:1,ramp:R,off:1,z:2,g:'st'});return pxRender(w,h,P0)}
 const w=16,h=18;[[3,10,1.6],[6,15,1.9],[9.5,12,1.8],[12.8,8,1.5]].forEach(([x0,l,r],k)=>{P0.push({seg:[x0,17,x0+Math.sin(k*2.1)*1.2,17-l],r0:r,r1:r*.9,ramp:R,z:k%2,g:'t'+k});P0.push({ell:[x0+Math.sin(k*2.1)*1.2,17-l,r*.75,r*.45],ramp:R,z:k%2+.5,g:'h'+k,flat:0,off:2})});
 return pxRender(w,h,P0)})}
// ---- rong biển: dải đốt lá, đung đưa 8 khung ----
function weedSprite(n,fr,dark){return cache('wd'+n+fr+(dark?1:0),()=>{const h=n*5+4,w=16,P0=[];let x0=8,y0=h-1;
 for(let i=0;i<n;i++){const sw=Math.sin(fr/8*Math.PI*2+i*.55)*i*.28,x1=8+sw,y1=h-1-(i+1)*5;P0.push({seg:[x0,y0,x1,y1],r0:1,r1:.9,ramp:RAMP.algae,off:1,z:1,g:'s'});
  const sd=i%2?1:-1;P0.push({ell:[x1+sd*2.4,y1+2,2.6,1.1,sd*-.5],ramp:RAMP.algae,z:2,g:'l'+i});x0=x1;y0=y1}
 const c=pxRender(w,h,P0);return dark?tintSolid(c,'#16442e'):c})}
function anemSprite(fr){return cache('an'+fr,()=>{const P0=[];for(let i=0;i<9;i++){const a=-1.25+i*.31+Math.sin(fr/4*Math.PI*2+i)*.13,bx=9+(i-4)*1.1;P0.push({seg:[bx,13,bx+Math.sin(a)*8,13-Math.cos(a)*8],r0:1,r1:.8,ramp:RAMP.pink,z:i%2?2:1,g:'t'+i,pat:u=>u>.8?{r:RAMP.pink,i:0}:null})}
 P0.push({ell:[9,14,6,2.2],ramp:RAMP.purple,z:3,g:'base'});return pxRender(18,17,P0)})}
// ---- vật trang trí khác, rương, trai ----
function decoSprite(k,v){return cache('dc'+k+v,()=>{const P0=[];
 if(k==='star'){const R=RAMP[['orange','pink','yellow'][v%3]];for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*2/5;P0.push({seg:[6,5,6+Math.cos(a)*5,4.6+Math.sin(a)*3],r0:1.5,r1:.6,ramp:R,z:1,g:'s',pat:(u,vv,px,py)=>hashf(px|0,py|0,3)<.2?{o:-1}:null})}return pxRender(12,8,P0)}
 if(k==='barrel'){P0.push({ell:[6,7,5,6],ramp:RAMP.wood,z:1,g:'b',pat:(u,v,px,py)=>Math.floor(py)===3||Math.floor(py)===10?{r:RAMP.rust,i:2}:Math.floor(px)%3===0?{o:1}:null});return pxRender(12,13,P0)}
 if(k==='cannon'){P0.push({seg:[3,9,17,5],r0:2.6,r1:2,ramp:RAMP.dark,z:2,g:'c',pat:(u,v,px,py)=>hashf(px|0,py|0,71)<.25?{r:RAMP.rust,i:2}:null},{ell:[6,10.5,2.6,2.6],ramp:RAMP.wood,z:3,g:'w'},{ell:[13,10.5,2.6,2.6],ramp:RAMP.wood,z:3,g:'w2'});return pxRender(20,13,P0)}
 if(k==='anchor'){P0.push({seg:[8,1,8,13],r0:1,r1:1,ramp:RAMP.rust,z:2,g:'s'},{seg:[4,3,12,3],r0:.8,r1:.8,ramp:RAMP.rust,z:2,g:'t'},{ell:[8,1,1.6,1.6],ramp:RAMP.rust,z:3,g:'o'},{seg:[2,9,5,13],r0:.9,r1:1,ramp:RAMP.rust,z:2,g:'l'},{seg:[5,13,11,13],r0:1,r1:1,ramp:RAMP.rust,z:2,g:'b'},{seg:[11,13,14,9],r0:1,r1:.9,ramp:RAMP.rust,z:2,g:'r'});return pxRender(16,15,P0)}
 if(k==='shell'){P0.push({ell:[4.5,4,4,3],ramp:RAMP.cream,z:1,g:'s',pat:(u)=>Math.abs((u*3+3)%1-.5)<.15?{o:2}:null},{ell:[4.5,6.4,1.6,.9],ramp:RAMP.cream,z:2,g:'h',off:1});return pxRender(9,8,P0)}
 if(k==='vent'){P0.push({poly:[[1,12],[3,3],[5,1],[8,1],[10,3],[12,12]],ramp:RAMP.dark,z:1,g:'c'},{ell:[6.5,1.8,2,1],ramp:RAMP.orange,z:2,g:'h',flat:1});return pxRender(13,13,P0)}
 if(k==='chest'||k==='chesto'){const o=k==='chesto',w=16,h=o?16:13,b=h-9;
  P0.push({poly:[[0,b],[16,b],[16,h],[0,h]],ramp:RAMP.wood,z:1,g:'box',flat:.55,pat:(u,vv,px,py)=>(Math.floor(py)-b)%3===2?{o:1}:null});
  if(o){P0.push({poly:[[0,0],[16,0],[16,4],[0,4]],ramp:RAMP.wood,z:1,g:'lid',flat:.4},{poly:[[1,b-1],[15,b-1],[15,b+2],[1,b+2]],ramp:RAMP.yellow,z:2,g:'gold',pat:(u,vv,px,py)=>hashf(px|0,py|0,1)<.3?{r:RAMP.yellow,i:0}:null})}
  else P0.push({poly:[[0,b-4],[1,b-5],[15,b-5],[16,b-4],[16,b+1],[0,b+1]],ramp:RAMP.wood,z:2,g:'lid',flat:.8});
  for(const bx of[2,13])P0.push({poly:[[bx,o?0:b-5],[bx+1.5,o?0:b-5],[bx+1.5,h],[bx,h]],ramp:RAMP.brass,z:3,g:'band'+bx,flat:.7});
  if(!o)P0.push({poly:[[6.5,b-1],[9.5,b-1],[9.5,b+3],[6.5,b+3]],ramp:RAMP.brass,z:4,g:'lock',flat:.95});
  return pxRender(w,h,P0)}
 if(k==='oys'||k==='oyso'){const o=k==='oyso',h=o?11:7;const rough=(u,vv,px,py)=>hashf(px|0,py|0,4)<.3?{o:1}:Math.abs(((px+py*.5)/2.5)%1-.5)<.12?{o:1}:null;
  P0.push({ell:[7,h-3,6.5,2.6],ramp:RAMP.rock,z:1,g:'lo',pat:rough});
  if(o){P0.push({ell:[7,h-3.5,5,1.6],ramp:RAMP.pink,z:2,g:'in',flat:.7},{ell:[7,h-4,1.6,1.6],ramp:RAMP.silver,z:3,g:'pearl'},{ell:[7,2.6,6.2,2.2,-.12],ramp:RAMP.rock,z:1.5,g:'up',pat:rough})}
  else P0.push({ell:[7,h-4.5,6,2,-.05],ramp:RAMP.rock,z:2,g:'up',pat:rough});
  return pxRender(14,h,P0)}
 return pxRender(4,4,[{ell:[2,2,1.5,1.5],ramp:RAMP.rock}])})}
// ---- kho báu và biểu tượng (16x16 + viền) ----
function iconSprite(id){return cache('ic'+id,()=>{
 if(CREA[id]){const s=creaSprite(id,0,'');const k=Math.max(1,Math.floor(18/Math.max(s.width,s.height)));const n=Math.max(18,Math.max(s.width,s.height)*k);const[c,x]=mkCv(n,n);x.imageSmoothingEnabled=false;x.drawImage(s,(n-s.width*k)/2|0,(n-s.height*k)/2|0,s.width*k,s.height*k);return c}
 const P0=[];
 if(id==='ngoctrai')P0.push({ell:[8,8,4.5,4.5],ramp:RAMP.silver,z:1,pat:(u,v)=>u<-.2&&u>-.6&&v<-.2&&v>-.65?{r:RAMP.silver,i:0}:v>.4?{r:RAMP.pink,i:0}:null});
 else if(id==='ngocden')P0.push({ell:[8,8,4.5,4.5],ramp:RAMP.purple,off:2,z:1,pat:(u,v)=>u<-.2&&u>-.6&&v<-.2&&v>-.65?'#e0c8ff':null});
 else if(id==='xuvang'){P0.push({ell:[8,8,6,6],ramp:RAMP.yellow,z:1,pat:(u,v)=>{const r=u*u+v*v;return r>.62&&r<.78?{o:2}:Math.abs(u)<.12&&Math.abs(v)<.55?{o:2}:null}})}
 else if(id==='nhanbac'){P0.push({ell:[8,10,5,4],ramp:RAMP.silver,z:1,pat:(u,v)=>u*u+v*v<.42?'skip':null},{ell:[8,4.5,2.6,2.4],ramp:RAMP.glow,z:2,pat:(u,v)=>u<-.2&&v<-.2?'#e0ffff':null})}
 else if(id==='labandong'){P0.push({ell:[8,8,6.5,6.5],ramp:RAMP.rust,z:1},{ell:[8,8,4.8,4.8],ramp:RAMP.cream,z:2,flat:.8},{seg:[8,8,8,4],r0:.8,r1:.5,ramp:RAMP.brick,z:3,flat:.8},{seg:[8,8,8,12],r0:.8,r1:.5,ramp:RAMP.dark,z:3,flat:.8},{ell:[8,8,1.2,1.2],ramp:RAMP.brass,z:4})}
 else if(id==='binhgom'){// gốm men lam
  P0.push({seg:[8,3,8,4],r0:1.8,r1:1.8,ramp:RAMP.cream,z:1},{ell:[8,9.5,5.6,5.4],ramp:RAMP.cream,z:2,pat:(u,v,px,py)=>{if(Math.abs(v+.1)<.12)return{r:RAMP.glass,i:2};if(Math.abs(v-.45)<.1)return{r:RAMP.glass,i:2};if(Math.abs(v+.1)<.4&&Math.sin(px*1.4)>.6)return{r:RAMP.glass,i:2};return null}})}
 else if(id==='hopnhac')P0.push({poly:[[2,6],[14,6],[14,14],[2,14]],ramp:RAMP.wood,z:1,flat:.6,pat:(u,v,px,py)=>Math.floor(py)===9?{r:RAMP.brass,i:1}:null},{poly:[[1.5,3],[14.5,3],[14.5,6.5],[1.5,6.5]],ramp:RAMP.wood,z:2,flat:.85},{poly:[[7,8],[9,8],[9,11],[7,11]],ramp:RAMP.brass,z:3,flat:.9});
 else if(id==='mienbando')P0.push({poly:[[2,3],[14,2],[14,13],[2,14]],ramp:RAMP.cream,z:1,flat:.9,pat:(u,v,px,py)=>{const q=Math.abs(py-(12-(px-3)*.6+Math.sin(px)*1.2));return q<.7?{r:RAMP.brick,i:1}:(px>10&&px<12&&py>4&&py<6)?{r:RAMP.brick,i:2}:null}},{poly:[[11,13.5],[14,13],[14,10]],ramp:RAMP.cream,z:2,flat:.5});
 else if(id==='tuongrua')P0.push({ell:[7.5,9,5.4,3.6],ramp:RAMP.jade,z:2,pat:(u,v,px,py)=>(Math.floor(px)+Math.floor(py))%3===0&&v<.3?{o:1}:null},{ell:[13,9,2,1.6],ramp:RAMP.jade,z:1},{seg:[4,11.5,2,13.5],r0:1.2,r1:1,ramp:RAMP.jade,z:3},{seg:[11,11.5,12.5,13.5],r0:1.2,r1:1,ramp:RAMP.jade,z:3});
 else if(id==='vuongmien'){P0.push({poly:[[2,13],[2,6],[5,9],[8,4],[11,9],[14,6],[14,13]],ramp:RAMP.yellow,z:1,pat:(u,v,px,py)=>py>12?{o:2}:null});for(const[a,r]of[[5,'pink'],[8,'jade'],[11,'pink']])P0.push({ell:[a,10.5,1.2,1.2],ramp:RAMP[r],z:2})}
 else if(id==='xautien'){for(let i=0;i<4;i++)P0.push({ell:[3.5+i*3,6+i*1.6,2.4,2.4],ramp:RAMP.rust,z:2+i,g:'c'+i,pat:(u,v)=>Math.abs(u)<.3&&Math.abs(v)<.3?'skip':null});P0.push({seg:[1.5,5,14.5,11.5],r0:.4,r1:.4,ramp:RAMP.cream,z:1})}
 else if(id==='chuongdong')P0.push({poly:[[4,13],[5,6],[8,3],[11,6],[12,13]],ramp:RAMP.brass,z:1,pat:(u,v,px,py)=>Math.floor(py)===11?{o:1}:null},{seg:[3,13.4,13,13.4],r0:.9,r1:.9,ramp:RAMP.brass,z:2},{seg:[8,3,8,1],r0:.9,r1:.9,ramp:RAMP.rust,z:0},{ell:[8,14.6,1.2,1.2],ramp:RAMP.rust,z:3});
 else if(id==='denbao')P0.push({poly:[[4,5],[12,5],[12,13],[4,13]],ramp:RAMP.glass,z:1,flat:.8,pat:(u,v,px,py)=>Math.abs(px-8)<2&&py>7&&py<11?{r:RAMP.yellow,i:1}:null},{seg:[3.5,4.5,12.5,4.5],r0:.9,r1:.9,ramp:RAMP.rust,z:2},{seg:[3.5,13.5,12.5,13.5],r0:.9,r1:.9,ramp:RAMP.rust,z:2},{seg:[5,4,8,1.5],r0:.5,r1:.5,ramp:RAMP.rust,z:2},{seg:[11,4,8,1.5],r0:.5,r1:.5,ramp:RAMP.rust,z:2},{seg:[4,5,4,13],r0:.5,r1:.5,ramp:RAMP.rust,z:3},{seg:[12,5,12,13],r0:.5,r1:.5,ramp:RAMP.rust,z:3});
 else if(id==='hophophach')P0.push({poly:[[2,6],[14,6],[14,13],[2,13]],ramp:RAMP.kelp,z:1,flat:.7,pat:(u,v,px,py)=>hashf(Math.floor(px),Math.floor(py),31)<.12?'#fff6a0':null},{poly:[[1.5,3.5],[14.5,3.5],[14.5,6.5],[1.5,6.5]],ramp:RAMP.kelp,z:2,flat:.9},{ell:[8,9.5,2,1.6],ramp:RAMP.brass,z:3});
 else if(id==='tuongcamu')P0.push({ell:[8,8,6,3.6],ramp:RAMP.brass,z:2,pat:(u,v,px,py)=>hashf(Math.floor(px/2),Math.floor(py/2),32)<.25?{r:RAMP.jade,i:2}:null},{poly:[[1,5],[3,8],[1,11]],ramp:RAMP.brass,z:1},{ell:[12,7,.7,.7],ramp:[DK,DK],z:3,flat:0},{poly:[[4,13],[12,13],[12,15],[4,15]],ramp:RAMP.rock,z:0,flat:.6});
 else if(id==='thienthach')P0.push({poly:[[3,11],[4,6],[8,3],[13,5],[14,10],[10,13]],ramp:RAMP.dark,z:1,pat:(u,v,px,py)=>hashf(px|0,py|0,95)<.15?'#7af4ff':hashf(px|0,py|0,96)<.2?{r:RAMP.rust,i:2}:null});
 else if(id==='dongho')P0.push({ell:[8,9,5.4,5.4],ramp:RAMP.yellow,z:1},{ell:[8,9,4,4],ramp:RAMP.cream,z:2,flat:.8},{seg:[8,9,8,6],r0:.5,r1:.4,ramp:[DK,DK],z:3},{seg:[8,9,10,10],r0:.5,r1:.4,ramp:[DK,DK],z:3},{ell:[8,2.6,1.4,1.2],ramp:RAMP.yellow,z:3});
 else if(id==='matna')P0.push({ell:[8,8,6,7],ramp:RAMP.brass,z:1,pat:(u,v,px,py)=>(Math.hypot(px-5.6,py-6.4)<1.4||Math.hypot(px-10.4,py-6.4)<1.4)?{r:RAMP.dark,i:2}:Math.abs(py-11.5)<.6&&Math.abs(px-8)<2.5?{r:RAMP.dark,i:1}:hashf(px|0,py|0,97)<.15?{r:RAMP.jade,i:2}:null});
 else if(id==='ngoclam')P0.push({poly:[[8,2],[13,7],[8,14],[3,7]],ramp:['#d0fff8','#5ae8e0','#1aa8b0','#0a4a5a'],z:1,pat:(u,v,px,py)=>px<7&&py<6?'#ffffff':null});
 else if(id==='vuongmien2'){P0.push({poly:[[2,13],[2,7],[4.5,9],[6,3],[8,8],[10,3],[11.5,9],[14,7],[14,13]],ramp:['#e8fcff','#9ae4ff','#4a9ad0','#1a3a6a'],z:1,pat:(u,v,px,py)=>Math.floor(py)===11?{r:RAMP.yellow,i:1}:null});for(const[x,y]of[[6,3],[10,3],[8,10.6]])P0.push({ell:[x,y,1.2,1.2],ramp:['#ffd0e0','#f05a8a','#a82a5a','#4a1028'],z:3,g:'g'+x})}
 else if(id==='ngocsang')P0.push({ell:[8,9,4,4],ramp:RAMP.glow,z:2,pat:(u,v)=>u<-.3&&v<-.3?'#ffffff':null});
 else if(id==='hopnhac')P0.push({poly:[[2,7],[14,7],[14,14],[2,14]],ramp:RAMP.brass,z:1,pat:(u,v,px,py)=>Math.floor(py)===10?{o:2}:null},{poly:[[2,7],[4,3],[12,3],[14,7]],ramp:RAMP.brass,z:2},{seg:[13,10,15.5,10],r0:.6,r1:.6,ramp:RAMP.silver,z:3},{seg:[15.5,8.6,15.5,11.4],r0:.6,r1:.6,ramp:RAMP.silver,z:3});
 else if(id==='labanbac')P0.push({ell:[8,8.5,6,6],ramp:RAMP.silver,z:1},{ell:[8,8.5,4.4,4.4],ramp:RAMP.cream,z:2,flat:.8},{seg:[8,5,8,12],r0:.8,r1:.3,ramp:RAMP.brick,z:3},{ell:[8,2,1.4,1.2],ramp:RAMP.silver,z:3});
 else if(id==='vongngoc'){for(let i=0;i<9;i++){const a=i/9*Math.PI*2;P0.push({ell:[8+Math.cos(a)*5,8+Math.sin(a)*5,1.7,1.7],ramp:['#a0a8c8','#4a4a6a','#22223a','#0e0e1a'],z:2+i,g:'p'+i,pat:(u,v)=>u<-.2&&v<-.2?'#e8e0ff':null})}}
 else if(id==='tuongsua'){P0.push({ell:[8,6,5.6,4.4],ramp:['#ffffff','#d0f4ff','#8ad0f0','#4a8ab0'],z:2,pat:(u,v)=>v>.2?'skip':u<-.3&&v<-.4?'#ffffff':null});for(let i=0;i<4;i++)P0.push({seg:[4.5+i*2.3,7,4.5+i*2.3+Math.sin(i)*1.2,14],r0:.8,r1:.5,ramp:['#e8fcff','#9ae4ff','#4a9ad0'],z:1,g:'t'+i})}
 else if(id==='xubac'){for(let i=0;i<3;i++)P0.push({ell:[5+i*3,8+i*1.4,3.2,3.2],ramp:RAMP.silver,z:2+i,g:'c'+i,pat:(u,v)=>Math.hypot(u,v)>.55&&Math.hypot(u,v)<.75?{o:2}:null})}
 else if(id==='ongnhom')P0.push({seg:[3,11,13,5],r0:2.4,r1:1.6,ramp:RAMP.brass,z:2,pat:(u,v,px,py)=>Math.floor(px+py)%5===0?{o:2}:null},{ell:[13,5,1.6,1.6],ramp:RAMP.glass,z:3});
 else if(id==='kinhlucphan')P0.push({poly:[[8,2],[2,13],[14,13]],ramp:RAMP.brass,z:1,pat:(u,v,px,py)=>Math.abs(px-8)<(py-2)*.5-1.4&&py<12?'skip':null},{seg:[2.6,12.6,13.4,12.6],r0:1,r1:1,ramp:RAMP.brass,z:2},{ell:[8,2.4,1.4,1.4],ramp:RAMP.brass,z:3},{seg:[8,3,11,11],r0:.6,r1:.6,ramp:RAMP.silver,z:3});
 else if(id==='antrien')P0.push({poly:[[3,8],[13,8],[13,14],[3,14]],ramp:RAMP.jade,z:1,pat:(u,v,px,py)=>Math.floor(py)===12&&Math.floor(px)%2?{r:RAMP.jade,i:3}:null},{ell:[8,5,3.6,3],ramp:RAMP.jade,z:2,pat:(u,v)=>u<-.3&&v<-.3?'#ffffff':null});
 else if(id==='hopchau')P0.push({poly:[[1,7],[15,7],[15,14],[1,14]],ramp:RAMP.wood,z:1,pat:(u,v,px,py)=>Math.floor(px)===1||Math.floor(px)===14||Math.floor(py)===10?{r:RAMP.brass,i:1}:null},{poly:[[1,7],[3,3],[13,3],[15,7]],ramp:RAMP.wood,z:2,pat:(u,v,px,py)=>Math.floor(py)===5?{r:RAMP.brass,i:1}:null},{ell:[5,3,1.5,1.5],ramp:RAMP.yellow,z:3},{ell:[9,2.6,1.4,1.4],ramp:['#ffd0e0','#f05a8a','#a82a5a','#4a1028'],z:3},{ell:[12,3.2,1.2,1.2],ramp:RAMP.jade,z:3},{poly:[[7,8],[9,8],[9,11],[7,11]],ramp:RAMP.yellow,z:4});
 else if(id==='manhgom')P0.push({poly:[[2,11],[5,4],[12,3],[14,8],[10,13]],ramp:['#f4f0e8','#dcd8d0','#b8b4ac','#6a6660'],z:1,pat:(u,v,px,py)=>(Math.floor(px+py)%5===0||Math.hypot(px-8,py-8)<2.2&&Math.hypot(px-8,py-8)>1.2)?{r:['#8ab8f0','#3a6ac8','#1a3a8a','#0c1a4a'],i:1}:null});
 else if(id==='amdong')P0.push({ell:[8,9.5,5,4],ramp:RAMP.brass,z:2,pat:(u,v,px,py)=>hashf(Math.floor(px),Math.floor(py),61)<.18?{r:RAMP.jade,i:2}:null},{seg:[12.5,8,15,5.5],r0:1,r1:.6,ramp:RAMP.brass,z:1},{poly:[[5,5.5],[11,5.5],[10,4],[6,4]],ramp:RAMP.brass,z:3},{ell:[8,3.2,1,1],ramp:RAMP.brass,z:4},{seg:[3,7,1.6,10],r0:.6,r1:.6,ramp:RAMP.brass,z:1});
 else if(id==='kiemgi')P0.push({seg:[3,13,12,4],r0:1,r1:.6,ramp:RAMP.rust,z:2,pat:(u,v,px,py)=>hashf(Math.floor(px),Math.floor(py),62)<.3?{r:RAMP.rust,i:3}:null},{seg:[2,11.5,5.5,14.5],r0:.8,r1:.8,ramp:RAMP.brass,z:3},{seg:[1,14.5,3,12.5],r0:.9,r1:.9,ramp:RAMP.wood,z:3});
 else if(id==='chuoiluuly'){for(let i=0;i<7;i++){const a=Math.PI*(.15+i*.12);P0.push({ell:[8+Math.cos(a)*5.5,4+Math.sin(a)*8,1.5,1.5],ramp:['#a8c8ff','#4a7ae8','#2a4ab0','#121e5a'],z:2+i,g:'b'+i,pat:(u,v)=>u<-.2&&v<-.2?'#ffffff':null})}P0.push({ell:[8,12.6,2,2.2],ramp:RAMP.yellow,z:10})}
 else if(id==='tuongbt'){P0.push({ell:[8,6,4.4,4],ramp:RAMP.yellow,z:3,pat:(u,v)=>v<-.4?{r:RAMP.yellow,i:0}:null});for(let i=0;i<5;i++){const x0=4+i*2;P0.push({seg:[x0,8.5,x0+(i-2)*.9,14],r0:1,r1:.6,ramp:RAMP.yellow,z:2,g:'a'+i})}P0.push({ell:[6.4,6.2,.8,.8],ramp:[DK,DK],z:5},{ell:[9.6,6.2,.8,.8],ramp:[DK,DK],z:5})}
 else P0.push({ell:[8,8,4,4],ramp:RAMP.rock,z:1});
 return pxRender(16,16,P0)})}
const iconURL=id=>cache('u'+id,()=>iconSprite(id).toDataURL());
// ---- lao, bong bóng ----
const spearSprite=()=>cache('spear',()=>pxRender(10,3,[{seg:[.5,1.5,7,1.5],r0:.5,r1:.5,ramp:RAMP.silver,z:1},{poly:[[7,0],[10,1.5],[7,3]],ramp:RAMP.silver,z:2,flat:.9}]));
const bubSprite=s=>cache('bb'+s,()=>pxRender(s,s,[{ell:[s/2,s/2,s/2-.1,s/2-.1],ramp:RAMP.glass,alpha:.5,noShadow:true,pat:(u,v)=>u*u+v*v<.35&&!(u<-.1&&v<-.1&&s>2)?'skip':u<-.1&&v<-.1?'#e8fcff':null}],{noOutline:true,pad:0}));
// ---- căn cứ ven biển: nhà gỗ mái ngói, cầu tàu, ghe mắt, thuyền thúng ----
function houseSprite(){return cache('house',()=>{const P0=[],w=80,h=64;
 P0.push({poly:[[6,30],[74,30],[74,64],[6,64]],ramp:RAMP.wood,z:1,g:'wall',flat:.6,pat:(u,v,px)=>Math.floor(px)%6===0?{o:1}:null});
 P0.push({poly:[[0,32],[40,10],[80,32],[74,34],[40,15],[6,34]],ramp:RAMP.brick,z:3,g:'roof',flat:.7,pat:(u,v,px,py)=>(Math.floor(py)%3===0)?{o:1}:(Math.floor(px+Math.floor(py/3)*2)%5===0)?{o:1}:null});
 P0.push({poly:[[6,34],[40,15],[74,34],[74,36],[6,36]],ramp:RAMP.wood,z:2,g:'gable',flat:.35});
 P0.push({poly:[[34,44],[46,44],[46,64],[34,64]],ramp:RAMP.wood,z:4,g:'door',flat:.25,pat:(u,v,px,py)=>px>43&&px<45&&py>53&&py<55?{r:RAMP.brass,i:0}:null});
 for(const wx of[13,53])P0.push({poly:[[wx,42],[wx+14,42],[wx+14,52],[wx,52]],ramp:RAMP.glass,z:4,g:'win'+wx,flat:.6,pat:(u,v,px,py)=>Math.abs(px-wx-7)<.6||Math.abs(py-47)<.6?{r:RAMP.wood,i:2}:(px-wx)<4&&(py-42)<3?'#e8fcff':null});
 P0.push({poly:[[26,22],[54,22],[54,30],[26,30]],ramp:RAMP.navy,z:5,g:'sign',flat:.8},{poly:[[25,21],[55,21],[55,22.5],[25,22.5]],ramp:RAMP.brass,z:6,g:'sb',flat:.9});
 P0.push({poly:[[60,6],[66,6],[66,22],[60,22]],ramp:RAMP.brick,z:2.5,g:'ch',flat:.6});
 return pxRender(w,h,P0)})}
function boatSprite(){return cache('boat',()=>{const P0=[],w=64,h=30;// ghe miền Trung: thân xanh, mạn đỏ, mắt thuyền
 P0.push({poly:[[0,14],[64,10],[58,24],[8,26]],ramp:RAMP.glass,z:1,g:'hull',off:1,flat:.55,pat:(u,v,px,py)=>py<16.5?{r:RAMP.brick,i:1}:py>23?{r:RAMP.navy,i:1}:null});
 P0.push({ell:[54,15,2.2,1.6],ramp:RAMP.cream,z:3,g:'eye',flat:.95},{ell:[54.6,15,1,1.1],ramp:RAMP.dark,z:4,g:'pu',flat:.1});
 P0.push({seg:[26,13,26,0],r0:.8,r1:.7,ramp:RAMP.wood,z:2,g:'mast'},{poly:[[27,1],[40,4],[40,12],[27,12]],ramp:RAMP.cream,z:2.5,g:'sail',flat:.8});
 return pxRender(w,h,P0)})}
function thungSprite(){return cache('thung',()=>pxRender(22,10,[{ell:[11,3,10,3.4],ramp:RAMP.wood,z:1,pat:(u,v,px,py)=>(Math.floor(px)+Math.floor(py))%2?{o:1}:null},{poly:[[1,3],[21,3],[18,9],[4,9]],ramp:RAMP.wood,z:2,flat:.45,pat:(u,v,px,py)=>(Math.floor(px*.7)+Math.floor(py))%2?{o:1}:null},{ell:[11,2.6,8.5,2],ramp:RAMP.wood,z:1.5,off:2,flat:.2}]))}
function pierSprite(){return cache('pier',()=>{const[c,x]=mkCv(24,30);for(let X=0;X<24;X++){P(x,X,0,1,1,RAMP.wood[0]);P(x,X,1,1,2,X%8===7?RAMP.wood[3]:RAMP.wood[1]);P(x,X,3,1,1,RAMP.wood[3])}
 for(let y=4;y<30;y++){P(x,2,y,1,1,RAMP.wood[2]);P(x,3,y,2,1,RAMP.wood[3]);P(x,5,y,1,1,RAMP.wood[4])}return c})}
