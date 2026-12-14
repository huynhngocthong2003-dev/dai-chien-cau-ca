// ================= NHÀ THÁM HIỂM ẢO: NHẬN NHIỆM VỤ TRƯỚC KHI RA KHỎI LÀNG =================
// Lộ trình chung (advsync/avfarm) được chèn điểm dừng ở người giao việc: đầu mỗi phiên có mặt ở vùng và
// trước khi rời làng ra bãi (nhận nhiệm vụ); khi từ bãi về làng (trả nhiệm vụ).
// Vẫn tất định theo thời gian, nên mọi máy thấy cùng một cảnh.
const AVT_PREF=['elder','captain','chief','astro','oracle'];
function avtGiver(){const L=(typeof NPCS!=='undefined'&&NPCS)||[];return AVT_PREF.map(id=>L.find(n=>n.id===id)).find(Boolean)||L.find(n=>n.x<VEND)||null}
{const raw=avWp;
 avWp=function(id,rid,i){const b=raw(id,rid,i);const R=REGIONS[rid]||REG,v=(R&&R.vend)||VEND;if(v<=400)return b;
  const blk=t=>Math.floor(t/AVS_BLK),st=blk(i*AVS_SEG)!==blk((i-1)*AVS_SEG);const pv=raw(id,rid,i-1),nx=raw(id,rid,i+1);
  // đầu mỗi phiên ở vùng (vừa tới), hoặc chặng cuối trong làng trước khi ra bãi: ghé người giao việc
  const q=st?(nx.x>=v?1:2):(b.x<v&&nx.x>=v)?1:(b.x<v&&pv.x>=v)?2:0;if(!q)return b;
  const n=avtGiver();if(!n||n.x>=v)return b;const sl=avH(id,rid,'q',i);return{x:clamp(n.x+(sl<.5?-1:1)*(60+sl*50),120,v-60),y:clamp(n.y+18+(sl-.5)*40,TOP+20,BOT-20),q,npc:n}}}
function avtTask(id,rid,i){const L=(typeof SPAWNS!=='undefined'&&SPAWNS)||[];const ts=[...new Set(L.flatMap(s=>s.t||[]))].filter(t=>FOES[t]&&!FOES[t].boss);
 const t=ts.length?ts[Math.floor(avH(id,rid,'t',i)*ts.length)]:null;const n=10+Math.floor(avH(id,rid,'n',i)*4)*5;return t?'hạ '+n+' '+FOES[t].n:'dọn quái ngoài bãi'}
const AVT_TAKE=['Nhận nv {t} nè, đi đây!','Ok nhận rồi: {t}. Ai đi chung hông?','Nv mới: {t}. Dễ ợt!','Lấy nv {t} rồi, ra bãi thôi.'];
const AVT_DONE=['Trả nv xong, nhận thưởng nè hehe.','Xong nv {t} rồi nha, giao nộp!','Về trả nv, mỏi tay quá trời.'];
{const _u=avU;avU=function(dt){_u(dt);try{if(!G.av||mode!=='play'||G.inst)return;const t=avNow(),rid=avRid(),i=Math.floor(t/AVS_SEG),f=t/AVS_SEG-i;
 for(const o of G.av){if(avParty.includes(o.id)||o.leaving)continue;const w=avWp(o.id,rid,i);if(!w.q||f<.45)continue;
  if(Math.abs(o.x-w.x)>20||o.mv)continue;const key=rid+':'+i;if(o.avtK===key)continue;o.avtK=key;o.face=Math.sign(w.npc.x-o.x)||1;
  if(w.q===1){const tk=avtTask(o.id,rid,i+1);o.avtQ=tk;avSay(o,AVT_TAKE[Math.floor(avH(o.id,rid,'s',i)*AVT_TAKE.length)].replace('{t}',tk),1)}
  else{const tk=o.avtQ||avtTask(o.id,rid,i-2);o.avtQ=null;avSay(o,AVT_DONE[Math.floor(avH(o.id,rid,'s',i)*AVT_DONE.length)].replace('{t}',tk),1);sparkRise(o.x,o.y,'#ffe48a',10)}}}catch(e){}}}
// dấu "!" vàng trên đầu khi đang đứng nhận/trả nhiệm vụ
{const _d=avDraw;avDraw=function(c,o){_d.apply(this,arguments);try{if(avParty.includes(o.id)||!o.avtK||o.mv)return;const t=avNow(),i=Math.floor(t/AVS_SEG);if(o.avtK!==avRid()+':'+i)return;
 const y=o.y-150+Math.sin(G.t*4)*3;c.save();c.font='800 24px "Baloo 2",sans-serif';c.textAlign='center';c.lineWidth=4;c.strokeStyle='rgba(20,16,40,.9)';c.fillStyle='#ffd166';c.strokeText('!',o.x,y);c.fillText('!',o.x,y);c.restore()}catch(e){}}}
