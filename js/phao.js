'use strict';
// ================= PHAO BÁO CÁ =================
// Trước khi cá cắn: phao nhấp nhẹ vài cái, mặt nước gợn vòng (cá đang rỉa mồi). Giật lúc này là sớm, cá chạy.
// Cá cắn: phao chìm hẳn, dấu "!" và rung máy. Có thời gian giật lâu hơn (cần tốt thì lâu hơn nữa).
const NIB_LEAD=1.8;
const biteWin=()=>1.6+.2*(S.tools.cau||0)+(typeof buffOn==='function'&&buffOn('fish')?.3:0);
{const f=fishU;fishU=function(dt){const F=G.fish;
 if(F&&F.phase==='bite'&&F.bw){const t=F.t+dt;F.t=0;f(dt);if(G.fish!==F)return;F.t=t;if(F.t>F.bw){toast('Cá sổng mất rồi! Thấy phao chìm là giật liền.');G.fish=null}return}
 const was=F&&F.phase;f(dt);const Q=G.fish;if(!Q)return;
 if(Q.phase==='wait'&&!Q.w0){Q.w0=1;Q.wait=Math.max(Q.wait,NIB_LEAD+.5)}
 if(Q.phase==='wait'&&Q.wait-Q.t<NIB_LEAD){if(!Q.nib){Q.nib=1;Q.nk=0}
  const k=Math.floor((Q.t-(Q.wait-NIB_LEAD))/.55);if(k>Q.nk&&k<=3){Q.nk=k;Q.dt0=Q.t;sfx('ui');Q.rip=(Q.rip||[]).concat([[G.t,0]])}
  const a=Q.t-(Q.dt0||-9);Q.dip=a<.18?Math.sin(a/.18*Math.PI)*2.2:0}
 else Q.dip=0;
 if(was==='wait'&&Q.phase==='bite'){Q.bw=biteWin();Q.rip=(Q.rip||[]).concat([[G.t,1]]);const b=G.fx.filter(q=>q.k==='bang').pop();if(b)b.d=Q.bw;try{navigator.vibrate&&navigator.vibrate([90,50,90])}catch(e){}}}}
// giật khi phao mới nhấp: sớm quá
{const f=fishPress;fishPress=function(){const F=G.fish;if(F&&F.phase==='wait'&&F.nib){G.fish=null;toast('Giật sớm quá, cá chạy mất. Chờ phao chìm hẳn.');sfx('no');return}return f()}}
// vòng gợn nước quanh phao + chữ báo
{const f=extraDraw;extraDraw=function(D,m){f(D,m);const F=G.fish;if(!F||!(F.phase==='wait'||F.phase==='bite'))return;
 D.push([F.y-.6,9,c=>{const X=F.x*16,Y=F.y*16+2;if(F.rip)F.rip=F.rip.filter(r=>G.t-r[0]<1.2);
  for(const[t0,big]of F.rip||[]){const a=(G.t-t0)/1.2,r=(big?4:3)+a*(big?12:8);c.globalAlpha=(1-a)*.85;c.strokeStyle='#e8f6ff';c.lineWidth=1;c.beginPath();c.ellipse(X,Y,r,r*.45,0,0,6.283);c.stroke()}
  if(F.phase==='bite'){const a=G.t*12;c.globalAlpha=.6+.4*Math.sin(a);c.strokeStyle='#fff';c.beginPath();c.ellipse(X,Y,5,2.2,0,0,6.283);c.stroke()}
  c.globalAlpha=1}])}}
