'use strict';
// ================= CHÂN DUNG CHI TIẾT (48×48 điểm ảnh, đổ bóng nhiều lớp) =================
const PORC={};
function drawPortrait(cv,L,mood){const id=JSON.stringify(L)+'|'+(mood||'');let src=PORC[id];if(!src){src=PORC[id]=portraitCv(L,mood||'')}
 const x=cv.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,cv.width,cv.height);x.drawImage(src,0,0,cv.width,cv.height)}
function portraitCv(L,mood){const[c,x]=mkCv(48,48);const p=(a,b,w,h,col)=>P(x,a,b,w,h,col);const q=(a,b,col)=>P(x,a,b,1,1,col);
 const ramp=h=>[shade(h,-.42),shade(h,-.22),h,shade(h,.2),shade(h,.4)];const sk=ramp(L.skin),hr=ramp(L.hair),sh=ramp(L.shirt);
 const lum=parseInt(L.hair.slice(1,3),16)*.3+parseInt(L.hair.slice(3,5),16)*.59+parseInt(L.hair.slice(5,7),16)*.11,old=lum>180;
 // nền: nắng chiều ấm, vầng sáng sau đầu
 for(let y=0;y<48;y++)p(0,y,48,1,y<30?shade('#f2dcae',(30-y)/120):shade('#e2c68e',-(y-30)/90));
 for(let y=0;y<48;y++)for(let X=0;X<48;X++){const d=Math.hypot(X-24,y-19);if(d<18&&(X+y)%2===0)q(X,y,shade('#f2dcae',.12*(1-d/18)))}
 // tóc dài phía sau
 if(L.long){for(let y=10;y<44;y++)for(let X=9;X<40;X++){const w=y<20?13+(y-10)*.6:19-(y-20)*.12;if(Math.abs(X-24)<w&&!(y>36&&Math.abs(X-24)<8)){const t=(X-24)/w;q(X,y,t<-.6?hr[3]:t>.5?hr[0]:hr[1])}}
  for(let i=0;i<6;i++)p(11+i*5,22,1,18-(i%3)*3,hr[0])}
 // vai, áo
 for(let y=35;y<48;y++){const w=11+(y-35)*1.1;for(let X=Math.round(24-w);X<=Math.round(24+w);X++){const t=(X-24)/w;q(X,y,t<-.75?sh[3]:t<-.35?sh[2]:t>.7?sh[0]:t>.3?sh[1]:sh[2])}}
 p(13,40,1,8,sh[0]);p(35,40,1,8,sh[1]);
 if(L.khan){for(let y=35;y<48;y++){q(23,y,sh[0]);q(24,y,sh[4]);q(25,y,sh[0])}p(19,35,10,2,sh[3]);p(19,37,10,1,sh[0]);for(let i=0;i<3;i++)q(26,40+i*3,'#d8c060')}
 else{for(let y=35;y<41;y++){const w=6-(y-35);if(w>0)p(24-w,y,w*2,1,sk[1])}for(let y=35;y<41;y++){const w=6-(y-35);if(w>0){q(24-w-1,y,sh[0]);q(24+w,y,sh[0])}}if(L.bun)p(14,44,20,1,sh[0])}
 // cổ
 p(20,30,8,7,sk[1]);p(20,30,8,2,sk[0]);p(26,30,2,7,sk[0]);
 // đầu
 const cx=24,cy=21;
 for(let y=8;y<34;y++)for(let X=12;X<37;X++){let rx=10.5,ry=12;if(y>cy+2)rx*=1-(y-cy-2)/26;const nx=(X+.5-cx)/rx,ny=(y+.5-cy)/ry;if(nx*nx+ny*ny>1)continue;const l=nx*.5+ny*.3;q(X,y,l>.5?sk[1]:l<-.42?sk[3]:sk[2])}
 for(let y=8;y<34;y++)for(let X=12;X<37;X++){let rx=10.5;if(y>cy+2)rx*=1-(y-cy-2)/26;const nx=(X+.5-cx)/rx,ny=(y+.5-cy)/12;const d=nx*nx+ny*ny;if(d<=1&&d>.84&&nx>.35)q(X,y,sk[1]);if(d<=1&&d>.9&&ny>.55)q(X,y,sk[1])}
 // tai
 for(const s of[-1,1]){const ex=s<0?12:35;p(ex,19,2,6,sk[s<0?2:1]);q(ex+(s<0?1:0),21,sk[0]);q(ex+(s<0?1:0),22,sk[0])}
 // tóc
 const hairTop=X=>{const t=(X-cx)/11;return 15+Math.round(Math.cos(t*1.9)*-2.2+(X%3===0?1:0)+(X>cx?0:0))};
 for(let y=7;y<26;y++)for(let X=11;X<38;X++){let rx=11.6,ry=13;const nx=(X+.5-cx)/rx,ny=(y+.5-cy+.8)/ry;if(nx*nx+ny*ny>1)continue;const side=Math.abs(X-cx)>8.5;if(y<hairTop(X)||(side&&y<(L.long?26:22))){const l=nx*.6+ny*.5;q(X,y,l>.35?hr[0]:l>-.05?hr[1]:l<-.55?hr[3]:hr[2])}}
 for(let i=0;i<5;i++){const X=15+i*4;q(X,9+i%2,hr[4]);q(X+1,10+i%2,hr[3]);q(X,hairTop(X),hr[0])}
 for(let X=14;X<35;X+=3){p(X,hairTop(X)-1,1,2,hr[1])}
 if(L.bun){for(let y=1;y<10;y++)for(let X=18;X<31;X++){const d=Math.hypot(X+.5-24.5,y+.5-5.5);if(d<5){q(X,y,d<2.2&&X<24?hr[4]:X>26?hr[0]:hr[2])}}p(20,8,9,1,hr[0]);q(27,3,'#c8a040');q(28,2,'#c8a040')}
 // lông mày
 const bh=old?hr[1]:hr[0];if(mood==='sad'){p(17,17,4,1,bh);q(21,16,bh);p(28,17,4,1,bh);q(27,16,bh)}else{p(17,17,5,1,bh);p(27,17,5,1,bh);if(mood==='happy'){q(17,16,bh);q(31,16,bh)}}
 // mắt
 for(const ex of[18,28]){if(mood==='happy'){q(ex,21,'#2a1810');p(ex+1,20,2,1,'#2a1810');q(ex+3,21,'#2a1810')}
  else{p(ex,19,4,1,'#2a1810');p(ex,20,4,3,'#fbf6ec');p(ex+1,20,2,3,'#4a2e1e');q(ex+1,21,'#1a0e08');q(ex+2,20,'#ffffff');p(ex,22,4,1,sk[1]);if(mood==='sad')q(ex+(ex<24?0:3),23,'#8ac8ff')}
  if(old){q(ex-1,23,sk[0]);q(ex+4,23,sk[0])}}
 // mũi, má, miệng
 q(24,24,sk[3]);q(24,25,sk[2]);q(25,25,sk[1]);p(24,26,2,1,sk[0]);q(23,26,sk[1]);
 x.globalAlpha=.45;p(15,25,4,2,'#ff8a8a');p(30,25,4,2,'#ff8a8a');x.globalAlpha=1;
 if(mood==='happy'){p(21,28,7,1,'#6a2a1e');p(22,29,5,1,'#a83a2e');p(22,28,5,1,'#fff4ec');q(21,27,'#6a2a1e');q(27,27,'#6a2a1e')}
 else if(mood==='sad'){p(22,29,5,1,'#6a2a1e');q(21,30,'#6a2a1e');q(27,30,'#6a2a1e')}
 else{p(22,29,5,1,'#8a4234');q(21,28,sk[1]);q(27,28,sk[1]);p(23,30,3,1,sk[1])}
 if(old){p(19,31,1,1,sk[0]);p(29,31,1,1,sk[0])}
 // râu
 if(L.beard){const bc=old?['#bcb8b0','#d8d4cc','#f4f2ee']:[hr[0],hr[1],hr[2]];p(20,27,9,1,bc[1]);q(19,28,bc[1]);q(29,28,bc[1]);p(20,28,3,1,bc[0]);p(26,28,3,1,bc[0]);
  for(let y=30;y<(old?42:35);y++){const w=old?Math.max(1,6-(y-30)*.45):9-(y-30)*1.2;if(w<=0)break;for(let X=Math.round(24.5-w);X<=Math.round(24.5+w);X++)if(!(y===30&&Math.abs(X-24.5)<2.5&&mood==='happy'))q(X,y,(X+y)%3===0?bc[2]:X<24?bc[1]:bc[0])}
}
 // khăn đóng
 if(L.khan){for(let y=5;y<15;y++)for(let X=11;X<38;X++){const nx=(X+.5-cx)/12.5,ny=(y+.5-14)/9;if(nx*nx+ny*ny>1||y>13+(Math.abs(X-cx)>9?2:0))continue;const band=(X+y*2)%6;q(X,y,band<2?'#2a2a48':band<4?'#3a3a62':'#4c4c80')}p(12,13,25,1,'#1e1e36');p(14,6,6,1,'#6a6aa0')}
 // nón lá
 if(L.hat){for(let y=0;y<16;y++){const w=y*1.45;for(let X=Math.round(cx-w);X<=Math.round(cx+w);X++){const a=Math.atan2(y+2,X-cx),band=((a*12)|0)%2;const t=(X-cx)/(w||1);q(X,y,t<-.5?'#f0d898':t>.55?'#b08a48':band?'#dcc07a':'#e8cc88')}}
  p(cx-22,15,45,1,'#8a6a34');p(cx-21,14,43,1,'#c8a462');for(let i=0;i<5;i++)p(cx-18+i*9,15-i%2,1,1,'#f8e8b0');for(let y=16;y<31;y++){q(12+(y-16)*.25|0,y,'#c8a060');q(36-(y-16)*.25|0,y,'#c8a060')}}
 // viền khung
 x.globalAlpha=.25;p(0,0,48,1,'#fff');p(0,47,48,1,'#5a3a1a');x.globalAlpha=1;
 return c}
