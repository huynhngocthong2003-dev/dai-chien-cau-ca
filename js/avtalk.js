'use strict';
// avtalk.js — 10 nhà thám hiểm ảo nói chuyện với nhau trong khung chat (theo đồng hồ chung, máy nào cũng thấy cùng câu)
// và hiểu người chơi nói gì: gọi tên, hỏi cấp/vùng/trùm/nghề, rủ tổ đội, xin máu, khen/chê, hỏi mẹo…
const AVT_SLOT=150;
const AVT_CN={knight:'Hiệp sĩ',archer:'Cung thủ',barb:'Chiến binh',rogue:'Đạo tặc',mage:'Pháp sư',cleric:'Tu sĩ'};
const avtNorm=s=>String(s||'').replace(/[Đđ]/g,'d').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const avtOn=()=>typeof mpOnline!=='function'||mpOnline();
const avtNm=a=>AVM[a.id].n;
const avtNick=a=>avtNm(a).split(/(?=\p{Lu})/u).slice(0,2).join(' ');
const avtP=(arr,...k)=>arr[Math.floor(avH(...k)*arr.length)%arr.length];
// tình trạng hiện tại của một NPC (đều tính từ đồng hồ chung)
function avtCtx(a){const t=avNow(),lv=avGLv(a,t),r=avRegAt(a,t),st=avStage(a,t),R=REGIONS[st.n],nb=R&&FOES[R.boss];
 return{a,lv,r,rn:regNm(r),st,nb:nb?nb.n:'',nbl:nb?nb.lv:0,g:(AVM_GOALS[avGoal(a,t)]||{}).n||'',q:AVP[a.id]||{},cn:AVT_CN[a.c]||'',lb:st.n?(FOES[REGIONS[st.n-1].boss]||{}).n:''}}
// hiện câu nói: vào nhật ký chat + bong bóng nếu NPC đang ở cùng vùng
function avtSay(a,txt){if(!txt)return;const o=G&&G.av&&G.av.find(q=>q.id===a.id);
 if(o){o.chat=txt;o.chatT=G.t}if(typeof chLog==='function')chLog(avtNm(a),txt,'av')}

// ================= NPC nói chuyện với nhau =================
const AVT_TOP=[
 // hỏi cấp
 (A,B)=>[[0,avtNick(B.a)+' ơi Lv mấy rồi?'],[1,'Lv'+B.lv+' nè, còn bồ?'],[0,A.lv>B.lv?'Lv'+A.lv+', hơn bồ rồi nha 😎':A.lv<B.lv?'Lv'+A.lv+'… thua bồ rồi 😭':'Lv'+A.lv+', bằng nhau luôn!']],
 // rủ đánh trùm
 (A,B)=>A.nb?[[0,'Có ai rảnh đi '+A.nb+' không?'],[1,B.lv>=A.nbl?'Tui đi! Lv'+B.lv+' chắc đủ ha?':'Tui mới Lv'+B.lv+', chưa dám đụng 😅'],[0,B.lv>=A.nbl?'Ok, lát gặp ở hang trùm!':'Vậy tui solo thử trước']]:null,
 // khoe solo trùm
 (A,B)=>A.st.n?[[0,'Mới solo hạ '+A.lb+' xong, run tay ghê'],[1,B.st.n>=A.st.n?'Con đó tui hạ lâu rồi 😏':'Gắt vậy! Tui chưa hạ nổi nó'],[0,B.st.n>=A.st.n?'Ờ thì… tui chậm chút thôi':'Lên thêm vài cấp là được mà']]:null,
 // thua trùm
 (A,B)=>A.st.tries?[[0,'Thua '+A.nb+' '+A.st.tries+' lần rồi huhu'],[1,avtP(['Né đòn đỏ của nó, đừng đứng sát','Mang theo bình máu nhiều vô','Lên thêm 2 cấp nữa đi bồ'],A.a.id,B.a.id,'tip')],[0,'Ok để thử lại 💪']]:null,
 // đang ở đâu
 (A,B)=>[[0,'Ai đang ở '+A.rn+' không?'],[1,B.r===A.r?'Tui nè, đang cày bên này':'Tui ở '+B.rn+', qua chơi không?'],[0,B.r===A.r?'Gặp nhau đi, đánh chung cho nhanh':'Để lát tui ghé']],
 // buôn bán
 (A,B)=>[[0,'Bán quặng giá hữu nghị, ai lấy không?'],[1,'Bao nhiêu vậy?'],[0,'Rẻ mà, gặp ở làng nha']],
 // câu cửa miệng theo tính cách
 (A,B)=>A.q.say?[[0,avtP(A.q.say,A.a.id,'sy',Math.floor(avNow()/AVT_SLOT))],[1,avtP(['haha','Thiệt hả 😂','Chuẩn luôn','Ok bồ','Lại nữa rồi…'],B.a.id,'rx',Math.floor(avNow()/AVT_SLOT))]]:null,
 // giờ giấc
 (A,B)=>{const h=avVNH();return h>=22||h<5?[[0,'Khuya rồi ai còn cày không?'],[1,'Tui nè, cày tới sáng luôn'],[0,'Mai ngủ gục cho coi 😴']]:h<11?[[0,'Chào buổi sáng cả nhà!'],[1,'Sáng sớm đã online rồi hả?']]:[[0,'Trưa rồi, ai ăn cơm chưa?'],[1,'Vừa ăn vừa cày nè']]},
 // đua cấp
 (A,B)=>[[0,'Đua cấp không '+avtNick(B.a)+'?'],[1,B.lv>=A.lv?'Đua thì đua, sợ gì!':'Bồ cao hơn rồi còn đua gì 😤'],[0,'Ai thua bao bình máu nha']],
 // chờ người chơi (đụng trần cấp)
 (A,B)=>typeof avCapE==='function'&&A.lv>=avCapE(avNow())?[[0,'Chạm trần Lv'+A.lv+' rồi, chờ mọi người lên'],[1,'Tranh thủ cày đồ đi bồ'],[0,'Ừ, săn đồ thôi']]:null,
 // mục tiêu
 (A,B)=>A.g?[[0,'Hôm nay tui tính '+A.g.toLowerCase()],[1,B.g&&B.g!==A.g?'Tui thì '+B.g.toLowerCase()+' nè':'Giống tui luôn!']]:null];
function avtConv(slot){if(avH('tk',slot)>.7)return null;
 const on=AV.filter(a=>avOnVN(a));if(on.length<2)return null;
 const w=on.map(a=>.3+(a.soc||.5)),sw=w.reduce((s,x)=>s+x,0);let r=avH('tka',slot)*sw,ia=0;for(;ia<on.length-1;ia++){r-=w[ia];if(r<=0)break}
 const A=on[ia],rest=on.filter(a=>a!==A),B=rest[Math.floor(avH('tkb',slot)*rest.length)];
 const cA=avtCtx(A),cB=avtCtx(B);let L=null;for(let k=0;k<6&&!L;k++){const f=AVT_TOP[Math.floor(avH('tkt',slot,k)*AVT_TOP.length)];try{L=f(cA,cB)}catch(e){L=null}}
 if(!L)return null;let at=slot*AVT_SLOT+5+avH('tko',slot)*40;
 return L.map(([w,txt],i)=>{if(i)at+=4+avH('tkg',slot,i)*5;return{at,a:w?B:A,txt,k:slot+':'+i}})}
const AVT_SHOWN=new Set();let AVT_CV={slot:-1,L:null};
function avtTick(){if(!S||mode==='title'||!avtOn())return;const t=avNow(),slot=Math.floor(t/AVT_SLOT);
 if(AVT_CV.slot!==slot){AVT_CV={slot,L:avtConv(slot)}}
 for(const x of AVT_CV.L||[])if(t>=x.at&&t-x.at<8&&!AVT_SHOWN.has(x.k)){AVT_SHOWN.add(x.k);avtSay(x.a,x.txt)}
 if(AVT_SHOWN.size>60)AVT_SHOWN.clear()}
setInterval(()=>{try{avtTick()}catch(e){}},1000);

// ================= NPC hiểu người chơi =================
const AVT_IN=[
 ['party',/\b(team|to doi|pt|party|di chung|vao doi|vo doi|moi (tui|toi|minh|vao|vo|di)|lap doi|join)\b/],
 ['heal',/\b(hoi mau|heal|buff|cuu|sap chet|het mau)\b/],
 ['boss',/\b(trum|boss)\b/],
 ['lv',/\b(lv|level|cap may|cap bao nhieu|bao nhieu cap|may cap)\b/],
 ['where',/\b(o dau|vung nao|map nao|khu nao|dang o)\b/],
 ['doing',/\b(lam gi|dang lam|lam chi)\b/],
 ['who',/\b(la ai|ten gi|ai vay|ai the)\b/],
 ['cls',/\b(nghe gi|class|chuc nghiep|nghe nao|nhanh gi)\b/],
 ['bot',/\b(bot|npc|nguoi that|may ao|ai ao)\b/],
 ['tip',/\b(lam sao|cach nao|huong dan|chi voi|chi minh|meo|len cap nhanh|kho qua)\b/],
 ['trade',/\b(ban do|mua|doi do|gia bao nhieu|ban khong|trade)\b/],
 ['thx',/\b(cam on|thank|thanks|tks|camon)\b/],
 ['bye',/\b(bye|tam biet|pp|off|di ngu|ngu day|ngu ngon|ngu thoi)\b/],
 ['praise',/\b(gioi|pro|dinh|xin xo|xin qua|ghe|manh qua|idol)\b/],
 ['insult',/\b(ngu|ga|non|do te|te qua|phe|cui|noob)\b/],
 ['love',/\b(yeu|thuong|crush|dang yeu|de thuong|cute)\b/],
 ['sad',/\b(buon|chan|met|huhu|khoc)\b/],
 ['greet',/\b(chao|hi|hello|helo|alo|hey|xin chao)\b/]];
function avtIntent(n){for(const [k,re] of AVT_IN)if(re.test(n))return k;return /\?\s*$/.test(n)?'q':''}
function avtReply(c,k,me){const a=c.a,q=c.q,pick=arr=>arr[Math.floor(Math.random()*arr.length)];
 switch(k){
 case 'greet':return pick(['Chào '+me+'!','Hế lô '+me+' 👋','Chào bồ, đang ở '+c.rn+' nè']);
 case 'lv':return pick(['Tui Lv'+c.lv+' nè','Lv'+c.lv+', còn bồ Lv'+S.lv+' ha'])+(c.lv>S.lv?' 😎':c.lv<S.lv?', bồ cao hơn tui rồi':'');
 case 'where':return 'Tui đang ở '+c.rn+(c.r===REG.id?', cùng vùng với bồ luôn':'');
 case 'doing':return c.g?'Đang '+c.g.toLowerCase()+' nè':'Đang cày quái thôi';
 case 'boss':return c.st.n?(c.nb?'Tui solo hạ '+c.st.n+' trùm rồi, đang nhắm '+c.nb+(c.st.tries?' (thua '+c.st.tries+' lần 😭)':''):'Tui hạ hết trùm rồi đó!'):(c.nb?'Tui chưa hạ nổi '+c.nb+', Lv'+c.lv+' còn yếu':'Trùm hả? Để tui lên cấp đã');
 case 'cls':{const b=avBr(a,c.lv);return 'Tui là '+c.cn+(b?', nhánh '+b.n:'')}
 case 'who':return 'Tui là '+avtNm(a)+', '+c.cn+' Lv'+c.lv+'. '+(q.th?'Thích '+q.th.toLowerCase()+'.':'');
 case 'bot':return pick(['Người thật 100% nha 😤','Bot gì, tui đang ăn mì gõ phím nè','Bot mà lì đòn vầy hả 😂']);
 case 'tip':return pick(['Làm hết nhiệm vụ ải rồi hẵng đánh trùm','Cộng điểm vào Thể lực cho đỡ chết','Nâng trang bị ở lò rèn, mạnh lên liền','Né đòn đỏ của trùm, đừng đứng sát','Đi tổ đội cày cho nhanh nè']);
 case 'trade':return a.id==='chethai'?pick(['Tui bán quặng nè, giá hữu nghị!','Muốn đổi gì? Gặp tui ở làng']):pick(['Tui không buôn bán đâu, hỏi ChèTháiNhạt á','Ra chợ coi thử đi bồ']);
 case 'thx':return pick(['Có gì đâu 😄','Ok bồ!','Hông có chi!']);
 case 'bye':return pick(['Bye bồ!','Mai gặp nha!','pp 👋','Ngủ ngon nha']);
 case 'praise':return pick(['Hehe cảm ơn 😆','Biết rồi mà 😎','Bồ cũng đỉnh mà!']);
 case 'insult':return pick(['Ủa sao nói vậy 😢','Hơi buồn nha…','Gà mà Lv'+c.lv+' đó nha 😤']);
 case 'love':return pick(['Ơ… ngại ghê 🙈','Nói gì kỳ vậy 😳','Thương thì vô tổ đội với tui nè']);
 case 'sad':return pick(['Sao vậy bồ? Đi cày chung cho vui nè','Đừng buồn, có tụi mình mà','Ôm cái nè 🫂']);
 case 'q':return pick(['Hả?','Tui cũng không chắc nữa 😅','Hỏi khó dữ…','Chắc vậy á.']);
 default:return pick(['haha','Ok bồ','👍','Chuẩn luôn','Thiệt hả?','😂'])}}
let AVT_ACT='';
function avtAct(o,c,k){const a=c.a,m=avM(a.id);AVT_ACT='';
 if(k==='party'){const s=avS().set;if(avParty.includes(a.id))return AVT_ACT='join_in','Tui đang trong tổ đội với bồ mà 😄';
  if(avParty.length>=s.max)return AVT_ACT='join_full','Tổ đội đủ người rồi bồ';
  if(!o||Dd(o,P)>650)return AVT_ACT='join_far',c.r===REG.id?'Bồ chạy lại gần tui rồi mời nha':'Tui đang ở '+c.rn+', bồ qua đó rồi mời nha';
  if(Math.abs(m.lv-S.lv)>15)return AVT_ACT='join_gap','Cấp tụi mình lệch quá, đi chung không được';
  if(m.ld&&Math.random()<.5)return AVT_ACT='join_busy','Lát nha, đang bận chút';
  later(1,()=>{try{avJoin(o)}catch(e){}});AVT_ACT='join_ok';return 'Ok vô liền!'}
 if(k==='heal'&&o&&a.c==='cleric'&&!P.dead&&Dd(o,P)<520&&(o.hcd2||0)<G.t){o.hcd2=G.t+20;const h=Math.round(D.hp*.12);
  later(.8,()=>{P.hp=Math.min(D.hp,P.hp+h);num(P.x,P.y-96,'+'+h,'heal');sparkRise(P.x,P.y,'#fff1c1',14);o.cast={p0:0,t0:G.t,ty:'raise'}});AVT_ACT='heal_ok';return 'Đây, hồi máu cho bồ nè!'}
 if(k==='heal')return AVT_ACT=a.c==='cleric'?'heal_far':'heal_no',a.c==='cleric'?'Lại gần tui chút mới hồi được':'Tui không biết hồi máu, kêu Tu sĩ đi';
 if(k==='insult'){m.aff=Math.max(0,(m.aff||0)-.5)}
 if(k==='praise'||k==='thx'){m.aff=Math.min(10,(m.aff||0)+.2)}
 return null}
chReact=function(raw){if(!G||!P||mode==='title'||!avtOn())return;const n=avtNorm(raw),flat=n.replace(/[^a-z0-9]/g,''),k=avtIntent(n),me=S&&S.name?S.name:'bồ';
 const on=AV.filter(a=>avOnVN(a)),byName=on.filter(a=>flat.includes(a.id));
 const near=(G.av||[]).filter(o=>o.st!=='off'&&(avParty.includes(o.id)||Dd(o,P)<650)).map(o=>AVM[o.id]);
 const all=/\b(moi nguoi|ca nha|ae|anh em|tat ca|ai do|co ai)\b/.test(n);
 let who=byName.length?byName:near.length?near:on;
 if(!byName.length){if(!k&&Math.random()>.35)return;const many=all||k==='greet'||k==='bye';if(many){const rest=on.filter(a=>!near.includes(a)).sort(()=>Math.random()-.5);who=near.slice().sort(()=>Math.random()-.5).concat(rest)}
  const cnt=many?Math.min(all?3:2,who.length):1;
  if(!near.length&&!all&&Math.random()>.5)return; // ở xa thì không phải lúc nào cũng có người đáp
  who=(many?who:who.slice().sort(()=>Math.random()-.5)).slice(0,cnt)}
 if(k==='party'&&!byName.length)who=who.slice(0,1);
 who.forEach((a,i)=>setTimeout(()=>{try{if(!avtOn())return;const o=G.av&&G.av.find(q=>q.id===a.id),c=avtCtx(a);
  const txt=avtAct(o,c,k)||avtReply(c,k,me);if(i===0&&typeof avAiAsk==='function'&&avAiAsk(a,c,raw,AVT_ACT,txt))return;avtSay(a,txt)}catch(e){}},(1.4+i*2.2+Math.random()*1.8)*1000))};
{const st=document.createElement('style');st.textContent='.mpc-log .av b{color:#9fd8ff}.mpc-log>div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}';document.head.appendChild(st)}
// chat nhanh cũng vào nhật ký và NPC hiểu luôn
mpw.addEventListener('click',e=>{const b=e.target.closest('[data-mp="q"]');if(!b||b.disabled)return;const t=MP_CHAT[+b.dataset.i];if(!t)return;try{chLog(S?S.name:'Bạn',t,'me');chReact(t)}catch(x){}},true);
