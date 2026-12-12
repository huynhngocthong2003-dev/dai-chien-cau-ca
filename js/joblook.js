'use strict';
// ================= NGOẠI HÌNH THEO CHỨC NGHIỆP =================
// Chuyển chức xong, nhân vật đổi bộ màu giáp, áo choàng và có phụ kiện đặc trưng riêng của chức (đầu + sau lưng).
// Thăng Hoa / Tinh Thông: phụ kiện rực sáng hơn. Đồng đội online cũng thấy (online.js gửi kèm chức).
const JLOOK={
 kguard:{p:{body:'#5b7fb8',body2:'#3c5688',pad:'#a9bedb',arm:'#4a6a9e',trim:'#dfe8f5',leg:'#33476e'},cape:'#24407e',hd:'plume',hc:'#7fb2ff'},
 kcrus:{p:{body:'#f1ead2',body2:'#d8c48a',pad:'#ffe7a8',arm:'#e6dcc0',trim:'#ffc94a',leg:'#8a6a3a'},cape:'#c23a3a',hd:'circlet',hc:'#ffd27a',bk:'cross'},
 ranger:{p:{body:'#4f7a3a',body2:'#3a5a2a',pad:'#6b8a4a',trim:'#a8d46a',leg:'#4a3a24',fur:'#8a6a44'},cape:'#5e4a2a',scarf:'#7ad957',hd:'feathers',hc:'#7ad957'},
 sniper:{p:{body:'#6a6a4a',body2:'#4a4a34',pad:'#8a8460',trim:'#ffe14d',leg:'#3a3a2a'},scarf:'#2e2e22',hd:'scope',hc:'#ffe14d'},
 berserk:{p:{body:'#7a1a24',body2:'#4a0e16',pad:'#5a1a1a',trim:'#ff2d4a',leg:'#2a1414',fur:'#2a1a1a'},hd:'horns',hc:'#ff2d4a',bk:'blood'},
 warlord:{p:{body:'#8a5a2a',body2:'#6a3a1a',pad:'#c08a4a',trim:'#ffb13d',leg:'#4a2a14',fur:'#e6d3a8'},cape:'#b84a1a',hd:'headdress',hc:'#ffb13d'},
 shadow:{p:{body:'#3a3a4e',body2:'#26263a',pad:'#4a4a60',arm:'#33334a',trim:'#8a8aa8',leg:'#1e1e2c'},scarf:'#5a5a78',hd:'mask',hc:'#8a8aa8'},
 poisoner:{p:{body:'#2a3a2a',body2:'#1a261a',pad:'#3a4a34',arm:'#2a3a2a',trim:'#5dff7a',leg:'#141e14'},scarf:'#3aa04a',hd:'mask',hc:'#5dff7a',bk:'vials'},
 tempest:{p:{body:'#2a5a9a',body2:'#1a3a6a',trim:'#6fd0ff',leg:'#1a2a4a'},cape:'#16245a',hd:'sparks',hc:'#6fd0ff'},
 arcanist:{p:{body:'#6a3a9a',body2:'#4a2a6a',trim:'#c8a0ff',leg:'#2a1a40'},cape:'#3a1a5a',hd:'runes',hc:'#c8a0ff'},
 inquis:{p:{body:'#e8e0c8',body2:'#b89a5a',trim:'#ffe48a',leg:'#5a4a2a'},cape:'#7a1a1a',hd:'crown',hc:'#ffe48a',bk:'cross'},
 warden:{p:{body:'#fff3c4',body2:'#e0c880',trim:'#ffffff',leg:'#a08a50'},cape:'#f0e0a0',hd:'halo',hc:'#fff3c4'},
 titan:{p:{body:'#3a2a22',body2:'#2a1a14',pad:'#5a3a22',trim:'#ff6a2a',leg:'#1e140e',fur:'#141414'},cape:'#8a1a0a',hd:'bighorns',hc:'#ff6a2a',bk:'embers'},
 nightblade:{p:{body:'#24143a',body2:'#160a26',pad:'#3a2456',arm:'#22143a',trim:'#b06cff',leg:'#120a1e'},scarf:'#7a2aff',hd:'mask2',hc:'#b06cff',bk:'blades'},
 dragoon:{p:{body:'#9a2020',body2:'#5a1010',pad:'#c0392b',arm:'#7a1a1a',glove:'#3a0c0c',trim:'#ffc94a',knee:'#c0392b',leg:'#3a1010'},cape:'#5a0e0e',hd:'dragonhelm',hc:'#ff7a3d',bk:'dwings'},
 saint:{p:{trim:'#ff5c8a'},scarf:'#d8203e',hd:'sakura',hc:'#ff8fb1',bk:'sheath'},
 necro:{p:{trim:'#8dff6a'},hd:'bonecrown',hc:'#8dff6a',bk:'souls'},
 windsage:{p:{trim:'#5ff5c8'},hd:'leafband',hc:'#5ff5c8',bk:'windring'},
 hierarch:{p:{body:'#ffffff',body2:'#f0e0a0',trim:'#ffd27a',leg:'#c0a060'},cape:'#fff0a8',hd:'halo2',hc:'#ffe48a',bk:'wings'}};
function jlKey(k){if(!k)return null;const i=k.indexOf('|');return i<0?[k,0]:[k.slice(0,i),+k.slice(i+1)||0]}
function jobLookHook(L,K){const q=jlKey(K);const J=q&&JLOOK[q[0]];if(!J)return;Object.assign(L,J.p);if(J.cape)L.cape=J.cape;if(J.scarf)L.scarf=J.scarf}
function jobBackHook(c,F,K,t,bob,mv){const q=jlKey(K);const J=q&&JLOOK[q[0]];if(!J||!J.bk)return;const lv=q[1];c.save();
 if(J.bk==='wings'){const fl=Math.sin(t*3)*.12;for(const [sx,sy,ra,dy,col] of [[-.6,.88,-.55,-4,'#d8d0b8'],[-.88,1,-.2,0,'#fffbe8']]){c.save();c.translate(-4,-34+bob+dy);c.scale(sx,sy);c.rotate(ra+fl);c.fillStyle=F(col);c.strokeStyle=OL;c.lineWidth=1.4;
   c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(20,-30,40,-26);c.quadraticCurveTo(32,-18,36,-10);c.quadraticCurveTo(24,-10,26,-2);c.quadraticCurveTo(12,-2,0,6);c.closePath();c.fill();c.stroke();c.restore()}}
 else if(J.bk==='dwings'){const fl=Math.sin(t*(mv?9:3))*.14;for(const [sx,sy,ra,dy,col] of [[-.6,.88,-.65,-4,'#5a0e0e'],[-.88,1,-.3,0,'#7a1414']]){c.save();c.translate(-6,-36+bob+dy);c.scale(sx,sy);c.rotate(ra+fl);c.strokeStyle=OL;c.lineWidth=1.4;
   c.fillStyle=F(col);c.beginPath();c.moveTo(0,0);c.lineTo(10,-22);c.lineTo(34,-30);c.quadraticCurveTo(30,-20,34,-12);c.quadraticCurveTo(24,-14,24,-6);c.quadraticCurveTo(14,-8,12,2);c.closePath();c.fill();c.stroke();
   c.strokeStyle=F('#3a0808');c.lineWidth=2.2;c.beginPath();c.moveTo(0,0);c.lineTo(10,-22);c.lineTo(34,-30);c.moveTo(10,-22);c.lineTo(24,-6);c.moveTo(10,-22);c.lineTo(34,-12);c.stroke();c.fillStyle=F('#ffc94a');c.beginPath();c.arc(34,-30,1.8,0,7);c.fill();c.restore()}}
 else if(J.bk==='cross'){c.translate(-11,-30+bob);c.rotate(-.15);c.fillStyle=F(J.hc);c.strokeStyle=OL;c.lineWidth=1.3;rr(c,-2.5,-14,5,22,1.5);c.fill();c.stroke();rr(c,-7,-8,14,4.5,1.5);c.fill();c.stroke()}
 else if(J.bk==='blades'){for(const a of [-.5,.5]){c.save();c.translate(-8,-30+bob);c.rotate(a+Math.PI);c.fillStyle=F('#d8d0ff');c.strokeStyle=OL;c.lineWidth=1.2;c.beginPath();c.moveTo(-2,0);c.lineTo(2,0);c.lineTo(0,22);c.closePath();c.fill();c.stroke();c.fillStyle=F('#3a2456');rr(c,-2.5,-6,5,7,1.5);c.fill();c.stroke();c.restore()}}
 else if(J.bk==='sheath'){c.translate(-9,-30+bob);c.rotate(-.75);c.strokeStyle=OL;c.lineWidth=1.3;
  c.fillStyle=F('#1a1420');rr(c,-3,-4,6,40,2.5);c.fill();c.stroke();c.fillStyle=F('#d8203e');for(const y of [4,24]){rr(c,-3.6,y,7.2,3,1);c.fill();c.stroke()}
  c.fillStyle=F('#e8d8b0');rr(c,-5,-7,10,3.5,1.5);c.fill();c.stroke();c.fillStyle=F('#2a2230');rr(c,-2.2,-20,4.4,13,1.5);c.fill();c.stroke();
  c.strokeStyle=F('#ff5c8a');c.lineWidth=1.2;for(let y=-18;y<-8;y+=3){c.beginPath();c.moveTo(-2,y);c.lineTo(2,y+2);c.stroke()}
  c.fillStyle=F('#ff5c8a');c.beginPath();c.moveTo(0,-7);c.quadraticCurveTo(-6+Math.sin(t*5)*2,2,-4+Math.sin(t*5)*3,10);c.lineTo(-2,10);c.quadraticCurveTo(-2,2,0,-7);c.fill()}
 else if(J.bk==='souls'){c.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const a=t*1.8+i*2.09,x=-10+Math.cos(a)*20,y=-40+bob+Math.sin(a*1.3)*12;
   for(let k=4;k>=0;k--){const aa=a-k*.12,xx=-10+Math.cos(aa)*20,yy=-40+bob+Math.sin(aa*1.3)*12+k*1.5;c.globalAlpha=(.5-k*.09)*(lv>=2?1.2:1);c.fillStyle=J.hc;c.beginPath();c.arc(xx,yy,4.2-k*.7,0,7);c.fill()}
   c.globalAlpha=.95;c.fillStyle='#eaffe0';c.beginPath();c.arc(x+1,y-.5,1,0,7);c.arc(x-1.6,y-.5,1,0,7);c.fill()}}
 else if(J.bk==='windring'){c.globalCompositeOperation='lighter';c.translate(-2,-34+bob);c.strokeStyle=J.hc;for(let i=0;i<2;i++){const a=t*(i?-3.2:2.6)+i;c.globalAlpha=.5;c.lineWidth=2.4-i*.6;
   c.beginPath();c.ellipse(0,i*8-4,30-i*6,9-i*2,-.15,a,a+2.4);c.stroke();c.globalAlpha=.25;c.lineWidth=5;c.beginPath();c.ellipse(0,i*8-4,30-i*6,9-i*2,-.15,a+.6,a+1.8);c.stroke()}
   c.globalAlpha=.8;c.fillStyle='#e8fff8';for(let i=0;i<3;i++){const a=t*2.6+i*2.1;c.beginPath();c.arc(Math.cos(a)*30,-4+Math.sin(a)*9,1.5,0,7);c.fill()}}
 else if(J.bk==='vials'){for(let i=0;i<3;i++){c.fillStyle=F(['#5dff7a','#b0ff5a','#3aa04a'][i]);c.strokeStyle=OL;c.lineWidth=1.1;rr(c,-14+i*5,-20+bob,4,7,1.5);c.fill();c.stroke()}}
 c.restore()}
function jobHeadHook(c,F,K,t,o){const q=jlKey(K);const J=q&&JLOOK[q[0]];if(!J)return;const lv=q[1],hc=J.hc,hx=2,hy=-51;c.save();c.strokeStyle=OL;c.lineWidth=1.3;
 const glowR=(r,a)=>{c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a;c.fillStyle=hc;c.beginPath();c.arc(hx,hy-18,r,0,7);c.fill();c.restore()};
 switch(J.hd){
 case 'plume':{c.fillStyle=F(hc);c.beginPath();c.moveTo(0,-68);c.quadraticCurveTo(-14,-84,-26,-74+Math.sin(t*4)*2);c.quadraticCurveTo(-14,-76,-4,-64);c.closePath();c.fill();c.stroke();break}
 case 'circlet':case 'crown':{const cr=J.hd==='crown';c.fillStyle=F(hc);c.beginPath();c.moveTo(-13,-64);c.lineTo(17,-64);c.lineTo(17,cr?-72:-67);if(cr){c.lineTo(12,-68);c.lineTo(7,-75);c.lineTo(2,-68);c.lineTo(-3,-75);c.lineTo(-8,-68);c.lineTo(-13,-72)}else c.lineTo(-13,-67);c.closePath();c.fill();c.stroke();
  c.fillStyle=F(cr?'#ff4a6a':'#7ad8ff');c.beginPath();c.arc(cr?2:12,cr?-67:-65.5,2.2,0,7);c.fill();c.stroke();break}
 case 'feathers':{for(let i=0;i<3;i++){c.save();c.translate(-12,-62);c.rotate(-.9-i*.3+Math.sin(t*3+i)*.05);c.fillStyle=F(i===1?'#e8d8a8':hc);c.beginPath();c.ellipse(0,-10,3,11,0,0,7);c.fill();c.stroke();c.restore()}break}
 case 'scope':{c.fillStyle=F('#2a2a22');rr(c,-14,-58,32,4,2);c.fill();c.stroke();c.fillStyle=F(hc);c.beginPath();c.arc(12,-52,5,0,7);c.fill();c.stroke();c.fillStyle=F('#ffffffaa');c.beginPath();c.arc(11,-53.5,1.8,0,7);c.fill();break}
 case 'horns':case 'bighorns':{const b=J.hd==='bighorns'?1.5:1;for(const s of [-1,1]){c.save();c.translate(s<0?-10:14,-63);c.scale(s*b,b);c.fillStyle=F(J.hd==='bighorns'?'#2a1a14':'#e8dcc8');c.beginPath();c.moveTo(-3,2);c.quadraticCurveTo(2,-12,12,-16);c.quadraticCurveTo(6,-8,4,3);c.closePath();c.fill();c.stroke();c.fillStyle=F(hc);c.beginPath();c.arc(10,-14.5,1.6,0,7);c.fill();c.restore()}break}
 case 'headdress':{for(let i=-3;i<=3;i++){c.save();c.translate(2,-64);c.rotate(i*.28-.25);c.fillStyle=F(i%2?hc:'#f4ead0');c.beginPath();c.ellipse(0,-11,2.6,9,0,0,7);c.fill();c.stroke();c.restore()}c.fillStyle=F('#b84a1a');rr(c,-13,-66,30,4,2);c.fill();c.stroke();break}
 case 'mask':case 'mask2':{c.fillStyle=F(J.hd==='mask2'?'#1a0e2a':'#2a2a3a');c.beginPath();c.moveTo(-2,-48);c.lineTo(19,-48);c.quadraticCurveTo(19,-38,8,-37);c.quadraticCurveTo(-2,-38,-2,-48);c.closePath();c.fill();c.stroke();
  c.strokeStyle=F(hc);c.lineWidth=1.4;c.beginPath();c.moveTo(-1,-47);c.lineTo(18,-47);c.stroke();if(J.hd==='mask2'){c.fillStyle=F(hc);c.beginPath();c.moveTo(-4,-62);c.lineTo(20,-62);c.lineTo(20,-58);c.lineTo(-4,-58);c.closePath();c.fill()}break}
 case 'dragonhelm':{c.fillStyle=F('#8a1a1a');c.beginPath();c.arc(2,-51,19,Math.PI*1.02,Math.PI*1.98);c.quadraticCurveTo(2,-58,-17,-55);c.closePath();c.fill();c.stroke();
  c.fillStyle=F('#ffc94a');rr(c,-17,-58,38,4,2);c.fill();c.stroke();
  c.fillStyle=F('#c0392b');c.beginPath();c.moveTo(-4,-69);c.quadraticCurveTo(-2,-82,-12,-86);c.quadraticCurveTo(-8,-76,-14,-70);c.closePath();c.fill();c.stroke();
  for(const hy2 of [-62,-56]){c.fillStyle=F('#f0e2c0');c.beginPath();c.moveTo(-12,hy2);c.quadraticCurveTo(-26,hy2-6,-36,hy2-16);c.quadraticCurveTo(-26,hy2-2,-14,hy2+4);c.closePath();c.fill();c.stroke()}
  c.fillStyle=F('#ffc94a');c.beginPath();c.moveTo(16,-58);c.lineTo(24,-55);c.lineTo(16,-53);c.closePath();c.fill();c.stroke();c.fillStyle=F('#ff7a3d');c.beginPath();c.arc(6,-62,2.2,0,7);c.fill();c.stroke();break}
 case 'sakura':{c.strokeStyle=OL;c.lineWidth=1.6;c.strokeStyle=F('#5a3a22');c.beginPath();c.moveTo(-6,-66);c.lineTo(-20,-58);c.stroke();c.strokeStyle=OL;
  for(const [fx,fy,r] of [[-9,-67,4.2],[-16,-62,3.4],[-4,-70,3]]){c.fillStyle=F(hc);for(let i=0;i<5;i++){const a=i*1.2566+t*.4;c.beginPath();c.ellipse(fx+Math.cos(a)*r*.6,fy+Math.sin(a)*r*.6,r*.55,r*.35,a,0,7);c.fill()}c.fillStyle=F('#ffe14d');c.beginPath();c.arc(fx,fy,1.1,0,7);c.fill()}
  c.fillStyle=hc;for(let i=0;i<2;i++){const ph=(t*.5+i*.5)%1;c.globalAlpha=1-ph;c.save();c.translate(-12-ph*26+Math.sin(t*3+i)*4,-66+ph*46);c.rotate(t*4+i);c.beginPath();c.ellipse(0,0,2.4,1.3,0,0,7);c.fill();c.restore()}c.globalAlpha=1;break}
 case 'bonecrown':{c.fillStyle=F('#e8e2d0');c.beginPath();c.moveTo(-14,-62);for(let i=0;i<5;i++){const x=-14+i*7.5;c.lineTo(x+1.5,-62);c.lineTo(x+3.7,-72-(i===2?6:i%2?0:3));c.lineTo(x+6,-62)}c.lineTo(18,-62);c.lineTo(18,-59);c.lineTo(-14,-59);c.closePath();c.fill();c.stroke();
  c.fillStyle=F('#1a1424');for(let i=0;i<4;i++){c.beginPath();c.arc(-9+i*8.5,-60.5,.9,0,7);c.fill()}
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.7+.3*Math.sin(t*4);c.fillStyle=hc;c.beginPath();c.arc(2,-67,2.6,0,7);c.fill();c.globalAlpha=.25;c.beginPath();c.arc(2,-67,6,0,7);c.fill();c.restore();break}
 case 'leafband':{c.fillStyle=F('#2fae86');rr(c,-14,-62,32,3.5,1.6);c.fill();c.stroke();
  for(const [lx,ly,a] of [[16,-62,-.6],[-12,-63,-2.4],[-6,-65,-1.9]]){c.save();c.translate(lx,ly);c.rotate(a+Math.sin(t*4+lx)*.08);c.fillStyle=F(hc);c.beginPath();c.ellipse(0,-6,2.8,7,0,0,7);c.fill();c.stroke();c.strokeStyle=F('#1e7a5e');c.lineWidth=.8;c.beginPath();c.moveTo(0,0);c.lineTo(0,-11);c.stroke();c.restore()}
  c.lineWidth=1.2;c.strokeStyle=OL;for(let i=0;i<2;i++){const w=Math.sin(t*7+i*1.4)*3;c.fillStyle=F(i?'#e8fff8':hc);c.beginPath();c.moveTo(-13,-61+i*2);c.quadraticCurveTo(-24,-62+w+i*3,-34,-56+w*1.4+i*4);c.lineTo(-33,-53+w*1.4+i*4);c.quadraticCurveTo(-23,-58+w+i*3,-13,-58+i*2);c.closePath();c.fill();c.stroke()}break}
 case 'sparks':{c.save();c.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const a=t*3+i*2.1,x=hx+Math.cos(a)*16,y=-72+Math.sin(a)*4;c.fillStyle=hc;c.globalAlpha=.85;c.beginPath();c.arc(x,y,2.4,0,7);c.fill();c.strokeStyle=hc;c.lineWidth=1.2;c.beginPath();c.moveTo(x,y);c.lineTo(x+3,y-5);c.lineTo(x-1,y-6);c.lineTo(x+2,y-11);c.stroke()}c.restore();break}
 case 'runes':{c.save();c.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const a=t*1.6+i*Math.PI/2,x=hx+Math.cos(a)*20,y=-60+Math.sin(a)*5;c.globalAlpha=.55+.35*Math.sin(a);c.strokeStyle=hc;c.lineWidth=1.4;c.strokeRect(x-2.5,y-2.5,5,5)}c.restore();break}
 case 'halo':case 'halo2':{c.save();c.globalCompositeOperation='lighter';c.strokeStyle=hc;c.lineWidth=J.hd==='halo2'?3:2.2;c.globalAlpha=.9;c.beginPath();c.ellipse(hx,-76+Math.sin(t*2)*1.2,12,3.6,0,0,7);c.stroke();if(J.hd==='halo2'){c.globalAlpha=.4;c.lineWidth=6;c.stroke()}c.restore();break}}
 if(lv){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=(lv>=2?.22:.12)+.06*Math.sin(t*4);c.fillStyle=hc;c.beginPath();c.arc(hx,hy,lv>=2?30:26,0,7);c.fill();c.restore()}
 c.restore()}
// khoá chức cho người chơi / chân dung
function myJobKey(){if(S&&!S.job&&JLOOK[S.cls])return S.cls+(S.jobM?'|2':'');if(!S||!S.job||!JLOOK[S.job])return null;const u=(S.jobUp?1:0)+(S.jobM?2:0);return S.job+(u?'|'+u:'')}
var JOBV=null;
const _drawPlayerJL=drawPlayer;drawPlayer=function(c){JOBV=myJobKey();try{return _drawPlayerJL(c)}finally{JOBV=null}};
const _drawPortraitJL=drawPortrait;drawPortrait=function(c,look,size,t,sex,eq){if(eq&&look===S.cls&&JOBV==null){JOBV=myJobKey();try{return _drawPortraitJL(c,look,size,t,sex,eq)}finally{JOBV=null}}return _drawPortraitJL(c,look,size,t,sex,eq)};
// thẻ chức trong cây chuyển chức: vẽ đúng ngoại hình của chức đó
const _jPaintJL=jPaint;jPaint=function(c,k,locked,t,nobg){const kk=k==='up'?S.job:k;JOBV=JLOOK[kk]?kk+(k===S.job&&S.jobUp?'|1':''):'';try{return _jPaintJL(c,kk||k,locked,t,nobg)}finally{JOBV=null}};
// hạt sáng quanh người khi Thăng Hoa / Tinh Thông, tàn lửa cho Chiến Thần
const _drawTeleJL=drawTele;drawTele=function(c){_drawTeleJL(c);const K=myJobKey();if(!K||!P||P.dead||mode==='title'||!G.parts)return;const q=jlKey(K),J=JLOOK[q[0]];
 const ch=(q[1]>=2?.3:q[1]?.16:0)+(J.bk==='embers'||J.bk==='dwings'?.2:0);if(Math.random()<ch*(typeof PQ!=='undefined'&&PQ>=1?.5:1))part({x:P.x+rand(-18,18),y:P.y+rand(-4,4),z:-rand(10,70),vz:-rand(30,70),d:rand(.5,.9),s:rand(1.6,3),col:J.hc,add:1})};
