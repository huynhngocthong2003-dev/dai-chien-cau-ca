'use strict';
// ================= GIAO DIỆN ĐỒNG THAU (Style Guide mục 12): khung đinh tán, nút kính, biểu tượng =================
// Mọi hình vẽ bằng ô 2x2 điểm ảnh màn hình để giữ cùng cỡ điểm ảnh với game.
const BR=RAMP.brass,NV=RAMP.navy;
function px2(w,h,f){const[c,x]=mkCv(w*2,h*2);f((a,b,cw,ch,col)=>{x.fillStyle=col;x.fillRect(a*2,b*2,cw*2,ch*2)});return c}
// khung bảng 9 mảnh: 16 logic, cắt 8
function frameSprite(){return cache('ui_frame2',()=>px2(24,24,(p)=>{const n=24;
 p(0,0,n,n,BR[3]);p(1,1,n-2,n-2,BR[1]);p(1,1,n-2,1,BR[0]);p(1,1,1,n-2,BR[0]);p(1,n-2,n-2,1,BR[2]);p(n-2,1,1,n-2,BR[2]);
 p(3,3,n-6,1,BR[2]);p(3,3,1,n-6,BR[2]);p(3,4,n-6,1,BR[0]);p(4,3,1,n-6,BR[0]);p(3,n-4,n-6,1,BR[0]);p(n-4,3,1,n-6,BR[0]);
 p(6,6,n-12,n-12,BR[3]);p(7,7,n-14,n-14,NV[2]);p(7,7,n-14,1,NV[1]);
 for(const[a,b]of[[1,1],[n-4,1],[1,n-4],[n-4,n-4]]){p(a,b,3,3,BR[3]);p(a,b,2,2,BR[1]);p(a,b,1,1,RAMP.cream[0])}}))}
// nút tròn: viền đồng 2 vòng, 4 đinh tán, mặt kính màu, vệt bóng phía trên trái
function btnSprite(d,glass){return cache('ui_btn'+d+glass.join(''),()=>{const n=d/2|0,c=(n-1)/2;return px2(n,n,p=>{
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const dx=x-c,dy=y-c,r=Math.hypot(dx,dy),R=n/2-.3;if(r>R)continue;
  const lit=(-dx-dy)/(Math.abs(dx)+Math.abs(dy)+.01);let col;
  if(r>R-1)col=BR[3];else if(r>R-3)col=lit>.35?BR[0]:lit<-.35?BR[2]:BR[1];else if(r>R-4)col=BR[3];
  else{const k=(dy+c)/n;col=k<.38?glass[0]:k<.72?glass[1]:glass[2];if(r>R-5.2&&lit>.2)col=BR[3];else if(r>R-5.2&&lit<-.4)col=glass[2];if(dx<-c*.15&&dy<-c*.35&&r>R-7.5&&r<R-5.6)col='#e8fcff'}
  p(x,y,1,1,col)}
 for(const a of[.785,2.356,3.927,5.498]){const x=Math.round(c+Math.cos(a)*(n/2-2.3)),y=Math.round(c+Math.sin(a)*(n/2-2.3));p(x,y,1,1,BR[3]);p(x-1,y-1,1,1,BR[0])}})})}
const GL={catch:RAMP.algae.slice(1,4),tool:RAMP.glass.slice(1,4),scan:RAMP.yellow.slice(0,3),small:NV,glow:RAMP.orange.slice(0,3),danger:['#ffc0d4','#ff5a4a','#9a2456']};
// biểu tượng nút 16x16
function uiIcon(k){return cache('ui_ic'+k,()=>{const P0=[];
 if(k==='net'){P0.push({seg:[2,14,7,9],r0:.8,r1:.8,ramp:RAMP.wood,z:1},{ell:[10,6,4.6,4.6],ramp:RAMP.algae,z:2,outline:RAMP.dark,pat:(u,v,px,py)=>u*u+v*v>.62?null:(Math.floor(px)+Math.floor(py))%2===0?{r:RAMP.algae,i:1}:'skip'})}
 else if(k==='gun'){P0.push({poly:[[1,9],[6,8],[6,12],[3,14],[1,13]],ramp:RAMP.wood,z:1,flat:.7},{seg:[5,9,14,6],r0:1.1,r1:.9,ramp:RAMP.silver,z:2},{poly:[[13,4.5],[16,5.2],[14,7.8]],ramp:RAMP.glow,z:3,flat:.9})}
 else if(k==='scan'){P0.push({poly:[[2,5],[10,5],[10,13],[2,13]],ramp:RAMP.dark,z:1,flat:.7},{ell:[6,9,2.6,2.6],ramp:RAMP.glow,z:2,pat:(u,v)=>u<-.2&&v<-.2?'#e0ffff':null},{poly:[[10,7.5],[15,4],[15,14],[10,10.5]],ramp:RAMP.glow,z:0,noLine:true,flat:.9,pat:(u,v,px,py)=>Math.floor(px)%2?'skip':null})}
 else if(k==='bag'){P0.push({ell:[8,10,5.5,5],ramp:RAMP.jade,z:1,pat:(u,v,px,py)=>(Math.floor(px)+Math.floor(py))%3===0?{o:1}:null},{seg:[5,4.5,11,4.5],r0:1,r1:1,ramp:RAMP.wood,z:2},{seg:[8,4.5,8,2],r0:.7,r1:.7,ramp:RAMP.wood,z:2})}
 else if(k==='up'){P0.push({poly:[[8,1],[14,8],[10.5,8],[10.5,14],[5.5,14],[5.5,8],[2,8]],ramp:RAMP.cream,z:1,flat:.85},{ell:[13,13,1.4,1.4],ramp:RAMP.glass,z:2},{ell:[2.5,12,1,1],ramp:RAMP.glass,z:2})}
 else if(k==='home'){P0.push({poly:[[3,8],[13,8],[13,15],[3,15]],ramp:RAMP.wood,z:1,flat:.6},{poly:[[1,9],[8,2],[15,9]],ramp:RAMP.brick,z:2,flat:.75},{poly:[[7,11],[9,11],[9,15],[7,15]],ramp:RAMP.dark,z:3,flat:.4})}
 else if(k==='help'){P0.push({ell:[8,8,6.5,6.5],ramp:RAMP.cream,z:1,pat:(u,v,px,py)=>{if(u*u+v*v<.3)return'skip';const a=Math.atan2(py-8,px-8);return Math.floor((a+Math.PI)/(Math.PI/2)+.5)%2?{r:RAMP.brick,i:1}:null}})}
 else if(k==='tank')P0.push({seg:[8,5,8,14],r0:3.6,r1:3.6,ramp:RAMP.tank,z:1,pat:(u)=>u>.35&&u<.5?{r:RAMP.p0}:null},{seg:[8,1.5,8,2.5],r0:1.2,r1:1.2,ramp:RAMP.dark,z:2},{seg:[8,2.6,12,2.6],r0:.7,r1:.7,ramp:RAMP.brass,z:2});
 else if(k==='suit')P0.push({ell:[8,8,6,6],ramp:RAMP.suit,z:1},{ell:[9,8,4.2,3.4],ramp:RAMP.glass,z:2,pat:(u,v)=>u<-.1&&v<-.2?'#e8fcff':null},{seg:[13,10,14.5,13],r0:.9,r1:.9,ramp:RAMP.dark,z:3});
 else if(k==='fins')P0.push({poly:[[3,2],[7,2],[13,13],[8,15],[2,13]],ramp:RAMP.p0,z:1,pat:(u,v,px,py)=>Math.abs(px-5.5-(py-2)*.2)<.6?{o:1}:null},{seg:[3,3,7,3],r0:1.3,r1:1.3,ramp:RAMP.suit,z:2});
 else if(k==='host')P0.push({seg:[6,2.5,6,10],r0:.8,r1:.8,ramp:BR,z:1},{ell:[6,2,1.4,1.4],ramp:BR,z:2,pat:(u,v)=>u*u+v*v<.2?'skip':null},{seg:[3.5,4.5,8.5,4.5],r0:.6,r1:.6,ramp:BR,z:2},{seg:[1.5,8,6,11],r0:.8,r1:.8,ramp:BR,z:1},{seg:[10.5,8,6,11],r0:.8,r1:.8,ramp:BR,z:1});
 else if(k==='ok')P0.push({seg:[2,6.5,5,9.5],r0:1.2,r1:1.2,ramp:RAMP.algae,z:1},{seg:[5,9.5,10.5,2.5],r0:1.2,r1:1.2,ramp:RAMP.algae,z:1});
 else if(k==='wait')P0.push({poly:[[2,1],[10,1],[6,6],[10,11],[2,11],[6,6]],ramp:RAMP.glass,z:1,flat:.8},{seg:[2,1,10,1],r0:.6,r1:.6,ramp:BR,z:2},{seg:[2,11,10,11],r0:.6,r1:.6,ramp:BR,z:2});
 else if(k==='depth')P0.push({poly:[[6,11],[1,3],[4.5,3],[4.5,0],[7.5,0],[7.5,3],[11,3]],ramp:RAMP.glass,z:1,flat:.8});
 else if(k==='coin')P0.push({ell:[6,6,5,5],ramp:RAMP.yellow,z:1,pat:(u,v)=>{const r=u*u+v*v;return r>.55&&r<.72?{o:2}:null}});
 else if(k==='star')for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*2/5;P0.push({seg:[6,6.4,6+Math.cos(a)*5.4,6.4+Math.sin(a)*5.4],r0:1.7,r1:.5,ramp:RAMP.yellow,z:1,g:'s'})}
 else if(k==='sun'){P0.push({ell:[6,6,3.4,3.4],ramp:RAMP.yellow,z:2});for(let i=0;i<8;i++){const a=i*Math.PI/4;P0.push({seg:[6+Math.cos(a)*4.4,6+Math.sin(a)*4.4,6+Math.cos(a)*5.6,6+Math.sin(a)*5.6],r0:.5,r1:.5,ramp:RAMP.yellow,z:1,g:'r'+i})}}
 else if(k==='moon')P0.push({ell:[6,6,4.6,4.6],ramp:RAMP.silver,z:1,pat:(u,v,px,py)=>Math.hypot(px-8.4,py-4.4)<3.8?'skip':null});
 else if(k==='gauge'){P0.push({ell:[6,6,5.5,5.5],ramp:BR,z:1},{ell:[6,6,4,4],ramp:RAMP.cream,z:2,flat:.85},{seg:[6,6,8.6,3.6],r0:.55,r1:.4,ramp:['#ff5a4a','#ff5a4a','#9a2456'],z:3,flat:.8},{ell:[6,6,.8,.8],ramp:RAMP.dark,z:4,flat:.3})}
 else if(k==='lock')P0.push({seg:[4,6,4,3.5],r0:.9,r1:.9,ramp:RAMP.silver,z:1},{seg:[8,6,8,3.5],r0:.9,r1:.9,ramp:RAMP.silver,z:1},{seg:[4,3,8,3],r0:.9,r1:.9,ramp:RAMP.silver,z:1},{poly:[[2,6],[10,6],[10,11.5],[2,11.5]],ramp:BR,z:2,flat:.8,pat:(u,v,px,py)=>Math.abs(px-6)<.7&&py>7.5&&py<10?{r:RAMP.dark,i:1}:null});
 else if(k==='open')return decoSprite('chest',0);else if(k==='pry')return decoSprite('oyso',0);else if(k==='take')return iconSprite('ngoctrai');
 const _=0,s=k==='coin'||k==='star'||k==='host'||k==='ok'||k==='wait'||k==='depth'||k==='sun'||k==='moon'||k==='gauge'||k==='lock'?12:16;return pxRender(s,s,P0)})}
const uiIconURL=k=>cache('ui_u'+k,()=>uiIcon(k).toDataURL());
const btnURL=(d,g)=>cache('ui_bu'+d+g,()=>btnSprite(d,GL[g]).toDataURL());
// đưa hình vào CSS
function uiArtInit(){const r=document.documentElement.style;r.setProperty('--frm',`url(${frameSprite().toDataURL()})`);
 for(const[k,v]of Object.entries({coin:'coin',star:'star',gauge:'gauge'}))r.setProperty('--i-'+k,`url(${uiIconURL(v)})`);
 const set=(sel,d,g)=>{const e=$(sel);if(e){e.style.backgroundImage=`url(${btnURL(d,g)})`;e.dataset.g=g}};
 set('#bc',82,'catch');set('#bt',58,'tool');set('#bsc',58,'scan');set('#bb',50,'small');set('#bs',50,'small');$('#joyk').style.backgroundImage=`url(${btnURL(40,'small')})`}
// đổi hình và chữ của một nút khi cần
function setBtn(sel,label,icon,glass){const b=$(sel);if(!b)return;if(b.dataset.l!==label){b.dataset.l=label;b.querySelector('.bl').textContent=label}
 if(b.dataset.i!==icon){b.dataset.i=icon;b.querySelector('.bi').src=uiIconURL(icon)}
 if(glass&&b.dataset.g!==glass){b.dataset.g=glass;b.style.backgroundImage=`url(${btnURL(b.offsetWidth||50,glass)})`}}

// đồng hồ áp kế độ sâu (Style Guide 12): vành đồng, mặt kem, vạch đỏ từ giới hạn bộ đồ, kim đỏ; số độ sâu ở khe dưới
const gSpan=mx=>mx+Math.max(10,Math.round(mx*.25/5)*5);
const G_A0=Math.PI*.75,G_SW=Math.PI*1.5;
function gaugeFace(mx){return cache('gf'+mx,()=>{const n=34,c=16.5,span=gSpan(mx),fm=mx/span;return px2(n,n,p=>{
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const dx=x-c,dy=y-c,r=Math.hypot(dx,dy);if(r>16.6)continue;const lit=(-dx-dy)/(Math.abs(dx)+Math.abs(dy)+.01);let col;
  if(r>15.6)col=BR[3];else if(r>13.4)col=lit>.35?BR[0]:lit<-.35?BR[2]:BR[1];else if(r>12.6)col=BR[3];
  else{col=r<3?RAMP.cream[1]:RAMP.cream[0];let a=Math.atan2(dy,dx);let f=((a-G_A0)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)/G_SW;
   if(f<=1&&r>10.2){if(f>=fm)col=(Math.floor(x+y)%2)?'#ff5a4a':'#c83a3a';}
   if(dx<-3&&dy<-5&&r>9&&r<11.4)col='#ffffff'}
  p(x,y,1,1,col)}
 for(let i=0;i<=8;i++){const a=G_A0+G_SW*i/8,l=i%2?1.5:2.6;for(let t=0;t<l;t+=.5){const r=12.2-t;p(Math.round(c+Math.cos(a)*r-.5),Math.round(c+Math.sin(a)*r-.5),1,1,RAMP.cream[3])}}
 for(const a of[-.785,.785,2.356,3.927]){const x=Math.round(c+Math.cos(a)*14.6-.5),y=Math.round(c+Math.sin(a)*14.6-.5);p(x,y,1,1,BR[3]);p(x,y-1,1,1,BR[0])}})})}
let _gk='';function gaugeDraw(dep,mx){const cv=$('#gcv');if(!cv)return;const d=Math.round(dep),k=d+'/'+mx;const w=$('#gw');w.className=dep>mx?'bad':dep>mx-4?'mid':'';if(k===_gk)return;_gk=k;
 const x=cv.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,68,68);x.drawImage(gaugeFace(mx),0,0);
 const f=clamp(dep/gSpan(mx),0,1),a=G_A0+G_SW*f,c=33,ca=Math.cos(a),sa=Math.sin(a),dot=(r,col,o)=>{x.fillStyle=col;x.fillRect(Math.round((c+ca*r)/2)*2-1+o,Math.round((c+sa*r)/2)*2-1+o,2,2)};
 for(let r=-4;r<=19;r++)dot(r,'#6a1830',2);for(let r=-4;r<=19;r++)dot(r,r>14?'#ffb0a0':'#e8403a',0);
 x.fillStyle='#2c1a14';x.fillRect(c-4,c-4,8,8);x.fillStyle=BR[1];x.fillRect(c-2,c-2,4,4);x.fillStyle=BR[0];x.fillRect(c-2,c-2,2,2);$('#dep').textContent=d}
