'use strict';
// ================= NƯỚC UỐNG: CHAI NHỰA, BÌNH LỌC, THỨC UỐNG GIẢI KHÁT, ĐAU BỤNG =================
// Chai nhựa: chế từ Nhựa nhớt (quái trong hang) hoặc tái chế Dép tổ ong cũ (câu được).
// Cầm chai rỗng chạm mặt nước: được Chai nước hồ (uống dễ đau bụng). Có Bình lọc trong túi, hoặc múc ở giếng: Chai nước lọc (sạch).
// Cầm Bình lọc chạm mặt nước: lọc đầy hết chai rỗng trong túi. Uống bằng chai xong còn lại chai rỗng.
// Vốc nước hồ uống trực tiếp: đỡ khát nhưng 30% bị đau bụng, không chạy được.
// Đau bụng dùng cơ chế có sẵn (tìm cầu cá tra, ngủ là hết); Nước gừng / Trà gừng / Cao gừng cũng chữa. Nước bẩn 20% còn gây cảm.
const NB=(n,d,o)=>Object.assign({n,t:'drink',d},o);
Object.assign(ITEMS,{
 chainhua:NB('Chai nhựa','Chai rỗng. Cầm chạm mặt nước hoặc giếng để múc nước.',{t:'res',price:8}),
 binhloc:NB('Bình lọc nước','Có trong túi thì múc nước hồ ra nước lọc sạch. Cầm chạm mặt nước: lọc đầy mọi chai rỗng.',{t:'tool',price:120}),
 nuocho:NB('Chai nước hồ','Đỡ khát 45, nhưng 25% bị đau bụng.',{price:5,kh:45,risk:.25}),
 nuocloc:NB('Chai nước lọc','Đỡ khát 55. Sạch, uống yên tâm.',{price:15,kh:55}),
 nuocduahau:NB('Nước dưa hấu','Đỡ khát 85, thêm 35 sức.',{price:160,kh:85,e:35}),
 sinhtodau:NB('Sinh tố dâu tây','Đỡ khát 70, thêm 60 sức.',{price:260,kh:70,e:60}),
 nuocrauma:NB('Nước rau má','Đỡ khát 80, thêm 25 sức. Mát gan.',{price:70,kh:80,e:25}),
 suabap:NB('Sữa bắp','Đỡ khát 60, thêm 70 sức.',{price:130,kh:60,e:70}),
 nuoccam:NB('Nước cam','Đỡ khát 75, thêm 40 sức.',{price:150,kh:75,e:40}),
 nuocgung:NB('Nước gừng ấm','Đỡ khát 50. Hết đau bụng.',{price:90,kh:50,e:15,cure:1})});
RECIPES.push(
 {id:'chainhua',n:'Chai nhựa ×3',out:['chainhua',3],need:{nhot:2},lv:['forage',0],d:'Nấu chảy nhựa nhớt, thổi thành chai.'},
 {id:'chainhua2',n:'Chai nhựa ×2 (tái chế)',out:['chainhua',2],need:{dep:1},lv:['forage',0],d:'Dép tổ ong cũ nấu chảy làm chai.'},
 {id:'binhloc',n:'Bình lọc nước',out:['binhloc',1],need:{go:5,da:6,than:2,co:4},lv:['forage',1],d:'Lớp sỏi, than, cát trong ống gỗ. Lọc nước hồ thành nước sạch.'},
 {id:'nuocduahau',n:'Nước dưa hấu',out:['nuocduahau',1],need:{nuocloc:1,duahau:1},lv:['farm',1],d:'Đỡ khát 85, thêm 35 sức.'},
 {id:'sinhtodau',n:'Sinh tố dâu tây',out:['sinhtodau',1],need:{nuocloc:1,dautay:2},lv:['farm',2],d:'Đỡ khát 70, thêm 60 sức.'},
 {id:'nuocrauma',n:'Nước rau má',out:['nuocrauma',1],need:{nuocloc:1,rauma:2},lv:['forage',1],d:'Đỡ khát 80, thêm 25 sức.'},
 {id:'suabap',n:'Sữa bắp',out:['suabap',1],need:{nuocloc:1,bap:2},lv:['farm',1],d:'Đỡ khát 60, thêm 70 sức.'},
 {id:'nuoccam',n:'Nước cam',out:['nuoccam',1],need:{nuocloc:1,camsanh:2},lv:['forage',0],d:'Đỡ khát 75, thêm 40 sức.'},
 {id:'nuocgung',n:'Nước gừng ấm',out:['nuocgung',1],need:{nuocloc:1,gunggio:1},lv:['forage',1],d:'Đỡ khát 50, chữa đau bụng.'});
// ---- biểu tượng chai
const NCOL={chainhua:null,nuocho:'#8aa86a',nuocloc:'#4aa8f0',nuocduahau:'#f05a6a',sinhtodau:'#f08ab0',nuocrauma:'#5ab84a',suabap:'#f4e08a',nuoccam:'#f8a830',nuocgung:'#e0b060'};
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(!(k in NCOL)&&k!=='binhloc')return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);const p=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
 if(k==='binhloc'){p(4,2,8,13,'#3a1e0c');p(5,3,6,11,'#b8844a');p(5,5,6,2,'#e0d0a0');p(5,8,6,2,'#2a2a2a');p(5,11,6,2,'#9a9a92');p(6,0,4,3,'#5a8ac8');p(7,14,2,2,'#5a8ac8')}
 else{const c=NCOL[k];p(6,1,4,2,'#2a5aa8');p(5,3,6,1,'#1a3a6a');p(4,4,8,11,'#1a3a6a');p(5,4,6,10,'#e8f4fc');if(c){p(5,7,6,7,c);p(5,7,6,1,'#ffffff88')}p(6,5,1,8,'#ffffffaa')}
 x.restore()}}
// ---- đau bụng: dùng cơn đau bụng có sẵn (tìm cầu cá tra); nước bẩn đôi khi gây cảm
function dbCatch(){if(!S)return;if(!S.dau&&typeof dauStart==='function')dauStart();if(!S.cam&&Math.random()<.2&&typeof cuCatch==='function')setTimeout(()=>{if(S&&!S.cam)cuCatch()},2500)}
function dbCure(msg){if(!S||!S.dau)return 0;S.dau=null;if(msg)toast(msg,'lv');return 1}
function nuocRaw(){if(khS()>=95){toast('Chưa khát.');return}khDrink(40,'Vốc nước hồ uống cho đỡ khát.');if(Math.random()<.3)setTimeout(dbCatch,1500)}
{const f=runGo;runGo=function(){if(S&&S.dau){toast('Đau bụng quá, chạy không nổi.');return}return f()}}
// trà gừng, cao gừng cũng chữa
{const f=useItem;useItem=function(it,m,tx,ty,o){const id=it&&it.id,n0=id?countItem(id):0;
 // uống thức uống đựng chai
 const I=id&&ITEMS[id];if(I&&I.kh){G.swing=.2;if(khS()>=99&&!(I.cure&&S.dau)&&!I.e){toast('Chưa khát.');return}takeItem(id,1);S.khat=Math.min(100,khS()+I.kh);if(I.e)S.energy=Math.min(S.emax,S.energy+I.e);addItem('chainhua',1);sfx('eat');
  toast('Uống '+I.n+': đỡ khát'+(I.e?', +'+I.e+' sức':'')+'.');if(I.cure)dbCure('Nước gừng ấm bụng, hết đau rồi!');if(I.risk&&Math.random()<I.risk)setTimeout(dbCatch,1500);return}
 const r=f(it,m,tx,ty,o);try{if(id&&countItem(id)<n0){if(['tragung','gahapgung'].includes(id))dbCure('Gừng ấm bụng, hết đau rồi!');if(typeof MONR!=='undefined'&&MONR[id]&&MONR[id].sh==='ly')S.khat=Math.min(100,khS()+40)}}catch(e){}return r}}
if(typeof BAI!=='undefined'){const f=useItem;useItem=function(it,...a){const had=it&&it.id==='caogung'&&countItem('caogung');const r=f(it,...a);if(had&&countItem('caogung')<had)dbCure();return r}}
// ---- múc nước: chai, bình lọc
function nuocFill(src){const empty=countItem('chainhua');if(!empty){toast('Không có chai rỗng.');return}
 const clean=src==='gieng'||countItem('binhloc')>0,id=clean?'nuocloc':'nuocho';takeItem('chainhua',1);addItem(id,1);sfx('water');
 toast(clean?(src==='gieng'?'Múc đầy một chai nước giếng sạch.':'Lọc đầy một chai nước sạch.'):'Múc một chai nước hồ. Uống có thể đau bụng, lọc qua bình lọc thì sạch.')}
function nuocFillAll(){const n=countItem('chainhua');if(!n){toast('Không có chai rỗng để lọc.');return}takeItem('chainhua',n);addItem('nuocloc',n);sfx('water');toast('Lọc đầy '+n+' chai nước sạch.')}
{const f=act;act=function(){try{if(mode==='play'&&S&&!G.pause&&!G.fish){const it=selItem();if(it&&(it.id==='chainhua'||it.id==='binhloc')){const m=curMap(),[tx,ty]=frontTile();
  const well=m.spots.some(s=>s.k==='well'&&Math.abs(s.x-tx)<=1&&Math.abs(s.y-ty)<=1)||(m.obj[key(tx,ty)]&&m.obj[key(tx,ty)].k==='well');
  if(well){if(it.id==='binhloc')nuocFillAll();else nuocFill('gieng');return}
  if(isWater(m,tx,ty)){if(it.id==='binhloc')nuocFillAll();else nuocFill('ho');return}
  toast(it.id==='binhloc'?'Cầm bình lọc chạm vào mặt nước để lọc đầy các chai rỗng.':'Cầm chai chạm vào mặt nước hoặc giếng để múc.');return}}}catch(e){}return f()}}
// ---- quà: 3 chai rỗng cho mọi bản lưu
{const f=update;update=function(dt){f(dt);if(mode==='play'&&S&&!S.chaiGift&&!G.pause){S.chaiGift=1;if(addItem('chainhua',3))toast('Bà Tư cho 3 cái chai nhựa: cầm chai chạm giếng để múc nước mang theo.')}}}
// ---- danh sách chế tạo trong túi: món làm được lên đầu, chia trang cho khỏi tràn
G.rcPg=0;
{const f=PANELS.bag;PANELS.bag=()=>{const all=RECIPES.slice(),sc=r=>{const ok=skLv(r.lv[0])>=r.lv[1];return ok&&Object.entries(r.need).every(([id,n])=>countItem(id)>=n)?0:ok?1:2};
 const L=all.map((r,i)=>[r,i]).sort((a,b)=>sc(a[0])-sc(b[0])||a[1]-b[1]).map(x=>x[0]);const per=innerHeight<420?6:innerHeight<600?8:11,np=Math.max(1,Math.ceil(L.length/per));G.rcPg=Math.min(G.rcPg,np-1);
 RECIPES.length=0;RECIPES.push(...L.slice(G.rcPg*per,G.rcPg*per+per));let r;try{r=f()}finally{RECIPES.length=0;RECIPES.push(...all)}
 if(np>1)r[1]=r[1].replace('<h4>Chế tạo</h4>',`<h4 class="rch">Chế tạo <span><button class="sb alt" data-rcp="-1" ${G.rcPg?'':'disabled'}>&lt;</button> ${G.rcPg+1}/${np} <button class="sb alt" data-rcp="1" ${G.rcPg<np-1?'':'disabled'}>&gt;</button></span></h4>`);return r}}
$('#pn').addEventListener('click',e=>{if(PN!=='bag')return;const b=e.target.closest('[data-rcp]');if(!b||b.disabled)return;G.rcPg+=+b.dataset.rcp;sfx('ui');ui.draw()});
document.head.insertAdjacentHTML('beforeend','<style>#pn h4.rch{display:flex;justify-content:space-between;align-items:center}#pn h4.rch .sb{padding:1px 8px}</style>');
