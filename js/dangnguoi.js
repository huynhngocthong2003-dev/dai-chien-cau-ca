'use strict';
// ================= NHIỀU DÁNG NGƯỜI: thêm chi tiết ngoại hình cho người qua đường =================
// cap (màu mũ lưỡi trai), glass, must (ria), bald (hói), pony (đuôi ngựa), apron (màu tạp dề), stripe (áo sọc),
// skirt (màu váy), scarf (khăn rằn), bag (màu túi đeo chéo), towel (khăn vắt vai). kid: trẻ con (có sẵn).
{const f=personRaw;personRaw=function(L,dir,fr,act){const c=f(L,dir,fr,act);
 if(!L||!(L.cap||L.glass||L.must||L.bald||L.pony||L.apron||L.stripe||L.skirt||L.scarf||L.bag||L.towel)||L.out)return c;
 const x=c.getContext('2d'),side=dir>=2,front=dir===0,back=dir===1,hd=shade(L.hair,-.35),sk=L.skin;
 if(L.skirt){const s=L.skirt;if(side){P(x,5,21,8,4,s);P(x,5,21,8,1,shade(s,.2))}else{P(x,3,21,12,4,s);P(x,3,21,12,1,shade(s,.2));P(x,3,24,12,1,shade(s,-.25))}}
 if(L.stripe){for(const y of[15,17,19])P(x,4,y,10,1,'#f4f4f4');if(front){P(x,7,14,4,1,'#2a4a8a')}}
 if(L.apron){const a=L.apron;if(front){P(x,5,15,8,8,a);P(x,5,15,8,1,shade(a,.2));P(x,6,14,1,1,a);P(x,11,14,1,1,a)}else if(side)P(x,4,15,3,7,a);else P(x,4,18,10,1,a)}
 if(L.scarf){P(x,4,13,10,2,'#2a2a2a');for(let i=0;i<5;i++)px(x,5+i*2,13+(i%2),'#e8e8e8');if(front)P(x,10,15,2,3,'#2a2a2a')}
 if(L.towel&&!back){const X=side?9:12;P(x,X,13,3,6,'#f4f4f4');P(x,X,13,1,6,'#d8d8d8')}
 if(L.bag){const b=L.bag;if(front){for(let i=0;i<7;i++)P(x,5+i,14+i,1,1,shade(b,-.2));P(x,10,20,4,3,b);P(x,10,20,4,1,shade(b,.25))}else if(side){P(x,5,19,4,3,b)}else for(let i=0;i<7;i++)P(x,12-i,14+i,1,1,shade(b,-.2))}
 if(L.bald){if(back)P(x,4,0,10,4,shade(sk,.05));else P(x,4,0,10,3,shade(sk,.05));P(x,5,0,4,1,shade(sk,.2))}
 if(L.pony){if(back){P(x,7,5,4,8,L.hair);P(x,7,5,4,1,'#c83a4a')}else if(side){P(x,14,4,3,7,L.hair);P(x,14,4,3,1,'#c83a4a')}else{P(x,15,4,2,5,hd)}}
 if(L.cap){const k=L.cap,kd=shade(k,-.3);if(back){P(x,2,0,14,5,k);P(x,2,4,14,1,kd)}else if(side){P(x,3,0,13,4,k);P(x,3,3,13,1,kd);P(x,0,4,6,1,kd)}else{P(x,2,0,14,4,k);P(x,2,0,14,1,shade(k,.25));P(x,3,4,12,2,kd)}}
 if(L.glass){if(front){P(x,4,7,4,1,'#1a1a1a');P(x,10,7,4,1,'#1a1a1a');P(x,4,10,4,1,'#1a1a1a');P(x,10,10,4,1,'#1a1a1a');P(x,4,7,1,4,'#1a1a1a');P(x,7,7,1,4,'#1a1a1a');P(x,10,7,1,4,'#1a1a1a');P(x,13,7,1,4,'#1a1a1a');P(x,8,8,2,1,'#1a1a1a')}else if(side){P(x,2,7,5,1,'#1a1a1a');P(x,2,10,5,1,'#1a1a1a');P(x,2,7,1,4,'#1a1a1a');P(x,6,7,1,4,'#1a1a1a');P(x,7,8,6,1,'#1a1a1a')}}
 if(L.must&&!back){if(front)P(x,6,10,6,1,hd);else P(x,2,10,4,1,hd)}
 return c}}
// ---- phối dáng người
const DN_HAIR=['#1a1410','#2a1a12','#4a2a1a','#6a4a2a','#8a5a3a','#3a2a2a'],DN_OLD=['#d8d0c0','#b8b0a8','#e8e4dc'],DN_SKIN=['#f0c8a0','#e8b896','#c89068','#b8845a','#8a5a3a','#f4d4b4'];
const DN_COL=['#c83a3a','#3a6ac8','#3a9a5a','#e8a030','#8a4ac8','#2a8a9a','#e86a8a','#5a5a5a','#f0f0f0','#c8b060'];
function dnStyle(L,job,r){const n=(job||'').toLowerCase(),pick=a=>a[r()*a.length|0];const isF=!!L.long||/cô |bà |chị |cô$|^cô|^bà|^chị/.test(n);
 if(isF){L.long=1;const v=r();if(v<.25){L.pony=1;L.long=0}else if(v<.4){L.bun=1;L.long=0}}
 if(/cảnh sát/.test(n)){L.cap='#2a3a6a';L.hat=0}
 else if(/đầu bếp/.test(n)){L.cap='#f4f4f4';L.apron='#f4f4f4'}
 else if(/thủy thủ/.test(n)){L.stripe=1;L.cap='#f4f4f4';L.shirt='#2a4a8a'}
 else if(/thuyền trưởng/.test(n)){L.cap='#1a2a4a';L.beard=1;L.hair=pick(DN_OLD);L.hat=0}
 else if(/ông|bác/.test(n)){L.hair=pick(DN_OLD);if(r()<.5)L.bald=1;if(r()<.6)L.must=1;if(r()<.4)L.glass=1}
 else if(/bà /.test(n)||n.startsWith('bà')){L.hair=pick(DN_OLD);L.bun=1;L.long=0;L.pony=0}
 else if(/cô giáo|kỹ sư|thư ký|ngân hàng/.test(n)){if(r()<.7)L.glass=1;if(isF)L.skirt=pick(['#2a2a3a','#5a3a5a','#3a4a6a'])}
 else if(/sinh viên|du khách|giao báo|bán báo/.test(n)){L.bag=pick(DN_COL);if(r()<.6)L.cap=pick(DN_COL);if(r()<.3)L.glass=1}
 else if(/ngư dân|vá lưới|người câu/.test(n)){if(r()<.5)L.scarf=1;else L.hat=1}
 else if(/khuân vác|thợ/.test(n)){L.towel=1;if(r()<.4)L.cap=pick(['#e8c030','#c85a2a'])}
 else if(/bán cá|bán bánh|bán nước|bán vé/.test(n)){L.apron=pick(['#4a7aa8','#c84a4a','#5a9a4a']);if(r()<.4)L.hat=1}
 else{if(r()<.25)L.cap=pick(DN_COL);if(r()<.2)L.glass=1;if(r()<.2)L.bag=pick(DN_COL);if(!isF&&r()<.15)L.must=1;if(isF&&r()<.3)L.skirt=pick(DN_COL)}
 if(L.hat&&L.cap)L.hat=0;return L}
// ---- áp vào người đi phố và người ở Cảng
const DN_KIDS=[['Bé Na','#e86a8a','Anh chơi đuổi bắt với em không?'],['Thằng Tèo','#e8a030','Em đi lượm vỏ ốc ngoài bãi.'],['Bé Bông','#8a4ac8','Mẹ em bán cá trong chợ đó.'],['Cu Tí','#3a9a5a','Lớn lên em làm thuyền trưởng!']];
{const f=phoNpcInit;phoNpcInit=function(){const had=G.phoN&&G.phoN.length;f();if(had||!G.phoN)return;const r=rng(4242);
 for(const q of G.phoN){q.look.skin=DN_SKIN[r()*DN_SKIN.length|0];q.look.hair=DN_HAIR[r()*DN_HAIR.length|0];dnStyle(q.look,q.job[0],r)}}}
{const f=cgNpcInit;cgNpcInit=function(){const was=G.cgN;f();if(!G.cgN||G.cgN===was||G.cgN.dn)return;const r=rng(5353),m=G.maps.cang;
 for(const q of G.cgN){q.look.skin=DN_SKIN[r()*DN_SKIN.length|0];if(!q.fix)q.look.hair=DN_HAIR[r()*DN_HAIR.length|0];dnStyle(q.look,q.job[0],r)}
 DN_KIDS.forEach((k,i)=>{const p=m.road[r()*m.road.length|0];G.cgN.push({i:200+i,x:p[0]+.5,y:p[1]+.6,dir:0,walk:0,path:null,t:r()*3,job:[k[0],k[1],k[2]],kid:1,
  look:{skin:DN_SKIN[r()*DN_SKIN.length|0],hair:DN_HAIR[r()*3|0],shirt:k[1],pants:['#3a4a6a','#c8b060','#2a2a3a'][i%3],kid:1,long:i%2?0:1,pony:i===2?1:0,cap:i===3?'#c83a3a':0},say:'',sayT:0})});
 G.cgN.dn=1}}
