/* WebBazar core — shared data layer (localStorage). Replace with a real backend later. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tk=n=>'৳'+Number(n||0).toLocaleString('en-US');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const fmtT=t=>new Date(t).toLocaleString('en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});
const METHODS={bkash:{n:'bKash',c:'#e2136e',img:'bkash.png?v=6'},nagad:{n:'Nagad',c:'#f26522',img:'nagad.png?v=6'},rocket:{n:'Rocket',c:'#8c3494',img:'rocket.png?v=6'}};
const CATS=['Gaming','E-commerce','Tournament','Top-Up','Business','Portfolio'];
const FB={apiKey:"AIzaSyBErItxQJRjuUdxe-xodQCyhmoLugpp7h8",authDomain:"webbazar-e605f.firebaseapp.com",projectId:"webbazar-e605f",storageBucket:"webbazar-e605f.firebasestorage.app",messagingSenderId:"158799463398",appId:"1:158799463398:web:d12c127f4a78a5b6594c27"};
const DB={k:'webbazar_v5',d:null,fs:null,adm:false,onSync:null,_snap:{},_un:[],_ph:'',_wp:null,_cq:[],
 def:()=>({sites:[],orders:[],funds:[],wallets:{},ledger:[],
  set:{name:'WebBazar',wa:'8801XXXXXXXXX',tg:'yourtelegram',pin:'1234',minFund:50,
   pay:{bkash:{num:'01XXXXXXXXX',type:'Personal',on:true},nagad:{num:'01XXXXXXXXX',type:'Personal',on:true},rocket:{num:'01XXXXXXXXXX',type:'Personal',on:true}}}}),
 load(){try{this.d=JSON.parse(localStorage.getItem(this.k))}catch(e){}
  if(!this.d)this.d=this.def();const D=this.def();this.d.set={...D.set,...this.d.set,pay:{...D.set.pay,...(this.d.set.pay||{})}};return this.d},
 cache(){try{localStorage.setItem(this.k,JSON.stringify(this.d))}catch(e){}},
 save(){this.cache();this.push()},
 /* ---- Firebase Firestore sync (localStorage = cache/offline fallback) ---- */
 own(c){return this.adm||['orders','funds','ledger'].includes(c)},
 seed(){const m=a=>Object.fromEntries(a.map(x=>[x.id,JSON.stringify(x)]));this._snap={sites:m(this.d.sites),orders:m(this.d.orders),funds:m(this.d.funds),ledger:m(this.d.ledger),wallets:Object.fromEntries(Object.entries(this.d.wallets).map(([p,w])=>[p,JSON.stringify(w)]))}},
 push(){if(!this.fs)return;const{f,db}=this.fs,del=this.adm,fail=e=>{console.error(e);this.toast('সার্ভারে সেভ হয়নি: '+(e.code||e.message))};
  const sync=(c,cur)=>{const old=this._snap[c]||(this._snap[c]={});for(const id in cur)if(old[id]!==cur[id]){old[id]=cur[id];f.setDoc(f.doc(db,c,id),JSON.parse(cur[id])).catch(fail)}
   if(del)for(const id in old)if(!(id in cur)){delete old[id];f.deleteDoc(f.doc(db,c,id)).catch(fail)}};
  const map=a=>Object.fromEntries(a.map(x=>[x.id,JSON.stringify(x)]));
  (this.adm?['sites','orders','funds','ledger']:['orders','funds','ledger']).forEach(c=>sync(c,map(this.d[c])));
  const w={},sw=this._snap.wallets||{};for(const p in this.d.wallets){const x=this.d.wallets[p];if(!x.bal&&!(x.tx||[]).length&&!(p in sw))continue;w[p]=JSON.stringify(x)}sync('wallets',w);
  if(this.adm){const s=JSON.stringify(this.d.set);if(this._snap.settings!==s){this._snap.settings=s;f.setDoc(f.doc(db,'settings','main'),JSON.parse(s)).catch(fail)}}},
 apply(n,s){
  if(n==='settings'){const m=s.docs.find(d=>d.id==='main');if(m){const D=this.def().set,v=m.data();this.d.set={...D,...v,pay:{...D.pay,...(v.pay||{})}};this._snap.settings=JSON.stringify(this.d.set)}}
  else if(n==='wallets'){const o={},sn={};s.docs.forEach(d=>{o[d.id]=d.data();sn[d.id]=JSON.stringify(o[d.id])});const old=this._snap.wallets||{};for(const p in this.d.wallets)if(!(p in o)&&!(p in old))o[p]=this.d.wallets[p];this.d.wallets=o;this._snap.wallets=sn}
  else{const a=s.docs.map(d=>({...d.data(),id:d.id})),ids=new Set(a.map(x=>x.id)),old=this._snap[n]||{};
   const keep=this.own(n)?(this.d[n]||[]).filter(x=>!ids.has(x.id)&&!(x.id in old)):[];
   this.d[n]=[...a,...keep].sort((x,y)=>(y.t||y.created||0)-(x.t||x.created||0));this._snap[n]=Object.fromEntries(a.map(x=>[x.id,JSON.stringify(x)]))}
  this.cache()},
 async connect(){const U='https://www.gstatic.com/firebasejs/10.12.0/';
  try{const[a,f]=await Promise.all([import(U+'firebase-app.js'),import(U+'firebase-firestore.js')]);
   const db=f.getFirestore(a.initializeApp(FB));this.fs={f,db};this.adm=!!document.getElementById('lockF');this.seed();
   const names=this.adm?['sites','orders','funds','ledger','wallets','settings']:['sites','settings'];
   const snaps=await Promise.all(names.map(n=>f.getDocs(f.collection(db,n))));
   const hasLocal=['sites','orders','funds','ledger'].some(c=>this.d[c].length)||Object.keys(this.d.wallets).length;
   if(this.adm&&hasLocal&&snaps.every(s=>s.empty)){this._snap={};[...this.d.orders,...this.d.funds].forEach(x=>x.trx&&x.status!=='rejected'&&this.claim(x.trx));this.push();this.toast('পুরনো ডেটা Firebase-এ আপলোড হয়েছে')}
   else snaps.forEach((s,i)=>this.apply(names[i],s));
   names.forEach(n=>f.onSnapshot(f.collection(db,n),s=>{this.apply(n,s);this.onSync&&this.onSync()},e=>console.error(e)));
   if(!this.adm)this.sub();
   const q=this._cq;this._cq=[];q.forEach(x=>this.claim(x));
   this.push();this.onSync&&this.onSync()}catch(e){console.error(e)}
  this._ok()},
 watch(p){this._ph=p||'';if(this.fs&&!this.adm&&this._wp!==this._ph)this.sub()},
 sub(){this._un.forEach(u=>u());this._un=[];this._wp=this._ph;const p=this._ph;if(!p)return;const{f,db}=this.fs,er=e=>console.error(e);
  this._un.push(f.onSnapshot(f.doc(db,'wallets',p),s=>{if(s.exists()){this.d.wallets[p]=s.data();(this._snap.wallets=this._snap.wallets||{})[p]=JSON.stringify(s.data());this.cache();this.onSync&&this.onSync()}},er));
  ['orders','funds'].forEach(c=>this._un.push(f.onSnapshot(f.query(f.collection(db,c),f.where('phone','==',p)),s=>{this.apply(c,s);this.onSync&&this.onSync()},er)))},
 claim(x){x=String(x).toUpperCase();if(!this.fs){this._cq.push(x);return}this.fs.f.setDoc(this.fs.f.doc(this.fs.db,'trx',x),{t:Date.now()}).catch(e=>console.error(e))},
 free(x){if(x&&this.fs)this.fs.f.deleteDoc(this.fs.f.doc(this.fs.db,'trx',String(x).toUpperCase())).catch(e=>console.error(e))},
 async trxTaken(x){x=x.toUpperCase();if(this.trxUsed(x))return true;if(!this.fs)return false;try{return(await this.fs.f.getDoc(this.fs.f.doc(this.fs.db,'trx',x))).exists()}catch(e){return false}},
 wallet(p){return this.d.wallets[p]||(this.d.wallets[p]={bal:0,tx:[]})},
 /* ledger types: topup (cash in, wallet liability) | sale (revenue; via direct|wallet) | expense | income | refund */
 led(type,amt,note,extra={}){this.d.ledger.unshift({id:uid(),t:Date.now(),type,amt:+amt,note,...extra})},
 walletTx(p,amt,note){const w=this.wallet(p);w.bal+=amt;w.tx.unshift({t:Date.now(),amt,note,bal:w.bal});if(w.tx.length>300)w.tx.length=300},
 trxUsed(x){x=x.toUpperCase();return this.d.funds.some(f=>f.trx===x&&f.status!=='rejected')||this.d.orders.some(o=>o.trx===x&&o.status!=='rejected')},
 toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(this._t);this._t=setTimeout(()=>t.classList.remove('show'),2600)},
 img(file,cb){const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const s=Math.min(1,720/i.width),c=document.createElement('canvas');c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.78))};i.src=r.result};r.readAsDataURL(file)}};
DB.ready=new Promise(r=>DB._ok=r);setTimeout(()=>DB._ok(),7000);
DB.load();DB.connect();
const normPhone=p=>String(p).replace(/\D/g,'').replace(/^880/,'0');
const validPhone=p=>/^01[3-9]\d{8}$/.test(p);
