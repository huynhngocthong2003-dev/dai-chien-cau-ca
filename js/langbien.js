'use strict';
// ================= LÀNG BIỂN A1: thuyền về làng (Vườn Quê) + hồ sơ chung (cần sql/langbien_a1.sql) =================
// chạy bên trong Vườn Quê (cùng một trang): về làng bằng cách đóng lớp phủ, không mở link
const LB_EMB=(()=>{try{return window.parent!==window&&typeof window.parent.vqVeLang==='function'}catch(e){return false}})();
document.addEventListener('click',e=>{if(!e.target.closest('[data-velang]'))return;e.stopPropagation();try{save()}catch(x){}try{if(typeof clPush==='function'&&CL.user)clPush()}catch(x){}setTimeout(()=>{try{CL.unsub&&CL.unsub.unsubscribe()}catch(x){}try{window.parent.vqVeLang()}catch(x){}},150)},true);
const LB_URL={vq:'https://claude.ai/artifact/EC3YLB31Ea5Rk9Cqc8bS9t',dd:'https://claude.ai/artifact/2xnRPVYbBoma2YmXkDcuK8'};
const LB_JOBS={farm:'Trồng trọt',fish:'Câu cá',forage:'Hái lượm',mine:'Khai mỏ',cook:'Nấu ăn',craft:'Chế tạo',jewel:'Kim hoàn',dive:'Lặn biển',boat:'Đóng thuyền'};
const LB={prof:null,err:'',busy:0,at:-999};
async function lbSync(){const sb=clSb();if(!sb||!CL.user||LB.busy)return;LB.busy=1;LB.at=G.t;
 try{const look=S.lookDirty?S.look|0:null;
  let r=await sb.rpc('lb_profile_set',{p_game:'dd',p_name:(S.name||'').slice(0,24),p_look:look,p_jobs:{dive:{lv:lvOf(S.xp|0),xp:S.xp|0}}});if(r.error)throw r.error;
  if(look!=null){S.lookDirty=0;save()}
  r=await sb.rpc('lb_profile_get');if(r.error)throw r.error;const p=Array.isArray(r.data)?r.data[0]:r.data;LB.prof=p||null;LB.err='';
  if(p&&!S.lookDirty&&p.look_from&&(p.look|0)!==(S.look|0)){S.look=p.look|0;save();if(netOn()&&NT.ch)NT.ch.track(netMeta())}}
 catch(e){LB.err=clErr(e)}LB.busy=0;if(ui.k==='base')ui.draw()}
// đổi ngoại hình trong Cài đặt thì đánh dấu để gửi lên hồ sơ chung
document.addEventListener('click',e=>{if(e.target.closest('#pn [data-look]'))setTimeout(()=>{S.lookDirty=1;save();lbSync()},0)},true);
{const _p=clPush;clPush=async function(f){await _p(f);if(CL.user&&G.t-LB.at>30)lbSync()}}
{const _l=clPull;clPull=async function(){await _l();lbSync()}}
function langRows(){const p=LB.prof,jobs=Object.assign({},p&&p.jobs||{},{dive:{lv:lvOf(S.xp|0),g:'dd'}});
 const card=Object.keys(LB_JOBS).filter(k=>jobs[k]).map(k=>`<div class="ms"><img class="ic" src="${uiIconURL(jobs[k].g==='vq'?'home':'depth')}" alt=""><div class="mt"><span>${LB_JOBS[k]}</span></div><em>Cấp ${jobs[k].lv|0}</em></div>`).join('');
 const st=!CL.user?'Đăng nhập ở Phòng > Tài khoản (cùng tài khoản với Vườn Quê) để mang nghề và ngoại hình theo.':LB.err?esc(LB.err):LB.busy?'Đang đồng bộ hồ sơ...':p?'Hồ sơ đã đồng bộ với Vườn Quê.':'Chưa có hồ sơ trên Vườn Quê.';
 if(CL.user&&!LB.prof&&!LB.err&&G.t-LB.at>20)setTimeout(lbSync,0);
 return`<div class="row"><img class="pv lb" src="${diverURL(-1,S.look|0)}" alt=""><div class="lbh"><b>${esc(S.name)}</b><span class="dim">${st}</span></div></div>
 <div class="grid g3">${card}</div>
 <div class="row">${LB_EMB?`<button class="b big" data-velang>Lên thuyền về làng</button>`:`<a class="b big lnk" href="${LB_URL.vq}#ve-lang" target="_blank" rel="noopener">Lên thuyền về làng</a>`}<span class="dim">${LB_EMB?'Về lại Vườn Quê.':'Mở Vườn Quê.'} Đồ trong túi lặn ở lại căn cứ.</span></div>`}
{const base=PANELS.base;PANELS.base=t=>{const r=base(Math.min(t,5));if(G.zone!=='reef')return r;r[2]=r[2].concat('Về làng');if(t===6){r[1]=langRows()}return r}}
// đi thuyền từ làng sang: bỏ màn tiêu đề, chạy cảnh ra khơi
try{if(location.hash==='#ra-khoi'){history.replaceState(null,'',location.pathname+location.search);
 addEventListener('load',()=>setTimeout(()=>{const b=document.querySelector('#title [data-t="go"]');if(b&&G.title)b.click()},300))}}catch(e){}
