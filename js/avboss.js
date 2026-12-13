'use strict';
// ================= NHÀ THÁM HIỂM VÀO HANG ĐÁNH TRÙM CÙNG NGƯỜI CHƠI =================
// Khi người chơi khiêu chiến trùm, những nhà thám hiểm đang ở cùng vùng tự quyết có vào phụ không:
//   · Đang muốn "Săn trùm", hiệp sĩ, người thích lao vào trùm → gần như luôn vào; người khác tuỳ hứng (đổi theo từng lượt 10 phút).
//   · Kém trùm quá 3 cấp, đang gục / máu thấp, đang rời vùng, đang "Thư giãn" → không vào (và nói lý do).
//   · Tổng cả nhóm tối đa 4 (người chơi thật + tổ đội + người tới phụ).
// Người tới phụ đánh trùm bằng chỉ số thật (đi qua dmgFoe như đồng đội: trùm bị choáng, đổi pha, rơi đồ bình thường),
// đứng đúng tầm theo nghề, và ăn đòn trùm nếu đứng gần lúc trùm ra đòn. Máu trùm tính thêm 0,6 người mỗi người tới phụ.
// Trùm chết hoặc trận kết thúc → họ chúc mừng rồi quay về chỗ farm.
const AVB={help:[]};
function avbWho(f){const t=avNow(),F=FOES[f.type],out=[],why=[];if(!G||!G.av)return{out,why};
 const mates=typeof mpMatesHere==='function'?mpMatesHere().length:0;let room=4-1-mates-avParty.length;
 const L=G.av.filter(o=>!avParty.includes(o.id)&&AVM[o.id]&&!o.leaving&&!o.gone&&!(o.down>0)&&o.st!=='off');
 L.sort((a,b)=>avH(a.id,'bo',f.type)-avH(b.id,'bo',f.type));
 for(const o of L){if(room<=0)break;const a=AVM[o.id],q=(typeof AVP!=='undefined'&&AVP[o.id])||{},m=avM(o.id),g=o.goal||'cay';
  if(F.lv&&m.lv<F.lv-3){why.push([o,'Trùm Lv'+F.lv+' mạnh quá, tui mới Lv'+m.lv+' à…']);continue}
  if((o.hp??100)<40){why.push([o,'Tui đang yếu máu, lần sau nha!']);continue}
  if(g==='nghi'){why.push([o,'Tui đang nghỉ xả hơi, bồ đánh vui nha!']);continue}
  const want=g==='trum'||q.lvA||a.c==='knight'?.95:g==='an'?.25:g==='giao'?.8:.62;
  if(avH(o.id,'bj',f.type,Math.floor(t/600))<want){out.push(o);room--}else why.push([o,'Tui đang bận farm, bồ cố lên!'])}
 return{out,why}}
// máu trùm tính thêm người tới phụ
if(typeof balGroupN==='function'){const _n=balGroupN;balGroupN=function(){return Math.min(BAL.partyFree,_n()+AVB.help.length*.6)}}
{const _s=startBoss;startBoss=function(f){const idle=f&&f.mode==='idle'&&FOES[f.type]&&FOES[f.type].boss&&!f.hb&&!(G&&G.inst);let pick=null;
 if(idle){pick=avbWho(f);AVB.help=pick.out}
 const r=_s.apply(this,arguments);
 if(idle){if(f.mode==='idle'){AVB.help=[]}else{AVB.boss=f;
   for(const o of AVB.help){o.bh=f;o.vtg=null;o.bhT=G.t;const q=AVP&&AVP[o.id];avSay(o,avPick(['Để tui phụ một tay!','Trùm hả? Chờ tui với!','Đánh trùm mà không rủ tui à!','Tui tới liền nè!'].concat(q&&q.rival?[q.rival]:[])),1)}
   for(const [o,w] of pick.why.slice(0,2))if(Math.abs(o.x-P.x)<W*1.2)avSay(o,w,1);
   if(AVB.help.length)ui.sys('<b style="color:#8fe3a8">Có người tới phụ!</b>',AVB.help.map(o=>AVM[o.id].n).join(', ')+' vào hang đánh trùm cùng bạn.','new')}}
 return r}}
// trận kết thúc → về lại chỗ farm
function avbEnd(win){for(const o of AVB.help){if(!o.bh)continue;o.bh=null;o.vtg=null;if(!(o.down>0))avSay(o,win?avPick(['Ngon lành! Hạ được rồi!','GG! Lần sau rủ tui nữa nha!','Đồ rớt có gì xịn không bồ?']):avPick(['Thua rồi… lần sau phục thù!','Trùm gắt quá, về luyện thêm thôi.']),1);
  if(win){const m=avM(o.id);if(m){m.boss=(m.boss||0)+1;m.aff=Math.min(10,(m.aff||0)+1)}if(typeof AVSRV!=='undefined')AVSRV.pb[o.id]=(AVSRV.pb[o.id]||0)+1}}
 AVB.help=[];AVB.boss=null}
{const _k=bossKilled;bossKilled=function(f){const r=_k.apply(this,arguments);try{if(AVB.boss===f)avbEnd(1)}catch(e){}return r}}
// ---- điều khiển người tới phụ ----
{const _so=avfSolo;avfSolo=function(o,dt,k){const f=o.bh;
 if(!f)return _so(o,dt,k);
 if(f.dead||!G.arena||G.boss!==f||P.dead){if(!f.dead&&AVB.boss===f)avbEnd(0);else{o.bh=null}return _so(o,dt,k)}
 if(typeof avfNetOn==='function'&&avfNetOn(o)){avfApply(o,dt);return}
 const a=AVM[o.id];
 if(o.down>0){o.down-=dt;o.mv=0;o.x=o.px+o.ox;o.y=o.py+o.oy;if(o.down<=0){o.hp=40;avSay(o,'Dậy rồi, đánh tiếp!',1)}return}
 // máu: uống bình như người chơi
 o.potT=(o.potT||0)-dt;if(o.hp<(o.potH||35)&&o.potT<=0){o.potT=rand(14,20);o.hp=Math.min(100,o.hp+45);if(Math.abs(o.x-P.x)<W)num(o.x,o.y-96,'+45%','heal')}
 // đứng đúng tầm theo nghề, né ra khi trùm đang lao tới
 const rng=a.c==='archer'?300:a.c==='mage'||a.c==='cleric'?250:f.r*.6+58;const side=o.bside||(o.bside=(avH(o.id,'bs')<.5?-1:1));
 let tx=f.x+side*rng,ty=f.y+((o.seed|0)%3-1)*22;if(f.mode==='charge')ty=f.y+(o.y>f.y?90:-90);
 tx=clamp(tx,ARENA[0]+40,ARENA[1]-40);ty=clamp(ty,TOP+8,BOT-8);
 const gx=tx-o.px,gy=ty-o.py,ex=gx-o.ox,ey=gy-o.oy,l=Math.hypot(ex,ey);
 if(l>14){const sp=l>900?560:l>400?380:250,s=Math.min(l,sp*dt);o.ox+=ex/l*s;o.oy+=ey/l*s;if(Math.abs(ex)>2)o.face=Math.sign(ex)}
 o.x=o.px+o.ox;o.y=clamp(o.py+o.oy,TOP+8,BOT-8);
 // đánh trùm bằng chỉ số thật, qua dmgFoe (như đồng đội)
 o.acd3=(o.acd3??.5)-dt;o.scd3=(o.scd3??rand(3,6))-dt;
 if(Dd(f,o)<rng+60&&o.acd3<=0&&f.mode!=='intro'){o.acd3=rand(.85,1.2);o.face=Math.sign(f.x-o.x)||o.face;o.atk={p0:0,t0:G.t,st:(o.ast=(o.ast||0)+1)%3};o.aseq=((o.aseq||0)+1)%1000;
  let mul=1;if(o.scd3<=0&&a.c!=='cleric'){o.scd3=rand(6,9);mul=2;try{avFx(o,f)}catch(e){}}
  // mục sư: hồi máu cho người chơi thay vì đánh mạnh
  if(a.c==='cleric'&&P.hp<D.hp*.7&&o.scd3<=0){o.scd3=rand(7,10);const h=Math.round(D.hp*.12);P.hp=Math.min(D.hp,P.hp+h);num(P.x,P.y-96,'+'+h,'heal');sparkRise(P.x,P.y,'#9effc0',10);avSay(o,'Hồi máu nè!')}
  const d=typeof avDerO==='function'?avDerO(o):null;
  if(d&&(typeof avfCanHit!=='function'||avfCanHit(f))){const cr=Math.random()<d.crit,raw=Math.max(1,Math.round(d.atk*(.95+Math.random()*.15)*mul*(cr?1.6:1)));
   G.petAct=1;try{dmgFoe(f,0,{raw,dot:1,pet:1,av:1})}catch(e){}finally{G.petAct=0}if(Math.abs(f.x-P.x)<W)sparks(f.x,f.y-50,CLASSES[a.c].col||'#fff',5)}}
 // trúng đòn trùm khi đứng gần lúc trùm ra đòn / lao tới
 const F=FOES[f.type],hit=(f.atkT>0&&!f._avbA)||(f.mode==='charge'&&f.cwind<=0&&Dd(f,o)<f.r+40);
 if(f.atkT>0&&!f._avbA){f._avbA=1;f._avbHit=new Set()}if(!(f.atkT>0))f._avbA=0;
 if(hit&&Dd(f,o)<(f.mode==='charge'?f.r+40:170)&&!(f._avbHit&&f._avbHit.has(o.id))){(f._avbHit=f._avbHit||new Set()).add(o.id);
  let dm=(F.dmg||30)*(typeof bossDmgMul==='function'?bossDmgMul(f.type):1)*(f.enraged?1.3:1)*rand(.7,1);
  const dd=typeof avDerO==='function'?avDerO(o):null;if(dd){const pct=clamp(dm*(1-dd.def)/dd.hp*100,6,45);o.hp=Math.max(0,o.hp-pct);o.hurtT=G.t;if(Math.abs(o.x-P.x)<W)num(o.x,o.y-86,Math.round(dm*(1-dd.def)),'hurt');
   if(o.hp<=0){o.hp=0;o.down=10;o.atk=null;avSay(o,avPick(AVL.down),1)}}}
 if(f.mode!=='charge'&&f._avbHit&&!(f.atkT>0))f._avbHit.clear()}}
// báo trùm họ cùng hạ lên máy chủ (nếu đã chạy hd-setup-5-npc.sql)
if(typeof AVSRV!=='undefined'){AVSRV.pb={};setInterval(async()=>{try{if(AVSRV.ok!==true||typeof clUser==='undefined'||!clUser)return;const c=await avSrvSb();if(!c)return;
 for(const id of Object.keys(AVSRV.pb)){let n=AVSRV.pb[id];delete AVSRV.pb[id];while(n-->0){const{error}=await c.rpc('hd_av_kill',{p_id:id,p_n:1,p_boss:1});if(error)break}}}catch(e){}},30000)}
