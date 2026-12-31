'use strict';
// ================= GIAO DIỆN: HUD, bảng Căn cứ / Túi / Phòng (không cuộn trên điện thoại ngang) =================
const ui={k:null,tab:0,open(k,t=0){this.k=k;this.tab=t;$('#pn').style.display='flex';sfx('ui');this.draw()},close(){this.k=null;$('#pn').style.display='none'},
 draw(){if(!this.k)return;const f=PANELS[this.k];if(!f)return;const[tt,body,tabs]=f(this.tab);
  $('#pn').innerHTML=`<div class="box"><div class="hd ${tabs&&tabs.length>5?'many':''}"><b>${tt}</b>${tabs?`<div class="tabs">${tabs.map((t,i)=>`<button data-tab="${i}" class="${i===this.tab?'on':''}">${t}</button>`).join('')}</div>`:''}<button class="x" data-close>Đóng</button></div><div class="bd">${body}</div></div>`;chartPaint()}};
const diverURL=(i,lk)=>cache('dvu'+i+'_'+(lk|0),()=>{const s=diverFrame(i,0,1,'idle',0,'net',0,lk|0),[c,x]=mkCv(s.width,s.height);x.drawImage(s,0,0);return c.toDataURL()});
const ic=(id,c='')=>`<img class="ic ${c}" src="${iconURL(id)}" alt="">`;
const PANELS={};
// ô túi đồ 32x32 có số lượng, giá dưới ô
function slots(list,showPrice){const n=Math.max(10,Math.ceil(list.length/10)*10);let h='';for(let i=0;i<n;i++){const b=list[i];
 h+=b?`<div class="sl" title="${esc(itemInfo(b.k).n)}">${ic(b.k)}<i>${b.n}</i>${showPrice?`<em>${fmt(priceOf(b.k)*b.n)}</em>`:''}</div>`:'<div class="sl e"></div>'}return`<div class="slots">${h}</div>`}
function sellRows(){if(!D.bag.length)return slots([],0)+'<p class="dim">Túi trống. Lặn xuống bắt sinh vật, tìm kho báu rồi quay về bán.</p>';let tot=0;D.bag.forEach(b=>tot+=priceOf(b.k)*b.n);
 return slots(D.bag,1)+`<div class="row"><img class="hi" src="${uiIconURL('coin')}" alt=""><span>Tổng <b class="gd">${fmt(tot)}</b>${netOn()&&NT.mode==='deu'&&netMates()?' · chia đều '+(netMates()+1)+' người':''}</span><button class="b" data-sell style="margin-left:auto">Bán hết</button></div>`}
function upRows(){return`<div class="ucs">${EQK.map(k=>{const E=EQUIP[k],l=S.eq[k],L=E.lv,cur=L[l],nx=L[l+1];
 const perk=nx?(k==='suit'?'Đèn sáng hơn':k==='net'&&nx.sz>cur.sz?'Lưới lớn hơn':''):'';
 return`<div class="uc ${nx?'':'mx'}"><img class="ui" src="${uiIconURL(k)}" alt=""><b>${E.n}</b><span class="dots">${L.map((_,i)=>`<i class="${i<=l?'on':''}"></i>`).join('')}</span><span class="uv"><b>${cur.v}</b>${nx?`<i>${nx.v}</i>`:''}</span><span class="dim">${E.u}${perk?'<br>'+perk:''}</span>${nx?`<button class="b" data-up="${k}" ${S.money>=nx.p?'':'disabled'}><img class="hi" src="${uiIconURL('coin')}" alt="">${fmt(nx.p)}</button>`:'<span class="stamp">TỐI ĐA</span>'}</div>`}).join('')}</div>`}
function missIcon(M){if(M.k==='any')return uiIconURL('scan');if(M.t==='catch'||(M.t==='scan'&&M.k!=='all'))return iconURL(M.k);if(M.t==='tag')return iconURL(M.k);if(M.t==='sell')return uiIconURL('coin');if(M.t==='depth')return uiIconURL('gauge');if(M.t==='hatch')return uiIconURL('pry');if(M.t==='treasure')return M.k==='chest'?uiIconURL('open'):iconURL(typeof M.k==='string'?M.k:'ngoctrai');return uiIconURL('scan')}
function missRows(){const mz=G.msz||'day',zt=`<button class="b sm ${mz==='day'?'':'alt'}" data-msz="day">Hôm nay</button>`+['reef','kelp','cave','wreck','jelly','abyss'].map(z=>`<button class="b sm ${z===mz?'':'alt'}" data-msz="${z}">${ZSHORT[z]}</button>`).join('');if(mz==='day')return`<div class="row zt">${zt}</div>`+dailyRows();return`<div class="row zt">${zt}</div><div class="grid g2">${MISS.filter(M=>(M.z||'reef')===mz).map(M=>{const st=S.miss[M.id]||{p:0};const n=Math.min(st.p,M.n),f=n/M.n;
 return`<div class="ms ${st.claimed?'dn':''}"><img class="ic" src="${missIcon(M)}" alt=""><div class="mt"><span>${esc(M.n0)}</span><div class="pg"><div style="width:${f*100}%"></div></div></div><em><img class="hi" src="${uiIconURL('coin')}" alt="">${fmt(M.r)}</em>${st.claimed?'<b class="stamp">XONG</b>':st.done?`<button class="b" data-claim="${M.id}" ${atBase()?'':'disabled'}>Nhận</button>`:`<span class="dim">${M.t==='sell'?fmt(n):n}/${M.t==='sell'?fmt(M.n):M.n}</span>`}</div>`}).join('')}</div>${atBase()?'':'<p class="dim">Về căn cứ để nhận thưởng.</p>'}`}
function codexRows(){const cz=G.cxz||G.zone||'reef';if(cz==='log')return`<div class="row zt">${cxTabs(cz)}</div>`+logRows();const ks=CREK.filter(k=>zoneOf(k)===cz);const L=ks.map(k=>{const c=S.codex[k]||{},C=CREA[k];return`<div class="cx ${c.seen?'':'un'}" data-cx="${k}">${ic(k,c.seen?'':'sil')}<span>${c.seen?esc(C.n):'???'}</span><em>${[0,1,2].map(i=>`<i class="${i<(c.scan||0)?'on':''}"></i>`).join('')}${c.caught?' ×'+c.caught:''}${c.tag?`<img class="hi" src="${uiIconURL('star')}" alt="">`:''}</em></div>`}).join('');
 const sel=G.cx&&CREA[G.cx],sc=sel&&(S.codex[G.cx]||{}).scan||0;const res=Object.values(S.codex).reduce((a,c)=>a+(c.scan||0),0);
 const zt=cxTabs(cz);
 return`<div class="row zt">${zt}</div><div class="grid ${ks.length>15?'g6':'g5'}">${L}</div><p class="dim">${sel?esc(CREA[G.cx].n)+': '+(sc>=3?esc(CREA[G.cx].tip):sc?'Giá bán '+fmt(CREA[G.cx].price)+' vàng · sống ở '+CREA[G.cx].d.join('–')+' m. Quét đủ 3 lần để biết thêm.':'Giữ nút Quét gần con vật để nghiên cứu.'):'Nghiên cứu '+res+'/'+CREK.length*3+' · Khám phá '+expPct()+'% · Sâu nhất '+S.best+' m'}</p>`}
const expPct=()=>W&&W.expTotal?Math.min(100,Math.round(W.expSet.size/W.expTotal*100)):0;
// ra khơi: chọn điểm lặn
const ZTH={reef:['#5fd0f0','#1a5e9c','cahe'],kelp:['#7ad8c8','#1a5a60','cangua'],cave:['#2a6a9a','#12304e','mucdom'],wreck:['#2a5a7a','#0e2a3e','cabop'],jelly:['#2a2a6a','#0a0a2a','sualua'],abyss:['#0c1a34','#020408','caanko']};
const zoneThumb=z=>cache('zth'+z,()=>{const[c,x]=mkCv(56,30),[a,b,k]=ZTH[z],g=x.createLinearGradient(0,0,0,30);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,56,30);
 if(z==='cave'){for(let i=0;i<56;i++){const hh=3+((hash2(i,3,9)*5)|0);P(x,i,0,1,hh,RAMP.rock[3]);if(i%9===4)for(let k=0;k<6;k++)P(x,i,hh+k,1,1,RAMP.rock[2])}for(let i=0;i<56;i++)P(x,i,28+((hash2(i,4,9)*3)|0),1,6,RAMP.rock[3]);const cs=crysSprite(1);x.drawImage(cs,6,30-cs.height);const cs2=crysSprite(0);x.drawImage(cs2,40,31-cs2.height)}
 if(z==='wreck'){for(let i=0;i<56;i++)P(x,i,27+((hash2(i,5,9)*2)|0),1,6,RAMP.sand[2]);x.fillStyle=RAMP.wood[3];x.beginPath();x.moveTo(4,26);x.lineTo(50,22);x.lineTo(48,29);x.lineTo(8,30);x.fill();P(x,30,6,2,17,RAMP.wood[3]);P(x,24,9,12,1,RAMP.wood[3]);for(let i=10;i<46;i+=5)P(x,i,25,2,2,RAMP.wood[1])}
 if(z==='jelly'){for(const[px,tp]of[[8,14],[48,10]])for(let y=tp;y<30;y++)P(x,px-1-(y>24?1:0),y,3+(y>24?2:0),1,RAMP.rock[3]);for(let i=0;i<7;i++){const X=(hash2(i,1,5)*50|0)+3,Y=(hash2(i,2,5)*22|0)+3;P(x,X,Y,3,2,i%2?'#ffb080':'#b8d8ff');P(x,X,Y+2,1,2,'rgba(255,255,255,.5)');P(x,X+2,Y+2,1,2,'rgba(255,255,255,.5)')}}
 if(z==='kelp')for(const kx of[8,20,44])for(let y=30;y>2;y-=4){P(x,kx+Math.round(Math.sin(y*.3+kx)),y-4,1,4,RAMP.kelp[2]);if(y%8===2)P(x,kx+1,y-3,3,1,RAMP.kelp[1])}
 if(z==='reef'){const s=coralSprite(1,2);x.drawImage(s,40-s.width/2|0,30-s.height|0)}if(z==='abyss')for(let i=0;i<9;i++)P(x,(hash2(i,1,3)*54)|0,(hash2(i,2,3)*28)|0,1,1,'#7af4ff');
 if(k){const s=creaSprite(k,0,'');x.drawImage(s,22-s.width/2|0,15-s.height/2|0)}for(let i=0;i<56;i+=2)P(x,i,0,2,1,'rgba(232,252,255,.5)');return c.toDataURL()});
const zoneOpen=z=>{const Z=ZONES[z];return!Z.soon&&(!Z.need||Object.entries(Z.need).every(([k,l])=>S.eq[k]>=l))};
const needTxt=Z=>Object.entries(Z.need||{}).map(([k,l])=>k==='suit'?'Bộ đồ '+EQUIP.suit.lv[l].v+' m':EQUIP[k].n+' cấp '+(l+1)).join(', ');
const ZPOS={reef:[13,30],kelp:[31,44],cave:[47,64],wreck:[63,40],jelly:[77,62],abyss:[89,84]};
function zoneRows(){const cli=netOn()&&!isHost(),sel=ZONES[G.zsel]?G.zsel:G.zone,Z=ZONES[sel],op=zoneOpen(sel),here=G.zone===sel;
 const mk=ZONEK.map(z=>{const[x,y]=ZPOS[z]||[50,50],o=zoneOpen(z);return`<button class="zm ${o?'':'lk'} ${z===sel?'sel':''} ${G.zone===z?'here':''}" data-zsel="${z}" style="left:${x}%;top:${y}%"><img src="${zoneThumb(z)}" alt="">${o?'':`<img class="zl" src="${uiIconURL('lock')}" alt="">`}<span>${ZONES[z].n}</span></button>`}).join('');
 const act=here?'<span class="dim">Bạn đang ở đây</span>':Z.soon?'<span class="dim">Sắp có</span>':!op?`<span class="dim"><img class="hi" src="${uiIconURL('lock')}" alt="">Cần ${needTxt(Z)}</span>`:`<button class="b" data-go-z="${sel}" ${cli?'disabled':''}>Ra khơi</button>`;
 return`<div id="chart">${mk}</div><div class="zi"><img class="zt" src="${zoneThumb(sel)}" alt=""><b>${Z.n}</b><span class="dim">${Z.d}</span>${cli?'<span class="dim">Chủ phòng chọn điểm lặn</span>':act}</div>`}
// giấy hải đồ: vẽ theo đúng cỡ khung để điểm ảnh vuông
function chartPaint(){const el=$('#chart');if(!el)return;const W0=Math.round(el.clientWidth/2),H0=Math.round(el.clientHeight/2);if(W0<20)return;
 const url=cache('chart'+W0+'x'+H0,()=>{const[c,x]=mkCv(W0,H0);const ink='#7e6038';
  for(let y=0;y<H0;y++)for(let X=0;X<W0;X++){const n=hash2(X,y,11),e=Math.min(X,y,W0-1-X,H0-1-y)+hash2(X>>2,y>>2,5)*3;P(x,X,y,1,1,e<2?'#a07a40':e<4?'#c8a868':n<.08?'#dcc48a':n>.94?'#f4e6bc':'#e8d4a0')}
  for(let X=20;X<W0;X+=24)for(let y=4;y<H0-4;y+=2)P(x,X,y,1,1,'#d8c08c');for(let y=16;y<H0;y+=20)for(let X=4;X<W0-4;X+=2)P(x,X,y,1,1,'#d8c08c');
  for(let k=1;k<=4;k++)for(let X=0;X<W0;X++){const y=Math.round(H0*(.12+k*.2)+Math.sin(X*.07+k)*3+(X/W0)*H0*.18-H0*.06);if(X%3<2&&y>2&&y<H0-3)P(x,X,y,1,1,'#b89660')}
  for(let y=0;y<H0*.32;y++){const w=Math.round(W0*.09+Math.sin(y*.4)*2+hash2(1,y,3)*2-y*.25);for(let X=0;X<w;X++)P(x,X,y,1,1,X>w-2?'#7e9a50':X>w-3?'#c8b070':'#a8b868')}
  P(x,4,4,5,3,'#b85a44');P(x,5,7,3,3,'#8a5e22');
  const pts=ZONEK.map(z=>(ZPOS[z]||[50,50]).map((v,i)=>v/100*(i?H0:W0)));pts.unshift([9,8]);
  for(let i=1;i<pts.length;i++){const[a0,b0]=pts[i-1],[a1,b1]=pts[i],L=Math.hypot(a1-a0,b1-b0);for(let t=0;t<L;t+=1){if(t%4>1)continue;P(x,Math.round(a0+(a1-a0)*t/L),Math.round(b0+(b1-b0)*t/L),1,1,ink)}}
  const cx=W0-14,cy=12;for(let i=-7;i<=7;i++){P(x,cx+i,cy,1,1,ink);P(x,cx,cy+i,1,1,ink)}P(x,cx-1,cy-8,3,2,'#b85a44');P(x,cx-2,cy-2,5,5,'#e8d4a0');P(x,cx-1,cy-1,3,3,ink);
  return c.toDataURL()});el.style.backgroundImage=`url(${url})`}
function travel(z){if(!zoneOpen(z)||G.zone===z)return;const se=(Date.now()/1000|0)%100000;save();
 if(netOn()){if(!isHost())return;netSend('go',{se,z});startDive(NT.seed,se,z)}else startDive(S.seed,se,z);ui.close();toast('Ra khơi tới '+ZONES[z].n+'.','lv');sfx('lv')}
// hồ trưng bày: sinh vật bơi trong bể, chạm ô để thả vào hoặc bán bớt
function aqRows(){const bagC=D.bag.filter(b=>CREA[b.k]),aq=Object.entries(S.aq).map(([k,n])=>({k,n}));const tot=aq.reduce((a,b)=>a+b.n,0);
 const sl=(L,act)=>`<div class="slots s8">${L.map(b=>`<div class="sl" data-${act}="${b.k}" title="${esc(CREA[b.k].n)}">${ic(b.k)}<i>${b.n}</i>${act==='aqs'?`<em>${fmt(priceOf(b.k))}</em>`:''}</div>`).join('')||'<span class="dim">Trống</span>'}</div>`;
 return`<canvas id="aqcv" width="320" height="84"></canvas><div class="row aqr"><b>Trong túi</b><span class="dim">chạm để thả vào hồ</span></div>${sl(bagC,'aqp')}<div class="row aqr"><b>Trong hồ · ${tot}</b><span class="dim">chạm để bán 1 con</span></div>${sl(aq,'aqs')}`}
function aqDraw(){const cv=$('#aqcv');if(!cv)return;const x=cv.getContext('2d'),W0=cv.width,H0=cv.height,t=G.t;x.imageSmoothingEnabled=false;
 const g=x.createLinearGradient(0,0,0,H0);g.addColorStop(0,'#5fd0f0');g.addColorStop(1,'#1a5e9c');x.fillStyle=g;x.fillRect(0,0,W0,H0);
 x.save();x.globalCompositeOperation='lighter';for(let i=0;i<4;i++){x.fillStyle='rgba(255,244,208,.05)';x.beginPath();const X=(i*90+t*6)%(W0+60)-30;x.moveTo(X,0);x.lineTo(X+14,0);x.lineTo(X+40,H0);x.lineTo(X+22,H0);x.fill()}x.restore();
 for(let i=0;i<W0;i+=2)P(x,i,H0-6+(hash2(i,0,4)*2|0),2,8,i%6?RAMP.sand[1]:RAMP.sand[2]);
 for(const[cx0,v,c]of[[24,0,1],[290,2,3],[160,1,0]]){const s=coralSprite(v,c);x.drawImage(s,cx0-s.width/2|0,H0-4-s.height)}
 const L=[];for(const[k,n]of Object.entries(S.aq))for(let j=0;j<Math.min(n,4);j++)L.push(k);
 L.slice(0,24).forEach((k,i)=>{const C=CREA[k],bot=['static','walker','hide','burrow'].includes(C.ai)||k==='bachtuoc';const sp=.15+hash2(i,1,7)*.25,ph=hash2(i,2,7)*6;
  const u=Math.sin(t*sp+ph),dir=Math.cos(t*sp+ph)>0?1:-1,s=creaSprite(k,((t*5+i)|0)%4,'');const X=bot?20+((i*53)%(W0-40)):20+(u*.5+.5)*(W0-40),Y=bot?H0-6-s.height/2:12+((i*29)%(H0-34))+Math.sin(t*.8+i)*3;
  x.save();x.translate(X|0,Y|0);if(dir<0&&!bot&&C.ai!=='drift')x.scale(-1,1);x.drawImage(s,-s.width/2|0,-s.height/2|0);x.restore()});
 for(let i=0;i<6;i++){const by=H0-((t*14+i*23)%H0);P(x,(30+i*47)%W0,by|0,2,2,'rgba(232,252,255,.6)')}}
PANELS.base=t=>[G.zone==='reef'?'Căn cứ ven biển':'Ghe chở hàng',[sellRows,upRows,missRows,codexRows,zoneRows,aqRows][t](),['Bán','Nâng cấp','Nhiệm vụ','Sổ tay','Ra khơi','Hồ cá']];
PANELS.bag=t=>{const w=bagW(),cap=eqv('net').v+bagX()+(typeof boatCap==='function'?boatCap():0);const bag=slots(D.bag,1);
 const eq=`<div class="grid g1">${EQK.map(k=>`<div class="up"><img class="ic" src="${uiIconURL(k)}" alt=""><b>${EQUIP[k].n}</b><span class="dim">Cấp ${S.eq[k]+1}: ${eqv(k).v} ${EQUIP[k].u}</span></div>`).join('')}</div>`;
 const set=`<div class="row"><label>Tên thợ lặn <input id="nm" maxlength="16" value="${esc(S.name)}"></label><button class="b" data-name>Lưu tên</button></div><div class="row"><span>Ngoại hình</span>${LOOKS.map((_,i)=>`<button class="lkb ${(S.look|0)===i?'on':''}" data-look="${i}"><img src="${diverURL(-1,i)}" alt=""></button>`).join('')}</div><div class="row"><span>Nút bên tay trái</span><button class="b alt" data-left>${S.opt.left?'Đang bật':'Đang tắt'}</button></div><div class="row"><span>Tiết kiệm pin</span><button class="b alt" data-eco>${S.opt.eco?'Đang bật':'Đang tắt'}</button></div><div class="row"><span>Nhạc nền</span><button class="b alt" data-mus>${S.opt.mus!==0?'Đang bật':'Đang tắt'}</button></div><p class="dim">Máy tính: WASD bơi · Space bắt/mở · Q đổi dụng cụ · E quét · B túi · R đường về</p>`;
 return['Túi đồ · '+w+'/'+cap,[bag+'<p class="dim">Đồ trong túi chưa an toàn: ngất dưới biển sẽ mất một nửa. Về căn cứ bán để giữ.</p>',codexRows(),missRows(),eq,set][t],['Túi','Sổ tay','Nhiệm vụ','Thiết bị','Cài đặt']]};
PANELS.room=()=>{if(!netOn()){const busy=NT.st==='join';return['Chơi cùng bạn bè',`<div class="row"><label>Tên <input id="nm" maxlength="16" value="${esc(S.name)}"></label></div>
 <div class="row"><button class="b" data-mk ${busy?'disabled':''}>Tạo phòng mới</button><span class="dim">hoặc</span><input id="code" maxlength="6" placeholder="MÃ PHÒNG" style="text-transform:uppercase;width:96px"><button class="b" data-join ${busy?'disabled':''}>Vào phòng</button></div>
 <p class="dim">${busy?'Đang kết nối...':NT.st==='err'?'Không kết nối được, thử lại sau.':'Tối đa 4 người. Tạo phòng rồi gửi mã 6 ký tự cho bạn bè.'}</p>`]}
 const me=isHost(),L=[0,1,2,3].map(i=>{const m=NT.mem[i];if(!m)return'<div class="pc e"><span class="dim">Chỗ trống</span></div>';const st=i===0?['host','Chủ phòng']:m.r?['ok','Sẵn sàng']:['wait','Đang chờ'];return`<div class="pc" style="--pc:${SUITC[i]}"><img class="pv" src="${diverURL(i,m.l)}" alt=""><b>${esc(m.n||'?')}${m.id===NT.id?' (bạn)':''}</b><span class="dim"><img class="hi" src="${uiIconURL(st[0])}" alt="">${st[1]}</span></div>`}).join('');
 return['Phòng '+NT.code,`<div class="grid g4">${L}</div><div class="row"><span>Chia chiến lợi phẩm:</span>${[['deu','Chia đều'],['rieng','Ai bắt nấy giữ']].map(([k,t])=>`<button class="b ${NT.mode===k?'':'alt'}" data-mode="${k}" ${me?'':'disabled'}>${t}</button>`).join('')}</div>
 <div class="row">${me?'<button class="b" data-go>Bắt đầu lặn</button>':`<button class="b ${NT.ready?'':'alt'}" data-ready>${NT.ready?'Đã sẵn sàng':'Sẵn sàng'}</button>`}<button class="b alt" data-leave>Rời phòng</button></div>
 <p class="dim">Gửi mã <b>${NT.code}</b> cho bạn bè. Cùng bắt cá lớn, ai ngất thì tới gần giữ nút Cứu.</p>`]};
// bấm trong bảng
document.addEventListener('click',e=>{const t=e.target.closest('button,[data-cx],[data-aqp],[data-aqs]');if(!t||!t.closest('#pn'))return;const d=t.dataset;
 if('close' in d)return ui.close();if(d.tab!=null){ui.tab=+d.tab;sfx('ui');return ui.draw()}
 if('sell' in d)sellAll();else if(d.up)upgrade(d.up);else if(d.claim)claimMiss(d.claim);else if(d.dclaim)dailyClaim(d.dclaim);else if(d.logsel){G.logSel=+d.logsel}else if(d.cx){G.cx=d.cx}else if(d.cxz){G.cxz=d.cxz;G.cx=null}else if(d.msz){G.msz=d.msz}else if(d.aqp){toAq(d.aqp)}else if(d.aqs){sellAq(d.aqs)}else if(d.goZ){return travel(d.goZ)}else if(d.zsel){G.zsel=d.zsel}
 else if('name' in d||'mk' in d||'join' in d){const v=($('#nm')||{}).value;if(v&&v.trim())S.name=v.trim().slice(0,16);save();
  if('mk' in d)netJoin(roomCode());else if('join' in d)netJoin(($('#code')||{}).value);else toast('Đã lưu tên.')}
 else if('left' in d){S.opt.left=S.opt.left?0:1;applyOpt();save()}
 else if(d.look!=null){S.look=+d.look;save();if(netOn()&&NT.ch)NT.ch.track(netMeta())}
 else if('mus' in d){S.opt.mus=S.opt.mus===0?1:0;save()}
 else if('ready' in d)netSetReady();else if(d.mode)netSetMode(d.mode);else if('go' in d)return netStart();else if('leave' in d){netLeave();ui.close();return}
 ui.draw()});
function applyOpt(){document.body.classList.toggle('left',!!S.opt.left)}
// HUD
function hudUpdate(){document.body.classList.toggle('hall',!!G.hall);mmDraw();tutTick();const tank=eqv('tank').v,f=clamp(D.o2/tank,0,1),hp=clamp(D.hp/eqv('suit').hp,0,1),dep=depthM(D.y),mx=eqv('suit').v;
 $('#o2b').style.width=f*100+'%';$('#o2b').className=f<.1?'bad':f<.25?'mid':'';$('#o2t').textContent='OXY '+Math.round(f*100)+'%';
 $('#hpb').style.width=hp*100+'%';gaugeDraw(dep,mx);
 $('#wt').textContent=bagW()+'/'+(eqv('net').v+bagX()+(typeof boatCap==='function'?boatCap():0));$('#gold').textContent=fmt(S.money);
 const lb=actLabel();setBtn('#bc',lb,{'Cứu':'help','Mở':'open','Cạy':'pry','Nhặt':'take','Lưới':'net','Bắn':'gun','Vào':'home','Ghe':'home','Ra':'home','...':'home'}[lb]||(G.hall?'open':'net'),lb==='Cứu'?'danger':lb==='Mở'||lb==='Nhặt'?'scan':lb==='Cạy'||lb==='Ghe'?'glow':'catch');
 setBtn('#bt','Đổi',D.tool==='net'?'gun':'net');setBtn('#bsc','Quét','scan');setBtn('#bb','Túi','bag');
 const rb=netOn()?NT.code+' · '+(netMates()+1)+'/4':'Phòng';if($('#roomb').textContent!==rb)$('#roomb').textContent=rb;
 const ring=$('#ring');const pr=G.tagC?(G.tagC.tagP||0):G.holdK?G.holdT/(G.holdK==='rescue'?1.4:G.holdK==='chest'?.9:.6):G.scanId?G.scanT/1.1:0;ring.style.display=pr>0?'block':'none';if(pr>0)ring.style.background=`conic-gradient(#ffd860 ${pr*360}deg,rgba(14,34,56,.5) 0)`;}

// màn hình bắt đầu
function titleInit(){const t=$('#title');document.body.classList.add('ttl');$('#tf1').src=iconURL('cahe');$('#tf2').src=iconURL('cathia');
 t.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;sfx('ui');t.style.display='none';G.title=0;document.body.classList.remove('ttl');if(b.dataset.t==='room')ui.open('room');else if(navigator.webdriver)introTips();else boatScene('go',introTips)})}
function introTips(){if(localStorage.getItem('dd_intro')){if(typeof S.tut==='number'&&S.tut<99)tutStart();return}localStorage.setItem('dd_intro','1');if(S.tut!==99&&!(S.sold>0)){S.tut=S.tut||0;tutStart()}}
// ---- hướng dẫn lần đầu: từng bước, vòng sáng trỏ vào nút, làm xong tự sang bước sau ----
const sumC=f=>Object.values(S.codex).reduce((a,c)=>a+(c[f]||0),0),bagN=()=>D.bag.reduce((a,b)=>a+b.n,0);
const TUT=[
 {t:'Kéo nửa trái màn hình để bơi',at:'joy',ok:b=>Math.hypot(D.x-b.x,D.y-b.y)>40},
 {t:'Lặn xuống sâu 5 m',at:'#gw',ok:()=>depthM(D.y)>=5},
 {t:'Tới gần cá, giữ nút Quét để nghiên cứu',at:'#bsc',ok:b=>sumC('scan')>b.sc},
 {t:'Đổi sang lưới nếu cần, bấm Lưới để bắt cá nhỏ',at:'#bc',ok:b=>bagN()>b.bag||sumC('caught')>b.ca},
 {t:'Oxy giảm dần. Bơi lên mặt nước để nạp lại',at:'.bar.o2',ok:()=>atSurface()},
 {t:'Về căn cứ theo bản đồ, tới cửa bấm Vào',at:'#mm',ok:()=>!!G.hall,skip:()=>W.zone!=='reef'},
 {t:'Tới Quầy thu mua để bán đồ',at:'#bc',ok:b=>S.sold>b.sold||!D.bag.length&&G.hall&&ui.k==='base'}];
let TB=null,_tutT=0;
function tutStart(){if(!$('#coach')){const c=document.createElement('div');c.id='coach';c.innerHTML='<b id="cn"></b><span id="ct"></span><button id="cx">Bỏ qua</button>';document.body.appendChild(c);
  const r=document.createElement('div');r.id='tring';document.body.appendChild(r);
  $('#cx').addEventListener('click',()=>{S.tut=99;tutEnd();save()})}
 tutSet(S.tut||0)}
function tutSet(i){while(i<TUT.length&&TUT[i].skip&&TUT[i].skip())i++;S.tut=i;if(i>=TUT.length){S.tut=99;tutEnd();toast('Xong hướng dẫn. Nâng cấp đồ để lặn sâu hơn.','lv');sfx('lv');save();return}
 TB={x:D.x,y:D.y,sc:sumC('scan'),ca:sumC('caught'),bag:bagN(),sold:S.sold};$('#cn').textContent=(i+1)+'/'+TUT.length;$('#ct').textContent=TUT[i].t;$('#coach').classList.remove('pop');void $('#coach').offsetWidth;$('#coach').classList.add('pop');_tutT=-1}
function tutEnd(){TB=null;for(const id of['coach','tring']){const e=$('#'+id);if(e)e.remove()}}
function tutTick(){if(!TB||G.title||S.tut>=TUT.length)return;const st=TUT[S.tut];const c=$('#coach'),r=$('#tring');
 const hide=!!ui.k;c.style.visibility=hide?'hidden':'';
 if(st.ok(TB)){sfx('ui');tutSet(S.tut+1);save();return}
 if(G.t-_tutT<.25)return;_tutT=G.t;let R;
 if(st.at==='joy')R={x:innerWidth*.2-34,y:innerHeight*.6-34,w:68,h:68};else{const e=document.querySelector(st.at);if(e&&e.getClientRects().length){const b=e.getBoundingClientRect();R={x:b.left-5,y:b.top-5,w:b.width+10,h:b.height+10}}}
 if(!R||hide||st.at==='#bc'&&S.tut===6&&!G.hall){r.style.display='none';return}
 r.style.display='block';r.classList.toggle('joy',st.at==='joy');r.classList.toggle('sq',st.at==='#mm'||st.at==='.bar.o2');Object.assign(r.style,{left:R.x+'px',top:R.y+'px',width:R.w+'px',height:R.h+'px'})}

// bản đồ nhỏ: vùng quanh thợ lặn, chỉ hiện phần đã khám phá; chạm để phóng to
let _mmT=0,_mmBig=0;
function mmDraw(){const cv=$('#mm');if(!cv||!W||!W.expSet)return;if(G.t-_mmT<.2)return;_mmT=G.t;
 const TW=_mmBig?120:60,TH=_mmBig?68:34;if(cv.width!==TW){cv.width=TW;cv.height=TH}
 const x=cv.getContext('2d'),img=x.createImageData(TW,TH),d=img.data;
 const ptx=Math.floor(D.x/T),pty=Math.floor(D.y/T),x0=clamp(ptx-(TW>>1),0,Math.max(0,W.w-TW)),y0=clamp(pty-(TH>>1),0,Math.max(0,W.h-TH));
 const col=(i,h)=>{const n=parseInt(h.slice(1),16);d[i]=n>>16;d[i+1]=n>>8&255;d[i+2]=n&255;d[i+3]=255};
 const seen=(tx,ty)=>ty<WL+2||W.expSet.has((tx>>2)+','+(ty>>2));
 for(let j=0;j<TH;j++)for(let i=0;i<TW;i++){const tx=x0+i,ty=y0+j,k=(j*TW+i)*4;
  if(tx>=W.w||ty>=W.h){col(k,'#071634');continue}
  if(ty<WL){col(k,'#5fd0f0');continue}
  const sol=SOLID[W.at(tx,ty)];
  if(!seen(tx,ty)&&!(sol&&(seen(tx-1,ty)||seen(tx+1,ty)||seen(tx,ty-1)||seen(tx,ty+1)))){col(k,(i+j)%2?'#0a1730':'#0c1a34');continue}
  if(sol){const edge=!SOLID[W.at(tx,ty-1)]||!SOLID[W.at(tx-1,ty)]||!SOLID[W.at(tx+1,ty)];col(k,edge?'#c8a868':'#4a4668');continue}
  const f=clamp((ty-WL)/Math.max(1,W.h-WL),0,1);col(k,f<.25?'#2a7ec0':f<.5?'#1a5e9c':f<.75?'#14466e':'#0e2a4a')}
 if(W.air)for(const a of W.air){const ay=Math.floor(a.y/T)-y0;for(let tx=Math.floor(a.x0/T);tx<=Math.floor(a.x1/T);tx++){const i=tx-x0;if(i>=0&&i<TW&&ay>=0&&ay<TH&&seen(tx,ay+y0))col((ay*TW+i)*4,'#8af0ff')}}
 x.putImageData(img,0,0);
 // căn cứ / ghe: trong khung thì vẽ nhà, ngoài khung thì mũi tên ở mép
 const bx=12-x0,by=WL-1-y0;if(bx>=1&&bx<TW-1&&by>=1&&by<TH){P(x,bx-2,by-1,5,1,'#b85a44');P(x,bx-1,by,3,2,'#f4dca0')}
 else{const ex=clamp(bx,1,TW-3),ey=clamp(by,1,TH-3),bl=G.t%1<.6;if(bl){P(x,ex,ey,2,2,'#ffd860');P(x,ex+(bx<1?-1:2),ey,1,2,'#ffd860')}}
 if(W.logs)for(const o of W.logs){if((S.logs||[]).includes(o.id))continue;const tx=Math.floor(o.x/T),ty=Math.floor(o.y/T);if(seen(tx,ty)&&G.t%1<.6)P(x,tx-x0,ty-y0,2,2,'#ffd860')}
 if(W.sig&&G.t%2<1.3){const i=Math.floor(W.sig.x/T)-x0,j=Math.floor(W.sig.y/T)-y0;P(x,clamp(i,0,TW-2),clamp(j,0,TH-2),2,2,'#7af0ff')}
 for(const p of netPeersArr()){const i=Math.floor(p.x/T)-x0,j=Math.floor(p.y/T)-y0;if(i>=0&&i<TW&&j>=0&&j<TH)P(x,i,j,2,2,SUITC[p.col||0]||'#f4f0e0')}
 const pi=ptx-x0,pj=pty-y0;P(x,pi-1,pj-1,3,3,'#0e2238');P(x,pi,pj,1,1,G.t%.8<.5?'#fff4d0':'#ff8a2a');P(x,pi-1,pj,1,1,'#ff8a2a');P(x,pi+1,pj,1,1,'#ff8a2a');P(x,pi,pj-1,1,1,'#ff8a2a');P(x,pi,pj+1,1,1,'#ff8a2a')}
document.addEventListener('DOMContentLoaded',()=>{const m=$('#mm');if(m)m.addEventListener('click',()=>{_mmBig=_mmBig?0:1;m.classList.toggle('big',!!_mmBig);_mmT=-1;sfx('ui')})});

const cxTabs=cz=>['reef','kelp','cave','wreck','jelly','abyss'].map(z=>`<button class="b sm ${z===cz?'':'alt'}" data-cxz="${z}">${ZSHORT[z]}</button>`).join('')+`<button class="b sm ${cz==='log'?'':'alt'}" data-cxz="log">Nhật ký</button>`;
const ZSHORT={reef:'San Hô',kelp:'Rừng Tảo',cave:'Đá Ngầm',wreck:'Tàu Đắm',jelly:'Rừng Sứa',abyss:'Vực Thẳm'};
