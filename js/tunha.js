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
