'use strict';
// ================= 12 NGHỀ PHỤ =================
// Thu thập (5, học hết được): Khai Khoáng, Đốn Gỗ, Hái Dược, Câu Cá, Săn Bắt
// Chế tạo (5): Rèn Đúc, Thuộc Da, Kim Hoàn, Luyện Đan, Nấu Ăn. Chỉ chuyên sâu tối đa 2 nghề; nghề không chuyên sâu dừng ở cấp 40.
// Đặc biệt (2): Phù Văn (khắc phù vĩnh viễn), Giám Định (mở Cổ Vật rơi từ quái, có thể ra Bí Phương).
// Cấp 1–100, 6 bậc: Tân Thủ → Học Đồ → Thợ Lành Nghề → Chuyên Gia → Đại Sư → Tông Sư (cấp 100 phải qua thử thách).
// Nguyên liệu 6 bậc theo 6 khu (zones.js). Làm công thức bậc thấp hơn bậc của mình thì kinh nghiệm giảm.
const N12=[['khoang','Khai Khoáng','thu'],['go','Đốn Gỗ','thu'],['duoc','Hái Dược','thu'],['ca','Câu Cá','thu'],['san','Săn Bắt','thu'],
 ['ren','Rèn Đúc','che'],['may','Thuộc Da','che'],['ngoc','Kim Hoàn','che'],['dan','Luyện Đan','che'],['bep','Nấu Ăn','che'],
 ['phu','Phù Văn','dac'],['giam','Giám Định','dac']];
const N12N=Object.fromEntries(N12.map(a=>[a[0],a[1]])),N12G=Object.fromEntries(N12.map(a=>[a[0],a[2]]));
const N12_RANK=['Tân Thủ','Học Đồ','Thợ Lành Nghề','Chuyên Gia','Đại Sư','Tông Sư'];
const N12_TC=['#b8e0a0','#9fc8ff','#c89aff','#ff8a5a','#8a9aff','#4affd8'];
const N12M={
 quang:['Quặng Đồng','Quặng Sắt','Bạc Nguyệt','Hỏa Tinh Thạch','Hư Không Thạch','Cổ Tinh Kim'],
 thoi:['Thỏi Đồng','Thỏi Sắt','Thỏi Bạc Nguyệt','Thỏi Hỏa Tinh','Thỏi Hư Không','Thỏi Cổ Tinh'],
 go:['Gỗ Sồi','Gỗ Thông Sương','Gỗ Huyết Đàn','Gỗ Long Mộc','Gỗ Vực Đen','Gỗ Thần Thụ'],
 da:['Da Sói','Da Gấu Núi','Da Bò Sừng','Vảy Rồng Non','Da Bóng Vực','Da Cổ Thú'],
 dt:['Da Thuộc Sói','Da Thuộc Gấu','Da Thuộc Bò Sừng','Vảy Rồng Thuộc','Da Thuộc Bóng Vực','Da Thuộc Cổ Thú'],
 muc:['Mực Thanh','Mực Lam','Mực Huyết','Mực Long','Mực Vực','Mực Cổ'],
 cv:['Mảnh Gốm Cũ','Ấn Đồng Rỉ','Hộp Nguyền','Vảy Long Hóa Thạch','Tinh Thể Vực','Di Vật Cổ Giới']};
const N12_HT=[0,0,1,2,5,7]; // dược thảo tối thiểu (chỉ số HERB) cho công thức bậc t
const N12_BUFT=900;

function n12S(){if(!S.n12)S.n12={};const n=S.n12;n.lv=n.lv||{};n.xp=n.xp||{};for(const [k] of N12){n.lv[k]=n.lv[k]||1;n.xp[k]=n.xp[k]||0}
 n.m=n.m||{};for(const k in N12M)n.m[k]=n.m[k]||[0,0,0,0,0,0];n.sp=n.sp||[];n.bf=n.bf||{};n.phu=n.phu||{a:-1,h:-1,c:-1,d:-1};n.bp=n.bp||[];n.tq=n.tq||{};n.ts=n.ts||[];return n}
const n12Need=L=>Math.round(10+L*3+L*L*.05);
const n12Rank=L=>L>=100?5:Math.min(4,Math.floor(L/20));
const n12Zt=()=>{try{return zKhu(zId())-1}catch(e){return 0}};
const n12TOk=(p,t)=>n12S().lv[p]>=t*20;
function n12Cap(p){const n=n12S();if(N12G[p]==='che'&&!n.sp.includes(p))return 40;return n.ts.includes(p)?100:99}
function n12Low(p,t){if(t==null)return 1;const d=Math.floor(n12S().lv[p]/20)-t;return d>0?Math.max(.15,1-.35*d):1}
function n12XP(p,x,t){const n=n12S();if(t===5&&n.lv[p]>=99&&!n.ts.includes(p)&&n12Cap(p)>=99){n.tq[p]=(n.tq[p]||0)+1;if(n.tq[p]>=20)n12Master(p);else if(n.tq[p]%5===0)callout('Thử thách Tông Sư '+n.tq[p]+'/20','#4affd8',P.x,P.y-150)}
 const cap=n12Cap(p);if(n.lv[p]>=cap)return;n.xp[p]+=Math.max(1,Math.round(x*n12Low(p,t)));let up=0;
 while(n.lv[p]<cap&&n.xp[p]>=n12Need(n.lv[p])){n.xp[p]-=n12Need(n.lv[p]);n.lv[p]++;up=1}if(n.lv[p]>=cap)n.xp[p]=0;
 if(up){sfx('ting');const L=n.lv[p];callout(N12N[p]+' cấp '+L,'#9fefff',P.x,P.y-170);if(L%20===0)ui.sys('<b>'+N12N[p]+' · '+N12_RANK[n12Rank(L)]+'</b>','Mở khóa nguyên liệu và công thức bậc '+(L/20+1)+'.');
  if(L===40&&cap===40)ui.sys('<b>'+N12N[p]+' đạt giới hạn</b>','Nghề chế tạo không chuyên sâu dừng ở cấp 40.');if(L===99)ui.sys('<b>Thử thách Tông Sư</b>',N12N[p]+': làm 20 lần việc bậc 6 để lên cấp 100.')}}
function n12Master(p){const n=n12S();if(n.ts.includes(p))return;n.ts.push(p);n.lv[p]=100;n.xp[p]=0;sfx('lvl');refresh();
 ui.sys('<b style="color:#4affd8">Tông Sư '+N12N[p]+'</b>','+2% sát thương và máu vĩnh viễn.');if(typeof grantTitle==='function'&&!S.titles.includes('tongsu12'))grantTitle('tongsu12')}
Object.assign(TITLES,{tongsu12:{n:'Tông Sư',d:'+4% máu, +4% sát thương (đạt Tông Sư một nghề phụ)',b:{hpP:.04,dmgP:.04}}});

// ----- công thức -----
function n12Rec(p,t){const R=[];const add=(id,n,need,out,xp)=>R.push({id,n,need,out,xp:xp||12+8*t,t,p});
 if(p==='ren'){add('thoi',N12M.thoi[t],[['quang',t,3]],{m:['thoi',t,1]},8+5*t);add('mai','Đá Mài bậc '+(t+1),[['thoi',t,2],['go',t,1]],{bf:'mai',b:{atk:.04+.02*t}})}
 if(p==='may'){add('dt',N12M.dt[t],[['da',t,3]],{m:['dt',t,1]},8+5*t);add('giap','Giáp Lót bậc '+(t+1),[['dt',t,2],['thoi',t,1]],{bf:'giap',b:{hp:.05+.025*t,def:.01+.004*t}})}
 if(p==='ngoc'){add('bua','Bùa Ngọc bậc '+(t+1),[['thoi',t,1],['quang',t,3]],{bf:'bua',b:{crit:.02+.008*t}});add('day','Dây Chuyền Kim Tài bậc '+(t+1),[['thoi',t,1],['go',t,2]],{bf:'day',b:{gold:.1+.05*t}})}
 if(p==='dan'){add('hn','Đan Hồi Nguyên',[['herb',t,2]],{pot:1+Math.floor(t/2)},8+5*t);add('muc',N12M.muc[t],[['herb',t,2],['go',t,1]],{m:['muc',t,1]},8+5*t);add('ld','Linh Đan bậc '+(t+1),[['herb',t,3],['muc',t,1]],{bf:'ld',b:{xp:.1+.05*t}})}
 if(p==='bep')add('yen','Yến Tiệc bậc '+(t+1),[['ca',t,1+t],['thit',t,1+t],['herb',t,1]],{bf:'yen',b:{hp:.03+.015*t,atk:.03+.015*t}});
 if(p==='phu')for(const [s,nm] of [['a','Phù Sát'],['h','Phù Hộ Mệnh'],['c','Phù Nhãn'],['d','Phù Kiên']])add('p'+s,nm+' bậc '+(t+1),[['muc',t,2],['go',t,2],['thoi',t,1]],{phu:s});
 // bí phương: bản mạnh hơn, tốn gấp đôi
 const n=n12S();if(N12G[p]==='che'&&n.bp.includes(p)){const b=R.filter(r=>r.out.bf).slice(-1)[0];if(b)R.push({...b,id:b.id+'2',n:'★ '+b.n.replace(' bậc',' Bí Phương bậc'),need:b.need.map(([k,tt,q])=>[k,tt,q*2]),out:{...b.out,b:Object.fromEntries(Object.entries(b.out.b).map(([k,v])=>[k,+(v*1.7).toFixed(4)]))},xp:b.xp*2})}
 return R}
const N12_PHU={a:['sát thương',t=>.01*(t+1)],h:['máu',t=>.015*(t+1)],c:['chí mạng',t=>.005*(t+1)],d:['giảm sát thương',t=>.004*(t+1)]};
// đếm và trừ nguyên liệu
function n12Have(k,t){const n=n12S();if(k==='herb'){const h=npS().h;let s=0;for(let i=N12_HT[t];i<HERB.length;i++)s+=h[i]||0;return s}
 if(k==='ca'||k==='thit')return npS().ing[k]||0;return n.m[k][t]||0}
function n12Take(k,t,q){const n=n12S();if(k==='herb'){const h=npS().h;for(let i=N12_HT[t];i<HERB.length&&q>0;i++){const u=Math.min(q,h[i]||0);h[i]=(h[i]||0)-u;q-=u}return}
 if(k==='ca'||k==='thit'){npS().ing[k]-=q;return}n.m[k][t]-=q}
const n12MatN=(k,t)=>k==='herb'?'Dược thảo bậc '+(t+1):k==='ca'?'Cá Tươi':k==='thit'?'Thịt Rừng':N12M[k][t];
function n12Craft(r){const n=n12S();if(!n12TOk(r.p,r.t))return;for(const [k,t,q] of r.need)if(n12Have(k,t)<q){sfx('nope');return}
 if(r.out.phu&&n.phu[r.out.phu]>=r.t){sfx('nope');ui.sys('<b>Đã khắc phù bậc '+(n.phu[r.out.phu]+1)+'</b>','Chỉ khắc đè bằng phù bậc cao hơn.');return}
 for(const [k,t,q] of r.need)n12Take(k,t,q);const L=n.lv[r.p],lucky=Math.random()<.05+L*.002;
 if(r.out.m){const [k,t,q]=r.out.m;n.m[k][t]+=q*(lucky?2:1);ui.sys('<b>'+r.n+'</b>','+'+q*(lucky?2:1)+(lucky?' · tay nghề tốt, được gấp đôi!':''))}
 else if(r.out.pot){const q=r.out.pot*(lucky?2:1);S.pot+=q;ui.sys('<b>'+r.n+'</b>','+'+q+' Bình Máu')}
 else if(r.out.phu){n.phu[r.out.phu]=r.t;refresh();const P2=N12_PHU[r.out.phu];ui.sys('<b>Khắc '+r.n+'</b>','+'+Math.round(P2[1](r.t)*1000)/10+'% '+P2[0]+' vĩnh viễn.')}
 else if(r.out.bf){const m=lucky?1.25:1;n.bf[r.out.bf]={n:r.n,b:Object.fromEntries(Object.entries(r.out.b).map(([k,v])=>[k,v*m])),left:N12_BUFT};refresh();ui.sys('<b>'+r.n+'</b>',n12BufTxt(n.bf[r.out.bf].b)+' trong 15 phút'+(lucky?' · tay nghề tốt, mạnh hơn 25%':'')+'.')}
 n12XP(r.p,r.xp,r.t);sfx('ting');save()}
function n12BufTxt(b){const N={atk:'sát thương',hp:'máu',def:'giảm sát thương',crit:'chí mạng',gold:'vàng rơi',xp:'kinh nghiệm'};return Object.keys(b).map(k=>'+'+(Math.round(b[k]*1000)/10)+'% '+N[k]).join(', ')}
function n12Sum(){const n=S&&S.n12;const o={atk:0,hp:0,def:0,crit:0,gold:0,xp:0};if(!n)return o;for(const k in n.bf){const s=n.bf[k];if(s&&s.left>0)for(const j in s.b)o[j]+=s.b[j]}
 for(const s in N12_PHU){const t=n.phu&&n.phu[s];if(t>=0){const v=N12_PHU[s][1](t);if(s==='a')o.atk+=v;else if(s==='h')o.hp+=v;else if(s==='c')o.crit+=v;else o.def+=v}}
 const ts=(n.ts||[]).length;o.atk+=ts*.02;o.hp+=ts*.02;return o}
{const _d=derive;derive=function(){const d=_d.apply(this,arguments);try{if(S&&S.n12){const b=n12Sum();d.atk=Math.round(d.atk*(1+b.atk));d.hp=Math.round(d.hp*(1+b.hp));d.def=Math.min(.75,(d.def||0)+b.def);d.crit=Math.min(.9,(d.crit||0)+b.crit);d.gold=(d.gold||0)+b.gold}}catch(e){}return d}}
{const _g=gainXP;gainXP=function(x){const b=S&&S.n12?n12Sum().xp:0;return _g(x*(1+b))}}

// ----- Hái Dược, Câu Cá, Nấu Ăn của hệ cũ cộng kinh nghiệm vào nghề mới -----
{const _n=npGain;npGain=function(k,x){const m={hd:'duoc',cc:'ca',na:'bep'}[k];if(m)try{n12XP(m,x*1.6,null)}catch(e){}return _n(k,x)}}

// ----- Săn Bắt và Cổ Vật: rơi khi hạ quái -----
{const _k=killFoe;killFoe=function(f){const r=_k(f);try{const F=FOES[f.type];if(S&&F&&f.type!=='dummy'&&!G.inst&&REG){const n=n12S(),z=n12Zt();
 if(!F.boss&&!f.zSum){const ch=.16+(f.elite?.2:0)+(f.zt?.15:0)+n.lv.san*.002;if(Math.random()<ch){const t=Math.min(z,Math.floor(n.lv.san/20));n.m.da[t]++;npS().ing.thit=(npS().ing.thit||0)+1;num(f.x,f.y-110,'+1 '+N12M.da[t],'heal');n12XP('san',8+4*t,t)}}
 const cc=F.boss?1:.02+(f.elite?.08:0)+(f.zt===3?.5:f.zt?.06:0);if(Math.random()<cc){n.m.cv[z]++;callout('Cổ Vật: '+N12M.cv[z],N12_TC[z],f.x,f.y-130)}}}catch(e){}return r}}

// ----- Giám Định -----
const n12CvFee=t=>npP(6*(t+1));
function n12Appraise(t){const n=n12S();if(!n.m.cv[t]||!n12TOk('giam',t))return;if(!npPay(n12CvFee(t)))return;n.m.cv[t]--;const r=Math.random(),che=N12.filter(a=>a[2]==='che'&&!n.bp.includes(a[0])).map(a=>a[0]);
 const bpCh=.04+.02*t+n.lv.giam*.0006;
 if(che.length&&r<bpCh){const p=che[Math.floor(Math.random()*che.length)];n.bp.push(p);sfx('lvl');ui.sys('<b style="color:#ffd24a">Bí Phương '+N12N[p]+'!</b>','Mở công thức ★ mạnh hơn 70% trong nghề '+N12N[p]+'.')}
 else if(r<.5){const g=npP(30*(t+1)*(1+Math.random()));S.gold+=g;sfx('coin');ui.sys('<b>Giám định: đồ cổ quý</b>','Bán được '+fmt(g)+' vàng.')}
 else{const ks=['quang','go','da'],k=ks[Math.floor(Math.random()*3)],q=2+Math.floor(Math.random()*3);n.m[k][t]+=q;ui.sys('<b>Giám định: bên trong có</b>',q+' '+N12M[k][t]+'.')}
 n12XP('giam',14+9*t,t);save()}

// ----- mỏ quặng và cây gỗ ngoài đồng · trò khai thác -----
{const _bp=buildProps;buildProps=function(){const r=_bp.apply(this,arguments);try{if(typeof VEND==='number'&&ARENA&&ARENA[0]-VEND>900&&!G?.inst){const t=n12Zt();let sd=(zId()+3)*7919;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
 for(let i=0;i<6;i++)PROPS.push({t:i%2?'n12g':'n12q',mid:1,x:VEND+320+rn()*(ARENA[0]-VEND-640),y:TOP+30+rn()*(BOT-TOP-60),tier:t,got:0})}}catch(e){}return r}}
{const _dp=drawProp;drawProp=function(c,p,t,night){if(p.t!=='n12q'&&p.t!=='n12g')return _dp(c,p,t,night);const col=N12_TC[p.tier]||'#fff';c.save();c.translate(p.x,p.y);c.strokeStyle=OL;c.lineWidth=2;
 if(p.t==='n12q'){c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(0,2,30,8,0,0,7);c.fill();const rk=[[-12,-8,16,'#6e6a72'],[10,-6,13,'#7c7880'],[0,-16,15,'#8a8690']];
  for(const [x,y,r,cc] of rk){c.fillStyle=cc;c.beginPath();c.moveTo(x-r,y+r*.6);c.lineTo(x-r*.6,y-r*.7);c.lineTo(x+r*.4,y-r);c.lineTo(x+r,y+r*.5);c.closePath();c.fill();c.stroke()}
  if(p.got<=0){c.fillStyle=col;for(const [x,y] of [[-8,-14],[6,-20],[14,-8]]){c.beginPath();c.moveTo(x,y-7);c.lineTo(x+3.5,y);c.lineTo(x,y+4);c.lineTo(x-3.5,y);c.closePath();c.fill();c.stroke()}
   c.globalCompositeOperation='lighter';c.globalAlpha=.4+.3*Math.sin(t*3+p.x);c.beginPath();c.arc(0,-14,22,0,7);c.fill()}}
 else{c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(0,2,26,7,0,0,7);c.fill();c.fillStyle='#6a4426';c.beginPath();c.moveTo(-14,0);c.lineTo(-11,-26);c.lineTo(11,-26);c.lineTo(14,0);c.closePath();c.fill();c.stroke();
  c.fillStyle='#c89a62';c.beginPath();c.ellipse(0,-26,11,4,0,0,7);c.fill();c.stroke();c.strokeStyle='#8a6038';c.lineWidth=1;c.beginPath();c.ellipse(0,-26,6,2,0,0,7);c.stroke();
  if(p.got<=0){c.strokeStyle=OL;c.lineWidth=2;c.fillStyle=col;c.beginPath();c.moveTo(-4,-28);c.quadraticCurveTo(-10,-48,4,-58);c.quadraticCurveTo(2,-44,6,-30);c.closePath();c.fill();c.stroke();
   c.globalCompositeOperation='lighter';c.globalAlpha=.35+.3*Math.sin(t*3+p.y);c.beginPath();c.arc(0,-34,22,0,7);c.fill()}}
 c.restore()}}
const N12_GP={n12q:'khoang',n12g:'go'};
function n12Near(){if(!PROPS)return null;let b=null,bd=70;for(const p of PROPS){if((p.t!=='n12q'&&p.t!=='n12g')||p.got>0)continue;const d=Math.hypot(p.x-P.x,(p.y-P.y)*1.4);if(d<bd){bd=d;b=p}}return b}
function n12GStart(p){const w=.24,c0=rand(.15,.85-w);G.g12={p,pos:0,dir:1,spd:1.05,z0:c0,z1:c0+w,hits:0,miss:0,flash:0,cool:.25,perf:0};P.face=Math.sign(p.x-P.x)||1;sfx('ui')}
function n12GU(dt){const T=G.g12;if(!T)return;P.lock=Math.max(P.lock,.15);T.flash-=dt;T.cool-=dt;T.pos+=T.dir*T.spd*dt;if(T.pos>1){T.pos=1;T.dir=-1}if(T.pos<0){T.pos=0;T.dir=1}
 if(P.dead||Math.hypot(T.p.x-P.x,T.p.y-P.y)>140){G.g12=null;return}
 if(T.cool<=0&&tap('talk')){T.cool=.22;const k=N12_GP[T.p.t],gr=Math.min(.06,T.spd*dt*1.2+.015);if(T.pos>=T.z0-gr&&T.pos<=T.z1+gr){T.hits++;T.flash=.15;const mid=(T.z0+T.z1)/2;if(Math.abs(T.pos-mid)<(T.z1-T.z0)*.18)T.perf++;
   sfx(k==='khoang'?'hit':'ting');sparks(T.p.x,T.p.y-20,N12_TC[T.p.tier],8);G.shake=Math.max(G.shake,3);
   if(T.hits>=3){n12GDone(T);return}const w=Math.max(.12,(T.z1-T.z0)*.8),c0=rand(.05,.95-w);T.z0=c0;T.z1=c0+w;T.spd*=1.25}
  else{T.miss++;sfx('nope');callout('Trượt!','#ff9a7a',T.p.x,T.p.y-80);if(T.miss>=2){G.g12=null;callout('Hỏng mất, thử lại nhé','#ffb0a0',T.p.x,T.p.y-90)}}}}
function n12GDone(T){G.g12=null;const p=T.p,k=N12_GP[p.t],n=n12S(),t=Math.min(p.tier,Math.floor(n.lv[k]/20)),mk=k==='khoang'?'quang':'go';
 const q=1+Math.floor(n.lv[k]/25)+(T.perf>=3?1:0);n.m[mk][t]+=q;p.got=120;num(p.x,p.y-70,'+'+q+' '+N12M[mk][t],'heal');if(T.perf>=3)callout('Hoàn hảo!','#4affd8',p.x,p.y-110);
 sparkRise(p.x,p.y,N12_TC[t],14);n12XP(k,10+6*t,t);if(t<p.tier&&!n.lowTip){n.lowTip=1;ui.sys('<b>Tay nghề chưa đủ</b>',N12N[k]+' cấp '+(p.tier*20)+' mới khai thác được '+N12M[mk][p.tier]+'.')}save()}
{const _u=update;update=function(rdt){const r=_u(rdt);try{if(S&&S.n12){const n=S.n12;let ch=0;for(const k in n.bf){const s=n.bf[k];if(s&&s.left>0){s.left-=rdt;if(s.left<=0){delete n.bf[k];ch=1}}}if(ch)refresh()}
 if(mode==='play'&&P&&G&&PROPS){for(const p of PROPS)if((p.t==='n12q'||p.t==='n12g')&&p.got>0)p.got-=rdt;n12GU(rdt);G.n12N=null;
  if(!G.g12&&!G.near&&!G.chest&&!G.portal&&!G.glyph&&!G.tameM&&!G.tame&&!G.wellAw&&!P.dead){const p=n12Near();if(p)G.n12N=p}}}catch(e){}return r}}
{const _h=hudTick;hudTick=function(dt){const r=_h(dt);try{if(mode==='play'&&!$('#prompt').textContent){const p=G.g12?G.g12.p:G.n12N;if(p)setTxt('#prompt','Đánh để '+(p.t==='n12q'?'khai khoáng':'đốn gỗ'))}}catch(e){}return r}}
{const _f=drawFx;drawFx=function(c){_f(c);const T=G.g12;if(!T)return;try{const p=T.p,bw=180,bx=p.x-bw/2,by=p.y+42>(G.camY||0)+H-120?p.y-110:p.y+42;c.save();c.fillStyle='rgba(10,6,18,.75)';c.strokeStyle=N12_TC[p.tier];c.lineWidth=2;c.beginPath();c.roundRect(bx-8,by-24,bw+16,48,9);c.fill();c.stroke();
 c.font="800 12px 'Be Vietnam Pro'";c.textAlign='center';c.fillStyle='#fff';c.fillText((p.t==='n12q'?'Khai khoáng ':'Đốn gỗ ')+'●'.repeat(T.hits)+'○'.repeat(3-T.hits)+(T.miss?' ✕':''),p.x,by-7);
 c.fillStyle='#3a2a44';c.fillRect(bx,by,bw,14);c.fillStyle=T.flash>0?'#fff':'#4fe08a';c.fillRect(bx+bw*T.z0,by,bw*(T.z1-T.z0),14);c.fillStyle='#ffffff66';const m=(T.z0+T.z1)/2,w=(T.z1-T.z0)*.18;c.fillRect(bx+bw*(m-w),by,bw*w*2,14);
 c.fillStyle='#fff';c.strokeStyle='#22161c';c.lineWidth=1.5;c.beginPath();c.rect(bx+bw*T.pos-3,by-5,6,24);c.fill();c.stroke();c.restore()}catch(e){}}}
{const _sr=setRegion;setRegion=function(i){const r=_sr(i);if(typeof G!=='undefined'&&G)G.g12=null;return r}}

// ----- bảng Nghề -----
let n12Sel='khoang',n12T=-1;
function n12Panel(){const n=n12S(),p=n12Sel,L=n.lv[p],g=N12G[p],cap=n12Cap(p),z=n12Zt();if(n12T<0)n12T=Math.min(Math.floor(L/20),5);
 const GN={thu:'Thu thập',che:'Chế tạo',dac:'Đặc biệt'};
 let h=`<div class="n12w"><div class="n12l">${['thu','che','dac'].map(gg=>`<div class="n12g"><small>${GN[gg]}${gg==='che'?' · chuyên sâu '+n.sp.length+'/2':''}</small><div>${N12.filter(a=>a[2]===gg).map(([k,nm])=>`<button class="n12b ${k===p?'on':''} ${n.ts.includes(k)?'ts':''}" data-n12p="${k}">${nm}<i>${n.lv[k]}</i>${gg==='che'&&n.sp.includes(k)?'<em>★</em>':''}</button>`).join('')}</div></div>`).join('')}`;
 const bl=Object.values(n.bf).filter(s=>s.left>0);h+=`<div class="n12bf">${bl.length?bl.map(s=>`<span>${esc(s.n)} · ${Math.ceil(s.left/60)}p</span>`).join(''):'<span class="dim">Chưa dùng vật phẩm nghề</span>'}</div></div><div class="n12r">`;
 const rk=N12_RANK[n12Rank(L)];h+=`<div class="n12h"><b>${N12N[p]}</b><span>${rk} · cấp ${L}${cap<100&&L>=cap?' (tối đa)':''}</span><div class="cxbar"><i style="width:${L>=cap?100:n.xp[p]/n12Need(L)*100}%"></i></div>`;
 if(g==='che'){if(n.sp.includes(p))h+=`<button class="sbtn alt" data-n12un="${p}">Bỏ chuyên sâu · ${fmt(npP(400))}</button>`;else h+=n.sp.length<2?`<button class="sbtn" data-n12sp="${p}">Chuyên sâu</button>`:'<small class="dim">Đã đủ 2 nghề chuyên sâu</small>'}
 if(L>=99&&!n.ts.includes(p))h+=`<small class="n12q">Thử thách Tông Sư ${n.tq[p]||0}/20 việc bậc 6</small>`;h+='</div>';
 const tiers=`<div class="n12t">${[0,1,2,3,4,5].map(t=>`<button class="sbtn ${t===n12T?'on':''}" data-n12t="${t}" ${n12TOk(p,t)?'':'disabled'} style="--tc:${N12_TC[t]}">Bậc ${t+1}</button>`).join('')}</div>`;
 const chip=(k,t)=>`<span class="n12c" style="--tc:${N12_TC[t]}">${esc(N12M[k][t])} <b>${n.m[k][t]}</b></span>`;
 if(g==='thu'){const how={khoang:'Tìm mỏ quặng phát sáng ngoài bãi quái, dùng vũ khí đánh 4 nhát.',go:'Tìm gốc cây phát sáng ngoài bãi quái, dùng vũ khí đánh 4 nhát.',duoc:'Đi qua dược thảo ngoài đồng là tự hái. Xem ở tab Hoạt Động.',ca:'Câu cá ở tab Hoạt Động.',san:'Hạ quái có cơ hội lột được da và thịt. Quái Tinh Anh, Lão Luyện rơi nhiều hơn.'}[p];
  h+=`<p class="npd">${how} Khu này: bậc ${z+1}${!n12TOk(p,z)?` (cần cấp ${z*20})`:''}.</p>`;const mk={khoang:'quang',go:'go',san:'da'}[p];
  if(mk)h+=`<div class="n12cs">${[0,1,2,3,4,5].map(t=>chip(mk,t)).join('')}</div>`;
  else if(p==='duoc')h+=`<div class="n12cs">${HERB.map((nm,i)=>`<span class="n12c" style="--tc:${HERB_C[i]}">${nm} <b>${npS().h[i]||0}</b></span>`).join('')}</div>`;
  else h+=`<div class="n12cs"><span class="n12c">Cá Tươi <b>${npS().ing.ca||0}</b></span><span class="n12c">Thịt Rừng <b>${npS().ing.thit||0}</b></span></div>`}
 else if(p==='giam'){h+=`<p class="npd">Cổ Vật rơi từ quái (Thủ Lĩnh, Tinh Anh, trùm rơi nhiều). Giám định ra vàng, nguyên liệu, hoặc Bí Phương.</p><div class="npg">${[0,1,2,3,4,5].map(t=>`<div class="npc" style="border-color:${N12_TC[t]}55"><b style="color:${N12_TC[t]}">${N12M.cv[t]}</b><small>Có ${n.m.cv[t]}</small><button class="sbtn" data-n12cv="${t}" ${n.m.cv[t]&&n12TOk('giam',t)?'':'disabled'}>${n12TOk('giam',t)?'Giám định · '+fmt(n12CvFee(t)):'Cần cấp '+t*20}</button></div>`).join('')}</div>`;
  h+=`<small class="dim">Bí Phương: ${n.bp.length?n.bp.map(k=>N12N[k]).join(', '):'chưa có'}</small>`}
 else{h+=tiers;const R=n12Rec(p,n12T);h+='<div class="npg">';for(const r of R){const ok=r.need.every(([k,t,q])=>n12Have(k,t)>=q);
   const eff=r.out.bf?n12BufTxt(r.out.b)+' · 15 phút':r.out.pot?'+'+r.out.pot+' Bình Máu':r.out.phu?(()=>{const P2=N12_PHU[r.out.phu],cur=n.phu[r.out.phu];return'+'+Math.round(P2[1](r.t)*1000)/10+'% '+P2[0]+' vĩnh viễn'+(cur>=0?' · đang khắc bậc '+(cur+1):'')})():'Nguyên liệu trung gian';
   h+=`<div class="npc"><b>${esc(r.n)}</b><small class="n12e">${eff}</small><small>${r.need.map(([k,t,q])=>{const hv=n12Have(k,t);return`<span class="${hv>=q?'':'no'}">${q} ${esc(n12MatN(k,t))} (${hv})</span>`}).join(' · ')}</small><button class="sbtn" data-n12c="${r.id}" ${ok?'':'disabled'}>Làm</button></div>`}
  h+='</div>';if(p==='phu')h+=`<small class="dim">Đang khắc: ${Object.keys(N12_PHU).map(s=>n.phu[s]>=0?N12_PHU[s][0]+' bậc '+(n.phu[s]+1):'').filter(Boolean).join(', ')||'chưa có'}</small>`}
 return h+'</div></div>'}
if(typeof EXTRA_P!=='undefined'){EXTRA_P.n12=n12Panel;const _xt=extraTabs;extraTabs=function(){return[..._xt().map(t=>t[0]==='np'?['np','Hoạt Động']:t),['n12','Nghề']]}}
if(typeof SG!=='undefined'){const g=SG.find(x=>x.k==='np');if(g)g.tabs=['n12','np']}
// tab Hoạt Động: cấp Hái Dược, Nấu Ăn, Câu Cá hiện theo hệ nghề mới
if(typeof npPanel==='function'){const _p=npPanel;npPanel=function(){let h=_p();try{const n=n12S();h=h.replace(/<div class="nplv"><b>(Hái Dược|Nấu Ăn|Câu Cá) · cấp \d+<\/b>[\s\S]*?(<small class="npp">)/,(m,nm,tail)=>{const k={'Hái Dược':'duoc','Nấu Ăn':'bep','Câu Cá':'ca'}[nm];const L=n.lv[k];return`<div class="nplv"><b>${nm} · ${N12_RANK[n12Rank(L)]} cấp ${L}</b><div class="cxbar"><i style="width:${n.xp[k]/n12Need(L)*100}%"></i></div><small></small>${tail}`})}catch(e){}return h}}
$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-n12p],[data-n12t],[data-n12c],[data-n12sp],[data-n12un],[data-n12cv]');if(!b||b.disabled)return;const n=n12S(),d=b.dataset;
 if(d.n12p){n12Sel=d.n12p;n12T=-1;sfx('ui')}
 else if(d.n12t){n12T=+d.n12t;sfx('ui')}
 else if(d.n12c){const r=n12Rec(n12Sel,n12T).find(x=>x.id===d.n12c);if(r)n12Craft(r)}
 else if(d.n12sp){if(n.sp.length<2&&!n.sp.includes(d.n12sp)){n.sp.push(d.n12sp);sfx('ting');ui.sys('<b>Chuyên sâu '+N12N[d.n12sp]+'</b>','Nghề này lên được tới cấp 100.')}}
 else if(d.n12un){const k=d.n12un;if(npPay(npP(400))){n.sp=n.sp.filter(x=>x!==k);if(n.lv[k]>40){n.lv[k]=40;n.xp[k]=0}ui.sys('<b>Bỏ chuyên sâu '+N12N[k]+'</b>','Nghề quay về giới hạn cấp 40.')}}
 else if(d.n12cv)n12Appraise(+d.n12cv);
 save();renderSys()});
{const st=document.createElement('style');st.textContent=`
.n12w{display:grid;grid-template-columns:minmax(0,36%) 1fr;gap:10px;height:100%}
.n12l{display:flex;flex-direction:column;gap:4px;min-width:0}.n12g small{color:#8fb3c9;font-size:11px}
.n12g>div{display:flex;flex-wrap:wrap;gap:3px}
.n12b{background:#ffffff0d;border:1px solid #5fe3ff33;border-radius:7px;color:#e6f2ff;font:700 11.5px 'Be Vietnam Pro',sans-serif;padding:3px 6px;cursor:pointer;display:flex;gap:4px;align-items:center}
.n12b i{font-style:normal;color:#ffd27a;font-size:10.5px}.n12b em{font-style:normal;color:#ffd24a}.n12b.on{background:#5fe3ff33;border-color:#5fe3ff}.n12b.ts{border-color:#4affd8}
.n12bf{display:flex;flex-wrap:wrap;gap:3px;margin-top:2px}.n12bf span{font-size:10.5px;background:#4fe08a22;border-radius:6px;padding:1px 5px;color:#bfffcf}.n12bf .dim{background:none;color:#8fb3c9}
.n12r{min-width:0;display:flex;flex-direction:column;gap:4px}
.n12h{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center}.n12h b{font-size:15px;color:#fff}.n12h span{color:#ffd27a;font-size:12px}.n12h .cxbar{flex:1 1 120px;margin:0}
.n12q{color:#4affd8}.dim{color:#8fb3c9;font-size:11px}
.n12t{display:flex;gap:3px;flex-wrap:wrap}.n12t .sbtn{padding:2px 7px;font-size:11px;border-color:var(--tc)}
.n12cs{display:flex;flex-wrap:wrap;gap:4px}.n12c{font-size:11.5px;background:#ffffff0d;border:1px solid var(--tc,#5fe3ff55);border-radius:7px;padding:2px 6px;color:#e6f2ff}.n12c b{color:#ffd27a}
.n12r .npg{grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:5px;margin:0}.n12r .npc{padding:5px;gap:2px}.n12r .npc b{font-size:12px}.n12r .npc small{font-size:10.5px}
.n12r .npc .no{color:#ff9a8a}.n12e{color:#9fefff}.n12r .npd{margin:2px 0;font-size:12px}`;document.head.appendChild(st)}
// khai thác bằng vũ khí: đứng cạnh mỏ quặng / gốc cây phát sáng, đánh thường 4 nhát là xong (không còn canh vạch xanh)
const N12_HITS=4;
function n12AtkNode(){if(!PROPS||!P)return null;let b=null,bd=120;for(const p of PROPS){if((p.t!=='n12q'&&p.t!=='n12g')||p.got>0)continue;const dx=p.x-P.x,d=Math.hypot(dx,(p.y-P.y)*1.4);if(d<bd){bd=d;b=p}}return b}
{const _sa=startAtk;startAtk=function(){const r=_sa.apply(this,arguments);try{if(mode==='play'&&!P.dead){const p=n12AtkNode();if(p){P.face=Math.sign(p.x-P.x)||P.face;
 later(.12,()=>{if(p.got>0||Math.hypot(p.x-P.x,(p.y-P.y)*1.4)>140)return;if(G.t-(p.hxT||0)>8)p.hx=0;p.hx=(p.hx||0)+1;p.hxT=G.t;const k=N12_GP[p.t];
  sfx(k==='khoang'?'hit':'ting');sparks(p.x,p.y-20,N12_TC[p.tier],8);G.shake=Math.max(G.shake,3);
  if(p.hx>=N12_HITS){p.hx=0;n12GDone({p,perf:Math.random()<.25?3:0})}})}}}catch(e){}return r}}
{const _f=drawFx;drawFx=function(c){_f(c);try{if(!PROPS)return;for(const p of PROPS){if((p.t!=='n12q'&&p.t!=='n12g')||!p.hx||p.got>0||G.t-(p.hxT||0)>8)continue;
 c.save();c.font="800 13px 'Be Vietnam Pro'";c.textAlign='center';c.lineWidth=3;c.strokeStyle='#120a1a';const tx='●'.repeat(p.hx)+'○'.repeat(N12_HITS-p.hx);c.strokeText(tx,p.x,p.y-128);c.fillStyle=N12_TC[p.tier]||"#fff";c.fillText(tx,p.x,p.y-128);c.restore()}}catch(e){}}}
