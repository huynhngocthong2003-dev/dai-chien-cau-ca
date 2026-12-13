'use strict';
// ================= RÈN LUYỆN BÊN BÙ NHÌN =================
// Đánh Hình Nộm Luyện Tập ở làng → tích điểm Rèn Luyện, mỗi bậc +1 chỉ số gốc (luân phiên theo nghề).
// Bậc tối đa = cấp nhân vật. Đòn cần cho bậc kế: 25 + bậc hiện tại.
// Đủ 1500 đòn (điều kiện chung của nghề Thần Thoại) → Hồn Bù Nhìn mở lời, chỉ đường tới nghề ẩn Thần Thoại.
const DTR_GAP=.1,DTR_HINT=1500;
const dtrS=()=>{const m=myS();m.tr=m.tr||{n:0,h:0,p:{}};m.tr.p=m.tr.p||{};return m.tr};
const dtrNeed=n=>25+n;
const dtrCap=()=>Math.max(1,S.lv);
// thứ tự cộng: chỉ số tấn công của nghề ×2, Nhanh nhẹn, Thể lực, Tinh thần
function dtrOrder(){const C=CLASSES[S.cls]||CLASSES.knight,a=C._atk||'str';return[a,'agi',a,'vit','per']}
// cộng điểm rèn luyện vào chỉ số gốc khi tính chỉ số
{const _d=derive;derive=function(){const t=S&&S.my&&S.my.tr;if(!t||!t.n)return _d.apply(this,arguments);
 for(const k in t.p)S.bonus[k]=(S.bonus[k]||0)+t.p[k];try{return _d.apply(this,arguments)}finally{for(const k in t.p)S.bonus[k]-=t.p[k]}}}
function dtrHit(f){const t=dtrS(),now=G.t;if(now-(G.dtrT||-9)<DTR_GAP)return;G.dtrT=now;
 if(t.n>=dtrCap()){if(!G.dtrCapT||now-G.dtrCapT>20){G.dtrCapT=now;callout('Rèn luyện đã tới giới hạn cấp '+S.lv,'#9fc7e0',f.x,f.y-150)}return}
 t.h++;if(t.h<dtrNeed(t.n))return;t.h=0;const O=dtrOrder(),k=O[t.n%O.length];t.n++;t.p[k]=(t.p[k]||0)+1;refresh();
 callout('+1 '+STAT_N[k]+' · Rèn luyện '+t.n,'#ffd166',P.x,P.y-140);sfx('ting');sparkRise(P.x,P.y,'#ffd166',10);
 if(t.n%10===0)ui.sys('<b>Rèn luyện bậc '+t.n+'</b>','Đánh bù nhìn đã cộng: '+STATS.filter(s=>t.p[s]).map(s=>STAT_N[s]+' +'+t.p[s]).join(', ')+'.','title');save()}
{const _f=dmgFoe;dmgFoe=function(f,mul,o){const live=S&&f&&!f.dead&&f.type==='dummy'&&!(o&&o.pet);const r=_f.apply(this,arguments);
 if(live){try{dtrHit(f);const m=myS();if(m.dum>=DTR_HINT&&!m.wh.dumH){m.wh.dumH=1;save();later(1.8,()=>{if(mode==='play')dtrOpen();else ui.sys('<b>Bù nhìn muốn nói chuyện</b>','Lại gần bù nhìn ở làng và bấm E (Nói chuyện).','secret')})}}catch(e){}}return r}}
// ---- gợi ý nghề ẩn Thần Thoại ----
const DTR_TIP={
 knight:['Chịu 300 đòn khi đang mang khiên hoặc Thánh Giáp.','Lúc bình minh (5 đến 7 giờ), đứng yên 8 giây cạnh ta, ngay tại làng.'],
 archer:['Hạ 300 quái từ thật xa (bắn từ ngoài tầm với của chúng).','Khi đêm xuống, làm ngã một cái cây trong lúc đứng thật xa nó.'],
 barb:['Hạ 200 quái liên tục: không gục ngã, không quay về làng.','Khoảnh khắc chuỗi chạm 200, con đường sẽ tự mở.'],
 rogue:['Né hoàn hảo 200 lần (né đúng lúc đòn sắp chạm).','Trong đêm, hạ liên tiếp 25 quái mà không để chúng chạm vào ngươi.'],
 mage:['Tung 2000 kỹ năng.','Từ 23 giờ tới 1 giờ sáng, bắt một Hồn Lạc trong vòng 2 giây sau khi vừa tung kỹ năng.'],
 cleric:['10 lần tụt dưới 10% máu rồi hồi lại trên 60% mà không gục.','Đêm xuống, về làng với máu dưới 30%, đứng yên 6 giây bên giếng.']};
function dtrTalk(){const m=myS(),b=myBase(),M=MYJ[b],t=dtrS(),ok=(v,n)=>(v>=n?'✓ ':'· ')+Math.min(v,n)+'/'+n;
 const L=['Bộp… bộp… Ngươi đánh ta đã '+m.dum+' đòn. Rơm trong người ta đã nhớ hết sức lực của ngươi. (Rèn luyện bậc '+t.n+')'];
 if(!M){L.push('Con đường ngươi đang đi không dẫn tới cõi Thần Thoại. Nhưng sức mạnh ngươi rèn ở đây vẫn theo ngươi.');return{lines:L}}
 if(m.ok[M.k]){L.push('Ngươi đã là '+M.n+'. Ta chẳng còn gì để dạy. Cứ đánh tiếp cho đỡ buồn tay.');return{lines:L}}
 const T=DTR_TIP[b]||['',''],need=m[M.need[0]]||0;
 L.push('Ta biết một bí mật. Có một lối đi dành cho '+(CLASSES[b]||{}).n+': '+M.n+'. Không ai chỉ đường, ngoài một bù nhìn rơm.');
 L.push('Trước hết, ai cũng phải qua năm cửa. Cấp: '+ok(S.lv,MY_LV)+'. Đòn lên ta: '+ok(m.dum,MY_C.dum)+'. Cây đốn ngã: '+ok(m.tree,MY_C.tree)+'.');
 L.push('Linh hồn săn được (hồn ma ban đêm hoặc đốm sáng Hồn Lạc trôi ngoài bãi săn): '+ok(m.soul,MY_C.soul)+'. Thú cưỡi hoang dã đã thuần phục: '+ok(mtS().length,1)+'.');
 L.push('Riêng ngươi: '+T[0]+' Hiện tại: '+ok(need,M.need[1])+'.');
 L.push(myReady(b)?'Mọi cửa đã mở. Giờ chỉ còn khoảnh khắc: '+T[1]:'Khi mọi cửa đã mở, hãy chờ khoảnh khắc này: '+T[1]);
 L.push('Muốn nghe lại thì cứ tới gần ta và hỏi.');return{lines:L}}
const dtrSpirit={id:'dumsp',n:'Hồn Bù Nhìn',look:'elder'};
function dtrOpen(){if(mode!=='play')return;dtrSpirit.x=P.x;dtrSpirit.y=P.y;ui.openDialog(dtrSpirit)}
{const _t=npcTalk;npcTalk=function(n){if(n&&n.id==='dumsp')return dtrTalk();return _t.apply(this,arguments)}}
const dtrNear=()=>S&&S.my&&S.my.wh&&S.my.wh.dumH&&G.foes.find(f=>f.type==='dummy'&&!f.dead&&Dd(f,P)<120);
{const _u=update;update=function(){const r=_u.apply(this,arguments);try{G.dtrN=null;if(mode==='play'&&P&&!P.dead&&!G.near&&!G.chest&&!G.wellAw&&!G.portal){const d=dtrNear();if(d){G.dtrN=d;if(tap('talk'))dtrOpen()}}}catch(e){}return r}}
{const _h=hudTick;hudTick=function(){const r=_h.apply(this,arguments);try{if(mode==='play'&&G.dtrN&&!$('#prompt').textContent)setTxt('#prompt','E · Hỏi chuyện bù nhìn')}catch(e){}return r}}
