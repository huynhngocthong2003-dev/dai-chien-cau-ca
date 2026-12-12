'use strict';
// ================= CƠ CHẾ TRÙM (RAID) =================
// Trùm không chỉ nhiều máu: có cơ chế buộc người chơi học cách đánh. Mọi đòn chí mạng đều báo trước rõ ràng:
// chết vì sai cơ chế, không phải vì game gian lận.
//  · Cuồng Nộ      : cứ 30 giây đòn của trùm mạnh thêm 6%.
//  · Diệt Đội      : vòng đỏ khổng lồ quanh trùm, đếm ngược 2,6 giây; trúng mất 85% máu. Né (lướt) đúng lúc hoặc chạy ra ngoài.
//  · Truy Sát      : đánh dấu một người 5 giây rồi nổ 70% máu. Đồng đội đứng sát chia bớt sát thương; một mình thì né đúng lúc nổ.
//  · Phá Giáp      : mỗi đòn thường của trùm trúng người là +1 tầng (tối đa 5): nhận thêm 12% sát thương mỗi tầng.
//                    Xoá bằng cách đỡ đòn khi đang có khiên/Thánh Thuẫn, hoặc né hoàn hảo.
//  · Lời Nguyền    : mất 3% máu mỗi giây trong 10 giây, không hồi máu được. Giải bằng kỹ năng của Mục sư hoặc uống Bình Máu.
//  · Giáp Thần     : trùm còn 70% máu thì dựng giáp (6% máu tối đa). Sát thương chỉ vào giáp; 12 giây không phá được thì trùm hồi 8% máu.
//  · Triệu Hồi     : trùm còn 50% máu thì vận chiêu 4 giây. Ngắt bằng làm choáng hoặc dồn 4% máu tối đa vào trùm; không ngắt kịp thì 3 quái tinh anh xuất hiện.
//  · Giai Đoạn Cuối: trùm dưới 30% máu đổi nhịp: các cơ chế đến nhanh gấp 1,6 lần, Diệt Đội đánh hai lần liên tiếp,
//                    Truy Sát kèm Lời Nguyền, đòn mạnh hơn 25%.
const RD={wipe:24,mark:19,curse:27,wipeR:560,wipeD:2.6,wipeF:.85,markT:5,markF:.7,markR:150,curseT:10,curseF:.03,
 armorF:.06,armorT:12,armorHeal:.08,sumT:4,sumNeed:.04,sumN:3,sunderM:.12,sunderMax:5,rampT:30,rampM:.06,p3Speed:1.6,p3Dmg:1.25};
// ---- đặc tính riêng của từng trùm: buộc tổ đội đổi trang bị cho hợp ----
const RD_TR={nguyen:{n:'Nguyền Rủa',d:'Lời Nguyền đến dày gấp đôi, rút máu gấp rưỡi.',need:'Kháng nguyền, Giải hiệu ứng (Bộ Thánh Quang)'},
 giap:{n:'Giáp Thần Kiên Cố',d:'Giáp Thần dày gấp đôi và dựng lại lần hai ở 40% máu.',need:'Phá khiên, Xuyên giáp (Bộ Phong Ấn, Huyết Ma)'},
 ba:{n:'Bá Lực',d:'Mỗi đòn thường gây tối thiểu nhiều hơn 40%.',need:'Kháng đòn hiểm (Bộ Long Vương)'},
 pha:{n:'Xé Giáp',d:'Phá Giáp mạnh hơn 60%, chồng tới 8 tầng.',need:'Kháng phá giáp (Bộ Long Vương)'},
 trieu:{n:'Vạn Quân',d:'Triệu Hồi ba lần (75%, 50%, 25% máu), mỗi lần 4 quái tinh anh.',need:'Khống chế (Bộ Phong Ấn)'}};
const RD_TRK=Object.keys(RD_TR);
function rdTrait(type){let h=0;for(const ch of String(type))h=(h*31+ch.charCodeAt(0))>>>0;return RD_TRK[h%RD_TRK.length]}
const rdG=k=>typeof g3v==='function'?g3v(k):0;
function rdOn(f){return f&&!f.dead&&FOES[f.type]&&FOES[f.type].boss&&f.mode!=='idle'&&f.mode!=='intro'&&!f.mir}
function rdS(f){if(f.rd)return f.rd;const tr=rdTrait(f.type);f.rd={t:0,wipe:RD.wipe*.6,mark:RD.mark*.5,curse:RD.curse*.7*(tr==='nguyen'?.5:1),armor:0,aT:0,a70:0,a40:0,s50:0,s75:0,s25:0,sum:null,p3:0,tr};
 const T=RD_TR[tr];later(.6,()=>{if(!rdOn(f))return;callout('Đặc tính: '+T.n,'#ffd166',f.x,f.y-260,1);if(!S.rdTr||!S.rdTr[f.type]){S.rdTr=S.rdTr||{};S.rdTr[f.type]=1;ui.sys('<b style="color:#ffd166">ĐẶC TÍNH TRÙM · '+T.n.toUpperCase()+'</b>',T.d+' Nên mang: <b>'+T.need+'</b>.','new')}});return f.rd}
// đòn cơ chế: tính theo máu tối đa, xuyên phòng thủ; né (bất tử khi lướt) thì tránh được
function rdHit(frac,f,why){if(!P||P.dead||!D)return;let m=1;if(f){if(f.balEnr)m*=typeof BAL!=='undefined'?BAL.enrageM:2;if(f.rd&&f.rd.p3)m*=RD.p3Dmg}
 const dmg=D.hp*frac*m/Math.max(.05,1-(D.def||0));const h0=P.hp;hurtP(dmg,null);if(P.hp<h0&&why)callout(why,'#ff6a5a',P.x,P.y-150)}
function rdBanner(txt,col){callout(txt,col||'#ff4d3d',P.x,P.y-190,1);G.shake=Math.max(G.shake||0,8)}
// ---- vòng lặp cơ chế ----
const _upRD=update;update=function(rdt){_upRD(rdt);const f=G&&G.boss;if(!P)return;
 // hiệu ứng trên người chơi (cũng chạy cả khi trùm đã chết để kết thúc gọn)
 if(P.rdCurse>0){P.rdCurse-=rdt;if(!P.dead&&mode==='play'){P.rdCT=(P.rdCT||0)+rdt;if(P.rdCT>=1){P.rdCT=0;const R0=f&&f.rd;const a=Math.max(1,Math.round(D.hp*RD.curseF*(R0&&R0.tr==='nguyen'?1.5:1)*(1-rdG('cres'))));P.hp=Math.max(1,P.hp-a);num(P.x,P.y-86,a,'hurt');sparks(P.x,P.y-50,'#b06cff',5)}}}
 if(P.rdMark>0&&!(f&&rdOn(f)))P.rdMark=0;
 if(!rdOn(f)||mode!=='play')return;const R=rdS(f),dt=rdt*(R.p3?RD.p3Speed:1);R.t+=rdt;
 // giai đoạn cuối
 if(!R.p3&&f.hp<f.max*.3){R.p3=1;rdBanner('GIAI ĐOẠN CUỐI','#ff3030');ring(f.x,f.y,320,'#ff3030');sfx('roar');
  ui.sys('<b style="color:#ff5050">GIAI ĐOẠN CUỐI</b>','Trùm đổi nhịp: cơ chế dồn dập hơn, Diệt Đội đánh hai lần, đòn mạnh hơn 25%.','new')}
 // Giáp Thần
 if((!R.a70&&f.hp<f.max*.7)||(R.tr==='giap'&&R.a70&&!R.a40&&!R.armor&&f.hp<f.max*.4)){if(R.a70)R.a40=1;R.a70=1;R.armor=Math.round(f.max*RD.armorF*(R.tr==='giap'?2:1));R.armor0=R.armor;R.aT=RD.armorT;rdBanner('GIÁP THẦN · PHÁ GIÁP NGAY!','#7fd3ff');sfx('ult')}
 if(R.armor>0){R.aT-=rdt;if(R.aT<=0){R.armor=0;const h=Math.round(f.max*RD.armorHeal);f.hp=Math.min(f.max,f.hp+h);num(f.x,f.y-180,'+'+fmt(h),'heal');rdBanner('KHÔNG PHÁ KỊP GIÁP · TRÙM HỒI MÁU','#7dff9a')}}
 // Triệu Hồi
 const sumAt=R.tr==='trieu'?(!R.s75&&f.hp<f.max*.75?'s75':!R.s50&&f.hp<f.max*.5?'s50':!R.s25&&f.hp<f.max*.25?'s25':''):(!R.s50&&f.hp<f.max*.5?'s50':'');
 if(sumAt&&!R.sum){R[sumAt]=1;R.sum={t:RD.sumT,acc:0,need:f.max*RD.sumNeed*(1-Math.min(.6,rdG('cc')*.5)),st0:f.stun||0};rdBanner('TRIỆU HỒI · NGẮT CHIÊU!','#ffb13d');sfx('roar')}
 if(R.sum){const s=R.sum;s.t-=rdt;if((f.stun||0)>s.st0+.05||s.acc>=s.need){R.sum=null;f.stun=Math.max(f.stun||0,1.2);rdBanner('ĐÃ NGẮT CHIÊU','#8fe3a8');ring(f.x,f.y,200,'#8fe3a8')}
  else{s.st0=Math.min(s.st0,f.stun||0);if(s.t<=0){R.sum=null;rdSummon(f)}}}
 // Diệt Đội
 R.wipe-=dt;if(R.wipe<=0){R.wipe=RD.wipe;rdWipe(f,0);if(R.p3)later(RD.wipeD+1.2,()=>{if(rdOn(f))rdWipe(f,1)})}
 // Truy Sát
 R.mark-=dt;if(R.mark<=0){R.mark=RD.mark;rdMark(f);if(R.p3){P.rdCurse=Math.max(P.rdCurse||0,RD.curseT*.6)}}
 if(P.rdMark>0){P.rdMark-=rdt;if(P.rdMark<=0)rdMarkBoom(f)}
 // Lời Nguyền
 R.curse-=dt;if(R.curse<=0){R.curse=RD.curse;if(rdMine()){P.rdCurse=RD.curseT*(1-rdG('clean')*.5);rdBanner('LỜI NGUYỀN · CẦN GIẢI!','#b06cff');sfx('hurt')}}};
// trong tổ đội, mỗi cơ chế nhắm một người: xác suất trúng mình = 1/(số người)
function rdMates(){try{return typeof mpMatesHere==='function'?mpMatesHere():[]}catch(e){return[]}}
const rdMine=()=>Math.random()<1/(1+rdMates().length);
function rdWipe(f,second){rdBanner(second?'DIỆT ĐỘI LẦN HAI · NÉ!':'DIỆT ĐỘI · NÉ!','#ff3030');sfx('roar');
 tele(f.x,f.y,RD.wipeR,RD.wipeD,()=>{if(!P||P.dead)return;fx('boom',f.x,f.y,{r:RD.wipeR,col:'#ff4030',d:.7});G.shake=Math.max(G.shake||0,22);sfx('boom');
  if(Dd(P,f)<RD.wipeR)rdHit(RD.wipeF,f,'Trúng Diệt Đội')},'#ff3030',0,'wipe')}
function rdMark(f){if(!rdMine())return;P.rdMark=RD.markT;rdBanner('BỊ TRUY SÁT · GỌI ĐỒNG ĐỘI!','#ff5a8a');sfx('hurt')}
function rdMarkBoom(f){P.rdMark=0;const x=P.x,y=P.y;const near=rdMates().filter(m=>m.x!=null&&Math.hypot(m.x-x,(m.y-y)*1.8)<RD.markR).length;
 fx('boom',x,y,{r:RD.markR,col:'#ff5a8a',d:.5});ring(x,y,RD.markR,'#ff5a8a');sfx('boom');
 if(near)callout('Chia sát thương với '+near+' đồng đội','#8fe3a8',x,y-170);rdHit(RD.markF/(1+near),f,'Trúng Truy Sát')}
function rdSummon(f){rdBanner('TRÙM ĐÃ TRIỆU HỒI!','#ffb13d');const R=REGIONS[REG.id],pool=[];(R&&R.spawns||[]).forEach(s=>s.t.forEach(t=>{if(FOES[t]&&!FOES[t].boss&&!pool.includes(t))pool.push(t)}));
 const nS=RD.sumN+(f.rd&&f.rd.tr==='trieu'?1:0);for(let i=0;i<nS;i++){const t=pool[(pool.length-1-i%Math.max(1,pool.length))]||pool[0];if(!t)break;const g=mkFoe(t,clamp(f.x+rand(-220,220),ARENA[0]+60,ARENA[1]-60),clamp(f.y+rand(-80,80),TOP,BOT));
  g.elite=1;g.max=g.hp=Math.round(g.max*3.2);g.aggro=9;g.life=1e9;G.foes.push(g);sparkRise(g.x,g.y,'#ffb13d',12)}}
// ---- Giáp Thần & ngắt chiêu: đo sát thương vào trùm ----
const _dmgRD=dmgFoe;dmgFoe=function(f,mul,o){const R=f&&f.rd;if(!R||!(R.armor>0||R.sum))return _dmgRD.apply(this,arguments);
 const h0=f.hp;const r=_dmgRD.apply(this,arguments);const d=Math.max(0,h0-f.hp);
 if(R.sum)R.sum.acc+=d;
 if(R.armor>0&&d>0){f.hp=h0;f.dead=0;R.armor-=d*(1+rdG('sbrk')+rdG('pen')*.5);if(R.armor<=0){R.armor=0;if(typeof g3Has8==='function'&&g3Has8('pa'))g3PaMark(f);rdBanner('GIÁP THẦN ĐÃ VỠ!','#7fd3ff');ring(f.x,f.y,220,'#7fd3ff');f.stun=Math.max(f.stun||0,2);sfx('boom')}}
 return r};
// ---- Phá Giáp & Cuồng Nộ trên đòn của trùm ----
const _hpRD=hurtP;hurtP=function(dmg,src){const p=P;if(p&&src&&src.type&&FOES[src.type]&&FOES[src.type].boss&&!p.dead){const F=FOES[src.type];
  const R=src.rd;if(R){dmg*=1+RD.rampM*Math.floor(R.t/RD.rampT);if(R.p3)dmg*=RD.p3Dmg}
  if(p.inv>0){if(p.perfect>0&&p.rdSund){p.rdSund=0;callout('Xoá Phá Giáp','#9be7ff',p.x,p.y-150)}}
  else if(dmg>=F.dmg*.6){if((p.shield>0||p.buffs.aegis)&&p.rdSund){p.rdSund=0;callout('Đỡ đúng lúc · xoá Phá Giáp','#9be7ff',p.x,p.y-150)}
   else{const xg=R&&R.tr==='pha';dmg*=1+RD.sunderM*(xg?1.6:1)*(1-rdG('sres'))*(p.rdSund||0);if(rdOn(src)&&(p.rdSund||0)<(xg?8:RD.sunderMax)){p.rdSund=(p.rdSund||0)+1;if(p.rdSund>=3)callout('Phá Giáp ×'+p.rdSund,'#ffb36b',p.x,p.y-150)}}}}
 return _hpRD.call(this,dmg,src)};
// hết trận thì xoá hiệu ứng
const _bkRD=bossKilled;bossKilled=function(f){const r=_bkRD.apply(this,arguments);if(P){P.rdSund=0;P.rdMark=0;P.rdCurse=0}return r};
// ---- giải Lời Nguyền ----
const _castRD=cast;cast=function(i){const id=skl()[i],c0=P&&P.cd?P.cd[i]:0;const r=_castRD.apply(this,arguments);
 if(P&&P.rdCurse>0&&P.cd&&P.cd[i]>c0&&(S.cls==='cleric'||(CLASSES[S.cls]&&CLASSES[S.cls].kind==='holy'))){P.rdCurse=0;callout('Đã giải nguyền','#fff3a0',P.x,P.y-150);sparkRise(P.x,P.y,'#fff3a0',16)}return r};
if(typeof drink==='function'){const _upot=drink;drink=function(){const n=S.pot;const r=_upot.apply(this,arguments);if(S.pot<n&&P&&P.rdCurse>0){P.rdCurse=0;callout('Đã giải nguyền','#fff3a0',P.x,P.y-150)}return r}}
// Lời Nguyền chặn hồi máu: giữ máu không tăng trong lúc bị nguyền (trừ khi vừa giải bằng bình)
{let lastHp=0;const _u2=update;update=function(rdt){if(P&&P.rdCurse>0&&lastHp&&P.hp>lastHp)P.hp=lastHp;_u2(rdt);if(P)lastHp=P.rdCurse>0?P.hp:0}}
// ---- vẽ ----
const _dfRD=drawFx;drawFx=function(c){_dfRD(c);if(!P||P.hidden)return;const t=G.t;
 if(P.rdMark>0){c.save();c.translate(P.x,P.y);c.scale(1,.5);c.strokeStyle='#ff5a8a';c.lineWidth=4;c.setLineDash([12,8]);c.lineDashOffset=-t*60;c.beginPath();c.arc(0,0,RD.markR,0,7);c.stroke();c.setLineDash([]);
  c.globalAlpha=.18+.15*Math.sin(t*12);c.fillStyle='#ff5a8a';c.beginPath();c.arc(0,0,RD.markR*(1-P.rdMark/RD.markT),0,7);c.fill();c.restore();
  c.save();c.fillStyle='#ff5a8a';c.font="900 30px 'Baloo 2',sans-serif";c.textAlign='center';c.strokeStyle='#1a0610';c.lineWidth=5;const s='◎ '+Math.ceil(P.rdMark);c.strokeText(s,P.x,P.y-170);c.fillText(s,P.x,P.y-170);c.restore()}
 if(P.rdCurse>0){c.save();c.globalCompositeOperation='lighter';glow(c,P.x,P.y-50,70+6*Math.sin(t*6),'rgba(176,108,255,1)',.45);c.restore();
  c.save();c.fillStyle='#d0a8ff';c.font="800 18px 'Baloo 2',sans-serif";c.textAlign='center';c.fillText('NGUYỀN '+Math.ceil(P.rdCurse),P.x,P.y-140);c.restore()}
 if(P.rdSund>0){c.save();c.fillStyle='#ffb36b';c.font="800 17px 'Baloo 2',sans-serif";c.textAlign='center';c.fillText('Phá Giáp ×'+P.rdSund,P.x,P.y-122);c.restore()}
 const f=G.boss;if(!f||f.dead||!f.rd)return;const R=f.rd;
 if(R.armor>0){c.save();c.globalCompositeOperation='lighter';c.strokeStyle='#7fd3ff';c.lineWidth=5;c.globalAlpha=.7;c.beginPath();c.ellipse(f.x,f.y-80,130,150,0,0,7);c.stroke();glow(c,f.x,f.y-80,140,'rgba(127,211,255,1)',.25);c.restore();
  rdBar(c,f.x,f.y-215,R.armor/R.armor0,'#7fd3ff','GIÁP THẦN '+Math.ceil(R.aT)+'s')}
 if(R.sum)rdBar(c,f.x,f.y-240,1-R.sum.t/RD.sumT,'#ffb13d','TRIỆU HỒI · ngắt: '+Math.min(100,Math.round(R.sum.acc/R.sum.need*100))+'%');
 if(R.p3){c.save();c.globalCompositeOperation='lighter';glow(c,f.x,f.y-90,170+10*Math.sin(t*5),'rgba(255,40,40,1)',.25);c.restore()}};
function rdBar(c,x,y,k,col,txt){c.save();const w=200;c.fillStyle='rgba(10,8,20,.75)';c.fillRect(x-w/2-2,y-2,w+4,14);c.fillStyle=col;c.fillRect(x-w/2,y,w*clamp(k,0,1),10);
 c.font="800 16px 'Baloo 2',sans-serif";c.textAlign='center';c.fillStyle='#fff';c.strokeStyle='#000';c.lineWidth=4;c.strokeText(txt,x,y-6);c.fillText(txt,x,y-6);c.restore()}
