'use strict';
// ================= GIAO DIỆN: HUD, bảng Căn cứ / Túi / Phòng (không cuộn trên điện thoại ngang) =================
const ui={k:null,tab:0,open(k,t=0){this.k=k;this.tab=t;$('#pn').style.display='flex';sfx('ui');this.draw()},close(){this.k=null;$('#pn').style.display='none'},
 draw(){if(!this.k)return;const f=PANELS[this.k];if(!f)return;const[tt,body,tabs]=f(this.tab);
  $('#pn').innerHTML=`<div class="box"><div class="hd"><b>${tt}</b>${tabs?`<div class="tabs">${tabs.map((t,i)=>`<button data-tab="${i}" class="${i===this.tab?'on':''}">${t}</button>`).join('')}</div>`:''}<button class="x" data-close>Đóng</button></div><div class="bd">${body}</div></div>`}};
const ic=(id,c='')=>`<img class="ic ${c}" src="${iconURL(id)}" alt="">`;
const PANELS={};
function sellRows(){if(!D.bag.length)return'<p class="dim">Túi trống. Lặn xuống bắt sinh vật, tìm kho báu rồi quay về bán.</p>';let tot=0;
 const L=D.bag.map(b=>{const v=priceOf(b.k)*b.n;tot+=v;return`<div class="it">${ic(b.k)}<span>${esc(itemInfo(b.k).n)} ×${b.n}</span><em>${fmt(v)}</em></div>`}).join('');
 return`<div class="grid g3">${L}</div><div class="row"><span>Tổng: <b>${fmt(tot)}</b> vàng${netOn()&&NT.mode==='deu'&&netMates()?' (chia đều '+(netMates()+1)+' người)':''}</span><button class="b" data-sell>Bán hết</button></div>`}
function upRows(){return`<div class="grid g1">${EQK.map(k=>{const E=EQUIP[k],l=S.eq[k],L=E.lv,cur=L[l],nx=L[l+1];
 return`<div class="up"><img class="ic" src="${uiIconURL(k)}" alt=""><b>${E.n}</b><span class="dots">${L.map((_,i)=>`<i class="${i<=l?'on':''}"></i>`).join('')}</span><span class="dim">${cur.v} ${E.u}${nx?' → '+nx.v:''}${k==='suit'&&nx?' · đèn sáng hơn':''}${k==='net'&&nx&&nx.sz>cur.sz?' · lưới lớn hơn':''}</span>${nx?`<button class="b" data-up="${k}" ${S.money>=nx.p?'':'disabled'}>${fmt(nx.p)}</button>`:'<span class="dim">Tối đa</span>'}</div>`}).join('')}</div>`}
function missRows(){return`<div class="grid g2">${MISS.map(M=>{const st=S.miss[M.id]||{p:0};const n=Math.min(st.p,M.n);
 return`<div class="ms ${st.claimed?'dn':''}"><span>${esc(M.n0)}</span><em>${M.t==='sell'?fmt(n)+'/'+fmt(M.n):n+'/'+M.n} · ${fmt(M.r)}</em>${st.claimed?'<span class="dim">Đã nhận</span>':st.done?`<button class="b" data-claim="${M.id}" ${atBase()?'':'disabled'}>Nhận</button>`:''}</div>`}).join('')}</div>${atBase()?'':'<p class="dim">Về căn cứ để nhận thưởng.</p>'}`}
function codexRows(){const L=CREK.map(k=>{const c=S.codex[k]||{},C=CREA[k];return`<div class="cx ${c.seen?'':'un'}" data-cx="${k}">${ic(k,c.seen?'':'sil')}<span>${c.seen?esc(C.n):'???'}</span><em>${[0,1,2].map(i=>`<i class="${i<(c.scan||0)?'on':''}"></i>`).join('')}${c.caught?' ×'+c.caught:''}</em></div>`}).join('');
 const sel=G.cx&&CREA[G.cx],sc=sel&&(S.codex[G.cx]||{}).scan||0;const res=Object.values(S.codex).reduce((a,c)=>a+(c.scan||0),0);
 return`<div class="grid g5">${L}</div><p class="dim">${sel?esc(CREA[G.cx].n)+': '+(sc>=3?esc(CREA[G.cx].tip):sc?'Giá bán '+fmt(CREA[G.cx].price)+' vàng · sống ở '+CREA[G.cx].d.join('–')+' m. Quét đủ 3 lần để biết thêm.':'Giữ nút Quét gần con vật để nghiên cứu.'):'Nghiên cứu '+res+'/'+CREK.length*3+' · Khám phá '+expPct()+'% · Sâu nhất '+S.best+' m'}</p>`}
const expPct=()=>W&&W.expTotal?Math.min(100,Math.round(W.expSet.size/W.expTotal*100)):0;
PANELS.base=t=>['Căn cứ ven biển',[sellRows,upRows,missRows,codexRows][t](),['Bán','Nâng cấp','Nhiệm vụ','Sổ tay']];
PANELS.bag=t=>{const w=bagW(),cap=eqv('net').v;const bag=D.bag.length?`<div class="grid g3">${D.bag.map(b=>`<div class="it">${ic(b.k)}<span>${esc(itemInfo(b.k).n)} ×${b.n}</span><em>${fmt(priceOf(b.k)*b.n)}</em></div>`).join('')}</div>`:'<p class="dim">Túi trống.</p>';
 const eq=`<div class="grid g1">${EQK.map(k=>`<div class="up"><img class="ic" src="${uiIconURL(k)}" alt=""><b>${EQUIP[k].n}</b><span class="dim">Cấp ${S.eq[k]+1}: ${eqv(k).v} ${EQUIP[k].u}</span></div>`).join('')}</div>`;
 const set=`<div class="row"><label>Tên thợ lặn <input id="nm" maxlength="16" value="${esc(S.name)}"></label><button class="b" data-name>Lưu tên</button></div><div class="row"><span>Nút bên tay trái</span><button class="b alt" data-left>${S.opt.left?'Đang bật':'Đang tắt'}</button></div><p class="dim">Máy tính: WASD bơi · Space bắt/mở · Q đổi dụng cụ · E quét · B túi · R đường về</p>`;
 return['Túi đồ · '+w+'/'+cap,[bag+'<p class="dim">Đồ trong túi chưa an toàn: ngất dưới biển sẽ mất một nửa. Về căn cứ bán để giữ.</p>',codexRows(),missRows(),eq,set][t],['Túi','Sổ tay','Nhiệm vụ','Thiết bị','Cài đặt']]};
PANELS.room=()=>{if(!netOn()){const busy=NT.st==='join';return['Chơi cùng bạn bè',`<div class="row"><label>Tên <input id="nm" maxlength="16" value="${esc(S.name)}"></label></div>
 <div class="row"><button class="b" data-mk ${busy?'disabled':''}>Tạo phòng mới</button><span class="dim">hoặc</span><input id="code" maxlength="6" placeholder="MÃ PHÒNG" style="text-transform:uppercase;width:96px"><button class="b" data-join ${busy?'disabled':''}>Vào phòng</button></div>
 <p class="dim">${busy?'Đang kết nối...':NT.st==='err'?'Không kết nối được, thử lại sau.':'Tối đa 4 người. Tạo phòng rồi gửi mã 6 ký tự cho bạn bè.'}</p>`]}
 const me=isHost(),L=NT.mem.map((m,i)=>`<div class="up"><i class="sw" style="background:${SUITC[i%4]}"></i><b>${esc(m.n||'?')}${m.id===NT.id?' (bạn)':''}</b><span class="dim">${i===0?'Chủ phòng':m.r?'Sẵn sàng':'Chưa sẵn sàng'}</span></div>`).join('');
 return['Phòng '+NT.code,`<div class="grid g1">${L}</div><div class="row"><span>Chia chiến lợi phẩm:</span>${[['deu','Chia đều'],['rieng','Ai bắt nấy giữ']].map(([k,t])=>`<button class="b ${NT.mode===k?'':'alt'}" data-mode="${k}" ${me?'':'disabled'}>${t}</button>`).join('')}</div>
 <div class="row">${me?'<button class="b" data-go>Bắt đầu lặn</button>':`<button class="b ${NT.ready?'':'alt'}" data-ready>${NT.ready?'Đã sẵn sàng':'Sẵn sàng'}</button>`}<button class="b alt" data-leave>Rời phòng</button></div>
 <p class="dim">Gửi mã <b>${NT.code}</b> cho bạn bè. Cùng bắt cá lớn, ai ngất thì tới gần giữ nút Cứu.</p>`]};
// bấm trong bảng
document.addEventListener('click',e=>{const t=e.target.closest('button,[data-cx]');if(!t||!t.closest('#pn'))return;const d=t.dataset;
 if('close' in d)return ui.close();if(d.tab!=null){ui.tab=+d.tab;sfx('ui');return ui.draw()}
 if('sell' in d)sellAll();else if(d.up)upgrade(d.up);else if(d.claim)claimMiss(d.claim);else if(d.cx){G.cx=d.cx}
 else if('name' in d||'mk' in d||'join' in d){const v=($('#nm')||{}).value;if(v&&v.trim())S.name=v.trim().slice(0,16);save();
  if('mk' in d)netJoin(roomCode());else if('join' in d)netJoin(($('#code')||{}).value);else toast('Đã lưu tên.')}
 else if('left' in d){S.opt.left=S.opt.left?0:1;applyOpt();save()}
 else if('ready' in d)netSetReady();else if(d.mode)netSetMode(d.mode);else if('go' in d)return netStart();else if('leave' in d){netLeave();ui.close();return}
 ui.draw()});
function applyOpt(){document.body.classList.toggle('left',!!S.opt.left)}
// HUD
function hudUpdate(){const tank=eqv('tank').v,f=clamp(D.o2/tank,0,1),hp=clamp(D.hp/eqv('suit').hp,0,1),dep=depthM(D.y),mx=eqv('suit').v;
 $('#o2b').style.width=f*100+'%';$('#o2b').className=f<.1?'bad':f<.25?'mid':'';$('#o2t').textContent='OXY '+Math.round(f*100)+'%';
 $('#hpb').style.width=hp*100+'%';$('#dep').textContent=dep.toFixed(0)+'/'+mx+' m';$('#dep').className=dep>mx?'bad':dep>mx-5?'mid':'';
 $('#wt').textContent=bagW()+'/'+eqv('net').v;$('#gold').textContent=fmt(S.money);$('#lvl').textContent='Cấp '+lvOf(S.xp);
 const lb=actLabel();setBtn('#bc',lb,{'Cứu':'help','Mở':'open','Cạy':'pry','Nhặt':'take','Lưới':'net','Bắn':'gun'}[lb]||'net',lb==='Cứu'?'danger':'catch');
 setBtn('#bt',D.tool==='net'?'Lưới':'Lao',D.tool==='net'?'net':'gun');setBtn('#bsc','Quét','scan');setBtn('#bb','Túi','bag');
 setBtn('#bs',atBase()?'Căn cứ':'Về',atBase()?'home':'up',atBase()?'glow':'small');
 const rb=netOn()?NT.code+' · '+(netMates()+1)+'/4':'Phòng';if($('#roomb').textContent!==rb)$('#roomb').textContent=rb;
 const ring=$('#ring');const pr=G.holdK?G.holdT/(G.holdK==='rescue'?1.4:G.holdK==='chest'?.9:.6):G.scanId?G.scanT/1.1:0;ring.style.display=pr>0?'block':'none';if(pr>0)ring.style.background=`conic-gradient(#ffd860 ${pr*360}deg,rgba(14,34,56,.5) 0)`;
 const nt=isNight();$('#clock').textContent=nt?'Đêm':'Ngày';const ni=nt?'moon':'sun';if($('#ni').dataset.i!==ni){$('#ni').dataset.i=ni;$('#ni').src=uiIconURL(ni)}}
