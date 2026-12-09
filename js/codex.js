'use strict';
// ================= SỔ TAY · THÀNH TỰU · NGOẠI HÌNH =================
// Sổ Tay: ghi lại mọi loài quái đã gặp (số lần hạ, chỉ số) và các trang truyền thuyết của từng vùng/trùm.
// Thành Tựu: mục tiêu dài hạn, thưởng vàng + sắc phục / hào quang trang trí.
// Ngoại Hình: sắc phục (đổi tông màu nhân vật) và hào quang (hạt sáng quanh người). Chỉ để trang trí.

function cxS(){S.cx=S.cx||{kc:{},seen:{},vis:{},ach:{},skin:'def',aura:'none',skins:{def:1},auras:{none:1}};const c=S.cx;c.kc=c.kc||{};c.seen=c.seen||{};c.vis=c.vis||{};c.ach=c.ach||{};c.skins=c.skins||{def:1};c.auras=c.auras||{none:1};return c}

// ----- truyền thuyết -----
const CX_REG=['Làng Sương Mai','Thành Thiên Môn','Trấn Tuyết Ẩn','Đài Tinh Lạc','Thánh Đường Bình Minh','Hải Thành San Hô','Hang Rễ Khởi Nguyên','Thành Mây Thiên Khải','Ốc Đảo Kim Giờ','Trạm Cuối Hư Không'];
const LORE_REG=[
 'Làng dựng trên nền một trạm gác cũ của Cổng. Mỗi sáng sương phủ kín đồng cỏ, người già bảo đó là hơi thở của phong ấn vẫn còn sống.',
 'Thiên Môn từng là nơi các thợ săn đầu tiên tụ họp trước khi bước qua Cổng. Rừng phía đông cháy suốt ba mùa mà tro vẫn chưa nguội.',
 'Trấn Tuyết Ẩn chỉ có mười hai mái nhà. Người ở đây đếm năm bằng số lần băng nguyên nứt ra rồi tự liền lại.',
 'Các nhà chiêm tinh tin rằng mỗi ngôi sao rơi là một mảnh của phong ấn. Họ ghi chép chúng, nhưng chưa ai dám nhặt.',
 'Thánh đường xây quanh một chiếc chuông không có quả lắc. Mỗi lúc hoàng hôn, chuông vẫn tự vang lên đúng một tiếng.',
 'Hải Thành từng ở trên mặt nước. Khi nửa kia bầu trời rơi xuống biển, cả thành chìm theo và tự bọc mình trong bong bóng khí.',
 'Bên dưới Làng Sương Mai là một mạng rễ khổng lồ. Bà Đồng Rễ nói mọi con đường trong thế giới đều bắt đầu từ đây.',
 'Thành Mây là nơi Cổng đầu tiên được dựng. Những bậc thang trắng dẫn lên trời vẫn còn, nhưng không ai biết chúng dẫn đi đâu.',
 'Ở ốc đảo này, cát chảy ngược và đồng hồ không bao giờ điểm giờ. Lão thợ đồng hồ đã sửa cùng một chiếc kim suốt bốn trăm năm.',
 'Trạm cuối là nơi mọi Cổng gặp nhau. Đứng ở đây đủ lâu, người ta sẽ nghe thấy tiếng bước chân của chính mình từ phía bên kia.'];
const LORE_BOSS={boar:'Lợn Rừng Gai Sắt từng là vật nuôi của người gác cổng. Bộ gai sắt mọc ra sau đêm phong ấn nứt lần đầu.',
 salam:'Kỳ Nhông Dung Nham ngủ dưới lòng rừng tro. Mỗi lần nó trở mình, một cánh rừng lại bốc cháy.',
 yeti:'Người tuyết khổng lồ canh giữ băng nguyên. Dân trấn tin nó không ác, chỉ là quá cô đơn.',
 warden:'Kẻ Gác Sao được tạo ra để giữ các ngôi sao không rơi. Nó đã thất bại, và từ đó không ngừng tìm người để trút giận.',
 nightking:'Vua Bóng Đêm là cái bóng của vị vua đầu tiên đi qua Cổng. Bản thân vị vua chưa bao giờ trở về.',
 abyss:'Thứ nằm dưới đáy vực sâu không có hình dạng cố định. Thứ nó nhớ nhất là ánh sáng mặt trời.',
 rootlord:'Chúa Tể Rễ là cái cây đầu tiên mọc lên khi Cổng mở. Mọi rễ cây trên thế giới đều là con cháu của nó.',
 seraph:'Thiên Sứ Mây từng bảo vệ Cổng đầu tiên. Nó vẫn còn bảo vệ, chỉ là đã quên mình bảo vệ khỏi ai.',
 chronos:'Kẻ Giữ Giờ đã dừng thời gian ở ốc đảo để giữ lại một khoảnh khắc. Không ai biết đó là khoảnh khắc gì.',
 devourer:'Kẻ Nuốt Cổng sinh ra từ mọi lời hứa bị phá vỡ ở phía bên kia. Nó đói mãi vì không lời hứa nào đủ no.'};

// ----- sắc phục & hào quang -----
const SKINS={def:{n:'Nguyên bản',f:''},dawn:{n:'Bình Minh',f:'hue-rotate(-18deg) saturate(1.35) brightness(1.05)'},blood:{n:'Huyết Nguyệt',f:'hue-rotate(-40deg) saturate(1.6) contrast(1.05)'},
 gold:{n:'Hoàng Kim',f:'sepia(.65) saturate(2.1) hue-rotate(-10deg) brightness(1.1)'},frost:{n:'Băng Linh',f:'hue-rotate(175deg) saturate(.9) brightness(1.12)'},
 jade:{n:'Ngọc Linh',f:'hue-rotate(95deg) saturate(1.1)'},star:{n:'Tinh Linh',f:'hue-rotate(235deg) saturate(1.3)'},shadow:{n:'Bóng Đêm',f:'brightness(.5) saturate(.6) contrast(1.25)'},ghost:{n:'Hồn Ma',f:'grayscale(1) brightness(1.35)',a:.72}};
const AURAS={none:{n:'Không'},petal:{n:'Cánh Hoa',col:['#ffb3d0','#ffd6e6']},firefly:{n:'Đom Đóm',col:['#e8ff7a','#b8ff5a']},snow:{n:'Tuyết Rơi',col:['#ffffff','#d8f0ff']},
 ember:{n:'Tàn Lửa',col:['#ff8a3a','#ffd27a']},star:{n:'Sao Băng',col:['#fff6c0','#c8a0ff']},void:{n:'Hư Không',col:['#b45cff','#5a2a9a']},dawn:{n:'Hừng Đông',col:['#ffe48a','#ffb13d']}};

// ----- thành tựu -----
const bossN=()=>{const c=cxS().kc;return REGIONS.filter(r=>c[r.boss]).length};
const spN=()=>Object.keys(cxS().kc).filter(k=>FOES[k]&&k!=='dummy').length;
const ACH=[
 {id:'k1',n:'Lần Đầu Ra Tay',d:'Hạ 1 quái vật.',v:()=>S.kills,g:1,r:{gold:50}},
 {id:'k100',n:'Thợ Săn',d:'Hạ 100 quái vật.',v:()=>S.kills,g:100,r:{gold:300,skin:'dawn'}},
 {id:'k1000',n:'Nghìn Trận',d:'Hạ 1.000 quái vật.',v:()=>S.kills,g:1000,r:{gold:2000,aura:'ember'}},
 {id:'k5000',n:'Vạn Quân Khó Địch',d:'Hạ 5.000 quái vật.',v:()=>S.kills,g:5000,r:{gold:8000,skin:'blood'}},
 {id:'night',n:'Kẻ Săn Đêm',d:'Hạ 200 quái vào ban đêm.',v:()=>S.nk||0,g:200,r:{gold:800,aura:'firefly'}},
 {id:'elite',n:'Tinh Anh Diệt',d:'Hạ 30 quái Tinh anh.',v:()=>S.ek||0,g:30,r:{gold:1200,skin:'shadow'}},
 {id:'c50',n:'Liên Hoàn',d:'Đạt combo 50.',v:()=>S.best||0,g:50,r:{gold:400}},
 {id:'c150',n:'Bão Đòn',d:'Đạt combo 150.',v:()=>S.best||0,g:150,r:{gold:1500,aura:'star'}},
 {id:'lv10',n:'Trưởng Thành',d:'Đạt cấp 10.',v:()=>S.lv,g:10,r:{gold:200}},
 {id:'lv30',n:'Lão Luyện',d:'Đạt cấp 30.',v:()=>S.lv,g:30,r:{gold:1500,skin:'jade'}},
 {id:'lv60',n:'Truyền Kỳ',d:'Đạt cấp 60.',v:()=>S.lv,g:60,r:{gold:5000,skin:'gold'}},
 {id:'b1',n:'Diệt Trùm',d:'Hạ trùm đầu tiên.',v:bossN,g:1,r:{gold:300}},
 {id:'b5',n:'Ngũ Trùm',d:'Hạ 5 trùm vùng khác nhau.',v:bossN,g:5,r:{gold:2500,aura:'snow'}},
 {id:'b10',n:'Kẻ Phá Mọi Cổng',d:'Hạ cả 10 trùm vùng.',v:bossN,g:10,r:{gold:10000,aura:'dawn'}},
 {id:'cx20',n:'Nhà Nghiên Cứu',d:'Ghi 20 loài quái vào Sổ Tay.',v:spN,g:20,r:{gold:800,aura:'petal'}},
 {id:'cx45',n:'Bách Khoa Quái Vật',d:'Ghi 45 loài quái vào Sổ Tay.',v:spN,g:45,r:{gold:4000,skin:'star'}},
 {id:'reg5',n:'Lữ Khách',d:'Đặt chân tới 5 vùng.',v:()=>Object.keys(cxS().vis).length,g:5,r:{gold:1000}},
 {id:'reg10',n:'Người Đi Hết Cổng',d:'Đặt chân tới cả 10 vùng.',v:()=>Object.keys(cxS().vis).length,g:10,r:{gold:4000,aura:'void'}},
 {id:'mt1',n:'Bạn Đồng Hành',d:'Thuần phục 1 thú cưỡi.',v:()=>(S.mounts||[]).length,g:1,r:{gold:300}},
 {id:'mt5',n:'Người Thuần Thú',d:'Thuần phục 5 loài thú cưỡi.',v:()=>(S.mounts||[]).length,g:5,r:{gold:2000,skin:'frost'}},
 {id:'mt10',n:'Vua Muông Thú',d:'Thuần phục cả 10 loài thú cưỡi.',v:()=>(S.mounts||[]).length,g:10,r:{gold:6000}},
 {id:'gly5',n:'Kẻ Đọc Ấn',d:'Tìm 5 Ấn Ký Hừng Đông.',v:()=>typeof hxS==='function'?hxS().g.length:0,g:5,r:{gold:1000}},
 {id:'gly10',n:'Toàn Ấn',d:'Tìm đủ 10 Ấn Ký Hừng Đông.',v:()=>typeof hxS==='function'?hxS().g.length:0,g:10,r:{gold:3000,skin:'ghost'}},
 {id:'job',n:'Thức Tỉnh',d:'Chuyển một chức nghiệp ẩn.',v:()=>S.job||S.fromCls?1:0,g:1,r:{gold:1500}},
 {id:'rich',n:'Phú Hộ',d:'Có 20.000 vàng cùng lúc.',v:()=>S.gold,g:20000,r:{gold:0,aura:'star'}}];
const ACHM={};for(const a of ACH)ACHM[a.id]=a;

function rewText(r){const o=[];if(r.gold)o.push(fmt(r.gold)+' vàng');if(r.skin)o.push('Sắc phục '+SKINS[r.skin].n);if(r.aura)o.push('Hào quang '+AURAS[r.aura].n);return o.join(' · ')}
function achCheck(quiet){const c=cxS();for(const a of ACH){if(c.ach[a.id])continue;let v=0;try{v=a.v()}catch(e){}if(v<a.g)continue;
 c.ach[a.id]=Date.now();const r=a.r;if(r.gold)S.gold+=r.gold;if(r.skin)c.skins[r.skin]=1;if(r.aura)c.auras[r.aura]=1;
 if(!quiet){ui.sys('<span class="enc">★ Thành tựu ★</span><br><b>'+esc(a.n)+'</b>',esc(a.d)+(rewText(r)?'<br>Thưởng: '+esc(rewText(r)):''),'new');sfx('lvl')}}}

// ----- ghi chép -----
const _killFoeC=killFoe;
killFoe=function(f){_killFoeC(f);if(f.type==='dummy')return;const c=cxS();c.kc[f.type]=(c.kc[f.type]||0)+1;
 if(c.kc[f.type]===1&&FOES[f.type]&&!FOES[f.type].boss&&f.type!=='mirror')callout('Sổ Tay: '+FOES[f.type].n,'#9fe8ff',f.x,f.y-110)};
const _secretsUC=secretsU;let cxT=0;
secretsU=function(dt){_secretsUC(dt);const c=cxS();c.vis[REG.id||0]=1;
 for(const f of G.foes)if(!f.dead&&f.type!=='dummy'&&!c.seen[f.type]&&Math.abs(f.x-P.x)<W*.55)c.seen[f.type]=1;
 const now=performance.now();if(now>cxT){cxT=now+1500;achCheck()}};

// ----- vẽ sắc phục & hào quang lên nhân vật -----
let skinOn=0;
const _drawCharC=drawChar;
drawChar=function(c,k,o){const sk=S&&S.cx&&SKINS[S.cx.skin];if(!sk||!sk.f||k!==S.cls||!skinOn)return _drawCharC(c,k,o);
 c.save();c.filter=sk.f;if(sk.a)c.globalAlpha*=sk.a;try{_drawCharC(c,k,o)}finally{c.restore()}};
const _drawPlayerC=drawPlayer;
drawPlayer=function(c){skinOn=1;try{_drawPlayerC(c)}finally{skinOn=0}
 const A=S.cx&&AURAS[S.cx.aura];if(!A||!A.col||P.hidden||P.dead||(S.cx&&false))return;const r=Math.random();
 if(S.cx.aura==='petal'&&r<.25)part({k:'leaf',x:P.x+rand(-40,40),y:P.y+rand(-6,6),z:-rand(60,110),vx:rand(-20,20),vz:rand(10,30),d:1.6,s:rand(2.5,4),col:A.col[r<.12?0:1]});
 else if(S.cx.aura==='firefly'&&r<.12)part({k:'fly',x:P.x+rand(-50,50),y:P.y+rand(-10,10),z:-rand(10,90),d:1.8,s:2.4,col:A.col[0],add:1});
 else if(S.cx.aura==='snow'&&r<.3)part({x:P.x+rand(-50,50),y:P.y+rand(-6,6),z:-rand(90,130),vx:rand(-10,10),vz:rand(20,40),d:2,s:rand(1.8,3),col:A.col[r<.15?0:1]});
 else if(S.cx.aura==='ember'&&r<.35)part({x:P.x+rand(-18,18),y:P.y,z:-rand(0,30),vz:-rand(50,110),vx:rand(-15,15),d:.8,s:rand(2,3.5),col:A.col[r<.17?0:1],add:1});
 else if(S.cx.aura==='star'&&r<.18){const a=G.t*2+r*40;part({x:P.x+Math.cos(a)*40,y:P.y,z:-50+Math.sin(a)*30,vz:-20,d:.9,s:rand(2,3.2),col:A.col[r<.09?0:1],add:1})}
 else if(S.cx.aura==='void'&&r<.3)part({x:P.x+rand(-30,30),y:P.y+rand(-4,4),z:-rand(0,20),vz:-rand(20,60),d:1,s:rand(3,5),col:A.col[r<.15?0:1],add:1});
 else if(S.cx.aura==='dawn'&&r<.4){const a=r*60;part({x:P.x+Math.cos(a)*28,y:P.y+Math.sin(a)*8,z:-rand(0,10),vz:-rand(60,120),d:.9,s:rand(2,3.5),col:A.col[r<.2?0:1],add:1})}};

// ----- bảng Sổ Tay -----
let cxTab='foe';
function regionOfFoes(){const m={};REGIONS.forEach((R,i)=>{for(const s of R.spawns||[])for(const t of s.t)if(m[t]==null)m[t]=i;if(m[R.boss]==null)m[R.boss]=i});return m}
function codexPanel(){const c=cxS(),RM=regionOfFoes();const keys=Object.keys(FOES).filter(k=>k!=='dummy');const known=keys.filter(k=>c.kc[k]||c.seen[k]).length;
 const head=`<div class="cxt"><button class="sbtn ${cxTab==='foe'?'on':''}" data-cxt="foe">Quái vật · ${known}/${keys.length}</button><button class="sbtn ${cxTab==='lore'?'on':''}" data-cxt="lore">Truyền thuyết · ${Object.keys(c.vis).length+REGIONS.filter(r=>c.kc[r.boss]).length}/20</button></div>`;
 if(cxTab==='lore'){let h=head+'<div class="ql">';REGIONS.forEach((R,i)=>{const v=c.vis[i],bk=c.kc[R.boss];
   h+=`<div class="qi ${v?'done':'lock'}"><span class="mk">${v?'✦':'?'}</span><div><b>${v?esc(CX_REG[i]):'??? · Vùng '+(i+1)}</b><small>${v?esc(LORE_REG[i]):'Đặt chân tới vùng này để mở trang.'}</small></div><small></small></div>`;
   h+=`<div class="qi ${bk?'done':'lock'}" style="margin-left:18px"><span class="mk">${bk?'☠':'?'}</span><div><b>${bk?esc(FOES[R.boss].n):'??? · Trùm vùng '+(i+1)}</b><small>${bk?esc(LORE_BOSS[R.boss]||''):'Hạ trùm vùng này để mở trang.'}</small></div><small></small></div>`});return h+'</div>'}
 const grp={};for(const k of keys){const g=RM[k]!=null?RM[k]:-1;(grp[g]=grp[g]||[]).push(k)}
 let h=head;for(const g of Object.keys(grp).map(Number).sort((a,b)=>(a<0?99:a)-(b<0?99:b))){h+=`<h4>${g<0?'KHÁC':esc(CX_REG[g]).toUpperCase()}</h4><div class="cxg">`;
  for(const k of grp[g]){const F=FOES[k],n=c.kc[k]||0,s=n||c.seen[k];h+=`<div class="cxc ${s?'':'lk'} ${F.boss?'bs':''}"><canvas width="120" height="120" data-foe="${k}" data-s="${s?1:0}"></canvas><b>${s?esc(F.n):'???'}</b><small>${s?`Cấp ${F.lv||'?'} · Máu ${fmt(F.hp)}`:'Chưa gặp'}</small><small>${n?'Đã hạ: '+fmt(n):s?'Đã gặp':''}</small></div>`}h+='</div>'}
 return h}
function drawCodexFoes(){for(const cv of $$('#sysc canvas[data-foe]')){const k=cv.dataset.foe,ctx=cv.getContext('2d');ctx.clearRect(0,0,120,120);try{const F=FOES[k];const f=mkFoe(k,0,0,0);f.face=1;f.acd=9;
  ctx.save();const sc=F.boss?.55:1.05;ctx.translate(60,F.boss?114:112);ctx.scale(sc,sc);if(cv.dataset.s!=='1'){ctx.filter='brightness(0)';ctx.globalAlpha=.5}drawFoe(ctx,f);ctx.restore()}catch(e){}}}
// ----- bảng Thành Tựu + Ngoại Hình -----
function achPanel(){const c=cxS(),done=ACH.filter(a=>c.ach[a.id]).length;
 let h=`<h4>NGOẠI HÌNH · CHỈ ĐỂ TRANG TRÍ</h4><div class="cxs"><span>Sắc phục</span>${Object.keys(SKINS).map(k=>{const ok=c.skins[k];return`<button class="sbtn ${c.skin===k?'on':''}" ${ok?`data-skin="${k}"`:'disabled'} title="${ok?'':'Mở khóa bằng thành tựu'}">${ok?esc(SKINS[k].n):'🔒 '+esc(SKINS[k].n)}</button>`}).join('')}</div>
 <div class="cxs"><span>Hào quang</span>${Object.keys(AURAS).map(k=>{const ok=c.auras[k];return`<button class="sbtn ${c.aura===k?'on':''}" ${ok?`data-aura="${k}"`:'disabled'}>${ok?esc(AURAS[k].n):'🔒 '+esc(AURAS[k].n)}</button>`}).join('')}</div>
 <h4>THÀNH TỰU · ${done}/${ACH.length}</h4><div class="ql">`;
 for(const a of ACH){const ok=c.ach[a.id];let v=0;try{v=a.v()}catch(e){}const pc=Math.min(1,v/a.g);
  h+=`<div class="qi ${ok?'done':'cur'}"><span class="mk">${ok?'★':'☆'}</span><div><b>${esc(a.n)}</b><small>${esc(a.d)}${rewText(a.r)?' · Thưởng: '+esc(rewText(a.r)):''}</small>${ok?'':`<div class="cxbar"><i style="width:${pc*100}%"></i></div>`}</div><small>${ok?'Xong':fmt(Math.min(v,a.g))+'/'+fmt(a.g)}</small></div>`}
 return h+'</div>'}
const EXTRA_P={cdx:codexPanel,ach:achPanel};
function extraTabs(){return[['cdx','Sổ Tay'],['ach','Thành Tựu']]}
$('#sysc').addEventListener('click',e=>{const b=e.target.closest('[data-cxt],[data-skin],[data-aura]');if(!b)return;const c=cxS();
 if(b.dataset.cxt)cxTab=b.dataset.cxt;if(b.dataset.skin)c.skin=b.dataset.skin;if(b.dataset.aura)c.aura=b.dataset.aura;sfx('ui');save();renderSys()});
// vẽ hình quái sau khi bảng hiện ra
const _renderSysC=renderSys;
renderSys=function(){_renderSysC();if(sysTab==='cdx')drawCodexFoes()};
// lần đầu tải: chấm thành tựu đã đủ điều kiện mà không báo ồ ạt
const _beginPlayC=beginPlay;
beginPlay=function(...a){const r=_beginPlayC(...a);try{const c=cxS();if(!c.init){c.init=1;achCheck(true)}}catch(e){}return r};
{const st=document.createElement('style');st.textContent=`.tabs{overflow-x:auto;scrollbar-width:thin}.tabs button{white-space:nowrap;flex:none}
.cxt{display:flex;gap:8px;margin:0 0 6px}.sbtn.on{background:#ffb13d;color:#1a1020;border-color:#ffb13d}
.cxg{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px;margin:4px 0 10px}
.cxc{background:#ffffff0d;border:1px solid #5fe3ff33;border-radius:10px;padding:6px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:1px}
.cxc canvas{width:84px;height:84px}.cxc b{font-size:13px;color:#e8f6ff;line-height:1.2}.cxc small{font-size:11px;color:#8fb3c9;line-height:1.25}
.cxc.lk b{color:#6a7a8a}.cxc.bs{border-color:#ff7a5a77;background:#ff5a3a12}
.cxs{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:4px 0 8px}.cxs span{color:#9fc7e0;font-weight:700;min-width:84px}.cxs .sbtn[disabled]{opacity:.45}
.cxbar{height:5px;background:#ffffff1a;border-radius:3px;margin-top:4px;overflow:hidden}.cxbar i{display:block;height:100%;background:linear-gradient(90deg,#5fe3ff,#ffb13d)}`;document.head.appendChild(st)}
