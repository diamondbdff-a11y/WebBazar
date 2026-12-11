/* অ্যাডমিন → Hero Slider: হোমপেজে ঘোরানোর ছবি যোগ/মুছুন/ক্রম বদলান */
(()=>{
T.slider=['Hero Slider','হোমপেজের প্রিমিয়াম ছবি — একাধিক হলে নিজে নিজে স্লাইড হবে'];
const MAX=8,sorted=()=>[...D().slides].sort((a,b)=>(a.o||0)-(b.o||0));
V.slider=()=>{const l=sorted();
 return`<div class="tools"><label class="btn gold" style="cursor:pointer">+ ছবি যোগ করুন<input type="file" id="slIn" accept="image/*" multiple hidden></label><span class="muted">সর্বোচ্চ ${MAX}টি ছবি · পরামর্শ: ল্যান্ডস্কেপ (১৬:১১) ছবি দিন</span></div>
 ${l.length?`<div class="cgrid" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px">${l.map((x,i)=>`<div class="panel" style="padding:10px;display:grid;gap:8px"><img src="${esc(x.img)}" alt="" style="width:100%;aspect-ratio:16/11;object-fit:cover;border-radius:12px"><div style="display:flex;gap:6px;justify-content:space-between"><span class="muted">#${i+1}</span><span style="display:flex;gap:6px"><button class="btn ghost sm" data-a="slUp" data-id="${esc(x.id)}" ${i?'':'disabled'}>↑</button><button class="btn ghost sm" data-a="slDn" data-id="${esc(x.id)}" ${i<l.length-1?'':'disabled'}>↓</button><button class="btn danger sm" data-a="slDel" data-id="${esc(x.id)}">মুছুন</button></span></div></div>`).join('')}</div>`:empty('এখনো কোনো ছবি নেই — হোমপেজে আগের ডিফল্ট ছবিই দেখাচ্ছে। উপরের বাটন দিয়ে ছবি যোগ করুন।')}`};
const swap=(id,d)=>{const l=sorted(),i=l.findIndex(x=>x.id===id),j=i+d;if(i<0||j<0||j>=l.length)return;const a=l[i].o,b=l[j].o;l[i].o=b;l[j].o=a;if(l[i].o===l[j].o)l[j].o=l[i].o+d*-1;DB.save();draw()};
A.slUp=id=>swap(id,-1);A.slDn=id=>swap(id,1);
A.slDel=id=>{if(!confirm('এই ছবিটি মুছবেন?'))return;D().slides=D().slides.filter(x=>x.id!==id);DB.save();draw();DB.toast('ছবি মুছে গেছে')};
document.addEventListener('change',e=>{const t=e.target;if(t.id!=='slIn')return;
 const files=[...t.files].slice(0,Math.max(0,MAX-D().slides.length));if(!files.length){DB.toast('সর্বোচ্চ '+MAX+'টি ছবি রাখা যায়');return}
 let n=0;files.forEach((f,i)=>DB.img(f,d=>{D().slides.push({id:uid(),o:Date.now()+i,t:Date.now(),img:d});if(++n===files.length){DB.save();draw();DB.toast(n+'টি ছবি যোগ হয়েছে')}}))});
})();
