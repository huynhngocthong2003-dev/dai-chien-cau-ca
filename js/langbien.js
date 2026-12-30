'use strict';
// ================= LÀNG BIỂN A1: Bến thuyền ở cầu tàu Biển Lặng → Deep Diver; hồ sơ chung (cần sql/langbien_a1.sql) =================
const LB_URL={vq:'https://claude.ai/artifact/EC3YLB31Ea5Rk9Cqc8bS9t',dd:'https://claude.ai/artifact/2xnRPVYbBoma2YmXkDcuK8'};
const LB_JOBS={farm:'Trồng trọt',fish:'Câu cá',forage:'Hái lượm',mine:'Khai mỏ',cook:'Nấu ăn',craft:'Chế tạo',jewel:'Kim hoàn',dive:'Lặn biển',boat:'Đóng thuyền'};
const LBP={prof:null,err:'',busy:0,at:0};
const BOAT={x:SEA.x+2.6,y:PIER[1]-.6};
const LB_DD_OPEN=1; // bật 1 khi artifact Deep Diver đã công khai, để người chơi Vườn Quê mở được
const lookIdx=()=>{const L=S.look||{};const i=LOOKS.findIndex(o=>o.skin===L.skin&&o.hair===L.hair&&o.shirt===L.shirt);return i<0?0:i};
const lbErr=e=>{const s=String(e&&e.message||e);return /does not exist|schema cache|Could not find/i.test(s)?'Máy chủ chưa bật hồ sơ chung (cần chạy sql/langbien_a1.sql).':'Lỗi: '+s.slice(0,80)};
async function lbSync(){if(!NET.sb||!NET.user||LBP.busy||!S||!S.skills)return;LBP.busy=1;LBP.at=Date.now();
 try{let r=await NET.sb.rpc('lb_profile_get');if(r.error)throw r.error;let p=Array.isArray(r.data)?r.data[0]:r.data;
  const me=lookIdx();let look=null;
  // Deep Diver đổi ngoại hình sau lần đồng bộ trước: theo Deep Diver; còn không thì Vườn Quê gửi ngoại hình của mình
  if(p&&p.look_from==='dd'&&(p.look|0)!==S.lbLook&&(p.look|0)!==me){const o=S.look&&S.look.out;S.look=Object.assign({},LOOKS[p.look|0]);if(o)S.look.out=o;S.lbLook=p.look|0}
  else if(me!==S.lbLook){look=me}
  const jobs={};for(const k of Object.keys(SKILLS))if(LB_JOBS[k])jobs[k]={lv:skLv(k),xp:S.skills[k]|0};
  r=await NET.sb.rpc('lb_profile_set',{p_game:'vq',p_name:(S.name||NET.name||'').slice(0,24),p_look:look,p_jobs:jobs});if(r.error)throw r.error;
  if(look!=null)S.lbLook=look;
  r=await NET.sb.rpc('lb_profile_get');if(r.error)throw r.error;p=Array.isArray(r.data)?r.data[0]:r.data;LBP.prof=p||null;LBP.err=''}
 catch(e){LBP.err=lbErr(e)}LBP.busy=0;if(PN==='benthuyen')ui.draw()}
setInterval(()=>{if(mode==='play'&&NET.user&&Date.now()-LBP.at>120000)lbSync()},5000);
PANELS.benthuyen=()=>{if(NET.user&&Date.now()-LBP.at>15000)setTimeout(lbSync,0);
 const p=LBP.prof,jobs=Object.assign({},p&&p.jobs||{});for(const k of Object.keys(SKILLS))if(LB_JOBS[k])jobs[k]={lv:skLv(k),g:'vq'};
 const rows=Object.keys(LB_JOBS).filter(k=>jobs[k]).map(k=>`<div class="rc"><div><b>${LB_JOBS[k]}</b><small>${jobs[k].g==='dd'?'Deep Diver':'Vườn Quê'}</small></div><span>Cấp ${jobs[k].lv|0}</span></div>`).join('');
 const st=!NET.user?'Đăng nhập ở nút Mạng (cùng tài khoản với Deep Diver) để mang nghề và ngoại hình theo.':LBP.err?esc(LBP.err):LBP.busy?'Đang đồng bộ hồ sơ...':p?'Hồ sơ đã đồng bộ với Deep Diver.':'Chưa có hồ sơ.';
 return['Bến thuyền Biển Lặng',`<p>Thuyền chở thợ lặn ra Rạn San Hô. Bắt cá, mò kho báu, rồi đi thuyền về làng.</p>
 <div class="cols c3">${rows}</div><p class="dim">${st}</p>
 <div class="row c">${LB_DD_OPEN?`<a class="sb big lnk" href="${LB_URL.dd}#ra-khoi" target="_blank" rel="noopener">Ra khơi</a>`:'<button class="sb big" disabled>Tuyến thuyền sắp mở</button>'}</div>`]};
// thuyền neo ở đầu cầu tàu
{const f=extraDraw;extraDraw=function(D,m){f(D,m);if(!m.wild||Math.abs(S.px-BOAT.x)>30||Math.abs(S.py-BOAT.y)>20)return;
 D.push([BOAT.y+.4,9,c=>{const X=BOAT.x*16|0,Y=BOAT.y*16+Math.round(Math.sin(G.t*2)*1)|0;
  P(c,X-15,Y+5,30,3,'rgba(14,34,56,.35)');
  P(c,X-14,Y-5,28,10,'#a8743e');P(c,X-12,Y-7,24,2,'#a8743e');P(c,X-12,Y+5,24,2,'#a8743e');
  P(c,X-14,Y-5,28,1,'#d8a850');P(c,X-12,Y-7,24,1,'#f4d488');P(c,X-12,Y+6,24,1,'#4e3020');P(c,X-15,Y-4,1,8,'#4e3020');P(c,X+14,Y-4,1,8,'#4e3020');
  P(c,X-10,Y-3,20,6,'#7a4e2a');P(c,X+3,Y-3,6,6,'#d8a86a');P(c,X+4,Y-2,2,2,'#9ae4ff');
  P(c,X-3,Y-14,1,14,'#6e4628');c.fillStyle='#f4f0e0';c.beginPath();c.moveTo(X-2,Y-13);c.lineTo(X-2,Y-2);c.lineTo(X+8,Y-4);c.closePath();c.fill();P(c,X-2,Y-15,5,3,'#ff5a4a');
  if(Math.hypot(S.px-BOAT.x,S.py-BOAT.y)<2.4){c.font='bold 6px system-ui,sans-serif';c.textAlign='center';const w=34;P(c,X-w/2,Y-26,w,9,'#0e2238');P(c,X-w/2,Y-26,w,1,'#a8762a');P(c,X-w/2,Y-18,w,1,'#a8762a');c.fillStyle='#f4d488';c.fillText('Ra khơi',X,Y-19.5)}}])}}
{const f=act;act=function(){if(!G.fish&&!G.pause&&!G.place&&S.map==='hoang'&&Math.hypot(S.px-BOAT.x,S.py-BOAT.y)<2.4){ui.open('benthuyen');sfx('pick');return}return f.apply(this,arguments)}}
// đi thuyền từ Deep Diver về: vào thẳng ván đang chơi, đứng ở cầu tàu, chạy cảnh cập bến
try{if(location.hash==='#ve-lang'){history.replaceState(null,'',location.pathname+location.search);
 addEventListener('load',()=>setTimeout(()=>{if(!hasSave()||!loadGame())return;startPlay();setTimeout(()=>{if(S.sea&&S.sea.seen)wGo(SEA.x+1,PIER[1]-.4,0)},300);
  if(!navigator.webdriver)boatScene('home')},400))}}catch(e){}
