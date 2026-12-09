// ================= GIỌNG ĐỌC =================
// VOX: tệp giọng thu sẵn (nếu có). Không có thì dùng giọng đọc của máy (vi-VN).
const VOX={};
// Không ép cao độ (nghe như máy biến giọng). Mỗi vai chỉ khác nhẹ tốc độ + chọn giọng nam/nữ.
const VOXP={nar:{p:1,r:.9,g:'m'},elder:{p:.96,r:.88,g:'m'},merchant:{p:1.02,r:1,g:'m'},smith:{p:.94,r:.9,g:'m'},kid:{p:1.12,r:1.04,g:'f'},sys:{p:1,r:.94,g:'f'}};
let voxA=null,viVoice=null,viVoices=[];
const VFEM=/hoaimy|hoai my|\ban\b|linh|mai|lan|female|nữ|google/i,VMALE=/namminh|nam minh|minh|male|nam\b/i;
function vScore(x){let s=0;if(/natural|online|neural|premium|enhanced/i.test(x.name))s+=4;if(/google/i.test(x.name))s+=2;if(!x.localService)s+=1;return s}
function pickVoice(){if(!window.speechSynthesis)return;viVoices=speechSynthesis.getVoices().filter(x=>/^vi/i.test(x.lang)).sort((a,b)=>vScore(b)-vScore(a));
 const want=typeof SET!=='undefined'&&SET.vname;viVoice=(want&&viVoices.find(x=>x.name===want))||viVoices[0]||null}
function voiceFor(g){if(typeof SET!=='undefined'&&SET.vname)return viVoice;if(viVoices.length<2)return viVoice;
 const re=g==='f'?VFEM:VMALE,alt=g==='f'?VMALE:VFEM;return viVoices.find(x=>re.test(x.name)&&!alt.test(x.name))||viVoice}
if(window.speechSynthesis){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
function hush(){if(voxA){voxA.pause();voxA=null}if(window.speechSynthesis)speechSynthesis.cancel()}
// trả về số giây ước lượng. npc=1: lời thoại NPC thường (chỉ đọc khi bật "Đọc lời NPC")
function say(text,who='nar',key,npc){hush();const HS=typeof SET!=='undefined';if(muted||(HS&&!SET.voice)||(npc&&HS&&!SET.npcv))return 0;const VV=HS?SET.voice:1;const t=String(text).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').replace(/…/g,', ').trim();if(!t)return 0;
 if(key&&VOX[key]){try{voxA=new Audio(VOX[key]);voxA.volume=.95*VV;voxA.play().catch(()=>{});return VOX[key+'_d']||t.length/14}catch(e){}}
 const P=VOXP[who]||VOXP.nar,V=voiceFor(P.g);
 if(window.speechSynthesis&&V){const u=new SpeechSynthesisUtterance(t);u.voice=V;u.lang=V.lang;u.pitch=P.p;u.rate=P.r;u.volume=VV;speechSynthesis.speak(u)}
 return t.length/13}
const NPCV={elder:'elder',merchant:'merchant',smith:'smith',kid:'kid',well:'elder'};

// ================= CỐT TRUYỆN =================
const STORY=[
 {k:'st1',t:'Ngàn năm trước, Cổng Hừng Đông bị phong ấn dưới bầu trời sao, giữ lũ quái vật ngủ yên bên kia ranh giới.'},
 {k:'st2',t:'Nhưng đêm nay, phong ấn đã nứt. Trời nhuộm đỏ, và quái vật bắt đầu thức giấc.'},
 {k:'st3',t:'Làng Sương Mai, ngôi làng cuối cùng dưới chân cổng, đang chờ một người dám đứng lên.'},
 {k:'st4',t:'Giữa cột sáng bình minh, một linh hồn được chọn đã mở mắt. Người đó… chính là bạn.'}];
const st={i:0,t:0,dur:6,fade:0,stars:null,emb:[]};
function startStory(){mode='story';const el=$('#story');el.hidden=false;st.i=-1;st.stars=Array.from({length:160},()=>[Math.random()*1600,Math.random()*620,Math.random()*2+.4,Math.random()*7]);st.emb=[];storyGo(0)}
function storyGo(i){if(i>=STORY.length){endStory();return}st.i=i;st.t=0;const s=STORY[i];const cap=$('#story .cap');cap.classList.remove('on');void cap.offsetWidth;cap.textContent=s.t;cap.classList.add('on');
 $('#story .dots').innerHTML=STORY.map((_,j)=>`<i class="${j===i?'on':j<i?'done':''}"></i>`).join('');
 const d=say(s.t,'nar',s.k);st.dur=Math.max(5.5,d+1.4);sfx(i===1?'boom':'ting')}
function endStory(){if(mode!=='story')return;hush();$('#story').hidden=true;startAwaken()}
function storyTick(dt){st.t+=dt;if(st.t>st.dur)storyGo(st.i+1);if(mode!=='story')return;
 const cv=$('#storyc'),c=cv.getContext('2d');const W2=1600,H2=900;c.setTransform(cv.width/W2,0,0,cv.height/H2,0,0);const t=st.t,T=performance.now()/1000;
 c.save();const z=1+t*.012;c.translate(W2/2,H2/2);c.scale(z,z);c.translate(-W2/2,-H2/2);
 [panelSeal,panelCrack,panelVillage,panelHero][st.i](c,t,T,W2,H2);c.restore();
 // viền điện ảnh
 const v=c.createRadialGradient(W2/2,H2/2,H2*.35,W2/2,H2/2,H2*.95);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.75)');c.fillStyle=v;c.fillRect(0,0,W2,H2);
 const fi=Math.min(1,t/.7),fo=Math.min(1,(st.dur-t)/.6);c.fillStyle=`rgba(0,0,0,${1-Math.min(fi,fo)})`;c.fillRect(0,0,W2,H2)}
function skyG(c,W2,H2,a,b,d){const g=c.createLinearGradient(0,0,0,H2);g.addColorStop(0,a);g.addColorStop(.6,b);g.addColorStop(1,d);c.fillStyle=g;c.fillRect(-100,-100,W2+200,H2+200)}
function drawStars(c,T,a=1){for(const s of st.stars){c.globalAlpha=a*(.4+.6*Math.abs(Math.sin(T*1.3+s[3])));c.fillStyle='#fff';c.fillRect(s[0],s[1],s[2],s[2])}c.globalAlpha=1}
function hills(c,W2,y,col,amp,seed){c.fillStyle=col;c.beginPath();c.moveTo(-100,900);for(let x=-100;x<=W2+100;x+=40)c.lineTo(x,y-Math.sin(x*.004+seed)*amp-Math.sin(x*.011+seed*2)*amp*.4);c.lineTo(W2+100,900);c.fill()}
function bigGate(c,x,y,s,t,open){c.save();c.translate(x,y);c.scale(s,s);drawGate(c,0,0,t,open,0);c.restore()}
function panelSeal(c,t,T,W2,H2){skyG(c,W2,H2,'#050816','#1a1d4a','#2a2350');drawStars(c,T);
 c.save();c.globalCompositeOperation='lighter';glow(c,1250,150,90,'rgba(220,230,255,1)',.6);c.restore();c.fillStyle='#eef2ff';c.beginPath();c.arc(1250,150,36,0,7);c.fill();c.fillStyle='#d5dcf5';c.beginPath();c.arc(1238,140,8,0,7);c.arc(1262,162,6,0,7);c.fill();
 hills(c,W2,640,'#151a3a',50,1);hills(c,W2,720,'#0e1128',36,3);
 bigGate(c,800,760,2.1,T,false);
 // vòng ấn phong
 c.save();c.translate(800,508);c.globalCompositeOperation='lighter';c.strokeStyle='rgba(170,140,255,.8)';c.shadowColor='#a58cff';c.shadowBlur=20;c.lineWidth=4;
 for(let k=0;k<2;k++){c.save();c.rotate(T*(k?-.3:.2));c.beginPath();c.arc(0,0,250-k*40,0,7);c.stroke();for(let i=0;i<8;i++){c.rotate(Math.PI/4);c.font='700 26px serif';c.fillStyle='rgba(200,180,255,.85)';c.fillText('✦',250-k*40-10,8)}c.restore()}
 c.restore();hills(c,W2,820,'#070914',20,5)}
function panelCrack(c,t,T,W2,H2){skyG(c,W2,H2,'#1a0306','#6b0f12','#2a0808');
 c.save();c.globalCompositeOperation='lighter';glow(c,800,420,520,'rgba(255,60,30,1)',.35+.1*Math.sin(T*3));c.restore();
 hills(c,W2,640,'#2a0a0c',50,1);
 const sh=Math.max(0,1-t*.5)*8;c.save();c.translate(Math.sin(T*50)*sh,0);bigGate(c,800,740,2,T,true);
 // vết nứt
 c.strokeStyle='#ffd0a0';c.shadowColor='#ff3b1f';c.shadowBlur=24;c.lineWidth=5;c.beginPath();let x=800,y=300;c.moveTo(x,y);for(let i=0;i<9;i++){x+=Math.sin(i*2.7)*40;y+=48;c.lineTo(x,y)}c.stroke();c.shadowBlur=0;c.restore();
 // quái vật
 const g=Math.min(1,t/4);const L=[['slime',560,700],['wolf',1080,705],['boar',300,730],['goblin',1330,740]];
 for(const [k,x0,y0] of L){const x=k==='wolf'||k==='goblin'?x0+(1-g)*-120:x0+(1-g)*120,y=y0;c.save();c.translate(x,y);c.scale(2.1,2.1);c.translate(-x,-y);
  const f={x,y,face:x<800?1:-1,hop:(T*1.4)%1,air:0,walk:T*3,mv:1,home:0};if(k==='slime')drawSlime(c,f,T,0);else if(k==='wolf')drawWolf(c,f,T,0);else if(k==='boar')drawBoar(c,f,T,0);else drawChar(c,'goblin',{x,y,face:-1,t:T,mv:1,walk:T*2});c.restore()}
 // tro tàn
 if(Math.random()<.5)st.emb.push({x:Math.random()*W2,y:H2+10,v:60+Math.random()*80,s:2+Math.random()*3});c.save();c.globalCompositeOperation='lighter';for(const e of st.emb){e.y-=e.v/60;c.fillStyle='rgba(255,140,60,.8)';c.fillRect(e.x+Math.sin(e.y*.02)*20,e.y,e.s,e.s)}c.restore();st.emb=st.emb.filter(e=>e.y>-20)}
function panelVillage(c,t,T,W2,H2){skyG(c,W2,H2,'#3a2d5c','#d98a6a','#f3c38a');
 c.save();c.globalCompositeOperation='lighter';glow(c,800,560,420,'rgba(255,200,120,1)',.5);c.restore();
 // cổng xa nhuốm đỏ
 c.save();c.globalAlpha=.55;bigGate(c,800,470,.9,T,true);c.restore();
 hills(c,W2,560,'#7a5a7a',40,2);hills(c,W2,640,'#5a4a62',30,4);
 drawTree(c,120,760,1.5,0,T);drawTree(c,1480,770,1.6,1,T);
 drawHouse(c,330,740,1.25,0,0);drawHouse(c,1240,745,1.2,1,0);drawHouse(c,640,690,.9,2,0);
 // sương sớm
 for(let i=0;i<4;i++){c.fillStyle=`rgba(255,240,230,${.12+i*.03})`;c.beginPath();c.ellipse(((T*20*(i+1))%2000)-200,700+i*30,500,40,0,0,7);c.fill()}
 const V=[['elder',640,740,1],['kid',750,750,1],['merchant',900,740,-1],['smith',1020,746,-1]];
 for(const [k,x,y,f] of V){c.save();c.translate(x,y);c.scale(2.2,2.2);c.translate(-x,-y);drawChar(c,k,{x,y,face:f,t:T+x});c.restore()}}
function panelHero(c,t,T,W2,H2){skyG(c,W2,H2,'#0b0a24','#3b2a6a','#ffb36b');drawStars(c,T,.5);
 const p=Math.min(1,t/2.2);c.save();c.globalCompositeOperation='lighter';
 c.translate(800,620);for(let i=0;i<14;i++){c.save();c.rotate(T*.15+i*Math.PI/7);const g=c.createLinearGradient(0,0,900,0);g.addColorStop(0,'rgba(255,220,150,.35)');g.addColorStop(1,'rgba(255,220,150,0)');c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.lineTo(900,-40);c.lineTo(900,40);c.fill();c.restore()}c.translate(-800,-620);
 const pg=c.createLinearGradient(700,0,900,0);pg.addColorStop(0,'rgba(255,230,170,0)');pg.addColorStop(.5,`rgba(255,250,220,${.85*p})`);pg.addColorStop(1,'rgba(255,230,170,0)');c.fillStyle=pg;c.fillRect(680,-100,240,1000);
 glow(c,800,600,380,'rgba(255,190,110,1)',.6*p);c.restore();
 hills(c,W2,780,'#1c1530',24,7);
 const fem=S&&S.sex==='f',cls=S?S.cls:'knight';const y=740-Math.sin(Math.min(1,t/3)*Math.PI/2)*30;c.save();c.translate(800,y);c.scale(3.4,3.4);c.translate(-800,-y);drawChar(c,cls,{x:800,y,face:1,t:T,fem});c.restore();
 c.save();c.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const k=(T*.25+i/40)%1;c.globalAlpha=1-k;c.fillStyle='#ffe7a3';const x=800+Math.sin(i*12.9)*140,yy=860-k*700;c.fillRect(x,yy,3,3)}c.restore();
 if(t>2.4){c.globalAlpha=Math.min(1,(t-2.4)/1);c.textAlign='center';c.font='800 92px "Baloo 2",sans-serif';c.lineWidth=10;c.strokeStyle='#2a1020';c.strokeText('CỔNG HỪNG ĐÔNG',800,170);const tg=c.createLinearGradient(0,100,0,180);tg.addColorStop(0,'#fff6d5');tg.addColorStop(1,'#ffb703');c.fillStyle=tg;c.fillText('CỔNG HỪNG ĐÔNG',800,170);c.globalAlpha=1}}
$('#story').addEventListener('click',e=>{if(e.target.closest('.skip')){endStory();return}if(st.t>.8)storyGo(st.i+1)});

// ================= HƯỚNG DẪN =================
let TUT=null;
function keyName(k){return KM[k][0].replace(/^Key|^Digit/,'')}
function tutSteps(){const t=coarse;return[
 {k:'move',sel:t?'#stick':null,keys:t?null:['W','A','S','D'],txt:t?'Cháu tỉnh rồi à? Thử đi vài bước xem nào. Giữ và kéo cần điều khiển bên trái.':'Cháu tỉnh rồi à? Thử đi vài bước xem nào. Dùng các phím W, A, S, D.',vk:t?'tut_move_t':'tut_move_k',goal:()=>TUT.dist>140,prog:()=>Math.min(1,TUT.dist/140)},
 {k:'atk',sel:'#skills [data-k=atk]',keys:t?null:[keyName('atk')],txt:'Tốt lắm! Giờ bấm nút đánh, ba lần liền!',vk:'tut_atk',goal:()=>TUT.n.atk>=3,prog:()=>Math.min(1,TUT.n.atk/3)},
 {k:'s0',sel:'#skills [data-k=s0]',keys:t?null:[keyName('s0')],txt:'Mỗi nghề có tuyệt kỹ riêng. Bấm vào kỹ năng này thử xem!',vk:'tut_s0',goal:()=>TUT.n.cast>=1},
 {k:'dodge',sel:'#skills [data-k=dodge]',keys:t?null:['Space'],txt:'Quái vật ra đòn rất mạnh. Lướt né để tránh đòn nhé!',vk:'tut_dodge',goal:()=>TUT.n.dodge>=1},
 {k:'bag',sel:t?'#t-sys':null,keys:t?null:['C'],txt:t?'Túi đồ, chỉ số, trang bị đều ở đây. Mở ra xem nào!':'Túi đồ, chỉ số, trang bị đều ở trong Bảng Hệ Thống. Bấm phím C!',vk:t?'tut_bag_t':'tut_bag_k',goal:()=>TUT.n.sys>=1},
 {k:'quest',sel:'#quest',ok:1,txt:'Nhiệm vụ của cháu hiện ở đây. Cứ theo nó mà đi, và bảo vệ làng nhé!',vk:'tut_quest',goal:()=>TUT.n.ok>=1}]}
function startTut(){TUT={i:-1,steps:tutSteps(),n:{atk:0,cast:0,dodge:0,sys:0,ok:0},dist:0,lx:P.x,ly:P.y,t:0,wait:0};$('#tut').hidden=false;
 const por=$('#tut .bub canvas');drawPortrait(por.getContext('2d'),'elder',160,0);tutGo(0)}
function tutGo(i){const T=TUT;T.i=i;T.t=0;const s=T.steps[i];if(!s){endTut(1);return}
 const b=$('#tut .bub');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');
 $('#tut .txt').textContent=s.txt;$('#tut .kk').innerHTML=s.keys?s.keys.map(k=>`<kbd>${k}</kbd>`).join(''):'';$('#tut .ok').hidden=!s.ok;
 $('#tut .stp').textContent=`${i+1}/${T.steps.length}`;say(s.txt,'elder',s.vk)}
function endTut(done){if(!TUT)return;TUT=null;$('#tut').hidden=true;S.tut=1;save();if(done){sfx('lvl');later(.4,()=>{say('Giỏi lắm! Giờ thì đi đi, người được chọn.','elder','tut_end');ui.sys('<b>Hoàn thành hướng dẫn</b>','Chúc may mắn, '+esc(S.name)+'!','new')})}}
function tutEv(k){if(TUT)TUT.n[k]=(TUT.n[k]||0)+1}
function tutTick(dt){const T=TUT;if(!T)return;const el=$('#tut');const s=T.steps[T.i];
 const show=mode==='play';el.classList.toggle('off',!show);if(!show){if(mode==='sys'&&s.k==='bag')tutEv('sys');return}
 T.t+=dt;const d=Math.hypot(P.x-T.lx,P.y-T.ly);if(d<40)T.dist+=d;T.lx=P.x;T.ly=P.y;
 if(T.wait>0){T.wait-=dt;if(T.wait<=0)tutGo(T.i+1);return}
 if(s.goal()){T.wait=.7;sfx('ting');el.querySelector('.spot').classList.add('done');el.querySelector('.hand').hidden=true;$('#tut .pb i').style.width='100%';return}
 el.querySelector('.spot').classList.remove('done');$('#tut .pb i').style.width=(s.prog?s.prog()*100:0)+'%';
 const sp=el.querySelector('.spot'),hd=el.querySelector('.hand');const tg=s.sel&&$(s.sel);const wr=$('#wrap').getBoundingClientRect();
 if(tg&&tg.offsetParent!==null){const r=tg.getBoundingClientRect();const pad=Math.max(8,wr.width*.008);const x=r.left-wr.left-pad,y=r.top-wr.top-pad,w=r.width+pad*2,h=r.height+pad*2;
  sp.hidden=false;sp.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${s.k==='quest'?'calc(1.2*var(--u))':'50%'}`;
  hd.hidden=false;const hx=x+w*.62,hy=y+h*.62;hd.style.left=hx+'px';hd.style.top=hy+'px';hd.classList.toggle('drag',s.k==='move');
  el.classList.add('dim')}
 else{sp.hidden=true;hd.hidden=true;el.classList.remove('dim')}}
$('#tut .ok').addEventListener('click',()=>{tutEv('ok')});
$('#tut .sk').addEventListener('click',()=>{hush();endTut(0)});
// nghe hành động từ game
{const A=startAtk;startAtk=function(){A.apply(this,arguments);tutEv('atk')};
 const C=cast;cast=function(i){const b=P&&P.cd[i];C.apply(this,arguments);if(P&&P.cd[i]>0&&!(b>0))tutEv('cast')};
 const Dg=startDodge;startDodge=function(){const b=P&&P.dodge;Dg.apply(this,arguments);if(P&&P.dodge&&!b)tutEv('dodge')}}

// ================= KHUNG THOẠI KÉO THẢ =================
{const box=$('#dialog .box');let dr=null;
 const place=()=>{const p=JSON.parse(localStorage.getItem('hd_dlgpos')||'null');if(!p){box.style.left='';box.style.top='';return}const wr=$('#wrap').getBoundingClientRect();
  const x=Math.max(0,Math.min(1-box.offsetWidth/wr.width,p[0])),y=Math.max(.02,Math.min(1-box.offsetHeight/wr.height,p[1]));box.style.left=(x*100)+'%';box.style.top=(y*100)+'%'};
 ui.placeDlg=place;
 box.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const r=box.getBoundingClientRect();dr={sx:e.clientX,sy:e.clientY,ox:r.left,oy:r.top,mv:0,id:e.pointerId}});
 addEventListener('pointermove',e=>{if(!dr||e.pointerId!==dr.id)return;const dx=e.clientX-dr.sx,dy=e.clientY-dr.sy;if(!dr.mv&&Math.hypot(dx,dy)<8)return;if(!dr.mv){dr.mv=1;box.classList.add('drag');try{box.setPointerCapture(dr.id)}catch(_){}}
  const wr=$('#wrap').getBoundingClientRect();const x=Math.max(0,Math.min(wr.width-box.offsetWidth,dr.ox-wr.left+dx)),y=Math.max(0,Math.min(wr.height-box.offsetHeight,dr.oy-wr.top+dy));
  box.style.left=(x/wr.width*100)+'%';box.style.top=(y/wr.height*100)+'%'});
 const up=e=>{if(!dr||e.pointerId!==dr.id)return;if(dr.mv){box.classList.remove('drag');localStorage.setItem('hd_dlgpos',JSON.stringify([parseFloat(box.style.left)/100,parseFloat(box.style.top)/100]));ui.dlgDragged=1;setTimeout(()=>ui.dlgDragged=0,30)}dr=null};
 addEventListener('pointerup',up);addEventListener('pointercancel',up)}
