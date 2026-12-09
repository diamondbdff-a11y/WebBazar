/* WebBazar core — shared data layer (localStorage). Replace with a real backend later. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tk=n=>'৳'+Number(n||0).toLocaleString('en-US');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const fmtT=t=>new Date(t).toLocaleString('en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});
const METHODS={bkash:{n:'bKash',c:'#e2136e',img:'assets/bkash.png'},nagad:{n:'Nagad',c:'#f26522',img:'assets/nagad.png'},rocket:{n:'Rocket',c:'#8c3494',img:'assets/rocket.png'}};
const CATS=['Gaming','E-commerce','Tournament','Top-Up','Business','Portfolio'];
const DB={k:'webbazar_v5',d:null,
 def:()=>({sites:[],orders:[],funds:[],wallets:{},ledger:[],
  set:{name:'WebBazar',wa:'8801XXXXXXXXX',tg:'yourtelegram',pin:'1234',minFund:50,
   pay:{bkash:{num:'01XXXXXXXXX',type:'Personal',on:true},nagad:{num:'01XXXXXXXXX',type:'Personal',on:true},rocket:{num:'01XXXXXXXXXX',type:'Personal',on:true}}}}),
 load(){try{this.d=JSON.parse(localStorage.getItem(this.k))}catch(e){}
  if(!this.d)this.d=this.def();const D=this.def();this.d.set={...D.set,...this.d.set,pay:{...D.set.pay,...(this.d.set.pay||{})}};return this.d},
 save(){localStorage.setItem(this.k,JSON.stringify(this.d))},
 wallet(p){return this.d.wallets[p]||(this.d.wallets[p]={bal:0,tx:[]})},
 /* ledger types: topup (cash in, wallet liability) | sale (revenue; via direct|wallet) | expense | income | refund */
 led(type,amt,note,extra={}){this.d.ledger.unshift({id:uid(),t:Date.now(),type,amt:+amt,note,...extra})},
 walletTx(p,amt,note){const w=this.wallet(p);w.bal+=amt;w.tx.unshift({t:Date.now(),amt,note,bal:w.bal})},
 trxUsed(x){x=x.toUpperCase();return this.d.funds.some(f=>f.trx===x&&f.status!=='rejected')||this.d.orders.some(o=>o.trx===x&&o.status!=='rejected')},
 toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(this._t);this._t=setTimeout(()=>t.classList.remove('show'),2600)},
 img(file,cb){const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const s=Math.min(1,720/i.width),c=document.createElement('canvas');c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.78))};i.src=r.result};r.readAsDataURL(file)}};
DB.load();
const normPhone=p=>String(p).replace(/\D/g,'').replace(/^880/,'0');
const validPhone=p=>/^01[3-9]\d{8}$/.test(p);
