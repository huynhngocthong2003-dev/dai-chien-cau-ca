'use strict';
// ================= TRANG BỊ: 8 BẬC · 12 Ô · DÒNG PHỤ · NỘI TẠI · NÂNG CẤP +15 · BỘ THEO VAI TRÒ =================
// 5 ô chính (Vũ khí, Mũ, Giáp, Giày, Phụ kiện lưng) giữ nguyên dòng đồ cũ vì gắn với ngoại hình nhân vật.
// 7 ô mới (Găng, Quần, Nhẫn 1, Nhẫn 2, Dây chuyền, Ấn chú, Di vật) là đồ ngẫu nhiên: mỗi món có dòng chính,
// dòng phụ, thuộc tính đặc biệt, nội tại và có thể thuộc một bộ (Long Vương, Huyết Ma, Thánh Quang, Ảnh Sát, Phong Ấn).
// Cả 12 ô dùng chung hệ nâng cấp +0…+15 có rủi ro, bảo hiểm (Bùa Hộ Ấn), may mắn tích luỹ và Điểm Bảo Hộ.
// Mọi chỉ số công/máu của trang bị vẫn đi qua đường cong giảm dần (balance.js): đồ chỉ chiếm khoảng 30% sức mạnh.

// ---------- bậc ----------
const G3T=[null,
 {n:'Thông thường',e:'Common',c:'#b9c3cf',sub:0,d:'Rơi từ quái thường. Chỉ có chỉ số cơ bản.'},
 {n:'Không phổ biến',e:'Uncommon',c:'#5ee07a',sub:1,d:'Có thêm một dòng chỉ số phụ.'},
 {n:'Hiếm',e:'Rare',c:'#4f9dff',sub:2,d:'Có thuộc tính đặc biệt dùng cho đánh trùm: bắt đầu định hình lối chơi.'},
 {n:'Sử thi',e:'Epic',c:'#c46bff',sub:2,d:'Có nội tại riêng và hiệu ứng chiến đấu. Có thể thuộc một Bộ.'},
 {n:'Huyền thoại',e:'Legendary',c:'#ffb13d',sub:3,d:'Có kỹ năng bị động độc quyền.'},
 {n:'Thần thoại',e:'Mythic',c:'#ff5a7a',sub:3,d:'Chỉ rơi từ Hầm ngục khó và trùm cấp cao.'},
 {n:'Thần khí',e:'Divine',c:'#fff08a',sub:4,d:'Nội tại làm thay đổi cách chiến đấu.'},
 {n:'Cổ đại',e:'Ancient',c:'#3affd8',sub:4,d:'Cực hiếm, gắn với trùm bí mật và thử thách ẩn.'}];
const G3_MM=[0,1,1.35,1.75,2.25,2.9,3.7,4.7,6],G3_SM=[0,1,1.15,1.3,1.5,1.75,2.05,2.4,2.8];

// ---------- ô ----------
const G3_SL=['g','p','r1','r2','n','s','x'];
const G3_SN={g:'Găng',p:'Quần',r1:'Nhẫn 1',r2:'Nhẫn 2',n:'Dây chuyền',s:'Ấn chú',x:'Di vật'};
const G3_TY=sl=>sl[0]; // r1/r2 -> r
const G3_TN={g:'Găng',p:'Quần',r:'Nhẫn',n:'Dây chuyền',s:'Ấn chú',x:'Di vật'};
const G3_NOUN={g:['Găng Tay','Hộ Thủ','Quyền Sáo','Bao Tay'],p:['Quần Giáp','Hộ Thối','Chiến Khố','Xà Cạp'],r:['Nhẫn','Giới Chỉ','Ban Chỉ'],
 n:['Dây Chuyền','Mặt Dây','Bùa Hộ Mệnh','Chuỗi Ngọc'],s:['Ấn Chú','Phù Ấn','Linh Phù','Bùa Chú'],x:['Di Vật','Cổ Vật','Thánh Tích','Hài Cốt Thần']};
const G3_ADJ=[null,['Sờn','Cũ','Thô','Mộc'],['Sắt','Bạc','Gió','Lữ Khách'],['Lam Ngọc','Sương Giá','Hổ Phách','Thợ Săn'],['Huyết Nguyệt','Lôi Đình','Bóng Đêm','Liệt Hỏa'],
 ['Hoàng Kim','Thiên Lang','Phượng Vũ','Long Lân'],['Tinh Hà','Thái Hư','Minh Vương','Cửu U'],['Thiên Đế','Hằng Cổ','Vạn Tượng','Thần Phạt'],['Hồng Hoang','Thái Sơ','Nguyên Thủy','Vô Danh']];
// dòng chính của từng loại
const G3_MAIN={g:['dmg',.06],p:['hp',.07],r:['crit',.008],n:['main',5],s:['cdr',.016],x:['boss',.06]};

// ---------- chỉ số ----------
// q: đi vào chỉ số trang bị chung (bị nén giảm dần); còn lại là chỉ số chiến đấu riêng (có trần)
const G3K={dmg:{n:'Công kích',q:1,v:.035},hp:{n:'Máu tối đa',q:1,v:.045},main:{n:'Chỉ số chính',q:1,v:3,flat:1},crit:{n:'Tỉ lệ chí mạng',q:1,v:.01},
 aspd:{n:'Tốc đánh',q:1,v:.025},spd:{n:'Tốc chạy',q:1,v:.02},cdr:{n:'Giảm hồi chiêu',q:1,v:.01},def:{n:'Giảm sát thương',q:1,v:.01},
 critdmg:{n:'Sát thương chí mạng',v:.05,cap:2.5},boss:{n:'Sát thương lên Trùm',v:.03,cap:1.5},leech:{n:'Hút máu',v:.004,cap:.08},
 pen:{n:'Xuyên giáp',v:.035,cap:1,raid:1,d:'Thêm sát thương lên trùm và quái tinh anh; phá Giáp Thần nhanh hơn.'},
 weak:{n:'Sát thương điểm yếu',v:.05,cap:1.5,raid:1,d:'Thêm sát thương khi trùm đang vỡ thế (PHÁ GIÁP) hoặc bị khống chế.'},
 crres:{n:'Kháng đòn hiểm',v:.03,cap:.6,raid:1,d:'Giảm sát thương tối thiểu và sát thương đòn mạnh của trùm. Dành cho đỡ đòn.'},
 sres:{n:'Kháng phá giáp',v:.06,cap:.9,raid:1,d:'Giảm hiệu lực Phá Giáp của trùm lên bạn.'},
 heal:{n:'Hiệu quả hồi máu',v:.05,cap:1.5,raid:1,d:'Tăng mọi lượng máu bạn được hồi.'},
 clean:{n:'Giải hiệu ứng',v:.06,cap:.9,raid:1,d:'Rút ngắn Lời Nguyền; mỗi lần dùng kỹ năng có cơ hội tự giải nguyền.'},
 sbrk:{n:'Phá khiên',v:.06,cap:2,raid:1,d:'Tăng sát thương vào Giáp Thần của trùm.'},
 cc:{n:'Khống chế',v:.05,cap:1.5,raid:1,d:'Bào thế trùm nhanh hơn, ngắt Triệu Hồi dễ hơn, choáng quái lâu hơn.'},
 cres:{n:'Kháng nguyền',v:.06,cap:.9,raid:1,d:'Giảm máu mất mỗi giây do Lời Nguyền.'}};
const G3_RAID=Object.keys(G3K).filter(k=>G3K[k].raid);
const g3fv=(k,v)=>G3K[k]&&G3K[k].flat?'+'+Math.round(v):'+'+(Math.round(v*1000)/10).toString().replace('.',',')+'%';

// ---------- bộ ----------
const G3SET={
 lv:{n:'Long Vương',role:'Đỡ đòn',c:'#ffb13d',w:['crres','sres','hp','def','cres'],b:{2:{hp:.12},4:{crres:.15,sres:.3},6:{def:.06,hp:.1}},
  e8:'Long Vương Hộ Giá: mỗi khi dùng kỹ năng lúc đánh trùm (hồi 12 giây), bạn và đồng đội đứng gần giảm 30% sát thương của trùm trong 6 giây.'},
 hm:{n:'Huyết Ma',role:'Sát thương',c:'#ff3040',w:['dmg','crit','critdmg','pen','boss'],b:{2:{dmg:.1},4:{critdmg:.2,leech:.02},6:{pen:.2,boss:.1}},
  e8:'Huyết Ma Cuồng Huyết: mỗi đòn chí mạng tích 1 tầng (tối đa 10, mỗi tầng +4% sát thương). Đủ 10 tầng thì mất 1,5% máu mỗi giây.'},
 tq:{n:'Thánh Quang',role:'Hồi máu',c:'#fff1a8',w:['heal','cdr','clean','hp','cres'],b:{2:{heal:.2},4:{cdr:.08,cres:.3},6:{clean:.35,heal:.15}},
  e8:'Thánh Quang Hộ Mệnh: dùng kỹ năng thì hồi 8% máu cho đồng đội đứng gần và giải nguyền cho họ (hồi 10 giây). Máu bạn tụt dưới 25% thì tự hồi 35% (hồi 90 giây).'},
 as:{n:'Ảnh Sát',role:'Sát thủ',c:'#b45cff',w:['crit','critdmg','weak','spd','aspd'],b:{2:{crit:.06},4:{weak:.3},6:{critdmg:.25,spd:.06}},
  e8:'Ảnh Sát Tuyệt Kỹ: sau khi né hoàn hảo, đòn kế tiếp chắc chắn chí mạng và gây gấp 2,5 lần sát thương.'},
 pa:{n:'Phong Ấn',role:'Hỗ trợ',c:'#5fe3ff',w:['sbrk','cc','clean','cdr','pen'],b:{2:{cc:.2},4:{sbrk:.35},6:{clean:.2,pen:.15}},
  e8:'Phong Ấn Trấn Hồn: làm trùm vỡ thế hoặc phá Giáp Thần thì trùm nhận thêm 15% sát thương trong 8 giây (cả tổ đội).'}};
const G3SK=Object.keys(G3SET);

// ---------- nội tại ----------
const G3P={
 longhon:{t:4,n:'Long Hồn',d:s=>`Mỗi 5 đòn trúng tích 1 tầng Long Hồn. Đủ 5 tầng, đòn kế tiếp nổ thêm ${Math.round(250*s)}% sát thương quanh mục tiêu nhưng bạn mất 5% máu hiện tại.`},
 bang:{t:4,n:'Hàn Băng',d:s=>`${Math.round(12*s)}% khi đánh trúng: đóng băng quái 1 giây; với trùm thì bào thêm thế đứng.`},
 loi:{t:4,n:'Lôi Đình',d:s=>`${Math.round(10*s)}% khi đánh trúng: sét lan sang 3 kẻ gần, mỗi kẻ ${Math.round(60*s)}% sát thương.`},
 gai:{t:4,n:'Gai Nhọn',d:s=>`Phản lại ${Math.round(20*s)}% sát thương nhận vào kẻ đánh.`},
 phong:{t:4,n:'Gió Lốc',d:s=>`Né hoàn hảo: hồi ${Math.round(15*s)} Nộ và ${Math.round(20*s)}% năng lượng.`},
 huyet:{t:5,n:'Huyết Khế',d:s=>`Hạ quái hồi ${(3*s).toFixed(1).replace('.',',')}% máu tối đa. Đánh trùm hút ${(1*s).toFixed(1).replace('.',',')}% sát thương gây ra.`},
 thuan:{t:5,n:'Thần Thuẫn',d:s=>`Mỗi 20 giây nhận khiên ${Math.round(12*s)}% máu tối đa.`},
 tram:{t:5,n:'Trảm Thủ',d:s=>`+${Math.round(40*s)}% sát thương lên kẻ địch dưới 25% máu.`},
 nguyet:{t:5,n:'Nguyệt Ảnh',d:s=>`Né hoàn hảo giảm ${Math.round(30*s)}% thời gian hồi chiêu còn lại của mọi kỹ năng.`},
 thienph:{t:6,n:'Thiên Phạt',d:s=>`Đòn chí mạng có 15% gọi cột sáng gây ${Math.round(250*s)}% sát thương diện rộng (hồi 3 giây).`},
 batdiet:{t:6,n:'Bất Diệt',d:s=>`Nhận đòn chí tử thì còn 1 máu và bất tử 2 giây (hồi ${Math.round(120/s)} giây).`},
 kiemkhi:{t:7,n:'Kiếm Khí Vô Hình',d:s=>`Đòn trúng có 20% phóng luồng kiếm khí xuyên thẳng 650 bước, gây ${Math.round(60*s)}% sát thương mọi kẻ trên đường: đánh gần cũng với tới xa.`},
 cuongtam:{t:7,n:'Cuồng Tâm',d:s=>`Không dùng được Bình Máu. Mỗi đòn trúng hồi ${(1.2*s).toFixed(1).replace('.',',')}% máu tối đa (tối đa 5 lần mỗi giây), sát thương +${Math.round(15*s)}%. Phải đánh liên tục để sống.`},
 nghichthoi:{t:7,n:'Nghịch Thời',d:s=>`Né hoàn hảo đóng băng mọi quái quanh 450 bước trong 1,5 giây và bào ${Math.round(20*s)}% thế đứng của trùm.`},
 hongmong:{t:8,n:'Hồng Mông',d:s=>`Cứ 8 giây, đòn kế tiếp vào trùm gây thêm ${(4*s).toFixed(1).replace('.',',')}% máu tối đa của trùm (tối đa 25 lần công); vào quái thường gây gấp 3.`},
 thaicuc:{t:8,n:'Thái Cực',d:s=>`Máu dưới 50%: +${Math.round(50*s)}% sát thương. Máu từ 50% trở lên: giảm ${Math.round(Math.min(40,25*s))}% sát thương nhận.`}};
const G3P_T={};for(const k in G3P)(G3P_T[G3P[k].t]=G3P_T[G3P[k].t]||[]).push(k);

// ---------- nguồn rơi ----------
// tỉ lệ gốc cho một lần quay (tổng 100%) và bảng riêng của từng nguồn
const G3_BASE=[0,50,25,15,7,2.5,.45,.049,.001];
const G3_SRC={
 norm:{n:'Quái thường',ch:.025,w:[0,67,33]},
 elite:{n:'Quái tinh anh',ch:.25,w:[0,0,30,60,10]},
 dung:{n:'Hầm ngục',ch:1,w:[0,0,0,65,33,2]},
 mini:{n:'Trùm nhỏ (Tháp, mỗi 5 tầng)',ch:1,w:[0,0,0,0,85,15]},
 world:{n:'Trùm thế giới (trùm ẩn đi lang thang)',ch:1,w:[0,0,0,0,0,90,10]},
 raid:{n:'Trùm vùng 1–10 (raid)',ch:1,w:[0,0,0,0,50,42,8]},
 high:{n:'Trùm cấp cao (vùng 11 trở lên)',ch:1,w:[0,0,0,0,0,55,40,5]},
 sec:{n:'Trùm bí mật (Cuồng Bạo ở vùng cao, trùm ẩn ở vùng cao)',ch:1,w:[0,0,0,0,0,0,70,29.5,.5]},
 hb:{n:'Ẩn Vương',ch:1,w:[0,0,0,0,0,40,52,8]},
 hbs:{n:'Ẩn Vương vùng cao',ch:1,w:[0,0,0,0,0,0,50,45,5]}};
// bảo hiểm (pity): sau N lần không ra bậc đó thì lần kế tiếp chắc chắn ra
const G3_PITY={leg:{n:'Huyền thoại',t:5,N:30,src:['dung','mini','world']},myth:{n:'Thần thoại',t:6,N:15,src:['raid']},div:{n:'Thần khí',t:7,N:40,src:['high']},anc:{n:'Cổ đại',t:8,N:120,src:['sec']}};

// ---------- trạng thái ----------
function g3S(){if(!S.g3)S.g3={};const g=S.g3;g.bag=g.bag||[];g.eq=g.eq||{};g.uid=g.uid||1;g.charm=g.charm||0;g.bp=g.bp||0;g.luck=g.luck||{};g.pity=g.pity||{};
 g.cset=g.cset||{};g.csub=g.csub||{};g.lo=g.lo||[null,null,null];g.prot=g.prot??1;if(S.mat&&S.mat.hon==null)S.mat.hon=0;return g}
const g3Find=u=>S&&S.g3?S.g3.bag.find(i=>i.u===u):null;
const g3Eq=()=>{const g=g3S(),o=[];for(const sl of G3_SL){const it=g.eq[sl]&&g3Find(g.eq[sl]);if(it)o.push(it)}return o};
const g3Il=()=>Math.max(1,(G&&G.inst&&G.inst.ri!=null?G.inst.ri:(REG?REG.id:0))+1);
if(typeof MAT_N!=='undefined')MAT_N.hon='Tinh Hồn';if(typeof MATI!=='undefined')MATI.hon='#c9a8ff';

// ---------- tạo đồ ----------
const g3R=a=>a[Math.floor(Math.random()*a.length)];
function g3Pick(w){let s=0;for(const x of w)s+=x||0;let r=Math.random()*s;for(let i=0;i<w.length;i++){r-=w[i]||0;if(r<0)return i}return w.length-1}
function g3RollSub(it,raidOnly){const own=new Set([it.m[0],...it.sub.map(s=>s[0])]);let pool=(raidOnly?G3_RAID:Object.keys(G3K)).filter(k=>!own.has(k));if(!pool.length)return;
 let k;if(it.set&&Math.random()<.6){const w=G3SET[it.set].w.filter(x=>!own.has(x)&&(!raidOnly||G3K[x].raid));k=w.length?g3R(w):g3R(pool)}else k=g3R(pool);
 const v=G3K[k].v*G3_SM[it.t]*(1+.03*Math.min(it.il,25))*(.7+Math.random()*.6);it.sub.push([k,G3K[k].flat?Math.max(1,Math.round(v)):+v.toFixed(4)])}
function g3Make(t,type,il,o={}){const g=g3S();type=type||g3R(['g','p','r','n','s','x']);const M=G3_MAIN[type];
 const it={u:g.uid++,ty:type,t,il:il||1,n:g3R(G3_NOUN[type])+' '+g3R(G3_ADJ[t]),m:[M[0],+(M[1]*G3_MM[t]*(1+.05*Math.min(il||1,25))*(.9+Math.random()*.2)).toFixed(4)],sub:[],e:0};
 if(t>=4&&(o.set||Math.random()<.5))it.set=o.set||g3R(G3SK);
 if(t>=3)g3RollSub(it,true); // thuộc tính đặc biệt
 while(it.sub.length<G3T[t].sub)g3RollSub(it);
 if(t>=4){const pool=G3P_T[t]||G3P_T[4];it.p=g3R(pool)}
 if(it.set)it.n+=' · '+G3SET[it.set].n;return it}
function g3Give(it,src){const g=g3S();g.bag.push(it);let cap=80;
 if(g.bag.length>cap){const eqU=new Set(Object.values(g.eq));const c=g.bag.filter(i=>!eqU.has(i.u)&&!i.lk&&i!==it).sort((a,b)=>a.t-b.t||a.e-b.e)[0];if(c){g3Salvage(c,1);callout('Túi đầy · tự phân giải '+c.n,'#c9a8ff')}}
 const T=G3T[it.t];callout('✦ '+T.n+': '+it.n,T.c,P?P.x:0,(P?P.y:0)-170,it.t>=4?1:0);
 if(it.t>=5){sfx('ult');try{ui.sys('<b style="color:'+T.c+'">'+T.n.toUpperCase()+'</b> · '+esc(it.n),(src?esc(src)+'. ':'')+(it.p?'Nội tại: <b>'+G3P[it.p].n+'</b>. ':'')+'Xem ở Túi đồ → Phụ kiện · Bộ.','new')}catch(e){}}
 else sfx('ting');ui.gearDot=1;save()}
// quay theo nguồn, có bảo hiểm
function g3Drop(src,o={}){const Sx=G3_SRC[src];if(!Sx||Math.random()>Sx.ch)return null;const g=g3S();let t=g3Pick(Sx.w);if(t<1)t=1;
 for(const k in G3_PITY){const Q=G3_PITY[k];if(!Q.src.includes(src))continue;if(t>=Q.t)g.pity[k]=0;else{g.pity[k]=(g.pity[k]||0)+1;if(g.pity[k]>=Q.N){t=Q.t;g.pity[k]=0;callout('BẢO HIỂM: chắc chắn '+Q.n+'!',G3T[Q.t].c,P.x,P.y-200,1)}}}
 const it=g3Make(t,o.type,o.il||g3Il());g3Give(it,o.why||('Rơi từ '+Sx.n));return it}

// ---------- chỉ số món ----------
function g3MainV(it){const e=it.e||0;return it.m[1]*(1+.05*Math.min(e,9))*(e>=10?1.3:1)*(1+.1*Math.max(0,e-12))}
const g3PS=it=>it&&it.p?(1+.15*(it.t-G3P[it.p].t))*((it.e||0)>=7?1.3:1)*((it.e||0)>=15?1.25:1):0;
function g3ItemSt(it){const o={};const add=(k,v)=>o[k]=(o[k]||0)+v;add(it.m[0],g3MainV(it));for(const [k,v] of it.sub)add(k,v);return o}
// ô chính: dòng phụ mở ở +4/+5/+6, thức tỉnh +10
function g3CoreSub(sl){const g=g3S(),l=(S.enh||{})[sl]||0;let a=g.csub[sl]||(g.csub[sl]=[]);const need=Math.max(0,Math.min(3,l-3));
 while(a.length<need){const r=+(S.eq[sl]||'x0')[1]||1;const tmp={m:['_'],sub:a.slice(),t:Math.min(8,Math.max(1,r>=6?r-1:r)),il:REG?REG.id+1:1,set:g.cset[sl]};g3RollSub(tmp,a.length===0);a=tmp.sub;g.csub[sl]=a}
 return a.slice(0,need)}
function g3SetCount(){const n={};for(const it of g3Eq())if(it.set)n[it.set]=(n[it.set]||0)+1;const g=g3S();for(const sl of SLOTS){const k=g.cset[sl];if(k&&+((S.eq[sl]||'x0')[1])>=4)n[k]=(n[k]||0)+1}return n}
function g3Has8(k){return (g3SetCount()[k]||0)>=8}
// tổng chỉ số từ hệ mới
function g3Total(){const o={};const add=(k,v)=>o[k]=(o[k]||0)+v;if(!S)return o;g3S();
 for(const it of g3Eq()){const st=g3ItemSt(it);for(const k in st)add(k,st[k])}
 for(const sl of SLOTS){for(const [k,v] of g3CoreSub(sl))add(k,v);const l=(S.enh||{})[sl]||0;
  if(l>=10){const st=itemInfo(S.cls,S.eq[sl]).st,m=.3+.1*Math.max(0,l-12);for(const k in st)if(G3K[k]&&G3K[k].q)add(k,st[k]*m)}}
 const sc=g3SetCount();for(const k in sc){const B=G3SET[k].b;for(const n of [2,4,6])if(sc[k]>=n)for(const s in B[n])add(s,B[n][s])}return o}
let G3TOT={};
const g3v=k=>{const v=(D&&D.g3&&D.g3[k])||0;return v};
const _eqStatsG3=eqStats;eqStats=function(){const Q=_eqStatsG3.apply(this,arguments);try{G3TOT=g3Total();for(const k in G3TOT)if(G3K[k]&&G3K[k].q)Q[k]=(Q[k]||0)+G3TOT[k]}catch(e){console.error(e)}return Q};
const _drvG3=derive;derive=function(){const d=_drvG3.apply(this,arguments);const T=G3TOT||{};d.g3={};
 for(const k in T){const K=G3K[k];if(!K||K.q)continue;const v=Math.min(K.cap||9,T[k]);if(k==='critdmg')d.sk.critdmg=(d.sk.critdmg||0)+v;else if(k==='leech')d.sk.leech=(d.sk.leech||0)+v;else if(k==='boss')d.boss=(d.boss||0)+v;else d.g3[k]=v}
 d.g3p={};const pa={};for(const it of g3Eq())if(it.p)(pa[it.p]=pa[it.p]||[]).push(g3PS(it));for(const k in pa){const a=pa[k].sort((x,y)=>y-x);d.g3p[k]=a[0]+.25*a.slice(1).reduce((x,y)=>x+y,0)}d.g3s=g3SetCount();return d};
const g3P=k=>(D&&D.g3p&&D.g3p[k])||0;
const _powG3=power;power=function(){let v=_powG3();if(D&&D.g3)for(const k in D.g3)v+=D.g3[k]*900;if(D&&D.g3p)for(const k in D.g3p)v+=D.g3p[k]*1500;return Math.round(v)};

// ---------- chiến đấu ----------
const g3c=()=>P.g3||(P.g3={lh:0,lhS:0,hm:0,hmT:0,th:0,bd:0,tqR:0,tqC:0,lvC:0,lvA:0,hmg:0,ct:0,ctT:0,amb:0,thp:0,kk:0});
const _dmgG3=dmgFoe;dmgFoe=function(f,mul,o){o=o||{};if(!f||f.dead||!P||!D||o.raw!=null)return _dmgG3.call(this,f,mul,o);const F=FOES[f.type]||{},c=g3c();let m=1;
 if((F.boss||f.elite)&&g3v('pen'))m*=1+g3v('pen')*.5;
 if(F.boss&&(f.stagT>0||f.stun>0)&&g3v('weak'))m*=1+g3v('weak');
 if(g3P('tram')&&f.hp<f.max*.25)m*=1+.4*g3P('tram');
 if(g3P('thaicuc')&&P.hp<D.hp*.5)m*=1+.5*g3P('thaicuc');
 if(g3P('cuongtam'))m*=1+.15*g3P('cuongtam');
 if(g3Has8('hm')&&c.hm)m*=1+.04*c.hm;
 if(F.boss&&f.g3Mk>0)m*=1.15;
 if(c.amb&&g3Has8('as')){c.amb=0;m*=2.5;o={...o,crit:1};callout('ẢNH SÁT','#d8a8ff',f.x,f.y-150)}
 if(o.stagM||F.boss)o={...o,stagM:(o.stagM||1)*(1+g3v('cc'))};
 if(o.stun&&!F.boss)o={...o,stun:o.stun*(1+g3v('cc')*.5)};
 if(g3P('hongmong')&&c.hmg<=0&&f.type!=='dummy'){c.hmg=8;if(F.boss){const ex=Math.min(f.max*.04*g3P('hongmong'),D.atk*25);later(.05,()=>{if(!f.dead){_dmgG3(f,0,{raw:ex,dot:1});callout('HỒNG MÔNG','#3affd8',f.x,f.y-170,1)}})}else m*=3}
 const st0=f.stagT||0;const r=_dmgG3.call(this,f,mul*m,o);
 if(F.boss&&!(st0>0)&&f.stagT>0&&g3Has8('pa'))g3PaMark(f);
 return r};
function g3PaMark(f){f.g3Mk=8;callout('PHONG ẤN · trùm +15% sát thương nhận','#5fe3ff',f.x,f.y-200,1);g3Bc('pa',{})}
const _ipG3=itemProc;itemProc=function(f,a,crit){_ipG3.apply(this,arguments);try{g3OnHit(f,a,crit)}catch(e){console.error(e)}};
function g3Near(f,r,n){return G.foes.filter(g=>g!==f&&!g.dead&&g.type!=='dummy'&&Math.hypot(g.x-f.x,(g.y-f.y)*1.6)<r).slice(0,n)}
function g3OnHit(f,a,crit){if(!P||P.dead||!f||f.type==='dummy')return;const c=g3c(),F=FOES[f.type]||{};let s;
 if((s=g3P('longhon'))){c.lh++;if(c.lh>=5){c.lh=0;c.lhS++;if(c.lhS>=5){c.lhS=0;const x=f.x,y=f.y;P.hp=Math.max(1,P.hp-P.hp*.05);
  later(.05,()=>{for(const g of [f,...g3Near(f,130,8)])if(!g.dead)_dmgG3(g,0,{raw:D.atk*2.5*s,dot:1});fx('boom',x,y,{r:130,col:'#ffb13d',d:.5});ring(x,y,130,'#ffb13d');callout('LONG HỒN','#ffb13d',x,y-160,1);sfx('boom')})}}}
 if((s=g3P('bang'))&&Math.random()<.12*s){if(F.boss){f.stag=(f.stag||0)-D.atk*.6*s}else{f.frz=Math.max(f.frz||0,1);f.wind=0;f.lunge=0}sparkRise(f.x,f.y,'#bff4ff',8)}
 if((s=g3P('loi'))&&Math.random()<.1*s){for(const g of g3Near(f,320,3)){_dmgG3(g,0,{raw:D.atk*.6*s,dot:1});fx('zap',g.x,g.y-40,{d:.3})}sparks(f.x,f.y-40,'#9fdcff',8)}
 if((s=g3P('huyet'))&&F.boss&&a>0)P.hp=Math.min(D.hp,P.hp+a*.01*s);
 if((s=g3P('cuongtam'))&&c.ct<5){c.ct++;P.hp=Math.min(D.hp,P.hp+D.hp*.012*s)}
 if((s=g3P('kiemkhi'))&&Math.random()<.2&&c.kk<=0){c.kk=.5;const dir=P.face||1,x0=P.x,y0=P.y;
  for(const g of G.foes)if(!g.dead&&g.type!=='dummy'&&(g.x-x0)*dir>-20&&(g.x-x0)*dir<650&&Math.abs(g.y-y0)<70)_dmgG3(g,0,{raw:D.atk*.6*s,dot:1});
  fx('slash',x0+dir*200,y0-40,{d:.35,face:dir,r:220});sparks(x0+dir*120,y0-40,'#fff08a',6)}
 if(crit&&(s=g3P('thienph'))&&c.thp<=0&&Math.random()<.15){c.thp=3;const x=f.x,y=f.y;fx('pillar',x,y,{col:'rgba(255,240,170,1)',d:.6,r:60});
  later(.15,()=>{for(const g of [f,...g3Near(f,160,8)])if(!g.dead)_dmgG3(g,0,{raw:D.atk*2.5*s,dot:1});ring(x,y,160,'#fff0aa')})}
 if(crit&&g3Has8('hm')){c.hm=Math.min(10,c.hm+1);c.hmT=6}}
const _killG3=killFoe;killFoe=function(f){const r=_killG3.apply(this,arguments);try{const F=FOES[f.type]||{};if(!P||f.type==='dummy'||f.mir)return r;
 let s;if((s=g3P('huyet'))&&!F.boss)P.hp=Math.min(D.hp,P.hp+D.hp*.03*s);
 if(!F.boss&&!f.hb&&f.type!=='ghost'&&!(G.inst&&G.inst.kind))g3Drop(f.elite?'elite':'norm');
 if(f.hb){const sx=REG.id>=10?'hbs':'hb',nm=(typeof HBOSS!=='undefined'&&HBOSS[f.hb]?HBOSS[f.hb].n:'Ẩn Vương'),first=(S.hb||{})[f.hb]===1;later(.8,()=>g3Drop(sx,{why:'Hạ '+nm}));if(first)later(2.2,()=>g3Drop(sx,{why:'Lần đầu hạ '+nm}));g3S().charm++;later(1.4,()=>callout('+1 Bùa Hộ Ấn','#ffe27a',P.x,P.y-140))}}catch(e){console.error(e)}return r};
const _bkG3=bossKilled;bossKilled=function(f){const r=_bkG3.apply(this,arguments);try{if(f&&f.type===REG.boss&&!f.mir){const hi=REG.id>=10;
 later(2,()=>{g3Drop(hi?(f.enraged?'sec':'high'):'raid',{why:'Phần thưởng trùm '+((FOES[f.type]||{}).n||'')});if(Math.random()<.2){g3S().charm++;callout('+1 Bùa Hộ Ấn','#ffe27a',P.x,P.y-140)}})}}catch(e){console.error(e)}return r};
if(typeof dgWin==='function'){const _dgG3=dgWin;dgWin=function(I){const first=pgS().dg.last!==I.key;const r=_dgG3.apply(this,arguments);if(first){g3Drop('dung',{il:I.ri+1});later(.8,()=>g3Drop('dung',{il:I.ri+1}))}return r}}
if(typeof instU==='function'){const _iuG3=instU;instU=function(dt){const I=G.inst,f0=I&&I.kind==='tower'?I.floor:0;_iuG3(dt);if(I&&I.kind==='tower'&&I.floor>f0&&f0%5===0)g3Drop('mini',{il:Math.min(25,1+Math.floor(f0/4))})}}
// nhận đòn
const _hurtG3=hurtP;hurtP=function(dmg,src){const p=P;if(!p||p.dead)return _hurtG3.call(this,dmg,src);const c=g3c(),boss=src&&src.type&&FOES[src.type]&&FOES[src.type].boss;
 const perf=p.inv>0&&p.perfect>0;
 if(boss&&g3v('crres'))dmg*=1-g3v('crres')*.5;
 if(p.g3Lv>0&&boss)dmg*=.7;
 if((g3P('thaicuc'))&&p.hp>=D.hp*.5)dmg*=1-Math.min(.4,.25*g3P('thaicuc'));
 const h0=p.hp;const r=_hurtG3.call(this,dmg,src);
 if(perf&&!(p.perfect>0))g3OnPerfect();
 const lost=h0-p.hp;let s;
 if(lost>0&&(s=g3P('gai'))&&src&&!src.dead&&src.hp!=null)_dmgG3(src,0,{raw:lost*.2*s,dot:1});
 if(p.hp<=0&&(s=g3P('batdiet'))&&c.bd<=0){c.bd=120/s;p.hp=1;p.dead=0;p.inv=2;callout('BẤT DIỆT','#ff5a7a',p.x,p.y-150,1);ring(p.x,p.y,140,'#ff5a7a');sfx('ult')}
 if(p.hp>0&&p.hp<D.hp*.25&&g3Has8('tq')&&c.tqR<=0){c.tqR=90;const h=Math.round(D.hp*.35);p.hp=Math.min(D.hp,p.hp+h);p.rdCurse=0;num(p.x,p.y-96,'+'+h,'heal');callout('THÁNH QUANG HỘ MỆNH','#fff1a8',p.x,p.y-150,1);sfx('heal')}
 return r};
function g3OnPerfect(){const c=g3c();let s;
 if((s=g3P('phong'))){P.rage=Math.min(100,P.rage+15*s);P.mp=Math.min(D.mp,P.mp+D.mp*.2*s)}
 if((s=g3P('nguyet'))&&P.cd)for(let i=0;i<P.cd.length;i++)P.cd[i]*=1-Math.min(.8,.3*s);
 if((s=g3P('nghichthoi'))){for(const g of G.foes){if(g.dead||Dd(g,P)>450)continue;const F=FOES[g.type]||{};if(F.boss){g.stag=(g.stag||0)-(g.stagMax||F.stag||0)*.2*s}else{g.frz=Math.max(g.frz||0,1.5);g.wind=0;g.lunge=0}}ring(P.x,P.y,450,'#c8e8ff');callout('NGHỊCH THỜI','#c8e8ff',P.x,P.y-170,1)}
 if(g3Has8('as')){c.amb=1}}
// theo thời gian
let g3HpL=0;
const _updG3=update;update=function(dt){const h0=P&&!P.dead?P.hp:0;_updG3(dt);if(mode!=='play'||!P||!D||!S)return;const c=g3c();
 for(const k of ['th','bd','tqR','tqC','lvC','hmg','thp','kk'])if(c[k]>0)c[k]-=dt;c.ctT+=dt;if(c.ctT>=1){c.ctT=0;c.ct=0}
 if(P.g3Lv>0)P.g3Lv-=dt;if(G.boss&&G.boss.g3Mk>0)G.boss.g3Mk-=dt;
 let s;if((s=g3P('thuan'))&&c.th<=0){c.th=20;const v=Math.round(D.hp*.12*s);if((P.shield||0)<v){P.shield=v;callout('Thần Thuẫn','#bff4ff',P.x,P.y-130)}}
 if(g3Has8('hm')&&c.hm){c.hmT-=dt;if(c.hmT<=0){c.hm=0}else if(c.hm>=10&&!P.dead)P.hp=Math.max(1,P.hp-D.hp*.015*dt)}else if(c.hm&&!g3Has8('hm'))c.hm=0;
 // hiệu quả hồi máu
 const hl=g3v('heal');if(hl&&h0&&!P.dead&&P.hp>h0&&!(P.rdCurse>0))P.hp=Math.min(D.hp,P.hp+(P.hp-h0)*hl)};
// kỹ năng
const _castG3=cast;cast=function(i){const c0=P&&P.cd?P.cd[i]:0;const r=_castG3.apply(this,arguments);try{if(!P||!P.cd||!(P.cd[i]>c0+.01))return r;const c=g3c();
 if(P.rdCurse>0&&g3v('clean')&&Math.random()<g3v('clean')){P.rdCurse=0;callout('Tự giải nguyền','#fff3a0',P.x,P.y-150)}
 if(g3Has8('lv')&&G.boss&&!G.boss.dead&&c.lvC<=0){c.lvC=12;P.g3Lv=6;ring(P.x,P.y,260,'#ffb13d');callout('LONG VƯƠNG HỘ GIÁ','#ffb13d',P.x,P.y-170,1);g3Bc('lv',{})}
 if(g3Has8('tq')&&c.tqC<=0){c.tqC=10;ring(P.x,P.y,340,'#fff1a8');g3Bc('tq',{})}}catch(e){console.error(e)}return r};
if(typeof drink==='function'){const _drG3=drink;drink=function(){if(g3P('cuongtam')){if(P&&G.t>(P.g3Dn||0)){P.g3Dn=G.t+2;callout('Cuồng Tâm: không dùng được Bình Máu','#ff8a6a',P.x,P.y-130)}return}return _drG3.apply(this,arguments)}}
// tổ đội: hiệu ứng bộ 8 món gửi cho đồng đội đứng gần
function g3Bc(k,o){try{if(typeof MP==='undefined'||!MP.pch||!mpMatesHere().length)return;MP.pch.send({type:'broadcast',event:'bf',payload:{id:MP.pid,k:'g3'+k,x:Math.round(P.x),y:Math.round(P.y),r:REG.id,n:mpStr(S.name,16)}}).catch(()=>{})}catch(e){}}
if(typeof MP_BUFF!=='undefined'){MP_BUFF.g3lv=1;MP_BUFF.g3tq=1;MP_BUFF.g3pa=1}
if(typeof mpBuffGot==='function'){const _mbG3=mpBuffGot;mpBuffGot=function(q){if(q&&/^g3/.test(q.k||'')){try{if(!G||!P||P.dead||G.inst||mode==='title'||(mpNum(q.r,0,99)|0)!==REG.id)return;
  const x=mpNum(q.x,-500,20000),y=mpNum(q.y,-500,3000),d=Math.hypot(P.x-x,(P.y-y)*1.6),n=mpStr(q.n,16)||'Đồng đội';
  if(q.k==='g3lv'&&d<520){P.g3Lv=6;callout(n+' · Long Vương Hộ Giá','#ffb13d',P.x,P.y-140)}
  else if(q.k==='g3tq'&&d<380){const h=Math.round(D.hp*.08);P.hp=Math.min(D.hp,P.hp+h);P.rdCurse=0;num(P.x,P.y-96,'+'+h,'heal');callout(n+' · Thánh Quang','#fff1a8',P.x,P.y-140)}
  else if(q.k==='g3pa'&&G.boss&&!G.boss.dead){G.boss.g3Mk=8}}catch(e){}return}return _mbG3.apply(this,arguments)}}
// vẽ vầng Long Vương
const _dfG3=drawFx;drawFx=function(c){_dfG3(c);if(!P||P.hidden)return;if(P.g3Lv>0){c.save();c.translate(P.x,P.y);c.scale(1,.42);c.globalCompositeOperation='lighter';c.strokeStyle='#ffb13d';c.lineWidth=4;c.globalAlpha=.55+.25*Math.sin(G.t*8);c.beginPath();c.arc(0,0,80,0,7);c.stroke();c.restore()}
 const cc=P.g3;if(cc&&cc.hm&&g3Has8('hm')){c.save();c.fillStyle='#ff5060';c.font="800 16px 'Baloo 2',sans-serif";c.textAlign='center';c.fillText('Huyết Ma ×'+cc.hm,P.x,P.y-104);c.restore()}};

// ---------- NÂNG CẤP +0…+15 (chung cho cả 12 ô) ----------
const G3E_MAX=15;
const G3E_CH=[1,1,.95,.9,.8,.7,.6,.5,.42,.35,.28,.22,.17,.12,.09,.06];
const G3E_STAGE=[[1,3,'Tăng chỉ số cơ bản','Thành công cao'],[4,6,'Tăng chỉ số và mở dòng phụ','Bắt đầu có tỉ lệ thất bại'],[7,9,'Mở hiệu ứng đặc biệt (nội tại ×1,3)','Thất bại có thể giảm cấp'],
 [10,12,'Thức tỉnh trang bị (dòng chính ×1,3)','Thất bại có thể phá huỷ nếu không có Bùa Hộ Ấn'],[13,15,'Cường hoá tối thượng (+10% mỗi cấp; +15: nội tại ×1,25)','Cực kỳ tốn nguyên liệu quý']];
function g3ECost(L,t){const k=1+.25*((t||3)-1);return{gold:Math.round(100*L*L*(1+.2*L)*k),cry:Math.ceil(L/2),hon:L>=4?Math.round(3*Math.pow(L-3,1.8)*k):0,seal:L>=7?L-6:0,core:L>=10?(L-9)*(L>=13?3:1):0}}
const g3CostTxt=c=>[['gold','vàng','#ffd166'],['cry','Tinh thể','#7fe3ff'],['hon','Tinh Hồn','#c9a8ff'],['seal','Mảnh Ấn','#ffb13d'],['core','Lõi','#ff5a7a']].filter(([k])=>c[k]).map(([k,n,col])=>`<span style="color:${(k==='gold'?S.gold:(S.mat[k]||0))>=c[k]?col:'#ff6b6b'}">${fmt(c[k])} ${n}</span>`).join(' · ');
const g3Afford=c=>S.gold>=c.gold&&['cry','hon','seal','core'].every(k=>!c[k]||(S.mat[k]||0)>=c[k]);
function g3Pay(c){S.gold-=c.gold;for(const k of ['cry','hon','seal','core'])if(c[k])S.mat[k]-=c[k]}
const g3Rate=(L,key)=>Math.min(1,G3E_CH[L]+((g3S().luck[key])||0));
// ctx: {key, t, get(), set(v), core, destroy()}
function g3Enh(ctx,guar){const g=g3S(),l=ctx.get();if(l>=G3E_MAX)return{r:'max'};const L=l+1,c=g3ECost(L,ctx.t);if(!g3Afford(c)){sfx('nope');return{r:'poor'}}
 const useCharm=g.prot&&L>=7&&g.charm>0;const bpNeed=L>=13?200:100;if(guar&&g.bp<bpNeed){sfx('nope');return{r:'nobp'}}
 g3Pay(c);if(useCharm&&!guar)g.charm--;if(guar)g.bp-=bpNeed;
 const ok=guar||Math.random()<g3Rate(L,ctx.key);
 if(ok){ctx.set(L);g.luck[ctx.key]=0;refresh();save();sfx(L>=7?'ult':'lvl');if(P){sparkRise(P.x,P.y,'#ffd166',14+L*3);ring(P.x,P.y,90+L*6,L>=10?'#ff9af4':'#ffd166')}
  const ms=L===4||L===5||L===6?'Mở thêm một dòng phụ!':L===7?'Mở hiệu ứng đặc biệt!':L===10?'THỨC TỈNH!':L===15?'CƯỜNG HOÁ TỐI THƯỢNG!':'';return{r:'ok',L,ms}}
 // thất bại: không mất trắng
 g.luck[ctx.key]=Math.min(G3E_CH[L],((g.luck[ctx.key])||0)+G3E_CH[L]*.25);g.bp+=L;if(c.hon)S.mat.hon=(S.mat.hon||0)+Math.round(c.hon*.3);
 let out='fail',nl=l;
 if(L>=7&&!useCharm){if(L>=10&&Math.random()<(L>=13?.35:.25)){out='boom'}else if(L>=10||Math.random()<.5){out='down';nl=l-1}}
 else if(L>=7&&useCharm)out='saved';
 if(out==='down')ctx.set(nl);if(out==='boom')ctx.destroy();refresh();save();sfx(out==='boom'?'boom':'nope');if(P&&out==='boom'){G.shake=14;fx('boom',P.x,P.y-40,{r:120,col:'#ff5a5a',d:.5})}
 return{r:out,L,nl}}
function g3EnhMsg(res){if(!res)return'';if(res.r==='ok')return`<b style="color:#5dff7a">Thành công +${res.L}!</b> ${res.ms||''}`;if(res.r==='poor')return'<b style="color:#ff8a6a">Không đủ nguyên liệu.</b>';if(res.r==='nobp')return'<b style="color:#ff8a6a">Chưa đủ Điểm Bảo Hộ.</b>';
 if(res.r==='saved')return'<b style="color:#ffe27a">Thất bại</b> · Bùa Hộ Ấn đã giữ nguyên cấp. Nhận may mắn và Điểm Bảo Hộ.';
 if(res.r==='down')return`<b style="color:#ff8a6a">Thất bại · tụt về +${res.nl}.</b> Nhận may mắn, Điểm Bảo Hộ và 30% Tinh Hồn hoàn lại.`;
 if(res.r==='boom')return'<b style="color:#ff5a5a">TRANG BỊ ĐÃ VỠ!</b> Đồ ô phụ biến thành Tinh Hồn (hoàn 150%); đồ ô chính rạn về +7.';
 return'<b style="color:#ff8a6a">Thất bại.</b> Nhận may mắn (+tỉ lệ lần sau) và Điểm Bảo Hộ.'}
const g3CoreCtx=sl=>({key:'c'+sl,t:Math.min(8,Math.max(1,+(S.eq[sl]||'x1')[1]||1)),core:1,get:()=>S.enh[sl]||0,set:v=>{S.enh[sl]=v},destroy:()=>{S.enh[sl]=Math.min(S.enh[sl]||0,7);g3S().csub[sl]=(g3S().csub[sl]||[]).slice(0,3)}});
const g3ItemCtx=it=>({key:'u'+it.u,t:it.t,get:()=>it.e||0,set:v=>{it.e=v;while(it.sub.length<G3T[it.t].sub+Math.max(0,Math.min(3,v-3)))g3RollSub(it)},
 destroy:()=>{const g=g3S();S.mat.hon=(S.mat.hon||0)+Math.round(g3SalvV(it)*1.5);for(const sl in g.eq)if(g.eq[sl]===it.u)delete g.eq[sl];g.bag=g.bag.filter(i=>i!==it)}});
// thay hệ cường hoá cũ của 5 ô chính (+10) bằng hệ mới (+15)
enhance=function(sl){const r=g3Enh(g3CoreCtx(sl));ui.g3msg=g3EnhMsg(r);return r.r==='ok'?1:0};

// ---------- phân giải · chế tạo · tái luyện · khắc ấn ----------
const G3_SALV=[0,2,5,12,30,80,220,600,1800];
function g3SalvV(it){let v=G3_SALV[it.t];for(let L=1;L<=(it.e||0);L++)v+=g3ECost(L,it.t).hon*.5;return Math.round(v)}
function g3Salvage(it,quiet){const g=g3S();if(Object.values(g.eq).includes(it.u)||it.lk)return 0;const v=g3SalvV(it);g.bag=g.bag.filter(i=>i!==it);S.mat.hon=(S.mat.hon||0)+v;if(!quiet){sfx('coin');save()}return v}
const G3_CRAFT={3:{hon:60,cry:2},4:{hon:220,cry:6,seal:2},5:{hon:800,cry:15,seal:6,core:2}};
function g3Craft(t,ty,set){const c={gold:t*t*400,...G3_CRAFT[t]};if(set&&t>=4){c.hon=Math.round(c.hon*1.5);c.seal=(c.seal||0)+2}if(!g3Afford(c)){sfx('nope');return null}g3Pay(c);const it=g3Make(t,ty,g3Il(),{set:t>=4?set:null});g3Give(it,'Chế tạo ở Lò Rèn');return it}
const g3RerollCost=it=>({gold:it.t*600,hon:40*it.t,seal:1});
function g3Reroll(it){const c=g3RerollCost(it);if(!g3Afford(c)){sfx('nope');return 0}g3Pay(c);const n=it.sub.length;it.sub=[];if(it.t>=3)g3RollSub(it,true);while(it.sub.length<n)g3RollSub(it);refresh();save();sfx('ult');return 1}
const g3ImpCost=()=>({gold:3000,hon:120,seal:5});
function g3Imprint(sl,k){const c=g3ImpCost();if(+((S.eq[sl]||'x0')[1])<4){sfx('nope');return 0}if(!g3Afford(c)){sfx('nope');return 0}g3Pay(c);g3S().cset[sl]=k;refresh();save();sfx('ult');return 1}
const G3_CHARM={gold:1500,hon:40,seal:6};
function g3CharmMake(){if(!g3Afford(G3_CHARM)){sfx('nope');return 0}g3Pay(G3_CHARM);g3S().charm++;save();sfx('ting');return 1}
// bộ trang bị lưu sẵn: đổi nhanh theo từng trùm
function g3LoSave(i){const g=g3S();g.lo[i]={eq:{...g.eq},core:{...S.eq}};save();sfx('ting')}
function g3LoLoad(i){const g=g3S(),L=g.lo[i];if(!L)return 0;for(const sl of G3_SL){const u=L.eq[sl];if(!u)delete g.eq[sl];else if(g3Find(u))g.eq[sl]=u}
 for(const sl of SLOTS){const id=L.core&&L.core[sl];if(id&&S.bag.includes(id))S.eq[sl]=id}refresh();save();sfx('ult');return 1}
function g3Wear(it,slot){const g=g3S();const ty=it.ty;let sl=slot;if(!sl){if(ty==='r'){sl=!g.eq.r1?'r1':!g.eq.r2?'r2':'r1'}else sl=ty}
 if(G3_TY(sl)!==ty)return;for(const s in g.eq)if(g.eq[s]===it.u)delete g.eq[s];g.eq[sl]=it.u;refresh();save();sfx(it.t>=4?'ult':'ting');if(P)sparkRise(P.x,P.y,G3T[it.t].c,10+it.t*4)}
function g3Off(sl){delete g3S().eq[sl];refresh();save();sfx('ui')}
const g3Score=it=>{const st=g3ItemSt(it);let v=0;const W={dmg:100,hp:60,crit:150,aspd:80,spd:50,cdr:90,def:120,main:4,critdmg:40,boss:60,leech:600};for(const k in st)v+=(W[k]||70)*st[k];return v+(it.p?it.t*8:0)+(it.set?5:0)};

// ---------- biểu tượng ----------
const G3IC={};
function g3Icon(it){const key=it.ty+it.t+(it.set||'');if(G3IC[key])return G3IC[key];const cv=document.createElement('canvas');cv.width=cv.height=112;const c=cv.getContext('2d'),col=G3T[it.t].c,sc=it.set?G3SET[it.set].c:col;
 c.translate(56,58);c.lineJoin='round';c.lineWidth=4;c.strokeStyle='#0a0e18';const grd=(a,b)=>{const g=c.createLinearGradient(-30,-30,30,30);g.addColorStop(0,a);g.addColorStop(1,b);return g};
 c.fillStyle=grd('#ffffff',col);
 const gem=(x,y,r)=>{c.save();c.fillStyle=sc;c.shadowColor=sc;c.shadowBlur=10;c.beginPath();c.moveTo(x,y-r);c.lineTo(x+r,y);c.lineTo(x,y+r);c.lineTo(x-r,y);c.closePath();c.fill();c.restore();c.stroke()};
 c.beginPath();
 if(it.ty==='g'){c.moveTo(-22,30);c.lineTo(-24,-6);c.quadraticCurveTo(-26,-14,-18,-14);c.lineTo(-16,-30);c.quadraticCurveTo(-10,-36,-6,-30);c.lineTo(-4,-34);c.quadraticCurveTo(2,-40,6,-33);c.lineTo(8,-30);c.quadraticCurveTo(14,-34,17,-27);c.lineTo(18,-8);c.lineTo(28,-14);c.quadraticCurveTo(34,-10,28,0);c.lineTo(20,30);c.closePath();c.fill();c.stroke();c.beginPath();c.rect(-24,22,46,12);c.fillStyle=grd(col,'#2a2f40');c.fill();c.stroke();gem(-1,4,7)}
 else if(it.ty==='p'){c.moveTo(-26,-32);c.lineTo(26,-32);c.lineTo(30,34);c.lineTo(8,34);c.lineTo(2,-6);c.lineTo(-2,-6);c.lineTo(-8,34);c.lineTo(-30,34);c.closePath();c.fill();c.stroke();c.beginPath();c.rect(-27,-36,54,10);c.fillStyle=grd(col,'#2a2f40');c.fill();c.stroke();gem(0,-31,6)}
 else if(it.ty==='r'){c.lineWidth=11;c.strokeStyle='#0a0e18';c.beginPath();c.ellipse(0,10,25,22,0,0,7);c.stroke();c.lineWidth=7;c.strokeStyle=grd('#ffffff',col);c.beginPath();c.ellipse(0,10,25,22,0,0,7);c.stroke();c.lineWidth=4;c.strokeStyle='#0a0e18';gem(0,-16,13)}
 else if(it.ty==='n'){c.lineWidth=4;c.strokeStyle=col;c.beginPath();c.moveTo(-30,-36);c.quadraticCurveTo(-26,6,0,12);c.quadraticCurveTo(26,6,30,-36);c.stroke();c.strokeStyle='#0a0e18';c.beginPath();c.moveTo(0,8);c.lineTo(15,24);c.lineTo(0,42);c.lineTo(-15,24);c.closePath();c.fill();c.stroke();gem(0,25,7)}
 else if(it.ty==='s'){c.moveTo(-20,-36);c.lineTo(20,-36);c.lineTo(22,36);c.lineTo(-22,36);c.closePath();c.fillStyle=grd('#fff6dc',col);c.fill();c.stroke();c.strokeStyle=sc;c.lineWidth=3;c.beginPath();c.arc(0,-6,12,0,7);c.moveTo(0,-26);c.lineTo(0,26);c.moveTo(-12,14);c.lineTo(12,14);c.stroke()}
 else{c.arc(0,4,26,0,7);c.fillStyle=grd('#ffffff',col);c.fill();c.stroke();c.save();c.globalCompositeOperation='lighter';c.fillStyle=sc;c.globalAlpha=.6;c.beginPath();c.arc(-6,-4,10,0,7);c.fill();c.restore();c.beginPath();c.moveTo(-22,26);c.lineTo(22,26);c.lineTo(16,40);c.lineTo(-16,40);c.closePath();c.fillStyle='#3a3020';c.fill();c.stroke()}
 if(it.t>=7){c.save();c.globalCompositeOperation='lighter';c.strokeStyle=col;c.globalAlpha=.5;c.lineWidth=2;for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(Math.cos(a)*38,Math.sin(a)*38);c.lineTo(Math.cos(a)*50,Math.sin(a)*50);c.stroke()}c.restore()}
 return G3IC[key]=cv.toDataURL()}

// ---------- GIAO DIỆN ----------
const g3esc=s=>typeof esc==='function'?esc(s):String(s);
function g3Cell(it,o={}){const g=g3S(),on=Object.values(g.eq).includes(it.u);return`<button class="cell g3c t${it.t} ${o.sel?'sel':''}" data-g3i="${it.u}" title="${g3esc(it.n)}" style="--tc:${G3T[it.t].c}"><img src="${g3Icon(it)}" alt="">${it.e?`<i class="lv">+${it.e}</i>`:''}${on?'<i class="eqm">E</i>':''}${it.lk?'<i class="lkm">🔒</i>':''}${it.set?`<i class="g3sd" style="background:${G3SET[it.set].c}"></i>`:''}</button>`}
function g3Slot(sl){const g=g3S(),it=g.eq[sl]&&g3Find(g.eq[sl]);if(!it)return`<button class="cell slot empty g3s" data-g3sl="${sl}"><b class="g3ph">${{g:'✋',p:'👖',r1:'💍',r2:'💍',n:'📿',s:'📜',x:'🔮'}[sl]}</b><span>${G3_SN[sl]}</span></button>`;
 return`<button class="cell slot g3c t${it.t}" data-g3sl="${sl}" style="--tc:${G3T[it.t].c}"><img src="${g3Icon(it)}" alt="">${it.e?`<i class="lv">+${it.e}</i>`:''}<span>${G3_SN[sl]}</span></button>`}
function g3Rows(st,cmp){const keys=[...new Set([...Object.keys(st),...Object.keys(cmp||{})])];return keys.map(k=>{const a=st[k]||0,b=cmp?cmp[k]||0:a,d=a-b;
 return`<div><span${G3K[k]&&G3K[k].raid?' class="rd"':''}>${G3K[k]?G3K[k].n:k}</span><b>${g3fv(k,a)}</b>${!cmp||Math.abs(d)<1e-6?'<i></i>':`<i class="${d>0?'p':'n'}">${d>0?'▲':'▼'}${g3fv(k,Math.abs(d)).slice(1)}</i>`}</div>`}).join('')}
function g3SetHtml(k,n){const Z=G3SET[k];return`<div class="g3set" style="--sc:${Z.c}"><b>Bộ ${Z.n}</b> <small>${Z.role} · ${Math.min(8,n||0)}/8</small>${[2,4,6].map(x=>`<p class="${(n||0)>=x?'on':''}">(${x}) ${Object.entries(Z.b[x]).map(([s,v])=>g3fv(s,v)+' '+G3K[s].n).join(', ')}</p>`).join('')}<p class="${(n||0)>=8?'on':''}">(8) ${Z.e8}</p></div>`}
function g3Enhbar(l){return`<div class="enhb g3eb">${Array.from({length:G3E_MAX},(_,i)=>`<i class="${i<l?'on':''} s${i<3?0:i<6?1:i<9?2:i<12?3:4}"></i>`).join('')}</div>`}
function g3EnhBox(ctx,lbl){const g=g3S(),l=ctx.get();if(l>=G3E_MAX)return`<p class="st2" style="color:#ff9af4">Đã CƯỜNG HOÁ TỐI THƯỢNG +15</p>`;const L=l+1,c=g3ECost(L,ctx.t),st=G3E_STAGE.find(s=>L>=s[0]&&L<=s[1]);const rate=g3Rate(L,ctx.key),lk=g.luck[ctx.key]||0,bpN=L>=13?200:100;
 const risk=L<=6?'Thất bại chỉ mất nguyên liệu.':L<=9?'Thất bại: 50% tụt 1 cấp.':ctx.core?'Thất bại: 25–35% rạn về +7, còn lại tụt 1 cấp.':'Thất bại: 25–35% VỠ trang bị, còn lại tụt 1 cấp.';
 return`<div class="g3enh"><p class="st2"><b>+${L}</b> · ${st[2]} · <i>${st[3]}</i></p><p class="g3rate">Tỉ lệ thành công <b>${Math.round(rate*100)}%</b>${lk?` <small>(gồm +${Math.round(lk*100)}% may mắn tích luỹ)</small>`:''}</p>
 <p class="g3risk">${risk}${L>=7?` <label class="g3chk"><input type="checkbox" data-g3prot ${g.prot?'checked':''}> Dùng Bùa Hộ Ấn (còn ${g.charm})</label>`:''}</p>
 <p class="cost">${g3CostTxt(c)}</p><div class="pb"><button class="ibtn gold" data-g3enh="${lbl}" ${g3Afford(c)?'':'disabled'}>Cường hoá +${L}</button><button class="ibtn" data-g3guar="${lbl}" ${g.bp>=bpN&&g3Afford(c)?'':'disabled'} title="Dùng ${bpN} Điểm Bảo Hộ: chắc chắn thành công">Chắc chắn (${g.bp}/${bpN} điểm)</button></div></div>`}
function g3ItemPop(it){const g=g3S(),eqSl=Object.keys(g.eq).find(s=>g.eq[s]===it.u),T=G3T[it.t];const cmpU=eqSl?null:g.eq[it.ty==='r'?(g.eq.r1?'r1':'r2'):it.ty],cmp=cmpU&&g3Find(cmpU);
 const st=g3ItemSt(it);const ps=g3PS(it);
 return`<div class="ipop g3pop" style="--tc:${T.c}"><button class="px" data-pop="x">✕</button><div class="ph"><img src="${g3Icon(it)}"><div><b>${g3esc(it.n)} <i>+${it.e||0}</i></b><small><i class="bac" style="background:${T.c}">${T.n}</i> ${G3_TN[it.ty]} · cấp đồ ${it.il}</small></div></div>
 <div class="pb g3top">${eqSl?`<button class="ibtn" data-g3off="${eqSl}">Tháo</button>`:it.ty==='r'?`<button class="ibtn gold" data-g3wear="${it.u}" data-s="r1">Mặc Nhẫn 1</button><button class="ibtn gold" data-g3wear="${it.u}" data-s="r2">Mặc Nhẫn 2</button>`:`<button class="ibtn gold" data-g3wear="${it.u}">Mặc</button>`}</div>
 ${g3Enhbar(it.e||0)}<div class="srows">${g3Rows(st,cmp?g3ItemSt(cmp):null)}</div>
 ${it.p?`<p class="isk"><b>Nội tại · ${G3P[it.p].n}</b>${G3P[it.p].d(ps)}</p>`:''}${it.set?g3SetHtml(it.set,(D.g3s||{})[it.set]):''}
 ${g3EnhBox(g3ItemCtx(it),'u'+it.u)}<p class="g3msg">${ui.g3msg||''}</p>
 <div class="pb"> <button class="ibtn" data-g3lk="${it.u}">${it.lk?'Mở khoá':'Khoá'}</button><button class="ibtn" data-g3rr="${it.u}" title="${g3CostTxt(g3RerollCost(it)).replace(/<[^>]+>/g,'')}">Tái luyện dòng phụ</button>${eqSl||it.lk?'':`<button class="ibtn" data-g3sv="${it.u}">Phân giải (+${g3SalvV(it)} Tinh Hồn)</button>`}</div></div>`}
// popup ô chính: thay popup cường hoá +10 cũ
function g3CorePop(sl){const id=S.eq[sl],it=itemInfo(S.cls,id),l=S.enh[sl]||0,g=g3S(),sub=g3CoreSub(sl),r=+id[1];const nx={};for(const k in ENH[sl])nx[k]=ENH[sl][k];
 return`<div class="ipop g3pop" style="--tc:${RAR[it.r].c}"><button class="px" data-pop="x">✕</button><div class="ph"><img src="${itemIcon(id)}"><div><b>${g3esc(it.n)} <i>+${l}</i></b><small><i class="bac">Bậc ${BAC[it.r]}</i> ${RAR[it.r].n} · ${SLOT_N[sl]}</small></div></div>${skH(id,l)}
 ${g3Enhbar(l)}<p class="st2">Mỗi cấp: ${statText(nx)}${l>=10?' · <b style="color:#ff9af4">Thức tỉnh: chỉ số gốc +'+Math.round((.3+.1*Math.max(0,l-12))*100)+'%</b>':''}</p>
 <div class="srows">${sub.length?g3Rows(Object.fromEntries(sub.map(([k,v])=>[k,v]))):'<div><span>Dòng phụ mở ở +4, +5, +6</span><b></b><i></i></div>'}</div>
 <p class="st2">Ấn bộ: ${g.cset[sl]?`<b style="color:${G3SET[g.cset[sl]].c}">${G3SET[g.cset[sl]].n}</b>`:'chưa khắc'}${r>=4?'':' <small>(cần đồ Huyền thoại trở lên)</small>'} · khắc ở <b>Lò Rèn</b></p>
 ${g3EnhBox(g3CoreCtx(sl),'c'+sl)}<p class="g3msg">${ui.g3msg||''}</p>
 <div class="pb">${EMPTY[sl]&&id[1]!=='0'?`<button class="ibtn" data-wear="${sl}0">Tháo</button>`:''}<button class="ibtn" data-bt="${sl}">Đổi đồ</button></div></div>`}
const _invPopG3=invPop;invPop=function(){const P2=ui.inv&&ui.inv.pop;if(P2&&P2.slot)return g3CorePop(P2.slot);return _invPopG3.apply(this,arguments)};
function g3Tabs(v){return`<button data-g3v="core" class="g3tb ${v==='core'?'on':''}">⚔ Trang bị chính</button><button data-g3v="acc" class="g3tb ${v==='acc'?'on':''}">✦ Phụ kiện · Bộ</button><button data-g3v="forge" class="g3tb ${v==='forge'?'on':''}">⚒ Lò Rèn</button>`}
function g3RenderAcc(){const I=ui.inv,g=g3S(),box=$('#sysc');const f=I.g3f||'all',sc=D.g3s||{};
 let items=g.bag.slice();if(f!=='all')items=items.filter(i=>f==='set'?i.set:i.ty===f);items.sort((a,b)=>b.t-a.t||(b.e||0)-(a.e||0)||g3Score(b)-g3Score(a));
 const F=[['all','Tất cả'],['g','Găng'],['p','Quần'],['r','Nhẫn'],['n','Dây chuyền'],['s','Ấn chú'],['x','Di vật'],['set','Có bộ']];
 const sets=G3SK.filter(k=>sc[k]).map(k=>g3SetHtml(k,sc[k])).join('')||'<p class="g3hint">Chưa có món nào thuộc Bộ. Đồ Sử thi trở lên có thể thuộc một Bộ; đồ chính Huyền thoại trở lên khắc Ấn bộ ở Lò Rèn.</p>';
 const T=D.g3||{};const raid=G3_RAID.filter(k=>T[k]).map(k=>`<span title="${G3K[k].d}">${G3K[k].n} <b>${g3fv(k,T[k])}</b></span>`).join('')||'<span>Chưa có chỉ số đánh trùm</span>';
 const pop=I.pop&&I.pop.g3?g3Find(I.pop.g3):null;
 box.innerHTML=`<div class="inv g3inv"><div class="istage g3stage"><div class="cp"><span>Chiến lực</span><b>${fmt(power())}</b></div>
  <div class="g3grid">${G3_SL.map(g3Slot).join('')}</div>
  <div class="g3side"><div class="g3raid"><i>Chỉ số đánh trùm</i>${raid}</div>${sets}
  <div class="g3lo"><i>Bộ trang bị lưu sẵn (đổi theo từng trùm)</i>${[0,1,2].map(i=>`<span><button class="ibtn" data-g3lol="${i}" ${g.lo[i]?'':'disabled'}>Mặc bộ ${i+1}</button><button class="ibtn" data-g3los="${i}">Lưu ${i+1}</button></span>`).join('')}</div></div></div>
  <div class="bag"><div class="g3hd"><div class="btabs">${g3Tabs('acc')}</div><div class="btabs">${F.map(([k,n])=>`<button data-g3f="${k}" class="${f===k?'on':''}">${n}</button>`).join('')}</div></div><div class="bgrid">${items.map(i=>g3Cell(i,{sel:pop===i})).join('')||'<p class="g3hint">Chưa có món nào. Đánh quái, quái tinh anh, hầm ngục và trùm để nhặt đồ; hoặc chế tạo ở Lò Rèn.</p>'}</div>
  <div class="cap">${g.bag.length}/80 · Tinh Hồn ${fmt(S.mat.hon||0)} · Bùa Hộ Ấn ${g.charm} · Điểm Bảo Hộ ${g.bp}</div></div>${pop?g3ItemPop(pop):''}</div>`}
function g3RenderForge(){const I=ui.inv,g=g3S(),box=$('#sysc');const ct=I.g3ct||4,cty=I.g3cty||'g',cs=I.g3cs||'';
 const cc={gold:ct*ct*400,...G3_CRAFT[ct]};if(cs&&ct>=4){cc.hon=Math.round(cc.hon*1.5);cc.seal=(cc.seal||0)+2}
 const sv=I.g3sv||2;const eqU=new Set(Object.values(g.eq));const sl=g.bag.filter(i=>i.t<=sv&&!i.lk&&!eqU.has(i.u));const slV=sl.reduce((a,i)=>a+g3SalvV(i),0);
 const ims=I.g3ims||'w',imk=I.g3imk||'lv';
 const pity=Object.keys(G3_PITY).map(k=>{const Q=G3_PITY[k];return`<span>${Q.n}: <b>${g.pity[k]||0}/${Q.N}</b></span>`}).join('');
 box.innerHTML=`<div class="inv g3inv"><div class="istage g3stage g3fside">
  <div class="g3box"><h4>Nguyên liệu</h4><p>Tinh Hồn <b>${fmt(S.mat.hon||0)}</b> · Tinh thể <b>${fmt(S.mat.cry||0)}</b> · Mảnh Ấn <b>${fmt(S.mat.seal||0)}</b> · Lõi <b>${fmt(S.mat.core||0)}</b> · Vàng <b>${fmt(S.gold)}</b></p>
  <p>Bùa Hộ Ấn <b>${g.charm}</b> · Điểm Bảo Hộ <b>${g.bp}</b> <small>(mỗi lần thất bại +cấp đang nâng; đủ 100 điểm thì cường hoá chắc chắn, +13 trở lên cần 200)</small></p>
  <div class="pb"><button class="ibtn gold" data-g3charm ${g3Afford(G3_CHARM)?'':'disabled'}>Làm Bùa Hộ Ấn</button><small>${g3CostTxt(G3_CHARM)}</small></div></div>
  <div class="g3box"><h4>Bảo hiểm rơi đồ</h4><p class="g3pity">${pity}</p><small>Đủ số lần mà chưa ra bậc đó thì lần kế tiếp chắc chắn ra.</small></div>
  <div class="g3box"><h4>Bậc trang bị</h4><div class="g3tiers">${G3T.slice(1).map((T,i)=>`<p><b style="color:${T.c}">${i+1}. ${T.n}</b> <small>${T.e} · ${G3_BASE[i+1]}%</small> ${T.d}</p>`).join('')}</div></div>
  <div class="g3box"><h4>Nguồn rơi</h4>${Object.values(G3_SRC).map(Sx=>{const sm=Sx.w.reduce((a,b)=>a+(b||0),0);return`<p><b>${Sx.n}</b>${Sx.ch<1?` <small>(${Math.round(Sx.ch*1000)/10}% mỗi con)</small>`:''}: ${Sx.w.map((w,t)=>w?`<i style="color:${G3T[t].c}">${G3T[t].n} ${Math.round(w/sm*1000)/10}%</i>`:'').filter(Boolean).join(' · ')}</p>`}).join('')}</div></div>
  <div class="bag g3forge"><div class="btabs">${g3Tabs('forge')}</div><div class="g3fcol">
  <div class="g3box"><h4>Chế tạo</h4><p>Đồ Mythic trở lên chỉ rơi từ trùm. Lò rèn làm được tới Huyền thoại.</p>
   <div class="btabs">${[3,4,5].map(t=>`<button data-g3ct="${t}" class="${ct===t?'on':''}" style="color:${ct===t?'':G3T[t].c}">${G3T[t].n}</button>`).join('')}</div>
   <div class="btabs">${['g','p','r','n','s','x'].map(t=>`<button data-g3cty="${t}" class="${cty===t?'on':''}">${G3_TN[t]}</button>`).join('')}</div>
   ${ct>=4?`<div class="btabs"><button data-g3cs="" class="${!cs?'on':''}">Bộ ngẫu nhiên</button>${G3SK.map(k=>`<button data-g3cs="${k}" class="${cs===k?'on':''}" style="${cs===k?'':'color:'+G3SET[k].c}">${G3SET[k].n}</button>`).join('')}</div>`:''}
   <div class="pb"><small>${g3CostTxt(cc)}</small><button class="ibtn gold" data-g3craft ${g3Afford(cc)?'':'disabled'}>Chế tạo</button></div></div>
  <div class="g3box"><h4>Phân giải hàng loạt</h4><p>Đổi đồ không khoá, không đang mặc thành Tinh Hồn.</p><div class="btabs">${[1,2,3,4].map(t=>`<button data-g3svt="${t}" class="${sv===t?'on':''}">≤ ${G3T[t].n}</button>`).join('')}</div>
   <div class="pb"><small>${sl.length} món → +${fmt(slV)} Tinh Hồn</small><button class="ibtn gold" data-g3svall ${sl.length?'':'disabled'}>Phân giải</button></div></div>
  <div class="g3box"><h4>Khắc Ấn bộ cho đồ chính</h4><p>Đồ chính Huyền thoại trở lên khắc được 1 Ấn bộ: tính là 1 món của Bộ đó (đủ 12 ô = tối đa 8 món một Bộ).</p>
   <div class="btabs">${SLOTS.map(s=>`<button data-g3ims="${s}" class="${ims===s?'on':''}">${SLOT_N[s]}${g.cset[s]?' · '+G3SET[g.cset[s]].n:''}</button>`).join('')}</div>
   <div class="btabs">${G3SK.map(k=>`<button data-g3imk="${k}" class="${imk===k?'on':''}" style="${imk===k?'':'color:'+G3SET[k].c}">${G3SET[k].n}</button>`).join('')}</div>
   <div class="pb"><small>${+((S.eq[ims]||'x0')[1])>=4?g3CostTxt(g3ImpCost()):'Đồ đang mặc ở ô này chưa đủ Huyền thoại'}</small><button class="ibtn gold" data-g3imp ${+((S.eq[ims]||'x0')[1])>=4&&g3Afford(g3ImpCost())?'':'disabled'}>Khắc Ấn</button></div></div>
  <div class="g3box"><h4>Các Bộ</h4>${G3SK.map(k=>g3SetHtml(k,(D.g3s||{})[k])).join('')}</div>
  <p class="g3msg">${ui.g3msg||''}</p></div></div></div>`}
const _rInvG3=renderInv;renderInv=function(){const I=ui.inv||(ui.inv={tab:'all',pop:null});const v=I.g3v||'core';if(!S)return;g3S();
 if(v==='acc')return g3RenderAcc();if(v==='forge')return g3RenderForge();const r=_rInvG3.apply(this,arguments);
 try{const bt=$('#sysc .bag .btabs');if(bt)bt.insertAdjacentHTML('afterbegin',g3Tabs('core')+'<i class="g3br"></i>')}catch(e){}return r};
const _invClickG3=invClick;invClick=function(e){const I=ui.inv;if(!I||sysTab!=='gear')return false;const t=e.target,q=s=>t.closest(s);const rr=()=>{renderInv();return true};
 let b;
 if((b=q('[data-g3v]'))){I.g3v=b.dataset.g3v;I.pop=null;ui.g3msg='';sfx('ui');return rr()}
 if((b=q('[data-g3prot]'))){g3S().prot=b.checked?1:0;save();return true}
 if((b=q('[data-g3enh]'))||(b=q('[data-g3guar]'))){const lb=b.dataset.g3enh||b.dataset.g3guar,guar=!!b.dataset.g3guar;let ctx;
  if(lb[0]==='c')ctx=g3CoreCtx(lb.slice(1));else{const it=g3Find(+lb.slice(1));if(!it)return rr();ctx=g3ItemCtx(it)}
  const res=g3Enh(ctx,guar);ui.g3msg=g3EnhMsg(res);if(res.r==='boom'&&lb[0]==='u')I.pop=null;return rr()}
 if(I.g3v==='acc'||I.g3v==='forge'){
  if((b=q('[data-pop]'))){I.pop=null;ui.g3msg='';return rr()}
  if((b=q('[data-g3i]'))){I.pop={g3:+b.dataset.g3i};ui.g3msg='';sfx('ui');return rr()}
  if((b=q('[data-g3sl]'))){const u=g3S().eq[b.dataset.g3sl];if(u)I.pop={g3:u};else I.g3f=G3_TY(b.dataset.g3sl);ui.g3msg='';sfx('ui');return rr()}
  if((b=q('[data-g3f]'))){I.g3f=b.dataset.g3f;sfx('ui');return rr()}
  if((b=q('[data-g3wear]'))){const it=g3Find(+b.dataset.g3wear);if(it)g3Wear(it,b.dataset.s);return rr()}
  if((b=q('[data-g3off]'))){g3Off(b.dataset.g3off);return rr()}
  if((b=q('[data-g3lk]'))){const it=g3Find(+b.dataset.g3lk);if(it){it.lk=it.lk?0:1;save()}return rr()}
  if((b=q('[data-g3rr]'))){const it=g3Find(+b.dataset.g3rr);if(it)ui.g3msg=g3Reroll(it)?'<b style="color:#5dff7a">Đã tái luyện dòng phụ.</b>':'<b style="color:#ff8a6a">Không đủ nguyên liệu.</b>';return rr()}
  if((b=q('[data-g3sv]'))){const it=g3Find(+b.dataset.g3sv);if(it){const v=g3Salvage(it);ui.g3msg='+'+v+' Tinh Hồn';I.pop=null}return rr()}
  if((b=q('[data-g3los]'))){g3LoSave(+b.dataset.g3los);ui.g3msg='Đã lưu bộ '+(+b.dataset.g3los+1);return rr()}
  if((b=q('[data-g3lol]'))){g3LoLoad(+b.dataset.g3lol);return rr()}
  if((b=q('[data-g3ct]'))){I.g3ct=+b.dataset.g3ct;return rr()}
  if((b=q('[data-g3cty]'))){I.g3cty=b.dataset.g3cty;return rr()}
  if((b=q('[data-g3cs]'))){I.g3cs=b.dataset.g3cs;return rr()}
  if((b=q('[data-g3craft]'))){const it=g3Craft(I.g3ct||4,I.g3cty||'g',I.g3cs||'');ui.g3msg=it?`Đã chế tạo <b style="color:${G3T[it.t].c}">${g3esc(it.n)}</b>`:'<b style="color:#ff8a6a">Không đủ nguyên liệu.</b>';return rr()}
  if((b=q('[data-g3svt]'))){I.g3sv=+b.dataset.g3svt;return rr()}
  if((b=q('[data-g3svall]'))){const g=g3S(),eqU=new Set(Object.values(g.eq));let v=0,n=0;for(const it of g.bag.slice())if(it.t<=(I.g3sv||2)&&!it.lk&&!eqU.has(it.u)){v+=g3Salvage(it,1);n++}save();sfx('coin');ui.g3msg=`Phân giải ${n} món → +${fmt(v)} Tinh Hồn`;return rr()}
  if((b=q('[data-g3ims]'))){I.g3ims=b.dataset.g3ims;return rr()}
  if((b=q('[data-g3imk]'))){I.g3imk=b.dataset.g3imk;return rr()}
  if((b=q('[data-g3imp]'))){ui.g3msg=g3Imprint(I.g3ims||'w',I.g3imk||'lv')?'<b style="color:#5dff7a">Đã khắc Ấn bộ.</b>':'<b style="color:#ff8a6a">Chưa khắc được.</b>';return rr()}
  if((b=q('[data-g3charm]'))){ui.g3msg=g3CharmMake()?'+1 Bùa Hộ Ấn':'Không đủ nguyên liệu';return rr()}
  return false}
 if((b=q('[data-slot]'))||(b=q('[data-pop]'))||(b=q('[data-bt]')))ui.g3msg='';
 return _invClickG3.apply(this,arguments)};
{const st=document.createElement('style');st.textContent=`
.btabs .g3br{flex-basis:100%;height:0}.g3hd .btabs{margin-bottom:calc(.4*var(--u))}.btabs button{align-self:flex-start}.btabs .g3tb{color:#ffe7a3;background:#3a2a0b}.btabs .g3tb.on{color:#2a1505;background:linear-gradient(#ffe7a3,#ffb703)}
.g3pop{max-height:calc(100% - 5*var(--u));overflow:auto;width:min(calc(34*var(--u)),94%)}
.g3pop .g3top{justify-content:flex-start;margin-top:calc(.5*var(--u))}
.g3pop .bac{color:#0a0e18;border-radius:4px;padding:0 4px;font-style:normal}
.srows span.rd{color:#ffcf7a}
.enhb.g3eb i.s3.on{background:linear-gradient(#ffc6f7,#ff7af0)}.enhb.g3eb i.s4.on{background:linear-gradient(#bffff3,#3affd8)}
.g3enh{margin-top:calc(.6*var(--u));padding:calc(.6*var(--u));border-radius:calc(.6*var(--u));background:#ffffff08}
.g3enh p{margin:calc(.2*var(--u)) 0}.g3rate b{color:#5dff7a;font-size:1.15em}.g3risk{color:#ffb39a}.g3chk{color:#ffe27a;white-space:nowrap}.g3msg{min-height:1em;margin:calc(.3*var(--u)) 0}
.g3set{margin:calc(.5*var(--u)) 0;padding:calc(.4*var(--u)) calc(.6*var(--u));border-radius:calc(.5*var(--u));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--sc) 55%,#0000);background:#ffffff06}
.g3set b{color:var(--sc)}.g3set small{color:#9fb6c8}.g3set p{margin:2px 0;color:#7f93a8;font-size:.92em}.g3set p.on{color:#e8f6ff}
.cell.g3c{--tc:#888}.cell.g3c.t5{box-shadow:inset 0 0 0 calc(.16*var(--u)) var(--tc),0 0 calc(.8*var(--u)) var(--tc)}.cell.g3c.t6,.cell.g3c.t7,.cell.g3c.t8{box-shadow:inset 0 0 0 calc(.2*var(--u)) var(--tc),0 0 calc(1.3*var(--u)) var(--tc)}
.cell.g3c.t8{animation:r6g 2.4s linear infinite}.cell .g3sd{position:absolute;left:calc(.35*var(--u));bottom:calc(.35*var(--u));width:calc(.8*var(--u));height:calc(.8*var(--u));border-radius:50%;box-shadow:0 0 4px #000}
.g3stage{display:flex;flex-direction:column;gap:calc(.6*var(--u));overflow:auto}
.g3grid{--cs:max(46px,calc(5.6*var(--u)));display:grid;grid-template-columns:repeat(4,var(--cs));gap:calc(1*var(--u)) calc(.8*var(--u));justify-content:center;padding-bottom:calc(.8*var(--u))}
.cell.g3s .g3ph{position:absolute;inset:0;display:grid;place-items:center;font-size:calc(2.2*var(--u));opacity:.35}
.g3side{font-size:max(11px,calc(1*var(--u)));color:#cfe3ff}.g3raid{display:flex;flex-wrap:wrap;gap:4px 10px;padding:calc(.4*var(--u));border-radius:calc(.5*var(--u));background:#ffffff08}
.g3raid i,.g3lo i{flex-basis:100%;font-style:normal;color:#ffd166;font-weight:800}.g3raid b{color:#ffcf7a}
.g3lo{display:flex;flex-wrap:wrap;gap:4px 8px;margin-top:calc(.5*var(--u))}.g3lo span{display:flex;gap:4px}.g3lo .ibtn{min-height:28px;padding:0 calc(.8*var(--u))}
.g3hint{color:#8fb3c9;grid-column:1/-1;font-size:max(11px,calc(1*var(--u)))}
.g3forge{grid-template-rows:auto 1fr}.g3fcol{overflow:auto;min-height:0;display:flex;flex-direction:column;gap:calc(.6*var(--u))}
.g3box{padding:calc(.6*var(--u)) calc(.8*var(--u));border-radius:calc(.7*var(--u));background:#ffffff08;box-shadow:inset 0 0 0 1px #5fe3ff22;color:#cfe3ff;font-size:max(11px,calc(1*var(--u)))}
.g3box h4{margin:0 0 calc(.3*var(--u));color:#ffd166;font:800 max(13px,calc(1.3*var(--u))) 'Baloo 2'}.g3box p{margin:calc(.2*var(--u)) 0}.g3box .pb{display:flex;gap:calc(.8*var(--u));align-items:center;justify-content:flex-end;flex-wrap:wrap}
.g3box .btabs{margin:calc(.3*var(--u)) 0}.g3pity{display:flex;flex-wrap:wrap;gap:4px 12px}.g3tiers p{font-size:.92em}.g3fside{padding:calc(.6*var(--u))}
.g3box i{font-style:normal}`;document.head.appendChild(st)}
