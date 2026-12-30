'use strict';
// ================= LÀNG BIỂN B0: phiên bản máy chủ + số liệu ẩn danh (sql/langbien_b0.sql) =================
const LBX={game:'dd',sb:()=>clSb(),user:()=>!!CL.user,money:()=>S.money|0,playing:()=>!G.title,redraw:()=>{if(ui.k==='base')ui.draw()}};
// ---- phiên bản máy chủ: game tự dò máy chủ đã chạy những tệp SQL nào ----
const LB_NEED=8,LB_FILES=[['sql/langbien_a1.sql'],['sql/langbien_a2_1_bang.sql','sql/langbien_a2_2_ham.sql'],['sql/langbien_b0.sql'],['sql/langbien_b1.sql'],['sql/langbien_b2.sql'],['sql/langbien_b3.sql'],['sql/langbien_b4.sql'],['sql/langbien_b4b.sql']];
const LBV={v:null,at:0,busy:0};
const no202=r=>!(r.error&&(r.error.code==='PGRST202'||/schema cache/i.test(r.error.message||'')));
async function lbVer(){const sb=LBX.sb();if(!sb||LBV.busy)return;LBV.busy=1;LBV.at=Date.now();
 try{let r=await sb.rpc('lb_version');if(!r.error)LBV.v=r.data|0;
  else if(!no202(r)){r=await sb.rpc('lb_bank_get',{p_game:LBX.game});if(no202(r))LBV.v=2;else{r=await sb.rpc('lb_profile_get');LBV.v=no202(r)?1:0}}}
 catch(e){}LBV.busy=0;LBX.redraw()}
function lbVerNote(){if(LBV.v==null){if(!LBV.busy&&Date.now()-LBV.at>60000)setTimeout(lbVer,0);return''}if(LBV.v>=LB_NEED)return'';
 const f=[];for(let i=LBV.v;i<LB_NEED;i++)f.push(...LB_FILES[i]);
 return`<p class="lbwarn">Máy chủ bản ${LBV.v}/${LB_NEED}. Chủ game chạy tiếp: ${f[0]}${f.length>1?' (còn '+f.length+' tệp)':''}.</p>`}
// ---- số liệu ẩn danh: mỗi 5 phút gửi tiền sinh ra, tiền tiêu, số phút chơi ----
const LBS={base:null,earn:0,spend:0,sec:0,last:Date.now()};
const lbsSkip=()=>{LBS.base=LBX.money()};   // đổi Xu, tải bản lưu: không tính là kiếm/tiêu
setInterval(()=>{if(!LBX.playing()||document.hidden){LBS.base=null;return}const m=LBX.money();
 if(LBS.base!=null){const d=m-LBS.base;if(Math.abs(d)<100000){if(d>0)LBS.earn+=d;else LBS.spend-=d}}LBS.base=m;LBS.sec+=15;
 if(Date.now()-LBS.last>300000&&LBX.user()&&LBV.v>=3){const a={p_game:LBX.game,p_earn:Math.round(LBS.earn),p_spend:Math.round(LBS.spend),p_min:Math.round(LBS.sec/60)};
  LBS.last=Date.now();LBS.earn=LBS.spend=LBS.sec=0;const sb=LBX.sb();if(sb)sb.rpc('lb_stat_add',a).then(()=>{},()=>{})}},15000);
{const lr=langRows;langRows=function(){const h=lr();const n=lbVerNote();return n?h.replace('</div>',n+'</div>'):h}}
{const f=lbDo;lbDo=async function(k,a){await f(k,a);if(k==='dep'||k==='wd')lbsSkip()}}
{const f=clPull;clPull=async function(){await f();lbsSkip();LBV.v=null}}
