/* admin.js-এর পরে লোড হয়: টাকা যোগ/কাটা এখন Firestore transaction-এ */
(()=>{
const entry=(amt,note)=>({id:'TX'+uid().toUpperCase(),t:Date.now(),amt,note});
const logRow=(act,ref)=>({t:Date.now(),by:DB.u.email,act,ref:String(ref||'')});
function put(t,p,w,items,meta){let bal=+w.bal||0,tx=w.tx||[];for(const e of items){bal+=e.amt;if(bal<0)throw new Error('ব্যালেন্স যথেষ্ট নয়');tx=[{...e,bal},...tx]}
 const{f,db}=DB.fs;t.set(f.doc(db,'wallets',p),{...w,uid:p,email:meta.email||w.email||'',name:meta.name||w.name||'',bal,tx:tx.slice(0,300)})}
const led=(t,type,amt,note,extra)=>{const{f,db}=DB.fs,id=uid();t.set(f.doc(db,'ledger',id),{id,t:Date.now(),type,amt,note,...extra})};
const log=(t,act,ref)=>{const{f,db}=DB.fs;t.set(f.doc(db,'adminlog',uid()),logRow(act,ref))};
async function run(fn,ok){try{await DB.fs.f.runTransaction(DB.fs.db,fn);DB.toast(ok);setTimeout(draw,500)}catch(e){console.error(e);DB.toast(e.message)}}
A.fOk=id=>run(async t=>{const{f,db}=DB.fs,fr=f.doc(db,'funds',id),x=(await t.get(fr)).data();
 if(!x||x.status!=='pending')throw new Error('এই রিকোয়েস্ট আগেই নিষ্পত্তি হয়েছে');
 const trx=String(x.trx).toUpperCase(),tr=f.doc(db,'trxpaid',trx),p=x.uid||x.phone,ws=await t.get(f.doc(db,'wallets',p));
 if((await t.get(tr)).exists()||DB.d.funds.some(k=>k.id!==id&&k.status==='approved'&&k.trx===x.trx)||DB.d.orders.some(o=>o.trx===x.trx&&['paid','done'].includes(o.status)))throw new Error('এই TrxID আগেই ব্যবহার হয়েছে');
 if(!confirm(`${METHODS[x.method].n}-এ TrxID ${trx} দিয়ে ${tk(x.amt)} সত্যিই পেয়েছেন?`))throw new Error('অনুমোদন বাতিল');
 const b=DB.d.set.bonus||{},bn=b.pct>0&&x.amt>=b.min?Math.floor(x.amt*b.pct/100):0,items=[entry(x.amt,'Add Fund ('+METHODS[x.method].n+' '+trx+')')];
 if(bn)items.push(entry(bn,'বোনাস: টপআপ '+b.pct+'%'));
 put(t,p,ws.data()||{},items,x);t.update(fr,{status:'approved'});t.set(tr,{t:Date.now(),fund:id});
 led(t,'topup',x.amt,'Wallet top-up '+(x.email||p)+' '+trx,{via:x.method,ref:id});if(bn)led(t,'expense',bn,'Top-up bonus '+(x.email||p),{ref:id});
 log(t,'টপআপ অনুমোদন '+tk(x.amt),id)},'ব্যালেন্সে যোগ হয়েছে');
A.wAdj=p=>modal('বোনাস / কাটা',`<label>পরিমাণ (+ বোনাস / − কাটা)<input name="a" type="number" required></label><label>নোট<input name="n" required></label><button class="btn gold">Apply</button>`,form=>{const a=+form.a.value,n=form.n.value;if(!a)return;shut();
 run(async t=>{const{f,db}=DB.fs,w=(await t.get(f.doc(db,'wallets',p))).data()||{};put(t,p,w,[entry(a,(a>0?'বোনাস: ':'কর্তন: ')+n)],{});led(t,a>0?'expense':'income',Math.abs(a),'Wallet adjust '+(w.email||p)+': '+n,{});log(t,'অ্যাডজাস্ট '+a+' ('+n+')',p)},'ওয়ালেট আপডেট হয়েছে')});
for(const[name,list]of Object.entries({fNo:'funds',oOk:'orders',oNo:'orders',oRef:'orders',wdOk:'withdraws',wdNo:'withdraws'})){const old=A[name];A[name]=id=>{const st=()=>(DB.d[list].find(x=>x.id===id)||{}).status,was=st();old(id);
 if(st()!==was){const{f,db}=DB.fs;f.setDoc(f.doc(db,'adminlog',uid()),logRow(name+' → '+st(),id)).catch(console.error)}}}
const view=V.wallets;
V.wallets=()=>{const b=DB.d.set.bonus||{pct:0,min:100},hist=Object.values(DB.d.wallets).flatMap(w=>(w.tx||[]).filter(x=>x.note.startsWith('বোনাস')).map(x=>({...x,who:w.email}))).sort((a,c)=>c.t-a.t).slice(0,30);
 setTimeout(async()=>{const{f,db}=DB.fs,s=await f.getDocs(f.query(f.collection(db,'adminlog'),f.orderBy('t','desc'),f.limit(30))),el=$('#alog');if(el)el.innerHTML=s.docs.map(d=>d.data()).map(x=>`<p>${fmtT(x.t)} · ${esc(x.by)} · ${esc(x.act)} <small class="muted">${esc(x.ref)}</small></p>`).join('')||'<p>কোনো লগ নেই</p>'});
 return`<p><label>টপআপ বোনাস % <input id="bp" type="number" min="0" max="100" value="${+b.pct}"></label> <label>সর্বনিম্ন ৳ <input id="bm" type="number" min="0" value="${+b.min}"></label> <button class="btn gold sm" id="bsave">সেভ</button></p>${view()}<h3>বোনাস হিস্ট্রি</h3>${hist.map(x=>`<p>${fmtT(x.t)} · ${esc(x.who||'')} · ${tk(x.amt)} · ${esc(x.note)}</p>`).join('')||'<p>এখনো নেই</p>'}<h3>Admin Activity Log</h3><div id="alog">লোড হচ্ছে…</div>`};
document.addEventListener('click',e=>{if(e.target.id!=='bsave')return;DB.d.set.bonus={pct:Math.min(100,Math.max(0,+$('#bp').value||0)),min:Math.max(0,+$('#bm').value||0)};DB.save();DB.toast('বোনাস সেটিং সেভ হয়েছে')});
})();
