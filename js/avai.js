'use strict';
// avai.js — NPC trả lời người chơi bằng AI thật (Claude) qua Supabase Edge Function "npc-chat".
// Khóa AI chỉ nằm trên máy chủ Supabase. Chỉ dùng khi đã đăng nhập; hàm chưa cài / hết lượt / lỗi mạng
// thì tự quay về câu trả lời có sẵn (avtalk.js), người chơi không thấy lỗi.
const AVAI={off:0,warned:0};
const avAiOk=()=>typeof clUser!=='undefined'&&!!clUser&&typeof sb!=='undefined'&&!!sb&&!!sb.functions&&Date.now()>AVAI.off;
function avAiCtx(c){const b=avBr(c.a,c.lv);
 return{lv:c.lv,cls:c.cn,br:b?b.n:'',rn:c.rn,goal:c.g,boss:c.st.n,nb:c.nb,nbl:c.nbl,tries:c.st.tries,
  pname:S&&S.name||'',plv:S&&S.lv||1,prn:typeof REG!=='undefined'?regNm(REG.id):'',party:avParty.includes(c.a.id)?1:0}}
// trả về true nếu AI nhận trả lời (nó tự nói câu dự phòng khi thất bại)
function avAiAsk(a,c,raw,act,fallback){if(!avAiOk())return false;
 const o=G&&G.av&&G.av.find(q=>q.id===a.id);if(o){o.chat='…';o.chatT=G.t}
 const hist=(typeof CH_LOG!=='undefined'?CH_LOG:[]).slice(-6).map(e=>({n:e.n,t:e.t}));
 const tm=new Promise(r=>setTimeout(()=>r({error:{timeout:1}}),12000));
 Promise.race([sb.functions.invoke('npc-chat',{body:{npc:a.id,text:raw,ctx:avAiCtx(c),hist,act}}),tm]).then(async res=>{
  let rep=res&&res.data&&typeof res.data.reply==='string'?res.data.reply:'';
  if(!rep){let st=0;try{st=res.error&&res.error.context&&res.error.context.status||0}catch(e){}
   if(st===429){AVAI.off=Date.now()+10*6e4;if(!AVAI.warned){AVAI.warned=1;ui.sys('<b>Chat AI tạm nghỉ</b>','Bồ chat nhiều quá, NPC trả lời kiểu thường một lúc nha.','quest')}}
   else AVAI.off=Date.now()+(st===400||(res.data&&res.data.error)?2e4:3*6e4)}
  avtSay(a,typeof chClean==='function'?chClean(rep)||fallback:rep||fallback)}).catch(()=>{AVAI.off=Date.now()+3*6e4;avtSay(a,fallback)});
 return true}
