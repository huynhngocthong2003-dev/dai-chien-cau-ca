'use strict';
// ================= BỘ VẼ ĐIỂM ẢNH (theo docs/art/03_art_style_guide.md) =================
// Sprite ghép từ các khối (đoạn thuôn, elip, đa giác), mỗi khối tô thẳng lên lưới điểm ảnh:
// ánh sáng từ trên xuống, dải màu lệch sắc, viền ngoài bằng màu tối nhất của chính khối,
// bóng tiếp xúc giữa các nhóm khối. Không xoay ảnh sau khi vẽ: hướng khác thì vẽ lại khung khác.
const SPC={};
const cache=(id,f)=>SPC[id]||(SPC[id]=f());
const RAMP={
 rock:['#e4def0','#b8b0d0','#8a84aa','#625e82','#423f5e','#29273e'],
 sand:['#fff4d0','#f4dca0','#dcb878','#b48e56','#7e6038'],
 wood:['#d8a86a','#a8743e','#7a4e2a','#4e3020','#2c1a14'],
 rust:['#f0b86a','#c87a3a','#8a4a26','#4e2a1a'],
 brick:['#e88a6a','#b85a44','#7e3a30','#4a2224'],
 jade:['#b8ffe0','#5ae0b0','#22a880','#10604e'],
 pink:['#ffc0d4','#ff7aa4','#e04a7e','#9a2456','#561236'],
 orange:['#ffd09a','#ff9a4a','#e0622a','#9a3a1a'],
 purple:['#e0c8ff','#b08af0','#7a58c8','#48308a'],
 yellow:['#fff6a0','#ffd84a','#e0a422','#9a6a14'],
 algae:['#d0f08a','#8ed05a','#4aa04a','#2a703e','#16442e'],
 glow:['#e0ffff','#7af4ff','#2ad0f0','#14907a'],
 glowm:['#ffb0f8','#f070e0','#a82e7a'],
 suit:['#3a4a6a','#263450','#18203a'],
 skin:['#ffdcbc','#f0b08a','#c87a5a','#8a4a36'],
 glass:['#e8fcff','#9ae4ff','#4a9ad0','#263450'],
 tank:['#f0f4f8','#b8c4d0','#7a8898','#423f5e'],
 p0:['#ffb86a','#ff8a2a','#c85a14','#9a3a1a'],p1:['#8af0d8','#2ad0b0','#14907a','#10604e'],p2:['#ffa8d8','#e85ab0','#a82e7a','#561236'],p3:['#fff08a','#f0d040','#b0901a','#9a6a14'],
 brass:['#f4d488','#d8a850','#a8762a','#6a4618'],
 navy:['#1e4670','#163454','#0e2238'],
 silver:['#f0f4f8','#e4def0','#b8b0d0','#8a84aa','#625e82','#423f5e'],
 cream:['#fff4d0','#f4dca0','#dcb878','#7e6038'],
 dark:['#423f5e','#29273e','#18203a'],
 kelp:['#f4d870','#e0b040','#a8802a','#6a5418','#3a2e10'],
};
const PCOL=['p0','p1','p2','p3'];
// ngoại hình chung với Vườn Quê (cùng 4 nhân vật): da, tóc, màu áo (viền đồ lặn khi lặn một mình), tóc dài
const LOOKS=[{skin:'#f0c8a0',hair:'#3a2418',shirt:'#3f8a5a'},{skin:'#e8b896',hair:'#1a1a1a',shirt:'#c84a3a',long:1},{skin:'#d8a070',hair:'#6a3a1a',shirt:'#3a6ac8'},{skin:'#f4d0b0',hair:'#a85a2a',shirt:'#e8b83a',long:1}];
function shadeRamp(h){const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,f=k=>'#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(k>1?v+(255-v)*(k-1):v*k)))).map(v=>v.toString(16).padStart(2,'0')).join('');return[f(1.35),h,f(.72),f(.5)]}
const lookRamp=(i,k)=>cache('lr'+i+k,()=>shadeRamp(LOOKS[i][k]));
const LIGHT=(()=>{const v=[0,-.78,.62],l=Math.hypot(...v);return v.map(a=>a/l)})();
const RGBC={};const rgbOf=h=>RGBC[h]||(RGBC[h]=[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]);
// độ sáng 0..1 -> chỉ số trong dải (0 là sáng nhất)
function rampIdx(ramp,b,off=0){const n=ramp.length;let i=Math.round((1-Math.max(0,Math.min(1,b)))*(n-1.001)-.45)+off;return Math.max(0,Math.min(n-2,i))}
function inPoly(px,py,pts){let c=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const[xi,yi]=pts[i],[xj,yj]=pts[j];if(((yi>py)!==(yj>py))&&(px<(xj-xi)*(py-yi)/(yj-yi)+xi))c=!c}return c}
// part: {seg:[ax,ay,bx,by],r0,r1} | {ell:[cx,cy,rx,ry,ang]} | {poly:[[x,y]..]}
//  ramp, z, g (nhóm), off (lệch sáng), flat (độ sáng cố định), pat(u,v,px,py,b)-> null | chỉ số | 'ramp:tên' | '#hex' | {r:ramp,i}
//  alpha (0.25/0.5/0.75), noOutline, noShadow
function pxRender(w,h,parts,opt={}){const N=w*h,own=new Int16Array(N).fill(-1),col=new Array(N),al=new Float32Array(N);
 parts=parts.map((p,i)=>Object.assign({_i:i,z:0,g:i},p)).sort((a,b)=>a.z-b.z||a._i-b._i);
 parts.forEach((p,pi)=>{let x0=0,y0=0,x1=w,y1=h;
  if(p.seg){const[ax,ay,bx,by]=p.seg,r=Math.max(p.r0,p.r1??p.r0);x0=Math.min(ax,bx)-r-1;x1=Math.max(ax,bx)+r+1;y0=Math.min(ay,by)-r-1;y1=Math.max(ay,by)+r+1}
  else if(p.ell){const[cx,cy,rx,ry]=p.ell,r=Math.max(rx,ry);x0=cx-r-1;x1=cx+r+1;y0=cy-r-1;y1=cy+r+1}
  else if(p.poly){x0=Math.min(...p.poly.map(q=>q[0]))-1;x1=Math.max(...p.poly.map(q=>q[0]))+1;y0=Math.min(...p.poly.map(q=>q[1]))-1;y1=Math.max(...p.poly.map(q=>q[1]))+1}
  x0=Math.max(0,Math.floor(x0));y0=Math.max(0,Math.floor(y0));x1=Math.min(w,Math.ceil(x1));y1=Math.min(h,Math.ceil(y1));
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const px=x+.5,py=y+.5;let nx=0,ny=-1,nz=0,u=0,v=0,ins=false;
   if(p.seg){const[ax,ay,bx,by]=p.seg,dx=bx-ax,dy=by-ay,L2=dx*dx+dy*dy||1;let t=((px-ax)*dx+(py-ay)*dy)/L2;t=Math.max(0,Math.min(1,t));
    const cx=ax+dx*t,cy=ay+dy*t,r=p.r0+((p.r1??p.r0)-p.r0)*t,ex=px-cx,ey=py-cy,d=Math.hypot(ex,ey);if(d<=r){ins=true;nx=ex/r;ny=ey/r;u=t;v=(dx*ey-dy*ex)/Math.sqrt(L2)/r}}
   else if(p.ell){const[cx,cy,rx,ry,ang=0]=p.ell,ca=Math.cos(ang),sa=Math.sin(ang),lx=(px-cx)*ca+(py-cy)*sa,ly=-(px-cx)*sa+(py-cy)*ca,q=(lx*lx)/(rx*rx)+(ly*ly)/(ry*ry);
    if(q<=1){ins=true;u=lx/rx;v=ly/ry;const gx=u,gy=v;nx=gx*ca-gy*sa;ny=gx*sa+gy*ca}}
   else if(p.poly){if(inPoly(px,py,p.poly)){ins=true;u=(px-x0)/Math.max(1,x1-x0);v=(py-y0)/Math.max(1,y1-y0);nx=0;ny=-1+v*2*.6}}
   if(!ins)continue;
   const l2=nx*nx+ny*ny;if(l2>1){const l=Math.sqrt(l2);nx/=l;ny/=l}nz=Math.sqrt(Math.max(0,1-nx*nx-ny*ny));
   let b=p.flat!=null?p.flat:Math.max(0,nx*LIGHT[0]+ny*LIGHT[1]+nz*LIGHT[2])*.82+.18;
   if(p.poly&&p.flat==null)b=.85-v*.55;
   let ramp=p.ramp,i=rampIdx(ramp,b,p.off||0),c=null;
   if(p.pat){const r=p.pat(u,v,px,py,b);if(r==='skip')continue;if(r!=null){if(typeof r==='number')i=Math.max(0,Math.min(ramp.length-1,i+r));else if(typeof r==='string'){if(r[0]==='#')c=r;else{ramp=RAMP[r];i=rampIdx(ramp,b,p.off||0)}}else{ramp=r.r||ramp;i=r.i!=null?r.i:rampIdx(ramp,b,(p.off||0)+(r.o||0))}}}
   const k=y*w+x;own[k]=pi;col[k]=c||ramp[Math.max(0,Math.min(ramp.length-1,i))];al[k]=p.alpha||1}});
 // bóng tiếp xúc: điểm của nhóm phía sau giáp nhóm phía trước thì tối đi một bậc
 const out=col.slice();
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=y*w+x,o=own[k];if(o<0)continue;const P0=parts[o];if(P0.noShadow)continue;
  for(const[dx,dy]of[[0,-1],[1,0],[-1,0],[0,1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=w||Y>=h)continue;const q=own[Y*w+X];if(q<0||q===o)continue;const P1=parts[q];
   if(P1.g!==P0.g&&P1.z>P0.z&&!P1.noLine){const r=P0.ramp,ci=r.indexOf(col[k]);out[k]=ci>=0?r[Math.min(r.length-1,ci+1)]:col[k];break}}}
 // viền ngoài
 const pad=opt.pad??1,W2=w+pad*2,H2=h+pad*2,[cv,cx]=mkCv(W2,H2),img=cx.createImageData(W2,H2),D=img.data;
 const put=(X,Y,hex,a)=>{const[r,g,b]=rgbOf(hex),j=(Y*W2+X)*4;D[j]=r;D[j+1]=g;D[j+2]=b;D[j+3]=Math.round(a*255)};
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=y*w+x;if(own[k]>=0)put(x+pad,y+pad,out[k],al[k])}
 if(!opt.noOutline&&pad>0)for(let y=-1;y<=h;y++)for(let x=-1;x<=w;x++){const inside=x>=0&&y>=0&&x<w&&y<h;if(inside&&own[y*w+x]>=0)continue;
  let best=-1;for(const[dx,dy]of[[0,-1],[1,0],[-1,0],[0,1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=w||Y>=h)continue;const q=own[Y*w+X];if(q>=0&&!parts[q].noOutline&&(best<0||parts[q].z>parts[best].z))best=q}
  if(best>=0){const r=parts[best].outline||parts[best].ramp;put(x+pad,y+pad,r[r.length-1],parts[best].alpha&&parts[best].alpha<1?Math.min(1,parts[best].alpha+.25):1)}}
 cx.putImageData(img,0,0);return cv}
// tiện ích hình học
const rot=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];
const hashf=(a,b,s=0)=>{let h=(a*374761393+b*668265263+s*982451653)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296};
// lật ngang một canvas (không làm sai lưới)
function flipX(c){const[o,x]=mkCv(c.width,c.height);x.translate(c.width,0);x.scale(-1,1);x.drawImage(c,0,0);return o}
// tô một màu lên hình (dùng cho khung nháy khi bị thương)
function tintSolid(c,hex){const[o,x]=mkCv(c.width,c.height);x.drawImage(c,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=hex;x.fillRect(0,0,c.width,c.height);return o}
