const stars=(r,n)=>(r=+r)>0?`<div class="stars" aria-label="রেটিং ${r.toFixed(1)}"><span style="--r:${Math.min(100,r/5*100)}%">★★★★★</span><b>(${r.toFixed(1)}${n?' · '+n+'টি রিভিউ':''})</b></div>`:'';
const rvStat=id=>{const l=DB.d.reviews.filter(x=>x.siteId===id&&x.status==='approved');return l.length?{r:l.reduce((a,x)=>a+(+x.rating||0),0)/l.length,n:l.length}:null};
let cat='সব',cur=null,buyM='bkash',addM='bkash',tab='add',pendingBuy=null,cpn=null,rvSite=null;
const curPrice=()=>cpn&&cur?cpn.price:(cur?+cur.price:0);
const S=()=>DB.d.set,ME=()=>DB.u?DB.u.uid:'',myBal=()=>DB.u?DB.wallet(DB.u.uid).bal:0;
const bought=id=>DB.d.purchases.some(p=>p.siteId===id);
/* কেনার পর ১ ঘণ্টা কার্ডে "ডাউনলোড" দেখায়, তারপর আবার "Buy Now"। ফাইলটা "আমার ফাইল"-এ থেকে যায়। */
const DL_MS=60*60*1000;
const fresh=id=>{const min=Date.now()-DL_MS;return bought(id)&&(DB.d.purchases.some(p=>p.siteId===id&&p.t>min)||DB.d.orders.some(o=>o.siteId===id&&o.uid===ME()&&o.method==='wallet'&&o.status!=='rejected'&&o.t>min))};
let sortM='all',heroKey=null;
const setH=(el,h)=>{if(el._h!==h){el.innerHTML=h;el._h=h}},setT=(sel,t)=>{const el=$(sel);if(el.textContent!==t)el.textContent=t};
const okHex=c=>/^#[0-9a-f]{6}$/i.test(c||'');
const HERO_SVG=`<svg viewBox="0 0 560 400" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="hs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f7bff"/><stop offset="1" stop-color="#0b2a8a"/></linearGradient><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#f59e0b"/></linearGradient><radialGradient id="hl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#38c6ff" stop-opacity=".6"/><stop offset="1" stop-color="#38c6ff" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="290" cy="335" rx="240" ry="40" fill="url(#hl)"/><ellipse cx="290" cy="330" rx="195" ry="26" fill="none" stroke="#38c6ff" stroke-opacity=".65" stroke-width="2"/>
<g class="fl"><path d="M170 118h240a10 10 0 0 1 10 10v142H160V128a10 10 0 0 1 10-10z" fill="#0a1a4f" stroke="#7fb0ff" stroke-width="3"/><rect x="178" y="128" width="224" height="132" rx="4" fill="url(#hs)"/><g transform="translate(240 148) scale(3.6)" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h11L21 7H6"/></g><path d="M138 270h304l22 32H116z" fill="#16286b" stroke="#7fb0ff" stroke-width="3"/><rect x="250" y="283" width="80" height="6" rx="3" fill="#7fb0ff" opacity=".6"/></g>
<g class="fl f2"><path d="M330 92L322 50L346 68L372 38L398 68L422 50L414 92Z" fill="url(#hg)" stroke="#fff3b0" stroke-width="2" stroke-linejoin="round"/><rect x="330" y="92" width="84" height="12" rx="3" fill="#f59e0b"/><circle cx="322" cy="47" r="5" fill="#ffe27a"/><circle cx="372" cy="34" r="5" fill="#ffe27a"/><circle cx="422" cy="47" r="5" fill="#ffe27a"/></g>
<g transform="translate(486 84) rotate(40)"><g class="fl f3"><path d="M0 -52c18 14 22 42 14 72h-28c-8-30-4-58 14-72z" fill="#eaf2ff" stroke="#9cc0ff" stroke-width="2"/><circle cx="0" cy="-14" r="9" fill="#38c6ff" stroke="#0b2a8a" stroke-width="3"/><path d="M-14 12l-17 21 17-5zM14 12l17 21-17-5z" fill="#ef4444"/><path d="M-9 22c0 18 9 36 9 36s9-18 9-36z" fill="url(#hg)"/></g></g>
<g class="fl f4"><path d="M428 336a28 28 0 0 1 4-56 38 38 0 0 1 72-8 32 32 0 0 1 4 64z" fill="#0f2a8f" stroke="#7fb0ff" stroke-width="3"/><path d="M468 290v36m-15-15l15 15 15-15" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>
<g transform="translate(66 248) rotate(-8)"><g class="fl f2"><rect width="76" height="94" rx="8" fill="#fff"/><path d="M0 8a8 8 0 0 1 8-8h60a8 8 0 0 1 8 8v18H0z" fill="#ef4444"/><text x="38" y="19" text-anchor="middle" font-family="Sora,sans-serif" font-weight="800" font-size="14" fill="#fff">ZIP</text><rect x="12" y="42" width="52" height="6" rx="3" fill="#cbd5e1"/><rect x="12" y="56" width="38" height="6" rx="3" fill="#cbd5e1"/><rect x="12" y="70" width="46" height="6" rx="3" fill="#cbd5e1"/></g></g>
<g transform="translate(86 104) rotate(-10)"><g class="fl f3"><rect width="66" height="52" rx="12" fill="#7c3aed" stroke="#c4b5fd" stroke-width="2"/><text x="33" y="35" text-anchor="middle" font-family="monospace" font-weight="800" font-size="22" fill="#fff">&lt;/&gt;</text></g></g>
<path class="tw" d="M262 58l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffe27a"/><path class="tw" d="M520 190l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#38c6ff"/><path class="tw" d="M60 190l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5z" fill="#38c6ff"/><path class="tw" d="M300 372l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5z" fill="#ffe27a"/></svg>`;
function init(){const U=S().ui,tr=['bolt','shield','headset','thumb'];
 setT('#brand',S().name);setT('#tagline',U.tagline);setT('#tbText',U.topbar);$('#search').placeholder=U.searchPh;
 $('#waL').href='https://wa.me/'+S().wa.replace(/\D/g,'');$('#tgL').href='https://t.me/'+S().tg.replace('@','');$('#supL').href='https://wa.me/'+S().wa.replace(/\D/g,'');setT('#foot','© 2026 '+S().name);
 const b=document.body.style;b.setProperty('--blue',okHex(U.c1)?U.c1:'#2f7bff');b.setProperty('--gold',okHex(U.c2)?U.c2:'#ffc61a');
 setT('#h1a',U.h1a);setT('#h1b',U.h1b);setT('#h1c',U.h1c);setT('#hsub',U.hsub);setT('#hcta',U.cta);setH($('#hbul'),(U.bul||[]).map(x=>`<li>${esc(x)}</li>`).join(''));
 const hk=U.heroImg||'';if(heroKey!==hk){heroKey=hk;$('#hart').innerHTML=hk?`<img src="${esc(hk)}" alt="">`:HERO_SVG}
 setH($('#catI'),ico('grid'));setH($('#gridI'),ico('star'));setT('#catT',U.catT);setT('#gridT',U.gridT);
 setH($('#trust'),(U.trust||[]).slice(0,4).map((x,i)=>`<div class="tg"><span class="ti">${ico(tr[i])}</span><span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span></div>`).join(''));
 setT('#pTitle',U.pTitle);setT('#pSub',U.pSub);setT('#pBtn2',U.pBtn);setH($('#pgL'),ico('gift'));setH($('#pgR'),ico('gift'));
 drawCats();bal();render()}
function drawCats(){
 setH($('#catGrid'),[{n:'সব',i:'grid'},...(S().cats||[])].map(c=>`<button class="ct ${c.n===cat?'on':''}" data-c="${esc(c.n)}"><span class="ci">${ico(c.i)}</span>${c.n==='সব'?'সবগুলো':esc(c.n)}</button>`).join(''));
 setH($('#cats'),['সব',...CATS].map(c=>`<button data-c="${esc(c)}" class="${c===cat?'on':''}">${c==='সব'?'সবগুলো':esc(c)}</button>`).join(''));
 $$('#sorts button').forEach(x=>x.classList.toggle('on',x.dataset.s===sortM))}
function setSort(m){sortM=m;drawCats();render()}
const bal=()=>{$('#wBal').textContent=tk(myBal());$('#wBtn .ad').textContent=DB.u?'Add Fund':'লগইন';$('#pBtn').hidden=!DB.u;if(DB.u)$('#pAv').src=DB.u.photo||'logo.svg';$('#tbLogin').textContent=DB.u?(DB.u.name||DB.u.email)+' · প্রোফাইল':'লগইন / রেজিস্টার'};
const ST={pending:'যাচাই চলছে',paid:'পেমেন্ট সম্পন্ন',done:'সম্পন্ন',rejected:'বাতিল'};
function profileView(){if(!DB.u)return;const u=DB.u,o=DB.d.orders.filter(x=>x.uid===u.uid);$('#pfAv').src=u.photo||'logo.svg';$('#pfName').textContent=u.name||'আমার অ্যাকাউন্ট';$('#pfMail').textContent=u.email;$('#pfBal').textContent=tk(myBal());$('#pfCnt').textContent=o.length;
 if(document.activeElement!==$('#pfPhone'))$('#pfPhone').value=localStorage.getItem('wb_phone')||'';
 $('#pfOrders').innerHTML=o.length?o.map(x=>`<div><span>${esc(x.site)}${x.kind==='zip'?' <small class="muted">(ZIP)</small>':''}<br><small class="muted">${fmtT(x.t)} · ${tk(x.price)}</small></span><span style="display:grid;gap:4px;justify-items:end"><span class="st ${esc(x.status)}">${ST[x.status]||esc(x.status)}</span>${['paid','done'].includes(x.status)?`<button class="btn ghost sm" data-rv="${esc(x.siteId)}">★ রিভিউ</button>`:''}</span></div>`).join(''):'<p class="empty" style="padding:14px">এখনো কোনো অর্ডার নেই।</p>'}
const pct=x=>x.oldPrice>x.price?Math.round((1-x.price/x.oldPrice)*100):0;
function render(){const q=$('#search').value.trim().toLowerCase();
 let l=DB.d.sites.filter(s=>(cat==='সব'||s.category===cat)&&(s.name+s.desc).toLowerCase().includes(q));
 if(sortM==='deals')l=l.filter(x=>pct(x)>0).sort((a,b)=>pct(b)-pct(a));else l=[...l].sort((a,b)=>(b.created||0)-(a.created||0));
 $('#count').textContent=l.length?l.length+'টি আইটেম':'';$('#empty').hidden=!!l.length;
 setH($('#grid'),l.map(s=>{const zip=s.kind==='zip',off=pct(s);
  const btn=zip&&fresh(s.id)?`<button class="btn ok" data-open-files>ডাউনলোড করুন</button>`:`<button class="btn gold" data-buy="${s.id}">${ico('cart')} Buy Now</button>`;
  return`<article class="card"><div class="im">${off?`<span class="off">${off}% OFF</span>`:''}${s.image?`<img src="${esc(s.image)}" alt="${esc(s.name)}" loading="lazy" ${zip?'class="zoom"':''}>`:esc(s.name[0])}</div><div class="body"><span class="tag">${esc(s.category)}${zip?' · ZIP ফাইল':''}</span><h3>${esc(s.name)}</h3>${(()=>{const v=rvStat(s.id);return v?stars(v.r,v.n):stars(s.rating)})()}<p>${esc(s.desc)}</p><div class="price">${s.oldPrice>s.price?`<s class="old">${tk(s.oldPrice)}</s> `:''}${tk(s.price)}</div><div class="acts">${!zip&&s.demo?`<a class="btn ghost" target="_blank" rel="noopener" href="${esc(s.demo)}">Live Demo</a>`:''}${btn}</div></div></article>`}).join(''))}
const openM=id=>$(id).classList.add('show'),closeAll=()=>$$('.shade').forEach(s=>s.classList.remove('show'));
function pm(el,sel,opts,wallet){el.innerHTML=(wallet?`<label style="--c:#f5c451"><input type="radio" name="pm" value="wallet"><span class="w">ওয়ালেট<br>${tk(myBal())}</span></label>`:'')+Object.entries(METHODS).filter(([k])=>S().pay[k].on).map(([k,m])=>`<label style="--c:${m.c}"><input type="radio" name="pm" value="${k}"><span><img src="${m.img}" alt="${m.n}"></span></label>`).join('');
 const r=$(`input[value="${sel}"]`,el)||$('input',el);if(r){r.checked=true}return r?r.value:''}
function payBox(el,m,amt){if(m==='wallet'||!m){el.innerHTML='';return}const p=S().pay[m];
 el.innerHTML=`<div class="pay-box" style="--c:${METHODS[m].c}">${METHODS[m].n} ${esc(p.type)} নম্বরে <b>${esc(p.num)}</b><ol><li>${METHODS[m].n} অ্যাপ থেকে <b style="font-size:inherit">Send Money</b> করুন${amt?` (${tk(amt)})`:''}</li><li>সফল হলে TrxID কপি করুন</li><li>নিচে নম্বর ও TrxID দিন</li></ol></div>`}
/* ---------- login ---------- */
function needLogin(msg){pendingBuy=msg||null;walletView();openM('#wal')}
function openBuy(id){cur=DB.d.sites.find(s=>s.id===id);if(!cur)return;
 if(!DB.u)return needLogin(id);
 if(cur.kind==='zip'&&fresh(id)){DB.toast('এই ফাইল আপনি আগেই কিনেছেন — ডাউনলোড করুন।');return openFiles()}
 cpn=null;$('#cpMsg').textContent='';buyInfo();const f=$('#buyForm');f.reset();f.name.value=DB.u.name||'';f.phone.value=localStorage.getItem('wb_phone')||'';
 buyM=pm($('#buyPm'),myBal()>=curPrice()?'wallet':buyM,0,true);syncBuy();$('#buyErr').textContent='';openM('#buy')}
const buyInfo=()=>{$('#buyInfo').innerHTML=esc(cur.name)+' — '+(cpn?`<s class="muted">${tk(cur.price)}</s> <b style="color:var(--gold)">${tk(cpn.price)}</b> (কুপন ${esc(cpn.code)})`:tk(cur.price))+(cur.kind==='zip'?' (ZIP ফাইল)':'')};
async function applyCoupon(){const code=$('#cpIn').value.trim().toUpperCase(),m=$('#cpMsg'),b=$('#cpGo');
 if(!code){cpn=null;m.textContent='';buyInfo();buyM=pm($('#buyPm'),buyM,0,true);return syncBuy()}
 b.disabled=true;m.style.color='';
 try{const c=await DB.coupon(code),bad=t=>{cpn=null;m.style.color='var(--bad)';m.textContent=t};
  if(!c||!c.on)bad('এই কুপন কোডটি সঠিক নয়।');
  else if(c.exp&&Date.now()>new Date(c.exp+'T23:59:59').getTime())bad('এই কুপনের মেয়াদ শেষ।');
  else{const base=+cur.price,off=c.type==='pct'?base*c.val/100:+c.val,p=Math.max(1,Math.round(base-off));
   if(p>=base)bad('এই কুপনে এই প্রোডাক্টে ছাড় পাওয়া যায় না।');else{cpn={code,price:p};m.style.color='var(--ok)';m.textContent='কুপন প্রয়োগ হয়েছে — আপনি '+tk(base-p)+' বাঁচালেন!'}}
 }catch(x){console.error(x);cpn=null;m.style.color='var(--bad)';m.textContent='কুপন যাচাই করা যায়নি। আবার চেষ্টা করুন।'}
 finally{b.disabled=false;buyInfo();buyM=pm($('#buyPm'),myBal()>=curPrice()?'wallet':buyM,0,true);syncBuy()}}
function syncBuy(){const w=buyM==='wallet';$('#buyMfs').hidden=w;payBox($('#buyPay'),buyM,curPrice());$('#buyGo').textContent=w?'ওয়ালেট থেকে পরিশোধ করুন':'অর্ডার পাঠান'}
async function submitBuy(e){e.preventDefault();const f=e.target,p=normPhone(f.phone.value),btn=$('#buyGo'),err=m=>($('#buyErr').textContent=m,false);
 if(!DB.u)return err('আগে Google দিয়ে সাইন ইন করুন');
 const name=f.name.value.trim();if(!name)return err('নাম লিখুন');if(!validPhone(p))return err('সঠিক ১১ ডিজিটের নম্বর দিন');
 const zip=cur.kind==='zip';btn.disabled=true;
 try{
  const price=curPrice(),cc=cpn?cpn.code:'';
  if(buyM==='wallet'){if(myBal()<price)return err('ওয়ালেটে ব্যালেন্স কম। আগে Add Fund করুন।');await DB.walletBuy(cur,name,p,price,cc)}
  else{const s=normPhone(f.sender.value),x=f.trx.value.trim().toUpperCase();if(!validPhone(s))return err('প্রেরকের সঠিক নম্বর দিন');
   if(!/^[A-Z0-9]{8,12}$/.test(x))return err('TrxID ৮–১২ অক্ষরের হতে হবে');if(await DB.trxTaken(x))return err('এই TrxID আগেই ব্যবহার হয়েছে');
   DB.d.orders.unshift({id:uid(),t:Date.now(),uid:DB.u.uid,email:DB.u.email,siteId:cur.id,site:cur.name,price,name,phone:p,method:buyM,sender:s,trx:x,status:'pending',kind:zip?'zip':'site',...(cc?{coupon:cc}:{})});DB.save();DB.claim(x)}
  localStorage.setItem('wb_phone',p);bal();render();closeAll();
  if(buyM==='wallet'){DB.toast(zip?'পেমেন্ট সফল! এখন ফাইলটি ডাউনলোড করুন।':'পেমেন্ট সফল! আমরা শীঘ্রই যোগাযোগ করব।');if(zip)openFiles()}
  else DB.toast('অর্ডার জমা হয়েছে। যাচাইয়ের পর '+(zip?'ডাউনলোড চালু হবে।':'কনফার্ম হবে।'))
 }catch(x){console.error(x);err(x.code==='permission-denied'?'পেমেন্ট সম্পন্ন হয়নি (অনুমতি নেই)। আবার চেষ্টা করুন।':(x.message||'কিছু ভুল হয়েছে'))}
 finally{btn.disabled=false}}
/* ---------- wallet ---------- */
function setTab(t){tab=t;$$('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));$('#wForm').hidden=t!=='add';$('#wWd').hidden=t!=='wd';$('#wHist').hidden=t!=='hist';$('#wFiles').hidden=t!=='files'}
function walletView(){const on=!!DB.u;$('#wLogin').hidden=on;$('#wMain').hidden=!on;$('#wLMsg').textContent=pendingBuy?'কেনার জন্য আগে সাইন ইন করুন।':'ওয়ালেট ও কেনাকাটার জন্য Google অ্যাকাউন্ট দিয়ে সাইন ইন করুন।';if(!on)return;
 const w=DB.wallet(DB.u.uid);$('#wName').textContent=DB.u.name||'আমার অ্যাকাউন্ট';$('#wMail').textContent=DB.u.email;$('#wAv').src=DB.u.photo||'logo.svg';$('#wBig').textContent=tk(w.bal);
 addM=pm($('#wPm'),addM,0,false);payBox($('#wPay'),addM);
 const pend=DB.d.funds.filter(f=>f.uid===DB.u.uid&&f.status==='pending').map(f=>({t:f.t,amt:f.amt,note:'যাচাই চলছে ('+METHODS[f.method].n+')',p:1}));
 const rows=[...pend,...w.tx];$('#wHist').innerHTML=rows.length?rows.map(r=>`<div><span>${esc(r.note)}<br><small class="muted">${fmtT(r.t)}</small></span><b class="${r.p?'':r.amt>0?'pl':'mi'}">${r.p?'':r.amt>0?'+':'−'}${tk(Math.abs(r.amt))}</b></div>`).join(''):'<p class="empty" style="padding:14px">এখনো কোনো লেনদেন নেই।</p>';
 const waiting=DB.d.orders.filter(o=>o.uid===DB.u.uid&&o.kind==='zip'&&o.status==='pending'),
  files=[...DB.d.purchases.map(p=>`<div><span>${esc(p.site)}<br><small class="muted">${esc(p.fileName||'ZIP ফাইল')} · ${fmtT(p.t)}</small></span><button class="btn gold sm" data-dl="${esc(p.siteId)}">ডাউনলোড</button></div>`),
   ...waiting.map(o=>`<div><span>${esc(o.site)}<br><small class="muted">${fmtT(o.t)}</small></span><span class="st pending">যাচাই চলছে</span></div>`)];
 $('#wFiles').innerHTML=files.length?files.join(''):'<p class="empty" style="padding:14px">এখনো কোনো ZIP ফাইল কেনেননি।</p>';
 const wm=Object.entries(METHODS).filter(([k])=>S().pay[k].on).map(([k,m])=>`<option value="${k}">${m.n}</option>`).join('');if($('#wdM')._h!==wm){$('#wdM').innerHTML=wm;$('#wdM')._h=wm}
 const WS={pending:'যাচাই চলছে',approved:'পাঠানো হয়েছে',rejected:'বাতিল'},wl=DB.d.withdraws.filter(x=>x.uid===DB.u.uid);
 $('#wdHist').innerHTML=wl.length?wl.map(x=>`<div><span>${tk(x.amt)} → ${esc((METHODS[x.method]||{}).n||x.method)} ${esc(x.number)}<br><small class="muted">${fmtT(x.t)}</small></span><span class="st ${x.status==='approved'?'done':esc(x.status)}">${WS[x.status]||esc(x.status)}</span></div>`).join(''):'<p class="empty" style="padding:14px">এখনো কোনো উইথড্র রিকোয়েস্ট নেই।</p>';
 setTab(tab)}
async function submitWd(e){e.preventDefault();const f=e.target,a=+f.amt.value,n=normPhone(f.num.value),err=m=>($('#wdErr').textContent=m,false);
 if(!DB.u)return err('আগে সাইন ইন করুন');if(!(a>=S().minFund))return err('সর্বনিম্ন '+tk(S().minFund)+' তোলা যায়');if(a>myBal())return err('ওয়ালেটে এই পরিমাণ ব্যালেন্স নেই');
 if(!f.method.value)return err('কোনো পেমেন্ট মাধ্যম চালু নেই');if(!validPhone(n))return err('সঠিক ১১ ডিজিটের নম্বর দিন');
 const pend=DB.d.withdraws.filter(x=>x.uid===DB.u.uid&&x.status==='pending').reduce((s,x)=>s+x.amt,0);if(a+pend>myBal())return err('আগের পেন্ডিং রিকোয়েস্টসহ ব্যালেন্সের বেশি হয়ে যাচ্ছে');
 DB.d.withdraws.unshift({id:uid(),t:Date.now(),uid:DB.u.uid,email:DB.u.email,name:DB.u.name,amt:a,method:f.method.value,number:n,status:'pending'});DB.save();f.reset();$('#wdErr').textContent='';
 DB.toast('উইথড্র রিকোয়েস্ট জমা হয়েছে। অ্যাডমিন যাচাই করে টাকা পাঠাবে।');walletView()}
/* ---------- support tickets ---------- */
const TS={open:'খোলা',answered:'উত্তর এসেছে',closed:'বন্ধ'};
function ticketView(){if(!DB.u)return;const l=DB.d.tickets.filter(x=>x.uid===DB.u.uid);
 $('#tkList').innerHTML=l.length?l.map(x=>`<div style="display:grid;gap:6px"><span style="display:flex;justify-content:space-between;gap:8px"><b>${esc(x.subject)}</b><span class="st ${x.status==='closed'?'rejected':x.status==='answered'?'done':'pending'}">${TS[x.status]||esc(x.status)}</span></span><small class="muted">${fmtT(x.t)}</small><span>${esc(x.msg)}</span>${(x.replies||[]).map(r=>`<span style="padding:6px 10px;border-radius:10px;background:${r.by==='admin'?'#0f2a6b':'#0b0916'}"><small class="muted">${r.by==='admin'?'অ্যাডমিন':'আপনি'} · ${fmtT(r.t)}</small><br>${esc(r.text)}</span>`).join('')}${x.status!=='closed'?`<span style="display:flex;gap:6px"><input data-tri="${esc(x.id)}" placeholder="উত্তর লিখুন…" maxlength="400"><button class="btn ghost sm" data-tr="${esc(x.id)}">পাঠান</button></span>`:''}</div>`).join(''):'<p class="empty" style="padding:14px">এখনো কোনো টিকিট নেই।</p>'}
function openTk(){if(!DB.u){pendingBuy=null;walletView();return openM('#wal')}ticketView();openM('#tkm')}
function submitTk(e){e.preventDefault();const f=e.target,sub=f.subject.value.trim(),msg=f.msg.value.trim(),err=m=>($('#tkErr').textContent=m,false);
 if(!DB.u)return err('আগে সাইন ইন করুন');if(!sub||!msg)return err('বিষয় ও বিস্তারিত লিখুন');
 DB.d.tickets.unshift({id:uid(),t:Date.now(),uid:DB.u.uid,email:DB.u.email,name:DB.u.name,subject:sub,msg,status:'open',replies:[]});DB.save();f.reset();$('#tkErr').textContent='';ticketView();DB.toast('টিকিট জমা হয়েছে')}
function replyTk(id){const i=$(`[data-tri="${id}"]`),t=i&&i.value.trim(),x=DB.d.tickets.find(k=>k.id===id&&k.uid===(DB.u&&DB.u.uid));if(!x||!t)return;
 x.replies=[...(x.replies||[]),{by:'user',text:t,t:Date.now()}];x.status='open';DB.save();ticketView()}
/* ---------- reviews ---------- */
function openRv(id){if(!DB.u)return;const s=DB.d.sites.find(x=>x.id===id),o=DB.d.orders.find(x=>x.siteId===id&&x.uid===DB.u.uid&&['paid','done'].includes(x.status));
 if(!o)return DB.toast('শুধু কেনা প্রোডাক্টে রিভিউ দেওয়া যায়');rvSite=id;$('#rvInfo').textContent=(s?s.name:o.site);$('#rvForm').reset();$('#rvErr').textContent='';closeAll();openM('#rvm')}
async function submitRv(e){e.preventDefault();const f=e.target,err=m=>($('#rvErr').textContent=m,false),text=f.text.value.trim();
 if(!DB.u||!rvSite)return err('আগে সাইন ইন করুন');if(!text)return err('মতামত লিখুন');
 const s=DB.d.sites.find(x=>x.id===rvSite),o={id:DB.u.uid+'_'+rvSite,t:Date.now(),uid:DB.u.uid,name:DB.u.name||'কাস্টমার',siteId:rvSite,site:s?s.name:'',rating:+f.rating.value,text,status:'pending'};
 try{await DB.put('reviews',o);closeAll();DB.toast('রিভিউ জমা হয়েছে — অনুমোদনের পর সাইটে দেখাবে')}
 catch(x){console.error(x);err(x.code==='permission-denied'?'আপনি এই প্রোডাক্টে আগেই রিভিউ দিয়েছেন।':(x.message||'রিভিউ জমা হয়নি'))}}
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
 const ca=t.closest('[data-c]');if(ca){cat=ca.dataset.c;drawCats();render();if(ca.classList.contains('ct'))$('#market').scrollIntoView({behavior:'smooth'})}
 if(t.closest('#sorts button')){setSort(t.dataset.s)}
 const ns=t.closest('[data-sort]');if(ns)setSort(ns.dataset.sort);
 if(t.closest('#tbLogin')){if(DB.u){profileView();openM('#prof')}else{pendingBuy=null;walletView();openM('#wal')}}
 if(t.closest('#nav a')){$$('#nav a').forEach(x=>x.classList.toggle('on',x===t.closest('#nav a')))}
 if(t.matches('[data-buy]'))openBuy(t.dataset.buy);
 if(t.matches('[data-open-files]'))openFiles();
 if(t.matches('[data-dl]'))download(t);
 if(t.matches('img.zoom')){$('#lbImg').src=t.src;openM('#lb')}
 if(t.closest('#wBtn')||t.id==='heroFund'){pendingBuy=null;if(t.id==='heroFund')tab='add';walletView();openM('#wal')}
 if(t.matches('[data-close]')||t.classList.contains('shade'))closeAll();
 if(t.matches('.tabs button'))setTab(t.dataset.t);
 if(t.closest('#pBtn')){profileView();openM('#prof')}
 if(t.id==='pfSave'){const p=normPhone($('#pfPhone').value);if(!validPhone(p))return $('#pfErr').textContent='সঠিক ১১ ডিজিটের নম্বর দিন';$('#pfErr').textContent='';localStorage.setItem('wb_phone',p);DB.toast('প্রোফাইল সেভ হয়েছে')}
 if(t.id==='pfWal'){closeAll();tab='add';walletView();openM('#wal')}
 if(t.id==='pfFiles'){closeAll();openFiles()}
 if(t.id==='pfTk'){closeAll();openTk()}
 if(t.id==='cpGo')applyCoupon();
 if(t.matches('[data-rv]'))openRv(t.dataset.rv);
 if(t.matches('[data-tr]'))replyTk(t.dataset.tr);
 if(t.id==='wOut'||t.id==='pfOut'){DB.logout().then(()=>{closeAll();bal();render()})}

});
document.addEventListener('change',e=>{if(e.target.name!=='pm')return;const v=e.target.value;
 if(e.target.closest('#buyPm')){buyM=v;syncBuy()}else{addM=v;payBox($('#wPay'),v)}});
$('#gBtn').onclick=async()=>{$('#wLErr').textContent='';try{await DB.login()}catch(x){console.error(x);$('#wLErr').textContent=authErr(x)}};
$('#sform').onsubmit=e=>{e.preventDefault();render();$('#market').scrollIntoView({behavior:'smooth'})};$('#search').oninput=render;$('#buyForm').onsubmit=submitBuy;$('#wForm').onsubmit=submitFund;$('#wdForm').onsubmit=submitWd;$('#tkForm').onsubmit=submitTk;$('#rvForm').onsubmit=submitRv;
document.addEventListener('keydown',e=>e.key==='Escape'&&closeAll());
$('#cpIn').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();applyCoupon()}});
addEventListener('storage',()=>{DB.load();bal();render()});
DB.onAuth=u=>{bal();if(u&&pendingBuy){const id=pendingBuy;pendingBuy=null;closeAll();openBuy(id)}
 else if(u&&$('#wal').classList.contains('show')&&!$('#wLogin').hidden){closeAll();DB.toast('স্বাগতম, '+(u.name||u.email))}
 else if($('#wal').classList.contains('show'))walletView()};
setInterval(render,30000); /* সময় শেষ হলে পেজ রিফ্রেশ ছাড়াই বাটন বদলায় */
DB.onSync=()=>{init();if($('#wal').classList.contains('show'))walletView();if($('#prof').classList.contains('show'))profileView();if($('#tkm').classList.contains('show')&&!document.activeElement.matches('[data-tri],#tkForm *'))ticketView()};init();
