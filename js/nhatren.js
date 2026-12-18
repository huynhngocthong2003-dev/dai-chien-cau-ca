'use strict';
// ================= TẦNG 2 CỦA NHÀ Ở VƯỜN =================
// Nâng cấp "Mở rộng nhà" xong (S.house) thì trong nhà có cầu thang lên tầng 2. Tầng 2 đặt nội thất như tầng dưới, đồ tự lưu.
const TREN_C=[[1,5],[1,6],[12,4],[12,5],[2,5],[11,4],[3,3],[10,3]];
function trenStair(){const m=homeMap(),N=S.md.nha;if(N.st){const o=m.obj[key(N.st[0],N.st[1])];if(o&&o.k==='thangnha')return N.st}
 const ok=(x,y)=>m.get(x,y)==='h5'&&!m.obj[key(x,y)]&&!(y===HOME_H-2&&(x===6||x===7));
 let p=TREN_C.find(([x,y])=>ok(x,y));if(!p)for(let y=2;y<HOME_H-1&&!p;y++)for(let x=1;x<HOME_W-1;x++)if(ok(x,y)&&!(x>=4&&x<=9&&y>=4&&y<=6)){p=[x,y];break}
 if(!p)return null;N.st=p;m.obj[key(p[0],p[1])]={k:'thangnha',fx:1};return p}
function genTren(){const m=mkMap('nhatren',HOME_W,HOME_H);m.indoor=1;m.home=1;m.inner=1;m.tren=1;m.farmable=()=>false;m.exits=[];m.places={};
 m.t.fill('h5');for(let x=0;x<HOME_W;x++){m.set(x,0,x===3||x===10||x===6?'h4':'h1');m.set(x,1,'h2');m.set(x,HOME_H-1,'hb')}
 for(let y=0;y<HOME_H;y++){m.set(0,y,y<2?'h1':'hl');m.set(HOME_W-1,y,y<2?'h1':'hr')}rect(m,5,4,8,6,'h6');return m}
function trenMap(){if(!G.maps.nhatren){const m=genTren();S.md.nhatren=S.md.nhatren||{obj:{}};const O=S.md.nhatren.obj,st=S.md.nha.st||[1,5];
  if(!S.md.nhatren.v){S.md.nhatren.v=1;O[key(12,2)]={k:'den',fx:1}}
  for(const c in O)if(O[c].k==='thangxn')delete O[c];O[key(st[0],st[1])]={k:'thangxn',fx:1};m.obj=O;G.maps.nhatren=m}return G.maps.nhatren}
function trenSync(){if(!S||!S.house||!S.md||!S.md.nha)return;if(!G.maps.nhatrong)homeMap();if(trenStair())trenMap()}
function trenFree(m,x,y){for(const[dx,dy]of[[0,1],[1,0],[-1,0],[0,-1],[1,1],[-1,1]]){const a=x+dx,b=y+dy;if(!blocked(m,a+.5,b+.7))return[a+.5,b+.7]}return[x+.5,y+1.7]}
function trenUp(){const st=S.md.nha.st;if(!st)return;const m=trenMap(),[x,y]=trenFree(m,st[0],st[1]);goMap('nhatren',x,y);S.dir=0;sfx('pick');if(!S.st.tren){S.st.tren=1;toast('Lên tầng 2! Đặt nội thất thoải mái.','lv')}}
function trenDown(){const st=S.md.nha.st;const m=homeMap(),[x,y]=trenFree(m,st[0],st[1]);goMap('nhatrong',x,y);S.dir=0;sfx('pick')}
['newGame','loadGame'].forEach(fn=>{const f=window[fn];window[fn]=function(...a){delete G.maps.nhatren;const r=f.apply(this,a);if(S&&r!==false){trenSync();if(S.map==='nhatren'&&!G.maps.nhatren){S.map='nhatrong'}}return r}});
// nhà vừa xây xong (qua đêm) hoặc vào nhà: thêm cầu thang
{const f=goHome;goHome=function(){trenSync();return f()}}
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const m=curMap();if(m&&m.home){const[tx,ty]=frontTile(),o=m.obj[key(tx,ty)];
 if(o&&o.k==='thangnha')return trenUp();if(o&&o.k==='thangxn')return trenDown()}return f()}}
Object.assign(SOLID_OBJ,{thangnha:1,thangxn:1});
setTimeout(()=>{if(typeof NEARK!=='undefined')for(const k of['thangnha','thangxn'])NEARK.add(k)},0);
{const f=objSprite;objSprite=function(k,v=0){if(k==='thangnha')return objSprite('thang',v);if(k==='thangxn')return objSprite('thangx',v);return f(k,v)}}
GOALS.push({k:'tren',n:'Lên tầng 2 của nhà ở vườn',t:s=>s.st&&s.st.tren});
