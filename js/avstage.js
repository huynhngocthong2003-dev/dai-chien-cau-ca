// avstage.js — NPC tự một mình khiêu chiến trùm từng vùng để lên cấp và qua màn.
// Tất định theo giờ chơi của NPC (mọi máy thấy giống nhau). Không đụng tới trùm của người chơi:
// trận solo diễn ra "ngoài màn hình", chỉ có kết quả: thắng → thưởng EXP, mở vùng kế tiếp.
const AVST_BON=1.5;           // giờ EXP thưởng cho mỗi trùm hạ được
const AVST_C={};
const avStHB=typeof avHB==='function'?avHB:()=>0; // giờ server gốc (chưa cộng thưởng trùm)
const avStBossLv=i=>{const R=REGIONS[i],F=R&&FOES[R.boss];return F?F.lv:1e9};
const avStLv=(a,H)=>1+Math.floor(2.2*Math.pow(Math.max(0,H),.6)*(1+a.lo*.03));
const avStHreq=(a,L)=>Math.pow(Math.max(0,L-1)/(2.2*(1+a.lo*.03)),1/.6);
// trả về {n: số trùm đã hạ, at:[giờ hạ từng trùm], tries: số lần thua trùm đang đánh, nx: giờ thử kế}
function avStage(a,t){const tb=Math.floor(t/20),c=AVST_C[a.id];if(c&&c.tb===tb)return c;
 const q=(typeof AVP!=='undefined'&&AVP[a.id])||{};
 const H=Math.max(0,(t*1000-AVS_EPOCH)/36e5)*avDayH(a)/24+avStHB(a.id);
 const cap=typeof avCapE==='function'?avCapE(t):avWCap(t);
 const gap=q.lvA||a.c==='knight'?2:3;           // người ham trùm thử lại nhanh hơn
 const r={tb,n:0,at:[],tries:0,nx:0};let Hc=0;
 for(let i=0;i<REGIONS.length;i++){const Lb=avStBossLv(i);if(Lb>=1e9)break;
  const s0=Math.max(avStHreq(a,Lb),Hc)+.5+4*avH(a.id,'bd',i);let won=0;
  for(let k=0;k<60;k++){const Hk=s0+gap*k;if(Hk>H){r.nx=Hk;break}
   const lv=Math.min(avStLv(a,Hk+r.n*AVST_BON),cap);if(lv<Lb){r.nx=Hk;break} // bị giới hạn cấp → chưa thể thử
   const p=clamp(.35+.12*(lv-Lb)+(q.risk?.05:0),.1,.95);
   if(avH(a.id,'bw',i,k)<p){won=1;r.n++;r.at.push(Hk);Hc=Hk;r.tries=0;break}r.tries++}
  if(!won)break}
 AVST_C[a.id]=r;return r}
// thưởng EXP: mỗi trùm hạ được = thêm giờ cày
{const _h=avStHB;avHB=function(id){const a=AVM[id];return _h(id)+(a?avStage(a,avNow()).n*AVST_BON:0)}}
// qua màn: NPC không đi quá vùng có trùm mình chưa hạ
{const _r=avRegAt;avRegAt=function(a,t){return Math.min(_r(a,t),avStage(a,t).n)}}
// thông báo khi có NPC vừa một mình hạ trùm (theo dõi trên máy này)
let AVST_SEEN=null,AVST_T=0;
function avStCheck(){const t=avNow();let s;try{s=JSON.parse(localStorage.getItem('hd_avclr')||'null')}catch(e){}
 const first=!AVST_SEEN&&!s;AVST_SEEN=AVST_SEEN||s||{};let ch=0;
 for(const a of AV){const st=avStage(a,t),old=AVST_SEEN[a.id];
  if(old==null||first){AVST_SEEN[a.id]=st.n;ch=1;continue}
  if(st.n>old&&st.n>0){const i=st.n-1,F=FOES[REGIONS[i].boss]||{},nx=REGIONS[i+1]?regNm(i+1):'';
   ui.sys('<b>'+esc(a.n)+'</b>','Một mình hạ <b>'+esc(F.n||'trùm')+'</b>'+(nx?' · mở <b>'+esc(nx)+'</b>':''),'quest');
   if(typeof chLog==='function')chLog(a.n,'Vừa solo hạ '+(F.n||'trùm')+'!');
   const o=G&&G.av&&G.av.find(q=>q.id===a.id);if(o&&P&&Dd(o,P)<700)avSay(o,'Solo hạ '+(F.n||'trùm')+' rồi nha! Qua màn!',1);
   AVST_SEEN[a.id]=st.n;ch=1}
  else if(st.n<old){AVST_SEEN[a.id]=st.n;ch=1}}
 if(ch)try{localStorage.setItem('hd_avclr',JSON.stringify(AVST_SEEN))}catch(e){}}
{const _u=avU;avU=function(dt){_u.apply(this,arguments);if(G&&G.t&&G.t-AVST_T>15){AVST_T=G.t;try{avStCheck()}catch(e){}}}}
// hồ sơ: tiến độ trùm
{const _c=avCard;avCard=function(id){_c(id);const a=AVM[id],host=document.querySelector('#sysc .avcard');if(!a||!host)return;
 const st=avStage(a,avNow()),R=REGIONS[st.n],F=R&&FOES[R.boss],md=host.querySelector('.avmd');
 const txt=` · Solo trùm <b>${st.n}</b>`+(F?` · ${st.tries?'thua '+st.tries+' lần ':'sắp đánh '}<b>${esc(F.n)}</b>`:'');
 if(md)md.insertAdjacentHTML('beforeend',txt)}}
