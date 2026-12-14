'use strict';
// ================= NHẠC NỀN TỰ SINH (ngũ cung, nhẹ nhàng) =================
// Không dùng tệp âm thanh: mỗi mùa/vùng có thang âm, nhịp và tiếng đàn riêng.
let MUSIC=localStorage.getItem('vq_music')!=='0';
const MZ={xuan:{sc:[0,2,4,7,9],root:62,bpm:84,w:'triangle'},ha:{sc:[0,2,5,7,9],root:64,bpm:96,w:'triangle'},thu:{sc:[0,3,5,7,10],root:60,bpm:76,w:'sine'},dong:{sc:[0,2,3,7,8],root:57,bpm:68,w:'sine'},
 hang:{sc:[0,1,5,7,8],root:50,bpm:60,w:'sine'},hoang:{sc:[0,2,4,7,9],root:55,bpm:72,w:'triangle'},dem:{sc:[0,3,5,7,10],root:55,bpm:58,w:'sine'},hoi:{sc:[0,2,4,7,9],root:67,bpm:116,w:'square'}};
const MU={on:0,next:0,step:0,zone:'',seed:1,ph:[],gain:null};
function muZone(){if(!S)return'xuan';if(S.map==='hang'||S.map==='nui')return S.map==='hang'?'hang':'hoang';if(typeof festOn==='function'&&festOn()&&S.map==='lang')return'hoi';
 const h=hour();if(h>=21||h<5)return'dem';if(S.map==='hoang')return'hoang';return['xuan','ha','thu','dong'][S.season]}
function muNote(t,midi,dur,vol,w){const o=AC.createOscillator(),g=AC.createGain();o.type=w;o.frequency.value=440*Math.pow(2,(midi-69)/12);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g);g.connect(MU.gain);o.start(t);o.stop(t+dur+.05)}
function muPhrase(Z){// câu nhạc 16 nốt, đi bậc là chính, thỉnh thoảng nghỉ
 let r=MU.seed;const R=()=>(r=(r*16807)%2147483647)/2147483647;MU.seed=r;let i=2;const L=[];
 for(let s=0;s<16;s++){if(R()<.28){L.push(null);continue}i=Math.max(0,Math.min(9,i+[-1,-1,1,1,0,2,-2][R()*7|0]));L.push(i)}L[15]=null;L[14]=0;return L}
function muTick(){if(!MU.on||!AC)return;if(!MUSIC||MUTE||mode!=='play'||document.hidden){MU.next=0;return}
 const z=muZone();if(z!==MU.zone){MU.zone=z;MU.step=0;MU.ph=[];MU.seed=(z.length*977+S.season*131+1)}
 const Z=MZ[z],sp=60/Z.bpm/2;if(MU.next<AC.currentTime)MU.next=AC.currentTime+.05;
 while(MU.next<AC.currentTime+.4){const st=MU.step%64,bar=st>>4;if(st%16===0){if(!MU.ph[bar%2]||st===0&&Math.random()<.35)MU.ph[bar%2]=muPhrase(Z)}
  const ph=MU.ph[bar%2]||[],d=ph[st%16];const deg=n=>Z.root+Z.sc[n%5]+12*Math.floor(n/5);
  if(d!=null)muNote(MU.next,deg(d),sp*2.4,.05,Z.w);
  if(st%8===0)muNote(MU.next,Z.root-12+[0,Z.sc[3],Z.sc[2],Z.sc[3]][bar],sp*7,.045,'sine');
  if(z==='hoi'&&st%4===2)muNote(MU.next,Z.root+24,sp*.5,.015,'square');
  MU.next+=sp;MU.step++}}
function muStart(){if(MU.on)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();MU.gain=AC.createGain();MU.gain.gain.value=.7;MU.gain.connect(AC.destination);MU.on=1;setInterval(muTick,150)}catch(e){}}
addEventListener('pointerdown',muStart);addEventListener('keydown',muStart);
{const f=PANELS.book;PANELS.book=()=>{const r=f();if(PNtab===4)r[1]=r[1].replace('<div class="row"><button class="sb" data-savenow>',`<div class="row"><b>Nhạc nền</b><button class="sb" data-music>${MUSIC?'Đang bật':'Đang tắt'}</button></div><div class="row"><button class="sb" data-savenow>`);return r}}
$('#pn').addEventListener('click',e=>{const t=e.target.closest('button');if(!t||!('music' in t.dataset))return;MUSIC=!MUSIC;localStorage.setItem('vq_music',MUSIC?'1':'0');ui.draw()});
