/* WebBazar টিভি — ব্যানারের নিচের টিভি। দোকানের প্রোডাক্ট কার্ড (#grid) থেকে নিজে নিজে ভিডিওর মতো চলে।
   অ্যাডমিন থেকে প্রোডাক্ট যোগ/বদল/মোছা হলে টিভিও নিজে আপডেট হয় — আলাদা কিছু করতে হয় না। */
(()=>{
const box=document.getElementById('htv');if(!box)return;
const grid=document.getElementById('grid'),D=4600;
let key=null,timer=null,cur=0,scenes=[],items=[],cnt=null,lastClick=0,deb=null;
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function read(){
 return [...document.querySelectorAll('#grid .card')].slice(0,12).map(c=>{
  const im=c.querySelector('.im img'),h=c.querySelector('h3'),p=c.querySelector('.price'),o=c.querySelector('.off');
  return{el:c,img:im?im.getAttribute('src')||'':'',title:h?h.textContent.trim():'',price:p,priceTxt:p?p.textContent.trim():'',off:o?o.textContent.trim():''}
 }).filter(x=>x.title)}
function stop(){clearInterval(timer);timer=null}
function show(n){
 if(!scenes.length)return;
 scenes[cur].classList.remove('on');cur=n;scenes[cur].classList.add('on');
 if(cnt)cnt.textContent=bn(cur+1)+'/'+bn(scenes.length)}
function go(){
 const it=items[cur];if(!it||!it.el.isConnected)return;
 it.el.scrollIntoView({behavior:'smooth',block:'center'});
 it.el.classList.add('tvflash');setTimeout(()=>it.el.classList.remove('tvflash'),1800)}
function render(){
 stop();scenes=[];cur=0;cnt=null;box.textContent='';
 const frame=el('div','tvf'),scr=el('div','tvs');
 scr.setAttribute('role','button');scr.tabIndex=0;scr.setAttribute('aria-label','প্রোডাক্ট দেখুন');
 scr.addEventListener('click',go);scr.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}});
 box.style.setProperty('--d',D+'ms');
 if(!items.length){
  const sc=el('div','sc idle on');
  sc.append(el('b','',' WebBazar টিভি'),el('span','','নতুন প্রোডাক্ট শীঘ্রই আসছে'));
  scr.append(sc);frame.append(scr);box.append(frame);return}
 items.forEach((it,i)=>{
  const sc=el('div','sc'+(i?'':' on'));
  if(it.img){const im=el('img');im.src=it.img;im.alt='';im.decoding='async';sc.append(im)}
  else sc.append(el('div','ph',it.title.charAt(0)));
  const cap=el('div','cap');
  cap.append(el('h4','',it.title));
  const row=el('div','prow');
  if(it.price){const pr=it.price.cloneNode(true);pr.removeAttribute('id');row.append(pr)}
  if(it.off)row.append(el('span','toff',it.off));
  cap.append(row);sc.append(cap,el('i','bar'));
  scr.append(sc);scenes.push(sc)});
 const live=el('span','live');live.append(el('i'),document.createTextNode('LIVE'));
 cnt=el('span','cnt',bn(1)+'/'+bn(items.length));
 const tk=el('div','tick'),names=items.map(x=>x.title).join('  ✦  ')+'  ✦  ';
 tk.append(el('span','',names+names));
 scr.append(live,cnt,tk);frame.append(scr);box.append(frame);
 if(items.length>1)timer=setInterval(()=>show((cur+1)%scenes.length),D)}
function update(){
 items=read();
 const k=items.map(x=>x.title+'|'+x.priceTxt+'|'+x.img.length+'|'+x.off).join('~');
 if(k===key)return;key=k;render()}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#sorts,#cats,#catGrid'))lastClick=Date.now()},true);
if(grid)new MutationObserver(()=>{if(Date.now()-lastClick<700)return;clearTimeout(deb);deb=setTimeout(update,250)}).observe(grid,{childList:true,subtree:true});
update();setTimeout(update,1500);
})();
