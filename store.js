document.addEventListener("DOMContentLoaded",async()=>{
 let items=await WB.sites(),cfg=await WB.settings(),cat="সব",pick=null;
 const $=id=>document.getElementById(id),grid=$("grid"),q=$("search"),modal=$("buy");
 function draw(){const s=q.value.toLowerCase().trim(),l=items.filter(p=>(cat==="সব"||p.category===cat)&&`${p.name} ${p.category} ${p.desc}`.toLowerCase().includes(s));
  grid.innerHTML=l.map(p=>`<article class="card glow">${art(p)}<div class="body"><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><div class="row"><b class="price">${taka(p.price)}</b><small>এককালীন</small></div><div class="acts"><a class="btn ghost" href="${esc(url(p.demo))}" target="_blank" rel="noopener">Live Demo</a><button class="btn gold" data-buy="${esc(p.id)}">Buy Now</button></div></div></article>`).join("");
  $("empty").hidden=l.length>0;$("count").textContent=l.length?l.length+"টি ওয়েবসাইট":"";}
 const wa=cfg.wa.replace(/\D/g,""),tg=cfg.tg.replace(/^@/,"");
 document.querySelectorAll("[data-wa]").forEach(a=>wa?(a.href="https://wa.me/"+wa,a.target="_blank"):a.onclick=e=>{e.preventDefault();toast("WhatsApp নম্বর এখনো সেট করা হয়নি।");});
 document.querySelectorAll("[data-tg]").forEach(a=>tg?(a.href="https://t.me/"+tg,a.target="_blank"):a.onclick=e=>{e.preventDefault();toast("Telegram ইউজারনেম এখনো সেট করা হয়নি।");});
 q.addEventListener("input",draw);
 $("cats").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;document.querySelector("#cats .on").classList.remove("on");b.classList.add("on");cat=b.dataset.cat;draw();});
 grid.addEventListener("click",e=>{const b=e.target.closest("[data-buy]");if(!b)return;pick=items.find(x=>x.id===b.dataset.buy);$("buyName").textContent=pick.name+" — "+taka(pick.price);modal.classList.add("show");});
 const close=()=>modal.classList.remove("show");$("buyX").onclick=close;modal.onclick=e=>{if(e.target===modal)close();};
 $("buyForm").addEventListener("submit",async e=>{e.preventDefault();const d=new FormData(e.target),o={id:"o"+Date.now(),site:pick.name,price:pick.price,customer:d.get("name").trim(),phone:d.get("phone").trim(),status:"Pending",created:Date.now()};
  try{await WB.put("orders",o);}catch{toast("অর্ডার সেভ হয়নি, আবার চেষ্টা করুন।");return;}
  e.target.reset();close();toast("অর্ডার পাঠানো হয়েছে। শীঘ্রই যোগাযোগ করা হবে।");
  if(wa)window.open(`https://wa.me/${wa}?text=${encodeURIComponent(`আমি "${o.site}" কিনতে চাই। নাম: ${o.customer}, ফোন: ${o.phone}`)}`,"_blank");});
 $("hamb").onclick=()=>$("nav").classList.toggle("open");
 $("nav").addEventListener("click",e=>{if(e.target.tagName==="A")$("nav").classList.remove("open");});
 draw();
});
