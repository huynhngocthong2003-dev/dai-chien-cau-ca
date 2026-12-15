'use strict';
// ================= CÂU CÁ: CANH LỰC QUĂNG =================
// Bấm câu: thanh lực chạy lên xuống. Bấm lần nữa để quăng: lực càng mạnh mồi càng bay xa.
// Nước xa bờ cá cắn nhanh hơn, dễ gặp cá to/hiếm hơn.
const CAU_MAX=()=>3+(S.tools.cau||1);// số ô xa nhất
const cauPow=t=>{const q=(t*1.25)%2;return q<1?q:2-q};
{const f=castLine;castLine=function(m,tx,ty){const[dx,dy]=DIRV[S.dir];let ok=false;for(let i=0;i<3;i++)if(isWater(m,tx+dx*i,ty+dy*i)){ok=true;break}
 if(!ok)return f(m,tx,ty);
 G.fish={phase:'charge',t:0,p:0,tx,ty,dir:S.dir,x:S.px,y:S.py-1};sfx('pick')}}
{const f=fishU;fishU=function(dt){const F=G.fish;if(F&&F.phase==='charge'){F.t+=dt;F.p=cauPow(F.t);return}return f(dt)}}
{const f=fishPress;fishPress=function(){const F=G.fish;if(!F||F.phase!=='charge')return f();
 const m=curMap(),[dx,dy]=DIRV[F.dir],p=F.p,d=Math.round(p*CAU_MAX());let wx=null,wy=null;
 for(let i=d;i>=0;i--){const x=F.tx+dx*i,y=F.ty+dy*i;if(isWater(m,x,y)){wx=x;wy=y;break}}
 if(wx===null){G.fish=null;toast('Mồi rơi lên bờ rồi!');return}
 if(!useEnergy(4)){G.fish=null;return}const bait=countItem('moi')>0;if(bait)takeItem('moi',1);sfx('cast');
 const far=Math.abs(wx-F.tx)+Math.abs(wy-F.ty);
 G.fish={phase:'wait',t:0,wait:(1.5+Math.random()*3.5)*(bait?.5:1)*(S.tools.cau>=2?.8:1)*(1-.4*p),x:wx+.5,y:wy+.5,far:+(p*Math.min(1,(far+1)/(d+1))).toFixed(3)};
 if(p>.9)toast('Quăng xa! Cá to hay ở chỗ nước sâu.');else if(far===0&&p<.25)toast('Quăng gần quá...')}}
// quăng xa: thêm một lần chọn, lấy con khó hơn
{const f=pickFish;pickFish=function(){const a=f();const F=G.fish;if(!F||!F.far||Math.random()>F.far*.6)return a;const b=f();const D=k=>FISH[k]?(FISH[k].rare?9:FISH[k].d||0):-1;return D(b)>D(a)?b:a}}
// vẽ: thanh lực cạnh người chơi, không vẽ dây khi đang canh
{const f=render;render=function(){const F=G.fish;if(!F||F.phase!=='charge')return f();G.fish=null;G.swing=.2;try{f()}finally{G.fish=F}
 const X=(S.px*16-G.cam[0])*K+12*K,Y=(S.py*16-G.cam[1])*K-34*K,w=7*K,h=32*K;ctx.setTransform(1,0,0,1,0,0);
 ctx.fillStyle='#2a1a0e';ctx.fillRect(X-K,Y-K,w+2*K,h+2*K);const g=ctx.createLinearGradient(0,Y+h,0,Y);g.addColorStop(0,'#5ac84a');g.addColorStop(.6,'#f2d04a');g.addColorStop(.9,'#f08a2a');g.addColorStop(1,'#e8384a');
 ctx.fillStyle='#4a3a2a';ctx.fillRect(X,Y,w,h);ctx.fillStyle=g;const fh=h*F.p;ctx.fillRect(X,Y+h-fh,w,fh);ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillRect(X,Y,w,h*.1);
 ctx.fillStyle='#fff';ctx.fillRect(X-2*K,Y+h-fh-K,w+4*K,2*K);
 // điểm rơi dự kiến
 const[dx,dy]=DIRV[F.dir],d=F.p*CAU_MAX(),lx=(F.tx+.5+dx*d)*16,ly=(F.ty+.5+dy*d)*16;ctx.setTransform(K,0,0,K,-G.cam[0]*K,-G.cam[1]*K);
 ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(lx,ly,5,2.5,0,0,7);ctx.stroke()}}
