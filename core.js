/* WebBazar core — shared data layer.
   Firebase (Firestore + Google Auth + Storage) is the source of truth; localStorage is only a cache. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tk=n=>'৳'+Number(n||0).toLocaleString('en-US');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const fmtT=t=>new Date(t).toLocaleString('en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});
const fmtSz=b=>!b?'':b>=1048576?(b/1048576).toFixed(1)+' MB':Math.max(1,Math.round(b/1024))+' KB';
const METHODS={bkash:{n:'bKash',c:'#e2136e',img:'bkash.png?v=6'},nagad:{n:'Nagad',c:'#f26522',img:'nagad.png?v=6'},rocket:{n:'Rocket',c:'#8c3494',img:'rocket.png?v=6'}};
const CATS=['Gaming','E-commerce','Tournament','Top-Up','Business','Portfolio'],CATICON={};
const ICONS={"globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18\"/>", "code": "<path d=\"M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14\"/>", "doc": "<path d=\"M7 3h7l4 4v14H7z\"/><path d=\"M14 3v4h4M10 12h5M10 16h5\"/>", "image": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"1.6\"/><path d=\"M4 18l5-5 4 4 3-3 4 4\"/>", "gamepad": "<rect x=\"2.5\" y=\"8\" width=\"19\" height=\"9\" rx=\"4.5\"/><path d=\"M7.5 10.5v4M5.5 12.5h4\"/><circle cx=\"15.5\" cy=\"11.5\" r=\".8\"/><circle cx=\"18\" cy=\"13.5\" r=\".8\"/>", "gear": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1\"/>", "play": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M10 9l5 3-5 3z\"/>", "cube": "<path d=\"M12 3l8 4.5v9L12 21l-8-4.5v-9z\"/><path d=\"M4 7.5l8 4.5 8-4.5M12 12v9\"/>", "bolt": "<path d=\"M13 2L4 14h7l-1 8 9-12h-7z\"/>", "shield": "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/><path d=\"M8.5 12l2.5 2.5L16 9.5\"/>", "headset": "<path d=\"M4 14v-2a8 8 0 0 1 16 0v2\"/><rect x=\"3\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.5\"/><rect x=\"17\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.5\"/><path d=\"M19 20c0 1.5-2 2-5 2\"/>", "thumb": "<path d=\"M7 11v9H4v-9zM7 11l4-8c2 0 3 1.5 2.5 3.5L13 9h6a2 2 0 0 1 2 2.4l-1.2 6A2 2 0 0 1 17.8 19H7\"/>", "cart": "<circle cx=\"9\" cy=\"20\" r=\"1.5\"/><circle cx=\"18\" cy=\"20\" r=\"1.5\"/><path d=\"M2 3h3l2.5 12h11L21 7H6\"/>", "grid": "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/>", "trophy": "<path d=\"M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 21h8M10 17h4v4h-4z\"/>", "star": "<path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"/>", "gift": "<rect x=\"3\" y=\"9\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M12 9v12M3 13h18M12 9c-3 0-5-1-5-3a2 2 0 0 1 3.5-1.2L12 9zM12 9c3 0 5-1 5-3a2 2 0 0 0-3.5-1.2z\"/>", "phone": "<rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"2.5\"/><path d=\"M11 18.5h2\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-4-4\"/>"};
const ico=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]||ICONS.grid}</svg>`;
const FB={apiKey:"AIzaSyBErItxQJRjuUdxe-xodQCyhmoLugpp7h8",authDomain:"webbazar-e605f.firebaseapp.com",projectId:"webbazar-e605f",storageBucket:"webbazar-e605f.firebasestorage.app",messagingSenderId:"158799463398",appId:"1:158799463398:web:d12c127f4a78a5b6594c27"};
/* শুধু এই Gmail দিয়ে সাইন ইন করলে অ্যাডমিন প্যানেল খুলবে। বদলাতে হলে firestore.rules ও storage.rules-এও একই ইমেইল বদলাতে হবে। */
const ADMIN_EMAILS=['diamondbdff@gmail.com'];
const FBV='https://www.gstatic.com/firebasejs/10.12.0/';
const PERSONAL=['orders','funds','ledger','purchases','withdraws','tickets'];
/* ফোনে ডেস্কটপ-লুক: viewport আগে থেকেই ফিক্সড-উইডথ, তাই পপআপ/টোস্ট বড় করে দেখাতে এই ক্লাস লাগে */
if(Math.min(screen.width,screen.height)<900)document.documentElement.classList.add('mob');
const ADM_PAGE=!!document.getElementById('lockF');
const AUTH_ERR={'auth/unauthorized-domain':'এই ওয়েবসাইটের ডোমেইন Firebase → Authentication → Settings → Authorized domains-এ যোগ করা হয়নি।','auth/operation-not-allowed':'Firebase-এ Google সাইন-ইন চালু করা হয়নি (Authentication → Sign-in method → Google)।','auth/network-request-failed':'ইন্টারনেট সংযোগ চেক করুন।','auth/popup-blocked':'ব্রাউজার পপআপ ব্লক করেছে। পপআপ অনুমতি দিন।'};
const authErr=e=>AUTH_ERR[e&&e.code]||('সাইন ইন হয়নি: '+((e&&(e.code||e.message))||'অজানা ত্রুটি'));
const DB={k:ADM_PAGE?'webbazar_v6a':'webbazar_v6',d:null,fs:null,u:null,adm:ADM_PAGE,isAdmin:false,onSync:null,onAuth:null,_snap:{},_un:[],_cq:[],_st:null,
 def:()=>({sites:[],orders:[],funds:[],wallets:{},ledger:[],purchases:[],withdraws:[],tickets:[],reviews:[],coupons:[],slides:[],owner:'',
  set:{name:'WebBazar',wa:'8801XXXXXXXXX',tg:'yourtelegram',minFund:50,
   cats:[{n:'Gaming',i:'gamepad'},{n:'E-commerce',i:'cart'},{n:'Tournament',i:'trophy'},{n:'Top-Up',i:'bolt'},{n:'Business',i:'cube'},{n:'Portfolio',i:'image'}],
   ui:{topbar:'প্রিমিয়াম ডিজিটাল প্রোডাক্ট • ইনস্ট্যান্ট ডাউনলোড • ২৪/৭ সাপোর্ট',tagline:'কিনুন • ডাউনলোড • এগিয়ে যান',searchPh:'প্রোডাক্ট খুঁজুন...',h1a:'আপনার #১',h1b:'ডিজিটাল',h1c:'মার্কেটপ্লেস',hsub:'প্রিমিয়াম ওয়েবসাইট, ZIP ফাইল ও আরও অনেক কিছু — সেরা দামে!',bul:['ইনস্ট্যান্ট ডেলিভারি','১০০% নিরাপদ','সাশ্রয়ী দাম','২৪/৭ সাপোর্ট'],cta:'এখনই কিনুন',heroImg:'',trust:[{t:'ইনস্ট্যান্ট ডেলিভারি',s:'দ্রুত ফাইল পান'},{t:'১০০% নিরাপদ',s:'সুরক্ষিত ও বিশ্বস্ত'},{t:'২৪/৭ সাপোর্ট',s:'সবসময় পাশে'},{t:'সেরা দাম',s:'নিশ্চিন্তে কিনুন'}],catT:'আমাদের ক্যাটাগরি',gridT:'সেরা বিক্রিত প্রোডাক্ট',pTitle:'স্মার্টভাবে কিনুন, বেশি সাশ্রয় করুন!',pSub:'আপনার বিশ্বস্ত ডিজিটাল স্টোর',pBtn:'কেনাকাটা শুরু করুন',c1:'#2f7bff',c2:'#ffc61a'},
   pay:{bkash:{num:'01XXXXXXXXX',type:'Personal',on:true},nagad:{num:'01XXXXXXXXX',type:'Personal',on:true},rocket:{num:'01XXXXXXXXXX',type:'Personal',on:true}}}}),
 load(){let d=null;try{d=JSON.parse(localStorage.getItem(this.k))}catch(e){}
  if(!d&&this.adm)try{d=JSON.parse(localStorage.getItem('webbazar_v5'))}catch(e){} /* পুরনো ক্যাশ থেকে ডেটা হারাবে না */
  const D=this.def();d={...D,...(d||{})};d.set=this.mergeSet(d.set);
  [...PERSONAL,'reviews','coupons','slides'].forEach(c=>{if(!Array.isArray(d[c]))d[c]=[]});if(!Array.isArray(d.sites))d.sites=[];if(!d.wallets||typeof d.wallets!=='object')d.wallets={};
  this.d=d;this.syncCats();return d},
 mergeSet(v){const D=this.def().set;v=v||{};const s={...D,...v,pay:{...D.pay,...(v.pay||{})},ui:{...D.ui,...(v.ui||{})},cats:(Array.isArray(v.cats)&&v.cats.length)?v.cats:D.cats};delete s.pin;return s},
 syncCats(){const c=(this.d.set.cats||[]).filter(x=>x&&x.n);CATS.length=0;c.forEach(x=>{CATS.push(x.n);CATICON[x.n]=x.i})},
 cache(){try{localStorage.setItem(this.k,JSON.stringify(this.d))}catch(e){}},
 save(){this.cache();this.push()},
 /* ---------- sync ---------- */
 own(c){return this.adm||['orders','funds','withdraws','tickets'].includes(c)},
 seed(){const m=a=>Object.fromEntries(a.map(x=>[x.id,JSON.stringify(x)]));this._snap={sites:m(this.d.sites),orders:m(this.d.orders),funds:m(this.d.funds),ledger:m(this.d.ledger),purchases:m(this.d.purchases),withdraws:m(this.d.withdraws),tickets:m(this.d.tickets),reviews:m(this.d.reviews),coupons:m(this.d.coupons),slides:m(this.d.slides),wallets:Object.fromEntries(Object.entries(this.d.wallets).map(([p,w])=>[p,JSON.stringify(w)]))}},
 push(){if(!this.fs||!this.u)return;const{f,db}=this.fs,A=this.isAdmin;
  const fail=(old,id)=>e=>{delete old[id];console.error(e);this.toast('সার্ভারে সেভ হয়নি: '+(e.code||e.message))};
  const map=a=>Object.fromEntries(a.map(x=>[x.id,JSON.stringify(x)]));
  const sync=(c,cur)=>{const old=this._snap[c]||(this._snap[c]={});
   for(const id in cur)if(old[id]!==cur[id]){old[id]=cur[id];f.setDoc(f.doc(db,c,id),JSON.parse(cur[id])).catch(fail(old,id))}
   if(A)for(const id in old)if(!(id in cur)){delete old[id];f.deleteDoc(f.doc(db,c,id)).catch(e=>console.error(e))}};
  /* কাস্টমার শুধু নিজের pending order/fund পাঠায়; ওয়ালেট-পেমেন্ট আলাদা ব্যাচে (walletBuy) যায় */
  (A?['sites','orders','funds','ledger','purchases','withdraws','tickets','reviews','coupons','slides']:['orders','funds','withdraws','tickets']).forEach(c=>sync(c,map(this.d[c])));
  if(A){const w={},sw=this._snap.wallets||{};for(const p in this.d.wallets){const x=this.d.wallets[p];if(!x.bal&&!(x.tx||[]).length&&!(p in sw))continue;w[p]=JSON.stringify(x)}sync('wallets',w);
   const s=JSON.stringify(this.d.set);if(this._snap.settings!==s){this._snap.settings=s;f.setDoc(f.doc(db,'settings','main'),JSON.parse(s)).catch(e=>{this._snap.settings='';console.error(e);this.toast('সার্ভারে সেভ হয়নি: '+(e.code||e.message))})}}},
 apply(n,s){
  if(n==='settings'){const m=s.docs.find(d=>d.id==='main');if(m){this.d.set=this.mergeSet(m.data());this.syncCats();this._snap.settings=JSON.stringify(this.d.set)}}
  else if(n==='wallets'){const o={},sn={};s.docs.forEach(d=>{o[d.id]=d.data();sn[d.id]=JSON.stringify(o[d.id])});const old=this._snap.wallets||{};for(const p in this.d.wallets)if(!(p in o)&&!(p in old))o[p]=this.d.wallets[p];this.d.wallets=o;this._snap.wallets=sn}
  else{const a=s.docs.map(d=>({...d.data(),id:d.id})),ids=new Set(a.map(x=>x.id)),old=this._snap[n]||{};
   const keep=this.own(n)?(this.d[n]||[]).filter(x=>!ids.has(x.id)&&!(x.id in old)):[];
   this.d[n]=[...a,...keep].sort((x,y)=>(y.t||y.created||0)-(x.t||x.created||0));this._snap[n]=Object.fromEntries(a.map(x=>[x.id,JSON.stringify(x)]))}
  this.cache()},
 async connect(){
  try{const[a,f,A]=await Promise.all([import(FBV+'firebase-app.js'),import(FBV+'firebase-firestore.js'),import(FBV+'firebase-auth.js')]);
   const app=a.initializeApp(FB),db=f.getFirestore(app),auth=A.getAuth(app);this.fs={f,db,A,auth,app};this.seed();
   /* ওয়েবসাইটের তালিকা ও সেটিং সবাই দেখতে পারে (লগইন ছাড়াই) */
   ['sites','settings','slides'].forEach(n=>f.onSnapshot(f.collection(db,n),s=>{this.apply(n,s);this.onSync&&this.onSync()},e=>console.error(e)));
   /* অনুমোদিত রিভিউ সবাই দেখতে পারে (অ্যাডমিন পেজে সব রিভিউ আলাদা লোড হয়) */
   if(!this.adm)f.onSnapshot(f.query(f.collection(db,'reviews'),f.where('status','==','approved')),s=>{this.apply('reviews',s);this.onSync&&this.onSync()},e=>console.error(e));
   A.onAuthStateChanged(auth,u=>this.setUser(u))}
  catch(e){console.error(e);this._ok()}},
 setUser(u){
  this._un.forEach(x=>x());this._un=[];
  this.u=u?{uid:u.uid,email:(u.email||'').toLowerCase(),name:u.displayName||'',photo:u.photoURL||'',verified:!!u.emailVerified}:null;
  this.isAdmin=!!(this.u&&this.u.verified&&ADMIN_EMAILS.includes(this.u.email));
  const who=this.u?this.u.uid:'';
  /* অন্য কেউ সাইন ইন করলে আগের ব্যবহারকারীর ক্যাশ করা ডেটা মুছে ফেলা হয় */
  if(this.adm?!this.isAdmin:(this.d.owner||'')!==who){PERSONAL.forEach(c=>{this.d[c]=[];this._snap[c]={}});this.d.wallets={};this._snap.wallets={}}
  if(!this.adm)this.d.owner=who;
  this.cache();
  if(this.u){if(this.adm){if(this.isAdmin)this.subAdmin()}else this.subUser();const q=this._cq;this._cq=[];q.forEach(x=>this.claim(x));this.push()}
  this.onAuth&&this.onAuth(this.u);this._ok();this.onSync&&this.onSync()},
 subUser(){const{f,db}=this.fs,id=this.u.uid,er=e=>console.error(e),on=(q,fn)=>this._un.push(f.onSnapshot(q,fn,er));
  on(f.doc(db,'wallets',id),s=>{if(s.exists()){this.d.wallets[id]=s.data();(this._snap.wallets=this._snap.wallets||{})[id]=JSON.stringify(s.data());this.cache();this.onSync&&this.onSync()}});
  ['orders','funds','purchases','withdraws','tickets'].forEach(c=>on(f.query(f.collection(db,c),f.where('uid','==',id)),s=>{this.apply(c,s);this.onSync&&this.onSync()}))},
 async subAdmin(){const{f,db}=this.fs,all=['slides','sites','orders','funds','ledger','wallets','purchases','withdraws','tickets','reviews','coupons','settings'],live=['orders','funds','ledger','wallets','purchases','withdraws','tickets','reviews','coupons'];
  let snaps;try{snaps=await Promise.all(all.map(n=>f.getDocs(f.collection(db,n))))}catch(e){console.error(e);this.toast('অ্যাডমিন ডেটা লোড হয়নি: '+(e.code||e.message)+' — firestore.rules পাবলিশ করেছেন তো?');return}
  const hasLocal=['sites','orders','funds','ledger'].some(c=>this.d[c].length)||Object.keys(this.d.wallets).length;
  if(hasLocal&&snaps.every(s=>s.empty)){this._snap={};[...this.d.orders,...this.d.funds].forEach(x=>x.trx&&x.status!=='rejected'&&this.claim(x.trx));this.push();this.toast('পুরনো ডেটা Firebase-এ আপলোড হয়েছে')}
  else snaps.forEach((s,i)=>this.apply(all[i],s));
  live.forEach(n=>this._un.push(f.onSnapshot(f.collection(db,n),s=>{this.apply(n,s);this.onSync&&this.onSync()},e=>console.error(e))));
  this.onSync&&this.onSync()},
 async login(){if(!this.fs)throw{code:'auth/network-request-failed'};const{A,auth}=this.fs,p=new A.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});
  try{await A.signInWithPopup(auth,p)}
  catch(e){if(['auth/popup-closed-by-user','auth/cancelled-popup-request'].includes(e.code))return;
   if(['auth/popup-blocked','auth/operation-not-supported-in-this-environment','auth/web-storage-unsupported'].includes(e.code))return A.signInWithRedirect(auth,p);throw e}},
 async logout(){if(this.fs)await this.fs.A.signOut(this.fs.auth)},
 /* ---------- trx duplicate guard ---------- */
 claim(x){x=String(x).toUpperCase();if(!this.fs||!this.u){this._cq.push(x);return}this.fs.f.setDoc(this.fs.f.doc(this.fs.db,'trx',x),{t:Date.now(),uid:this.u.uid}).catch(e=>console.error(e))},
 free(x){if(x&&this.fs&&this.isAdmin)this.fs.f.deleteDoc(this.fs.f.doc(this.fs.db,'trx',String(x).toUpperCase())).catch(e=>console.error(e))},
 async trxTaken(x){x=x.toUpperCase();if(this.trxUsed(x))return true;if(!this.fs||!this.u)return false;try{return(await this.fs.f.getDoc(this.fs.f.doc(this.fs.db,'trx',x))).exists()}catch(e){return false}},
 trxUsed(x){x=x.toUpperCase();return this.d.funds.some(f=>f.trx===x&&f.status!=='rejected')||this.d.orders.some(o=>o.trx===x&&o.status!=='rejected')},
 /* ---------- wallet & ledger ---------- */
 wallet(p){const w=this.d.wallets[p]||(this.d.wallets[p]={bal:0,tx:[]});if(!Array.isArray(w.tx))w.tx=[];return w},
 /* ledger types: topup (cash in, wallet liability) | sale (revenue; via direct|wallet) | expense | income | refund */
 led(type,amt,note,extra={}){this.d.ledger.unshift({id:uid(),t:Date.now(),type,amt:+amt,note,...extra})},
 walletTx(p,amt,note,meta){const w=this.wallet(p);w.uid=p;if(meta&&meta.email)w.email=meta.email;if(meta&&meta.name)w.name=meta.name;w.bal+=amt;w.tx.unshift({t:Date.now(),amt,note,bal:w.bal});if(w.tx.length>300)w.tx.length=300},
 /* ওয়ালেট থেকে কেনা: ওয়ালেট কমানো + অর্ডার + ledger (+ ZIP হলে purchase) — সব একসাথে, একটা ব্যাচে। */
 async walletBuy(site,name,phone,pay,coupon){
  if(!this.fs||!this.u)throw new Error('আগে সাইন ইন করুন');
  const{f,db}=this.fs,u=this.u,w=this.wallet(u.uid),price=+(pay||site.price),t=Date.now();
  if(w.bal<price)throw new Error('ওয়ালেটে ব্যালেন্স কম। আগে Add Fund করুন।');
  const zip=site.kind==='zip',o={id:uid(),t,uid:u.uid,email:u.email,siteId:site.id,site:site.name,price,name,phone,method:'wallet',status:'paid',kind:zip?'zip':'site',...(coupon?{coupon}:{})},
   nb=w.bal-price,nw={...w,uid:u.uid,email:u.email,name:u.name,bal:nb,tx:[{t,amt:-price,note:'কেনা: '+site.name,bal:nb},...w.tx].slice(0,300),lastBuy:o.id},
   lg={id:uid(),t,type:'sale',amt:price,note:site.name+' ('+name+')',via:'wallet',ref:o.id,uid:u.uid},
   pu=zip&&!this.d.purchases.some(p=>p.id===u.uid+'_'+site.id)?{id:u.uid+'_'+site.id,uid:u.uid,siteId:site.id,site:site.name,fileName:site.fileName||'',t,orderId:o.id}:null;
  const b=f.writeBatch(db);b.set(f.doc(db,'wallets',u.uid),nw);b.set(f.doc(db,'orders',o.id),o);b.set(f.doc(db,'ledger',lg.id),lg);if(pu)b.set(f.doc(db,'purchases',pu.id),pu);
  await b.commit();
  this.d.wallets[u.uid]=nw;this.d.orders.unshift(o);this.d.ledger.unshift(lg);if(pu)this.d.purchases.unshift(pu);
  const sn=(c,x)=>(this._snap[c]=this._snap[c]||{})[x.id]=JSON.stringify(x);sn('orders',o);sn('ledger',lg);if(pu)sn('purchases',pu);(this._snap.wallets=this._snap.wallets||{})[u.uid]=JSON.stringify(nw);
  this.cache();return o},
 /* কুপন: কোড দিয়ে সরাসরি একটাই ডক পড়া যায় (তালিকা শুধু অ্যাডমিন দেখে) */
 async coupon(code){if(!this.fs)throw new Error('ইন্টারনেট সংযোগ চেক করুন');const{f,db}=this.fs,s=await f.getDoc(f.doc(db,'coupons',String(code).toUpperCase()));return s.exists()?s.data():null},
 /* কাস্টমারের একবারের লেখা (রিভিউ) সরাসরি সার্ভারে */
 async put(c,o){if(!this.fs||!this.u)throw new Error('আগে সাইন ইন করুন');const{f,db}=this.fs;await f.setDoc(f.doc(db,c,o.id),o)},
 /* ---------- ZIP files ---------- */
 async storage(){if(!this._st){const S=await import(FBV+'firebase-storage.js');this._st={S,st:S.getStorage(this.fs.app)}}return this._st},
 async upload(siteId,file,onP){const{S,st}=await this.storage(),path='zips/'+siteId+'/'+Date.now()+'-'+file.name.replace(/[^\w.\-]+/g,'_');
  await new Promise((ok,no)=>{const t=S.uploadBytesResumable(S.ref(st,path),file);t.on('state_changed',s=>onP&&onP(s.bytesTransferred/s.totalBytes),no,ok)});return path},
 async rmFile(path){try{const{S,st}=await this.storage();await S.deleteObject(S.ref(st,path))}catch(e){console.error(e)}},
 async setDelivery(siteId,d){const{f,db}=this.fs,r=f.doc(db,'deliveries',siteId);let old=null;try{const s=await f.getDoc(r);old=s.exists()?s.data():null}catch(e){}
  await f.setDoc(r,d);if(old&&old.kind==='storage'&&old.path&&old.path!==d.path)this.rmFile(old.path)},
 async delDelivery(siteId){try{const{f,db}=this.fs,r=f.doc(db,'deliveries',siteId),s=await f.getDoc(r);if(s.exists()&&s.data().kind==='storage')await this.rmFile(s.data().path);await f.deleteDoc(r)}catch(e){console.error(e)}},
 /* ক্রেতার জন্য ডাউনলোড লিংক — rules অনুযায়ী শুধু ক্রেতা ও অ্যাডমিন পাবে */
 async fileUrl(siteId){const{f,db}=this.fs,s=await f.getDoc(f.doc(db,'deliveries',siteId));if(!s.exists())throw new Error('ফাইল পাওয়া যায়নি। অ্যাডমিনকে জানান।');const x=s.data();
  if(x.kind==='link')return x.url;const{S,st}=await this.storage();return S.getDownloadURL(S.ref(st,x.path))},
 toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(this._t);this._t=setTimeout(()=>t.classList.remove('show'),2600)},
 img(file,cb){const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const s=Math.min(1,720/i.width),c=document.createElement('canvas');c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.78))};i.src=r.result};r.readAsDataURL(file)}};
DB.ready=new Promise(r=>DB._ok=r);setTimeout(()=>DB._ok(),7000);
DB.load();DB.connect();
const normPhone=p=>String(p).replace(/\D/g,'').replace(/^880/,'0');
const validPhone=p=>/^01[3-9]\d{8}$/.test(p);
