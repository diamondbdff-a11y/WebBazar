/* Discount Timer control (admin → All Products) */
(()=>{
let deals={},off=0;
const now=()=>Date.now()+off;
fetch(location.pathname,{method:'HEAD',cache:'no-store'}).then(r=>{const t=Date.parse(r.headers.get('date'));if(t)off=t-Date.now()}).catch(()=>{});
const view=V.sites;
V.sites=()=>`<h3>⏱ Discount Timer</h3><div class="wrap"><table><tbody>${DB.d.sites.map(s=>{const d=deals[s.id],on=d&&d.end>now();return`<tr><td>${esc(s.name)}</td><td>${tk(s.price)}</td><td>${on?`চালু: ${tk(d.price)} · শেষ ${fmtT(d.end)}`:'বন্ধ'}</td><td><button class="btn gold sm" data-deal="${esc(s.id)}">সেট করুন</button></td></tr>`}).join('')}</tbody></table></div>`+view();
function open(id){const s=DB.d.sites.find(x=>x.id===id),d=deals[id],on=d&&d.end>now(),{f,db}=DB.fs,ref=f.doc(db,'deals',id);
 modal('Discount: '+s.name,`<label>Original Price<input name="o" type="number" min="2" required value="${+s.price}"></label><label>Discount %<input name="p" type="number" min="1" max="99" value="${on?Math.round((1-d.price/s.price)*100):''}"></label><label>Discount Price<input name="d" type="number" min="1" required value="${on?d.price:''}"></label><label>কত ঘণ্টা চলবে (যেমন 2, 6, 24)${on?' — খালি রাখলে আগের টাইমার চলবে':''}<input name="h" type="number" min="0.1" step="any" ${on?'':'required'}></label><button class="btn gold">Start / Update</button>${on?'<button class="btn ghost" type="button" id="dEnd">End Discount</button>':''}`,async m=>{
  const o=+m.o.value,p=+m.d.value,h=+m.h.value;if(!(p>=1&&p<o))return DB.toast('Discount Price মূল দামের চেয়ে কম হতে হবে');
  try{const b=f.writeBatch(db);b.update(f.doc(db,'sites',id),{price:o,oldPrice:0});b.set(ref,{price:p,start:h?now():d.start,end:h?now()+h*3600000:d.end});shut();await b.commit();DB.toast('Discount চালু হয়েছে')}catch(e){console.error(e);DB.toast('সেভ হয়নি: '+(e.code||e.message))}});
 const q=n=>$(`#mf [name="${n}"]`);
 q('p').oninput=()=>q('d').value=Math.round(q('o').value*(1-q('p').value/100));
 q('d').oninput=q('o').oninput=()=>q('p').value=q('d').value?Math.round((1-q('d').value/q('o').value)*100):'';
 const x=$('#dEnd');if(x)x.onclick=async()=>{shut();try{await f.deleteDoc(ref);DB.toast('Discount বন্ধ হয়েছে')}catch(e){DB.toast('বন্ধ হয়নি: '+(e.code||e.message))}}}
/* Edit/Add Product ফর্মের ভেতরে টাইমার */
const isOn=d=>d&&d.end>now();
for(const k of ['sAdd','sEdit']){const old=A[k];A[k]=id=>{old(id);const f=$('#mf'),d=deals[id],on=isOn(d),s=DB.d.sites.find(x=>x.id===id);
 $('#mf .acts').insertAdjacentHTML('beforebegin',`<label style="grid-column:1/-1">⏱ টাইমার কত ঘণ্টা (যেমন 2, 6, 24)${on?' — চালু আছে, শেষ '+fmtT(d.end):' — খালি রাখলে টাইমার নেই'}<input name="dh" type="number" min="0.1" step="any"></label>${on?'<label style="grid-column:1/-1"><span><input type="checkbox" name="doff" style="width:auto"> টাইমার বন্ধ করুন</span></label>':''}`);
 if(on){f.price.value=d.price;f.oldPrice.value=s.price}}}
window.dealSave=async(o,f)=>{const h=+f.dh.value||0,d=deals[o.id],on=isOn(d),{f:F,db}=DB.fs,ref=F.doc(db,'deals',o.id),full=()=>{if(o.oldPrice>o.price){o.price=o.oldPrice;o.oldPrice=0}};
 try{if(f.doff&&f.doff.checked){await F.deleteDoc(ref);full();return true}
  if(!h&&!on)return true;
  if(!(o.price>=1&&o.oldPrice>o.price)){DB.toast('টাইমারের জন্য আসল দাম অফার দামের চেয়ে বেশি হতে হবে');return false}
  await F.setDoc(ref,{price:o.price,start:h?now():d.start,end:h?now()+h*3600000:d.end});full();return true}
 catch(e){console.error(e);DB.toast('টাইমার সেভ হয়নি: '+(e.code||e.message)+' — নতুন Firestore Rules Publish করেছেন?');return false}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-deal]');if(b)open(b.dataset.deal)});
DB.ready.then(()=>{if(!DB.fs)return;const{f,db}=DB.fs;f.onSnapshot(f.collection(db,'deals'),s=>{deals={};s.docs.forEach(d=>deals[d.id]=d.data());if(unlocked)draw()},console.error)});
})();
