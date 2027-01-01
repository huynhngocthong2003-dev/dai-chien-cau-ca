'use strict';
// ================= NGƯỜI DÂN ĐỒNG BỘ GIỮA CÁC NGƯỜI CHƠI =================
// Đám đông ở Làng, Phố, Cảng đi theo lộ trình tính từ đồng hồ thật + hạt giống cố định,
// nên mọi máy cùng thấy một người dân ở cùng chỗ, cùng lúc, không cần gửi dữ liệu qua mạng.
// Mỗi người dân có chu kỳ 240 giây: đầu chu kỳ đứng ở điểm neo, đi dạo giữa các điểm ngẫu nhiên, cuối chu kỳ về điểm neo kế tiếp.
const NS_E=240;
function nsH(a,b,c,d){let h=(a|0)^0x9e3779b9;for(const v of[b,c,d]){h=Math.imul(h^(v|0),0x85ebca6b);h^=h>>>13;h=Math.imul(h,0xc2b2ae35);h^=h>>>16}return h>>>0}
function nsPlan(m,road,seed,i,e,sp){const R=road.length,A=road[nsH(seed,i,e,0)%R],B=road[nsH(seed,i,e+1,0)%R],segs=[];let cur=A,t=0;
 for(let k=1;k<30;k++){t+=1+nsH(seed,i,e,k*7+3)%40/10;const c=road[nsH(seed,i,e,k)%R];
  const p=bfs(m,cur[0],cur[1],c[0],c[1]);if(!p||!p.length||p.length>70)continue;const back=(Math.abs(c[0]-B[0])+Math.abs(c[1]-B[1]))*1.4/sp;
  if(t+p.length/sp+back+4>NS_E)break;segs.push({t0:t,t1:t+p.length/sp,pts:[cur].concat(p)});t+=p.length/sp;cur=c}
 const p=bfs(m,cur[0],cur[1],B[0],B[1]);if(p&&p.length){const d=p.length/sp,t0=Math.max(t+.5,NS_E-d-.5),t1=Math.max(t0+.5,Math.min(NS_E,t0+d));segs.push({t0,t1:Math.min(t1,NS_E-.01),pts:[cur].concat(p)})}
 return{e,A,segs}}
function nsAt(pl,lt){let last=pl.A,dx=0,dy=1,mv=0;for(const s of pl.segs){if(lt<s.t0){break}const n=s.pts.length-1;
  if(lt>=s.t1){last=s.pts[n];continue}const f=(lt-s.t0)/(s.t1-s.t0)*n,j=Math.min(n-1,f|0),a=s.pts[j],b=s.pts[j+1],u=f-j;
  return{x:a[0]+(b[0]-a[0])*u+.5,y:a[1]+(b[1]-a[1])*u+.6,dx:b[0]-a[0],dy:b[1]-a[1],mv:1}}
 return{x:last[0]+.5,y:last[1]+.6,dx,dy,mv}}
// gọi trong vòng cập nhật đám đông; trả true nếu đã tự lo di chuyển
function nsMove(q,i,m,road,sp,dt,seed,n){if(!road||!road.length)return false;const N=n||20,T=Date.now()/1000+i*NS_E/N,e=Math.floor(T/NS_E),lt=T-e*NS_E;
 if(!q.ns||q.ns.e!==e||q.ns.m!==m){q.ns=nsPlan(m,road,seed,i,e,sp);q.ns.m=m;if(q.nsInit===undefined){const p=nsAt(q.ns,lt);q.x=p.x;q.y=p.y}q.nsInit=1}
 const p=nsAt(q.ns,lt);if(q.stop>0){q.stop-=dt;q.walk=0;return true}
 const ex=p.x-q.x,ey=p.y-q.y,d=Math.hypot(ex,ey);
 if(d>6){q.x=p.x;q.y=p.y}else if(d>.15){const s=Math.min(d,sp*3*dt);q.x+=ex/d*s;q.y+=ey/d*s;q.dir=Math.abs(ex)>Math.abs(ey)?(ex<0?2:3):(ey<0?1:0);q.walk+=dt*1.15;return true}else{q.x=p.x;q.y=p.y}
 if(p.mv){q.dir=Math.abs(p.dx)>Math.abs(p.dy)?(p.dx<0?2:3):(p.dy<0?1:0);q.walk+=dt*1.15}else q.walk=0;return true}
