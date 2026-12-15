'use strict';
// ================= CHUYỆN NHÀ NGOẠI: vì sao phải về quê làm vườn =================
// Câu chuyện hé lộ dần theo ngày: dấu chân bên giếng, tờ giấy đe dọa, bóng trắng nửa đêm, nhật ký của bà,
// gã Sáu Thẹo và bọn Mặt Nạ Đen, đêm đột kích, rồi sự thật. Đọc lại bằng "Sổ chuyện nhà ngoại" trong túi.
Object.assign(ITEMS,{
 sobimat:{n:'Sổ chuyện nhà ngoại',t:'special',price:0,d:'Cầm lên, bấm nút để đọc lại những gì đã biết.'},
 vaitrang:{n:'Mảnh vải trắng',t:'junk',price:0,d:'Vải mùng cũ khâu thành áo trùm. Mùi dầu hôi, khói thuốc.'},
 giayno:{n:'Tờ giấy nợ',t:'special',price:0,d:'Rơi ra từ túi Sáu Thẹo. Chữ ký nghiêng về bên phải.'}});
const SAU_L={skin:'#b07a4a',hair:'#1a1a1a',shirt:'#2a2a2e',pants:'#3a2a1a',beard:1};
// ---- kẻ xấu mới
KX.matna={n:'Mặt Nạ Đen',hp:44,sp:2.8,dmg:9,L:{skin:'#c88a58',hair:'#111',shirt:'#1a1a1e',pants:'#111114'},
 draw:(x,X,Y,q)=>{if(q.dir===1)return;x.fillStyle='#060608';x.fillRect(X-5,Y-25,10,7);x.fillStyle='#e8e4dc';if(q.dir===0){x.fillRect(X-3,Y-22,2,1);x.fillRect(X+1,Y-22,2,1)}else x.fillRect(q.dir===2?X-4:X+2,Y-22,2,1)},
 win:q=>{const g=60+(Math.random()*90|0);S.gold+=g;toast('Hạ được một tên Mặt Nạ Đen! Nhặt được '+g+'đ.','lv')}};
KX.sautheo={n:'Sáu Thẹo',hp:110,sp:2.5,dmg:9,L:SAU_L,
 draw:(x,X,Y,q)=>{if(q.dir!==1){x.fillStyle='#c83a3a';for(let i=0;i<4;i++)x.fillRect(X-3+i,Y-25+i,1,1)}x.fillStyle='#e8c040';x.fillRect(X-3,Y-16,6,1);
  // đuốc
  const tx=X+(q.dir===2?-8:7),f=(G.t*8|0)%2;x.fillStyle='#6e4628';x.fillRect(tx,Y-16,2,9);x.fillStyle=f?'#ffb040':'#ff7a20';x.fillRect(tx-1,Y-20,4,4);x.fillStyle='#fff0a0';x.fillRect(tx,Y-19,2,2)},
 win:q=>{G.bmBossDown=1}};

// ---- hộp thoại riêng
function bmSay(name,look,lines,mood,done){const box=$('#dlg');box.hidden=false;box.classList.add('ev');G.pause=1;let i=0;
 box.innerHTML=`<canvas width="96" height="96"></canvas><div><b>${esc(name)}</b><p></p><small>Bấm để tiếp</small></div>`;drawPortrait(box.querySelector('canvas'),look,mood);
 const next=()=>{if(i>=lines.length){box.hidden=true;box.onclick=null;G.dlgNext=null;G.pause=PN?1:0;done&&done();return}box.querySelector('p').textContent=lines[i++]};box.onclick=next;G.dlgNext=next;next()}
function bmNote(title,lines,done){const box=$('#dlg');box.hidden=false;box.classList.add('ev');G.pause=1;let i=0;
 box.innerHTML=`<div class="let bmk"><b>${esc(title)}</b><p></p><small>Bấm để tiếp</small></div>`;
 const next=()=>{if(i>=lines.length){box.hidden=true;box.onclick=null;G.dlgNext=null;G.pause=PN?1:0;done&&done();return}box.querySelector('p').textContent=lines[i++]};box.onclick=next;G.dlgNext=next;next()}
function bmRun(steps,done){let i=0;const go=()=>{if(i>=steps.length){done&&done();return}const s=steps[i++];
 if(s[0]==='n')bmNote(s[1],s[2],go);else if(s[1]==='sau')bmSay('Sáu Thẹo',SAU_L,s[2],s[3],go);else bmSay(NPCS[s[1]].n,NPCS[s[1]].look,s[2],s[3],go)};go()}

// ---- các chương. d: số ngày tối thiểu; w: lúc xảy ra (morn: buổi sáng, lang: ra làng ban ngày, night: nửa đêm ở vườn, raid: đêm đột kích)
const BM=[
 {t:'Dấu chân quanh giếng',d:2,w:'morn',st:[['n','Sáng sớm',['Sương còn đọng trên lá thì bạn thấy chúng: những dấu chân bùn quanh miệng giếng.','Dấu chân người lớn, đi chân đất. Đi vòng quanh giếng ba vòng, rồi thẳng ra hàng rào sau vườn.','Không có dấu chân nào đi vào.','Trên thành giếng có một mẩu thuốc lá. Vẫn còn ấm.']]]},
 {t:'Tờ giấy trên cửa',d:4,w:'morn',st:[['n','Tờ giấy đóng trên cửa',['Ai đó đã đóng đinh một tờ giấy lên cửa nhà, ngay ngang tầm mắt.','Chữ viết bằng than, nét run run:','"BÁN ĐẤT ĐI. ĐỪNG Ở LẠI."','"NGƯỜI CUỐI CÙNG Ở LẠI ĐÃ KHÔNG QUA ĐƯỢC MÙA MƯA."','Bạn gỡ tờ giấy xuống. Mặt sau dính bùn, y như dấu chân bên giếng.']]],
  fx:()=>{if(!countItem('sobimat'))addItem('sobimat',1);toast('Bạn kẹp tờ giấy vào một cuốn sổ. Cầm sổ lên để đọc lại.')}},
 {t:'Lời Cụ Đồ',d:6,w:'lang',hint:'Cụ Đồ nhắn: cháu ra làng, lão có chuyện muốn nói.',st:[
  ['s','cudo',['Cháu... lại đây. Lão nói nhỏ thôi.','Lão nghe chuyện tờ giấy rồi. Hồi bà cháu còn sống, cũng y như vầy.','Mấy tháng cuối, đêm nào vườn nhà cháu cũng có đèn lập lòe. Bà cháu treo chuông gió khắp hiên, nói để nghe ai tới.','Rồi bả thôi ngủ. Ngồi bên cửa sổ tới sáng, tay cầm cây đèn dầu.','Một sáng mùa mưa, người ta thấy bả vẫn ngồi đó. Đèn còn cháy. Người thì lạnh rồi.','Ai cũng nói bả già yếu. Nhưng lão biết...'],'sad'],
  ['s','cudo',['Thôi. Lão lỡ lời. Cháu về đi, tối nhớ cài then cửa.'],'sad']]},
 {t:'Bóng trắng bên giếng',d:9,w:'night',st:[['n','Nửa đêm',['Bóng trắng đứng quay lưng bên giếng, tóc dài xõa tới thắt lưng.','Chuông gió ngoài hiên tự nhiên kêu, dù trời không có gió.','Nó từ từ quay lại.','Không có mặt. Chỗ khuôn mặt chỉ là một khoảng trắng nhẵn.','Bạn chớp mắt. Bóng trắng đã biến mất.','Trên thành giếng còn mắc lại một mảnh vải trắng.']]],
  alt:[['n','Gần sáng',['Đêm qua bạn nghe tiếng ròng rọc giếng kéo nước. Kẽo kẹt. Kẽo kẹt. Tới tận gần sáng.','Mở cửa ra, một thùng nước đầy ắp đặt ngay bậc thềm. Nước lạnh buốt, có mùi bùn.','Trên thành giếng mắc lại một mảnh vải trắng.']]],
  fx:()=>addItem('vaitrang',1)},
 {t:'Mảnh vải trắng',d:10,w:'morn',st:[['n','Mảnh vải trắng',['Dưới nắng, mảnh vải trắng trông bình thường hơn nhiều.','Là vải mùng cũ, khâu vụng thành cái áo trùm đầu. Mùi dầu hôi và khói thuốc.','Ma thì đâu có hút thuốc.','Có người muốn bạn sợ mà bỏ đi. Như đã từng làm với bà.']]]},
 {t:'Nhật ký của bà, trang 1',d:12,w:'morn',st:[['n','Nhật ký của bà',['Bạn kéo cái rương dưới gầm giường ra. Dưới lớp áo cũ có một cuốn vở học trò, bìa ố vàng.','"Thằng Sáu Thẹo lại tới. Nó chìa tờ giấy nợ, nói ông nhà tôi vay nó hai cây vàng để chữa bệnh."','"Ông mất ba năm rồi. Chữ ký trên giấy nghiêng về bên phải. Ông nhà tôi viết tay trái."','"Đêm nay lại có tiếng gõ cửa. Ba cái. Ngừng. Ba cái nữa."','"Tôi không mở."']]]},
 {t:'Sáu Thẹo',d:15,w:'lang',hint:'Dân làng xì xào: có một gã mặt thẹo hỏi thăm cháu ở làng.',st:[
  ['s','sau',['Ờ, cháu của bà già vườn sen đây hả. Trông hiền ha.','Tao là Sáu. Người ta kêu Sáu Thẹo, vì cái vết trên mặt này nè.','Nói thẳng: ông ngoại mày nợ tao. Đất đó là của tao. Tao trả mày năm ngàn, coi như tiền xe về thành phố.','...Không bán hả?','Bà mày cũng trả lời y chang vậy đó.','Đêm ở quê dài lắm, cháu. Nghe tiếng gì ngoài vườn cũng đừng có mở cửa nha.']],
  ['n','Từ đêm nay',['Sáu Thẹo bỏ đi, huýt sáo. Đầu làng có mấy gã đeo mặt nạ đen đứng chờ hắn.','Từ giờ, đêm xuống, bọn Mặt Nạ Đen sẽ lảng vảng quanh vườn. Mang theo vũ khí, thắp đèn quanh ruộng.']]],
  fx:()=>{S.bm.mn=1}},
 {t:'Nhật ký của bà, trang 2',d:18,w:'morn',st:[['n','Nhật ký của bà',['Trang cuối cùng, nét chữ run hơn hẳn những trang trước.','"Tôi đã viết di chúc, gửi Cụ Đồ giữ. Đất này chỉ về tay người trong nhà nếu người đó về ở, làm vườn trọn một năm."','"Không ai về thì đất thành đất bỏ hoang. Thằng Sáu cầm tờ giấy nợ giả là lấy được."','"Nó không cần đất. Nó cần cái giếng. Ông nhà tôi kể dưới đáy giếng có thứ người ta giấu từ thời chiến tranh."','"Tôi đã viết thư gọi cháu về. Tôi không dám kể hết, sợ cháu không dám về."','"Cháu tha lỗi cho bà."']]]},
 {t:'Còn bảy đêm',d:22,w:'morn',st:[['n','Sáng nay',['Bù nhìn ngoài ruộng đang đội cái nón lá của bà.','Bạn nhớ rõ cái nón đó treo trong nhà, ngay trên bàn thờ.','Trên cửa có ai lấy dao khắc mấy chữ, sâu hoắm:','"CÒN BẢY ĐÊM."']]],
  fx:()=>{S.bm.raid=S.days+7}},
 {t:'Đêm thứ bảy',d:29,w:'raid',st:[['n','Đêm thứ bảy',['Chuông gió ngoài hiên kêu loạn lên.','Ở cuối vườn, từng ngọn đuốc một bật sáng.','Tiếng Sáu Thẹo cười khùng khục: "Tao nói rồi. Đêm ở quê dài lắm."']],
  ['n','Sáu Thẹo gục',['Sáu Thẹo ngã quỵ giữa ruộng, ngọn đuốc lăn lóc trên đất ướt.','Một tờ giấy gấp tư rơi ra từ túi áo hắn: tờ giấy nợ.','Bọn đàn em vứt đuốc, chạy tán loạn vào bóng tối.']]]},
 {t:'Sự thật',d:0,w:'lang',hint:'Cụ Đồ đang chờ cháu ở làng. Mang theo tờ giấy nợ.',st:[
  ['s','cudo',['Đưa lão coi tờ giấy nợ... Phải rồi. Chữ ký nghiêng phải. Ông ngoại cháu viết tay trái, cả làng ai cũng biết.','Anh Khoa đã chèo ghe lên huyện báo công an. Sáng nay người ta còng thằng Sáu đi rồi.','Còn thứ dưới đáy giếng... ông ngoại cháu vớt lên từ lâu lắm rồi. Nó đang nằm yên trong Đình, chờ đúng ngày bà cháu dặn.','Bà cháu không gọi cháu về để giữ vàng đâu. Bả gọi cháu về để giữ nhà.'],'happy'],
  ['s','cudo',['À mà... có chuyện này lão chưa kể.','Đêm cháu đánh nhau với tụi nó, lão đứng ở đầu ngõ. Lão thấy một bà cụ đứng ở góc vườn, cầm cây đèn dầu, soi đường cho cháu.','Lão gọi. Bà không quay lại. Lão chớp mắt, bà không còn ở đó nữa.','Thôi... chắc lão già rồi, mắt kém.'],'sad'],
  ['n','Hết chuyện nhà ngoại',['Đêm đó, lần đầu tiên từ khi về quê, chuông gió ngoài hiên kêu rất khẽ. Như có ai vừa đi ngang qua và mỉm cười.','Đám đàn em của Sáu Thẹo vẫn còn lảng vảng. Đêm vẫn dài. Nhưng giờ bạn biết mình ở lại đây để làm gì.']]],
  fx:()=>{takeItem('giayno',1);S.gold+=2000;if(ITEMS.denlong)addItem('denlong',3);toast('Dân làng góp 2.000đ và 3 cái đèn lồng để giữ vườn.','lv')}}];
const BM_RAID=9;

function bmInit(){if(!S)return;S.bm=S.bm||{ch:0,last:-1,read:[]};S.bm.read=S.bm.read||[]}
for(const fn of['newGame','loadGame']){const f=window[fn];window[fn]=function(...a){const r=f.apply(this,a);bmInit();return r}}
function bmDone(i,steps){S.bm.ch=i+1;S.bm.last=S.days;if(!S.bm.read.includes(i))S.bm.read.push(i);S.bm.alt=S.bm.alt||{};if(steps===BM[i].alt)S.bm.alt[i]=1;const fx=BM[i].fx;if(fx)fx();if(typeof save==='function')save()}
function bmPlay(i,steps){G.bmBusy=1;bmRun(steps||BM[i].st,()=>{G.bmBusy=0;bmDone(i,steps)})}
const bmFree=()=>mode==='play'&&S&&S.bm&&!G.pause&&!PN&&$('#dlg').hidden&&!G.zz&&!G.fish&&!G.bmBusy;

// ---- bóng trắng ở giếng
const BM_GH={x:14.7,y:7.1};
function bmGhostOn(){const c=BM[S.bm.ch];return c&&c.w==='night'&&S.map==='farm'&&S.days>=c.d&&S.days>S.bm.last&&S.min>=22*60}
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!S||!S.bm||m.id!=='farm'||!bmGhostOn()||G.bmGhostGone)return;D.push([BM_GH.y,9,x=>{
 const X=BM_GH.x*16,Y=BM_GH.y*16,turn=G.bmGhostT>0;x.globalAlpha=.75+Math.sin(G.t*3)*.15;
 drawPerson(x,X,Y+Math.sin(G.t*1.5),{skin:'#f4f4f0',hair:'#0a0a0a',shirt:'#f2f2ee',pants:'#f2f2ee',long:1},turn?0:1,0,0);
 if(turn){x.fillStyle='#f4f4f0';x.fillRect(X-4,Y-25,8,8)}x.globalAlpha=1}])}}

// ---- vòng cập nhật: phát chương khi tới lúc
let bmT=0;
{const f=update;update=function(dt){f(dt);if(!bmFree())return;
 if(G.bmGhostT>0){G.bmGhostT-=dt;if(G.bmGhostT<=0){G.bmGhostGone=1;bmPlay(S.bm.ch)}return}
 if(G.bmRaid)return bmRaidTick(dt);
 bmT-=dt;if(bmT>0)return;bmT=.5;const i=S.bm.ch,c=BM[i];if(!c)return;
 const ready=S.days>=c.d&&S.days>S.bm.last;if(!ready)return;
 if(c.w==='morn'&&S.min<11*60)return bmPlay(i);
 if(c.w==='lang'&&S.map==='lang'&&S.min<18*60)return bmPlay(i);
 if(c.w==='night'){if(S.days>=c.d+3&&S.min<11*60)return bmPlay(i,c.alt);
  if(bmGhostOn()&&!G.bmGhostGone&&Math.hypot(S.px-BM_GH.x,S.py-BM_GH.y)<3.3){G.bmGhostT=.7;sfx('no')}return}
 if(c.w==='raid'&&S.map==='farm'&&kxNight()&&S.days>=(S.bm.raid||c.d)&&!G.bmRaidCd)return bmRaidStart()}}

// ---- đêm đột kích
function bmSpawnNear(k,hp,d0){const m=curMap();for(let t=0;t<80;t++){const a=Math.random()*6.283,d=Math.max(2.5,d0-t/16)+Math.random()*2,x=S.px+Math.cos(a)*d,y=S.py+Math.sin(a)*d;
  if(x<1||y<1||x>m.w-2||y>m.h-2||blocked(m,x,y)||m.get(Math.floor(x),Math.floor(y))==='W')continue;
  G.kx.push({k,x,y,hp,mx:hp,sp:KX[k].sp,t:0,dir:0,walk:0,st:'come',cd:1,loot:[],gold:0,fl:0,life:0});return true}return false}
function bmRaidGo(){const lv=kxLv();G.bmBossDown=0;if(!bmSpawnNear('sautheo',110+lv*10,6))return;
 bmSpawnNear('matna',Math.round(44*(1+lv*.12)),7);if(lv>=4)bmSpawnNear('matna',Math.round(44*(1+lv*.12)),8);
 G.bmRaid=1;toast('Sáu Thẹo kéo bọn Mặt Nạ Đen tới! Cầm vũ khí lên!');sfx('no')}
function bmRaidStart(){if(G.bmRaidShown)return bmRaidGo();G.bmBusy=1;bmNote(BM[BM_RAID].st[0][1],BM[BM_RAID].st[0][2],()=>{G.bmBusy=0;G.bmRaidShown=1;bmRaidGo()})}
function bmRaidTick(){if(G.bmBossDown){G.bmRaid=0;G.bmBossDown=0;S.st.sautheo=1;addItem('giayno',1);G.kx.forEach(q=>{if(q.k!=='sautheo'){q.st='flee';q.life=0}});
  G.bmBusy=1;bmNote(BM[BM_RAID].st[1][1],BM[BM_RAID].st[1][2],()=>{G.bmBusy=0;bmDone(BM_RAID)});return}
 if(S.map!=='farm'||!G.kx.some(q=>q.k==='sautheo')){G.bmRaid=0;G.bmRaidCd=1;toast('Sáu Thẹo cười khẩy bỏ đi: "Đêm mai tao quay lại."')}}
// ngất hay đi khỏi vườn: đêm sau đánh lại
{const f=sleep;sleep=function(...a){const d0=S&&S.days;const r=f.apply(this,a);try{bmInit();G.bmRaid=0;G.bmRaidCd=0;G.bmRaidShown=0;G.bmGhostGone=0;G.bmGhostT=0;
 if(!S||S.days===d0)return r;const F=G.maps.farm,c=BM[S.bm.ch],lv=kxLv(),notes=S.summary&&S.summary.notes;
 if(c&&c.hint&&S.days>=c.d&&S.days>S.bm.last&&notes)notes.push(c.hint);
 // đêm đột kích bị bỏ lỡ: chúng phá ruộng
 const raidMiss=c&&c.w==='raid'&&S.days>(S.bm.raid||c.d);
 if(raidMiss&&notes)notes.push('Đêm qua đuốc cháy rực cuối vườn. Bọn Sáu Thẹo phá ruộng rồi bỏ đi, để lại lời nhắn: "Tối nay tao quay lại." Đêm nay hãy ra vườn chờ chúng.');
 // côn đồ phá đám ruộng non, càng về sau càng hay phá
 if(F&&(raidMiss||lv>=1&&Math.random()<Math.min(.5,.06+lv*.05))){const L=Object.keys(F.obj).filter(k=>{const o=F.obj[k];if(!o||o.k!=='crop'||!o.c||o.c.ripe)return false;const[x,y]=k.split(',').map(Number);return!kxLit(F,x,y,5)});
  if(L.length&&!(S.pet&&!raidMiss&&Math.random()<.5)){const n=Math.min(L.length,1+(Math.random()*(1+lv/2)|0)+(raidMiss?2:0));for(let i=0;i<n;i++)delete F.obj[L.splice(Math.random()*L.length|0,1)[0]];
   if(notes&&!raidMiss)notes.push('Đêm qua côn đồ vào vườn đạp nát '+n+' cây non. Thắp đèn quanh ruộng cho chúng ngại.')}}
 // báo khi kẻ xấu đông hơn
 if(lv>(S.bm.lv||0)){S.bm.lv=lv;if(notes)notes.push(lv<3?'Dạo này kẻ xấu ban đêm có vẻ gan hơn.':lv<6?'Kẻ xấu ban đêm kéo tới đông hơn, ra tay mạnh hơn. Trời vừa tối là chúng đã lảng vảng.':'Làng đồn bọn côn đồ đang tụ về Sen Hạ. Đêm nào cũng phải canh vườn.')}}catch(e){console.warn(e)}return r}}

// ---- đọc lại: cầm sổ bấm nút
{const f=act;act=function(){const it=selItem();if(it&&it.id==='sobimat'&&!G.pause&&!G.fish&&!(G.kx&&G.kx.length)){bmInit();return ui.open('bimat')}return f()}}
PANELS.bimat=()=>{bmInit();const R=[...S.bm.read].sort((a,b)=>a-b);
 return['Sổ chuyện nhà ngoại',R.length?'<div class="cols c3">'+R.map(i=>`<div class="sr"><div><b>${esc(BM[i].t)}</b></div><button class="sb" data-bmr="${i}">Đọc</button></div>`).join('')+'</div>'+(BM[S.bm.ch]?'<p class="dim">Chuyện vẫn chưa hết...</p>':''):'<p class="dim">Chưa có gì.</p>',1]};
$('#pn').addEventListener('click',e=>{if(PN!=='bimat')return;const t=e.target.closest('[data-bmr]');if(!t)return;const i=+t.dataset.bmr,c=BM[i];if(!c)return;
 const st=S.bm.alt&&S.bm.alt[i]&&c.alt?c.alt:c.st;ui.close();bmRun(st)});
{const st=document.createElement('style');st.textContent='.let.bmk b{color:#7a1a1a}';document.head.appendChild(st)}
GOALS.push({k:'bmsau',n:'Đánh gục Sáu Thẹo trong đêm đột kích',t:s=>s.st&&s.st.sautheo>=1},{k:'bmhet',n:'Biết hết chuyện nhà ngoại',t:s=>s.bm&&s.bm.ch>=BM.length});
