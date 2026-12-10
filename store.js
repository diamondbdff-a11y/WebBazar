let cat='সব',cur=null,buyM='bkash',addM='bkash',tab='add',pendingBuy=null;
const S=()=>DB.d.set,ME=()=>DB.u?DB.u.uid:'',myBal=()=>DB.u?DB.wallet(DB.u.uid).bal:0;
const bought=id=>DB.d.purchases.some(p=>p.siteId===id);
function init(){$('#brand').textContent=S().name;
 $('#waL').href='https://wa.me/'+S().wa.replace(/\D/g,'');$('#tgL').href='https://t.me/'+S().tg.replace('@','');
 $('#cats').innerHTML=['সব',...CATS].map(c=>`<button data-c="${c}" class="${c===cat?'on':''}">${c==='সব'?'সবগুলো':c}</button>`).join('');
 bal();render()}
const bal=()=>{$('#wBal').textContent=tk(myBal());$('#wBtn .ad').textContent=DB.u?'Add Fund':'লগইন';$('#pBtn').hidden=!DB.u;if(DB.u)$('#pAv').src=DB.u.photo||'logo.svg'};
const ST={pending:'যাচাই চলছে',paid:'পেমেন্ট সম্পন্ন',done:'সম্পন্ন',rejected:'বাতিল'};
function profileView(){if(!DB.u)return;const u=DB.u,o=DB.d.orders.filter(x=>x.uid===u.uid);$('#pfAv').src=u.photo||'logo.svg';$('#pfName').textContent=u.name||'আমার অ্যাকাউন্ট';$('#pfMail').textContent=u.email;$('#pfBal').textContent=tk(myBal());$('#pfCnt').textContent=o.length;
 if(document.activeElement!==$('#pfPhone'))$('#pfPhone').value=localStorage.getItem('wb_phone')||'';
 $('#pfOrders').innerHTML=o.length?o.map(x=>`<div><span>${esc(x.site)}${x.kind==='zip'?' <small class="muted">(ZIP)</small>':''}<br><small class="muted">${fmtT(x.t)} · ${tk(x.price)}</small></span><span class="st ${esc(x.status)}">${ST[x.status]||esc(x.status)}</span></div>`).join(''):'<p class="empty" style="padding:14px">এখনো কোনো অর্ডার নেই।</p>'}
function render(){const q=$('#search').value.trim().toLowerCase();
 const l=DB.d.sites.filter(s=>(cat==='সব'||s.category===cat)&&(s.name+s.desc).toLowerCase().includes(q));
 $('#count').textContent=l.length?l.length+'টি আইটেম':'';$('#empty').hidden=!!l.length;
 $('#grid').innerHTML=l.map(s=>{const zip=s.kind==='zip';
  const btn=zip&&bought(s.id)?`<button class="btn ok" data-open-files>ডাউনলোড করুন</button>`:`<button class="btn gold" data-buy="${s.id}">Buy Now</button>`;
  return`<article class="card"><div class="im">${s.image?`<img src="${esc(s.image)}" alt="${esc(s.name)}" loading="lazy" ${zip?'class="zoom"':''}>`:esc(s.name[0])}</div><div class="body"><span class="tag">${esc(s.category)}${zip?' · ZIP ফাইল':''}</span><h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p>${zip?`<p class="zipn">শুধু প্রিভিউ ছবি দেখানো হয়েছে। ফাইলটি কেনার পর ডাউনলোড করতে পারবেন${s.fileSize?' ('+fmtSz(s.fileSize)+')':''}।</p>`:''}<div class="price">${s.oldPrice>s.price?`<s class="old">${tk(s.oldPrice)}</s> `:''}${tk(s.price)}</div><div class="acts">${!zip&&s.demo?`<a class="btn ghost" target="_blank" rel="noopener" href="${esc(s.demo)}">Live Demo</a>`:''}${btn}</div></div></article>`}).join('')}
const openM=id=>$(id).classList.add('show'),closeAll=()=>$$('.shade').forEach(s=>s.classList.remove('show'));
function pm(el,sel,opts,wallet){el.innerHTML=(wallet?`<label style="--c:#f5c451"><input type="radio" name="pm" value="wallet"><span class="w">ওয়ালেট<br>${tk(myBal())}</span></label>`:'')+Object.entries(METHODS).filter(([k])=>S().pay[k].on).map(([k,m])=>`<label style="--c:${m.c}"><input type="radio" name="pm" value="${k}"><span><img src="${m.img}" alt="${m.n}"></span></label>`).join('');
 const r=$(`input[value="${sel}"]`,el)||$('input',el);if(r){r.checked=true}return r?r.value:''}
function payBox(el,m,amt){if(m==='wallet'||!m){el.innerHTML='';return}const p=S().pay[m];
 el.innerHTML=`<div class="pay-box" style="--c:${METHODS[m].c}">${METHODS[m].n} ${esc(p.type)} নম্বরে <b>${esc(p.num)}</b><ol><li>${METHODS[m].n} অ্যাপ থেকে <b style="font-size:inherit">Send Money</b> করুন${amt?` (${tk(amt)})`:''}</li><li>সফল হলে TrxID কপি করুন</li><li>নিচে নম্বর ও TrxID দিন</li></ol></div>`}
/* ---------- login ---------- */
function needLogin(msg){pendingBuy=msg||null;walletView();openM('#wal')}
function openBuy(id){cur=DB.d.sites.find(s=>s.id===id);if(!cur)return;
 if(!DB.u)return needLogin(id);
 if(cur.kind==='zip'&&bought(id)){DB.toast('এই ফাইল আপনি আগেই কিনেছেন — ডাউনলোড করুন।');return openFiles()}
 $('#buyInfo').textContent=cur.name+' — '+tk(cur.price)+(cur.kind==='zip'?' (ZIP ফাইল)':'');const f=$('#buyForm');f.reset();f.name.value=DB.u.name||'';f.phone.value=localStorage.getItem('wb_phone')||'';
 buyM=pm($('#buyPm'),myBal()>=cur.price?'wallet':buyM,0,true);syncBuy();$('#buyErr').textContent='';openM('#buy')}
function syncBuy(){const w=buyM==='wallet';$('#buyMfs').hidden=w;payBox($('#buyPay'),buyM,cur.price);$('#buyGo').textContent=w?'ওয়ালেট থেকে পরিশোধ করুন':'অর্ডার পাঠান'}
async function submitBuy(e){e.preventDefault();const f=e.target,p=normPhone(f.phone.value),btn=$('#buyGo'),err=m=>($('#buyErr').textContent=m,false);
 if(!DB.u)return err('আগে Google দিয়ে সাইন ইন করুন');
 const name=f.name.value.trim();if(!name)return err('নাম লিখুন');if(!validPhone(p))return err('সঠিক ১১ ডিজিটের নম্বর দিন');
 const zip=cur.kind==='zip';btn.disabled=true;
 try{
  if(buyM==='wallet'){if(myBal()<cur.price)return err('ওয়ালেটে ব্যালেন্স কম। আগে Add Fund করুন।');await DB.walletBuy(cur,name,p)}
  else{const s=normPhone(f.sender.value),x=f.trx.value.trim().toUpperCase();if(!validPhone(s))return err('প্রেরকের সঠিক নম্বর দিন');
   if(!/^[A-Z0-9]{8,12}$/.test(x))return err('TrxID ৮–১২ অক্ষরের হতে হবে');if(await DB.trxTaken(x))return err('এই TrxID আগেই ব্যবহার হয়েছে');
   DB.d.orders.unshift({id:uid(),t:Date.now(),uid:DB.u.uid,email:DB.u.email,siteId:cur.id,site:cur.name,price:cur.price,name,phone:p,method:buyM,sender:s,trx:x,status:'pending',kind:zip?'zip':'site'});DB.save();DB.claim(x)}
  localStorage.setItem('wb_phone',p);bal();render();closeAll();
  if(buyM==='wallet'){DB.toast(zip?'পেমেন্ট সফল! এখন ফাইলটি ডাউনলোড করুন।':'পেমেন্ট সফল! আমরা শীঘ্রই যোগাযোগ করব।');if(zip)openFiles()}
  else DB.toast('অর্ডার জমা হয়েছে। যাচাইয়ের পর '+(zip?'ডাউনলোড চালু হবে।':'কনফার্ম হবে।'))
 }catch(x){console.error(x);err(x.code==='permission-denied'?'পেমেন্ট সম্পন্ন হয়নি (অনুমতি নেই)। আবার চেষ্টা করুন।':(x.message||'কিছু ভুল হয়েছে'))}
 finally{btn.disabled=false}}
/* ---------- wallet ---------- */
function setTab(t){tab=t;$$('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));$('#wForm').hidden=t!=='add';$('#wHist').hidden=t!=='hist';$('#wFiles').hidden=t!=='files'}
function walletView(){const on=!!DB.u;$('#wLogin').hidden=on;$('#wMain').hidden=!on;$('#wLMsg').textContent=pendingBuy?'কেনার জন্য আগে সাইন ইন করুন।':'ওয়ালেট ও কেনাকাটার জন্য Google অ্যাকাউন্ট দিয়ে সাইন ইন করুন।';if(!on)return;
 const w=DB.wallet(DB.u.uid);$('#wName').textContent=DB.u.name||'আমার অ্যাকাউন্ট';$('#wMail').textContent=DB.u.email;$('#wAv').src=DB.u.photo||'logo.svg';$('#wBig').textContent=tk(w.bal);
 addM=pm($('#wPm'),addM,0,false);payBox($('#wPay'),addM);
 const pend=DB.d.funds.filter(f=>f.uid===DB.u.uid&&f.status==='pending').map(f=>({t:f.t,amt:f.amt,note:'যাচাই চলছে ('+METHODS[f.method].n+')',p:1}));
 const rows=[...pend,...w.tx];$('#wHist').innerHTML=rows.length?rows.map(r=>`<div><span>${esc(r.note)}<br><small class="muted">${fmtT(r.t)}</small></span><b class="${r.p?'':r.amt>0?'pl':'mi'}">${r.p?'':r.amt>0?'+':'−'}${tk(Math.abs(r.amt))}</b></div>`).join(''):'<p class="empty" style="padding:14px">এখনো কোনো লেনদেন নেই।</p>';
 const waiting=DB.d.orders.filter(o=>o.uid===DB.u.uid&&o.kind==='zip'&&o.status==='pending'),
  files=[...DB.d.purchases.map(p=>`<div><span>${esc(p.site)}<br><small class="muted">${esc(p.fileName||'ZIP ফাইল')} · ${fmtT(p.t)}</small></span><button class="btn gold sm" data-dl="${esc(p.siteId)}">ডাউনলোড</button></div>`),
   ...waiting.map(o=>`<div><span>${esc(o.site)}<br><small class="muted">${fmtT(o.t)}</small></span><span class="st pending">যাচাই চলছে</span></div>`)];
 $('#wFiles').innerHTML=files.length?files.join(''):'<p class="empty" style="padding:14px">এখনো কোনো ZIP ফাইল কেনেননি।</p>';
 setTab(tab)}
function openFiles(){tab='files';walletView();openM('#wal')}
async function submitFund(e){e.preventDefault();const f=e.target,a=+f.amt.value,s=normPhone(f.sender.value),x=f.trx.value.trim().toUpperCase(),err=m=>($('#wErr').textContent=m,false);
 if(!DB.u)return err('আগে সাইন ইন করুন');
 if(!(a>=S().minFund))return err('সর্বনিম্ন '+tk(S().minFund)+' যোগ করা যায়');if(!validPhone(s))return err('প্রেরকের সঠিক নম্বর দিন');
 if(!/^[A-Z0-9]{8,12}$/.test(x))return err('TrxID ৮–১২ অক্ষরের হতে হবে');if(await DB.trxTaken(x))return err('এই TrxID আগেই ব্যবহার হয়েছে');
 DB.d.funds.unshift({id:uid(),t:Date.now(),uid:DB.u.uid,email:DB.u.email,name:DB.u.name,phone:s,amt:a,method:addM,sender:s,trx:x,status:'pending'});DB.save();DB.claim(x);f.reset();$('#wErr').textContent='';
 DB.toast('রিকোয়েস্ট জমা হয়েছে। যাচাই হলেই ব্যালেন্সে যোগ হবে।');tab='hist';walletView()}
async function download(btn){const id=btn.dataset.dl,t=btn.textContent;btn.disabled=true;btn.textContent='অপেক্ষা করুন…';
 try{const url=await DB.fileUrl(id),a=document.createElement('a');a.href=url;a.rel='noopener';document.body.appendChild(a);a.click();a.remove()}
 catch(x){console.error(x);DB.toast(x.code==='permission-denied'||x.code==='storage/unauthorized'?'ডাউনলোডের অনুমতি নেই।':(x.message||'ডাউনলোড হয়নি'))}
 finally{btn.disabled=false;btn.textContent=t}}
document.addEventListener('click',e=>{const t=e.target;
 if(t.matches('[data-c]')){cat=t.dataset.c;$$('#cats button').forEach(b=>b.classList.toggle('on',b===t));render()}
 if(t.matches('[data-buy]'))openBuy(t.dataset.buy);
 if(t.matches('[data-open-files]'))openFiles();
 if(t.matches('[data-dl]'))download(t);
 if(t.matches('img.zoom')){$('#lbImg').src=t.src;openM('#lb')}
 if(t.closest('#wBtn')||t.id==='heroFund'){pendingBuy=null;if(t.id==='heroFund')tab='add';walletView();openM('#wal');$('#nav').classList.remove('open')}
 if(t.matches('[data-close]')||t.classList.contains('shade'))closeAll();
 if(t.matches('.tabs button'))setTab(t.dataset.t);
 if(t.closest('#pBtn')){profileView();openM('#prof')}
 if(t.id==='pfSave'){const p=normPhone($('#pfPhone').value);if(!validPhone(p))return $('#pfErr').textContent='সঠিক ১১ ডিজিটের নম্বর দিন';$('#pfErr').textContent='';localStorage.setItem('wb_phone',p);DB.toast('প্রোফাইল সেভ হয়েছে')}
 if(t.id==='pfWal'){closeAll();tab='add';walletView();openM('#wal')}
 if(t.id==='pfFiles'){closeAll();openFiles()}
 if(t.id==='wOut'||t.id==='pfOut'){DB.logout().then(()=>{closeAll();bal();render()})}
 if(t.closest('#nav a'))$('#nav').classList.remove('open')});
document.addEventListener('change',e=>{if(e.target.name!=='pm')return;const v=e.target.value;
 if(e.target.closest('#buyPm')){buyM=v;syncBuy()}else{addM=v;payBox($('#wPay'),v)}});
$('#gBtn').onclick=async()=>{$('#wLErr').textContent='';try{await DB.login()}catch(x){console.error(x);$('#wLErr').textContent=authErr(x)}};
$('#hamb').onclick=()=>$('#nav').classList.toggle('open');$('#search').oninput=render;$('#buyForm').onsubmit=submitBuy;$('#wForm').onsubmit=submitFund;
document.addEventListener('keydown',e=>e.key==='Escape'&&closeAll());
addEventListener('storage',()=>{DB.load();bal();render()});
DB.onAuth=u=>{bal();if(u&&pendingBuy){const id=pendingBuy;pendingBuy=null;closeAll();openBuy(id)}
 else if(u&&$('#wal').classList.contains('show')&&!$('#wLogin').hidden){closeAll();DB.toast('স্বাগতম, '+(u.name||u.email))}
 else if($('#wal').classList.contains('show'))walletView()};
DB.onSync=()=>{init();if($('#wal').classList.contains('show'))walletView();if($('#prof').classList.contains('show'))profileView()};init();
