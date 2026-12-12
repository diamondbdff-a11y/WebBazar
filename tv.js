/* WebBazar টিভি — ব্যানারের নিচের টিভি। দোকানের প্রোডাক্ট কার্ড (#grid) থেকে নিজে নিজে ভিডিওর মতো চলে।
   অ্যাডমিন থেকে প্রোডাক্ট যোগ/বদল/মোছা হলে টিভিও নিজে আপডেট হয় — আলাদা কিছু করতে হয় না। */
(()=>{
const box=document.getElementById('htv');if(!box)return;
const grid=document.getElementById('grid'),D=4600;
let key=null,timer=null,typer=null,cur=0,scenes=[],items=[],cnt=null,lastClick=0,deb=null;
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
/* টিভির কোডিং দৃশ্য — শুধু সাজানোর অ্যানিমেশন, আসল কোনো ডেটা নয় */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const KW=/(\/\/.*|'[^']*'|<\/?[\w-]+|\/?>|\b(?:const|let|function|return|await|async|new|if|for)\b|\b\d+\b|[\w$]+(?=\())/g;
const CODE=[
 ['shop.js',["// WebBazar স্মার্ট স্টোর","const shop = new Store('WebBazar');","async function deliver(order) {","  const file = await shop.zip(order);","  if (file.ready) {","    return file.download();","  }","}","shop.on('order', deliver);"]],
 ['index.html',["<header class='top'>","  <h1>ডিজিটাল মার্কেটপ্লেস</h1>","</header>","<main id='grid'>","  <article class='card'>","    <img src='website.png'>","    <button>Buy Now</button>","  </article>","</main>"]]];
const TERM=['$ git push origin main','› ফাইল আপলোড হচ্ছে...','$ npm run build','✓ ডিজাইন তৈরি','✓ মোবাইল লেআউট ঠিক আছে','✓ নিরাপত্তা নিয়ম যুক্ত','$ deploy --live','🚀 ওয়েবসাইট প্রস্তুত!'];
function paint(line,text){
 line.textContent='';
 text.split(KW).forEach((t,i)=>{
  if(!t)return;
  const c=!(i%2)?'':t.startsWith('//')?'cm':t[0]==="'"?'st':(t[0]==='<'||/^\/?>$/.test(t))?'tg':/^\d/.test(t)?'nm':/^(const|let|function|return|await|async|new|if|for)$/.test(t)?'kw':'fn';
  line.append(el('span',c&&'k-'+c,t))})}
function win(title,cls){
 const sc=el('div','sc tech '+cls),head=el('div','whead'),body=el('div','wbody');
 head.append(el('i'),el('i'),el('i'),el('b','',title));sc.append(head,body,el('i','bar'));
 return{sc,body}}
function typeScene(title,lines,cls,dur,isCode){
 const{sc,body}=win(title,cls);
 return{sc,dur,play(){
  body.textContent='';let l=0,c=0,row=null,txt=null;
  const add=()=>{row=el('div','ln');if(isCode)row.append(el('em','',String(l+1)));txt=el('span','tx');row.append(txt);body.append(row);body.scrollTop=body.scrollHeight};
  if(calm){lines.forEach((x,i)=>{l=i;add();paint(txt,x)});return}
  add();
  typer=setInterval(()=>{
   const full=lines[l],cmd=isCode||full[0]==='$';
   c=cmd?c+1:full.length;
   paint(txt,full.slice(0,c));
   if(c>=full.length){if(++l>=lines.length){row.classList.add('end');clearInterval(typer);return}c=0;add()}
  },isCode?28:55)}}}
function buildScene(){
 const{sc,body}=win('লাইভ প্রিভিউ — সাইট তৈরি হচ্ছে','build');
 return{sc,dur:5200,play(){
  body.textContent='';
  const page=el('div','bp');
  ['bnav','bhero','bcard','bcard','bcard','bbtn'].forEach((k,i)=>{const b=el('div','bk '+k);b.style.animationDelay=i*.42+'s';page.append(b)});
  const prog=el('div','bprog');prog.append(el('i'));
  body.append(page,prog,el('div','bcur','➤'))}}}
const techList=()=>[
 typeScene(CODE[0][0],CODE[0][1],'code',7600,true),
 buildScene(),
 typeScene('টার্মিনাল',TERM,'term',6200,false),
 typeScene(CODE[1][0],CODE[1][1],'code',7000,true)];
function read(){
 return [...document.querySelectorAll('#grid .card')].slice(0,12).map(c=>{
  const im=c.querySelector('.im img'),h=c.querySelector('h3'),p=c.querySelector('.price'),o=c.querySelector('.off');
  return{el:c,img:im?im.getAttribute('src')||'':'',title:h?h.textContent.trim():'',price:p,priceTxt:p?p.textContent.trim():'',off:o?o.textContent.trim():''}
 }).filter(x=>x.title)}
function stop(){clearTimeout(timer);clearInterval(typer);timer=typer=null}
function show(n){
 if(!scenes.length)return;
 stop();scenes[cur].sc.classList.remove('on');cur=n;
 const s=scenes[cur];box.style.setProperty('--d',s.dur+'ms');
 if(s.play)s.play();
 s.sc.classList.add('on');
 cnt.textContent=s.item?bn(s.n)+'/'+bn(items.length):'</> কোডিং';
 if(scenes.length>1)timer=setTimeout(()=>show((cur+1)%scenes.length),s.dur)}
function go(){
 const it=scenes[cur]&&scenes[cur].item;
 if(!it){grid&&grid.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(!it.el.isConnected)return;
 it.el.scrollIntoView({behavior:'smooth',block:'center'});
 it.el.classList.add('tvflash');setTimeout(()=>it.el.classList.remove('tvflash'),1800)}
function product(it,i){
 const sc=el('div','sc shot');
 if(it.img){const im=el('img');im.src=it.img;im.alt='';im.decoding='async';sc.append(im)}
 else sc.append(el('div','ph',it.title.charAt(0)));
 const cap=el('div','cap');
 cap.append(el('h4','',it.title));
 const row=el('div','prow');
 if(it.price){const pr=it.price.cloneNode(true);pr.removeAttribute('id');row.append(pr)}
 if(it.off)row.append(el('span','toff',it.off));
 cap.append(row);sc.append(cap,el('i','bar'));
 return{sc,dur:D,item:it,n:i+1}}
function render(){
 stop();scenes=[];cur=0;box.textContent='';
 const frame=el('div','tvf'),scr=el('div','tvs');
 scr.setAttribute('role','button');scr.tabIndex=0;scr.setAttribute('aria-label','প্রোডাক্ট দেখুন');
 scr.addEventListener('click',go);scr.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}});
 /* ছবি আর কোডিং দৃশ্য পালা করে আসে */
 const tech=techList(),shots=items.map(product);
 for(let i=0;i<Math.max(shots.length,tech.length);i++){
  if(shots.length&&(i<shots.length))scenes.push(shots[i]);
  if(i<tech.length)scenes.push(tech[i])}
 scenes.forEach(s=>scr.append(s.sc));
 const live=el('span','live');live.append(el('i'),document.createTextNode('LIVE'));
 cnt=el('span','cnt');
 const tk=el('div','tick'),names=(items.length?items.map(x=>x.title):['WebBazar টিভি','নতুন প্রোডাক্ট শীঘ্রই আসছে']).join('  ✦  ')+'  ✦  ';
 tk.append(el('span','',names+names));
 scr.append(live,cnt,tk);frame.append(scr);box.append(frame);
 show(0)}
function update(){
 items=read();
 const k=items.map(x=>x.title+'|'+x.priceTxt+'|'+x.img.length+'|'+x.off).join('~');
 if(k===key)return;key=k;render()}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#sorts,#cats,#catGrid'))lastClick=Date.now()},true);
if(grid)new MutationObserver(()=>{if(Date.now()-lastClick<700)return;clearTimeout(deb);deb=setTimeout(update,250)}).observe(grid,{childList:true,subtree:true});
update();setTimeout(update,1500);
})();
