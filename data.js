// Shared demo data. Both pages use the same browser localStorage key.
const WB_KEY = "webbazar_demo_products_v2";
const WB_DEFAULTS = [
 {id:"wb101",name:"ArenaX Gaming",category:"Gaming",price:6500,desc:"আধুনিক গেমিং কমিউনিটি ও গেম সার্ভার ওয়েবসাইট।",demo:"https://example.com",image:"",c1:"#124c81",c2:"#1b9bb4"},
 {id:"wb102",name:"ShopNova Store",category:"E-commerce",price:8500,desc:"প্রোডাক্ট ক্যাটালগ ও অনলাইন শপের জন্য ক্লিন ডিজাইন।",demo:"https://example.com",image:"",c1:"#6941a5",c2:"#d15c9b"},
 {id:"wb103",name:"BattleZone Cup",category:"Tournament",price:5500,desc:"ই-স্পোর্টস টুর্নামেন্ট, টিম ও রেজিস্ট্রেশন লেআউট।",demo:"https://example.com",image:"",c1:"#873b36",c2:"#e38b48"},
 {id:"wb104",name:"QuickTopup",category:"Top-Up",price:4200,desc:"গেম টপ-আপ সার্ভিসের জন্য আকর্ষণীয় ল্যান্ডিং পেজ।",demo:"https://example.com",image:"",c1:"#135b62",c2:"#25b9a3"},
 {id:"wb105",name:"Vertex Business",category:"Business",price:7200,desc:"কোম্পানি, সার্ভিস ও ক্লায়েন্ট প্রেজেন্টেশনের সাইট।",demo:"https://example.com",image:"",c1:"#244c83",c2:"#4e9cdd"},
 {id:"wb106",name:"PixelCraft Portfolio",category:"Portfolio",price:3800,desc:"ক্রিয়েটিভ কাজ ও ব্যক্তিগত ব্র্যান্ড তুলে ধরুন।",demo:"https://example.com",image:"",c1:"#4e3d8e",c2:"#9b72d9"},
 {id:"wb107",name:"PlayGrid Gaming",category:"Gaming",price:5900,desc:"গেমিং নিউজ, কমিউনিটি ও ইভেন্টের জন্য রেডি ডিজাইন।",demo:"https://example.com",image:"",c1:"#18516c",c2:"#27a7bf"},
 {id:"wb108",name:"Cartly Market",category:"E-commerce",price:9900,desc:"বড় প্রোডাক্ট কালেকশনের জন্য আধুনিক স্টোরফ্রন্ট।",demo:"https://example.com",image:"",c1:"#79512c",c2:"#d99b4b"},
 {id:"wb109",name:"ProLeague Tour",category:"Tournament",price:6200,desc:"লিডারবোর্ড ও ম্যাচ শিডিউলসহ টুর্নামেন্ট সাইট।",demo:"https://example.com",image:"",c1:"#733b68",c2:"#ce6eaa"},
 {id:"wb110",name:"Nova Agency",category:"Business",price:7800,desc:"সার্ভিস ও এজেন্সি প্রেজেন্টেশনের জন্য প্রিমিয়াম ডিজাইন।",demo:"https://example.com",image:"",c1:"#254d79",c2:"#3d9ab5"},
 {id:"wb111",name:"TopUp Express",category:"Top-Up",price:4600,desc:"দ্রুত টপ-আপ সার্ভিস ও প্রাইস প্যাকেজ লেআউট।",demo:"https://example.com",image:"",c1:"#315b36",c2:"#63b65f"},
 {id:"wb112",name:"Creative Folio",category:"Portfolio",price:3900,desc:"ডিজাইনার ও ডেভেলপারদের জন্য পার্সোনাল পোর্টফোলিও।",demo:"https://example.com",image:"",c1:"#39477d",c2:"#7c83cb"}
];
function wbLoad(){try{const x=JSON.parse(localStorage.getItem(WB_KEY));return Array.isArray(x)?x:WB_DEFAULTS.map(p=>({...p}));}catch{return WB_DEFAULTS.map(p=>({...p}));}}
function wbSave(items){localStorage.setItem(WB_KEY,JSON.stringify(items));}
function wbEscape(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function wbUrl(s){try{const u=new URL(s);return ["http:","https:"].includes(u.protocol)?u.href:"#";}catch{return "#";}}
function wbMoney(n){return "৳"+Number(n||0).toLocaleString("en-US");}
function wbArtwork(p,admin=false){const image=p.image?`<img src="${wbEscape(p.image)}" alt="${wbEscape(p.name)} preview" onerror="this.remove()">`:"";return `<div class="${admin?"admin-thumb":"site-art"}" style="--c1:${wbEscape(p.c1||"#174c7b")};--c2:${wbEscape(p.c2||"#238eb1")}">${image}<span class="art-label">${wbEscape(p.category)}</span><div class="${admin?"thumb-window":"art-window"}"><b>${wbEscape(p.name)}</b><small>YOUR NEXT DIGITAL IDEA</small>${admin?"":'<div class="art-lines"><i></i><i></i><i></i></div>'}</div></div>`;}
