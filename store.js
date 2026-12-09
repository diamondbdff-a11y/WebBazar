let cat='সব',cur=null,phone=localStorage.getItem('wb_phone')||'',buyM='bkash',addM='bkash';
const S=()=>DB.d.set;
function init(){DB.load();$('#brand').textContent=S().name;
 $('#waL').href='https://wa.me/'+S().wa.replace(/\D/g,'');$('#tgL').href='https://t.me/'+S().tg.replace('@','');
 $('#cats').innerHTML=['সব',...CATS].map(c=>`<button data-c="${c}" class="${c===cat?'on':''}">${c==='সব'?'সবগুলো':c}</button>`).join('');
 bal();render()}
const bal=()=>{DB.watch(phone);$('#wBal').textContent=tk(phone?DB.wallet(phone).bal:0)};
function render(){const q=$('#search').value.trim().toLowerCase();
 const l=DB.d.sites.filter(s=>(cat==='সব'||s.category===cat)&&(s.name+s.desc).toLowerCase().includes(q));
 $('#count').textContent=l.length?l.length+'টি ওয়েবসাইট':'';$('#empty').hidden=!!l.length;
 $('#grid').innerHTML=l.map(s=>`<article class="card"><div class="im">${s.image?`<img src="${esc(s.image)}" alt="${esc(s.name)}" loading="lazy">`:esc(s.name[0])}</div><div class="body"><span class="tag">${esc(s.category)}</span><h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p><div class="price">${s.oldPrice>s.price?`<s class="old">${tk(s.oldPrice)}</s> `:''}${tk(s.price)}</div><div class="acts">${s.demo?`<a class="btn ghost" target="_blank" rel="noopener" href="${esc(s.demo)}">Live Demo</a>`:''}<button class="btn gold" data-buy="${s.id}">Buy Now</button></div></div></article>`).join('')}
const openM=id=>$(id).classList.add('show'),closeAll=()=>$$('.shade').forEach(s=>s.classList.remove('show'));
function pm(el,sel,opts,wallet){el.innerHTML=(wallet?`<label style="--c:#f5c451"><input type="radio" name="pm" value="wallet"><span class="w">ওয়ালেট<br>${tk(phone?DB.wallet(phone).bal:0)}</span></label>`:'')+Object.entries(METHODS).filter(([k])=>S().pay[k].on).map(([k,m])=>`<label style="--c:${m.c}"><input type="radio" name="pm" value="${k}"><span><img src="${m.img}" alt="${m.n}"></span></label>`).join('');
 const r=$(`input[value="${sel}"]`,el)||$('input',el);if(r){r.checked=true}return r?r.value:''}
function payBox(el,m,amt){if(m==='wallet'||!m){el.innerHTML='';return}const p=S().pay[m];
 el.innerHTML=`<div class="pay-box" style="--c:${METHODS[m].c}">${METHODS[m].n} ${esc(p.type)} নম্বরে <b>${esc(p.num)}</b><ol><li>${METHODS[m].n} অ্যাপ থেকে <b style="font-size:inherit">Send Money</b> করুন${amt?` (${tk(amt)})`:''}</li><li>সফল হলে TrxID কপি করুন</li><li>নিচে নম্বর ও TrxID দিন</li></ol></div>`}
function openBuy(id){cur=DB.d.sites.find(s=>s.id===id);if(!cur)return;
 $('#buyInfo').textContent=cur.name+' — '+tk(cur.price);const f=$('#buyForm');f.reset();f.phone.value=phone;
 buyM=pm($('#buyPm'),phone&&DB.wallet(phone).bal>=cur.price?'wallet':buyM,0,true);syncBuy();$('#buyErr').textContent='';openM('#buy')}
function syncBuy(){const w=buyM==='wallet';$('#buyMfs').hidden=w;payBox($('#buyPay'),buyM,cur.price);$('#buyGo').textContent=w?'ওয়ালেট থেকে পরিশোধ করুন':'অর্ডার পাঠান'}
async function submitBuy(e){e.preventDefault();const f=e.target,p=normPhone(f.phone.value),err=m=>($('#buyErr').textContent=m,false);
 if(!f.name.value.trim())return err('নাম লিখুন');if(!validPhone(p))return err('সঠিক ১১ ডিজিটের নম্বর দিন');
 const o={id:uid(),t:Date.now(),siteId:cur.id,site:cur.name,price:cur.price,name:f.name.value.trim(),phone:p,method:buyM};
 if(buyM==='wallet'){const w=DB.wallet(p);if(w.bal<cur.price)return err('ওয়ালেটে ব্যালেন্স কম। আগে Add Fund করুন।');
  DB.walletTx(p,-cur.price,'কেনা: '+cur.name);o.status='paid';DB.led('sale',cur.price,cur.name+' ('+o.name+')',{via:'wallet',ref:o.id})}
 else{const s=normPhone(f.sender.value),x=f.trx.value.trim().toUpperCase();if(!validPhone(s))return err('প্রেরকের সঠিক নম্বর দিন');
  if(!/^[A-Z0-9]{8,12}$/.test(x))return err('TrxID ৮–১২ অক্ষরের হতে হবে');if(await DB.trxTaken(x))return err('এই TrxID আগেই ব্যবহার হয়েছে');o.sender=s;o.trx=x;o.status='pending'}
 DB.d.orders.unshift(o);DB.save();if(o.trx)DB.claim(o.trx);phone=p;localStorage.setItem('wb_phone',p);bal();closeAll();
 DB.toast(o.status==='paid'?'পেমেন্ট সফল! আমরা শীঘ্রই যোগাযোগ করব।':'অর্ডার জমা হয়েছে। যাচাইয়ের পর কনফার্ম হবে।')}
function walletView(){const on=!!phone;$('#wLogin').hidden=on;$('#wMain').hidden=!on;if(!on)return;
 const w=DB.wallet(phone);$('#wPhone').textContent=phone;$('#wBig').textContent=tk(w.bal);
 addM=pm($('#wPm'),addM,0,false);payBox($('#wPay'),addM);
 const pend=DB.d.funds.filter(f=>f.phone===phone&&f.status==='pending').map(f=>({t:f.t,amt:f.amt,note:'যাচাই চলছে ('+METHODS[f.method].n+')',p:1}));
 const rows=[...pend,...w.tx];$('#wHist').innerHTML=rows.length?rows.map(r=>`<div><span>${esc(r.note)}<br><small class="muted">${fmtT(r.t)}</small></span><b class="${r.p?'':r.amt>0?'pl':'mi'}">${r.p?'':r.amt>0?'+':'−'}${tk(Math.abs(r.amt))}</b></div>`).join(''):'<p class="empty" style="padding:14px">এখনো কোনো লেনদেন নেই।</p>'}
async function submitFund(e){e.preventDefault();const f=e.target,a=+f.amt.value,s=normPhone(f.sender.value),x=f.trx.value.trim().toUpperCase(),err=m=>($('#wErr').textContent=m,false);
 if(!(a>=S().minFund))return err('সর্বনিম্ন '+tk(S().minFund)+' যোগ করা যায়');if(!validPhone(s))return err('প্রেরকের সঠিক নম্বর দিন');
 if(!/^[A-Z0-9]{8,12}$/.test(x))return err('TrxID ৮–১২ অক্ষরের হতে হবে');if(await DB.trxTaken(x))return err('এই TrxID আগেই ব্যবহার হয়েছে');
 DB.d.funds.unshift({id:uid(),t:Date.now(),phone,amt:a,method:addM,sender:s,trx:x,status:'pending'});DB.save();DB.claim(x);f.reset();$('#wErr').textContent='';
 DB.toast('রিকোয়েস্ট জমা হয়েছে। যাচাই হলেই ব্যালেন্সে যোগ হবে।');$('[data-t=hist]').click();walletView()}
document.addEventListener('click',e=>{const t=e.target;
 if(t.matches('[data-c]')){cat=t.dataset.c;$$('#cats button').forEach(b=>b.classList.toggle('on',b===t));render()}
 if(t.matches('[data-buy]'))openBuy(t.dataset.buy);
 if(t.closest('#wBtn')||t.id==='heroFund'){walletView();openM('#wal');$('#nav').classList.remove('open')}
 if(t.matches('[data-close]')||t.classList.contains('shade'))closeAll();
 if(t.matches('.tabs button')){$$('.tabs button').forEach(b=>b.classList.toggle('on',b===t));$('#wForm').hidden=t.dataset.t!=='add';$('#wHist').hidden=t.dataset.t!=='hist'}
 if(t.id==='wOut'){phone='';localStorage.removeItem('wb_phone');bal();walletView()}
 if(t.closest('#nav a'))$('#nav').classList.remove('open')});
document.addEventListener('change',e=>{if(e.target.name!=='pm')return;const v=e.target.value;
 if(e.target.closest('#buyPm')){buyM=v;syncBuy()}else{addM=v;payBox($('#wPay'),v)}});
$('#hamb').onclick=()=>$('#nav').classList.toggle('open');$('#search').oninput=render;$('#buyForm').onsubmit=submitBuy;$('#wForm').onsubmit=submitFund;
$('#wLogin').onsubmit=e=>{e.preventDefault();const p=normPhone(e.target.phone.value);if(!validPhone(p))return $('#wLErr').textContent='সঠিক ১১ ডিজিটের নম্বর দিন';phone=p;localStorage.setItem('wb_phone',p);$('#wLErr').textContent='';bal();walletView()};
document.addEventListener('keydown',e=>e.key==='Escape'&&closeAll());addEventListener('storage',()=>{DB.load();bal();render()});DB.onSync=()=>{init();if($('#wal').classList.contains('show'))walletView()};init();
