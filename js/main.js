'use strict';
// ================= VÒNG LẶP CHÍNH + ÂM THANH =================
let AC=null;
function sfx(k){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();
 const T0={ui:[660,.05,'square',.03],catch:[880,.18,'triangle',.08],chest:[520,.3,'triangle',.08],pick:[990,.08,'square',.04],coin:[1200,.15,'square',.05],lv:[740,.35,'triangle',.08],
  warn:[220,.3,'sawtooth',.05],hurt:[160,.2,'sawtooth',.07],no:[200,.12,'square',.05],shoot:[420,.08,'sawtooth',.05],net:[300,.12,'triangle',.05],hit:[260,.06,'square',.05],scan:[1400,.12,'sine',.04]}[k];if(!T0)return;
 o.type=T0[2];o.frequency.setValueAtTime(T0[0],t);if(k==='lv'||k==='catch')o.frequency.exponentialRampToValueAtTime(T0[0]*1.6,t+T0[1]);g.gain.setValueAtTime(T0[3],t);g.gain.exponentialRampToValueAtTime(.001,t+T0[1]);
 o.connect(g).connect(AC.destination);o.start(t);o.stop(t+T0[1])}catch(e){}}
let last=0,saveT=0;
function frame(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;G.t+=dt;inputFrame();
 try{if(!ui.k){playerUpdate(dt);actionUpdate(dt)}else{D.vx*=.9;D.vy*=.9}
  if(isHost())crUpdate(dt);projUpdate(dt);fxUpdate(dt);netUpdate(dt);
  G.cam.x=lerp(G.cam.x,clamp(D.x,VW/2,W.w*T-VW/2),Math.min(1,dt*6));G.cam.y=lerp(G.cam.y,clamp(D.y,VH/2-WL*T*.2,W.h*T-VH/2),Math.min(1,dt*6));
  render();hudUpdate();saveT-=dt;if(saveT<=0){saveT=10;save()}}catch(e){console.error(e)}
 inputEnd();requestAnimationFrame(frame)}
function boot(){load();applyOpt();renderInit();uiArtInit();for(const[i,k]of[['#gi','gauge'],['#ci','coin'],['#si','star']])$(i).src=uiIconURL(k);joyInit($('#cv'));btnInit();startDive(S.seed,(Date.now()/1000|0)%100000);G.cam.x=D.x;G.cam.y=D.y;
 $('#roomb').addEventListener('click',()=>ui.open('room'));
 if(!localStorage.getItem('dd_intro')){localStorage.setItem('dd_intro','1');setTimeout(()=>toast('Kéo nửa trái màn hình để bơi. Nút Lưới/Lao để bắt cá, giữ Quét để nghiên cứu.'),600);setTimeout(()=>toast('Theo dõi oxy góc trái. Về căn cứ (bên trái mặt nước) để bán và nâng cấp.'),4200)}
 addEventListener('beforeunload',save);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
 requestAnimationFrame(frame)}
addEventListener('load',boot);
