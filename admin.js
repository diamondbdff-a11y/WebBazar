document.addEventListener("DOMContentLoaded",async()=>{
 const $=id=>document.getElementById(id);let items=await WB.sites(),orders=await WB.list("orders"),cfg=await WB.settings();
 const T={dashboard:["Dashboard","মার্কেটপ্লেসের সারসংক্ষেপ"],sites:["Websites","ওয়েবসাইট যোগ, এডিট ও ডিলিট করুন"],orders:["Orders","কাস্টমারদের অর্ডার"],settings:["Settings","WhatsApp ও Telegram সেটিংস"]};
 function stats(){const sum=orders.reduce((a,o)=>a+(o.status==="Completed"?o.price:0),0);$("sSites").textContent=items.length;$("sOrders").textContent=orders.length;$("sPend").textContent=orders.filter(o=>o.status==="Pending").length;$("sSales").textContent=taka(sum);$("sideCount").textContent=items.length;}
 function drawSites(){const s=$("aSearch").value.toLowerCase().trim(),c=$("aCat").value,l=items.filter(p=>(c==="সব"||p.category===c)&&`${p.name} ${p.desc}`.toLowerCase().includes(s));
  $("aGrid").innerHTML=l.map(p=>`<article class="card glow">${art(p)}<div class="body"><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><div class="row"><b class="price">${taka(p.price)}</b><small>${esc(p.category)}</small></div><div class="acts"><button class="btn ghost" data-edit="${esc(p.id)}">Edit</button><button class="btn danger" data-del="${esc(p.id)}">Delete</button></div></div></article>`).join("");$("noSites").hidden=l.length>0;}
 function drawOrders(){$("oBody").innerHTML=orders.sort((a,b)=>b.created-a.created).map(o=>`<tr><td>${esc(o.site)}</td><td>${esc(o.customer)}<br><small>${esc(o.phone)}</small></td><td>${taka(o.price)}</td><td><select data-st="${esc(o.id)}">${["Pending","Completed","Cancelled"].map(s=>`<option${s===o.status?" selected":""}>${s}</option>`).join("")}</select></td><td><button class="btn danger sm" data-od="${esc(o.id)}">Delete</button></td></tr>`).join("");$("noOrders").hidden=orders.length>0;}
 function view(v){document.querySelectorAll(".nav-b").forEach(b=>b.classList.toggle("on",b.dataset.v===v));document.querySelectorAll(".pane").forEach(p=>p.hidden=!p.dataset.p.split(" ").includes(v));$("pt").textContent=T[v][0];$("pd").textContent=T[v][1];$("addTop").hidden=!["dashboard","sites"].includes(v);$("side").classList.remove("open");}
 const modal=$("modal"),f=$("form");let up="";const pv=$("pv");
 function showPv(){const s=up||url(f.elements.image.value.trim()),ok=s&&s!=="#";pv.hidden=!ok;pv.src=ok?s:"";$("rmImg").hidden=!ok;}
 function open(p){f.reset();f.elements.id.value=p?.id||"";f.elements.name.value=p?.name||"";f.elements.category.value=p?.category||"Gaming";f.elements.price.value=p?.price??"";f.elements.desc.value=p?.desc||"";up=/^data:image\//.test(p?.image||"")?p.image:"";f.elements.image.value=up?"":(p?.image||"");showPv();f.elements.demo.value=p?.demo||"";$("mt").textContent=p?"Edit Website":"Add Website";modal.classList.add("show");f.elements.name.focus();}
 const close=()=>modal.classList.remove("show");
 document.querySelectorAll(".nav-b").forEach(b=>b.onclick=()=>view(b.dataset.v));
 $("file").onchange=e=>{const fl=e.target.files[0];if(!fl)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);up=c.toDataURL("image/jpeg",.78);showPv();};im.onerror=()=>toast("ছবিটি পড়া যায়নি।");im.src=r.result;};r.readAsDataURL(fl);};
 $("rmImg").onclick=()=>{up="";f.elements.image.value="";$("file").value="";showPv();};f.elements.image.addEventListener("input",showPv);
 $("addTop").onclick=()=>open();$("addEmpty").onclick=()=>open();$("mx").onclick=close;$("mc").onclick=close;modal.onclick=e=>{if(e.target===modal)close();};
 f.addEventListener("submit",async e=>{e.preventDefault();const old=items.find(x=>x.id===f.elements.id.value),p={id:old?.id||"w"+Date.now(),name:f.elements.name.value.trim(),category:f.elements.category.value,price:Number(f.elements.price.value),desc:f.elements.desc.value.trim(),image:f.elements.image.value.trim()||up,demo:f.elements.demo.value.trim()||"https://example.com",created:old?.created||Date.now()};
  try{await WB.put("sites",p);}catch{toast("সেভ হয়নি, আবার চেষ্টা করুন।");return;}
  items=old?items.map(x=>x.id===p.id?p:x):[p,...items];drawSites();stats();close();toast(old?"Website updated":"Website added");});
 $("aGrid").addEventListener("click",async e=>{const ed=e.target.closest("[data-edit]"),dl=e.target.closest("[data-del]");
  if(ed)open(items.find(x=>x.id===ed.dataset.edit));
  if(dl){const p=items.find(x=>x.id===dl.dataset.del);if(confirm(`"${p.name}" মুছে ফেলবেন?`)){await WB.del("sites",p.id);items=items.filter(x=>x.id!==p.id);drawSites();stats();toast("Website deleted");}}});
 $("oBody").addEventListener("change",async e=>{const s=e.target.dataset.st;if(!s)return;const o=orders.find(x=>x.id===s);o.status=e.target.value;await WB.put("orders",o);stats();toast("Order updated");});
 $("oBody").addEventListener("click",async e=>{const d=e.target.dataset.od;if(!d||!confirm("অর্ডারটি মুছবেন?"))return;await WB.del("orders",d);orders=orders.filter(x=>x.id!==d);drawOrders();stats();toast("Order deleted");});
 $("aSearch").oninput=drawSites;$("aCat").onchange=drawSites;$("sideT").onclick=()=>$("side").classList.toggle("open");
 $("setName").value=cfg.name;$("setWa").value=cfg.wa;$("setTg").value=cfg.tg;
 $("saveSet").onclick=async()=>{cfg={id:"main",name:$("setName").value.trim()||"WebBazar",wa:$("setWa").value.trim(),tg:$("setTg").value.trim()};await WB.put("settings",cfg);toast("Settings saved");};
 drawSites();drawOrders();stats();view("dashboard");
});
