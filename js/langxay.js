'use strict';
// ================= LÀNG BIỂN B4: Làng cùng xây (cần sql/langbien_b4.sql) =================
// Cùng một tệp cho Vườn Quê và Deep Diver. Cả máy chủ xây chung từng công trình; xong thì cả hai game được lợi.
const VL_DD=LBX.game==='dd';
const VLV=VL_DD?4:5; // vị trí nút Làng trong hàng mục
const VL_INFO={haidang:['Hải Đăng','Lặn đêm sáng hơn. Quán Hải Sản mở đến 23 giờ.'],bencang:['Bến Cảng','Cá biển bán thêm 5%. Khách quán trả thêm 10%.'],chodem:['Chợ Đêm','Phí chợ chung giảm từ 5% xuống 3%.']};
const VIL={st:null,at:-1e9,busy:0,err:'',sel:null};
var vilOn=id=>!!(VIL.st&&(VIL.st.done||[]).includes(id));
var mkFee=()=>vilOn('chodem')?.03:.05;
var vilPr=k=>VL_DD&&typeof CREA!=='undefined'&&CREA[k]&&vilOn('bencang')?1.05:1;
const vlErr=e=>{const s=String(e&&e.message||e);return /does not exist|schema cache|Could not find/i.test(s)?'Máy chủ chưa bật làng cùng xây (cần chạy sql/langbien_b4.sql).':(s.charAt(0).toUpperCase()+s.slice(1,90)).replace(/[^.!]$/,'$&.')};
async function vilLoad(){const sb=LBX.sb();if(!sb||VIL.busy)return;VIL.busy=1;VIL.at=Date.now();
 try{const r=await sb.rpc('lb_vil_get',{p_game:LBX.game});if(r.error)throw r.error;VIL.st=r.data;VIL.err=''}catch(e){VIL.err=vlErr(e)}VIL.busy=0;try{ui.draw()}catch(e){}}
setInterval(()=>{if(LBX.sb()&&(typeof LBV==='undefined'||LBV.v>=7)&&Date.now()-VIL.at>(VIL.st?600000:60000))vilLoad()},5000);
async function vilGive(item,qty,xu){if(VIL.busy)return;const sb=LBX.sb();if(!sb||!LBX.user())return;VIL.busy=1;try{ui.draw()}catch(e){}
 try{const r=await sb.rpc('lb_vil_give',{p_game:LBX.game,p_item:item,p_qty:qty,p_xu:xu});if(r.error)throw r.error;const was=VIL.st&&VIL.st.cur&&VIL.st.cur.id;
  VIL.st=r.data.vil;LBB.st=r.data.bank;VIL.err='';VIL.at=Date.now();
  const now=VIL.st.cur&&VIL.st.cur.id;toast(was&&was!==now?'Làng đã xây xong '+VL_INFO[was][0]+'! '+VL_INFO[was][1]:'Đã góp '+fmt(r.data.pts)+' điểm cho làng.','lv');sfx('coin')}
 catch(e){VIL.err=vlErr(e);toast(VIL.err,'bad');sfx('no')}VIL.busy=0;try{ui.draw()}catch(e){}}
// hình công trình vẽ tay 24x24
const VL_PIC={};
function vilPic(id){if(VL_PIC[id])return VL_PIC[id];const c=document.createElement('canvas');c.width=c.height=24;const x=c.getContext('2d'),R=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h)};
 R(0,0,24,24,'#10345a');R(0,19,24,5,'#2a6aa8');R(0,19,24,1,'#6ab0e8');
 if(id==='haidang'){R(9,7,6,13,'#f4f0e0');R(9,10,6,2,'#d84a3a');R(9,15,6,2,'#d84a3a');R(8,5,8,2,'#3a3a4a');R(10,2,4,3,'#f8d860');R(11,1,2,1,'#3a3a4a');R(15,3,8,1,'#f8d86088');R(1,3,8,1,'#f8d86088');R(7,19,10,1,'#6e5a4a')}
 else if(id==='bencang'){R(2,15,20,2,'#a8743e');R(2,17,20,1,'#6e4628');for(const p of[3,9,15,20])R(p,17,1,5,'#6e4628');R(5,10,8,3,'#a8743e');R(6,13,6,1,'#6e4628');R(8,4,1,6,'#6e4628');R(9,5,4,4,'#f4f0e0');R(16,11,5,4,'#c84a3a');R(16,10,5,1,'#e8a040')}
 else{R(2,9,20,1,'#3a3a4a');for(const[p,col]of[[4,'#f8d860'],[9,'#e86a5a'],[14,'#f8d860'],[19,'#6ae0a0']])R(p,10,2,2,col);R(3,13,8,6,'#a8743e');R(3,12,8,1,'#d84a3a');R(13,13,8,6,'#a8743e');R(13,12,8,1,'#3a8ac8');R(5,15,2,2,'#f07a1a');R(15,15,3,2,'#f4f0e0')}
 return VL_PIC[id]=c.toDataURL()}
const vlBtn=(a,t,dis,x='')=>`<button class="${VL_DD?'b':'sb'} vlb" data-vl="${a}" ${x} ${dis||VIL.busy?'disabled':''}>${t}</button>`;
const vlBar=(t,g,n)=>`<div class="vlbar"><span>${t}</span><i><b style="width:${Math.min(100,g/n*100).toFixed(1)}%"></b></i><small>${g>=n?'Đủ':fmt(g)+'/'+fmt(n)}</small></div>`;
function vilRows(){const dim=t=>`<p class="dim">${t}</p>`;
 if(typeof LBV!=='undefined'&&LBV.v!=null&&LBV.v<7)return dim('Máy chủ chưa bật làng cùng xây. Chủ game cần chạy sql/langbien_b4.sql.');
 const st=VIL.st;if(!st){if(!VIL.busy&&Date.now()-VIL.at>5000)setTimeout(vilLoad,0);return dim(VIL.err?esc(VIL.err):'Đang mở bảng làng...')}
 const done=(st.done||[]).map(id=>`<div class="vld"><img src="${vilPic(id)}" alt=""><span><b>${VL_INFO[id][0]}</b><small>${VL_INFO[id][1]}</small></span></div>`).join('');
 const top=(st.top||[]).map((t,i)=>`<div class="vlt"><span>${i+1}. ${esc(t.name)}</span><b>${fmt(t.pts)}</b></div>`).join('')||'<p class="dim">Tuần này chưa ai góp.</p>';
 const side=`<div class="vls"><b class="vlh">Góp nhiều tuần này</b>${top}${st.me!=null?`<div class="vlt me"><span>Bạn</span><b>${fmt(st.me)}</b></div>`:''}</div>`;
 const c=st.cur;
 if(!c)return`<div class="vlw"><div class="vlm"><b class="vlh">Làng đã xây xong cả 3 công trình</b>${done}</div>${side}</div>`;
 let give='';
 if(!LBX.user())give=dim('Đăng nhập để góp.');
 else if(!LBB.st){if(!LBB.busy)setTimeout(lbBankLoad,0);give=dim('Đang mở kho chung...')}
 else{const xu=LBB.st.xu|0,fx=c.got_xu>=c.need_xu,fs=c.got_sea>=c.need_sea,fl=c.got_land>=c.need_land;
  const ok=k=>k.startsWith('dd:')?!fs:!fl;
  const ch=Object.entries(LBB.st.chest||{}).filter(([k,n])=>n>0&&ok(k));if(VIL.sel&&!ch.some(([k])=>k===VIL.sel))VIL.sel=null;
  const mk=typeof mkIcon==='function'?mkIcon:()=>'',nm=typeof mkName==='function'?mkName:k=>k;
  const cells=ch.slice(0,8).map(([k,n])=>`<div class="sl vlc${VIL.sel===k?' on':''}" data-vl="pick" data-a="${k}" title="${esc(nm(k))}">${mk(k)}${VL_DD?`<i>${n}</i>`:`<b>${n}</b>`}</div>`).join('');
  const sn=VIL.sel?(LBB.st.chest||{})[VIL.sel]|0:0;
  give=`<div class="row vlg"><span class="lbl">Xu ${fmt(xu)}</span>${vlBtn('xu','Góp 10 Xu',fx||xu<10,'data-a="10"')}${vlBtn('xu','Góp 50 Xu',fx||xu<50,'data-a="50"')}</div>
  <div class="${VL_DD?'slots lbs':'grid g10'} vlgr">${cells||'<div class="sl"></div>'}</div>
  ${VIL.sel?`<div class="row vlg"><b class="vln">${esc(nm(VIL.sel))}</b>${vlBtn('give','Góp 1',0,'data-a="1"')}${vlBtn('give','Góp '+Math.min(sn,50),sn<2,`data-a="${Math.min(sn,50)}"`)}</div>`:ch.length?dim('Chọn món trong kho chung để góp.'):dim(VL_DD?'Gửi cá, kho báu về kho chung ở mục Kho rồi góp ở đây.':'Gửi món ăn ra khơi ở mục Kho rồi góp ở đây.')}`}
 return`<div class="vlw"><div class="vlm"><div class="vlp"><img src="${vilPic(c.id)}" alt=""><span><b>Đang xây ${esc(c.name)}</b><small>${VL_INFO[c.id][1]}</small><small>${c.people} người đã góp</small></span></div>
 ${vlBar('Xu',c.got_xu,c.need_xu)}${vlBar('Đồ biển',c.got_sea,c.need_sea)}${vlBar('Đồ làng',c.got_land,c.need_land)}${give}</div>${side}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('#pn [data-vl]');if(!b||b.disabled)return;e.stopPropagation();const k=b.dataset.vl,a=b.dataset.a;sfx('ui');
 if(k==='pick'){VIL.sel=a;return ui.draw()}
 if(k==='xu')return vilGive(null,null,+a);
 if(k==='give'&&VIL.sel)return vilGive(VIL.sel,+a,null)},true);
