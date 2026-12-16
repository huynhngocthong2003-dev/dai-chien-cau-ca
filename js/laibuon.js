'use strict';
// ================= GÁNH HÀNG CÔ BẢY: lái buôn ở cổng Miền Hoang (chơi một mình hay Thế giới chung đều có) =================
// Mua: đồ cần cho sinh tồn (gỗ, đá, than, thỏi đồng, mồi, đuốc, đồ ăn). Bán: thu mua tại chỗ, trả tiền ngay nhưng ép giá 70%.
const LB={x:WO+3,y:WO+1};// quầy chiếm 2 ô (x, x+1) ở hàng y
const LB_BUY=[['go',8,10],['da',8,10],['than',45,1],['thoidong',180,1],['moi',10,5],['duoc',40,1],['xoi',60,1],['che',50,1]].filter(r=>ITEMS[r[0]]);
const LB_RATE=.7,lbSellP=id=>Math.max(1,Math.floor(ITEMS[id].price*LB_RATE));
const LB_NV={skin:'#d8a07a',hair:'#1a1410',shirt:'#c0503a',pants:'#3a2a2a',long:1};
const lbAt=(x,y)=>(y===LB.y||y===LB.y-1)&&(x===LB.x||x===LB.x+1);
// sân đất trước gánh hàng, không cây cối mọc đè
{const f=wInfo;wInfo=function(x,y){const r=f(x,y);if(x>=LB.x-1&&x<=LB.x+2&&y>=LB.y-1&&y<=LB.y+1)return['D',r[1]];return r}}
{const f=mkWild;mkWild=function(...a){const m=f.apply(this,a);for(const[a,b]of[[0,0],[1,0],[0,-1],[1,-1]])m.solidB.add(key(LB.x+a,LB.y+b));return m}}
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();const m=curMap();if(m&&m.wild){const[tx,ty]=frontTile();if(lbAt(tx,ty)){PNsel=-1;return ui.open('laibuon')}}return f()}}
function drawLB(x){const X=LB.x*16,Y=LB.y*16;
 drawPerson(x,X+16,Y-1,LB_NV,0,0,Math.sin(G.t*1.3)>.92?4:0);
 // đòn gánh, hai thúng
 for(const a of[2,22]){P(x,X+a,Y+3,10,12,'#a07838');P(x,X+a,Y+3,10,2,'#c89a50');P(x,X+a+1,Y+6,8,1,'#7a5a28');P(x,X+a+1,Y+10,8,1,'#7a5a28');P(x,X+a,Y+14,10,1,'#4a3418')}
 P(x,X+3,Y,3,3,'#8a3a2a');P(x,X+6,Y,3,3,'#e8b838');P(x,X+23,Y,3,3,'#6a6a72');P(x,X+27,Y,3,3,'#8a5a32');
 // mái bạt
 for(const a of[0,30])P(x,X+a,Y-34,2,36,'#6e4628');
 for(let i=0;i<8;i++)P(x,X-2+i*4.5|0,Y-38,5,6,i%2?'#e8d8b0':'#c0503a');P(x,X-2,Y-38,36,1,'#ffffff55');
 // bảng hiệu: đồng xu
 P(x,X+11,Y-47,10,8,'#f4e4c0');P(x,X+11,Y-47,10,1,'#6e4628');P(x,X+14,Y-45,4,4,'#e8b838');P(x,X+15,Y-44,2,2,'#a07818')}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(m.wild&&Math.abs(S.px-LB.x)<30&&Math.abs(S.py-LB.y)<20)D.push([LB.y+.95,9,drawLB])}}
PANELS.laibuon=()=>{const tabs=`<div class="tabs">${['Mua','Bán'].map((t,i)=>`<button class="${i===PNtab?'on':''}" data-tab="${i}">${t}</button>`).join('')}</div>`;
 if(PNtab===1){const inv=S.inv.map((s,i)=>slotHTML(s,i,s&&ITEMS[s.id].price>0&&ITEMS[s.id].t!=='tool'?'':'off')).join('');const s=S.inv[PNsel];
  const ok=s&&ITEMS[s.id].price>0&&ITEMS[s.id].t!=='tool';const p=ok?lbSellP(s.id):0;
  const info=ok?`<h4>${esc(ITEMS[s.id].n)}</h4><p>Giá ${fmt(p)}đ một món</p><div class="row"><button class="sb" data-lbs="1">Bán 1</button>${s.n>1?`<button class="sb" data-lbs="${s.n}">Bán hết · ${fmt(p*s.n)}đ</button>`:''}</div>`
   :`<p class="dim">Chạm món muốn bán. Trả tiền ngay, giá 7 phần 10.</p>`;
  return['Gánh hàng Cô Bảy',tabs+`<div class="two"><div><div class="grid g10">${inv}</div></div><div>${info}</div></div>`,1]}
 const row=([id,p,n])=>`<div class="sr">${img(id)}<div><b>${esc(ITEMS[id].n)}${n>1?' ×'+n:''}</b></div><span>${img('coin','sm')}${fmt(p*n)}</span><button class="sb" data-lbb="${id}"${S.gold<p*n?' disabled':''}>Mua</button></div>`;
 return['Gánh hàng Cô Bảy',tabs+'<div class="cols">'+LB_BUY.map(row).join('')+'</div>',1]};
$('#pn').addEventListener('click',e=>{if(PN!=='laibuon')return;
 const b=e.target.closest('[data-lbb]');if(b&&!b.disabled){const r=LB_BUY.find(r=>r[0]===b.dataset.lbb);if(!r)return;const c=r[1]*r[2];
  if(S.gold<c){toast('Không đủ tiền.');sfx('no');return}if(!addItem(r[0],r[2])){toast('Túi đầy rồi.');return}S.gold-=c;sfx('coin');S.st.lbmua=(S.st.lbmua||0)+1;save();ui.draw();return}
 const sb=e.target.closest('[data-lbs]');if(sb){const s=S.inv[PNsel];if(!s||!ITEMS[s.id].price||ITEMS[s.id].t==='tool')return;const n=Math.min(+sb.dataset.lbs||1,s.n),g=lbSellP(s.id)*n;
  if(!takeItem(s.id,n))return;S.gold+=g;S.earn=(S.earn||0)+g;S.st.lbban=(S.st.lbban||0)+n;sfx('coin');toast('Bán '+n+' '+ITEMS[s.id].n.toLowerCase()+', được '+fmt(g)+'đ.');if(!S.inv[PNsel])PNsel=-1;save();ui.draw()}});
GOALS.push({k:'laibuon',n:'Mua bán với Cô Bảy ở cổng Miền Hoang',t:s=>s.st&&(s.st.lbmua||s.st.lbban)});
// thẻ Bán: chạm ô chỉ để chọn món, không đổi chỗ đồ trong túi
$('#pn').addEventListener('click',e=>{if(PN!=='laibuon'||PNtab!==1)return;const t=e.target.closest('[data-s]');if(!t)return;e.stopPropagation();const i=+t.dataset.s;PNsel=PNsel===i?-1:i;ui.draw()},true);
