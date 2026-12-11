'use strict';
// ================= NGHỀ PHỤ & HỘI CHỢ =================
// Hái Dược (luyện cao) · Nấu Ăn · Giao Thương · Câu Cá · Hội Chợ (trò chơi nhỏ).
// Mọi giá đều tính theo "đơn vị vàng" U của vùng cao nhất đã mở, để vàng luôn có giá trị.

const NP_MAXLV=20;
const NPN={hd:'Hái Dược',na:'Nấu Ăn',gt:'Giao Thương',cc:'Câu Cá'};
const NP_TOOL={gio:['Giỏ Hái Dược','+1 dược thảo mỗi lần hái (mỗi 2 cấp)'],bep:['Bếp Lửa','+4% hiệu lực món ăn mỗi cấp'],xe:['Xe Hàng','+3 chỗ chở hàng mỗi cấp'],can:['Cần Câu','Vùng cá rộng hơn, cá chạy chậm hơn']};
const HERB=['Cỏ Sương','Nấm Lam','Hoa Lửa','Rễ Sâm Bạc','Lan Mây','Cỏ Thời Gian','Hoa Hư Không','Liên Hỗn Nguyên'];
const HERB_C=['#9fe8b0','#6fb6ff','#ff7a4a','#e8e8f0','#c8a8ff','#ffd86a','#8a6aff','#ff9ad8'];
const ING={gao:'Gạo Thơm',thit:'Thịt Rừng',rau:'Rau Núi',gv:'Gia Vị',ca:'Cá Tươi'};
const ING_P={gao:3,thit:4,rau:2,gv:5,ca:6};
const FOOD={
 com:{n:'Cơm Nắm Lá Sen',need:{gao:1,rau:1},d:'Máu tối đa',b:{hp:.12}},
 nuong:{n:'Thịt Nướng Mật Ong',need:{thit:2,gv:1},d:'Sát thương',b:{atk:.10}},
 canh:{n:'Canh Cá Chua',need:{ca:1,rau:1,gv:1},d:'Kinh nghiệm',b:{xp:.25}},
 lau:{n:'Lẩu Thập Cẩm',need:{thit:1,ca:1,rau:1,gao:1,gv:1},d:'Máu, sát thương, vàng',b:{hp:.08,atk:.08,gold:.25}}};
const ELIX={
 cl:{n:'Cao Cường Lực',h:3,fee:10,d:'Sát thương',b:{atk:.08}},
 kc:{n:'Cao Kim Cang',h:3,fee:10,d:'Máu và phòng thủ',b:{hp:.10,def:.06}},
 tt:{n:'Thuốc Tĩnh Tâm',h:3,fee:12,d:'Giảm hồi chiêu',b:{cdr:.04}},
 bm:{n:'2 Bình Máu',h:2,fee:0,d:'Hồi máu dùng ngay',pot:2}};
const GOODS=[['tra','Trà Núi',10],['lua','Lụa Mây',18],['muoi','Muối Biển',6],['gvl','Gia Vị Lửa',14],['da','Đá Tinh',30],['ruou','Rượu Sao',24]];
const NP_FEE={ban:20,the:15};
const NP_XU_DAY=30;

function npS(){if(!S.np)S.np={};const n=S.np;n.lv=n.lv||{hd:1,na:1,gt:1,cc:1};n.xp=n.xp||{hd:0,na:0,gt:0,cc:0};n.h=n.h||[];n.ing=n.ing||{};n.tool=n.tool||{};n.cargo=n.cargo||{};
 n.xu=n.xu||0;n.xd=n.xd||{d:'',n:0};for(const k in NPN){n.lv[k]=n.lv[k]||1;n.xp[k]=n.xp[k]||0}return n}
function npHi(){let r=0;for(let i=1;i<REGIONS.length;i++)if(i===1?S.gate:S['gate'+i])r=i;for(let i=0;i<REGIONS.length;i++)if(S[REGIONS[i].bk])r=Math.max(r,Math.min(REGIONS.length-1,i+1));return r}
function npU(){const R=REGIONS[npHi()]||REG;const sp=(R.spawns||[]).map(s=>s.t||s.type||s[0]).filter(t=>FOES[t]&&!FOES[t].boss);const F=FOES[sp[0]];
 return F&&F.gold?Math.max(2,(F.gold[0]+F.gold[1])/2):2}
const npP=k=>Math.max(1,Math.round(k*npU()));
const npNeed=lv=>40+lv*30;
function npGain(k,x){const n=npS();if(n.lv[k]>=NP_MAXLV)return;n.xp[k]+=Math.max(1,Math.round(x));let up=0;while(n.lv[k]<NP_MAXLV&&n.xp[k]>=npNeed(n.lv[k])){n.xp[k]-=npNeed(n.lv[k]);n.lv[k]++;up=1}
 if(up){sfx('ting');ui.sys('<b>'+NPN[k]+' lên cấp '+n.lv[k]+'</b>',npPerk(k));npTitle()}}
function npPerk(k){const L=npS().lv[k];return{hd:'Mỗi lần hái được '+npHerbN()+' dược thảo. Cao luyện mạnh hơn '+Math.round(L*2)+'%.',na:'Món ăn kéo dài '+Math.round(npFoodDur()/60)+' phút.',gt:'Chở được '+npCap()+' kiện hàng.',cc:'Vùng câu rộng hơn, cá dễ bắt hơn.'}[k]}
function npTitle(){const n=npS();if(Object.keys(NPN).every(k=>n.lv[k]>=10)&&typeof grantTitle==='function'&&!S.titles.includes('bachnghe'))grantTitle('bachnghe')}
Object.assign(TITLES,{bachnghe:{n:'Bách Nghệ',d:'+6% máu, +6% sát thương (đạt cấp 10 cả bốn nghề phụ)',b:{hpP:.06,dmgP:.06}},
 phuho:{n:'Phú Hộ Hội Chợ',d:'+5% máu, +5% sát thương',b:{hpP:.05,dmgP:.05}}});
const npHerbN=()=>1+Math.floor(npS().lv.hd/5)+Math.floor((npS().tool.gio||0)/2);
const npFoodDur=()=>600+npS().lv.na*30;
const npCap=()=>4+npS().lv.gt*2+(npS().tool.xe||0)*3;
const npTier=()=>Math.min(HERB.length-1,Math.floor((REG.id||0)/4));
const npToolCost=k=>npP(150*Math.pow(1.8,npS().tool[k]||0));
function npPay(g){if(S.gold<g){sfx('nope');ui.sys('<b>Thiếu vàng</b>','Cần '+fmt(g)+' vàng, bạn có '+fmt(S.gold)+'.');return false}S.gold-=g;sfx('coin');return true}

// ----- hiệu ứng ăn uống -----
function npBuf(){const n=npS(),o={hp:0,atk:0,def:0,cdr:0,xp:0,gold:0};for(const s of [n.food,n.eli])if(s&&s.left>0)for(const k in s.b)o[k]+=s.b[k];return o}
const _deriveNP=derive;
derive=function(){const d=_deriveNP();if(!S||!S.np)return d;const b=npBuf();d.hp=Math.round(d.hp*(1+b.hp));d.atk=Math.round(d.atk*(1+b.atk));d.def=(d.def||0)+b.def;d.cdr=Math.min(.6,(d.cdr||0)+b.cdr);d.gold=(d.gold||0)+b.gold;return d};
const _gainXPNP=gainXP;gainXP=function(n){const b=S&&S.np?npBuf().xp:0;return _gainXPNP(n*(1+b))};
function npTickBuf(dt){const n=S.np;if(!n)return;let ch=0;for(const k of ['food','eli']){const s=n[k];if(s&&s.left>0){s.left-=dt;if(s.left<=0){n[k]=null;ch=1;ui.sys('<b>Hết tác dụng</b>',s.n+' đã tan hết.')}}}if(ch)refresh()}
function npBufTxt(b){const N={hp:'máu',atk:'sát thương',def:'phòng thủ',cdr:'giảm hồi chiêu',xp:'kinh nghiệm',gold:'vàng'};return Object.keys(b).map(k=>'+'+Math.round(b[k]*100)+'% '+N[k]).join(', ')}
const npSc=(b,m)=>{const o={};for(const k in b)o[k]=+(b[k]*m).toFixed(4);return o};

// ----- dược thảo mọc ngoài đồng -----
const _buildPropsNP=buildProps;
buildProps=function(){const r=_buildPropsNP.apply(this,arguments);try{if(typeof VEND==='number'&&ARENA&&ARENA[0]-VEND>900&&!G?.inst){const t=npTier();let sd=(REG.id+1)*977;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
 for(let i=0;i<7;i++)PROPS.push({t:'np_h',mid:1,x:VEND+260+rn()*(ARENA[0]-VEND-560),y:TOP+24+rn()*(BOT-TOP-48),tier:t,got:0})}}catch(e){}return r};
const _drawPropNP=drawProp;
drawProp=function(c,p,t,night){if(p.t!=='np_h')return _drawPropNP(c,p,t,night);c.save();c.translate(p.x,p.y);const col=HERB_C[p.tier]||'#9fe8b0';
 if(p.got>0){c.fillStyle='#3a5a2e';c.beginPath();c.ellipse(0,0,10,4,0,0,7);c.fill();c.restore();return}
 c.globalAlpha=.35+.15*Math.sin(t*3+p.x);c.fillStyle=col;c.beginPath();c.ellipse(0,0,22,8,0,0,7);c.fill();c.globalAlpha=1;
 c.strokeStyle=OL;c.lineWidth=2;for(let i=-2;i<=2;i++){const a=i*.35+Math.sin(t*2+i)*.06;c.fillStyle=i%2?'#4a9a4a':'#5fb85a';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(Math.sin(a)*14,-14,Math.sin(a)*20,-26);c.quadraticCurveTo(Math.sin(a)*6,-12,0,0);c.fill();c.stroke()}
 for(let i=0;i<3;i++){const x=(i-1)*9,y=-24-(i%2)*6;c.fillStyle=col;c.beginPath();c.arc(x,y,4.5,0,7);c.fill();c.stroke()}
 c.globalCompositeOperation='lighter';c.fillStyle=col;c.globalAlpha=.5+.4*Math.sin(t*4+p.y);c.beginPath();c.arc(0,-30-Math.sin(t*2+p.x)*4,2.5,0,7);c.fill();c.restore()};
const _updateNP=update;
update=function(rdt){_updateNP(rdt);if(!S||!G||!P)return;npTickBuf(rdt);if(P.dead)return;
 for(const p of PROPS){if(p.t!=='np_h')continue;if(p.got>0){p.got-=rdt;continue}if(Math.abs(p.x-P.x)<40&&Math.abs(p.y-P.y)<30){const n=npS(),k=npHerbN();n.h[p.tier]=(n.h[p.tier]||0)+k;p.got=90;
  sfx('coin');num(p.x,p.y-60,'+'+k+' '+HERB[p.tier],'heal');for(let i=0;i<8;i++)part({x:p.x,y:p.y,z:-20,vx:rand(-60,60),vy:rand(-20,20),vz:rand(-160,-60),g:300,d:.7,s:3,col:HERB_C[p.tier],add:1});npGain('hd',6+p.tier*2)}}};

// ----- giá giao thương: đổi mỗi 20 phút, mỗi vùng mỗi giá -----
const npBucket=()=>Math.floor(Date.now()/1200000);
function npPrice(r,gi){const x=Math.sin((r+1)*12.9898+(gi+1)*78.233+npBucket()*37.719)*43758.5453;const f=.6+.9*(x-Math.floor(x));return Math.max(1,Math.round(GOODS[gi][2]*npU()*f))}
const npCargoN=()=>Object.values(npS().cargo).reduce((a,c)=>a+(c.n||0),0);

// ----- bảng Nghề Phụ -----
let npTab='hd';
function npPanel(){const n=npS(),U=npU();const T=[['hd','🌿 Hái Dược'],['na','🍲 Nấu Ăn'],['gt','🐪 Giao Thương'],['cc','🎣 Câu Cá'],['hc','🎪 Hội Chợ']];
 let h=`<div class="cxt npt">${T.map(([k,l])=>`<button class="sbtn ${npTab===k?'on':''}" data-npt="${k}">${l}</button>`).join('')}</div>`;
 h+=`<div class="npbar"><span>💰 ${fmt(S.gold)} vàng</span>${['food','eli'].map(k=>{const s=n[k];return s&&s.left>0?`<span class="npbuf">${esc(s.n)}: ${npBufTxt(s.b)} · ${Math.ceil(s.left/60)} phút</span>`:''}).join('')}</div>`;
 const lvRow=k=>`<div class="nplv"><b>${NPN[k]} · cấp ${n.lv[k]}</b>${n.lv[k]<NP_MAXLV?`<div class="cxbar"><i style="width:${n.xp[k]/npNeed(n.lv[k])*100}%"></i></div><small>${n.xp[k]}/${npNeed(n.lv[k])}</small>`:'<small>Tối đa</small>'}<small class="npp">${npPerk(k)}</small></div>`;
 const tool=k=>{const L=n.tool[k]||0;return`<div class="nptool"><span>🔧 <b>${NP_TOOL[k][0]}</b> cấp ${L}/10 · ${NP_TOOL[k][1]}</span>${L<10?`<button class="sbtn" data-npup="${k}">Nâng cấp · ${fmt(npToolCost(k))} vàng</button>`:'<small>Tối đa</small>'}</div>`};
 if(npTab==='hd'){h+=lvRow('hd')+tool('gio');
  h+=`<p class="npd">Dược thảo mọc rải rác ngoài đồng của mọi vùng, phát sáng dưới chân. Đi ngang qua là tự hái, 90 giây sau mọc lại. Vùng càng cao, dược thảo càng quý.</p><div class="npg">`;
  HERB.forEach((nm,i)=>{const c=n.h[i]||0;if(!c&&i>npTier())return;h+=`<div class="npc"><i style="background:${HERB_C[i]}"></i><b>${nm}</b><small>Có ${c}</small>${c?`<button class="sbtn alt" data-npsellh="${i}">Bán 1 · ${fmt(npP(2*(1+i)))}</button>`:''}</div>`});
  h+='</div><h4>Luyện cao</h4><p class="npd">Dùng dược thảo quý nhất bạn có. Dược thảo càng quý, cao càng mạnh. Chỉ dùng được một loại cao cùng lúc, hiệu lực 10 phút.</p><div class="npg">';
  for(const k in ELIX){const E=ELIX[k],t=npBestH(E.h);const m=t<0?1:(1+.15*t)*(1+.02*n.lv.hd);
   h+=`<div class="npc"><b>${E.n}</b><small>${E.pot?E.d:npBufTxt(npSc(E.b,m))}</small><small>${E.h} dược thảo cùng loại${E.fee?' + '+fmt(npP(E.fee))+' vàng':''}</small><button class="sbtn" data-npel="${k}" ${t<0?'disabled':''}>${t<0?'Thiếu dược thảo':'Luyện ('+HERB[t]+')'}</button></div>`}
  h+='</div>'}
 else if(npTab==='na'){h+=lvRow('na')+tool('bep');
  h+='<h4>Nguyên liệu</h4><div class="npg">';for(const k in ING){const c=n.ing[k]||0;h+=`<div class="npc"><b>${ING[k]}</b><small>Có ${c}</small><div class="npbb"><button class="sbtn" data-npbuy="${k}" data-q="1">Mua 1 · ${fmt(npP(ING_P[k]))}</button><button class="sbtn alt" data-npbuy="${k}" data-q="5">Mua 5</button></div></div>`}
  h+='</div><h4>Nấu món</h4><p class="npd">Mỗi lần nấu là một lượt canh lửa: bấm đúng lúc kim chạy vào vùng xanh. Nấu càng khéo, món càng mạnh. Chỉ ăn được một món cùng lúc.</p><div class="npg">';
  for(const k in FOOD){const F=FOOD[k],ok=Object.keys(F.need).every(i=>(n.ing[i]||0)>=F.need[i]);
   h+=`<div class="npc"><b>${F.n}</b><small>${npBufTxt(F.b)}</small><small>${Object.keys(F.need).map(i=>F.need[i]+' '+ING[i]).join(', ')}</small><button class="sbtn" data-npcook="${k}" ${ok?'':'disabled'}>${ok?'Nấu':'Thiếu nguyên liệu'}</button></div>`}
  h+='</div>'}
 else if(npTab==='gt'){h+=lvRow('gt')+tool('xe');const r=REG.id;const cn=npCargoN(),cap=npCap();const left=1200-Math.floor(Date.now()/1000)%1200;
  h+=`<p class="npd">Mua hàng ở vùng này, chở sang vùng khác bán lại. Giá mỗi vùng mỗi khác, và đổi sau mỗi 20 phút (còn ${Math.floor(left/60)} phút). Bán lại hàng ở chính vùng vừa mua thì bị ép giá. Xe đang chở <b>${cn}/${cap}</b> kiện.</p>`;
  h+=`<table class="npt2"><tr><th>Hàng</th><th>Giá ở ${esc(npRegN(r))}</th><th>Đang chở</th><th></th></tr>`;
  GOODS.forEach(([id,nm],i)=>{const p=npPrice(r,i),c=n.cargo[id];const sp=c&&c.n?Math.round(p*(c.r===r?.85:1)):0;
   h+=`<tr><td><b>${nm}</b></td><td>${fmt(p)}</td><td>${c&&c.n?c.n+' (vốn '+fmt(Math.round(c.cost))+'/kiện)':'—'}</td><td><button class="sbtn" data-npg="${i}" data-a="b" ${cn>=cap?'disabled':''}>Mua 1</button>${c&&c.n?` <button class="sbtn alt" data-npg="${i}" data-a="s">Bán 1 · ${fmt(sp)}</button> <button class="sbtn alt" data-npg="${i}" data-a="sa">Bán hết</button>`:''}</td></tr>`});
  h+='</table><h4>Giá ở các vùng đã mở</h4><div class="npmap">';const hi=npHi();
  for(let k=0;k<=hi;k++){if(k===r)continue;const best=GOODS.map((g,i)=>[i,npPrice(k,i)/npPrice(r,i)]).sort((a,b)=>b[1]-a[1])[0];h+=`<small>${esc(npRegN(k))}: ${GOODS[best[0]][1]} ×${best[1].toFixed(2)}</small>`}
  h+='</div>'}
 else if(npTab==='cc'){h+=lvRow('cc')+tool('can');
  h+=`<p class="npd">Giữ nút (hoặc phím Cách) để nâng phao xanh, buông ra để phao chìm. Giữ con cá trong phao cho tới khi thanh bắt cá đầy. Cá dùng để nấu ăn hoặc bán.</p><div class="npbb"><button class="sbtn" data-npmg="fish">🎣 Thả câu</button><span>Cá đang có: <b>${n.ing.ca||0}</b></span>${n.ing.ca?`<button class="sbtn alt" data-npsellf="1">Bán 1 cá · ${fmt(npP(4))}</button>`:''}</div>`}
 else{const d=new Date().toDateString(),xd=n.xd.d===d?n.xd.n:0;
  h+=`<p class="npd">Mỗi trò mất phí vào cửa, chơi giỏi thì lời vàng và nhận <b>Xu Hội</b> (tối đa ${NP_XU_DAY} xu mỗi ngày, hôm nay đã nhận ${xd}). Bạn có <b>${n.xu} Xu Hội</b>.</p><div class="npg">`;
  h+=`<div class="npc"><b>🎯 Bắn Bia</b><small>20 giây, bấm trúng càng nhiều bia càng tốt. Bia vàng tính 3 điểm.</small><button class="sbtn" data-npmg="ban">Chơi · ${fmt(npP(NP_FEE.ban))} vàng</button></div>`;
  h+=`<div class="npc"><b>🃏 Lật Thẻ</b><small>Tìm đủ 8 cặp thẻ giống nhau, càng ít lượt càng nhiều thưởng.</small><button class="sbtn" data-npmg="the">Chơi · ${fmt(npP(NP_FEE.the))} vàng</button></div>`;
  h+='</div><h4>Đổi Xu Hội</h4><div class="npg">';
  for(const [k,c,nm] of NP_XUS)h+=`<div class="npc"><b>${nm}</b><small>${c} Xu Hội</small><button class="sbtn" data-npxu="${k}" ${n.xu<c||(k==='title'&&S.titles.includes('phuho'))?'disabled':''}>Đổi</button></div>`;
  h+='</div>'}
 return h}
const NP_XUS=[['pot',5,'3 Bình Máu'],['cry',20,'1 Tinh thể Cổng'],['seal',80,'1 Mảnh Ấn Hừng Đông'],['title',60,'Danh hiệu Phú Hộ Hội Chợ']];
const npRegN=i=>(typeof CX_REG!=='undefined'&&CX_REG[i])||(REGIONS[i]&&REGIONS[i].name)||'Vùng '+(i+1);
function npBestH(k){const n=npS();for(let i=HERB.length-1;i>=0;i--)if((n.h[i]||0)>=k)return i;return -1}
if(typeof EXTRA_P!=='undefined'){EXTRA_P.np=npPanel;const _xtNP=extraTabs;extraTabs=function(){return[..._xtNP(),['np','Nghề Phụ']]}}

$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-npt],[data-npup],[data-npsellh],[data-npel],[data-npbuy],[data-npcook],[data-npg],[data-npmg],[data-npsellf],[data-npxu]');if(!b||b.disabled)return;const n=npS(),D0=b.dataset;
 if(D0.npt){npTab=D0.npt;sfx('ui')}
 else if(D0.npup){const k=D0.npup;if((n.tool[k]||0)<10&&npPay(npToolCost(k))){n.tool[k]=(n.tool[k]||0)+1;ui.sys('<b>'+NP_TOOL[k][0]+' cấp '+n.tool[k]+'</b>',NP_TOOL[k][1]+'.')}}
 else if(D0.npsellh){const i=+D0.npsellh;if(n.h[i]>0){n.h[i]--;S.gold+=npP(2*(1+i));sfx('coin')}}
 else if(D0.npsellf){if(n.ing.ca>0){n.ing.ca--;S.gold+=npP(4);sfx('coin')}}
 else if(D0.npel){const E=ELIX[D0.npel],t=npBestH(E.h);if(t<0)return;if(E.fee&&!npPay(npP(E.fee)))return;n.h[t]-=E.h;npGain('hd',10+t*3);
  if(E.pot){S.pot+=E.pot;ui.sys('<b>Luyện xong</b>','+'+E.pot+' Bình Máu.')}else{const m=(1+.15*t)*(1+.02*n.lv.hd);n.eli={n:E.n,b:npSc(E.b,m),left:600};refresh();ui.sys('<b>'+E.n+'</b>',npBufTxt(n.eli.b)+' trong 10 phút.')}sfx('ting')}
 else if(D0.npbuy){const k=D0.npbuy,q=+D0.q;if(npPay(npP(ING_P[k])*q))n.ing[k]=(n.ing[k]||0)+q}
 else if(D0.npcook){const F=FOOD[D0.npcook];if(!Object.keys(F.need).every(i=>(n.ing[i]||0)>=F.need[i]))return;for(const i in F.need)n.ing[i]-=F.need[i];npMini('cook',{k:D0.npcook});return}
 else if(D0.npg){const i=+D0.npg,a=D0.a,[id,nm]=GOODS[i],r=REG.id,p=npPrice(r,i);const c=n.cargo[id]||(n.cargo[id]={n:0,cost:0,r});
  if(a==='b'){if(npCargoN()>=npCap()){sfx('nope');return}if(!npPay(p))return;c.cost=(c.cost*c.n+p)/(c.n+1);c.n++;c.r=r}
  else{const q=a==='sa'?c.n:1;if(!c.n)return;const sp=Math.round(p*(c.r===r?.85:1));const prof=(sp-c.cost)*q;S.gold+=sp*q;c.n-=q;sfx('coin');
   if(prof>0)npGain('gt',4+prof/npU()/3);callout((prof>=0?'Lời ':'Lỗ ')+fmt(Math.abs(Math.round(prof)))+' vàng',prof>=0?'#ffd24a':'#ff7a6a',P.x,P.y-150);if(!c.n)delete n.cargo[id]}}
 else if(D0.npmg){const g=D0.npmg;if(g!=='fish'&&!npPay(npP(NP_FEE[g])))return;npMini(g,{});return}
 else if(D0.npxu){const it=NP_XUS.find(x=>x[0]===D0.npxu);if(!it||n.xu<it[1])return;n.xu-=it[1];const k=it[0];
  if(k==='pot')S.pot+=3;else if(k==='cry'||k==='seal')S.mat[k]=(S.mat[k]||0)+1;else if(k==='title')grantTitle('phuho');sfx('ting');ui.sys('<b>Đổi Xu Hội</b>','Nhận '+it[2]+'.')}
 save();renderSys()});

// ================= TRÒ CHƠI NHỎ =================
let NPM=null;
function npMini(kind,o){const sw=$('#sysw');sw.hidden=true;mode='mini';let el=$('#npmg');if(!el){el=document.createElement('div');el.id='npmg';el.innerHTML='<div class="npmw"><canvas width="720" height="420"></canvas><div class="npmi"></div><div class="npmb"><button class="sbtn" data-npm="act">Giữ / Bấm</button><button class="sbtn alt" data-npm="quit">Bỏ cuộc</button></div></div>';document.body.appendChild(el);
 const cv=el.querySelector('canvas');const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*720,(e.clientY-r.top)/r.height*420]};
 cv.addEventListener('pointerdown',e=>{e.preventDefault();if(NPM)NPM.down(...pt(e))});window.addEventListener('pointerup',()=>{if(NPM&&NPM.up)NPM.up()});
 const ab=el.querySelector('[data-npm="act"]');ab.addEventListener('pointerdown',e=>{e.preventDefault();if(NPM)NPM.down(-1,-1)});
 el.querySelector('[data-npm="quit"]').addEventListener('click',()=>{if(NPM)NPM.end(0,1)});
 window.addEventListener('keydown',e=>{if(!NPM)return;if(e.code==='Space'||e.code==='KeyJ'||e.code==='Enter'){e.preventDefault();if(!e.repeat)NPM.down(-1,-1)}else if(e.code==='Escape')NPM.end(0,1)},true);
 window.addEventListener('keyup',e=>{if(NPM&&NPM.up&&(e.code==='Space'||e.code==='KeyJ'||e.code==='Enter'))NPM.up()},true)}
 el.hidden=false;const c=el.querySelector('canvas').getContext('2d');const info=el.querySelector('.npmi');const n=npS(),U=npU();
 let last=performance.now(),t=0,done=0;
 const M={kind,c,info,t:0,down(){},up:null,tick(){},
  end(score,quit){if(done)return;done=1;NPM=null;el.hidden=true;$('#sysw').hidden=false;mode='sys';npMiniEnd(kind,score,quit,o);save();renderSys()}};
 NPM=M;
 if(kind==='fish'){const L=n.lv.cc,tl=n.tool.can||0;const tier=npTier();Object.assign(M,{bar:40+L*2+tl*5,by:200,bv:0,fy:200,fv:0,ft:0,prog:30,hold:0,
  down(){M.hold=1},up(){M.hold=0},tick(dt){M.t+=dt;const sp=(1+tier*.12)*(1-tl*.03);M.ft-=dt;if(M.ft<=0){M.ft=rand(.4,1.2)/sp;M.fg=rand(20,380)}M.fv+=(M.fg-M.fy)*2.2*sp*dt;M.fv*=.92;M.fy=clamp(M.fy+M.fv*dt,10,390);
   M.bv+=(M.hold?-900:700)*dt;M.bv*=.96;M.by+=M.bv*dt;if(M.by<M.bar/2+10){M.by=M.bar/2+10;M.bv=0}if(M.by>410-M.bar/2){M.by=410-M.bar/2;M.bv=0}
   const inz=Math.abs(M.fy-M.by)<M.bar/2;M.prog=clamp(M.prog+(inz?22:-14)*dt,0,100);if(M.prog>=100)M.end(1);else if(M.prog<=0||M.t>30)M.end(0);
   {const sk=c.createLinearGradient(0,0,0,420);sk.addColorStop(0,'#f2a35e');sk.addColorStop(.45,'#7a5a9a');sk.addColorStop(.46,'#2a5a7a');sk.addColorStop(1,'#0e2a3c');c.fillStyle=sk;c.fillRect(0,0,720,420);c.fillStyle='#ffe0a0';c.beginPath();c.arc(560,150,34,0,7);c.fill();for(let i=0;i<7;i++){c.strokeStyle='rgba(255,230,180,.25)';c.lineWidth=2;c.beginPath();c.ellipse(560,215+i*22,60-i*6+Math.sin(M.t*2+i)*8,3,0,0,7);c.stroke()}for(let i=0;i<14;i++){const x=i<7?20+i*30:470+i*18;c.strokeStyle='#1e3a24';c.lineWidth=4;c.beginPath();c.moveTo(x,420);c.quadraticCurveTo(x+6+Math.sin(M.t+i)*6,330,x+Math.sin(M.t*1.3+i)*10,260+(i*37)%50);c.stroke()}}const g=c.createLinearGradient(0,0,0,420);g.addColorStop(0,'#2a7aa8');g.addColorStop(1,'#0a2a46');c.fillStyle=g;c.fillRect(300,0,90,420);
   c.fillStyle=inz?'rgba(120,255,150,.55)':'rgba(120,255,150,.3)';c.fillRect(304,M.by-M.bar/2,82,M.bar);c.strokeStyle='#bfffcf';c.lineWidth=2;c.strokeRect(304,M.by-M.bar/2,82,M.bar);
   c.save();c.translate(345,M.fy);c.fillStyle='#ffb84a';c.strokeStyle=OL;c.beginPath();c.ellipse(0,0,18,9,0,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(16,0);c.lineTo(28,-8);c.lineTo(28,8);c.closePath();c.fill();c.stroke();c.fillStyle='#111';c.beginPath();c.arc(-9,-2,2,0,7);c.fill();c.restore();
   c.fillStyle='#22323e';c.fillRect(410,10,22,400);c.fillStyle=M.prog>60?'#7dff9a':M.prog>30?'#ffd24a':'#ff7a6a';c.fillRect(412,410-M.prog*4,18,M.prog*4);
   info.textContent='Câu Cá · giữ nút để nâng phao · còn '+Math.max(0,Math.ceil(30-M.t))+' giây'}})}
 else if(kind==='cook'){const bl=n.tool.bep||0;Object.assign(M,{x:0,v:420+Math.random()*80,hits:[],zw:60+bl*4+n.lv.na*1.5,zx:rand(160,560),
  down(){if(M.hits.length>=3)return;const d=Math.abs(M.x-M.zx);const s=d<M.zw*.2?2:d<M.zw/2?1:0;M.hits.push(s);sfx(s===2?'ting':s?'coin':'nope');M.zx=rand(160,560);M.v*=1.12;if(M.hits.length>=3)setTimeout(()=>M.end(M.hits.reduce((a,b)=>a+b,0)),500)},
  tick(dt){M.t+=dt;M.x+=M.v*dt;if(M.x>680||M.x<40){M.v=-M.v;M.x=clamp(M.x,40,680)}
   c.fillStyle='#2a1a14';c.fillRect(0,0,720,420);c.fillStyle='#4a2a1a';c.beginPath();c.ellipse(360,280,170,60,0,0,7);c.fill();c.fillStyle='#1a1210';c.beginPath();c.ellipse(360,270,150,46,0,0,7);c.fill();
   for(let i=0;i<9;i++){c.fillStyle=`rgba(255,${120+i*12},40,${.5+.3*Math.sin(M.t*8+i)})`;c.beginPath();c.ellipse(230+i*32,360,10,22+8*Math.sin(M.t*9+i*2),0,0,7);c.fill()}
   for(let i=0;i<6;i++){c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.arc(300+i*24+Math.sin(M.t*2+i)*10,200-((M.t*40+i*30)%120),8,0,7);c.fill()}
   c.fillStyle='#333';c.fillRect(40,80,640,30);c.fillStyle='#5aa85a';c.fillRect(M.zx-M.zw/2,80,M.zw,30);c.fillStyle='#9fff8f';c.fillRect(M.zx-M.zw*.2,80,M.zw*.4,30);
   c.fillStyle='#fff';c.fillRect(M.x-3,70,6,50);M.hits.forEach((s,i)=>{c.fillStyle=['#ff6a5a','#ffd24a','#7dff9a'][s];c.beginPath();c.arc(320+i*40,150,12,0,7);c.fill()});
   info.textContent='Nấu '+FOOD[o.k].n+' · bấm khi kim nằm trong vùng xanh (3 lần) · '+M.hits.length+'/3'}})}
 else if(kind==='ban'){Object.assign(M,{tg:[],sc:0,sp:0,
  down(x,y){if(x<0)return;for(let i=M.tg.length-1;i>=0;i--){const g=M.tg[i];if(Math.hypot(x-g.x,y-g.y)<g.r){M.sc+=g.gold?3:1;M.tg.splice(i,1);sfx(g.gold?'ting':'hit');return}}M.sc=Math.max(0,M.sc-1);sfx('nope')},
  tick(dt){M.t+=dt;M.sp-=dt;if(M.sp<=0){M.sp=.45-Math.min(.25,M.t*.01);M.tg.push({x:rand(50,670),y:rand(60,380),r:34,life:1.6,gold:Math.random()<.15})}
   for(const g of M.tg){g.life-=dt;g.r=Math.max(10,34*g.life/1.6+8)}M.tg=M.tg.filter(g=>g.life>0);if(M.t>=20)M.end(M.sc);
   c.fillStyle='#1e2a1a';c.fillRect(0,0,720,420);for(const g of M.tg){for(let k=3;k>0;k--){c.fillStyle=k%2?(g.gold?'#ffd24a':'#ff5a4a'):'#fff';c.beginPath();c.arc(g.x,g.y,g.r*k/3,0,7);c.fill()}}
   info.textContent='Bắn Bia · '+M.sc+' điểm · còn '+Math.max(0,Math.ceil(20-M.t))+' giây'}})}
 else if(kind==='the'){const S8=['☀','☾','✿','♦','♥','♣','★','⚔'];const d=[...S8,...S8].sort(()=>Math.random()-.5).map(s=>({s,o:0,m:0}));Object.assign(M,{d,mv:0,sel:[],lock:0,
  down(x,y){if(x<0||M.lock>0)return;const i=Math.floor((x-120)/122),j=Math.floor((y-20)/98);if(i<0||i>3||j<0||j>3)return;const k=j*4+i,cd=M.d[k];if(cd.o||cd.m)return;cd.o=1;sfx('ui');M.sel.push(k);
   if(M.sel.length===2){M.mv++;const [a,b]=M.sel.map(q=>M.d[q]);if(a.s===b.s){a.m=b.m=1;M.sel=[];sfx('ting');if(M.d.every(q=>q.m))setTimeout(()=>M.end(M.mv),400)}else{M.lock=.7}}},
  tick(dt){M.t+=dt;if(M.lock>0){M.lock-=dt;if(M.lock<=0){for(const q of M.sel)M.d[q].o=0;M.sel=[]}}if(M.t>90)M.end(99);
   c.fillStyle='#1c1630';c.fillRect(0,0,720,420);M.d.forEach((q,k)=>{const x=120+(k%4)*122,y=20+Math.floor(k/4)*98;c.fillStyle=q.m?'#3a7a4a':q.o?'#f4e8c8':'#5a4a9a';c.fillRect(x+6,y+6,110,86);c.strokeStyle='#ffd24a';c.lineWidth=2;c.strokeRect(x+6,y+6,110,86);
    if(q.o||q.m){c.fillStyle=q.m?'#e8ffe8':'#3a2a5a';c.font='bold 44px serif';c.textAlign='center';c.textBaseline='middle';c.fillText(q.s,x+61,y+50)}});
   info.textContent='Lật Thẻ · '+M.mv+' lượt · còn '+Math.max(0,Math.ceil(90-M.t))+' giây'}})}
 const run=now=>{if(NPM!==M)return;const dt=Math.min(.05,(now-last)/1000);last=now;try{M.tick(dt)}catch(e){console.error(e);M.end(0,1)}requestAnimationFrame(run)};requestAnimationFrame(run)}
function npXu(k){const n=npS(),d=new Date().toDateString();if(n.xd.d!==d)n.xd={d,n:0};const g=Math.max(0,Math.min(k,NP_XU_DAY-n.xd.n));n.xd.n+=g;n.xu+=g;return g}
function npMiniEnd(kind,sc,quit,o){const n=npS(),U=npU();
 if(kind==='fish'){if(sc){const k=1+(Math.random()<n.lv.cc*.02?1:0);n.ing.ca=(n.ing.ca||0)+k;npGain('cc',10+npTier()*2);ui.sys('<b>Câu được cá!</b>','+'+k+' Cá Tươi.')}else if(!quit)ui.sys('<b>Cá sổng mất</b>','Thử lại nhé.');return}
 if(kind==='cook'){const F=FOOD[o.k];if(quit)sc=0;const q=sc>=6?[1.5,'Tuyệt Hảo']:sc>=4?[1.2,'Ngon']:sc>=2?[1,'Vừa Ăn']:[.8,'Hơi Khét'];const m=q[0]*(1+.04*(n.tool.bep||0));
  n.food={n:F.n+' ('+q[1]+')',b:npSc(F.b,m),left:npFoodDur()};npGain('na',8+sc*3);refresh();ui.sys('<b>'+F.n+' · '+q[1]+'</b>',npBufTxt(n.food.b)+' trong '+Math.round(npFoodDur()/60)+' phút.');return}
 if(quit){ui.sys('<b>Hội Chợ</b>','Bạn đã bỏ cuộc.');return}
 let g=0,x=0;if(kind==='ban'){g=Math.round(sc*.9*U);x=Math.floor(sc/8)}else if(kind==='the'){const r=sc<=10?[60,4]:sc<=13?[40,3]:sc<=17?[25,2]:sc<=22?[12,1]:[0,0];g=Math.round(r[0]*U);x=r[1]}
 S.gold+=g;const gx=npXu(x);sfx(g?'coin':'nope');ui.sys('<b>Hội Chợ · '+(kind==='ban'?sc+' điểm':sc+' lượt')+'</b>','Nhận '+fmt(g)+' vàng'+(gx?' và '+gx+' Xu Hội':x?' (đã đủ Xu Hội hôm nay)':'')+'.')}

{const st=document.createElement('style');st.textContent=`
.npt{flex-wrap:wrap}.npbar{display:flex;gap:8px;flex-wrap:wrap;margin:2px 0 8px;color:#ffd24a;font-weight:700}.npbuf{color:#8fe3a8;font-weight:600;font-size:12px;background:#8fe3a812;border:1px solid #8fe3a840;border-radius:8px;padding:1px 6px}
.nplv{display:grid;grid-template-columns:auto 1fr auto;gap:4px 10px;align-items:center;margin:4px 0}.nplv .npp{grid-column:1/-1;color:#9fc7e0}
.nptool{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin:6px 0;padding:6px 8px;border:1px solid #ffb13d33;border-radius:8px;background:#ffb13d0a;font-size:13px}
.npd{color:#b8cfe0;font-size:13px;margin:6px 0}.npg{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px;margin:4px 0 10px}
.npc{background:#ffffff0d;border:1px solid #5fe3ff33;border-radius:10px;padding:7px;display:flex;flex-direction:column;gap:3px}.npc b{color:#e8f6ff;font-size:13px}.npc small{color:#9fb8cc;font-size:12px}
.npc i{width:14px;height:14px;border-radius:50%;display:inline-block;box-shadow:0 0 8px currentColor}.npbb{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.sbtn[disabled]{opacity:.45}
.npt2{width:100%;border-collapse:collapse;font-size:13px}.npt2 th,.npt2 td{padding:4px 6px;border-bottom:1px solid #ffffff14;text-align:left}.npmap{display:flex;flex-wrap:wrap;gap:4px 14px;color:#9fc7e0}
#npmg{position:fixed;inset:0;background:#000a;z-index:60;display:flex;align-items:center;justify-content:center}#npmg[hidden]{display:none}
.npmw{background:#141022;border:2px solid #ffb13d;border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:8px;max-width:96vw}
.npmw canvas{width:min(720px,92vw);aspect-ratio:720/420;border-radius:8px;touch-action:none}.npmi{color:#ffe8b0;font-weight:700;text-align:center}.npmb{display:flex;gap:10px;justify-content:center}.npmb .sbtn{padding:10px 22px;font-size:16px}`;document.head.appendChild(st)}
