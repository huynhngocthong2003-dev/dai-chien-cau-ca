'use strict';
// ================= LÀNG BIỂN B2: Xưởng đóng thuyền ở Bến thuyền (tab Xưởng) =================
// Đóng lần lượt 3 thuyền bằng đồ trong vườn, gửi ra khơi qua kho chung; Deep Diver nhận thì khoang chứa rộng hơn.
const GHE=[null,
 {n:'Ghe gỗ',need:{go:50,da:10},gold:1000,fx:'Deep Diver: khoang chứa thêm 4'},
 {n:'Thuyền máy',need:{go:80,thoisat:10,thoidong:5},gold:4000,fx:'Deep Diver: khoang thêm 8, cá bán thêm 5%'},
 {n:'Tàu lưới',need:{go:120,thoisat:20,thoibac:5},gold:12000,fx:'Deep Diver: khoang thêm 14, cá bán thêm 10%'}];
for(let i=1;i<4;i++){ITEMS['ghe'+i]={n:GHE[i].n,t:'loot',price:Math.round(GHE[i].gold*.9),d:'Thuyền đóng ở xưởng Bến thuyền. Gửi ra khơi cho Deep Diver.'};if(typeof LB_FOOD!=='undefined')LB_FOOD.add('ghe'+i)}
const gheMade=()=>S.gheMade|0;
const gheCan=i=>i===gheMade()+1&&S.gold>=GHE[i].gold&&Object.entries(GHE[i].need).every(([k,n])=>countItem(k)>=n);
function gheBuild(i){if(!gheCan(i))return;if(!addItem('ghe'+i,1)){toast('Túi đầy.');return}S.gold-=GHE[i].gold;for(const[k,n]of Object.entries(GHE[i].need))takeItem(k,n);
 S.gheMade=i;toast('Đóng xong '+GHE[i].n+'. Gửi ra khơi để thợ lặn dùng.','lv');sfx('lv');save()}
function xuongRows(){const rows=[1,2,3].map(i=>{const G0=GHE[i],done=gheMade()>=i,lock=i>gheMade()+1,has=countItem('ghe'+i);
 const btn=has&&NET.user?`<button class="sb" data-lbb="put" data-a="ghe${i}" ${LBB.busy?'disabled':''}>Gửi ra khơi</button>`:done?`<button class="sb" disabled>Đã đóng</button>`:`<button class="sb" data-ghe="${i}" ${gheCan(i)?'':'disabled'}>Đóng</button>`;
 return`<div class="rc${lock?' lk':''}">${img(lock?'lock':'ghe'+i)}<div><b>${G0.n}</b><small>${G0.fx}</small><div>${lock?'<span class="dim">Đóng thuyền trước đã</span>':done?'':needHTML(G0.need)+`<span class="nd${S.gold>=G0.gold?'':' no'}">${img('coin','sm')}${fmt(G0.gold)}</span>`}</div></div>${btn}</div>`}).join('');
 return`<div class="xg">${rows}</div><p class="dim">${NET.user?'Thuyền đóng xong nằm trong túi. Bấm Gửi ra khơi, rồi ở Deep Diver vào Về làng > Kho để nhận.':'Đăng nhập ở nút Mạng để gửi thuyền ra khơi.'}</p>`}
document.addEventListener('click',e=>{const t=e.target.closest('#pn [data-ghe]');if(!t||t.disabled)return;e.stopPropagation();gheBuild(+t.dataset.ghe);if(PN==='benthuyen')ui.draw()},true);
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){const m=/^ghe([123])$/.exec(k);if(!m)return f(x,k,X,Y,Sz);const i=+m[1];x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(a,b,w,h,c)=>P(x,a,b,w,h,c);
 p(1,9,14,3,'#a8743e');p(2,12,12,1,'#6e4628');p(1,9,14,1,'#d8a850');if(i>=2){p(9,6,4,3,'#d8d0c0');p(10,7,2,1,'#3a8ac8')}if(i>=3){p(4,4,1,5,'#6e4628');p(5,4,4,1,'#6e4628');p(6,5,1,3,'#cfe6ff')}
 if(i===1){p(7,2,1,7,'#6e4628');p(8,3,4,5,'#f4f0e0')}p(0,13,16,2,'#3a8ac8');x.restore()}}
