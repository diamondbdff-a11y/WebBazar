/* অ্যাডমিন → Website Settings → Support Team
   সাইটের নিচের "যোগাযোগ" অংশের সব সাপোর্ট চ্যানেল (WhatsApp, Telegram, Facebook, Email, ফোন…) এখান থেকে যোগ/বদল/মোছা/ক্রম/অন-অফ।
   ডেটা সেভ হয় settings/main ডকুমেন্টের support ঘরে — আলাদা Firebase সেটআপ লাগে না। */
(()=>{
T.support=['Support Team','সাইটের নিচের যোগাযোগ অংশ — WhatsApp, Telegram ও যেকোনো সাপোর্ট চ্যানেল এখান থেকে'];
const MAX=12,DEF_T='প্রশ্ন বা কাস্টমাইজেশন লাগবে?',DEF_S='সরাসরি জানান, আমরা সাহায্য করব।';
const TY={
 whatsapp:['WhatsApp','নম্বর (কান্ট্রি কোডসহ, যেমন 8801712345678)'],
 telegram:['Telegram','ইউজারনেম (যেমন mysupport) বা লিংক'],
 messenger:['Messenger','পেজের ইউজারনেম বা লিংক'],
 facebook:['Facebook','পেজ/প্রোফাইলের লিংক'],
 instagram:['Instagram','ইউজারনেম বা লিংক'],
 youtube:['YouTube','চ্যানেলের লিংক'],
 tiktok:['TikTok','ইউজারনেম বা লিংক'],
 email:['Email','ইমেইল ঠিকানা'],
 phone:['ফোন কল','ফোন নম্বর'],
 website:['ওয়েবসাইট','লিংক (https://...)'],
 other:['অন্যান্য','লিংক (https://...)']};
const dom=v=>/^(www\.)?[\w-]+(\.[\w-]+)+(\/|$)/i.test(v);
function link(t,v){v=String(v||'').trim();if(!v)return'';
 if(/^(https?:\/\/|mailto:|tel:)/i.test(v))return v;
 const u=v.replace(/^@/,'');let o='';
 if(t==='email')o='mailto:'+v;
 else if(t==='phone')o='tel:'+v.replace(/[^\d+]/g,'');
 else if(t==='whatsapp'){if(dom(v))o='https://'+v;else{const n=v.replace(/\D/g,'');o=n?'https://wa.me/'+n:''}}
 else if(dom(v))o='https://'+v;
 else o={telegram:'https://t.me/',messenger:'https://m.me/',facebook:'https://facebook.com/',instagram:'https://instagram.com/',tiktok:'https://tiktok.com/@',youtube:'https://youtube.com/@'}[t]?{telegram:'https://t.me/',messenger:'https://m.me/',facebook:'https://facebook.com/',instagram:'https://instagram.com/',tiktok:'https://tiktok.com/@',youtube:'https://youtube.com/@'}[t]+u:'';
 return /^(https?:\/\/|mailto:|tel:)/i.test(o)?o:''}
let W=null;
function load(){const s=D().set,sp=s.support;
 if(sp&&Array.isArray(sp.items))return{title:sp.title||DEF_T,sub:sp.sub||DEF_S,items:sp.items.map(x=>({...x}))};
 const it=[];
 if(s.wa)it.push({id:uid(),t:'whatsapp',l:'WhatsApp',v:s.wa,s:'gold',on:true});
 if(s.tg)it.push({id:uid(),t:'telegram',l:'Telegram',v:s.tg,s:'ghost',on:true});
 return{title:DEF_T,sub:DEF_S,items:it}}
const row=(x,i,n)=>{const T0=TY[x.t]||TY.other;
 return`<div class="panel" data-sr="${i}" style="padding:12px;display:grid;gap:10px;grid-template-columns:150px 1fr 1.3fr;align-items:end;margin-bottom:10px">
 <label>ধরন<select data-f="t">${Object.entries(TY).map(([k,m])=>`<option value="${k}" ${k===x.t?'selected':''}>${m[0]}</option>`).join('')}</select></label>
 <label>বাটনে যা লেখা থাকবে<input data-f="l" value="${esc(x.l||'')}" placeholder="যেমন WhatsApp — রহিম"></label>
 <label>${T0[1]}<input data-f="v" value="${esc(x.v||'')}" placeholder="${esc(T0[1])}"></label>
 <div style="grid-column:1/-1;display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap">
  <span style="display:flex;gap:14px;align-items:center;flex-wrap:wrap">
   <label style="display:flex;flex-direction:row;gap:6px;align-items:center;margin:0"><input type="checkbox" data-f="on" ${x.on!==false?'checked':''}> সাইটে দেখাও</label>
   <label style="display:flex;flex-direction:row;gap:6px;align-items:center;margin:0">স্টাইল<select data-f="s"><option value="gold" ${x.s!=='ghost'?'selected':''}>সোনালি (হাইলাইট)</option><option value="ghost" ${x.s==='ghost'?'selected':''}>সাধারণ</option></select></label>
  </span>
  <span style="display:flex;gap:6px"><button type="button" class="btn ghost sm" data-a="spUp" data-id="${i}" ${i?'':'disabled'}>↑</button><button type="button" class="btn ghost sm" data-a="spDn" data-id="${i}" ${i<n-1?'':'disabled'}>↓</button><button type="button" class="btn danger sm" data-a="spDel" data-id="${i}">মুছুন</button></span>
 </div></div>`};
V.support=()=>{if(!W)W=load();const n=W.items.length;
 return`<form class="set" id="supF" style="max-width:860px">
 <p class="muted">এখানে যত খুশি সাপোর্ট চ্যানেল যোগ করুন। সেভ করলেই সাইটের একদম নিচের যোগাযোগ অংশে সাথে সাথে দেখাবে। নতুন টিম মেম্বার এলে শুধু নতুন চ্যানেল যোগ করুন — কোড বদলাতে হবে না।</p>
 <div class="pset"><h4>সেকশনের লেখা</h4><label>শিরোনাম<input name="sTitle" value="${esc(W.title)}"></label><label>ছোট লেখা<input name="sSub" value="${esc(W.sub)}"></label></div>
 <div class="pset"><h4>সাপোর্ট চ্যানেল (${n}/${MAX})</h4>${n?W.items.map((x,i)=>row(x,i,n)).join(''):empty('এখনো কোনো চ্যানেল নেই — নিচের বাটন দিয়ে যোগ করুন। সব বন্ধ বা খালি থাকলে সাইটে যোগাযোগ অংশটাই লুকিয়ে যাবে।')}
 <button type="button" class="btn ghost sm" data-a="spAdd">+ নতুন চ্যানেল</button></div>
 <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn gold">সেভ করুন</button><button type="button" class="btn ghost" data-a="spReset">বাতিল (সেভ করা অবস্থায় ফিরুন)</button></div>
 <p class="muted">টিপ: খালি লিংকের সারি সেভের সময় বাদ পড়ে যায়। পুরনো General সেটিংয়ের WhatsApp/Telegram ঘর আগের মতোই থাকবে, কিন্তু সাইটের নিচের অংশ এখন এই লিস্ট থেকে চলবে।</p></form>`};
const swap=(i,d)=>{i=+i;const j=i+d;if(!W||j<0||j>=W.items.length)return;[W.items[i],W.items[j]]=[W.items[j],W.items[i]];draw()};
Object.assign(A,{
 spAdd(){if(W.items.length>=MAX)return DB.toast('সর্বোচ্চ '+MAX+'টি চ্যানেল রাখা যায়');W.items.push({id:uid(),t:'whatsapp',l:'WhatsApp',v:'',s:'ghost',on:true});draw()},
 spDel(i){W.items.splice(+i,1);draw()},
 spUp(i){swap(i,-1)},spDn(i){swap(i,1)},
 spReset(){W=null;draw();DB.toast('আগের সেভ করা অবস্থায় ফিরেছে')}});
document.addEventListener('input',e=>{const t=e.target;if(!W||t.type==='checkbox'||t.tagName==='SELECT')return;
 if(t.name==='sTitle'){W.title=t.value;return}if(t.name==='sSub'){W.sub=t.value;return}
 if(t.dataset&&t.dataset.f){const r=t.closest('[data-sr]');if(r&&W.items[+r.dataset.sr])W.items[+r.dataset.sr][t.dataset.f]=t.value}});
document.addEventListener('change',e=>{const t=e.target;if(!W||!t.dataset||!t.dataset.f)return;const r=t.closest('[data-sr]');if(!r)return;const x=W.items[+r.dataset.sr];if(!x)return;
 if(t.dataset.f==='on'){x.on=t.checked;return}
 if(t.dataset.f==='t'){const old=(TY[x.t]||TY.other)[0];x.t=t.value;if(!x.l||x.l===old)x.l=TY[x.t][0];draw();return}
 if(t.dataset.f==='s')x.s=t.value});
document.addEventListener('submit',e=>{if(e.target.id!=='supF')return;e.preventDefault();if(!W)return;
 const items=W.items.map(x=>({id:x.id||uid(),t:TY[x.t]?x.t:'other',l:(x.l||'').trim()||(TY[x.t]||TY.other)[0],v:(x.v||'').trim(),s:x.s==='ghost'?'ghost':'gold',on:x.on!==false})).filter(x=>x.v);
 for(const x of items)if(x.on&&!link(x.t,x.v))return DB.toast('"'+x.l+'" এর লিংক/নম্বর ঠিক নেই');
 D().set.support={title:W.title.trim(),sub:W.sub.trim(),items};
 DB.save();W=null;DB.toast('সংরক্ষিত — সাইটে এখনই দেখা যাবে');draw()});
})();
