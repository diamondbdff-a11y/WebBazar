/* Wallet add-on: store.js-এর পরে লোড হয়; header/banner/card অপরিবর্তিত থাকে */
(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
#wal .sheet.wdash{width:min(820px,96vw);max-width:none;display:grid;grid-template-columns:180px 1fr;gap:6px 18px;align-content:start;box-shadow:0 0 34px #2f7bff66}
.wdash>h2,.wdash>.x~h2{grid-column:1/-1}
.wnav{display:grid;gap:6px;align-content:start}
.wnav button{text-align:left;padding:10px 12px;border-radius:10px;border:1px solid #2f7bff55;background:#0a1a4f;color:#fff;font:inherit;cursor:pointer;transition:.2s}
.wdash .tabs{display:none}.wnav button.on{border-color:#ffc61a;background:#13307f;color:#ffc61a}@media(max-width:640px){.wnav button{padding:8px 10px;font-size:.88rem}}
.wnav button:hover,.wnav button:focus-visible{border-color:#ffc61a;box-shadow:0 0 14px #ffc61a88}
#wMain .wal{animation:wg 2.4s ease-in-out infinite alternate}
@keyframes wg{to{box-shadow:0 0 28px #ffc61a77}}
.mob #wal .sheet.wdash{grid-template-columns:1fr}.mob .wnav{grid-template-columns:1fr 1fr}
@media(max-width:640px){#wal .sheet.wdash{grid-template-columns:1fr}.wnav{grid-template-columns:1fr 1fr}}
@media(prefers-reduced-motion:reduce){#wMain .wal{animation:none}}
</style>`);
const sheet=$('#wal .sheet'),nav=document.createElement('nav');nav.className='wnav';
nav.innerHTML=[['add','Add Money'],['hist','লেনদেনের ইতিহাস'],['wd','উইথড্র'],['files','আমার ফাইল'],['ord','আমার অর্ডার'],['prof','প্রোফাইল'],['pw','পাসওয়ার্ড পরিবর্তন'],['sup','সাপোর্ট'],['out','লগআউট']].map(([k,n])=>`<button type="button" data-w="${k}">${n}</button>`).join('');
sheet.insertBefore(nav,$('#wLogin'));
nav.onclick=e=>{const k=e.target.dataset.w;if(!k)return;
 if(['add','hist','wd','files'].includes(k))setTab(k);
 else if(k==='ord'||k==='prof'){closeAll();profileView();openM('#prof')}
 else if(k==='pw')window.open('https://myaccount.google.com/security','_blank','noopener');
 else if(k==='sup'){closeAll();openTk()}
 else $('#wOut').click()};
const st0=setTab;setTab=function(t){st0(t);$$('.wnav button').forEach(b=>b.classList.toggle('on',b.dataset.w===t))};
const kind=r=>r.amt<0?(r.note.startsWith('উইথড্র')?'উইথড্র':r.note.startsWith('কেনা')?'প্রোডাক্ট কেনা':'কর্তন'):r.note.startsWith('রিফান্ড')?'রিফান্ড':r.note.startsWith('Add Fund')?'টপআপ':'বোনাস';
const row=(title,sub,amt,st,cls)=>`<div><span>${esc(title)}<br><small class="muted">${sub}</small></span><span style="display:grid;justify-items:end;gap:4px"><b class="${amt>0?'pl':'mi'}">${amt>0?'+':'−'}${tk(Math.abs(amt))}</b><span class="st ${cls}">${st}</span></span></div>`;
const view=walletView;
walletView=function(){view();nav.hidden=!DB.u;sheet.classList.toggle('wdash',!!DB.u);if(!DB.u)return;
 sheet.querySelector('h2').style.gridColumn='1/-1';
 const fund=DB.d.funds.filter(f=>f.uid===DB.u.uid&&f.status!=='approved').map(f=>({t:f.t,h:row('টপআপ · '+METHODS[f.method].n,`TrxID ${esc(f.trx)} · ${fmtT(f.t)}`,f.amt,f.status==='pending'?'যাচাই চলছে':'বাতিল',f.status)}));
 const done=DB.wallet(DB.u.uid).tx.map(r=>({t:r.t,h:row(kind(r)+' — '+r.note,`${esc(r.id||'TX'+r.t.toString(36).toUpperCase())} · ${fmtT(r.t)}`,r.amt,'সফল','done')}));
 const all=[...fund,...done].sort((a,b)=>b.t-a.t);if(all.length)$('#wHist').innerHTML=all.map(x=>x.h).join('');
 const b=S().bonus;let n=$('#wOffer');if(!n){n=document.createElement('p');n.id='wOffer';n.style.color='var(--gold)';$('#wForm').prepend(n)}
 n.textContent=b&&b.pct>0?`অফার: ${tk(b.min)} বা তার বেশি যোগ করলে ${b.pct}% বোনাস`:''};
const sync=syncBuy;
syncBuy=function(){sync();let a=$('#needAdd');if(!a){a=document.createElement('button');a.id='needAdd';a.type='button';a.className='btn ghost block';a.onclick=()=>{closeAll();tab='add';walletView();openM('#wal')};$('#buyGo').before(a)}
 const short=curPrice()-myBal();a.hidden=!(short>0);a.textContent=`ব্যালেন্স ${tk(short)} কম — টাকা যোগ করুন`};
})();
