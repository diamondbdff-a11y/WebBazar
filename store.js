document.addEventListener("DOMContentLoaded",()=>{
 let items=wbLoad(),cat="সব";
 const grid=document.getElementById("listingGrid"),search=document.getElementById("search"),empty=document.getElementById("empty");
 function draw(){const q=search.value.toLowerCase().trim(),list=items.filter(p=>(cat==="সব"||p.category===cat)&&(`${p.name} ${p.category} ${p.desc}`).toLowerCase().includes(q));grid.innerHTML=list.map(p=>`<article class="site-card">${wbArtwork(p)}<div class="site-info"><h3>${wbEscape(p.name)}</h3><p>${wbEscape(p.desc)}</p><div class="price-row"><b class="price">${wbMoney(p.price)}</b><small>এককালীন মূল্য</small></div><div class="card-actions"><a class="demo-btn" href="${wbUrl(p.demo)}" target="_blank" rel="noreferrer">Demo Visit ↗</a><button class="buy-btn" data-buy="${wbEscape(p.id)}">Buy Now</button></div></div></article>`).join("");empty.hidden=list.length>0;}
 search.addEventListener("input",draw);
 document.querySelectorAll("#categories button").forEach(b=>b.addEventListener("click",()=>{document.querySelector("#categories .selected").classList.remove("selected");b.classList.add("selected");cat=b.dataset.cat;draw();}));
 grid.addEventListener("click",e=>{if(e.target.closest("[data-buy]")){const p=items.find(x=>x.id===e.target.closest("[data-buy]").dataset.buy);document.getElementById("toast").textContent=`${p.name} — এটি ডেমো। অর্ডারের জন্য WhatsApp/Telegram-এ যোগাযোগ করুন।`;const t=document.getElementById("toast");t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2800);}});
 document.getElementById("hamb").onclick=()=>document.getElementById("nav").classList.toggle("open");
 draw();
});