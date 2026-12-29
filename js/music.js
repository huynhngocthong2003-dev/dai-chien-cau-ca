'use strict';
// ================= NHẠC NỀN: soạn bằng WebAudio, mỗi vùng một bài, đổi bài khi gặp sinh vật khổng lồ =================
// Mỗi bài: 8 ô nhịp lặp lại, giai điệu sinh từ hạt giống cố định nên lần nào nghe cũng giống nhau.
const MODES={maj:[0,2,4,5,7,9,11],dor:[0,2,3,5,7,9,10],lyd:[0,2,4,6,7,9,11],min:[0,2,3,5,7,8,10],phr:[0,1,3,5,7,8,10]};
const THEMES={
 base: {bpm:88,root:57,mode:'maj',prog:[0,5,3,4],lead:'pluck',oct:12,den:.42,bass:'walk',pad:0,perc:'shaker',vol:.9},
 reef: {bpm:96,root:60,mode:'maj',prog:[0,3,5,4],lead:'mari',oct:12,den:.38,bass:'root',pad:.5,perc:'shaker',vol:.85},
 kelp: {bpm:78,root:55,mode:'dor',prog:[0,3,0,6],lead:'pluck',oct:12,den:.3,bass:'root',pad:.8,perc:'soft',vol:.85},
 cave: {bpm:64,root:50,mode:'min',prog:[0,5,6,4],lead:'bell',oct:12,den:.16,bass:'drone',pad:.6,perc:'drip',vol:.9},
 wreck:{bpm:70,root:52,mode:'phr',prog:[0,1,0,6],lead:'bell',oct:12,den:.2,bass:'root',pad:.7,perc:'creak',vol:.9},
 jelly:{bpm:72,root:62,mode:'lyd',prog:[0,1,4,1],lead:'glass',oct:12,den:.36,bass:'drone',pad:.9,perc:'none',vol:.8},
 abyss:{bpm:52,root:45,mode:'phr',prog:[0,0,1,0],lead:'bell',oct:0,den:.1,bass:'drone',pad:1,perc:'pulse',vol:1},
 giant:{bpm:118,root:45,mode:'min',prog:[0,0,5,6],lead:'saw',oct:12,den:.22,bass:'ost',pad:.4,perc:'drum',vol:.95}};
const MU={bus:{},cur:null,next:0,step:0,mast:null,lp:null,noise:null,phr:{},giantT:0};
function musInit(){if(MU.mast||!AC)return;MU.mast=AC.createGain();MU.mast.gain.value=0;MU.lp=AC.createBiquadFilter();MU.lp.type='lowpass';MU.lp.frequency.value=8000;MU.lp.Q.value=.3;
 MU.mast.connect(MU.lp).connect(AC.destination);
 const n=AC.sampleRate,b=AC.createBuffer(1,n,n),d=b.getChannelData(0);let s=7;for(let i=0;i<n;i++){s=(s*16807)%2147483647;d[i]=s/1073741823-1}MU.noise=b;
 document.addEventListener('visibilitychange',()=>{if(!AC)return;document.hidden?AC.suspend():AC.resume()})}
const mtof=m=>440*Math.pow(2,(m-69)/12);
function phrase(k){if(MU.phr[k])return MU.phr[k];const th=THEMES[k];let s=strSeed('mus'+k);const r=()=>(s=(s*1103515245+12345)>>>0,s/4294967296);
 const out=[];let deg=4;for(let bar=0;bar<8;bar++){const row=[];const ans=bar%2;for(let st=0;st<16;st++){
  // nhịp chính rơi vào phách mạnh; nửa sau câu nhắc lại motif của nửa đầu, đổi đuôi
  if(bar>=4&&st<12){row.push(out[bar-4][st]);continue}
  const strong=st%4===0,p=th.den*(strong?1.7:st%2?.55:.9);
  if(r()<p){deg+=Math.round((r()-.5)*(ans?3:4));deg=Math.max(0,Math.min(9,deg));row.push({d:deg,l:r()<.3?3:r()<.6?2:1})}else row.push(null)}
  if(bar%4===3)row[12]={d:bar===7?0:2,l:4};out.push(row)}
 return MU.phr[k]=out}
function busOf(k){if(!MU.bus[k]){const g=AC.createGain();g.gain.value=0;g.connect(MU.mast);MU.bus[k]=g}return MU.bus[k]}
function env(g,t,a,peak,dec){g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+dec)}
function voice(bus,type,f,t,dur,vol,o={}){const os=AC.createOscillator(),g=AC.createGain();os.type=type;os.frequency.setValueAtTime(f,t);if(o.det)os.detune.value=o.det;if(o.drop)os.frequency.exponentialRampToValueAtTime(f*o.drop,t+dur);
 let n=os;if(o.lp){const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=o.lp;os.connect(fl);n=fl}n.connect(g).connect(bus);env(g,t,o.a||.005,vol,dur);os.start(t);os.stop(t+(o.a||.005)+dur+.05)}
function hit(bus,t,f,q,dur,vol){const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=MU.noise;fl.type='bandpass';fl.frequency.value=f;fl.Q.value=q;s.connect(fl).connect(g).connect(bus);env(g,t,.002,vol,dur);s.start(t,Math.random()*.5);s.stop(t+dur+.05)}
function inst(bus,kind,m,t,len,v){const f=mtof(m);switch(kind){
 case'pluck':voice(bus,'triangle',f,t,.25+len*.12,v,{lp:2600});voice(bus,'sine',f*2,t,.12,v*.3);break;
 case'mari':voice(bus,'sine',f,t,.35,v);voice(bus,'sine',f*4,t,.06,v*.35);break;
 case'bell':voice(bus,'sine',f,t,1.6+len*.3,v*.8);voice(bus,'sine',f*2.76,t,.7,v*.25);break;
 case'glass':voice(bus,'sine',f,t,1.1,v*.7,{a:.03});voice(bus,'triangle',f*2,t,.5,v*.18,{a:.02,det:6});break;
 case'saw':voice(bus,'sawtooth',f,t,.16+len*.1,v*.45,{lp:1400});break}}
function musChord(th,deg){const M=MODES[th.mode];const n=i=>{const o=Math.floor(i/7);return th.root+M[((i%7)+7)%7]+12*o};return[n(deg),n(deg+2),n(deg+4)]}
function musStep(k,t,st){const th=THEMES[k],bus=busOf(k),M=MODES[th.mode],bar=Math.floor(st/16),s=st%16,spb=60/th.bpm/4;
 const deg=th.prog[bar%th.prog.length],ch=musChord(th,deg);
 // giai điệu: thang ngũ cung lấy từ điệu thức (bỏ bậc 4 và 7) để luôn êm tai
 const pen=[0,1,2,4,5],ph=phrase(k)[bar%8][s];if(ph){const i=ph.d,m=th.root+th.oct+M[pen[i%5]]+12*Math.floor(i/5);inst(bus,th.lead,m,t,ph.l,.11)}
 // đệm
 if(th.pad&&s===0){for(const m of ch){voice(bus,'sawtooth',mtof(m),t,spb*16,.022*th.pad,{a:spb*4,lp:700,det:-7});voice(bus,'sawtooth',mtof(m),t,spb*16,.018*th.pad,{a:spb*4,lp:700,det:8})}}
 if(th.lead==='pluck'&&!th.pad&&(s===4||s===12))for(const m of ch)voice(bus,'triangle',mtof(m),t,.2,.025,{lp:1800});
 // bè trầm
 const b=ch[0]-12;switch(th.bass){
  case'root':if(s===0||s===10)voice(bus,'sine',mtof(b),t,spb*5,.12);break;
  case'walk':if(s%4===0)voice(bus,'triangle',mtof(s===8?ch[2]-12:s===12?ch[1]-12:b),t,spb*3,.1,{lp:900});break;
  case'drone':if(s===0)voice(bus,'sine',mtof(b-(k==='abyss'?12:0)),t,spb*16,.1,{a:spb*3});break;
  case'ost':if(s%2===0)voice(bus,'sawtooth',mtof(b+(s%8===6?3:0)),t,spb*1.6,.07,{lp:500});break}
 // bộ gõ
 switch(th.perc){
  case'shaker':if(s%2===0)hit(bus,t,7000,1.2,.04,s%4===2?.05:.025);if(s===0||s===8)hit(bus,t,140,3,.12,.08);break;
  case'soft':if(s===4||s===12)hit(bus,t,5000,1,.08,.025);break;
  case'drip':if(s===6&&bar%2||s===13&&bar%3===1)voice(bus,'sine',1400+((bar*7+s)%5)*180,t,.12,.05,{drop:.5});break;
  case'creak':if(s===0&&bar%4===2)hit(bus,t,420,8,.6,.04);break;
  case'pulse':if(s===0)voice(bus,'sine',55,t,.5,.12,{drop:.6});break;
  case'drum':if(s%4===0)voice(bus,'sine',90,t,.25,.2,{drop:.45});if(s===4||s===12)hit(bus,t,1800,.8,.12,.07);if(s%2===1)hit(bus,t,8000,1.5,.03,.02);break}}
function musPick(){if(G.title||G.hall)return'base';if(!W||!D)return null;
 const near=W.cr&&W.cr.some(c=>CREA[c.k].big&&c.stun<=0&&Math.hypot(c.x-D.x,c.y-D.y)<(MU.cur==='giant'?230:150));
 if(near)MU.giantT=3;if(MU.giantT>0)return'giant';
 if(W.zone==='reef'&&atSurface()&&D.x<30*T)return'base';return THEMES[W.zone]?W.zone:'reef'}
function musTick(dt){if(!AC||!S)return;musInit();const on=S.opt.mus!==0&&AC.state==='running';
 MU.giantT=Math.max(0,MU.giantT-dt);const k=on?musPick():null,now=AC.currentTime;
 MU.mast.gain.setTargetAtTime(on?.75:0,now,.3);
 const dep=D&&!G.hall&&!G.title?depthM(D.y):0;MU.lp.frequency.setTargetAtTime(dep<1?8000:Math.max(1100,5200-dep*30),now,.5);
 if(k!==MU.cur){for(const b in MU.bus)MU.bus[b].gain.setTargetAtTime(0,now,k==='giant'?.25:.8);if(k){busOf(k).gain.setTargetAtTime(THEMES[k].vol,now,k==='giant'?.15:1);
   if(!MU.cur||k==='giant'||MU.cur==='giant'){MU.step=0}MU.next=Math.max(MU.next,now+.05)}MU.cur=k}
 if(!k)return;const th=THEMES[k],spb=60/th.bpm/4;if(MU.next<now-.5)MU.next=now+.05;
 while(MU.next<now+.25){musStep(k,MU.next,MU.step);MU.step=(MU.step+1)%(16*8);MU.next+=spb}}
