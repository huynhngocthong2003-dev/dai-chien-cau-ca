'use strict';
// ================= TÊN VẬT PHẨM HIỆN THOÁNG QUA KHI ĐỔI Ô CẦM TRÊN TAY =================
const HNM={k:null,t:0,el:null};
{const f=hudU;hudU=function(){f();try{if(mode!=='play'||!S)return;const s=S.inv[S.sel],k=S.sel+'|'+(s?s.id:'');if(k===HNM.k)return;const first=HNM.k===null;HNM.k=k;if(first)return;
 const hot=document.getElementById('hot');if(!hot)return;if(!HNM.el){HNM.el=document.createElement('div');HNM.el.id='hname';document.getElementById('hud').appendChild(HNM.el)}
 const I=s&&ITEMS[s.id];if(!I){HNM.el.classList.remove('on');return}
 HNM.el.textContent=I.n+(s.n>1?' ×'+s.n:'');const r=hot.getBoundingClientRect();HNM.el.style.bottom=(innerHeight-r.top+4)+'px';
 HNM.el.classList.remove('on');void HNM.el.offsetWidth;HNM.el.classList.add('on');clearTimeout(HNM.t);HNM.t=setTimeout(()=>HNM.el.classList.remove('on'),1300)}catch(e){}}}
document.head.insertAdjacentHTML('beforeend',`<style>
#hname{position:absolute;left:50%;transform:translate(-50%,4px);background:#3a1e0ce0;color:#fff4d8;font-weight:800;font-size:13px;padding:3px 12px;border:1px solid #1a0c04;border-radius:3px;pointer-events:none;opacity:0;transition:opacity .25s,transform .25s;white-space:nowrap;z-index:6}
#hname.on{opacity:1;transform:translate(-50%,0)}
</style>`);
