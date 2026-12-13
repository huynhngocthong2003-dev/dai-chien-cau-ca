// ===== 6 KHU VỰC · bậc quái · AI theo khu · cơ chế môi trường mỗi vùng =====
// Giữ nguyên 50 vùng, chia thành 6 khu theo tài liệu. Khu càng sâu, quái càng khôn và môi trường càng khắc nghiệt.
const ZK=[null,
 {n:'Vùng Khởi Đầu',c:'#8ad86a'},{n:'Miền Hiểm Nguy',c:'#ffb84a'},{n:'Cõi Nguyền Rủa',c:'#c88aff'},
 {n:'Lãnh Địa Rồng',c:'#ff6a3a'},{n:'Vực Thẳm',c:'#6a8aff'},{n:'Cổ Giới',c:'#3affd8'}];
const zKhu=id=>id<=2?1:id<=5?2:id<=9?3:id<=19?4:id<=29?5:6;
// cơ chế môi trường từng vùng
const ZE={
 gio:{n:'Cuồng Phong',d:'Gió lốc đẩy bạn lệch hướng',c:'#d8f0ff'},
 lava:{n:'Dung Nham',d:'Mặt đất phun lửa, né vòng đỏ',c:'#ff6a2a'},
 sao:{n:'Mưa Thiên Thạch',d:'Thiên thạch rơi quanh bạn',c:'#c8a0ff'},
 set:{n:'Sấm Sét',d:'Sét đánh vào chỗ bạn đứng',c:'#9adcff'},
 bang:{n:'Bão Tuyết',d:'Bão tuyết làm chậm bước chân',c:'#e8f6ff'},
 lay:{n:'Đầm Lầy',d:'Vũng lầy làm chậm',c:'#8a7a4a'},
 toi:{n:'Bóng Tối',d:'Tầm nhìn hẹp, quái phục kích',c:'#6a5a9a'},
 doc:{n:'Sương Độc',d:'Mây độc gây sát thương liên tục',c:'#8aff6a'},
 hon:{n:'Đất Hồi Sinh',d:'Quái ngã xuống có thể đứng dậy',c:'#bfe8ff'},
 nguyen:{n:'Lời Nguyền',d:'Ấn nguyền làm giảm sát thương',c:'#d86aff'},
 song:{n:'Đợt Quái',d:'Quái tràn tới theo từng đợt',c:'#ff8a8a'}};
const ZMAP=['gio','lava','bang','sao','toi','song','doc','set','lay','nguyen',
 'lava','bang','sao','hon','toi','doc','set','lay','nguyen','song',
 'doc','bang','toi','gio','song','hon','set','lay','sao','nguyen',
 'song','gio','toi','sao','hon','lava','bang','lay','doc','toi',
 'hon','nguyen','set','gio','lava','song','toi','doc','nguyen','sao'];
const zEnv=id=>ZMAP[id]||'song';const zId=()=>REGIONS.indexOf(REG);
// ghi khu + cơ chế vào phụ đề của bãi quái
REGIONS.forEach((R,i)=>{if(!R||!R.zones)return;const e=ZE[zEnv(i)],k=zKhu(i);R.zones={...R.zones,field:[R.zones.field[0],R.zones.field[1]+' · '+ZK[k].n+' · '+e.n]}});

// ---- bậc quái ----
const ZT={1:{n:'Lão Luyện',hp:1.8,dm:1.25,xp:1.8,sc:1.06,c:'#9adcff'},3:{n:'Thủ Lĩnh',hp:7,dm:1.9,xp:6,sc:1.32,c:'#ff5a5a'}};
function zOn(){return typeof REG!=='undefined'&&REG&&mode==='play'&&!G.inst&&!G.arena&&!G.raid&&!G.pvp}
function zField(){return P&&P.x>VEND&&P.x<ARENA[0]-40}
function zTier(f){const F=FOES[f.type];if(!F||F.boss||f.hb||f.hbH||f.type==='ghost'||f.type==='dummy'||f.zt!=null)return;f.zt=0;const z=zKhu(zId());
 if(f.elite)return;
 // Tinh anh nhiều hơn ở khu sâu
 if(z>=2&&Math.random()<.02*(z-1)){f.elite=1;f.max=f.hp=Math.round(f.max*3.2);f.r=Math.round(f.r*1.15);return}
 if(z>=2&&Math.random()<.008+.005*z&&!G.foes.some(o=>o!==f&&!o.dead&&o.zt===3)){zMake(f,3);return}
 if(Math.random()<.06+.03*z)zMake(f,1)}
function zMake(f,t){const T=ZT[t];f.zt=t;f.max=f.hp=Math.round(f.max*T.hp);f.r=Math.round(f.r*T.sc)}
{const _s=spawnU;spawnU=function(dt){const n=G.foes.length;_s(dt);if(!REG||G.inst)return;for(let i=n;i<G.foes.length;i++)zTier(G.foes[i])}}
// sát thương & phần thưởng theo bậc
{const _h=hurtP;hurtP=function(dmg,src){if(src&&src.zt&&ZT[src.zt])dmg*=ZT[src.zt].dm;if(src&&src.zRage)dmg*=1.3;return _h(dmg,src)}}
{const _k=killFoe;killFoe=function(f){const r=_k(f);if(f.zt&&ZT[f.zt]&&!f.zRev){const F=FOES[f.type];try{gainXP(F.xp*.7*(ZT[f.zt].xp-1));if(f.zt===3){const g=Math.round(rand(F.gold[0],F.gold[1])*5);S.gold+=g;num(f.x,f.y-90,'+'+fmt(g)+' vàng','gold');gainMat('cry',Math.round(rand(2,4)),f.x,f.y);if(typeof g3Drop==='function')later(.6,()=>g3Drop('elite'))}}catch(e){}}
 zOnKill(f);return r}}

// ---- AI theo khu ----
// Khu 2+: gọi bầy khi bị đánh, bỏ chạy khi gần chết · Khu 3+: Lão Luyện/Thủ Lĩnh hồi máu · Khu 4+: nổi điên dưới 30% máu · Khu 5+: Thủ Lĩnh gọi đàn em
{const _d=dmgFoe;dmgFoe=function(f,mul,o){const r=_d(f,mul,o);try{const F=FOES[f.type];if(F&&!F.boss&&REG&&!G.inst&&zKhu(zId())>=2&&!(f.zPk>G.t)){f.zPk=G.t+1.5;for(const o2 of G.foes)if(o2!==f&&!o2.dead&&!FOES[o2.type].boss&&Math.abs(o2.x-f.x)<520&&Math.abs(o2.y-f.y)<220){if(o2.aggro<=0&&!o2.zCall){o2.zCall=1;callout('!','#ffd166',o2.x,o2.y-90)}o2.aggro=4}}f.zLh=G.t}catch(e){}return r}}
{const _fu=fu;fu=function(f,dt){const F=FOES[f.type];if(f.dead||!F||F.boss||!REG||G.inst||f.type==='dummy'||f.type==='ghost')return _fu(f,dt);const z=zKhu(zId());
 if(f.fleeT>0&&!f.stun&&!f.frz){f.fleeT-=dt;const s=Math.sign(f.x-P.x)||1;f.x=clamp(f.x+s*F.spd*1.25*dt,VEND+30,ARENA[0]-60);f.face=s;f.mv=1;f.walk+=dt;f.y+=Math.sign((f.home%2?TOP+30:BOT-30)-f.y)*40*dt;if(f.fleeT<=0){f.aggro=4;f.acd=0;callout('Quay lại!','#ffb84a',f.x,f.y-80)}return}
 if(z>=2&&!f.fled&&!f.zt&&f.hp>0&&f.hp<f.max*.15){f.fled=1;if(Math.random()<.4){f.fleeT=2.2;callout('Bỏ chạy!','#ffd166',f.x,f.y-80);return}}
 if(z>=3&&f.zt&&f.hp<f.max&&G.t-(f.zLh||0)>4){f.hp=Math.min(f.max,f.hp+f.max*.02*dt);if(Math.random()<dt*3)part({x:f.x+rand(-12,12),y:f.y,z:-30,vz:-40,d:.6,s:4,col:'#7dff9a',add:1})}
 if(z>=4&&!f.zRage&&f.hp<f.max*.3){f.zRage=1;callout('Nổi điên!','#ff5a3a',f.x,f.y-90);ring(f.x,f.y,70,'#ff5a3a')}
 if(z>=5&&f.zt===3&&f.aggro>0){f.zSm=(f.zSm==null?6:f.zSm)-dt;if(f.zSm<=0){f.zSm=12;zSummon(f)}}
 if(f.zRage){const s=F.spd;F.spd=s*1.3;try{_fu(f,dt)}finally{F.spd=s}if(Math.random()<dt*4)part({x:f.x+rand(-10,10),y:f.y,z:-50,vz:-30,d:.5,s:4,col:'#ff5a3a',add:1});return}
 return _fu(f,dt)}}
function zSummon(f){const sp=G.spawners.find(s=>Math.abs(s.x-f.x)<900)||G.spawners[0];if(!sp)return;const n=G.foes.filter(o=>o.zSum&&!o.dead).length;if(n>=6)return;
 callout('Gọi đàn em!','#ff5a5a',f.x,f.y-110);ring(f.x,f.y,110,'#ff5a5a');
 for(let i=0;i<2;i++){const t=sp.t[Math.floor(Math.random()*sp.t.length)];if(FOES[t].boss)continue;const m=mkFoe(t,f.x+rand(-90,90),clamp(f.y+rand(-60,60),TOP+10,BOT-10),f.x);m.zSum=1;m.zt=0;m.aggro=4;G.foes.push(m);dustRing(m.x,m.y)}}

// ---- cơ chế môi trường ----
const ZS={t:0,gT:0,g:0,gv:0,bT:0,b:0,cl:[],mud:null,mr:-1,wT:30,cur:0};
function zEnvU(dt){if(!zOn()||P.dead||!zField()){ZS.g=0;ZS.b=0;return}
 // đang thuần phục thú hoặc khai thác: tạm dừng gió và đòn môi trường
 if(G.tame||G.g12){ZS.g=0;ZS.t=Math.max(ZS.t,1.5);return}const e=zEnv(zId()),hp=D.hp;ZS.t-=dt;
 if(e==='gio'){ZS.gT-=dt;if(ZS.g>0){ZS.g-=dt;P.x=clamp(P.x+ZS.gv*dt,VEND+20,ARENA[0]-60);if(Math.random()<dt*20)part({x:G.cam+(ZS.gv>0?0:W),y:P.y+rand(-200,60),z:-rand(20,140),vx:ZS.gv*4,vz:0,d:1.2,s:3,col:'rgba(230,245,255,.7)',k:'leaf'})}
  else if(ZS.gT<=0){ZS.gT=rand(12,16);ZS.g=2.2;ZS.gv=(Math.random()<.5?-1:1)*55;zBan('Gió lốc '+(ZS.gv>0?'→':'←'),'#d8f0ff')}}
 if(e==='lava'&&ZS.t<=0){ZS.t=rand(4,5.2);for(let i=0;i<2;i++){const x=P.x+(i?rand(-220,220):0),y=clamp(P.y+(i?rand(-80,80):0),TOP,BOT);tele(x,y,80,.95,()=>{if(Math.hypot((P.x-x)*.8,P.y-y)<80)hurtP(hp*.14);fx('boom',x,y,{d:.5});sparks(x,y-20,'#ff8a2a',10)},'#ff5a1a')}}
 if(e==='sao'&&ZS.t<=0){ZS.t=rand(5.5,7);for(let i=0;i<3;i++){const x=P.x+rand(-260,260),y=clamp(P.y+rand(-90,90),TOP,BOT);tele(x,y,70,1.1+i*.15,()=>{if(Math.hypot((P.x-x)*.8,P.y-y)<70)hurtP(hp*.12);fx('crack',x,y,{d:.5});sparks(x,y-30,'#c8a0ff',12)},'#b07aff')}}
 if(e==='set'&&ZS.t<=0){ZS.t=rand(4.5,6);const x=P.x,y=P.y;tele(x,y,60,.85,()=>{if(Math.hypot((P.x-x)*.8,P.y-y)<60)hurtP(hp*.16);fx('pillar',x,y,{d:.4});G.shake=Math.max(G.shake,6)},'#9adcff')}
 if(e==='bang'){ZS.bT-=dt;if(ZS.b>0)ZS.b-=dt;else if(ZS.bT<=0){ZS.bT=rand(11,14);ZS.b=4.5;zBan('Bão tuyết! Chậm lại','#e8f6ff')}}
 if(e==='doc'){if(ZS.t<=0){ZS.t=rand(4.5,6);ZS.cl.push({x:P.x+rand(-260,260),y:clamp(P.y+rand(-90,90),TOP,BOT),r:85,life:9})}
  for(const c of ZS.cl){c.life-=dt}ZS.cl=ZS.cl.filter(c=>c.life>0);ZS.pT=(ZS.pT||0)-dt;if(ZS.pT<=0){ZS.pT=.5;if(ZS.cl.some(c=>c.life<8.2&&Math.hypot((P.x-c.x)*.8,P.y-c.y)<c.r))hurtP(hp*.022)}}
 if(e==='nguyen'&&ZS.t<=0){ZS.t=rand(7,9);for(let i=0;i<2;i++){const x=P.x+(i?rand(-200,200):rand(-40,40)),y=clamp(P.y+rand(-50,50),TOP,BOT);tele(x,y,75,1.2,()=>{if(Math.hypot((P.x-x)*.8,P.y-y)<75&&!(P.inv>0)){ZS.cur=6;callout('Bị nguyền: −30% sát thương','#d86aff',P.x,P.y-120)}},'#c04aff')}}
 if(e==='song'||zKhu(zId())===6){ZS.wT-=dt;if(ZS.wT<=0){ZS.wT=e==='song'?40:70;zWave()}}
 if(ZS.cur>0)ZS.cur-=dt}
function zSlow(){if(!zOn()||!zField())return 0;const e=zEnv(zId());if(e==='bang'&&ZS.b>0)return .45;if(e==='lay'&&zInMud())return .45;return 0}
function zMud(){if(ZS.mr===zId()&&ZS.mud)return ZS.mud;ZS.mr=zId();ZS.mud=[];for(let i=0;i<14;i++){const x=VEND+300+hash(i*3.1+zId())*(ARENA[0]-VEND-600);ZS.mud.push({x,y:TOP+30+hash(i*7.3+zId())*(BOT-TOP-60),rx:90+hash(i+zId()*.3)*70,ry:30+hash(i*1.7)*16})}return ZS.mud}
function zInMud(){for(const m of zMud()){const a=(P.x-m.x)/m.rx,b=(P.y-m.y)/m.ry;if(a*a+b*b<1)return 1}return 0}
function zWave(){const sp=G.spawners.slice().sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0];if(!sp)return;if(G.foes.filter(o=>o.zW&&!o.dead).length>=8)return;zBan('Đợt quái tràn tới!','#ff8a8a');
 const n=3+Math.min(3,zKhu(zId())>>1);for(let i=0;i<n;i++){const t=sp.t[Math.floor(Math.random()*sp.t.length)];if(FOES[t].boss)continue;const side=i%2?1:-1;const m=mkFoe(t,clamp(P.x+side*rand(420,560),VEND+40,ARENA[0]-80),rand(TOP+15,BOT-15),P.x);m.zW=1;m.aggro=4;G.foes.push(m);zTier(m)}}
function zOnKill(f){try{if(!REG||G.inst||zEnv(zId())!=='hon'||f.zRev||f.zSum)return;const F=FOES[f.type];if(!F||F.boss||f.type==='ghost'||f.type==='dummy')return;if(Math.random()<.3){f.zRev=1;const x=f.x,y=f.y;tele(x,y,50,2.4,()=>{const m=mkFoe(f.type,x,y,f.home);m.hp=Math.round(m.max*.5);m.zRev=1;m.zt=0;m.aggro=4;G.foes.push(m);callout('Đứng dậy!','#bfe8ff',x,y-90);sparkRise(x,y,'#bfe8ff',12)},'#bfe8ff')}}catch(e){}}
function zBan(t,c){callout(t,c,P.x,P.y-140)}
// làm chậm: kéo lùi một phần quãng đường đã đi
{const _u=update;update=function(rdt){const px=P?P.x:0,py=P?P.y:0;const r=_u(rdt);try{if(P&&mode==='play'){zEnvU(rdt);const s=zSlow();if(s&&!P.dead){P.x=px+(P.x-px)*(1-s);P.y=py+(P.y-py)*(1-s)}}}catch(e){}return r}}
// lời nguyền: giảm sát thương gây ra
{const _d2=dmgFoe;dmgFoe=function(f,mul,o){if(ZS.cur>0&&mul)mul*=.7;return _d2(f,mul,o)}}
{const _sr=setRegion;setRegion=function(i){ZS.cl=[];ZS.g=0;ZS.b=0;ZS.cur=0;ZS.wT=30;ZS.t=3;return _sr(i)}}

// ---- vẽ ----
{const _g=drawGround;drawGround=function(c,cam,sky){_g(c,cam,sky);try{if(!REG||G.inst||zEnv(zId())!=='lay')return;c.save();for(const m of zMud()){if(m.x+m.rx<cam-40||m.x-m.rx>cam+W+40)continue;c.fillStyle='rgba(70,52,24,.55)';c.beginPath();c.ellipse(m.x,m.y,m.rx,m.ry,0,0,7);c.fill();c.fillStyle='rgba(140,120,70,.35)';c.beginPath();c.ellipse(m.x-m.rx*.2,m.y-m.ry*.25,m.rx*.5,m.ry*.35,0,0,7);c.fill();
 c.fillStyle='rgba(200,190,140,.5)';for(let k=0;k<3;k++){const bx=m.x+Math.sin(G.t*.7+k*2+m.x)*m.rx*.5,by=m.y+Math.cos(G.t*.5+k)*m.ry*.4;c.beginPath();c.arc(bx,by,2+((G.t*1.5+k)%1)*3,0,7);c.fill()}}c.restore()}catch(e){}}}
{const _fx=drawFx;drawFx=function(c){_fx(c);try{if(!REG||G.inst||!zOn())return;const e=zEnv(zId());
 if(e==='doc')for(const cl of ZS.cl){const a=Math.min(1,cl.life/1.2,(9-cl.life)/.8);c.save();c.globalAlpha=.42*a;for(let k=0;k<5;k++){const ox=Math.sin(G.t*.8+k*1.7)*cl.r*.35,oy=Math.cos(G.t*.6+k)*cl.r*.2;const g=c.createRadialGradient(cl.x+ox,cl.y+oy-10,4,cl.x+ox,cl.y+oy-10,cl.r*.7);g.addColorStop(0,'rgba(150,255,110,.8)');g.addColorStop(1,'rgba(80,180,60,0)');c.fillStyle=g;c.beginPath();c.ellipse(cl.x+ox,cl.y+oy-10,cl.r*.75,cl.r*.45,0,0,7);c.fill()}c.restore()}
 if(ZS.cur>0&&P){c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(216,106,255,.7)';c.lineWidth=3;c.beginPath();c.ellipse(P.x,P.y,34+Math.sin(G.t*6)*3,11,0,0,7);c.stroke();c.restore()}
 if(e==='bang'&&ZS.b>0){c.save();c.fillStyle='rgba(240,250,255,.85)';const cy=G.camY||0;for(let i=0;i<70;i++){const x=G.cam+((hash(i)*W+G.t*(-160-hash(i+3)*120))%W+W)%W,y=cy+((hash(i+9)*H+G.t*(120+hash(i+5)*80))%H);c.fillRect(x,y,2.5,2.5)}c.restore()}
 if(e==='toi'&&zField()){const cy=G.camY||0;c.save();const g=c.createRadialGradient(P.x,P.y-50,120,P.x,P.y-50,360);g.addColorStop(0,'rgba(6,4,16,0)');g.addColorStop(1,'rgba(6,4,16,.82)');c.fillStyle=g;c.fillRect(G.cam-20,cy-20,W+40,H+40);c.restore()}}catch(e){}}}
// nhãn bậc quái
{const _df=drawFoe;drawFoe=function(c,f){const T=f.zt&&ZT[f.zt];if(!T||f.dead)return _df(c,f);if(f.zt===3){c.save();c.globalCompositeOperation='lighter';glow(c,f.x,f.y-30,70+Math.sin(G.t*5)*6,'rgba(255,70,60,1)',.5);c.restore()}
 _df(c,f);const lab=(f.zt===3?'♛ ':'◆ ')+T.n;c.font='800 12px "Baloo 2",sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#1a0e14';c.fillStyle=T.c;const y=f.y-Math.max(56,f.r*2.6)*(f.zt===3?1.5:1.2)-12;c.strokeText(lab,f.x,y);c.fillText(lab,f.x,y)}}
