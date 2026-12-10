const T={dashboard:['Dashboard','আয়-ব্যয় ও ওয়ালেটের সারসংক্ষেপ'],orders:['Orders','অর্ডার যাচাই ও ডেলিভারি'],funds:['Fund requests','ওয়ালেটে টাকা যোগের আবেদন'],wallets:['Wallets','কাস্টমারদের ব্যালেন্স'],ledger:['Ledger','সব লেনদেনের হিসাব'],sites:['Websites','লিস্টিং ম্যানেজ করুন'],ui:['Storefront','সাইটের হোমপেজের লেখা, ক্যাটাগরি, ব্যানার ও রং — সব এখান থেকে'],settings:['Settings','পেমেন্ট নম্বর ও সাধারণ সেটিং']};
let view='dashboard',lf={type:'all',q:''},sq={q:'',c:'সব'},imgData='';
const D=()=>DB.d,sum=(a,f)=>a.reduce((s,x)=>s+(f?f(x):x),0);
const mt=m=>METHODS[m]?`<span class="mi"><img src="${METHODS[m].img}" alt="">${METHODS[m].n}</span>`:'Wallet';
const st=s=>`<span class="st ${s}">${s}</span>`;
const L=t=>D().ledger.filter(x=>x.type===t);
function fin(){const l=D().ledger,sale=sum(l.filter(x=>x.type==='sale'),x=>x.amt),ref=sum(l.filter(x=>x.type==='refund'),x=>x.amt),exp=sum(L('expense'),x=>x.amt),inc=sum(L('income'),x=>x.amt);
 const cash=sum(L('topup'),x=>x.amt)+sum(l.filter(x=>x.type==='sale'&&x.via==='direct'),x=>x.amt)+inc-exp-sum(l.filter(x=>x.type==='refund'&&x.via==='direct'),x=>x.amt);
 return{rev:sale-ref,exp,inc,profit:sale-ref+inc-exp,cash,liab:sum(Object.values(D().wallets),w=>w.bal),pend:sum(D().funds.filter(f=>f.status==='pending'),f=>f.amt)+sum(D().orders.filter(o=>o.status==='pending'),o=>o.price)}}
function go(v){view=v;$$('.nav-b[data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v===v));$('#pt').textContent=T[v][0];$('#pd').textContent=T[v][1];$('#addTop').hidden=v!=='sites'&&v!=='dashboard';closeSide();draw()}
const closeSide=()=>{$('#side').classList.remove('open');$('#bd').classList.remove('show')};
function badges(){$('#nO').textContent=D().orders.filter(o=>o.status==='pending').length;$('#nO').dataset.n=$('#nO').textContent;$('#nF').textContent=D().funds.filter(f=>f.status==='pending').length;$('#nF').dataset.n=$('#nF').textContent;$('#nS').textContent=D().sites.length;$('#nS').dataset.n=D().sites.length}
function draw(){badges();$('#view').innerHTML=V[view]()}
const empty=m=>`<p class="empty">${m}</p>`;
const V={
dashboard(){const f=fin(),days=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);d.setHours(0,0,0,0);const a=d.getTime(),b=a+864e5;return{l:d.toLocaleDateString('en-GB',{weekday:'short'}),v:sum(D().ledger.filter(x=>x.type==='sale'&&x.t>=a&&x.t<b),x=>x.amt)}}),mx=Math.max(1,...days.map(d=>d.v));
 const rec=D().ledger.slice(0,6);
 return`<div class="stats"><div><small>মোট বিক্রি (নিট)</small><b class="y">${tk(f.rev)}</b></div><div><small>খরচ</small><b class="r">${tk(f.exp)}</b></div><div><small>নিট লাভ</small><b class="${f.profit>=0?'g':'r'}">${tk(f.profit)}</b></div><div><small>হাতে থাকা ক্যাশ</small><b>${tk(f.cash)}</b></div><div><small>কাস্টমারদের ওয়ালেট (দেনা)</small><b>${tk(f.liab)}</b></div><div><small>যাচাইয়ের অপেক্ষায়</small><b>${tk(f.pend)}</b></div></div>
<div class="cols"><div class="panel"><h3>গত ৭ দিনের বিক্রি</h3><div class="chart">${days.map(d=>`<div title="${tk(d.v)}"><i style="height:${d.v/mx*100}%"></i><span>${d.l}</span></div>`).join('')}</div></div>
<div class="panel"><h3>সাম্প্রতিক লেনদেন</h3><div class="hist" style="margin-top:10px;max-height:none">${rec.length?rec.map(r=>`<div><span>${esc(r.note)}<br><small class="muted">${r.type} · ${fmtT(r.t)}</small></span><b class="${['expense','refund'].includes(r.type)?'mi':'pl'}">${tk(r.amt)}</b></div>`).join(''):empty('এখনো লেনদেন নেই')}</div></div></div>`},
orders(){const o=D().orders;return o.length?`<div class="wrap"><table><thead><tr><th>Website</th><th>Customer</th><th>Price</th><th>Payment</th><th>Status</th><th></th></tr></thead><tbody>${o.map(x=>`<tr><td>${esc(x.site)}${x.kind==='zip'?'<span class="zbadge">ZIP</span>':''}<br><small class="muted">${fmtT(x.t)}</small></td><td>${esc(x.name)}<br><small class="muted">${esc(x.phone)}${x.email?' · '+esc(x.email):''}</small></td><td>${tk(x.price)}</td><td>${mt(x.method)}${x.trx?`<br><small class="muted">${esc(x.sender)} · ${esc(x.trx)}</small>`:''}</td><td>${st(x.status)}</td><td>${x.status==='pending'?`<button class="btn ok sm" data-a="oOk" data-id="${x.id}">Approve</button><button class="btn danger sm" data-a="oNo" data-id="${x.id}">Reject</button>`:x.status==='paid'?`<button class="btn ok sm" data-a="oDone" data-id="${x.id}">Complete</button><button class="btn danger sm" data-a="oRef" data-id="${x.id}">Refund</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:empty('এখনো কোনো অর্ডার আসেনি।')},
funds(){const f=D().funds;return f.length?`<div class="wrap"><table><thead><tr><th>Customer</th><th>Amount</th><th>Method</th><th>Sender / TrxID</th><th>Status</th><th></th></tr></thead><tbody>${f.map(x=>`<tr><td>${esc(x.email||x.phone)}<br><small class="muted">${esc(x.name||'')} ${fmtT(x.t)}</small></td><td><b>${tk(x.amt)}</b></td><td>${mt(x.method)}</td><td>${esc(x.sender)}<br><small class="muted">${esc(x.trx)}</small></td><td>${st(x.status)}</td><td>${x.status==='pending'?`<button class="btn ok sm" data-a="fOk" data-id="${x.id}">Approve</button><button class="btn danger sm" data-a="fNo" data-id="${x.id}">Reject</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:empty('কোনো ফান্ড রিকোয়েস্ট নেই।')},
wallets(){const w=Object.entries(D().wallets);return w.length?`<div class="wrap"><table><thead><tr><th>Customer</th><th>Balance</th><th>Transactions</th><th></th></tr></thead><tbody>${w.map(([p,x])=>`<tr><td>${esc(x.email||p)}<br><small class="muted">${esc(x.name||(x.email?'':'পুরনো (ফোন-ভিত্তিক)'))}</small></td><td><b>${tk(x.bal)}</b></td><td>${(x.tx||[]).length}</td><td><button class="btn ghost sm" data-a="wAdj" data-id="${p}">Adjust</button></td></tr>`).join('')}</tbody></table></div>`:empty('এখনো কোনো ওয়ালেট তৈরি হয়নি।')},
ledger(){const l=D().ledger.filter(x=>(lf.type==='all'||x.type===lf.type)&&(x.note||'').toLowerCase().includes(lf.q)),tot=sum(l,x=>['expense','refund'].includes(x.type)?-x.amt:x.amt);
 return`<div class="tools"><select id="lType">${['all','sale','topup','income','expense','refund'].map(t=>`<option ${t===lf.type?'selected':''}>${t}</option>`).join('')}</select><input id="lQ" placeholder="নোট খুঁজুন" value="${esc(lf.q)}"><button class="btn ghost" data-a="csv">CSV</button><button class="btn gold" data-a="lAdd">+ Entry</button></div>
 ${l.length?`<div class="wrap"><table><thead><tr><th>Date</th><th>Type</th><th>Note</th><th>Amount</th></tr></thead><tbody>${l.map(x=>`<tr><td>${fmtT(x.t)}</td><td>${st(['expense','refund'].includes(x.type)?'out':'in')} ${x.type}${x.via?` <small class="muted">(${x.via})</small>`:''}</td><td>${esc(x.note)}</td><td><b>${['expense','refund'].includes(x.type)?'−':''}${tk(x.amt)}</b></td></tr>`).join('')}<tr><td colspan="3"><b>মোট (ফিল্টার অনুযায়ী)</b></td><td><b>${tk(tot)}</b></td></tr></tbody></table></div>`:empty('কোনো এন্ট্রি নেই।')}
 <p class="muted" style="margin-top:10px">topup = ওয়ালেটে আসা ক্যাশ (দেনা), sale = বিক্রি, income/expense = ম্যানুয়াল আয়/খরচ।</p>`},
sites(){const l=D().sites.filter(s=>(sq.c==='সব'||s.category===sq.c)&&(s.name+s.desc).toLowerCase().includes(sq.q));
 return`<div class="tools"><input id="sQ" placeholder="ওয়েবসাইট খুঁজুন" value="${esc(sq.q)}"><select id="sC"><option value="সব">সব ক্যাটাগরি</option>${CATS.map(c=>`<option ${c===sq.c?'selected':''}>${c}</option>`).join('')}</select></div>
 ${l.length?`<div class="grid">${l.map(s=>`<article class="card"><div class="im">${s.image?`<img src="${esc(s.image)}" alt="">`:esc(s.name[0])}</div><div class="body"><span class="tag">${esc(s.category)}${s.kind==='zip'?`<span class="zbadge">ZIP${s.fileSize?' · '+fmtSz(s.fileSize):''}</span>`:''}</span><h3>${esc(s.name)}</h3><div class="price">${s.oldPrice>s.price?`<s class="old">${tk(s.oldPrice)}</s> `:''}${tk(s.price)}</div><div class="acts"><button class="btn ghost" data-a="sEdit" data-id="${s.id}">Edit</button><button class="btn danger" data-a="sDel" data-id="${s.id}">Delete</button></div></div></article>`).join('')}</div>`:`<div class="empty">এখনো কোনো ওয়েবসাইট নেই।<br><button class="btn gold" data-a="sAdd">প্রথম ওয়েবসাইট যোগ করুন</button></div>`}`},
ui(){const U=D().set.ui,cs=D().set.cats,tr=U.trust||[],bl=U.bul||[];
 const f=(k,l)=>`<label>${l}<input name="${k}" value="${esc(U[k])}"></label>`;
 const row=c=>`<div class="crow" data-o="${esc(c.n)}"><input name="cn" value="${esc(c.n)}" placeholder="ক্যাটাগরির নাম"><select name="ci">${Object.keys(ICONS).map(k=>`<option ${k===c.i?'selected':''}>${k}</option>`).join('')}</select><button type="button" class="btn danger sm" data-a="cDel">×</button></div>`;
 return`<form class="set" id="uiF" style="max-width:680px"><p class="muted">এখানে যা বদলাবেন, সেভ করলেই কাস্টমার সাইটে সাথে সাথে বদলে যাবে।</p>
 <div class="pset"><h4>টপ বার ও হেডার</h4>${f('topbar','সবার উপরের বারের লেখা')}${f('tagline','লোগোর নিচের ছোট লেখা')}${f('searchPh','সার্চ বক্সের লেখা')}<p class="muted">সাইটের নাম বদলাতে Settings → মার্কেটপ্লেসের নাম।</p></div>
 <div class="pset"><h4>হিরো (প্রথম বড় অংশ)</h4>${f('h1a','ছোট শিরোনাম (উপরের লাইন)')}<div class="two">${f('h1b','বড় শিরোনাম — সাদা অংশ')}${f('h1c','বড় শিরোনাম — সোনালি অংশ')}</div>${f('hsub','উপশিরোনাম')}${[0,1,2,3].map(i=>`<label>টিক পয়েন্ট ${i+1}<input name="b${i}" value="${esc(bl[i]||'')}"></label>`).join('')}${f('cta','বড় বোতামের লেখা')}${f('heroImg','হিরোর ছবির লিংক (ফাঁকা থাকলে ডিফল্ট ছবি)')}</div>
 <div class="pset"><h4>ক্যাটাগরি (টাইল ও ফিল্টার)</h4>${f('catT','সেকশনের শিরোনাম')}<div id="cRows">${cs.map(row).join('')}</div><button type="button" class="btn ghost sm" data-a="cAdd">+ নতুন ক্যাটাগরি</button><p class="muted">নাম বদলালে আগের প্রোডাক্টগুলো নিজে থেকে নতুন নামে চলে যাবে। মুছে দিলে ওই ক্যাটাগরির প্রোডাক্টগুলো সাইটে "সবগুলো"-তে দেখা যাবে, ফিল্টারে নয়।</p></div>
 <div class="pset"><h4>ট্রাস্ট স্ট্রিপ (৪টি)</h4>${[0,1,2,3].map(i=>`<div class="two"><label>শিরোনাম ${i+1}<input name="tt${i}" value="${esc((tr[i]||{}).t||'')}"></label><label>নিচের লেখা ${i+1}<input name="ts${i}" value="${esc((tr[i]||{}).s||'')}"></label></div>`).join('')}</div>
 <div class="pset"><h4>প্রোডাক্ট সেকশন ও নিচের ব্যানার</h4>${f('gridT','প্রোডাক্ট সেকশনের শিরোনাম')}${f('pTitle','ব্যানারের বড় লেখা')}${f('pSub','ব্যানারের ছোট লেখা')}${f('pBtn','ব্যানারের বোতাম')}</div>
 <div class="pset"><h4>রং</h4><div class="two"><label>সোনালি (বোতাম/হাইলাইট)<input type="color" name="c2" value="${esc(U.c2)}"></label><label>নীল (গ্লো/বর্ডার)<input type="color" name="c1" value="${esc(U.c1)}"></label></div></div>
 <button class="btn gold">সেভ করুন</button><button type="button" class="btn ghost" data-a="uiReset">ডিফল্টে ফিরুন</button></form>`},
settings(){const s=D().set;return`<form class="set" id="setF"><label>মার্কেটপ্লেসের নাম<input name="name" value="${esc(s.name)}"></label><div class="two"><label>WhatsApp (কোডসহ)<input name="wa" value="${esc(s.wa)}"></label><label>Telegram<input name="tg" value="${esc(s.tg)}"></label></div><label>সর্বনিম্ন Add Fund (৳)<input name="minFund" type="number" value="${s.minFund}"></label><p class="muted">অ্যাডমিন অ্যাক্সেস: ${ADMIN_EMAILS.map(esc).join(', ')} (Google সাইন ইন)</p>
 ${Object.entries(METHODS).map(([k,m])=>`<div class="pset"><h4><img src="${m.img}" alt="">${m.n}</h4><div class="two"><label>নম্বর<input name="${k}n" value="${esc(s.pay[k].num)}"></label><label>টাইপ<select name="${k}t">${['Personal','Agent','Merchant'].map(t=>`<option ${t===s.pay[k].type?'selected':''}>${t}</option>`).join('')}</select></label></div><label style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="${k}o" style="width:auto" ${s.pay[k].on?'checked':''}> কাস্টমারকে দেখান</label></div>`).join('')}
 <button class="btn gold">Save settings</button><div class="acts"><button type="button" class="btn ghost" data-a="bk">Backup (JSON)</button><label class="btn ghost" style="cursor:pointer">Restore<input type="file" id="rs" accept=".json" hidden></label></div></form>`}};
function modal(t,html,fn){$('#mt').textContent=t;$('#mf').innerHTML=html;$('#modal').classList.add('show');$('#mf').onsubmit=e=>{e.preventDefault();fn(e.target)}}
const shut=()=>$('#modal').classList.remove('show');
function siteForm(id){const s=D().sites.find(x=>x.id===id)||{},kind0=s.kind||'site';imgData=s.image||'';
 modal(id?'Edit Website':'Add Website',`<label>ধরন<select name="kind" id="kd"><option value="site" ${kind0==='site'?'selected':''}>ওয়েবসাইট (Live Demo দেখানো হবে)</option><option value="zip" ${kind0==='zip'?'selected':''}>ZIP ফাইল (শুধু ছবি দেখানো হবে, কেনার পর ডাউনলোড)</option></select></label><label>নাম<input name="name" required value="${esc(s.name)}"></label><div class="two"><label>ক্যাটাগরি<select name="category">${CATS.map(c=>`<option ${c===s.category?'selected':''}>${c}</option>`).join('')}</select></label><label>অফার দাম (৳) — কাস্টমার যা দিবে<input name="price" type="number" min="0" required value="${s.price??''}"></label></div><label>আসল দাম (৳) — কাটা দেখাবে<input name="oldPrice" type="number" min="0" placeholder="ঐচ্ছিক" value="${s.oldPrice??''}"></label><label>বিবরণ<textarea name="desc" required>${esc(s.desc)}</textarea></label><label>ডেমো ছবি — ক্রেতারা শুধু এটাই দেখবে<input type="file" id="fi" accept="image/*"></label><img id="pv" alt="" style="max-height:120px;border-radius:12px" ${imgData?`src="${esc(imgData)}"`:'hidden'}>
 <div id="dbox" ${kind0==='zip'?'hidden':''}><label>Live Demo URL<input name="demo" type="url" placeholder="https://..." value="${esc(s.demo)}"></label></div>
 <div id="zbox" class="zbox" ${kind0==='zip'?'':'hidden'}><label>ডাউনলোড লিংক (Google Drive / Mega) — ফ্রি প্ল্যানে এটাই ব্যবহার করুন; শুধু ক্রেতা পাবে<input name="zlink" type="url" placeholder="https://..."></label>${s.kind==='zip'&&s.fileName?`<p class="muted">বর্তমান ফাইল: ${esc(s.fileName)}${s.fileSize?' ('+fmtSz(s.fileSize)+')':''} — নতুন ফাইল/লিংক দিলে বদলে যাবে।</p>`:''}<label>অথবা ZIP আপলোড (শুধু Firebase Storage চালু থাকলে)<input type="file" id="zf" accept=".zip,.rar,.7z,application/zip,application/x-zip-compressed"></label><div class="prog" id="zp" hidden><i></i></div></div>
 <div class="acts"><button type="button" class="btn ghost" data-close>Cancel</button><button class="btn gold">Save</button></div>`,async f=>{
  const kind=f.kind.value,btn=f.querySelector('button.gold'),o={id:id||uid(),created:s.created||Date.now(),name:f.name.value.trim(),category:f.category.value,price:+f.price.value,oldPrice:+f.oldPrice.value||0,desc:f.desc.value.trim(),image:imgData,demo:kind==='site'?f.demo.value.trim():'',kind};
  if(kind==='zip'){const file=$('#zf').files[0],link=f.zlink.value.trim(),had=s.kind==='zip';
   if(link&&!/^https?:\/\//i.test(link))return DB.toast('লিংক http:// বা https:// দিয়ে শুরু হতে হবে');
   if(!file&&!link&&!had)return DB.toast('ZIP ফাইল আপলোড করুন অথবা ডাউনলোড লিংক দিন');
   btn.disabled=true;btn.textContent='সেভ হচ্ছে…';
   try{if(link){await DB.setDelivery(o.id,{kind:'link',url:link,name:'ডাউনলোড লিংক'});o.fileName='ডাউনলোড লিংক';o.fileSize=0}
    else if(file){$('#zp').hidden=false;const path=await DB.upload(o.id,file,v=>$('#zp i').style.width=Math.round(v*100)+'%');
     await DB.setDelivery(o.id,{kind:'storage',path,name:file.name,size:file.size});o.fileName=file.name;o.fileSize=file.size}
    else{o.fileName=s.fileName;o.fileSize=s.fileSize}}
   catch(e){console.error(e);btn.disabled=false;btn.textContent='Save';$('#zp').hidden=true;return DB.toast(file?'ফাইল আপলোড হয়নি ('+(e.code||e.message)+'). Firebase Storage চালু আছে কিনা দেখুন, অথবা লিংক ব্যবহার করুন।':'সেভ হয়নি: '+(e.code||e.message))}}
  else if(s.kind==='zip')DB.delDelivery(o.id);
  const i=D().sites.findIndex(x=>x.id===id);i<0?D().sites.unshift(o):D().sites[i]=o;DB.save();shut();draw();DB.toast('সংরক্ষিত')});
 $('#kd').onchange=e=>{const z=e.target.value==='zip';$('#zbox').hidden=!z;$('#dbox').hidden=z};
 $('#fi').onchange=e=>e.target.files[0]&&DB.img(e.target.files[0],d=>{imgData=d;$('#pv').src=d;$('#pv').hidden=false})}
const A={
cAdd(){$('#cRows').insertAdjacentHTML('beforeend',`<div class="crow" data-o=""><input name="cn" placeholder="ক্যাটাগরির নাম"><select name="ci">${Object.keys(ICONS).map(k=>`<option>${k}</option>`).join('')}</select><button type="button" class="btn danger sm" data-a="cDel">×</button></div>`)},
cDel(_,el){el.closest('.crow').remove()},
uiReset(){if(!confirm('হোমপেজের সব লেখা, ক্যাটাগরি ও রং ডিফল্টে ফিরবে। নিশ্চিত?'))return;const d=DB.def().set;D().set.ui=d.ui;D().set.cats=d.cats;DB.syncCats();DB.save();draw();DB.toast('ডিফল্টে ফিরেছে')},
sAdd:()=>siteForm(),sEdit:id=>siteForm(id),sDel:id=>{if(confirm('মুছবেন?')){const z=(D().sites.find(s=>s.id===id)||{}).kind==='zip';D().sites=D().sites.filter(s=>s.id!==id);if(z)DB.delDelivery(id);DB.save();draw()}},
oOk(id){const o=D().orders.find(x=>x.id===id);o.status='paid';DB.led('sale',o.price,o.site+' ('+o.name+')',{via:'direct',ref:id});let m='অর্ডার অনুমোদিত';
 if(o.kind==='zip'){if(o.uid){const sx=D().sites.find(x=>x.id===o.siteId)||{},pid=o.uid+'_'+o.siteId;if(!D().purchases.some(p=>p.id===pid))D().purchases.unshift({id:pid,uid:o.uid,siteId:o.siteId,site:o.site,fileName:sx.fileName||'',t:Date.now(),orderId:id});m='অনুমোদিত — ক্রেতা এখন ফাইল ডাউনলোড করতে পারবে'}else m='অনুমোদিত, কিন্তু পুরনো অর্ডারে ইউজার নেই — ফাইল হাতে পাঠান'}
 DB.save();draw();DB.toast(m)},
oNo(id){const o=D().orders.find(x=>x.id===id);o.status='rejected';DB.free(o.trx);D().purchases=D().purchases.filter(p=>p.orderId!==id);DB.save();draw()},oDone(id){D().orders.find(x=>x.id===id).status='done';DB.save();draw()},
oRef(id){const o=D().orders.find(x=>x.id===id);if(!confirm(tk(o.price)+' রিফান্ড করবেন?'))return;o.status='rejected';DB.free(o.trx);D().purchases=D().purchases.filter(p=>p.orderId!==id);
 if(o.method==='wallet')DB.walletTx(o.uid||o.phone,o.price,'রিফান্ড: '+o.site,{email:o.email});DB.led('refund',o.price,'রিফান্ড: '+o.site,{via:o.method==='wallet'?'wallet':'direct',ref:id});DB.save();draw()},
fOk(id){const f=D().funds.find(x=>x.id===id);f.status='approved';DB.walletTx(f.uid||f.phone,f.amt,'Add Fund ('+METHODS[f.method].n+')',{email:f.email,name:f.name});DB.led('topup',f.amt,'Wallet top-up '+(f.email||f.phone)+' · '+METHODS[f.method].n+' '+f.trx,{via:f.method,ref:id});DB.save();draw();DB.toast('ব্যালেন্সে যোগ হয়েছে')},
fNo(id){const f=D().funds.find(x=>x.id===id);f.status='rejected';DB.free(f.trx);DB.save();draw()},
wAdj(p){modal('Adjust '+((D().wallets[p]||{}).email||p),`<label>পরিমাণ (+ বোনাস / − কাটা)<input name="a" type="number" required></label><label>নোট<input name="n" required></label><p class="muted">+ হলে খরচ (বোনাস), − হলে আয় হিসেবে ledger-এ উঠবে।</p><button class="btn gold">Apply</button>`,f=>{const a=+f.a.value;if(!a)return;DB.walletTx(p,a,f.n.value);DB.led(a>0?'expense':'income',Math.abs(a),'Wallet adjust '+((D().wallets[p]||{}).email||p)+': '+f.n.value);DB.save();shut();draw()})},
lAdd(){modal('নতুন এন্ট্রি',`<label>ধরন<select name="t"><option value="expense">খরচ</option><option value="income">আয়</option></select></label><label>পরিমাণ (৳)<input name="a" type="number" min="1" required></label><label>নোট<input name="n" required placeholder="যেমন: হোস্টিং, ডোমেইন"></label><button class="btn gold">Save</button>`,f=>{DB.led(f.t.value,f.a.value,f.n.value,{manual:1});DB.save();shut();draw()})},
csv(){const r=[['Date','Type','Via','Note','Amount'],...D().ledger.map(x=>[new Date(x.t).toISOString(),x.type,x.via||'',(x.note||'').replace(/"/g,'""'),x.amt])];dl('ledger.csv',r.map(a=>a.map(c=>`"${c}"`).join(',')).join('\n'),'text/csv')},
bk(){dl('webbazar-backup.json',JSON.stringify(D()),'application/json')}};
function dl(n,c,t){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+c],{type:t}));a.download=n;a.click()}
document.addEventListener('click',e=>{const t=e.target,a=t.closest('[data-a]');
 if(a){A[a.dataset.a](a.dataset.id,a);return}
 if(t.closest('.nav-b[data-v]'))go(t.closest('.nav-b').dataset.v);
 if(t.matches('[data-close]')||t.classList.contains('shade'))shut()});
document.addEventListener('input',e=>{const t=e.target,k=()=>{const p=t.selectionStart;draw();const n=$('#'+t.id);n&&(n.focus(),n.setSelectionRange(p,p))};
 if(t.id==='lQ'){lf.q=t.value.toLowerCase();k()}if(t.id==='sQ'){sq.q=t.value.toLowerCase();k()}});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='lType'){lf.type=t.value;draw()}if(t.id==='sC'){sq.c=t.value;draw()}
 if(t.id==='rs'&&t.files[0]){const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d.sites||!d.set)throw 0;if(confirm('বর্তমান ডেটা বদলে যাবে। চালিয়ে যান?')){DB.d=d;DB.save();DB.load();draw();DB.toast('Restore সম্পন্ন')}}catch(x){DB.toast('ফাইলটি সঠিক নয়')}};r.readAsText(t.files[0])}});
document.addEventListener('submit',e=>{if(e.target.id!=='uiF')return;e.preventDefault();const f=e.target,s=D().set,g=k=>f[k].value.trim(),ui={...s.ui};
 ['topbar','tagline','searchPh','h1a','h1b','h1c','hsub','cta','heroImg','catT','gridT','pTitle','pSub','pBtn'].forEach(k=>ui[k]=g(k));
 if(ui.heroImg&&!/^https?:\/\//i.test(ui.heroImg))return DB.toast('ছবির লিংক http:// বা https:// দিয়ে শুরু হতে হবে');
 ui.bul=[0,1,2,3].map(i=>g('b'+i)).filter(Boolean);ui.trust=[0,1,2,3].map(i=>({t:g('tt'+i),s:g('ts'+i)}));ui.c1=f.c1.value;ui.c2=f.c2.value;
 const rows=$$('#uiF .crow').map(r=>({n:$('[name=cn]',r).value.trim(),i:$('[name=ci]',r).value,o:r.dataset.o})).filter(c=>c.n);
 if(!rows.length)return DB.toast('অন্তত একটা ক্যাটাগরি রাখুন');
 const ren={};rows.forEach(c=>{if(c.o&&c.o!==c.n)ren[c.o]=c.n});if(Object.keys(ren).length)D().sites.forEach(x=>{if(ren[x.category])x.category=ren[x.category]});
 s.cats=rows.map(({n,i})=>({n,i}));s.ui=ui;DB.syncCats();DB.save();DB.toast('সংরক্ষিত — সাইটে এখনই দেখা যাবে');draw()});
document.addEventListener('submit',e=>{if(e.target.id!=='setF')return;e.preventDefault();const f=e.target,s=D().set;
 Object.assign(s,{name:f.name.value,wa:f.wa.value,tg:f.tg.value,minFund:+f.minFund.value||50});
 for(const k in METHODS)s.pay[k]={num:f[k+'n'].value.trim(),type:f[k+'t'].value,on:f[k+'o'].checked};DB.save();DB.toast('সেটিং সংরক্ষিত')});
$('#addTop').onclick=()=>A.sAdd();$('#sideT').onclick=()=>{$('#side').classList.add('open');$('#bd').classList.add('show')};$('#bd').onclick=closeSide;
addEventListener('storage',()=>{DB.load();if(!$('#modal').classList.contains('show'))draw()});
document.addEventListener('keydown',e=>e.key==='Escape'&&(shut(),closeSide()));
let unlocked=false;
function unlock(){if(unlocked)return;unlocked=true;$('#lock').hidden=true;go('dashboard')}
const lockMsg=(m,out)=>{$('#lkMsg').textContent=m;$('#aOut').hidden=!out};
$('#logout').onclick=()=>{DB.logout().then(()=>location.reload())};
$('#aOut').onclick=()=>DB.logout().then(()=>location.reload());
$('#aLogin').onclick=async()=>{$('#pinE').textContent='';try{await DB.login()}catch(x){console.error(x);$('#pinE').textContent=authErr(x)}};
DB.onAuth=u=>{if(DB.isAdmin){unlock();return}
 if(unlocked)return location.reload();
 $('#lock').hidden=false;$('#aLogin').hidden=!!u;
 lockMsg(u?u.email+' — এই অ্যাকাউন্টের অ্যাডমিন অ্যাক্সেস নেই।':'অ্যাডমিন Gmail দিয়ে সাইন ইন করুন',!!u)};
DB.onSync=()=>{const x=document.activeElement;if(!$('#lock').hidden||$('#modal').classList.contains('show')||(x&&x.matches('input,textarea,select')))return;draw()};
