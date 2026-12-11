/* Add Money — আলাদা পেমেন্ট স্ক্রিন (store.js ও wallet.js-এর পরে লোড হয়)
   নিয়ম: ইউজার শুধু "pending" রিকোয়েস্ট পাঠায়। অ্যাডমিন যাচাই করে Approve না করলে ওয়ালেটে টাকা যোগ হয় না। */
(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
#addm .sheet{border:1px solid #2f7bff88;box-shadow:0 0 40px #2f7bff55;background:linear-gradient(180deg,#0b1c58,#06123a)}
.am-top{display:flex;align-items:center;gap:10px;margin-bottom:6px}.am-top h2{margin:0;flex:1}
.am-back{border:1px solid #2f7bff66;background:#0a1a4f;color:#fff;border-radius:10px;width:36px;height:36px;font-size:1.1rem;cursor:pointer}
.am-hero{display:grid;justify-items:center;text-align:center;gap:4px;padding:6px 0 10px}
.am-hero .am-ic{font-size:2.6rem;filter:drop-shadow(0 0 14px #ffc61a99)}
.am-hero b{font-size:1.15rem}.am-hero small{color:var(--mu)}
.am-amt{display:flex;align-items:center;gap:8px;background:#fff;border-radius:14px;padding:4px 14px;border:2px solid var(--blue);box-shadow:0 0 18px #2f7bff55}
.am-amt span{color:#0a1740;font-weight:800;font-size:1.4rem}
#addm .am-amt input{border:0;background:transparent;color:#0a1740;font-size:1.5rem;font-weight:800;padding:8px 0;min-width:0;width:100%}
#addm .am-amt input:focus{outline:none}
.am-chips{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}
.am-chips button{flex:1;min-width:64px;padding:8px 6px;border-radius:10px;border:1px solid #2f7bff66;background:#0a1a4f;color:#fff;font:inherit;font-weight:700;cursor:pointer}
.am-chips button:hover{border-color:var(--gold);color:var(--gold)}
.am-lbl{font-weight:700;margin:10px 0 6px;display:block}
.am-box{border:2px dashed var(--c,#2f7bff);border-radius:14px;padding:12px 14px;background:#0a1a4f;display:grid;gap:8px}
.am-num{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#fff1f7;color:#0a1740;border-radius:12px;padding:10px 12px}
.am-num b{font-size:1.35rem;letter-spacing:.04em}.am-num button{border:0;background:#0a1a4f;color:#fff;border-radius:8px;padding:8px 12px;font:inherit;font-weight:700;cursor:pointer}
.am-sum{display:flex;justify-content:space-between;align-items:center;gap:10px}.am-sum b{color:var(--gold);font-size:1.3rem}
.am-ol{margin:0;padding-left:20px;color:var(--mu);display:grid;gap:3px}
.am-ok{display:grid;justify-items:center;text-align:center;gap:8px;padding:14px 4px}
.am-ok .am-big{width:84px;height:84px;border-radius:50%;display:grid;place-items:center;font-size:2.6rem;color:#fff;background:radial-gradient(circle,#22c55e,#15803d);box-shadow:0 0 34px #22c55e99}
.am-ok.pend .am-big{background:radial-gradient(circle,#ffd978,#f0a92e);box-shadow:0 0 34px #ffc61a99;color:#3a2600}
.am-ok h3{font-size:1.4rem;margin:0}.am-ok p{margin:0;color:var(--mu)}
.am-warn{padding:8px 12px;border-radius:10px;background:#ffc61a1f;border:1px solid #ffc61a66;color:#ffe27a;font-size:.9rem}
.am-list{display:grid;gap:6px;margin-top:6px}.am-list>div{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 12px;border-radius:12px;background:#0a1a4f;border:1px solid #2f7bff33}
#wMain #amOpen{margin-top:2px}
.wdash #wForm{display:none!important}
</style>`);
document.body.insertAdjacentHTML('beforeend',`<div class="shade" id="addm"><div class="sheet"><button class="x" data-close aria-label="Close">×</button><div id="amBody"></div></div></div>`);
let step=1,amt='',last=null;
const body=$('#amBody'),FS={pending:['যাচাই চলছে','pending'],approved:['সফল','done'],rejected:['বাতিল','rejected']};
const mine=()=>DB.u?DB.d.funds.filter(f=>f.uid===DB.u.uid).sort((a,b)=>b.t-a.t):[];
const list=()=>{const l=mine().slice(0,5);return l.length?`<span class="am-lbl">আপনার সাম্প্রতিক রিকোয়েস্ট</span><div class="am-list">${l.map(f=>{const s=FS[f.status]||[esc(f.status),'pending'];return`<div><span>${tk(f.amt)} · ${esc((METHODS[f.method]||{}).n||f.method)}<br><small class="muted">${fmtT(f.t)} · ${esc(f.trx)}</small></span><span class="st ${s[1]}">${s[0]}</span></div>`}).join('')}</div>`:''};
function render(){
 const min=+S().minFund||0;
 if(step===1){
  body.innerHTML=`<div class="am-top"><h2>Add Money</h2></div><div class="am-hero"><span class="am-ic">👛</span><b>Add Money to Wallet</b><small>কত টাকা যোগ করতে চান লিখুন (সর্বনিম্ন ${tk(min)})</small></div>
  <div class="am-amt"><span>৳</span><input id="amIn" type="number" inputmode="numeric" min="${min}" placeholder="500" value="${esc(amt)}" autocomplete="off"></div>
  <div class="am-chips">${[100,200,500,1000].map(v=>`<button type="button" data-q="${v}">${tk(v)}</button>`).join('')}</div>
  <span class="am-lbl">Select Payment Method</span><div class="pm" id="amPm"></div><p class="err" id="amErr"></p>
  <button class="btn gold block" id="amNext" type="button">Proceed to Pay →</button><div id="amList">${list()}</div>`;
  addM=pm($('#amPm'),addM,0,false);
 }else if(step===2){
  const m=METHODS[addM],p=S().pay[addM];
  body.innerHTML=`<div class="am-top"><button class="am-back" id="amBack" type="button" aria-label="Back">←</button><h2>Payment</h2></div>
  <div class="pm" style="grid-template-columns:1fr;--c:${m.c}"><label style="--c:${m.c}"><input type="radio" checked><span style="height:64px"><img src="${m.img}" alt="${m.n}" style="max-height:44px"></span></label></div>
  <div class="am-sum" style="margin-top:10px"><span>Payment Amount</span><b>${tk(amt)}</b></div>
  <div class="am-box" style="--c:${m.c}"><span>${m.n} ${esc(p.type)} নম্বরে <b>Send Money</b> করুন:</span><div class="am-num"><b id="amNo">${esc(p.num)}</b><button type="button" id="amCopy">কপি</button></div>
  <ol class="am-ol"><li>${m.n} অ্যাপ থেকে ঠিক ${tk(amt)} Send Money করুন</li><li>সফল হলে Transaction ID (TrxID) কপি করুন</li><li>নিচে নম্বর ও TrxID দিয়ে Submit করুন</li></ol></div>
  <label>যে নম্বর থেকে টাকা পাঠিয়েছেন<input id="amSender" inputmode="numeric" placeholder="01XXXXXXXXX" autocomplete="off"></label>
  <label>Transaction ID<input id="amTrx" placeholder="Enter TrxID here" autocapitalize="characters" autocomplete="off"></label>
  <p class="am-warn">অ্যাডমিন যাচাই না করা পর্যন্ত ওয়ালেটে টাকা যোগ হবে না।</p><p class="err" id="amErr"></p>
  <button class="btn gold block" id="amSubmit" type="button">Submit Payment</button>`;
 }else if(step===3){
  body.innerHTML=`<div class="am-ok pend"><div class="am-big">⏳</div><h3>Payment Submitted!</h3><p>আপনার পেমেন্ট যাচাই চলছে। অ্যাডমিন নিশ্চিত করলেই ${tk(last.amt)} ওয়ালেটে যোগ হবে।</p><span class="st pending">যাচাই চলছে</span><p><small>${esc(METHODS[last.method].n)} · TrxID ${esc(last.trx)}</small></p></div>
  <button class="btn gold block" id="amWal" type="button">ওয়ালেটে যান</button>`;
 }else{
  body.innerHTML=`<div class="am-ok"><div class="am-big">✓</div><h3>Payment Successful!</h3><p>${tk(last.amt)} আপনার ওয়ালেটে যোগ হয়েছে।</p><span class="st done">সফল</span><p>বর্তমান ব্যালেন্স: <b style="color:var(--gold)">${tk(myBal())}</b></p></div><button class="btn gold block" id="amWal" type="button">View My Wallet</button>`;
 }}
function openAdd(){if(!DB.u){pendingBuy=null;walletView();return openM('#wal')}step=1;amt='';render();closeAll();openM('#addm')}
async function submit(){const err=m=>($('#amErr').textContent=m,false),b=$('#amSubmit'),
  s=normPhone($('#amSender').value),x=$('#amTrx').value.trim().toUpperCase(),a=+amt;
 if(!DB.u)return err('আগে সাইন ইন করুন');
 if(!(a>=(+S().minFund||0)))return err('সর্বনিম্ন '+tk(S().minFund)+' যোগ করা যায়');
 if(!validPhone(s))return err('প্রেরকের সঠিক ১১ ডিজিটের নম্বর দিন');
 if(!/^[A-Z0-9]{8,12}$/.test(x))return err('TrxID ৮–১২ অক্ষরের (ইংরেজি অক্ষর/সংখ্যা) হতে হবে');
 b.disabled=true;
 try{if(await DB.trxTaken(x)){b.disabled=false;return err('এই TrxID আগেই ব্যবহার হয়েছে')}
  const f={id:uid(),t:Date.now(),uid:DB.u.uid,email:DB.u.email,name:DB.u.name,phone:s,amt:a,method:addM,sender:s,trx:x,status:'pending'};
  DB.d.funds.unshift(f);DB.save();DB.claim(x);seen[f.id]='pending';last=f;step=3;render()}
 catch(e){console.error(e);b.disabled=false;err(e.message||'কিছু ভুল হয়েছে, আবার চেষ্টা করুন')}}
document.addEventListener('click',e=>{const t=e.target;
 if(t.closest('#wBtn i')){e.stopPropagation();e.preventDefault();return openAdd()}
 if(t.closest('#amOpen')){return openAdd()}
 if(!t.closest('#addm'))return;
 if(t.dataset.q){amt=t.dataset.q;$('#amIn').value=amt}
 if(t.id==='amNext'){const a=+$('#amIn').value,min=+S().minFund||0;if(!(a>=min&&a>0))return $('#amErr').textContent='সর্বনিম্ন '+tk(min)+' লিখুন';if(!addM)return $('#amErr').textContent='কোনো পেমেন্ট মাধ্যম চালু নেই';amt=String(Math.floor(a));step=2;render()}
 if(t.id==='amBack'){step=1;render()}
 if(t.id==='amCopy'){const n=$('#amNo').textContent;(navigator.clipboard?navigator.clipboard.writeText(n):Promise.reject()).then(()=>DB.toast('নম্বর কপি হয়েছে')).catch(()=>{const r=document.createRange();r.selectNodeContents($('#amNo'));getSelection().removeAllRanges();getSelection().addRange(r);DB.toast('নম্বর সিলেক্ট হয়েছে — কপি করুন')})}
 if(t.id==='amSubmit')submit();
 if(t.id==='amWal'){closeAll();tab='hist';walletView();openM('#wal')}
},true);
/* ওয়ালেট ড্যাশবোর্ডে Add Money বাটন + মেনুর Add Money */
const wv=walletView;walletView=function(){wv();if(!DB.u)return;if(!$('#amOpen')){const b=document.createElement('button');b.id='amOpen';b.type='button';b.className='btn gold block';b.textContent='+ Add Money';$('#wMain .wal').after(b)}};
const nb=$('.wnav [data-w="add"]');if(nb)nb.addEventListener('click',e=>{e.stopPropagation();openAdd()});
const st1=setTab;setTab=function(t){st1(t==='add'?'hist':t)};tab='hist';
/* অ্যাডমিন Approve করলে স্বয়ংক্রিয় সফল স্ক্রিন / টোস্ট */
const seen={};let first=true;
const prev=DB.onSync;DB.onSync=()=>{prev&&prev();
 for(const f of mine()){const was=seen[f.id];seen[f.id]=f.status;
  if(!first&&was==='pending'&&f.status==='approved'){if($('#addm').classList.contains('show')&&step===3&&last&&last.id===f.id){step=4;render()}else DB.toast('পেমেন্ট সফল! '+tk(f.amt)+' ওয়ালেটে যোগ হয়েছে')}
  if(!first&&was==='pending'&&f.status==='rejected')DB.toast('একটি পেমেন্ট রিকোয়েস্ট বাতিল হয়েছে')}
 if(DB.u)first=false;
 if($('#addm').classList.contains('show')&&step===1){const l=$('#amList');if(l)l.innerHTML=list()}};
})();
