/* সাইটের নিচের "যোগাযোগ" অংশ — চ্যানেলগুলো অ্যাডমিন → Website Settings → Support Team থেকে আসে।
   অ্যাডমিন কিছু সেভ না করা পর্যন্ত আগের WhatsApp ও Telegram সেটিং থেকেই বাটন দেখায়। */
(()=>{
const sec=document.getElementById('contact'),box=document.getElementById('supBox');if(!sec||!box)return;
const DEF_T='প্রশ্ন বা কাস্টমাইজেশন লাগবে?',DEF_S='সরাসরি জানান, আমরা সাহায্য করব।';
const st=document.createElement('style');
st.textContent='#supBox{display:flex;flex-wrap:wrap;gap:10px}#supBox .btn{display:inline-flex;align-items:center;gap:8px}#supBox .si{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}';
document.head.appendChild(st);
const IC={
 whatsapp:'<path d="M21 12a8 8 0 0 1-11.7 7L4 20l1.1-4.6A8 8 0 1 1 21 12z"/>',
 messenger:'<path d="M21 12a8 8 0 0 1-11.7 7L4 20l1.1-4.6A8 8 0 1 1 21 12z"/>',
 facebook:'<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
 telegram:'<path d="M22 3L2 11l7 2.5L11.5 21l3-5 5 3z"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
 email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
 youtube:'<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M10 9.5v5l4.5-2.5z"/>',
 instagram:'<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/>',
 tiktok:'<path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.4 2.4 2 4 4.5 4.2"/>',
 website:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'};
IC.other=IC.website;
const dom=v=>/^(www\.)?[\w-]+(\.[\w-]+)+(\/|$)/i.test(v);
const PRE={telegram:'https://t.me/',messenger:'https://m.me/',facebook:'https://facebook.com/',instagram:'https://instagram.com/',tiktok:'https://tiktok.com/@',youtube:'https://youtube.com/@'};
function link(t,v){v=String(v||'').trim();if(!v)return'';
 if(/^(https?:\/\/|mailto:|tel:)/i.test(v))return v;
 const u=v.replace(/^@/,'');let o='';
 if(t==='email')o='mailto:'+v;
 else if(t==='phone')o='tel:'+v.replace(/[^\d+]/g,'');
 else if(t==='whatsapp'){if(dom(v))o='https://'+v;else{const n=v.replace(/\D/g,'');o=n?'https://wa.me/'+n:''}}
 else if(dom(v))o='https://'+v;
 else o=PRE[t]?PRE[t]+u:'';
 return /^(https?:\/\/|mailto:|tel:)/i.test(o)?o:''}
function data(){const s=(DB.d&&DB.d.set)||{},sp=s.support;
 if(sp&&Array.isArray(sp.items))return{title:sp.title,sub:sp.sub,items:sp.items};
 const it=[];
 if(s.wa)it.push({t:'whatsapp',l:'WhatsApp',v:s.wa,s:'gold',on:true});
 if(s.tg)it.push({t:'telegram',l:'Telegram',v:s.tg,s:'ghost',on:true});
 return{title:'',sub:'',items:it}}
let key=null;
function draw(){
 const d=data(),list=d.items.filter(x=>x&&x.on!==false).map(x=>({x,h:link(x.t,x.v)})).filter(o=>o.h);
 const k=JSON.stringify([d.title,d.sub,list.map(o=>[o.x.t,o.x.l,o.h,o.x.s])]);if(k===key)return;key=k;
 sec.hidden=!list.length;sec.style.display=list.length?'':'none';
 const h=document.getElementById('supT'),p=document.getElementById('supS');
 if(h)h.textContent=d.title||DEF_T;if(p)p.textContent=d.sub||DEF_S;
 box.innerHTML=list.map(o=>{const x=o.x,web=/^https?:/i.test(o.h);
  return`<a class="btn ${x.s==='ghost'?'ghost':'gold'}" href="${esc(o.h)}"${web?' target="_blank" rel="noopener noreferrer"':''}><svg class="si" viewBox="0 0 24 24" aria-hidden="true">${IC[x.t]||IC.other}</svg>${esc(x.l||x.t)}</a>`}).join('')}
const prev=DB.onSync;DB.onSync=()=>{prev&&prev();draw()};draw();
})();
