'use strict';
// ================= NHẠC NỀN (tự sinh bằng WebAudio, không dùng file) =================
// Mỗi vùng một chủ đề: điệu thức, nhịp độ, vòng hợp âm, nhạc cụ. Làng: nhẹ, không trống. Cánh đồng: đủ bè. Trùm: nhanh, dồn dập.
const SC={ion:[0,2,4,5,7,9,11],dor:[0,2,3,5,7,9,10],aeo:[0,2,3,5,7,8,10],mix:[0,2,4,5,7,9,10],phr:[0,1,3,5,7,8,10],lyd:[0,2,4,6,7,9,11],pen:[0,2,4,7,9,12,14],hmi:[0,2,3,5,7,8,11]};
const MTHEME=[
 {n:'Sương Mai',bpm:96,root:62,sc:'ion',prog:[0,4,5,3],lead:'triangle',pad:'sine',seed:11},
 {n:'Thiên Môn · Tro Tàn',bpm:104,root:57,sc:'dor',prog:[0,6,5,4],lead:'square',pad:'sawtooth',seed:23},
 {n:'Tuyết Ẩn',bpm:84,root:64,sc:'aeo',prog:[0,5,2,6],lead:'sine',pad:'triangle',seed:37,bell:1},
 {n:'Tinh Lạc',bpm:92,root:60,sc:'lyd',prog:[0,1,4,0],lead:'triangle',pad:'sine',seed:41,bell:1},
 {n:'Nhập Nhoạng',bpm:88,root:59,sc:'phr',prog:[0,1,6,0],lead:'sawtooth',pad:'triangle',seed:53},
 {n:'San Hô',bpm:90,root:62,sc:'mix',prog:[0,6,3,0],lead:'sine',pad:'sine',seed:67,bell:1},
 {n:'Rễ Thiêng',bpm:98,root:57,sc:'pen',prog:[0,3,4,0],lead:'triangle',pad:'triangle',seed:71},
 {n:'Thiên Giới',bpm:100,root:65,sc:'lyd',prog:[0,4,1,5],lead:'sine',pad:'sine',seed:83,bell:1},
 {n:'Sa Mạc Thời Gian',bpm:108,root:62,sc:'hmi',prog:[0,6,5,6],lead:'square',pad:'triangle',seed:97},
 {n:'Hư Không',bpm:80,root:55,sc:'phr',prog:[0,1,0,6],lead:'sawtooth',pad:'sawtooth',seed:101}];
const BOSS_T={bpm:150,sc:'hmi',prog:[0,5,6,4],lead:'sawtooth',pad:'sawtooth',seed:7};
const MUS={key:'',track:null,step:0,next:0,timer:0,out:null,cur:null};
function srnd(s){return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}}
const mtof=m=>440*Math.pow(2,(m-69)/12);
// dựng một bản nhạc 8 ô nhịp × 16 phách từ chủ đề (tất định theo seed)
function buildTrack(T,mood){const r=srnd(T.seed*97+(mood==='boss'?5:mood==='village'?3:1)),sc=SC[T.sc],N=8*16,root=T.root+(mood==='boss'?-2:0);
 const deg=(d,o=0)=>{const n=sc.length,i=((d%n)+n)%n;return root+sc[i]+12*(Math.floor(d/n)+o)};
 const lead=[],bass=[],pad=[],drum=[];let last=2;
 for(let bar=0;bar<8;bar++){const ch=T.prog[bar%4],b0=bar*16;
  pad.push([b0,[deg(ch,-1),deg(ch+2,-1),deg(ch+4,-1)],16]);
  for(let s=0;s<16;s+=mood==='boss'?2:4)bass.push([b0+s,deg(ch,-2)+(mood==='boss'&&s%4?12:0),mood==='boss'?2:4]);
  // giai điệu: nhịp ngẫu nhiên nhưng cố định, bám nốt hợp âm ở phách mạnh
  let s=0;const rest=mood==='village'?.35:.2;
  while(s<16){const len=[2,2,4,4,2,6,8][Math.floor(r()*7)]*(mood==='boss'?.5:1)|0||1;if(r()>rest){const strong=s%8===0;let d=strong?ch+[0,2,4][Math.floor(r()*3)]:last+[-2,-1,-1,1,1,2][Math.floor(r()*6)];d=Math.max(ch-2,Math.min(ch+7,d));last=d;lead.push([b0+s,deg(d,mood==='village'?0:0),Math.min(len,16-s)])}s+=len}
  if(mood!=='village')for(let s2=0;s2<16;s2++){if(s2%8===0)drum.push([b0+s2,'k']);if(s2%8===4)drum.push([b0+s2,'s']);if(mood==='boss'?s2%2===0:s2%4===2)drum.push([b0+s2,'h']);if(mood==='boss'&&s2===14)drum.push([b0+s2,'k'])}}
 return{T,mood,N,lead,bass,pad,drum,spb:60/(T.bpm*(mood==='boss'?1:mood==='village'?.85:1))/4}}
function musOut(){if(!MUS.out){MUS.out=AC.createGain();MUS.out.gain.value=0;MUS.out.connect(AC.destination)}return MUS.out}
function note(t,f,dur,type,vol,o={}){const g=AC.createGain(),os=AC.createOscillator();os.type=type;os.frequency.setValueAtTime(f,t);if(o.det)os.detune.value=o.det;
 const a=o.a||.01;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+dur);let n=os.connect(g);
 if(o.lp){const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=o.lp;g.connect(fl);n=fl}n.connect(MUS.bus);os.start(t);os.stop(t+dur+.05)}
let NOISE=null;function noiseBuf(){if(!NOISE){NOISE=AC.createBuffer(1,AC.sampleRate*.3,AC.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return NOISE}
function drumHit(t,k){if(k==='k'){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(40,t+.15);g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g).connect(MUS.bus);o.start(t);o.stop(t+.22);return}
 const s=AC.createBufferSource();s.buffer=noiseBuf();const f=AC.createBiquadFilter(),g=AC.createGain();f.type=k==='h'?'highpass':'bandpass';f.frequency.value=k==='h'?7000:1800;g.gain.setValueAtTime(k==='h'?.07:.22,t);g.gain.exponentialRampToValueAtTime(.001,t+(k==='h'?.05:.14));s.connect(f).connect(g).connect(MUS.bus);s.start(t);s.stop(t+.2)}
function playStep(tr,i,t){const sp=tr.spb,T=tr.T,boss=tr.mood==='boss';
 for(const e of tr.pad)if(e[0]===i)for(const m of e[1])note(t,mtof(m),e[2]*sp*1.05,T.pad,boss?.035:.045,{a:.25,lp:boss?1400:900,det:(m%3-1)*6});
 for(const e of tr.bass)if(e[0]===i)note(t,mtof(e[1]),e[2]*sp*.95,boss?'sawtooth':'triangle',boss?.07:.09,{lp:boss?700:500});
 for(const e of tr.lead)if(e[0]===i){note(t,mtof(e[1]),Math.max(.12,e[2]*sp*1.1),T.lead,T.lead==='square'||T.lead==='sawtooth'?.035:.06,{lp:T.lead==='sine'?0:2600});if(T.bell&&!boss)note(t,mtof(e[1]+12),.6,'sine',.018)}
 for(const e of tr.drum)if(e[0]===i)drumHit(t,e[1])}
function musState(){if(typeof mode==='undefined')return null;if(mode==='title'||mode==='create')return'0|village';if(mode==='story'||mode==='awaken')return'9|village';if(!G||!REG)return null;
 const boss=G.boss&&!G.boss.dead&&G.boss.mode!=='idle';const id=Math.min(REG.id,MTHEME.length-1);return boss?'B'+id+'|boss':id+'|'+(G.zone==='village'?'village':'field')}
function musTick(){if(!AC)return;const vol=(typeof SET!=='undefined'?SET.mus:.6)*(muted?0:1);const out=musOut();
 if(!MUS.bus){MUS.bus=AC.createGain();MUS.bus.connect(out)}
 const k=vol>0?musState():null;const night=G&&G.sky?G.sky.d:0;
 if(k!==MUS.key){MUS.key=k;out.gain.cancelScheduledValues(AC.currentTime);out.gain.setTargetAtTime(0,AC.currentTime,.25);MUS.swapAt=AC.currentTime+.8}
 if(MUS.swapAt&&AC.currentTime>=MUS.swapAt){MUS.swapAt=0;MUS.bus.disconnect();MUS.bus=AC.createGain();MUS.bus.connect(out);
  if(k){const [a,m]=k.split('|');const T=m==='boss'?{...BOSS_T,root:MTHEME[+a.slice(1)].root}:MTHEME[+a];MUS.track=buildTrack(T,m);MUS.step=0;MUS.next=AC.currentTime+.05}else MUS.track=null}
 if(!MUS.swapAt){const target=k?vol*.55*(1-night*.25):0;out.gain.setTargetAtTime(target,AC.currentTime,.6)}
 const tr=MUS.track;if(!tr||MUS.swapAt)return;while(MUS.next<AC.currentTime+.25){playStep(tr,MUS.step,MUS.next);MUS.next+=tr.spb;MUS.step=(MUS.step+1)%tr.N}}
setInterval(()=>{try{musTick()}catch(e){}},60);
