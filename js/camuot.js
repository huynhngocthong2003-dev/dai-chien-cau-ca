'use strict';
// ================= ƯỚT, CẢM LẠNH VÀ TRẠM XÁ =================
// Xuống nước (bơi, té sông ao) là ướt sũng; dầm mưa thì ướt dần. Về nhà thay đồ là khô ngay, đứng gần lửa trại thì khô nhanh, nắng thì khô chậm.
// Để người ướt lâu (lạnh dần, mùa đông và ban đêm nhanh hơn) thì bị cảm: hắt xì, đi chậm, hao sức, ngủ dậy không hồi đủ sức.
// Cảm tự khỏi sau vài đêm, hoặc ghé Trạm xá trong làng (Bác sĩ Hạnh, 7h–17h) khám và uống thuốc là khỏi ngay.
ITEMS.thuoccam={n:'Thuốc cảm',t:'use',price:30,d:'Uống khi bị cảm là khỏi ngay. Mua ở Trạm xá trong làng.'};
BLDDEF.tramxa={w:5,h:3,roof:2,wall:'#f2f0e8',roofc:'#3a7ab0',door:2,win:[1,3],shut:'#3a7ab0'};
const CU={lastM:null,sn:0,snT:8,say:'',sayT:0};
const CU_LANH=240,CU_KHAM=80,CU_THUOC=60;
const BS={n:'Bác sĩ Hạnh',look:{skin:'#e8b896',hair:'#2a2420',shirt:'#f4f4f0',pants:'#4a5a7a',bun:1},h:[7,17]};
const cuOut=m=>!!m&&!(m.indoor||m.room||m.home||m.froom||m.inner)&&m.id!=='hang';
const bsOpen=()=>{const h=hour();return h>=BS.h[0]&&h<BS.h[1]};

// ---- trạm xá ở góc đông nam làng
{const f=genLang;genLang=function(){const m=f();const X=LX(37),Y=LY(19);for(let y=Y-1;y<=Y+3;y++)for(let x=X;x<=X+4;x++)delete m.deco[key(x,y)];addB(m,'tramxa',X,Y,'tramxa');return m}}
const TX=()=>LX(37),TY=()=>LY(19);
{const f=extraDraw;extraDraw=function(D,m){f(D,m);try{
 if(m.id==='lang'){D.push([TY()+2.9,9,x=>{const X=(TX()+1)*16+8,Y=TY()*16-10;x.fillStyle='#2a1a10';x.fillRect(X-1,Y-1,12,12);x.fillStyle='#fff';x.fillRect(X,Y,10,10);x.fillStyle='#d8302a';x.fillRect(X+4,Y+1,2,8);x.fillRect(X+1,Y+4,8,2)}]);
  if(bsOpen())D.push([TY()+3.8,9,x=>drawPerson(x,(TX()+3.4)*16,(TY()+3.8)*16,BS.look,0,0,0)])}
 if(!S||mode!=='play'||curMap()!==m)return;
 const cam=!!S.cam,uot=S.uot||0;if(!cam&&uot<5&&CU.sayT<=0)return;
 D.push([S.py+.02,9,x=>{const X=S.px*16,Y=S.py*16;
  if(uot>=5){x.fillStyle='rgba(120,180,255,.85)';for(let i=0;i<3;i++){const k=(G.t*1.4+i/3)%1;if(k*100>uot+20)continue;x.fillRect(Math.round(X-6+i*6),Math.round(Y-26+k*20),1,2)}}
  if(CU.sayT>0){x.save();x.font='bold 5px sans-serif';x.textAlign='left';const t=CU.say,w=Math.ceil(x.measureText(t).width)+6,bx=Math.round(X-w/2),by=Math.round(Y-50);
   x.globalAlpha=Math.min(1,CU.sayT*2);x.fillStyle='#2a1a10';x.fillRect(bx-1,by-1,w+2,10);x.fillStyle='#fff8e8';x.fillRect(bx,by,w,8);x.fillStyle='#2a1a10';x.fillText(t,bx+3,by+6);x.restore()}}])}catch(e){}}}

// ---- ướt, khô, lạnh, cảm theo thời gian trong game
function cuCatch(){S.cam={d:S.days};S.lanh=0;toast('Hắt xì! Bạn bị cảm rồi. Ghé Trạm xá hoặc nghỉ ngơi cho khỏe.','lv');sfx('no')}
function cuCure(msg){S.cam=null;S.lanh=0;if(msg)toast(msg,'lv')}
{const f=update;update=function(dt){f(dt);if(mode!=='play'||!S||G.pause){CU.lastM=null;return}
 if(CU.sayT>0)CU.sayT-=dt;
 const now=S.days*1440+S.min;if(CU.lastM==null)CU.lastM=now;const d=Math.min(60,now-CU.lastM);CU.lastM=now;
 const m=curMap();if(!m)return;
 // hắt xì
 if(S.cam){CU.snT-=dt;if(CU.snT<=0){CU.snT=25+Math.random()*35;CU.say=['Hắt xì!','Hắt... xì!','Sụt sịt...','Ư... lạnh quá'][Math.random()*4|0];CU.sayT=1.8}}
 if(d<=0)return;
 const water=typeof boiNow==='function'&&boiNow(),rain=cuOut(m)&&S.weather!=='nang';
 const was=S.uot||0;let u=was;
 if(water){u=100;if(was<100&&!S.uotTip){S.uotTip=1;toast('Ướt sũng rồi! Về nhà thay đồ hoặc hơ lửa trại kẻo cảm.')}}
 else if(rain)u=Math.min(Math.max(u,0)+d*.5,Math.max(u,70));
 else{const fire=typeof stNear==='function'&&stNear(m,2);u=Math.max(0,u-d*(fire?3:cuOut(m)?1:.8));if(fire&&was>0&&u===0)toast('Hơ lửa khô người rồi.')}
 S.uot=Math.round(u*10)/10;
 // lạnh dần khi còn ướt
 const h=hour(),k=(S.season===3?2:1)*(h>=19||h<6?1.5:1);
 if(S.uot>=30)S.lanh=(S.lanh||0)+d*k;else if(S.lanh)S.lanh=Math.max(0,S.lanh-d*.5);
 if(!S.cam&&S.lanh>=CU_LANH)cuCatch();
 if(S.cam){CU.acc=(CU.acc||0)+d;if(CU.acc>=25){CU.acc-=25;S.energy=Math.max(0,S.energy-1)}}}}
{const f=movePlayer;movePlayer=function(dt){return f(S&&S.cam?dt*.85:dt)}}
// về nhà: thay bộ đồ khô
{const f=goMap;goMap=function(id,...a){const r=f(id,...a);try{const m=G.maps[id];if(m&&m.home&&S.uot>0){S.uot=0;S.lanh=Math.max(0,(S.lanh||0)-60);toast('Thay bộ đồ khô, ấm hẳn người.')}}catch(e){}return r}}
// ngủ: thay đồ ngủ khô; cảm thì sức không hồi đủ, vài đêm tự khỏi
{const f=sleep;sleep=function(...a){const r=f.apply(this,a);try{S.uot=0;S.lanh=0;CU.lastM=null;
 if(S.cam){const n=S.days-S.cam.d;if(n>=4||n>=2&&Math.random()<.4){S.cam=null;S.summary&&S.summary.notes.push('Ngủ một giấc, khỏi cảm rồi.')}
  else{S.energy=Math.min(S.energy,Math.round(S.emax*.65));S.summary&&S.summary.notes.push('Vẫn còn cảm, sức chỉ hồi một phần. Ghé Trạm xá cho mau khỏi.')}}}catch(e){}return r}}
// thuốc cảm
{const f=useItem;useItem=function(it,m,tx,ty,o){if(it&&it.id==='thuoccam'){G.swing=.2;if(!S.cam){toast('Đang khỏe, cất để dành.');return}takeItem('thuoccam',1);sfx('eat');cuCure('Uống thuốc xong, khỏi cảm rồi.');return}return f.apply(this,arguments)}}

// ---- chip trạng thái dưới đồng hồ
{const f=hudU;hudU=function(){const r=f.apply(this,arguments);try{const c=$('#clock');if(!c)return r;let e=$('#hstt');if(!e){e=document.createElement('div');e.id='hstt';c.appendChild(e)}
 const u=Math.round(S.uot||0),t=S.cam?'Bị cảm':u>=5?'Ướt '+u+'%':'';if(e.textContent!==t){e.textContent=t;e.className=S.cam?'cam':'';e.hidden=!t}}catch(e){}return r}}
{const st=document.createElement('style');st.textContent='#hstt{font-size:11px;font-weight:700;color:#2a5a9a;text-align:right;line-height:1.2}#hstt.cam{color:#b8301a}#hstt[hidden]{display:none}.bsl{display:flex;gap:8px;align-items:center}.bsl canvas{width:48px;height:48px;image-rendering:pixelated;flex:none}';document.head.appendChild(st)}

// ---- trạm xá: bác sĩ đứng ngoài cửa, bấm vào cửa hoặc bác sĩ để khám
function bsNear(){if(S.map!=='lang'||!bsOpen())return false;return Math.hypot(S.px-TX()-3.4,S.py-TY()-3.8)<1.3}
{const f=act;act=function(){if(G.fish||G.pause||G.place||mode!=='play')return f();if(bsNear()){ui.open('tramxa');return}return f()}}
{const f=useSpot;useSpot=function(sp){if(sp&&sp.k==='tramxa'){if(!bsOpen()){toast('Trạm xá mở cửa từ 7 giờ tới 17 giờ.');return}ui.open('tramxa');return}return f.apply(this,arguments)}}
PANELS.tramxa=()=>{const u=Math.round(S.uot||0);
 const line=S.cam?'Sốt nhẹ, sổ mũi. Uống thuốc là khỏi ngay, khỏi nằm mấy ngày.':u>=30?'Ướt hết rồi kìa! Về nhà thay đồ hoặc hơ lửa đi kẻo cảm.':(S.lanh||0)>60?'Người hơi lạnh. Giữ ấm nha.':'Khỏe re! Đi mưa, té sông thì nhớ thay đồ cho khô.';
 return['Trạm xá',`<div class="bsl"><canvas data-bsp width="24" height="32"></canvas><div><b>${BS.n}</b><p>${line}</p></div></div>
  <div class="row c">${S.cam?`<button class="sb" data-bs="kham" ${S.gold<CU_KHAM?'disabled':''}>Khám, uống thuốc ${CU_KHAM}đ</button>`:''}<button class="sb alt" data-bs="mua" ${S.gold<CU_THUOC?'disabled':''}>Mua thuốc cảm ${CU_THUOC}đ</button></div>`]};
{const f=ui.draw;ui.draw=function(...a){const r=f.apply(this,a);try{const c=document.querySelector('#pn [data-bsp]');if(c){const x=c.getContext('2d');x.clearRect(0,0,24,32);x.drawImage(personSprite(BS.look,0,0,0),3,1)}}catch(e){}return r}}
$('#pn').addEventListener('click',e=>{if(PN!=='tramxa')return;const t=e.target.closest('[data-bs]');if(!t)return;
 if(t.dataset.bs==='kham'){if(!S.cam||S.gold<CU_KHAM)return;S.gold-=CU_KHAM;sfx('coin');cuCure('Bác sĩ Hạnh cho uống thuốc. Khỏi cảm rồi!');save();ui.draw();return}
 if(t.dataset.bs==='mua'){if(S.gold<CU_THUOC)return;if(!addItem('thuoccam',1)){toast('Túi đầy rồi.');return}S.gold-=CU_THUOC;sfx('coin');toast('Đã mua Thuốc cảm.');save();ui.draw()}});
// biểu tượng thuốc cảm: lọ thuốc nâu nhãn trắng
{const f=drawIcon;drawIcon=function(x,k,X,Y,Sz){if(k!=='thuoccam')return f(x,k,X,Y,Sz);x.save();x.translate(X,Y);x.scale(Sz/16,Sz/16);
 P(x,5,2,6,2,'#d8d4cc');P(x,6,4,4,1,'#8a5a2c');P(x,4,5,8,9,'#8a4a1c');P(x,5,6,6,7,'#a85a24');P(x,5,8,6,3,'#f4f0e8');P(x,7,8,2,3,'#d8302a');P(x,6,9,4,1,'#d8302a');x.restore()}}
