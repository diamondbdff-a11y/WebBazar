/* হোমপেজের প্রিমিয়াম ছবি স্লাইডার — ছবি অ্যাডমিন প্যানেল → Hero Slider থেকে আসে। একটার বেশি ছবি হলে নিজে নিজে ওপরে উঠে বদলায়। */
(()=>{
const box=$('#hslide'),hero=$('#home');let key=null,cur=0,timer=null,els=[];
function stop(){clearInterval(timer);timer=null}
function draw(){
 const l=[...DB.d.slides].filter(x=>x&&x.img).sort((a,b)=>(a.o||0)-(b.o||0)),k=l.map(x=>x.id+x.o).join();
 if(k===key)return;key=k;stop();els=[];cur=0;
 hero.classList.toggle('hasslides',!!l.length);hero.classList.toggle('noslides',!l.length);
 if(!l.length){box.className='hslide art';box.innerHTML=typeof HERO_SVG==='string'?HERO_SVG:'';return}
 box.className='hslide';
 box.innerHTML=l.map((x,i)=>`<div class="sl${i?'':' on'}"><img src="${esc(x.img)}" alt="" ${i?'loading="lazy"':''}></div>`).join('')+(l.length>1?`<div class="dots">${l.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`:'');
 els=$$('.sl',box);if(l.length<2)return;
 const dots=$$('.dots i',box);
 timer=setInterval(()=>{const old=cur;cur=(cur+1)%els.length;const n=els[cur],o=els[old];
  n.style.transition='none';n.style.transform='translateY(100%)';void n.offsetHeight;n.style.transition='';n.style.transform='translateY(0)';
  o.style.transform='translateY(-100%)';
  dots.forEach((d,i)=>d.classList.toggle('on',i===cur));
  setTimeout(()=>{if(o!==els[cur]){o.style.transition='none';o.style.transform='translateY(100%)';void o.offsetHeight;o.style.transition=''}},900)},3500)}
const prev=DB.onSync;DB.onSync=()=>{prev&&prev();draw()};draw();
})();
