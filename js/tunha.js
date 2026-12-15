// ---------- vào nhà tự xây: sàn gỗ, tối bên ngoài, ấm bên trong ----------
{const FL={};
 function floorTile(x,X,Y,a,b){x.fillStyle='#a8743e';x.fillRect(X,Y,16,16);x.fillStyle='#8a5a2e';for(let i=0;i<16;i+=4)x.fillRect(X,Y+i+3,16,1);
  x.fillStyle='#6e4422';const o=((b&1)?8:0)+(a&1)*4;for(let i=0;i<4;i++)x.fillRect(X+((o+i*5)%16),Y+i*4,1,3);x.fillStyle='#bc8a52';for(let i=0;i<16;i+=4)x.fillRect(X,Y+i,16,1)}
 const LAMP={den:1,dlong:1,duoc:1,longden:1,lonung:1,bepcui:1};
 const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!m.wild||typeof ROOF==='undefined')return;
  const pk=Math.floor(S.px)+','+Math.floor(S.py-.2),pk2=Math.floor(S.px)+','+Math.floor(S.py-.6);
  for(const R of ROOF.list){const a=ROOF.fade[R.id];if(a==null||a>=.98)continue;const al=1-a;
   // sàn gỗ dưới mọi thứ trong nhà
   D.push([R.my-.5,9,x=>{x.save();x.globalAlpha=al;for(const c0 of R.inner){const[c,d]=c0.split(',').map(Number);const t=m.get(c,d);if(t==='W')continue;floorTile(x,c*16,d*16,c,d)}x.restore()}]);
   const inside=R.inner.has(pk)||R.inner.has(pk2);if(!inside)continue;
   // ngoài nhà tối lại, trong nhà sáng ấm (có đèn thì sáng hơn)
   let lamp=0;for(const c0 of R.inner){const o=m.obj[c0];if(o&&LAMP[o.k])lamp++}
   D.push([1e7,9,x=>{const v=G.cam||[0,0],vw=cv.width/K,vh=cv.height/K;x.save();x.beginPath();x.rect(v[0]-32,v[1]-32,vw+64,vh+64);
    if(!R.all){R.all=new Set(R.cells);for(const c0 of R.inner){const[c,d]=c0.split(',').map(Number);for(const[p,q]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const kk=(c+p)+','+(d+q),o=m.obj[kk];if(o&&WALLK[o.k])R.all.add(kk)}}}
    for(const c0 of R.all){const[c,d]=c0.split(',').map(Number);const up=R.all.has(c+','+(d-1))?0:6;x.rect(c*16,d*16-up,16,16+up)}
    x.fillStyle='rgba(12,10,20,'+(.62*al)+')';x.fill('evenodd');
    if(lamp){x.globalAlpha=al*Math.min(.22,.1+lamp*.04);x.fillStyle='#ffc070';for(const c0 of R.inner){const[c,d]=c0.split(',').map(Number);x.fillRect(c*16,d*16,16,16)}}
    x.restore()}])}}}
// ---------- mái ngói vẽ lại: hàng tường trước (có cửa, cửa sổ) để lộ ra, mái hai mái dốc, nóc có đầu đao ----------
roofTile=function(x,X,Y,c,R){const has=(a,b)=>R.cells.has(a+','+b),cx=c[0],cy=c[1];
 if(!has(cx,cy+1))return; // hàng tường trước: không lợp, để thấy cửa
 const eave=!has(cx,cy+2),top=!has(cx,cy-1),lf=!has(cx-1,cy),rt=!has(cx+1,cy);
 let bot=cy;while(has(cx,bot+1))bot++;const mid=Math.floor((R.my+bot-1)/2),front=cy>mid,ridge=cy===mid;
 const P=(a,b,w,h,cl)=>{x.fillStyle=cl;x.fillRect(X+a,Y+b,w,h)};
 const base=front?'#b24a2a':'#c4603a',dk=front?'#7a2a16':'#8e3a20',lt=front?'#d86a44':'#e08458';
 P(0,0,16,16,base);
 for(let r=0;r<4;r++){const y=r*4,off=((cy*4+r)%2)*2;P(0,y+3,16,1,dk);for(let i=-off;i<16;i+=4){P(i+1,y,2,1,lt);P(i+3,y,1,3,dk)}}
 if(front){const d=(cy-mid)/(Math.max(1,bot-1-mid));x.fillStyle='rgba(60,10,0,'+(d*.18)+')';x.fillRect(X,Y,16,16)}else{x.fillStyle='rgba(255,220,180,.08)';x.fillRect(X,Y,16,16)}
 if(ridge){P(0,5,16,6,'#5e2010');P(0,5,16,2,'#9a3c22');P(0,10,16,1,'#3e140a');for(let i=(cx%2)*4;i<16;i+=8)P(i+1,6,3,1,'#c8603a');
  if(lf){P(-3,3,4,3,'#5e2010');P(-4,1,2,3,'#5e2010');P(-4,1,1,1,'#9a3c22')}if(rt){P(15,3,4,3,'#5e2010');P(18,1,2,3,'#5e2010');P(19,1,1,1,'#9a3c22')}
  const cc=Math.floor((R.mx+R.Mx)/2);if(cx===cc){P(5,1,6,5,'#5e2010');P(6,0,4,2,'#e8b840');P(7,1,2,1,'#fff0a0')}}
 if(top){P(0,0,16,2,'#5e2010');P(0,0,16,1,'#8a3420')}
 if(lf){P(-3,0,3,16,base);P(-3,0,2,16,'#4a2c18');P(-1,0,1,16,'#7a4a24')}if(rt){P(16,0,3,16,base);P(17,0,2,16,'#4a2c18');P(16,0,1,16,'#7a4a24')}
 if(eave){const a=lf?-3:0,w=16+(lf?3:0)+(rt?3:0);P(a,16,w,4,front?'#a8442a':base);for(let r=0;r<1;r++){const y=16+r*4;P(a,y+3,w,1,dk);for(let i=a-((cy+r)%2)*2;i<a+w;i+=4){P(i+1,y,2,1,lt);P(i+3,y,1,3,dk)}}
  P(a,20,w,3,'#5e2010');P(a,20,w,1,'#a04428');for(let i=a+1;i<a+w;i+=4)P(i,22,2,1,'#3a1208');x.fillStyle='rgba(0,0,0,.3)';x.fillRect(X+a,Y+23,w,3);x.fillStyle='rgba(0,0,0,.12)';x.fillRect(X+a,Y+26,w,3)}};
