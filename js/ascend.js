'use strict';
// ================= THƯỢNG GIỚI: VÙNG 11–20 =================
// Sau Tâm Cổng (kết thúc vùng 10), bước qua cổng lần nữa sẽ tới Thượng Giới: 10 vùng nối tiếp.
// Mỗi vùng: quái biến thể mạnh ×10 so với vùng trước, trùm mạnh ×10 so với trùm trước (máu & sát thương thật, đã tính hết hệ số).
// Bù lại, ở vùng Thượng Giới bậc k người chơi được "Ấn Thượng Giới": máu & sát thương ×8,5^k — mỗi bậc vẫn khó hơn bậc trước ~18%.
// Hình ảnh: dựa trên bộ vẽ của 10 vùng gốc, đổi màu nền, quái mang vầng màu riêng của vùng.
const ASC_PM=8.5,ASC_HP0=7500,ASC_DM0=190,ASC_BHP0=3.2e6,ASC_BDM0=720;
const ASC=[
 {b:1,tint:'#ff5a3a',v:['Trại Tro Hồng','Chốn dừng chân giữa tro bụi'],f:'Rừng Tro Hồng Liên',a:'Lò Thiêu Cổ Thụ',g:'Cổng Than Hồng',
  m:[['Sói Tro Hồng','spider'],['Nhện Than Hồng','skel'],['Hài Cốt Dung Nham','cult'],['Thạch Nhân Hỏa Tâm','golem']],
  boss:['Hỏa Trư Thần Viêm','boar','Bão Lửa Liên Hoàn'],gd:['Lửa Tàn','captain'],
  t:['Ngươi đã bước qua Tâm Cổng... và thế giới không dừng ở đó.','Đây là Thượng Giới, nơi các vùng đất được nung lại trong lửa của Cổng. Mọi thứ ở đây mạnh gấp mười lần.','Đừng sợ: Cổng ban cho người bước qua một Ấn Thượng Giới. Ở đây ngươi cũng mạnh hơn rất nhiều. Hãy dọn đường tới Lò Thiêu Cổ Thụ.']},
 {b:2,tint:'#7ad8ff',v:['Đồn Băng Vĩnh Dạ','Nơi mặt trời không bao giờ mọc'],f:'Băng Nguyên Vĩnh Dạ',a:'Ngai Băng Câm Lặng',g:'Cổng Sương Đen',
  m:[['Sói Băng Ma','swolf'],['Cướp Băng Hà','raider'],['Pháp Sư Sương Đen','frostm'],['Đom Đóm Hàn Ngục','wisp']],
  boss:['Băng Đế Ngàn Năm','yeti','Bão Tuyết Vĩnh Cửu'],gd:['Tuyết Lạnh','chief'],
  t:['Ở đây đêm đã kéo dài ba trăm năm. Ngọn lửa ngươi mang theo là thứ ấm áp đầu tiên chúng ta thấy.','Băng Đế ngồi trên Ngai Băng Câm Lặng, nuốt từng tia sáng còn sót lại.','Ấn của ngươi mạnh thêm một bậc. Nhưng hãy nhớ: hắn mạnh gấp mười kẻ ngươi vừa hạ.']},
 {b:3,tint:'#b48aff',v:['Quán Trọ Sao Rơi','Nơi lữ khách đếm sao rụng'],f:'Thảo Nguyên Thiên Thạch',a:'Hố Sao Băng Đen',g:'Cổng Tinh Vẫn',
  m:[['Tinh Linh Lạc','starling'],['Vẫn Thạch Biết Đi','meteor'],['Kẻ Gác Tinh Đồ','astral'],['Nhà Tiên Tri Mù','seer']],
  boss:['Kẻ Canh Tinh Đồ Đen','warden','Mưa Sao Tận Thế'],gd:['Bà Đếm Sao','astro'],
  t:['Mỗi đêm có một ngôi sao rơi xuống thảo nguyên này, và mỗi ngôi sao lại thức dậy thành quái vật.','Kẻ Canh Tinh Đồ Đen đang cố vẽ lại bầu trời theo ý mình.','Xé tấm tinh đồ đó, và cổng kế tiếp sẽ mở.']},
 {b:4,tint:'#ffb84a',v:['Tu Viện Hoàng Hôn','Tiếng chuông cuối ngày'],f:'Thung Lũng Thánh Tích',a:'Điện Mặt Trời Tắt',g:'Cổng Hoàng Hôn',
  m:[['Bóng Tàn Dương','shade'],['Hiệp Sĩ Hoàng Hôn','dknight'],['Phù Thủy Chuông Vỡ','hexer'],['Nhật Thực Lang Thang','eclipse']],
  boss:['Vua Mặt Trời Tắt','nightking','Hoàng Hôn Vĩnh Viễn'],gd:['Sư Thầy Chiều','oracle'],
  t:['Tu viện này rung chuông mỗi khi một mặt trời tắt. Hôm qua chuông rung chín lần.','Vua Mặt Trời Tắt đang gom ánh sáng của mọi thế giới về điện của hắn.','Ngươi là ánh sáng duy nhất hắn chưa nuốt được.']},
 {b:5,tint:'#3ad0b0',v:['Cảng Sương Mù','Bến tàu không có tàu'],f:'Rạn San Hô Chết',a:'Vực Thẳm Tĩnh Lặng',g:'Cổng Thủy Triều Ngược',
  m:[['Cua Giáp Mục','crab'],['Ngư Nhân Lạc Lối','merman'],['Ca Nữ Sương Mù','siren'],['Sứa Đèn Ma','jelly']],
  boss:['Chúa Tể Vực Tĩnh','abyss','Xoáy Nước Câm'],gd:['Ngư Ông Mờ','pearl'],
  t:['Biển ở đây không còn sóng. Mọi âm thanh đều bị Vực Thẳm Tĩnh Lặng hút xuống.','Thứ nằm dưới đáy vực từng là một vị thần biển. Giờ nó chỉ biết đói.','Lặn xuống, và mang tiếng sóng trở lại cho chúng ta.']},
 {b:6,tint:'#c0ff5a',v:['Làng Nấm Phát Quang','Đèn đường mọc từ đất'],f:'Rừng Nấm Cổ Đại',a:'Tim Rễ Mục',g:'Cổng Bào Tử',
  m:[['Nấm Độc Khổng Lồ','shroom'],['Bọ Giáp Rêu','beetle'],['Bướm Bào Tử','moth'],['Cổ Thụ Mục','treant']],
  boss:['Chúa Rễ Mục Rữa','rootlord','Rễ Thối Lan Tràn'],gd:['Già Bào Tử','druid'],
  t:['Rừng nấm này già hơn cả Cổng. Nhưng trái tim của nó đang mục dần.','Chúa Rễ Mục Rữa muốn kéo mọi sự sống xuống đất cùng hắn.','Hãy chặt đứt bộ rễ đó trước khi nó vươn tới làng.']},
 {b:7,tint:'#5ab0ff',v:['Bến Mây Lạc','Những con thuyền buộc vào mây'],f:'Quần Đảo Sấm Sét',a:'Đỉnh Lôi Thần',g:'Cổng Sấm Rền',
  m:[['Mây Sấm Con','cloudling'],['Điểu Nhân Bão','harpy'],['Nữ Kỵ Sĩ Sét','valkyr'],['Linh Hồn Giông','storm']],
  boss:['Lôi Thần Sa Ngã','seraph','Thiên Lôi Giáng Thế'],gd:['Hoa Tiêu Gió','dawn'],
  t:['Từ đây nhìn xuống, ngươi có thể thấy chín thế giới ngươi đã đi qua, nhỏ như những hạt bụi.','Lôi Thần Sa Ngã giữ đỉnh núi. Mỗi tia sét của hắn đủ thắp sáng một thành phố.','Ấn của ngươi giờ đã rất sâu. Nhưng hắn vẫn mạnh hơn ngươi tưởng.']},
 {b:8,tint:'#ffd84a',v:['Trạm Cát Vàng','Đồng hồ cát cao bằng tháp'],f:'Sa Mạc Đồng Hồ Vỡ',a:'Tháp Giờ Đảo Ngược',g:'Cổng Khoảnh Khắc',
  m:[['Bọ Hung Thời Gian','scarab'],['Bánh Răng Lạc','gearling'],['Hồn Cát Cổ','sandwraith'],['Nhân Sư Câm','sphinx']],
  boss:['Kẻ Đảo Ngược Thời Gian','chronos','Thời Khắc Vỡ Nát'],gd:['Hiền Giả Cát','sage'],
  t:['Ở sa mạc này, hôm qua và ngày mai trộn lẫn vào nhau.','Kẻ Đảo Ngược Thời Gian muốn quay mọi thứ về trước khi Cổng mở, xoá cả ngươi đi.','Hạ hắn, trước khi hắn kịp nhớ ra ngươi là ai.']},
 {b:9,tint:'#ff4ad0',v:['Trại Bên Bờ Vực','Lửa trại cuối cùng'],f:'Vết Nứt Thế Giới',a:'Mắt Bão Hư Vô',g:'Cổng Vô Danh',
  m:[['Hư Linh Đỏ','voidling'],['Bóng Phản Chiếu Thứ Hai','echo'],['Mắt Hư Vô','voideye'],['Thú Khe Nứt Lớn','riftbeast']],
  boss:['Kẻ Nuốt Mọi Thế Giới','devourer','Hố Đen Vô Tận'],gd:['Hừng Đông','dawn'],
  t:['Ngươi đã đi xa hơn bất kỳ ai. Kể cả ta.','Thứ đang chờ ở Mắt Bão là cái đói đã nuốt Bình Minh, nay đã lớn gấp nhiều lần.','Chỉ còn một bậc nữa. Khi ngươi qua được nơi này, Thượng Giới sẽ mở ra Ngai Vàng cuối cùng.']},
 {b:4,tint:'#fff3c4',v:['Thánh Địa Hừng Đông','Nơi ánh sáng ra đời'],f:'Con Đường Bình Minh Cuối',a:'Ngai Vàng Ánh Sáng',g:'Cổng Khởi Nguyên',
  m:[['Bóng Khởi Nguyên','riftbeast'],['Nữ Thần Sét Bạc','valkyr'],['Hiệp Sĩ Ánh Sáng Lạc','dknight'],['Cổ Thụ Ánh Sáng','treant']],
  boss:['Hắc Dạ Nguyên Thủy','nightking','Đêm Trước Mọi Bình Minh'],gd:['Hừng Đông','dawn'],
  t:['Đây là nơi bình minh đầu tiên ra đời. Và cũng là nơi đêm tối đầu tiên chờ nó.','Hắc Dạ Nguyên Thủy là cái bóng mà ánh sáng để lại khi sinh ra. Nó mạnh hơn mọi thứ ngươi từng đối mặt.','Thắng nó, và ngươi sẽ là người đứng trên đỉnh Thượng Giới.']}];
const ASC_ROM=['I','II','III','IV','V','VI','VII','VIII','IX','X'];
const ASC_LAST=40; // bậc cuối (Hỗn Nguyên 11–20 ở js/hongnguyen.js, Vô Cực 21–40 ở js/vocuc.js)
const ascTier=k=>k>20?'Vô Cực '+ASC_ROM[k-21]:k>10?'Hỗn Nguyên '+ASC_ROM[k-11]:'Thượng Giới '+ASC_ROM[k-1];
let ASW=null; // loại quái biến thể đang được "mượn" khung của loại gốc (trong lúc chạy AI/vẽ)
const ascX=m=>m<1000?(+m.toFixed(1)).toLocaleString('vi-VN'):fmt(m);
const ascK=()=>REG&&REG.asc?REG.asc:0;
function ascRel(t){for(const R of REGIONS.slice(0,10)){const ts=[...new Set(R.spawns.flatMap(s=>s.t))].filter(x=>FOES[x]&&!FOES[x].boss);if(ts.includes(t)){const a=ts.reduce((s,x)=>s+FOES[x].hp,0)/ts.length,d=ts.reduce((s,x)=>s+FOES[x].dmg,0)/ts.length;return [FOES[t].hp/a,FOES[t].dmg/d]}}return [1,1]}
function ascMk(id,base,k,name,tint){const B=FOES[base],[rh,rd]=ascRel(base),g=Math.pow(1.25,k),T=Math.pow(10,k);
 FOES[id]={...B,n:name,hp:Math.round(ASC_HP0*T*rh),dmg:Math.round(ASC_DM0*T*rd),xp:Math.round(800*g*(B.xp/Math.max(1,B.xp))*rh),gold:[Math.round(60*g),Math.round(82*g)],lv:66+k*5,base,asc:k,tint};
 if(LOOK[base]&&!LOOK[id])LOOK[id]=LOOK[base];if(EYEC[base]&&!EYEC[id])EYEC[id]=EYEC[base];return id}
// quái gốc (lính trùm gọi ra...) xuất hiện ở Thượng Giới: đổi thành biến thể cùng bậc
function ascVar(t,k){const id='x'+k+'_'+t;if(!FOES[id])ascMk(id,t,k,FOES[t].n+' · '+ascTier(k),ASC[k-1].tint);return id}
ASC.forEach((A,i)=>{const k=i+1,r=9+k,B=REGIONS[A.b],ids=A.m.map((m,j)=>ascMk('a'+r+'_'+j,m[1],k,m[0],A.tint));
 const bt=A.boss[1],BF=FOES[bt],bid='a'+r+'_boss',hp=ASC_BHP0*Math.pow(10,k),bg=Math.pow(1.4,k);
 FOES[bid]={...BF,n:A.boss[0],hp:Math.round(hp),dmg:Math.round(ASC_BDM0*Math.pow(10,k)),stag:Math.round(hp*.056),xp:Math.round(60000*bg),gold:[Math.round(10000*bg),Math.round(13000*bg)],lv:70+k*5,boss:1,base:bt,asc:k,tint:A.tint,sig:A.boss[2]};
 const bmap={};[...new Set(B.spawns.flatMap(s=>s.t))].forEach((t,j)=>bmap[t]=ids[j%ids.length]);
 const npos=id=>{const n=B.npcs.find(n=>n.id===id);return n?{x:n.x,y:n.y,face:n.face}:{x:820,y:350,face:1}};
 const gid='asc'+r,lv0=66+k*5;
 NPCV[gid]=NPCV[A.gd[1]]||'merchant';
 const R={id:r,asc:k,base:A.b,tint:A.tint,vend:B.vend,arena:B.arena.slice(),gate:B.gate,bossX:B.bossX,boss:bid,bk:'boss'+(r+1),
  spawns:B.spawns.map(s=>({...s,t:s.t.map(t=>bmap[t]||ids[0])})),
  npcs:[{id:gid,n:A.gd[0],look:A.gd[1],...npos(B.npcs[0].id)},{id:'merchant',n:'Bà Lam',look:'alch',...npos('merchant')},{id:'smith',n:'Thợ rèn Sao Băng',look:'smith',...npos('smith')},{id:'porter',n:'Người Giữ Cổng',look:'porter',...npos('porter')}],
  chests:B.chests.map(c=>({...c,id:'z'+r+c.id})),well:B.well,stone:B.stone,
  bg:B.bg.map((z,j)=>['bgA'+r+'_'+j,z[1],z[2],z[0]]),
  zones:{village:[A.v[0],'Thượng Giới '+ASC_ROM[i]+' · '+A.v[1]],field:[A.f,'Cấp gợi ý '+lv0+'–'+(lv0+4)],arena:[A.a,'Trùm Thượng Giới '+ASC_ROM[i]+' · Cấp gợi ý '+(lv0+4)+'+']},
  mini:[A.v[0].split(' ').slice(-2).join(' '),A.f.split(' ').slice(-2).join(' '),A.a.split(' ').slice(-2).join(' ')],
  band:B.band,gateN:A.g,gc:B.gc,fl:B.fl,patch:B.patch,dot:B.dot,tw:B.tw,leaf:B.leaf,tcol:B.tcol,bcol:B.bcol,front:B.front,
  mkPat:A.b===1?(typeof mkPat1==='function'?mkPat1:null):A.b===2?(typeof mkPat2==='function'?mkPat2:null):B.mkPat};
 REGIONS.push(R);
 const sx=t=>{const s=R.spawns.find(s=>s.t.includes(t));return s?s.x:3000};
 MAINQ.push({id:gid,reg:r,n:'Thượng Giới '+ASC_ROM[i]+': '+A.v[0],o:'Nói chuyện với '+A.gd[0]+' ở '+A.v[0]+' (E)',need:1,xp:Math.round(20000*bg),gold:Math.round(3000*bg)},
  ...ids.map((t,j)=>({id:t,reg:r,n:FOES[t].n,o:'Hạ '+FOES[t].n+' ở '+A.f,need:[8,10,8,5][j],xp:Math.round(22000*bg*(1+j*.15)),gold:Math.round(3200*bg)})),
  {id:'boss'+(r+1),reg:r,n:A.boss[0],o:'Hạ '+A.boss[0]+' ở '+A.a,need:1,xp:Math.round(80000*bg),gold:Math.round(20000*bg)},
  {id:'gate'+(r+1),reg:r,n:k<ASC_LAST?'Bước qua '+A.g:'Đỉnh Thượng Giới',o:k<ASC_LAST?'Bước qua '+A.g+' sau đấu trường':'Bước vào ánh sáng ở '+A.a,need:1,xp:0});
 QX[gid]=npos(B.npcs[0].id).x;ids.forEach(t=>QX[t]=sx(t));QX['boss'+(r+1)]=B.bossX;QX['gate'+(r+1)]=B.gate;
 PORTALS[r]={x:190,y:500,to:1,tx:320,ty:470,n:'Thành Thiên Môn',ok:()=>1};
});
// ---- ảnh nền nhuộm màu vùng (tạo một lần) ----
function ascTint(src,col){const o=document.createElement('canvas');o.width=960;o.height=540;const c=o.getContext('2d');c.drawImage(src,0,0,960,540);
 c.globalCompositeOperation='color';c.globalAlpha=.42;c.fillStyle=col;c.fillRect(0,0,960,540);c.globalAlpha=1;c.globalCompositeOperation='destination-in';c.drawImage(src,0,0,960,540);return o}
function ascPrepBg(R){if(!R||!R.asc)return;for(const z of R.bg){if(IMG[z[0]])continue;const im=IMG[z[3]];if(im&&(im.complete===undefined||im.complete)&&(im.width||im.naturalWidth))try{IMG[z[0]]=ascTint(im,R.tint)}catch(e){IMG[z[0]]=im}}}
// ---- vùng: mượn đạo cụ/hoa văn của vùng gốc, đặt lại sức mạnh khi đổi vùng ----
const _buildPropsA=buildProps;buildProps=function(){if(!REG||!REG.asc)return _buildPropsA();const R=REG,f=R.zones.field[0];REG=REGIONS[R.base];
 try{_buildPropsA()}finally{REG=R}for(const p of PROPS)if(p.label)p.label=f};
const _setRegionA=setRegion;setRegion=function(i){const R=REGIONS[i];if(R&&R.asc)ascPrepBg(R);const hr=typeof P!=='undefined'&&P&&D&&D.hp?P.hp/D.hp:1;_setRegionA(i);
 if(typeof S!=='undefined'&&S&&typeof refresh==='function'&&D){try{refresh();if(P&&!P.dead)P.hp=Math.max(1,Math.round(D.hp*Math.min(1,hr)))}catch(e){}}};
const _deriveA=derive;derive=function(){const d=_deriveA();const k=ascK();if(k){const m=Math.pow(ASC_PM,k);d.hp=Math.round(d.hp*m);d.atk=Math.round(d.atk*m);d.ascM=m}return d};
// ---- quái biến thể: chạy AI & vẽ bằng khung của loại gốc, mang chỉ số của biến thể ----
function ascSwap(f,fn){const V=FOES[f.type];if(!V||!V.base||ASW)return fn();const vt=f.type,bt=V.base,B=FOES[bt],sg=typeof BSIG!=='undefined'?BSIG[bt]:null;FOES[bt]=V;f.type=bt;ASW=vt;
 if(sg&&V.sig)BSIG[bt]={n:V.sig,col:V.tint};
 try{return fn()}finally{FOES[bt]=B;if(f.type===bt)f.type=vt;ASW=null;if(sg)BSIG[bt]=sg}}
const _fuA=fu;fu=function(f,dt){const V=FOES[f.type];if(!V||!V.base)return _fuA(f,dt);const n0=G.foes.length;const r=ascSwap(f,()=>_fuA(f,dt));
 if(G.foes.length>n0){const k=V.asc;for(let i=n0;i<G.foes.length;i++){const g=G.foes[i];const F=FOES[g.type];if(!F||F.asc||F.boss||g.type==='ghost'||g.type==='dummy')continue;const id=ascVar(g.type,k),r2=g.hp/g.max;g.type=id;g.max=Math.round(FOES[id].hp*(g.elite?3.2:1));g.hp=Math.round(g.max*r2)}}return r};
const _drawFoeA=drawFoe;drawFoe=function(c,f){const V=FOES[f.type];if(!V||!V.base)return _drawFoeA(c,f);
 if(!f.dead){c.save();c.globalAlpha=.55;c.strokeStyle=V.tint;c.lineWidth=V.boss?5:3;c.beginPath();c.ellipse(f.x,f.y+2,(f.r||20)*(V.boss?1.6:1.3),(f.r||20)*(V.boss?.5:.42),0,0,7);c.stroke();c.restore()}
 return ascSwap(f,()=>_drawFoeA(c,f))};
// hệ số trùm: biến thể đã mang sẵn chỉ số thật
const _bHpA=bossHpMul,_bDmA=bossDmgMul;
bossHpMul=function(t){if((FOES[t]&&FOES[t].asc)||(ASW&&FOES[ASW]&&FOES[ASW].base===t))return 1;return _bHpA(t)};
bossDmgMul=function(t){if((FOES[t]&&FOES[t].asc)||(ASW&&FOES[ASW]&&FOES[ASW].base===t))return 1;return _bDmA(t)};
// ---- nhiệm vụ ----
const _killFoeA=killFoe;killFoe=function(f){const t=f.type;const r=_killFoeA(f);if(FOES[t]&&FOES[t].asc&&!FOES[t].boss)questProg(t,1);return r};
const _bossKilledA=bossKilled;bossKilled=function(f){const V=FOES[f.type];const r=_bossKilledA(f);
 if(V&&V.asc){questProg('boss'+(REG.id+1),1);const k=V.asc;later(3,()=>ui.sys('<b>Đã hạ trùm '+ascTier(k)+'</b>',k<ASC_LAST?(k===10?'Cổng Khởi Nguyên đã mở lối vào Hỗn Nguyên Giới. Trùm kế tiếp mạnh gấp 10 lần.':k===20?'Cổng Nguyên Sơ đã mở lối vào Vô Cực Giới. Trùm kế tiếp mạnh gấp 10 lần.':'Cổng phía đông đã mở. Trùm kế tiếp mạnh gấp 10 lần.'):'Bạn đã đứng trên đỉnh Vô Cực Giới.','quest'))}return r};
const _arriveA=arrive;arrive=function(fr,to){_arriveA(fr,to);if(to>=10&&REGIONS[to]&&REGIONS[to].asc){const k=REGIONS[to].asc;if(fr===to-1){const gk='gate'+to;if(MAINQ[S.q]&&MAINQ[S.q].id===gk)questProg(gk,1);S[gk]=1;save()}
 later(1.4,()=>ui.sys('<b>'+REGIONS[to].zones.village[0]+'</b>','Ấn '+ascTier(k)+': máu & sát thương của bạn ×'+ascX(Math.pow(ASC_PM,k))+' khi ở vùng này.','quest'))}};
const _navA=navTarget;navTarget=function(){const q=MAINQ[S.q];if(!q||(q.reg||0)<10||(q.reg||0)!==REG.id)return _navA();const id=q.id;
 if(/^asc\d+$/.test(id)){const n=G.npcs.find(n=>n.id===id);return n?{x:n.x,y:n.y,r:90,n:n.n}:null}
 if(FOES[id]&&FOES[id].asc&&!FOES[id].boss){let b=null,bd=1e9;for(const f of G.foes){if(f.dead||f.type!==id)continue;const d=Math.abs(f.x-P.x);if(d<bd){bd=d;b=f}}if(b&&bd<900)return{x:b.x,y:b.y,r:60,n:FOES[id].n,foe:1};const x=QX[id]||3000;return{x,y:pathTop(x)+30,r:150,n:'Bãi '+FOES[id].n}}
 if(/^boss\d+$/.test(id)){const b=G.foes.find(f=>f.type===REG.boss&&!f.dead);return b?{x:b.x,y:b.y,r:120,n:FOES[REG.boss].n}:{x:BOSS_X,y:470,r:150}}
 if(/^gate\d+$/.test(id))return{x:GATE_X,y:440,r:70,n:REG.gateN};return _navA()};
function ascTalk(n){const r=+n.id.slice(3),A=ASC[r-10],q=MAINQ[S.q];
 if(q&&q.id===n.id)return{lines:A.t,end:()=>questProg(n.id,1)};
 const b=S['boss'+(r+1)];return{lines:[b?'Ngươi đã hạ '+A.boss[0]+'. '+(r<9+ASC_LAST?A.g+' ở phía đông đang chờ ngươi.':'Không còn gì cao hơn nơi này nữa.'):'Ở đây, mọi thứ mạnh gấp mười. Hãy cẩn thận, Người Thức Tỉnh.']}}
const _npcTalkA=npcTalk;npcTalk=function(n){if(/^asc\d+$/.test(n.id))return ascTalk(n);return _npcTalkA(n)};
// hạng & màn kết
const _rankOfA=rankOf;rankOf=function(){for(let r=9+ASC.length;r>=10;r--)if(S['boss'+(r+1)])return ascTier(r-9);return _rankOfA()};
if(typeof stageOf==='function'){const _stA=stageOf;stageOf=function(s){let n=_stA(s);for(let i=11;i<=10+ASC.length;i++)if(s['gate'+(i-1)])n=i;return n}}
const _showEndA=ui.showEnd;ui.showEnd=function(){_showEndA();if(REG.id>=10){const e=$('#endov');const top=ASC[REG.asc-1]||ASC[ASC.length-1];e.querySelector('h2').textContent=REG.asc>20?'Đỉnh Vô Cực Giới':REG.asc>10?'Đỉnh Hỗn Nguyên Giới':'Đỉnh Thượng Giới';const p=e.querySelector('p');if(p)p.textContent=(REG.asc>20?'Bạn đã hạ '+top.boss[0]+'. Cây Thế Giới lại nở hoa, và mọi cái tên bị xoá đã được viết lại. Không ai từng đi xa đến thế.':'Bạn đã hạ '+top.boss[0]+' và đứng trên đỉnh '+(REG.asc>10?'Hỗn Nguyên Giới':'Thượng Giới')+'. Không ai từng đi xa đến thế.')}};
// nhạc: dùng giai điệu của vùng gốc
if(typeof musState==='function'){const _msA=musState;musState=function(){if(typeof REG!=='undefined'&&REG&&REG.asc){const R=REG;REG=REGIONS[R.base];try{return _msA()}finally{REG=R}}return _msA()}}
// số sát thương/hồi máu rất lớn: rút gọn
const _numA=num;num=function(x,y,v,k){if(typeof v==='number'&&Math.abs(v)>=1e7)v=fmt(v);else if(typeof v==='string'){const m=/^([+-]?)(\d{8,})(.*)$/.exec(v);if(m)v=m[1]+fmt(+m[2])+m[3]}return _numA(x,y,v,k)};
