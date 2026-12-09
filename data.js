// Firebase চালু করতে নিচের null এর জায়গায় আপনার Firebase config বসান:
// const WB_FIREBASE = {apiKey:"...",authDomain:"...",projectId:"...",appId:"..."};
const WB_FIREBASE = null;
const WB_SEED = [
["ArenaX Gaming","Gaming",6500,"গেমিং কমিউনিটি ও সার্ভার ওয়েবসাইট।"],["ShopNova Store","E-commerce",8500,"অনলাইন শপের জন্য ক্লিন ক্যাটালগ ডিজাইন।"],
["BattleZone Cup","Tournament",5500,"টুর্নামেন্ট, টিম ও রেজিস্ট্রেশন লেআউট।"],["QuickTopup","Top-Up",4200,"গেম টপ-আপ সার্ভিসের ল্যান্ডিং পেজ।"],
["Vertex Business","Business",7200,"কোম্পানি ও সার্ভিস প্রেজেন্টেশনের সাইট।"],["PixelCraft Portfolio","Portfolio",3800,"ক্রিয়েটিভ কাজ তুলে ধরার পোর্টফোলিও।"],
["Cartly Market","E-commerce",9900,"বড় কালেকশনের জন্য আধুনিক স্টোরফ্রন্ট।"],["ProLeague Tour","Tournament",6200,"লিডারবোর্ড ও ম্যাচ শিডিউলসহ সাইট।"]
].map((s,i)=>({id:"seed"+i,name:s[0],category:s[1],price:s[2],desc:s[3],demo:"https://example.com",image:"",created:Date.now()-i}));
const WB=(()=>{
 let fs=null;
 async function init(){if(!WB_FIREBASE||fs)return;const a=await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js"),f=await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");fs={f,db:f.getFirestore(a.initializeApp(WB_FIREBASE))};}
 async function list(c){await init();if(fs){const s=await fs.f.getDocs(fs.f.collection(fs.db,c));return s.docs.map(d=>({...d.data(),id:d.id}));}try{return JSON.parse(localStorage.getItem("wb_"+c))||[];}catch{return[];}}
 async function put(c,o){await init();if(fs){await fs.f.setDoc(fs.f.doc(fs.db,c,o.id),o);return;}const l=await list(c),i=l.findIndex(x=>x.id===o.id);i<0?l.unshift(o):l[i]=o;localStorage.setItem("wb_"+c,JSON.stringify(l));}
 async function del(c,id){await init();if(fs){await fs.f.deleteDoc(fs.f.doc(fs.db,c,id));return;}localStorage.setItem("wb_"+c,JSON.stringify((await list(c)).filter(x=>x.id!==id)));}
 async function sites(){let l=await list("sites");if(!l.length&&!localStorage.wb_seeded){localStorage.wb_seeded=1;for(const s of WB_SEED)await put("sites",s);l=await list("sites");}return l.sort((a,b)=>(b.created||0)-(a.created||0));}
 async function settings(){return(await list("settings"))[0]||{id:"main",name:"WebBazar",wa:"",tg:""};}
 return{list,put,del,sites,settings};
})();
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const url=s=>{try{const u=new URL(s);return/^https?:$/.test(u.protocol)?u.href:"#";}catch{return"#";}};
const taka=n=>"৳"+Number(n||0).toLocaleString("en-US");
const hue=s=>[...String(s)].reduce((a,c)=>a+c.charCodeAt(0),0)*7%360;
function art(p){const h=hue(p.name);return`<div class="art" style="--h:${h}">${p.image?`<img src="${esc(url(p.image))}" alt="" onerror="this.remove()">`:""}<span class="tag">${esc(p.category)}</span><div class="win"><i></i><i></i><i></i><b>${esc(p.name)}</b></div></div>`;}
function toast(m){const t=document.getElementById("toast");t.textContent=m;t.classList.add("show");clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove("show"),2600);}
