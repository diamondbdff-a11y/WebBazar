// Firebase চালু করতে নিচের null এর জায়গায় আপনার Firebase config বসান:
// const WB_FIREBASE = {apiKey:"...",authDomain:"...",projectId:"...",appId:"..."};
const WB_FIREBASE = {
  apiKey: "AIzaSyBErItxQJRjuUdxe-xodQCyhmoLugpp7h8",
  authDomain: "webbazar-e605f.firebaseapp.com",
  projectId: "webbazar-e605f",
  storageBucket: "webbazar-e605f.firebasestorage.app",
  messagingSenderId: "158799463398",
  appId: "1:158799463398:web:d12c127f4a78a5b6594c27"
};
const WB=(()=>{
 let fs=null;
 async function init(){if(!WB_FIREBASE||fs)return;const a=await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js"),f=await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");fs={f,db:f.getFirestore(a.initializeApp(WB_FIREBASE))};}
 async function list(c){await init();if(fs){const s=await fs.f.getDocs(fs.f.collection(fs.db,c));return s.docs.map(d=>({...d.data(),id:d.id}));}try{return JSON.parse(localStorage.getItem("wb_"+c))||[];}catch{return[];}}
 async function put(c,o){await init();if(fs){await fs.f.setDoc(fs.f.doc(fs.db,c,o.id),o);return;}const l=await list(c),i=l.findIndex(x=>x.id===o.id);i<0?l.unshift(o):l[i]=o;localStorage.setItem("wb_"+c,JSON.stringify(l));}
 async function del(c,id){await init();if(fs){await fs.f.deleteDoc(fs.f.doc(fs.db,c,id));return;}localStorage.setItem("wb_"+c,JSON.stringify((await list(c)).filter(x=>x.id!==id)));}
 async function sites(){const l=await list("sites"),old=l.filter(x=>/^seed\d/.test(x.id));for(const s of old)await del("sites",s.id);return l.filter(x=>!old.includes(x)).sort((a,b)=>(b.created||0)-(a.created||0));}
 async function settings(){return(await list("settings"))[0]||{id:"main",name:"WebBazar",wa:"",tg:""};}
 return{list,put,del,sites,settings};
})();
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const url=s=>{try{const u=new URL(s);return/^https?:$/.test(u.protocol)?u.href:"#";}catch{return"#";}};
const taka=n=>"৳"+Number(n||0).toLocaleString("en-US");
const hue=s=>[...String(s)].reduce((a,c)=>a+c.charCodeAt(0),0)*7%360;
function art(p){const h=hue(p.name),im=p.image||"",s=/^data:image\//.test(im)?im:url(im),has=s&&s!=="#";return`<div class="art${has?" has":""}" style="--h:${h}">${has?`<img src="${esc(s)}" alt="${esc(p.name)}" onerror="this.parentNode.classList.remove('has');this.remove()">`:""}<span class="tag">${esc(p.category)}</span><div class="win"><i></i><i></i><i></i><b>${esc(p.name)}</b><u></u><u></u></div></div>`;}
function toast(m){const t=document.getElementById("toast");t.textContent=m;t.classList.add("show");clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove("show"),2600);}
