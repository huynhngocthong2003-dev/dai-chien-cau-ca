'use strict';
// ================= LÀNG BIỂN A2: Ví chung (Xu Làng) + kho chung (cần sql/langbien_a2.sql) =================
// Món ăn Vườn Quê nhận được ở đây: [tên, năng lượng]. Ăn trước khi lặn: oxy tụt chậm hơn trong 4 phút dưới nước.
const LB_VQFOOD={xoi:["Xôi gấc",50],che:["Chè đậu xanh",40],banhtrung:["Bánh trung thu",70],banhchung:["Bánh chưng",90],rauxao:["Rau muống xào tỏi",55],khoainuong:["Khoai lang nướng",60],trungchien:["Trứng chiên hành",65],canhchua:["Canh chua cá",90],cakho:["Cá kho tộ",110],chebap:["Chè bắp",95],goicuon:["Gỏi cuốn",120],xoinep:["Xôi nếp than",85],canhbi:["Canh bí đỏ tôm",160],lauca:["Lẩu cá đồng",220],suhaoxao:["Su hào xào",90],namkho:["Nấm mối kho",100],mattong:["Mật ong rừng",60],thonuong:["Thỏ nướng than",120],ganuong:["Gà rừng nướng lá",140],vitmang:["Vịt nấu măng",150],nainuong:["Nai nướng ớt",200],heoxao:["Heo rừng xào lăn",230],lauthu:["Lẩu rừng",320],banhday:["Bánh dày",90],namrom:["Nấm rơm",22],matong:["Mật ong vườn",50],mucnuong:["Mực nướng sa tế",120],ghehap:["Ghẹ hấp sả",140],chaca:["Chả cá thu",150],catrakho:["Cá tra kho tiêu",140],lauhaisan:["Lẩu hải sản",260],tomhumnuong:["Tôm hùm nướng bơ",300],mangxao:["Măng xào tỏi",70],canhmang:["Canh măng chua",95],gamang:["Gà rừng nấu măng",170],laumang:["Lẩu cá trê măng chua",210],raudonxao:["Rau dớn xào tỏi",60],goiraudon:["Gỏi rau dớn tép",115],ocluoc:["Ốc bươu luộc sả",80],ocnhoi:["Ốc nhồi thịt hấp",190],canhdien:["Canh chua bông điên điển",175],diendienxao:["Bông điên điển xào trứng",95],cumaihap:["Củ mài hấp mật ong",140],canhrauma:["Canh rau má nấu tôm",100],trasen:["Trà sen",40],xoibap:["Xôi bắp",110],chekhoai:["Chè khoai lang",105],canhcai:["Canh cải nấu tôm",100],dauquexao:["Đậu que xào trứng",85],catimnuong:["Cà tím nướng mỡ hành",90],trungcachua:["Trứng xào cà chua",85],banhflan:["Bánh flan",130],trungvitchien:["Trứng vịt chiên hành",80],cachepom:["Cá chép om dưa",160],luonxao:["Lươn xào sả ớt",150],canhcua:["Canh cua rau muống",120],cakeonuong:["Cá kèo nướng muối ớt",110],suachuaxoi:["Sữa chua mâm xôi",115],chalalot:["Chả lá lốt",170],oclalot:["Ốc xào lá lốt",130],trunglalot:["Trứng chiên lá lốt",85],nuocsim:["Nước trái sim",60],mutsim:["Mứt sim",95],tragung:["Trà gừng gió",55],gahapgung:["Gà rừng hấp gừng",185],rausangxao:["Rau sắng xào tỏi",65],canhsang:["Canh rau sắng thịt bằm",175],namhuongxao:["Nấm hương xào cải",125],gahamnam:["Gà hầm nấm hương",210],trahoamua:["Trà hoa mua",45],tralinhchi:["Trà linh chi",180],gahamlc:["Gà hầm linh chi",330],gahamsam:["Gà hầm sâm núi",460],trasam:["Trà sâm mật ong",390],n_thitho:["Thịt thỏ nướng",61],n_thitga:["Thịt gà rừng nướng",70],n_thitvit:["Thịt vịt trời nướng",74],n_thitnai:["Thịt nai nướng",119],n_thitheo:["Thịt heo rừng nướng",137],n_thitde:["Thịt dê núi nướng",110],vecafe:["Cà phê sữa đá",35],nc_ocbuou:["Ốc bươu luộc",50],nc_cabong:["Cá bống nướng",32],nc_caro:["Cá rô nướng",38],nc_cachep:["Cá chép nướng",52],nc_caloc:["Cá lóc nướng",64],nc_catre:["Cá trê nướng",58],nc_tomcang:["Tôm càng luộc",76],nc_luon:["Lươn nướng",88],nc_cavang:["Cá Vàng Trăng nướng",130],nc_ghe:["Ghẹ xanh luộc",82],nc_tep:["Tép luộc",22],nc_cachach:["Cá chạch nướng",40],nc_cakeo:["Cá kèo nướng",44],nc_carophi:["Cá rô phi nướng",46],nc_cuadong:["Cua đồng luộc",56],nc_catra:["Cá tra nướng",94],nc_cataituong:["Cá tai tượng nướng",106],nc_calang:["Cá lăng nướng",130],nc_caho:["Cá Hô Khổng Lồ nướng",130],nc_caho2:["Cá hổ nướng",62],nc_casac:["Cá sặc rằn nướng",40],nc_calia:["Cá lia thia nướng",52],nc_cadieuhong:["Cá điêu hồng nướng",68],nc_cathatlat:["Cá thát lát nướng",76],nc_cachimtrang:["Cá chim trắng nướng",88],nc_catram:["Cá trắm cỏ nướng",100],nc_cakoi1:["Koi đỏ trắng nướng",130],nc_cakoi2:["Koi tam sắc nướng",130],nc_cakoi3:["Koi vàng kim nướng",130],nc_carong:["Cá Rồng Kim nướng",130],nc_baba:["Ba ba luộc",118],nc_caduoisong:["Cá đuối sông nướng",130],nc_canuc:["Cá nục nướng",34],nc_muc:["Mực ống luộc",64],nc_cathu:["Cá thu nướng",100],nc_caduoibien:["Cá đuối ó nướng",130],nc_cangu:["Cá ngừ nướng",130],nc_tomhum:["Tôm hùm luộc",130],nc_camap:["Cá mập con nướng",130],nuocmia:["Nước mía",30],dprang:["Đậu phộng rang",25],banhbo:["Bánh bò",60],keolac:["Kẹo đậu phộng",30],bonglan:["Bánh bông lan",90],caphesua:["Cà phê sữa đá",60],caphetrung:["Cà phê trứng",95],trada:["Trà đá",20],trasua:["Trà sữa",80],suadauphong:["Sữa đậu phộng",70],xoilac:["Xôi đậu phộng",110],trungcutluoc:["Trứng cút luộc muối tiêu",70],banhtrangtrung:["Bánh tráng nướng trứng cút",85],trungngongluoc:["Trứng ngỗng luộc",80],trungngongchien:["Trứng ngỗng chiên hành",115],carochien:["Cá rô chiên giòn",130],raumuongxao:["Rau muống xào dầu phộng",75],chemia:["Chè mía hạt sen",90]};
const XU_IN=100,XU_OUT=90,MEAL_T=240;
// thẻ Làng Biển: số thẻ lấy từ mã tài khoản (cùng tài khoản thì hai game cùng số)
const cardNo=id=>{const h=String(id||'').replace(/[^0-9a-f]/gi,'');let s='';for(let i=0;i<12;i++)s+=(parseInt(h[i*2]||'0',16)+parseInt(h[i*2+1]||'0',16))%10;return'LB '+s.slice(0,4)+' '+s.slice(4,8)+' '+s.slice(8,12)};
const cardHTML=(id,name,xu)=>`<div class="lbcard"><div class="t">Thẻ Làng Biển<small>Ví chung Vườn Quê · Deep Diver</small></div><div class="boat"><i></i><i></i><i></i></div><div class="chip"></div><div class="bal">Số dư<b>${fmt(xu)} Xu</b></div><div class="no">${cardNo(id)}</div><div class="nm">${esc(name||'Người chơi')}</div></div>`;
const LBB={st:null,err:'',busy:0,v:0,at:-999};
const mealR=e=>1-Math.min(.3,e/1000);
const lbbErr=e=>{const s=String(e&&e.message||e);return /does not exist|schema cache|Could not find/i.test(s)?'Máy chủ chưa bật ví chung (cần chạy sql/langbien_a2.sql).':(s.charAt(0).toUpperCase()+s.slice(1,90)).replace(/[^.!]$/,'$&.')};
async function lbCall(fn,args){const sb=clSb();if(!sb||!CL.user)throw new Error('Chưa đăng nhập.');const r=await sb.rpc(fn,Object.assign({p_game:'dd'},args||{}));if(r.error)throw r.error;LBB.st=r.data;LBB.err='';return r.data}
async function lbBankLoad(){if(LBB.busy||!CL.user)return;LBB.busy=1;LBB.at=G.t;try{await lbCall('lb_bank_get')}catch(e){LBB.err=lbbErr(e)}LBB.busy=0;if(ui.k==='base')ui.draw()}
// mọi thao tác: trừ ở máy trước, gửi lên máy chủ, lỗi thì hoàn lại
async function lbDo(kind,a){if(LBB.busy)return;LBB.busy=1;ui.draw();
 try{
  if(kind==='dep'){const g=a*XU_IN;if(S.money<g)throw new Error('Chưa đủ vàng.');S.money-=g;save();
   try{await lbCall('lb_deposit',{p_xu:a})}catch(e){S.money+=g;save();throw e}toast('Đã gửi '+fmt(g)+' vàng, nhận '+a+' Xu Làng.','lv');sfx('coin')}
  else if(kind==='wd'){await lbCall('lb_withdraw',{p_xu:a});const g=a*XU_OUT;S.money+=g;save();toast('Đã rút '+a+' Xu, nhận '+fmt(g)+' vàng.','lv');sfx('coin')}
  else if(kind==='put'){const b=D.bag[a];if(!b)throw new Error('Không còn món này.');const k=b.k;b.n--;if(!b.n)D.bag.splice(a,1);save();
   try{await lbCall('lb_put',{p_item:'dd:'+k,p_qty:1})}catch(e){const o=D.bag.find(x=>x.k===k);if(o)o.n++;else D.bag.push({k,n:1});save();throw e}
   toast('Đã gửi 1 '+itemInfo(k).n+' về làng.','lv');sfx('pick')}
  else if(kind==='eat'){const F=LB_VQFOOD[a];if(!F)throw new Error('Món lạ.');await lbCall('lb_take',{p_item:'vq:'+a,p_qty:1});
   S.meal={k:a,n:F[0],r:mealR(F[1]),t:MEAL_T};save();toast('Ăn '+F[0]+'. Oxy tụt chậm hơn '+Math.round((1-S.meal.r)*100)+'% trong 4 phút lặn.','lv');sfx('lv')}
 }catch(e){LBB.err=lbbErr(e);toast(LBB.err,'bad');sfx('no')}
 LBB.busy=0;if(ui.k==='base')ui.draw()}
// hình món ăn: bát vẽ tay, màu theo tên món
const foodURL=k=>cache('lbf_'+k,()=>{const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d'),R=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h)};
 let h=0;for(const ch of k)h=(h*31+ch.charCodeAt(0))>>>0;const C=['#e8a040','#d85a3a','#8ac84a','#f0d070','#c87a4a','#f4f0e0','#a86a3a'][h%7];
 const tea=/^tra|^nuoc/.test(k);
 if(tea){R(4,5,8,8,'#f4f0e0');R(5,6,6,2,C);R(12,7,2,4,'#f4f0e0');R(4,12,8,1,'#a8762a');R(6,2,1,2,'#cfe6ff');R(9,1,1,3,'#cfe6ff')}
 else{R(2,8,12,2,C);R(3,6,10,2,C);R(5,5,6,1,'#fff6d8');R(2,10,12,3,'#f4f0e0');R(3,13,10,1,'#c8c0a8');R(5,14,6,1,'#a8762a');R(2,10,12,1,'#2a5aa8')}
 return c.toDataURL()});
// ---- giao diện trong tab Về làng: Hồ sơ | Ví | Kho ----
function bankRows(){const st=LBB.st,dim=t=>`<p class="dim">${t}</p>`;
 if(!CL.user)return dim('Đăng nhập ở Phòng > Tài khoản (cùng tài khoản với Vườn Quê) để dùng ví và kho chung.');
 if(!st){if(!LBB.busy&&G.t-LBB.at>5)setTimeout(lbBankLoad,0);return dim(LBB.err?esc(LBB.err):'Đang mở ví chung...')}
 const B=(k,a,t,dis)=>`<button class="b" data-lbb="${k}" data-a="${a}" ${dis||LBB.busy?'disabled':''}>${t}</button>`;
 if(LBB.v===1)return`<div class="lbwv">${cardHTML(CL.user.id,S.name,st.xu)}<div class="lbc">
 <div class="row lbw"><img class="hi" src="${uiIconURL('coin')}" alt=""><span class="dim">Vàng ${fmt(S.money)}</span></div>
 <div class="row lbw"><span class="lbl">Gửi</span>${B('dep',10,'10 Xu = '+fmt(10*XU_IN),S.money<10*XU_IN||st.dep_left<10)}${B('dep',50,'50 Xu = '+fmt(50*XU_IN),S.money<50*XU_IN||st.dep_left<50)}</div>
 <div class="row lbw"><span class="lbl">Rút</span>${B('wd',10,'10 Xu = '+fmt(10*XU_OUT),st.xu<10||st.wd_left<10)}${B('wd',50,'50 Xu = '+fmt(50*XU_OUT),st.xu<50||st.wd_left<50)}</div>
 <span class="dim">Hôm nay còn gửi ${st.dep_left} Xu, rút ${st.wd_left} Xu. Gửi ${XU_IN} vàng được 1 Xu, rút 1 Xu được ${XU_OUT} vàng.</span></div></div>`;
 const food=Object.entries(st.chest||{}).filter(([k])=>k.startsWith('vq:')).map(([k,n])=>[k.slice(3),n]).filter(([k])=>LB_VQFOOD[k]);
 const bag=D.bag.map((b,i)=>`<div class="sl" data-lbb="put" data-a="${i}" title="${esc(itemInfo(b.k).n)}">${ic(b.k)}<i>${b.n}</i></div>`).join('');
 const fd=food.slice(0,10).map(([k,n])=>`<div class="sl" data-lbb="eat" data-a="${k}" title="${esc(LB_VQFOOD[k][0])}"><img class="ic" src="${foodURL(k)}" alt=""><i>${n}</i></div>`).join('');
 const m=S.meal&&S.meal.t>0?`Đang no: <b>${esc(S.meal.n)}</b>, oxy tụt chậm hơn ${Math.round((1-S.meal.r)*100)}% thêm ${Math.ceil(S.meal.t/60)} phút lặn.`:'Chưa ăn gì. Bấm một món từ làng để ăn trước khi lặn.';
 return`<div class="lbk"><b>Gửi về làng</b><span class="dim">bấm ô gửi 1 món · còn ${fmt(st.put_left)} giá trị hôm nay</span></div>
 <div class="slots lbs">${bag||'<div class="sl e"></div>'}</div>${bag?'':dim('Túi trống. Lặn bắt cá, tìm kho báu rồi gửi về làng.')}
 <div class="lbk"><b>Đồ ăn từ làng</b><span class="dim">${m}</span></div>
 <div class="slots lbs">${fd||'<div class="sl e"></div>'}</div>${fd?'':dim('Chưa có. Ở Vườn Quê, ra Bến thuyền gửi món ăn ra khơi.')}`}
{const lr=langRows;langRows=function(){const seg=['Hồ sơ','Ví','Kho'].map((t,i)=>`<button class="b sm ${LBB.v===i?'on':''}" data-lbv="${i}">${t}</button>`).join('');
 return`<div class="row lbseg">${seg}</div>`+(LBB.v?bankRows():lr())}}
document.addEventListener('click',e=>{const v=e.target.closest('#pn [data-lbv]');if(v){LBB.v=+v.dataset.lbv;if(LBB.v&&CL.user&&G.t-LBB.at>5)lbBankLoad();ui.draw();sfx('ui');return}
 const b=e.target.closest('#pn [data-lbb]');if(!b||b.disabled)return;const k=b.dataset.lbb,a=b.dataset.a;lbDo(k,k==='eat'?a:+a)},true);
