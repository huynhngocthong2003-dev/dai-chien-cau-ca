'use strict';
// ================= THỢ LẶN: khung vẽ sẵn theo hướng (Style Guide mục 5, 6, 10) =================
// Hướng: góc thân -90 (lên) .. 90 (xuống) theo bước 45 độ, quay phải; quay trái = lật ngang.
// Hoạt họa: swim 6 khung, fast 6 khung, idle 4 khung, shoot 3, catch 3, down 4.
const DV_SIZE=44;
function diverParts(th,anim,fr,pc,tool,lk){const u=[Math.cos(th),Math.sin(th)],bk=[Math.sin(th),-Math.cos(th)];
 const C=[DV_SIZE/2+2*u[0],DV_SIZE/2+2*u[1]];
 const W=(s,k)=>[C[0]+s*u[0]+k*bk[0],C[1]+s*u[1]+k*bk[1]];
 const seg=(a,b,r0,r1,o)=>{const A=W(...a),B=W(...b);return Object.assign({seg:[A[0],A[1],B[0],B[1]],r0,r1},o)};
 const el=(s,k,rx,ry,o,da=0)=>{const A=W(s,k);return Object.assign({ell:[A[0],A[1],rx,ry,th+da]},o)};
 const LK=LOOKS[lk|0]||LOOKS[0],PR=pc<0?lookRamp(lk|0,'shirt'):RAMP[PCOL[pc]],SK=lookRamp(lk|0,'skin'),HR=lookRamp(lk|0,'hair'),far={off:1};const parts=[];
 const LD=anim==='lshoot'||anim==='lcatch',WK=anim==='walk'||anim==='stand'||LD,n=anim==='idle'||anim==='stand'?4:anim==='down'?4:6,ph=fr/n*Math.PI*2;
 // ---- chân: góc so với trục thân (dương = về phía bụng) ----
 let A=.32,base=.08,bend=.2,fb=.4;if(anim==='fast'){A=.42;fb=.55}if(anim==='idle'){A=.14;base=.22;bend=.22;fb=.25}if(anim==='down'){A=.05;base=.6;bend=.7;fb=.1}
 if(anim==='shoot'||anim==='catch'){A=.1;base=.2}
 const leg=(sign,near)=>{const p=ph+(near?0:Math.PI),a=base+Math.sin(p)*A*sign,b2=a+bend+Math.max(0,Math.sin(p+1.2))*.3,b3=b2+Math.sin(p-1.4)*fb-.1;
  const hip=[-4.5,near?-.8:-.2],dir=t=>[-Math.cos(t),-Math.sin(t)],kn=[hip[0]+dir(a)[0]*5,hip[1]+dir(a)[1]*5],an=[kn[0]+dir(b2)[0]*4.6,kn[1]+dir(b2)[1]*4.6],tip=[an[0]+dir(b3)[0]*6.2,an[1]+dir(b3)[1]*6.2];
  const o=near?{}:far,z=near?7:1;
  parts.push(seg(hip,kn,2.5,2,Object.assign({ramp:RAMP.suit,z,g:'leg'+near},o)));
  parts.push(seg(kn,an,2,1.4,Object.assign({ramp:RAMP.suit,z:z+.1,g:'leg'+near,pat:(uu,v)=>uu>.35&&uu<.6?{r:PR,o:near?0:1}:null},o)));
  parts.push(seg(an,tip,1.2,2.4,Object.assign({ramp:PR,z:z+.2,g:'fin'+near,outline:RAMP.dark,pat:(uu)=>uu<.25?{r:RAMP.suit}:null},o)))};
 // đi bộ trên bờ: hai chân bước so le, gối gập ra sau, chân vịt chĩa về trước như bàn chân
 const walkLeg=near=>{const p=ph+(near?0:Math.PI),w=anim==='walk',a=w?Math.sin(p)*.42:(near?.05:-.05),b2=a-(w?Math.max(0,Math.cos(p))*.55:0),b3=b2+1.5;
  const hip=[-4.5,near?-.6:-.1],dir=t=>[-Math.cos(t),-Math.sin(t)],kn=[hip[0]+dir(a)[0]*5,hip[1]+dir(a)[1]*5],an=[kn[0]+dir(b2)[0]*4.8,kn[1]+dir(b2)[1]*4.8],tip=[an[0]+dir(b3)[0]*4.6,an[1]+dir(b3)[1]*4.6];
  const o=near?{}:far,z=near?7:1;
  parts.push(seg(hip,kn,2.5,2,Object.assign({ramp:RAMP.suit,z,g:'leg'+near},o)));
  parts.push(seg(kn,an,2,1.5,Object.assign({ramp:RAMP.suit,z:z+.1,g:'leg'+near,pat:(uu,v)=>uu>.35&&uu<.6?{r:PR,o:near?0:1}:null},o)));
  parts.push(seg([an[0]+.6,an[1]+.4],tip,1.5,2,Object.assign({ramp:PR,z:z+.2,g:'fin'+near,outline:RAMP.dark,pat:(uu)=>uu<.25?{r:RAMP.suit}:null},o)))};
 if(WK){walkLeg(true);walkLeg(false)}else{leg(1,true);leg(1,false)}
 // ---- thân, bình, đầu ----
 const bob=anim==='down'||anim==='stand'?0:Math.round(Math.sin(ph*2)*.4);
 parts.push(seg([-4.5,0],[6,bob*.3],3.4,3.9,{ramp:RAMP.suit,z:5,g:'body',pat:(uu,v)=>Math.abs(v+.05)<.2&&uu>.3&&uu<.92?{r:PR}:uu>.05&&uu<.16?{r:RAMP.dark}:null}));
 parts.push(seg([-2.6,3.9],[5,3.9],2.1,2.1,{ramp:RAMP.tank,z:6,g:'tank',pat:(uu)=>uu>.55&&uu<.7?{r:PR}:null}));
 parts.push(seg([5.4,4.1],[6.6,4.1],1,.8,{ramp:RAMP.dark,z:6.1,g:'tank'}));
 parts.push(el(10.2,.3,3.7,3.5,{ramp:RAMP.suit,z:7,g:'head'}));
 parts.push(el(12.2,-1.2,1.8,2.2,{ramp:SK,z:8,g:'face'}));
 parts.push(el(8.4,2.9,2.4,1.7,{ramp:HR,z:6.9,g:'hair',outline:RAMP.dark},-.5));
 if(LK.long)parts.push(seg([7.6,3.6],[3.4,6.2+Math.sin(ph)*.8],1.7,.9,{ramp:HR,z:6.8,g:'pony',outline:RAMP.dark}));
 parts.push(el(13,.5,2,2.2,{ramp:RAMP.glass,z:9,g:'mask',outline:RAMP.dark,pat:(uu,v)=>uu<-.05&&uu>-.6&&v<-.15&&v>-.7?'#e8fcff':null}));
 parts.push(seg([11.2,1.8],[8.2,1.8],.7,.7,{ramp:RAMP.dark,z:8.5,g:'head',noLine:true}));
 parts.push(seg([12.4,-2.9],[14,-2.7],1,1,{ramp:RAMP.dark,z:10,g:'reg'}));
 // ---- tay ----
 const tp=anim==='idle'?Math.sin(ph)*1.2:0;let near,farA;
 if(anim==='lshoot'){const rc=fr===1?.8:0;near=[[5,-1.6],[5.2,-5.4+rc],[5.6,-9.2+rc]]}
 else if(anim==='lcatch'){const e=[[6,-4.6],[5.6,-5.8],[4.8,-6.2]][fr]||[5.6,-5.8];near=[[5,-1.6],e,[e[0]-.2,e[1]-3.6]]}
 else if(anim==='shoot'){const rc=fr===1?-1:0;near=[[5,-2],[8.5+rc,-3.4],[12+rc,-3.2]]}
 else if(anim==='catch'){const e=[[6,-3.6],[9,-4.6],[11.5,-4.2]][fr]||[9,-4.6];near=[[5,-2],e,[e[0]+3,e[1]+.6]]}
 else if(anim==='down')near=[[5,-2],[4.5,-5.5],[3,-8]];
 else if(tool)near=[[5,-2],[6.6,-4.6+tp*.3],[9.4,-4.4+tp*.4]];
 else if(WK){const sw=anim==='walk'?Math.sin(ph+Math.PI)*2.2:0;near=[[5,-1.6],[1.4,-2.4+sw*.6],[-2,-2.6+sw]]}
 else near=[[5,-2],[1.5,-3.6],[-2,-3.2]];
 farA=WK?[[5,-.8],[1.4,-1.4-(anim==='walk'?Math.sin(ph+Math.PI)*1.3:0)],[-2,-1.6-(anim==='walk'?Math.sin(ph+Math.PI)*2.2:0)]]:anim==='idle'?[[5,-1.4],[7,-4+tp],[9.6,-4.8-tp]]:anim==='down'?[[5,-1.4],[6,-5],[5,-8]]:[[5,-1.4],[1.8,-3.2],[-1.6,-2.8]];
 const arm=(p,z,o)=>{parts.push(seg(p[0],p[1],1.8,1.5,Object.assign({ramp:RAMP.suit,z,g:'arm'+z},o)));parts.push(seg(p[1],p[2],1.5,1.2,Object.assign({ramp:RAMP.suit,z:z+.1,g:'arm'+z,pat:uu=>uu>.55?{r:RAMP.dark}:null},o)))};
 arm(farA,2,far);arm(near,8,{});
 // ---- dụng cụ trong tay ----
 const hand=near[2],ext=anim==='shoot'||anim==='catch'||LD||tool;
 // toạ độ dụng cụ: ds theo hướng chĩa, dk vuông góc (dưới nước chĩa theo thân, trên bờ chĩa ngang ra trước)
 const tq=(ds,dk)=>LD?[hand[0]+dk,hand[1]-ds]:[hand[0]+ds,hand[1]+dk],ta=LD?Math.PI/2:0;
 if(ext&&anim!=='down'){const t=anim==='shoot'||anim==='lshoot'?'gun':anim==='catch'||anim==='lcatch'?'net':tool;
  if(t==='gun'){parts.push(seg(tq(-2.5,.3),tq(1,.3),1.3,1.1,{ramp:RAMP.wood,z:9,g:'tool'}));parts.push(seg(tq(.5,.6),tq(9,.6),.8,.8,{ramp:RAMP.silver,z:9.1,g:'tool'}));
   if((anim!=='shoot'&&anim!=='lshoot')||fr===0)parts.push(seg(tq(9,.6),tq(10.4,.6),.7,.2,{ramp:RAMP.glow,z:9.2,g:'tool'}))}
  else if(t==='net'){const open=anim==='catch'||anim==='lcatch'?[2.6,3.6,4.2][fr]||3.6:3.2;parts.push(seg(tq(-1,0),tq(5.5,-.2),.65,.65,{ramp:RAMP.wood,z:9,g:'tool'}));
   parts.push(el(...tq(5.5+open*.8,-.2),open*.55,open,{ramp:RAMP.algae,z:9.1,g:'net',outline:RAMP.dark,pat:(uu,v,px,py)=>{const q=uu*uu+v*v;if(q>.62)return null;return((Math.floor(px)+Math.floor(py))%2===0)?{r:RAMP.algae,i:2}:'skip'}},ta))}
  else if(t==='scan'){parts.push(seg([hand[0]-.5,hand[1]],[hand[0]+3,hand[1]],1.6,1.6,{ramp:RAMP.dark,z:9,g:'tool'}));parts.push(el(hand[0]+3.4,hand[1],.8,1.2,{ramp:RAMP.yellow,z:9.1,g:'tool',flat:1}))}}
 return{parts,C}}
// pc: màu người chơi 0..3 (-1: lặn một mình, viền theo màu áo) ; lk: ngoại hình 0..3 ; dir: -2..2 (góc = dir*45 độ) ; face: 1 phải, -1 trái
function diverFrame(pc,dir,face,anim,fr,tool,hurt,lk){lk=lk|0;const key='dv'+pc+'_'+lk+dir+face+anim+fr+(tool||'')+(hurt?1:0);return cache(key,()=>{
 if(hurt){const b=diverFrame(pc,dir,face,anim,fr,tool,0,lk),r=tintSolid(b,'#ff5a4a'),[o,x]=mkCv(b.width+2,b.height+2);for(const[a,c]of[[0,1],[2,1],[1,0],[1,2]])x.drawImage(r,a,c);x.drawImage(b,1,1);o.ax=b.ax+1;o.ay=b.ay+1;return o}
 if(face<0){const b=diverFrame(pc,dir,1,anim,fr,tool,0,lk),o=flipX(b);o.ax=b.width-b.ax;o.ay=b.ay;return o}
 const th=anim==='walk'||anim==='stand'||anim==='lshoot'||anim==='lcatch'?-Math.PI/2:anim==='down'?1.15:anim==='idle'?-.26:dir*Math.PI/4;const{parts,C}=diverParts(th,anim,fr,pc,tool,lk);
 const c=pxRender(DV_SIZE,DV_SIZE,parts);c.ax=C[0]+1;c.ay=C[1]+1;
 // trên bờ: kê cho bàn chân thấp nhất chạm đúng mặt đất (D.y+STAND)
 if(th===-Math.PI/2){const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let bot=-1;for(let y=c.height-1;y>=0&&bot<0;y--)for(let q=0;q<c.width;q++)if(d[(y*c.width+q)*4+3]>40){bot=y;break}if(bot>=0)c.ay=bot+1-STAND}
 return c})}
