/* Discount countdown (store). দাম সার্ভারে firestore rules যাচাই করে */
(()=>{
let deals={},off=0,state='';
const now=()=>Date.now()+off;
const live=s=>{const d=deals[s.id];return d&&now()>=d.start&&now()<d.end&&d.price<s._p?d:null};
function price(){for(const s of DB.d.sites){if(!('_p' in s)){s._p=s.price;s._o=s.oldPrice}const d=live(s);s.price=d?d.price:s._p;s.oldPrice=d?s._p:s._o}}
const left=ms=>{const t=Math.max(0,Math.floor(ms/1000)),d=Math.floor(t/86400),p=n=>String(n).padStart(2,'0');return(d?d+'d ':'')+p(Math.floor(t/3600)%24)+':'+p(Math.floor(t/60)%60)+':'+p(t%60)};
function badges(){for(const b of $$('#grid [data-buy]')){const s=DB.d.sites.find(x=>x.id===b.dataset.buy),d=s&&live(s),im=b.closest('.card').querySelector('.im');let e=im.querySelector('.dl');
 if(!d){e&&e.remove();continue}
 const o=im.querySelector('.off');if(o)o.style.display='none';
 if(!e){e=document.createElement('div');e.className='dl';e.innerHTML='<div><b></b><span></span></div><em>LIMITED TIME OFFER!</em>';im.append(e)}
 e.querySelector('b').textContent=pct(s)+'% OFF';e.querySelector('span').textContent='⏱ '+left(d.end-now())}}
const base=render;
render=function(){price();base();badges()};
function tick(){const k=DB.d.sites.map(s=>'_p' in s&&live(s)?s.id+':'+live(s).price:'').join();
 if(k!==state){state=k;render();
  if(cur){cur=DB.d.sites.find(s=>s.id===cur.id)||cur;if($('#buy').classList.contains('show')){cpn=null;$('#cpMsg').textContent='';buyInfo();syncBuy()}}}
 else badges()}
document.head.insertAdjacentHTML('beforeend',`<style>.dl{position:absolute;top:0;left:0;right:0;z-index:2;padding:3px;text-align:center;color:#fff;font:800 .62rem Sora,sans-serif;pointer-events:none}
.dl div{display:flex;justify-content:space-between;gap:2px;white-space:nowrap}.dl b,.dl span,.dl em{background:linear-gradient(180deg,#f43f5e,#a1081f);border-radius:6px;padding:2px 5px;box-shadow:0 0 10px #f43f5eaa}
.dl em{display:inline-block;margin:2px 0 0 auto;float:right;color:#ffe27a;font-size:.55rem}</style>`);
fetch(location.pathname,{method:'HEAD',cache:'no-store'}).then(r=>{const t=Date.parse(r.headers.get('date'));if(t)off=t-Date.now()}).catch(()=>{});
DB.ready.then(()=>{if(!DB.fs)return;const{f,db}=DB.fs;f.onSnapshot(f.collection(db,'deals'),s=>{deals={};s.docs.forEach(d=>deals[d.id]=d.data());tick();render()},console.error)});
setInterval(tick,1000);render();
})();
