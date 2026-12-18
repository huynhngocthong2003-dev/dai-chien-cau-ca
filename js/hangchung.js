'use strict';
// ================= HANG ĐÁ CHUNG Ở MIỀN HOANG =================
// Một khối núi đá lớn phía đông bắc chỗ xuất phát, có cửa hang và một gian sẵn. Ai cũng vào đào được (cả Thế giới chung):
// cuốc đục đá mở đường, càng đào sâu vào trong càng dễ gặp quặng quý, đá quý. Trong hang tối, cầm hoặc cắm đuốc cho sáng.
const HC={x0:WO+22,x1:WO+60,y0:WO-44,y1:WO-16,mx:WO+41};
HC.cy=HC.y1-9;
const hcIn=(x,y)=>x>=HC.x0&&x<=HC.x1&&y>=HC.y0&&y<=HC.y1;
// lối vào + gian giữa có sẵn
function hcOpen(x,y){if(Math.abs(x-HC.mx)<=1&&y>=HC.y1-6&&y<=HC.y1)return true;const dx=x-HC.mx,dy=(y-HC.cy)*1.25;return dx*dx+dy*dy<=12.5}
{const f=wInfo;wInfo=function(x,y){const r=f(x,y);if(!hcIn(x,y)){if(y===HC.y1+1&&Math.abs(x-HC.mx)<=2)return['D',r[1]];return r}
 if(hcOpen(x,y))return['R',r[1]];return[hcOpen(x,y+1)?'j0':'k0',r[1]]}}
// độ sâu tính từ cửa hang: càng sâu quặng càng quý
const hcDepth=(x,y)=>Math.hypot(x-HC.mx,(y-HC.y1)*1.1);
function hcLoot(x,y){const d=hcDepth(x,y),L=[['da',2+(Math.random()*2|0)]],q=Math.random();
 const ores=d<10?['quangdong']:d<16?['quangdong','quangsat']:d<22?['quangsat','quangvang']:d<28?['quangvang','quangbac']:['quangbac','quangvang','quangbk'];
 const oc=Math.min(.32,.16+d*.005);
 if(q<oc){const id=rareCut(ores[Math.random()*ores.length|0]);L.push([id,id==='quangvang'?1:1+(Math.random()<.2?1:0)])}else if(q<oc+.12)L.push(['than',1+(Math.random()*2|0)]);
 else if(q<oc+.12+Math.min(.06,.015+d*.0015)){const g=d<14?['thachanh']:d<24?['thachanh','ngoclam']:['ngoclam','hongngoc','kimcuong'];L.push([rareCut(g[Math.random()*g.length|0]),1])}
 return L.filter(([id])=>ITEMS[id])}
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const m=curMap();if(!m||!m.wild)return f();const[tx,ty]=frontTile(),t=m.get(tx,ty),it=selItem();
 if(!(it&&it.id==='cuoc'&&(t==='k0'||t==='j0')&&hcIn(tx,ty)))return f();
 // tường bao ngoài cùng giữ nguyên cho hang có vỏ
 if(tx===HC.x0||tx===HC.x1||ty===HC.y0){toast('Vách núi ngoài cùng cứng quá, không đục được.');sfx('no');return}
 if(typeof NET!=='undefined'&&NET.on&&typeof netBlocked==='function'&&netBlocked(tx,ty))return;
 if(G.atk>0)return;G.atk=.25;if(!useEnergy(3))return;sfx('rock');G.swing=.28;G.shake=.08;pop(tx,ty,'#8a7a6a');const k=key(tx,ty),need=Math.max(1,5-S.tools.cuoc);HIT[k]=(HIT[k]||0)+1;if(HIT[k]<need)return;delete HIT[k];
 m.set(tx,ty,'R');if(m.get(tx,ty-1)==='k0')m.set(tx,ty-1,'j0');
 for(const[id,n]of hcLoot(tx,ty))if(addItem(id,n))G.fx.push({k:'item',id,x:tx+.5,y:ty+.3,t:0,d:.9});
 const d=hcDepth(tx,ty);gainXp('mine',5+Math.floor(d/6));S.st.hcdao=(S.st.hcdao||0)+1;if(d>(S.st.hcsau||0))S.st.hcsau=Math.floor(d)}}
// ---- trong hang tối: đuốc cầm tay, đuốc cắm, người chơi khác cầm đuốc đều soi sáng
let HCD=null;
const hcInside=()=>S&&S.map==='hoang'&&hcIn(Math.floor(S.px),Math.floor(S.py-.2))&&Math.floor(S.py-.2)<HC.y1-1;
{const f=render;render=function(){f();if(!hcInside())return;if(!HCD||HCD.width!==cv.width||HCD.height!==cv.height){HCD=document.createElement('canvas');HCD.width=cv.width;HCD.height=cv.height}
 const d=HCD.getContext('2d'),dep=Math.min(1,(HC.y1-1-Math.floor(S.py))/5);d.globalCompositeOperation='source-over';d.clearRect(0,0,HCD.width,HCD.height);d.fillStyle=`rgba(8,6,4,${.35+.43*dep})`;d.fillRect(0,0,HCD.width,HCD.height);d.globalCompositeOperation='destination-out';
 const hole=(wx,wy,r,a)=>{const X=(wx*16-G.cam[0])*K,Y=(wy*16-G.cam[1])*K,R=r*K;if(X<-R||Y<-R||X>HCD.width+R||Y>HCD.height+R)return;const g=d.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(.6,`rgba(0,0,0,${a*.7})`);g.addColorStop(1,'rgba(0,0,0,0)');d.fillStyle=g;d.fillRect(X-R,Y-R,R*2,R*2)};
 const it=selItem(),torch=it&&it.id==='duoc';hole(S.px,S.py-.5,(torch?92:56)+skLv('mine')*2,1);
 const m=curMap(),cx=Math.floor(S.px),cy=Math.floor(S.py);for(let y=cy-12;y<=cy+12;y++)for(let x=cx-18;x<=cx+18;x++){const o=m.obj[key(x,y)];if(o&&(o.k==='duoc'||o.k==='den'||o.k==='longden'||o.k==='dlong'))hole(x+.5,y+.3,70,.95)}
 if(typeof NET!=='undefined'&&NET.on)for(const id in NET.peers){const P=NET.peers[id];if(P.map==='hoang'&&Math.abs(P.x-S.px)<20&&Math.abs(P.y-S.py)<14)hole(P.x,P.y-.5,44,.8)}
 hole(HC.mx+.5,HC.y1+1,60,.9);ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(HCD,0,0);
 const t='Hang Đá · sâu '+Math.max(0,Math.floor(hcDepth(Math.floor(S.px),Math.floor(S.py))));ctx.font=`800 ${13*DPR}px 'Be Vietnam Pro',sans-serif`;ctx.textAlign='left';const dx=Math.round(S.px-WO),dy=Math.round(S.py-WO),t0=BIOME[wInfo(Math.floor(S.px),Math.floor(S.py))[1]]+' · '+(dy<=0?'Bắc ':'Nam ')+Math.abs(dy)+' · '+(dx<0?'Tây ':'Đông ')+Math.abs(dx);const w=Math.max(ctx.measureText(t).width,ctx.measureText(t0).width),X=10*DPR,Y=(VH>500?76:60)*DPR;ctx.fillStyle='#2a1a0e';ctx.fillRect(X,Y,w+16*DPR,24*DPR);
 ctx.fillStyle='rgba(42,26,14,.85)';ctx.fillRect(X,Y,w+16*DPR,24*DPR);ctx.fillStyle='#ffe8b0';ctx.fillText(t,X+8*DPR,Y+17*DPR)}}
// ---- biển gỗ ở cửa hang
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!m.wild||Math.abs(S.px-HC.mx)>24||Math.abs(S.py-HC.y1)>18)return;const X=(HC.mx+2)*16+8,Y=(HC.y1+1)*16+12;
 D.push([HC.y1+1.8,9,x=>{x.fillStyle='#5e3a1e';x.fillRect(X-1,Y-14,3,14);x.fillStyle='#8a5a32';x.fillRect(X-15,Y-24,31,12);x.fillStyle='#a87444';x.fillRect(X-14,Y-23,29,2);x.fillStyle='#3a1e0c';x.fillRect(X-15,Y-13,31,1);
  x.fillStyle='#fff0c8';x.font="bold 6px 'Be Vietnam Pro',sans-serif";x.textAlign='center';x.fillText('HANG ĐÁ',X+.5,Y-15.5)}])}}
// ---- đường tới hang trên bản đồ Miền Hoang: chỉ đường lần đầu
{const f=wGo;wGo=function(...a){const r=f.apply(this,a);if(S&&!S.hcTip&&S.days>=1){S.hcTip=1;setTimeout(()=>toast('Phía đông bắc có Hang Đá: ai cũng vào đào được, càng sâu quặng càng quý.'),2500)}return r}}
GOALS.push({k:'hcdao',n:'Đào sâu vào Hang Đá Miền Hoang',t:s=>s.st&&s.st.hcsau>=20});
