'use strict';
// ================= GIAI ĐOẠN 2: nhiệm vụ hằng ngày =================
const dayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const ZORDER=['reef','kelp','cave','wreck','jelly','abyss'];
// 3 nhiệm vụ mỗi ngày, cùng ngày thì như nhau; độ khó và thưởng theo số vùng đã mở
function daily(){const k=dayKey();if(S.daily&&S.daily.d===k)return S.daily;
 let s=strSeed('day'+k);const r=()=>(s=(s*1103515245+12345)>>>0,s/4294967296),pick=a=>a[Math.floor(r()*a.length)];
 const zs=ZORDER.filter(zoneOpen),tier=zs.length,sz=eqv('net').sz;
 const pool=CREK.filter(q=>{const C=CREA[q];return zs.includes(zoneOf(q))&&!C.big&&!C.rare&&!C.night&&C.sz<=sz});
 const a=pick(pool),z=zoneOf(a),na=CREA[a].ai==='school'?4:CREA[a].price>300?1:2;
 const m=[{id:'d1',t:'catch',k:a,n:na,r:200+120*tier,n0:'Bắt '+na+' '+CREA[a].n},
  {id:'d2',t:'scan',k:'any',n:2+Math.floor(r()*3),r:150+100*tier},
  r()<.5?{id:'d3',t:'sell',n:600*tier*tier,r:250+120*tier}:{id:'d3',t:'treasure',k:'chest',n:2,r:250+140*tier,n0:'Mở 2 rương kho báu'}];
 m[1].n0='Quét '+m[1].n+' lần bất kỳ';if(m[2].t==='sell')m[2].n0='Bán hàng được '+fmt(m[2].n)+' vàng';
 for(const q of m){q.p=0}S.daily={d:k,m,b:0};return S.daily}
function dailyAdd(t,k,n){if(!S||!W)return;const D0=daily();
 for(const M of D0.m){if(M.done||M.t!==t)continue;if(M.k&&M.k!=='any'&&M.k!==k)continue;if(t==='scan'&&k==='all')continue;
  M.p+=n;if(M.p>=M.n){M.done=1;toast('Xong nhiệm vụ hôm nay: '+M.n0,'lv')}}}
function dailyClaim(id){const D0=daily(),M=D0.m.find(q=>q.id===id);if(!M||!M.done||M.claimed)return;M.claimed=1;S.money+=M.r;gainXp(M.r/5|0);sfx('coin');
 if(D0.m.every(q=>q.claimed)&&!D0.b){D0.b=1;const bo=Math.round(D0.m.reduce((a,q)=>a+q.r,0)*.5);S.money+=bo;S.streak=(S.lastDay===dayKeyPrev()?(S.streak||0):0)+1;S.lastDay=D0.d;toast('Xong cả 3 nhiệm vụ hôm nay! Thưởng thêm '+fmt(bo)+' vàng. Chuỗi '+S.streak+' ngày.','lv')}
 else toast('Nhận '+fmt(M.r)+' vàng.','lv');save()}
const dayKeyPrev=()=>{const d=new Date(Date.now()-864e5);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function dailyRows(){const D0=daily(),sea=CREK.find(q=>CREA[q].season===seasonNow()),C=CREA[sea];
 const rows=D0.m.map(M=>{const n=Math.min(M.p,M.n),f=n/M.n;return`<div class="ms ${M.claimed?'dn':''}"><img class="ic" src="${missIcon(M)}" alt=""><div class="mt"><span>${esc(M.n0)}</span><div class="pg"><div style="width:${f*100}%"></div></div></div><em><img class="hi" src="${uiIconURL('coin')}" alt="">${fmt(M.r)}</em>${M.claimed?'<b class="stamp">XONG</b>':M.done?`<button class="b" data-dclaim="${M.id}" ${atBase()?'':'disabled'}>Nhận</button>`:`<span class="dim">${M.t==='sell'?fmt(n):n}/${M.t==='sell'?fmt(M.n):M.n}</span>`}</div>`}).join('');
 const cd=cdx(sea);return`<div class="grid g2">${rows}<div class="ms sea"><img class="ic" src="${iconURL(sea)}" alt=""><div class="mt"><span>Cá hiếm mùa ${SEASONS[seasonNow()]}: <b>${cd.seen?C.n:'???'}</b></span><span class="dim">${ZONES[zoneOf(sea)].n}, ${C.d[0]}–${C.d[1]} m</span></div><em>${cd.caught?'<b class="stamp">ĐÃ BẮT</b>':''}</em></div></div><p class="dim">Xong cả 3: thưởng thêm 50%.${S.streak?' Chuỗi '+S.streak+' ngày.':''}${atBase()?'':' Về căn cứ để nhận thưởng.'}</p>`}

// ================= GIAI ĐOẠN 2: 8 mảnh nhật ký và tín hiệu dưới đáy Vực Thẳm =================
// Nhật ký của kỹ sư Lâm Hải Đăng, trạm thủy âm Hòn Mây, mất tích năm 1996.
const LOGS=[
 {id:1,z:'reef',t:'Ngày 3/4/1996. Máy thủy âm ở trạm Hòn Mây bắt được một tiếng lạ: ba nhịp dài, một nhịp ngắn, lặp lại mỗi 40 giây. Không phải cá voi, không phải tàu.'},
 {id:2,z:'kelp',t:'Tiếng ấy rõ hơn khi tôi lặn qua rừng tảo. Đàn cá dìa quay đầu cùng lúc mỗi khi nhịp ngắn vang lên. Chúng nghe thấy nó trước tôi.'},
 {id:3,z:'cave',t:'Trong hang, tiếng dội lại từ vách đá như có ai gõ cửa. Tôi đánh dấu bằng phấn trắng: luôn đi về phía tây, luôn đi xuống.'},
 {id:4,z:'cave',t:'Mất một bình oxy vì ham đi sâu. Nhớ lời mẹ dặn: biển không vội, chỉ người vội. Lần sau phải mang bình lớn hơn.'},
 {id:5,z:'wreck',t:'Con tàu này chìm năm 1962. Sổ thuyền trưởng ghi: "đêm trước khi chìm, la bàn quay tròn theo một tiếng hát dưới đáy". Vậy là tín hiệu đã có từ lâu.'},
 {id:6,z:'wreck',t:'Tìm thấy máy ghi âm của thuyền trưởng, băng vẫn còn. Cùng một nhịp: ba dài, một ngắn. Ba mươi năm không đổi.'},
 {id:7,z:'jelly',t:'Rừng sứa sáng lên theo nhịp tín hiệu. Tôi tắt đèn và thấy cả vùng nước nhấp nháy như một trái tim. Nguồn phát ở ngay dưới vực.'},
 {id:8,z:'abyss',t:'Nếu ai đọc được trang này: tôi đã xuống tới đáy. Nó không phải máy móc. Hãy mang máy ghi của tôi tới tảng đá sáng dưới đáy vực, và lắng nghe.'}];
// độ sâu tối đa đặt ống nhật ký, vừa sức thiết bị cần để mở vùng đó
const LOGMAX={reef:18,kelp:33,cave:45,wreck:48,jelly:62,abyss:140};
const END_TXT=['Tảng đá rỗng như một chiếc vỏ ốc khổng lồ. Mọi âm thanh của biển chảy vào đó rồi vọng ngược lên: sóng, gió, tiếng cá, tiếng tàu.',
 'Ba nhịp dài, một nhịp ngắn. Đó là thủy triều. Biển đang thở, và tảng đá chỉ kể lại.',
 'Băng cuối của Hải Đăng: "Tôi đã nghe đủ. Giờ đến lượt bạn mang tiếng biển lên kể cho người trên bờ."'];
// vị trí: chọn ô nước có nền đá bên dưới, cố định theo hạt giống thế giới (mọi người trong phòng thấy giống nhau)
function p2Place(){W.logs=[];W.sig=null;const L=LOGS.filter(l=>l.z===W.zone);const free=(x,y)=>!SOLID[W.at(x,y)]&&!SOLID[W.at(x,y-1)]&&SOLID[W.at(x,y+1)];
 const r=rng(W.seed^0x5a17);const y0=WL+4,y1=W.h-3;
 for(const l of L){for(let k=0;k<4000;k++){const x=Math.floor(W.w*(.25+.7*r())),y=y0+Math.floor((y1-y0)*r());if(!free(x,y))continue;if(W.logs.some(o=>Math.abs(o.x/T-x)<30))continue;
  if(depthM(y*T)>LOGMAX[W.zone]||depthM(y*T)<(W.zone==='abyss'?90:6))continue;W.logs.push({id:l.id,x:x*T+8,y:y*T+10});break}}
 if(W.zone==='abyss'){let best=null;for(let x=Math.floor(W.w*.4);x<W.w-4;x++)for(let y=W.h-3;y>WL;y--)if(free(x,y)){if(!best||y>best.y)best={x,y};break}
  if(best)W.sig={x:best.x*T+8,y:best.y*T+4}}}
let _sigT=0,_sigMsg=0;
let _murkW=0;
function p2Tick(dt){if(!W||!D||G.title)return;const mk=murk();G.murk=Math.max(0,mk);if(mk===-1&&!_murkW&&!G.hall){_murkW=1;toast('Nước sắp đục, tầm nhìn sẽ giảm.')}else if(mk!==-1)_murkW=0;
 if(G.hall||D.state==='down')return;S.logs=S.logs||[];
 if(W.logs)for(const o of W.logs){if(S.logs.includes(o.id))continue;if(Math.hypot(o.x-D.x,o.y-D.y)<16){S.logs.push(o.id);G.logSel=o.id;sfx('lv');gainXp(80);save();ui.open('log')}}
 if(W.sig){const d=Math.hypot(W.sig.x-D.x,W.sig.y-D.y);_sigT-=dt;if(d<420&&_sigT<=0){_sigT=8;sigBeep(1-d/420)}
  if(d<26){if(S.logs.length>=LOGS.length&&!S.ending){S.ending=1;S.money+=20000;gainXp(2000);save();ui.open('end')}else if(S.logs.length<LOGS.length&&!_sigMsg){_sigMsg=1;toast('Tín hiệu lặp lại: ba dài, một ngắn. Cần ghép đủ nhật ký ('+S.logs.length+'/'+LOGS.length+').')}}else _sigMsg=0}}
function sigBeep(v){if(!AC||S.opt.mus===0)return;try{const t=AC.currentTime;[0,.7,1.4,2.1].forEach((o,i)=>{const os=AC.createOscillator(),g=AC.createGain();os.type='sine';os.frequency.value=i<3?196:294;
 const l=i<3?.55:.18;g.gain.setValueAtTime(.0001,t+o);g.gain.linearRampToValueAtTime(.09*v+.01,t+o+.05);g.gain.exponentialRampToValueAtTime(.0001,t+o+l);os.connect(g).connect(AC.destination);os.start(t+o);os.stop(t+o+l+.05)})}catch(e){}}
function logSprite(){return cache('logtube',()=>{const[o,x]=mkCv(12,6);P(x,1,1,10,4,'#6a4618');P(x,2,1,8,3,'#d8a850');P(x,2,1,8,1,'#f4d488');P(x,0,1,2,4,'#a8762a');P(x,10,1,2,4,'#a8762a');P(x,5,2,2,1,'#fff4d0');return o})}
function sigSprite(){return cache('sigstone',()=>{const[o,x]=mkCv(20,16);const c=['#163454','#1e4670','#3a8ab8','#7af0ff'];
 P(x,4,6,12,10,c[0]);P(x,2,9,16,7,c[0]);P(x,6,3,8,4,c[1]);P(x,5,7,10,7,c[1]);P(x,7,5,5,8,c[2]);P(x,9,4,2,9,c[3]);P(x,6,10,1,3,c[3]);P(x,13,8,1,4,c[3]);return o})}
function p2Draw(x){if(!W||G.hall)return;const cx=Math.round(G.cam.x-VW/2),cy=Math.round(G.cam.y-VH/2);
 if(G.murk>0){const sy=WL*T-cy;x.fillStyle=`rgba(200,190,140,${.35*G.murk})`;for(let i=0;i<70;i++){const px=((hash2(i,1,9)*VW*1.5+G.t*(4+hash2(i,2,9)*6)-cx*.3)%(VW+20)+VW+20)%(VW+20)-10,py=((hash2(i,3,9)*VH+Math.sin(G.t*.7+i)*6-cy*.3)%VH+VH)%VH;if(py>sy)x.fillRect(px|0,py|0,1,1)}}
 if(W.logs)for(const o of W.logs){if(S.logs&&S.logs.includes(o.id))continue;const X=o.x-cx,Y=o.y-cy+Math.round(Math.sin(G.t*2+o.id))|0;if(X<-20||X>VW+20||Y<-20||Y>VH+20)continue;
  x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.5+.3*Math.sin(G.t*4);x.drawImage(glowSprite(),X-16|0,Y-18|0);x.restore();x.drawImage(logSprite(),X-6|0,Y-3|0)}
 if(W.sig){const X=W.sig.x-cx,Y=W.sig.y-cy;if(X>-80&&X<VW+80&&Y>-80&&Y<VH+80){const ph=(G.t%8)/8;x.save();x.globalCompositeOperation='lighter';
   for(const k of[0,.33,.66]){const f=(ph+k)%1;x.strokeStyle=`rgba(122,240,255,${(1-f)*.5})`;x.lineWidth=1;x.beginPath();x.arc(X,Y-6,6+f*60,0,7);x.stroke()}
   x.globalAlpha=.7+.3*Math.sin(G.t*3);x.drawImage(glowSprite(),X-16,Y-24);x.restore();x.drawImage(sigSprite(),X-10|0,Y-14|0)}}}
function p2Light(DX,cx,cy){if(W.logs)for(const o of W.logs)if(!(S.logs&&S.logs.includes(o.id))){const L=lightSprite(20);DX.drawImage(L,o.x-cx-20,o.y-cy-20)}if(W.sig){const L=lightSprite(70);DX.drawImage(L,W.sig.x-cx-70,W.sig.y-cy-76)}}
PANELS.log=()=>{const l=LOGS.find(q=>q.id===G.logSel)||LOGS[0];return['Nhật ký Hải Đăng '+l.id+'/'+LOGS.length,`<div class="logp"><img class="ic" src="${cache('logurl',()=>{const s=logSprite(),[c,x]=mkCv(24,12);x.imageSmoothingEnabled=false;x.drawImage(s,0,0,24,12);return c.toDataURL()})}" alt=""><p>${esc(l.t)}</p></div><p class="dim">Đã có ${(S.logs||[]).length}/${LOGS.length} mảnh. Xem lại trong Sổ tay.</p>`,null]};
PANELS.end=()=>['Tín hiệu dưới đáy vực',`<div class="logp end">${END_TXT.map(t=>`<p>${esc(t)}</p>`).join('')}</div><p class="dim">Nhận 20.000 vàng và danh hiệu Người nghe biển. Bạn vẫn có thể lặn tiếp.</p>`,null];
function logRows(){const got=S.logs||[],sel=G.logSel&&got.includes(G.logSel)?G.logSel:got[got.length-1];
 const b=LOGS.map(l=>`<button class="b sm ${got.includes(l.id)?(l.id===sel?'':'alt'):'alt lk'}" ${got.includes(l.id)?`data-logsel="${l.id}"`:'disabled'}>${l.id}</button>`).join('');
 const l=LOGS.find(q=>q.id===sel);return`<div class="row zt">${b}</div><div class="logp">${l?`<p>${esc(l.t)}</p>`:'<p class="dim">Chưa có mảnh nào. Ống đồng phát sáng nằm rải rác ở các vùng biển.</p>'}</div><p class="dim">${got.length}/${LOGS.length} mảnh${S.ending?' · Đã nghe tín hiệu':''}${!l?'':' · Mảnh còn thiếu: '+[...new Set(LOGS.filter(q=>!got.includes(q.id)).map(q=>ZONES[q.z].n))].join(', ')}</p>`}
