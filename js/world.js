'use strict';
// ================= BẢN ĐỒ =================
// Lưới ô 16×16. Lớp nền (t), công trình (bld), vật thể động (obj: đá, cỏ, cây trồng...), đất đã cuốc (soil).
// A cây ăn trái · G cỏ · D đường đất · P đá lát · S cát · W nước · T cây lớn · F sàn gỗ (cầu)
const SOLID_OBJ={stone:1,branch:1,stump:1,crate:1,well:1,voi:1,bunhin:1,fence:1,bush:1,tuong:1,den:1,huongduong:1,bang:1};
const key=(x,y)=>x+','+y;

function mkMap(id,w,h){const m={id,w,h,t:new Array(w*h).fill('G'),bld:[],spots:[],obj:{},deco:{},soil:{},places:{},solidB:new Set()};
 m.get=(x,y)=>x<0||y<0||x>=w||y>=h?'T':m.t[y*w+x];m.set=(x,y,c)=>{if(x>=0&&y>=0&&x<w&&y<h)m.t[y*w+x]=c};return m}
function rect(m,x0,y0,x1,y1,c){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)m.set(x,y,c)}
function addB(m,k,x,y,spot){const D=BLDDEF[k];const b={k,x,y,w:D.w,h:D.h};m.bld.push(b);for(let yy=y;yy<y+D.h;yy++)for(let xx=x;xx<x+D.w;xx++)m.solidB.add(key(xx,yy));
 if(spot)m.spots.push({x:x+D.door,y:y+D.h,k:spot,b});return b}

// trang trí (không lưu vào save, dựng lại mỗi lần): bụi cây, hoa, hướng dương, đèn...
function deco(m,x,y,k,v){const kk=key(x,y);if(m.get(x,y)!=='G'||m.obj[kk]||m.solidB.has(kk)||m.spots.some(s=>Math.abs(s.x-x)+Math.abs(s.y-y)<2))return;
 for(const p of Object.values(m.places||{}))if(p[0]===x&&p[1]===y)return;m.deco[kk]={k,v:v||0}}
function genFarm(){const m=mkMap('farm',40,30);const r=rng(2024);
 rect(m,0,0,39,1,'T');rect(m,0,28,39,29,'T');rect(m,0,0,1,29,'T');rect(m,38,0,39,29,'T');rect(m,38,14,39,15,'D');
 for(let i=0;i<16;i++){const x=2+r()*36|0,y=2;if(x<3||x>36)continue;m.set(x,y,'T')}
 // đường đất từ nhà ra cổng phía đông (về làng)
 rect(m,6,7,7,15,'D');rect(m,6,14,39,15,'D');rect(m,8,7,14,7,'D');
 // ao
 for(let y=17;y<28;y++)for(let x=24;x<37;x++){const dx=(x-30)/5.2,dy=(y-22.5)/3.6;if(dx*dx+dy*dy<1)m.set(x,y,'W')}
 addB(m,'nha',4,4,'bed');
 m.obj[key(11,6)]={k:'crate'};m.spots.push({x:11,y:7,k:'crate'});
 m.obj[key(13,6)]={k:'well'};m.spots.push({x:13,y:7,k:'well'});
 m.coop=addB(m,'chuongHu',27,4,'coop');
 for(let x=25;x<=34;x++)if(x!==29&&x!==30)m.obj[key(x,11)]={k:'fence'};for(let y=7;y<=11;y++){m.obj[key(24,y)]={k:'fence'};m.obj[key(35,y)]={k:'fence'}}
 m.yard=[25,7,34,10];
 // rác vườn bỏ hoang: cỏ dại, đá, cành, gốc cây (chừa khoảng sân trước nhà)
 for(let y=8;y<28;y++)for(let x=2;x<38;x++){if(m.get(x,y)!=='G'||(x<16&&y<13)||(x>=24&&x<=35&&y<=11))continue;const v=r();
  const k=v<.17?'weed':v<.22?'stone':v<.265?'branch':v<.28?'stump':null;if(k)m.obj[key(x,y)]={k,hp:k==='stump'?3:k==='stone'?1:1}}
 m.exits=[{x0:39,y0:14,y1:15,to:'lang',tx:1,ty:null}];
 m.farmable=(x,y)=>x>=2&&x<38&&y>=8&&y<28;
 // vườn cây ăn trái của bà, hoa trước hiên, bụi cây ven rìa
 for(const[x,y]of[[16,4],[19,3],[22,4],[36,4]])m.set(x,y,'A');
 deco(m,4,7,'huongduong');deco(m,5,7,'huongduong');deco(m,9,8,'hoa',1);deco(m,10,8,'hoa',3);deco(m,3,8,'hoa',0);deco(m,12,8,'hoa',2);
 for(let x=3;x<37;x+=2+(r()*3|0))deco(m,x,2+(r()<.5?1:0),r()<.75?'bush':'hoa',x);
 for(let y=17;y<28;y+=2+(r()*3|0)){deco(m,2,y,r()<.6?'bush':'hoa',y);deco(m,37,y,r()<.6?'bush':'hoa',y+1)}
 for(let i=0;i<14;i++){const x=24+r()*14|0,y=16+r()*12|0;if(m.get(x+1,y)==='W'||m.get(x-1,y)==='W'||m.get(x,y+1)==='W'||m.get(x,y-1)==='W')deco(m,x,y,r()<.5?'hoa':'bush',i)}
 return m}

// Làng rộng: bản vẽ gốc 44x30 được giãn ra (chèn khoảng trống giữa các dãy nhà). LX/LY đổi tọa độ gốc sang tọa độ mới.
const LGX=[[6,3],[12,5],[19,5],[32,5],[37,4]],LGY=[[17,2],[22,2]];
const LX=x=>{let r=x;for(const[t,g]of LGX)if(x>=t)r+=g;return r},LY=y=>{let r=y;for(const[t,g]of LGY)if(y>=t)r+=g;return r};
const LP=p=>[LX(p[0]),LY(p[1]),...p.slice(2)];
function genLang(){const m=mkMap('lang',LX(43)+1,LY(29)+1);const r=rng(77);
 const R=(x0,y0,x1,y1,c)=>rect(m,LX(x0),LY(y0),LX(x1),LY(y1),c),St=(x,y,c)=>m.set(LX(x),LY(y),c),B=(k,x,y,sp)=>addB(m,k,LX(x),LY(y),sp),Dc=(x,y,k,v)=>deco(m,LX(x),LY(y),k,v);
 R(0,0,43,1,'T');R(42,0,43,29,'T');R(0,0,1,29,'T');R(0,14,1,15,'D');
 R(0,14,43,15,'D');R(19,11,29,18,'P');R(8,11,8,13,'D');R(15,11,15,13,'D');R(24,8,24,10,'P');R(34,11,34,13,'D');R(7,16,7,17,'D');R(15,16,15,17,'D');
 R(0,24,43,24,'S');R(0,25,43,29,'W');
 // bến câu cá rộng: cầu 3 ô, đầu cầu 5 ô
 const bx=LX(20),by=LY(24);rect(m,bx-2,by-1,bx+2,by-1,'S');rect(m,bx-1,by,bx+1,by+4,'F');rect(m,bx-2,by+3,bx+2,by+4,'F');
 for(let i=0;i<22;i++){const x=2+r()*40|0,y=2+(r()*2|0);St(x,y,'T')}
 for(const[x,y]of[[3,10],[30,21],[38,18],[12,21],[40,10],[3,20],[27,21]])St(x,y,'T');
 B('taphoa',6,8,'shop');B('loren',14,8,'smith');B('dinh',21,5,'dinh');B('nhanho',33,8,'home');B('nhago',6,18,'home');B('nhanho',14,18,'home');
 m.places={nhaBaTu:[8,11,1],quay:[10,12],loRen:[16,12],nhaChuBa:[15,21,1],quan:[31,19],nhaUtMay:[34,11,1],bauSong:[36,23],sanDinh:[26,10],trongDinh:[24,8,1],benSong:[23,24],nhaAnhKhoa:[7,21,1]};
 for(const k in m.places)m.places[k]=LP(m.places[k]);m.places.benSong=[bx+1,by+3];
 m.exits=[{x0:0,y0:14,y1:15,to:'farm',tx:38,ty:null}];
 m.farmable=()=>false;
 for(const x of[4,12,18,31,38])Dc(x,13,'den');for(const x of[4,12,18,31,38])Dc(x,16,'hoa',x);
 for(const[x,y]of[[5,11],[12,11],[13,11],[19,8],[20,8],[29,8],[30,8],[32,11],[36,11],[5,21],[9,21],[13,21],[18,21],[19,21]])Dc(x,y,'hoa',x+y);
 for(const[x,y]of[[2,4],[2,8],[4,5],[40,4],[40,8],[38,6],[2,18],[2,22],[40,18],[40,22],[11,22],[26,21],[37,21],[30,4],[17,5]])Dc(x,y,'bush',x*y);
 for(const[x,y]of[[13,9],[29,5],[38,10]])St(x,y,'A');Dc(12,9,'huongduong');
 // khoảng trống mới giữa các dãy nhà: đèn đường, hoa, bụi, vài cây
 for(const[t,g]of LGX){const x0=LX(t)-g;for(let x=x0;x<x0+g;x++){if((x-x0)===(g>>1)){deco(m,x,13,'den');deco(m,x,LY(16)+1,'den')}else if(r()<.5)deco(m,x,4+(r()*5|0),r()<.5?'hoa':'bush',x)}
  if(g>=5){m.set(x0+(g>>1),3,'T');deco(m,x0+1,LY(19),'bush',x0);deco(m,x0+g-2,LY(20),'hoa',x0)}}
 for(let x=3;x<m.w-3;x+=3)if(r()<.6)deco(m,x,LY(23),'hoa',x);
 return m}

// ---- va chạm
function solidAt(m,x,y){const t=m.get(x,y);if(t==='T'||t==='W'||t==='A'||t==='X')return true;const dc=m.deco[key(x,y)];if(dc&&SOLID_OBJ[dc.k])return true;if(m.solidB.has(key(x,y)))return true;const o=m.obj[key(x,y)];return!!(o&&SOLID_OBJ[o.k])}
function blocked(m,px,py){const r=.28;for(const[dx,dy]of[[-r,-.18],[r,-.18],[-r,.12],[r,.12]]){if(solidAt(m,Math.floor(px+dx),Math.floor(py+dy)))return true}return false}
const isWater=(m,x,y)=>m.get(x,y)==='W';
