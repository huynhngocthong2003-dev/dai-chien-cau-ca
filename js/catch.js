'use strict';
// ================= BẮT GÀ RỪNG VỀ NUÔI =================
// Mua Lồng tre ở tạp hóa Bà Tư (mục Chăn nuôi). Ra Miền Hoang, cầm lồng, lại gần gà rừng bấm nút tay.
// Gà càng mệt (đã bị đánh) càng dễ bắt. Bắt được thì gà về chuồng, đã lớn, đẻ trứng như gà nhà.
Object.assign(ITEMS,{longtre:{n:'Lồng tre',t:'special',price:0}});
const LT_PRICE=150;
function ltCatch(){const it=selItem();if(!it||it.id!=='longtre')return false;
 if(S.map!=='hoang'){toast('Ra Miền Hoang tìm gà rừng, vịt trời, thỏ rừng mà bắt.');return true}
 let q=null,bd=1.7;for(const o of G.bst||[]){if(o.hp<=0)continue;const d=Math.hypot(o.x-S.px,o.y-S.py);if(d<bd){bd=d;q=o}}
 if(!q){toast('Lại gần con thú hơn chút nữa.');return true}
 const pk=q.k==='vit'?'vit':q.k==='tho'?'tho':null;
 if(q.k!=='garung'&&!pk){toast('Lồng tre bắt được gà rừng, vịt trời, thỏ rừng thôi.');return true}
 if(pk){const why=p2Catch(pk);if(why){toast(why);return true}}
 else{if(!S.coop.ok){toast('Sửa chuồng gà trong vườn trước đã, bắt về mới có chỗ nuôi.');return true}
 if(S.coop.ch.length>=coopCap()){toast('Chuồng gà đầy rồi.');return true}}
 if(G.atk>0)return true;G.atk=.5;G.swing=.28;if(!useEnergy(3))return true;
 const mx=q.mx||BEAST[q.k].hp,p=Math.min(.9,.3+.55*(1-Math.max(0,q.hp)/mx));
 if(Math.random()>p){q.mad=3;sfx('no');toast('Hụt rồi! '+BEAST[q.k].n+' chạy mất. Đánh nhẹ cho nó mệt thì dễ bắt hơn.');return true}
 takeItem('longtre',1);q.hp=0;
 if(G.bstRole==='peer')bstSend('bh',{i:q.i,d:999,c:0,by:'longtre',ax:+S.px.toFixed(2),ay:+S.py.toFixed(2)});
 if(pk){const nm=p2Add(pk);S.st.catch=(S.st.catch||0)+1;sfx('lv');toast('Bắt được '+BEAST[q.k].n.toLowerCase()+'! "'+nm+'" đã về '+FRNAME[pk].toLowerCase()+' ở nhà.','lv');gainXp('forage',8);return true}
 const used=S.coop.ch.map(c=>c.n),names=['Trĩ','Rừng','Ri','Tía','Hoa','Nâu','Mào','Lửa','Khói','Đồi','Suối','Mây'];
 const n=names.find(x=>!used.includes(x))||'Gà rừng';S.coop.ch.push({n,love:0,age:3,pet:0,wild:1});S.st.catch=(S.st.catch||0)+1;initChk();
 for(let i=0;i<8;i++)G.fx.push({k:'spark',x:q.x,y:q.y-.4,vx:(Math.random()-.5)*4,vy:-Math.random()*3,t:0,d:.45,c:'#e8c060'});
 sfx('lv');toast('Bắt được gà rừng! "'+n+'" đã về chuồng gà ở nhà.','lv');gainXp('forage',8);return true}
{const f=act;act=function(){if(G.fish||G.pause||G.place)return f();try{if(ltCatch())return}catch(e){console.warn(e)}return f()}}
GOALS.push({k:'batga',n:'Bắt một con thú rừng về nuôi',t:s=>s.st&&s.st.catch>=1});

// bán lồng ở tạp hóa, mục Chăn nuôi
{const f=PANELS.shop;PANELS.shop=()=>{const r=f();if(PNtab!==2)return r;
 const row=`<div class="sr">${img('longtre')}<div><b>Lồng tre</b><small>Bắt gà rừng, vịt trời, thỏ rừng về nuôi</small></div><span>${img('coin','sm')}${fmt(LT_PRICE)}</span><button class="sb" data-buylt>Mua</button></div>`;
 r[1]=r[1].replace('<div class="cols">','<div class="cols">'+row);return r}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('[data-buylt]');if(!t)return;if(S.gold<LT_PRICE){toast('Không đủ tiền.');sfx('no');return}
 if(!addItem('longtre',1))return;S.gold-=LT_PRICE;sfx('coin');toast('Đã mua Lồng tre.');ui.draw()});

// hình lồng tre
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(k!=='longtre')return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);
 p(3,1,10,2,'#8a6a2a');p(7,0,2,1,'#6e5020');p(2,3,12,1,'#c8a050');p(2,13,12,2,'#8a6a2a');for(let i=2;i<14;i+=3)p(i,3,1,10,'#d8b860');p(2,8,12,1,'#b89040');
 p(5,9,4,3,'#c8402a');p(8,8,2,2,'#c8402a');p(9,7,1,1,'#e8c060');x.restore()}}
