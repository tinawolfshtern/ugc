const $=s=>document.querySelector(s);
const theme=Number(new URLSearchParams(location.search).get('v'));
const v=[1,2,3,4,5].includes(theme)?theme:0;
document.body.className='v'+v;
const label='<div class="label">Warsaw, PL &nbsp; / &nbsp; EU-based</div>';
const name='<h1>Tina <i>Wolfshtern</i></h1>';
const role='<p class="role">Beauty & fashion UGC creator</p>';
const tagline='<p class="tag">A makeup artist’s eye.<br>A marketer’s mindset.</p>';
const actions='<div class="actions"><a class="solid" href="#work">Explore work ↓</a><a href="#about">About me ↗</a></div>'+
 '<a class="intro-email" href="mailto:tinawolfshtern@gmail.com"><svg aria-hidden="true" width="18" height="16" viewBox="0 0 20 16" stroke="currentColor" fill="none" stroke-width="1.5"><rect x="1" y="1" width="18" height="14" rx="2"/><path d="M2 3l8 6 8-6"/></svg>tinawolfshtern@gmail.com</a>';
const pic=(i,big=false)=>`<img alt="${photos[i]}" src="assets/${i}-480.webp" ${big?'fetchpriority="high" srcset="assets/'+i+'-480.webp 480w, assets/'+i+'-1060.webp 1060w" sizes="(max-width: 720px) 65vw, 40vw"':''} width="480" height="640">`;
const eye=`<svg aria-hidden="true" class="eye" viewBox="0 0 92 56" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 33Q43 -6 88 33Q44 67 4 33ZM46 4V14M26 8L30 17M66 8L62 17M9 17L16 23M83 17L76 23"/><circle cx="46" cy="32" r="13"/><path fill="currentColor" d="M46 23Q47 31 54 32Q47 33 46 41Q45 33 38 32Q45 31 46 23Z"/></svg>`;
const signature=`<svg viewBox="0 0 184 56" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
 <path d="M5 22Q-3 15 28 10L64 5M35 9C20 37 15 57 37 32L49 20Q32 47 54 28L64 18L54 35C71 12 78 13 70 26S70 37 81 25M97 20C99 8 70 33 80 34Q85 35 97 20Q82 44 111 24M53 11L55 8M28 48Q84 34 159 43"/>
 <path d="M109 17C117 9 127 3 125 11S115 44 124 35L147 9C138 39 138 43 148 34Q165 17 172 4Q179 -1 176 9Q174 15 165 17"/>
 </svg>`;
$('.word').innerHTML=signature+(v===4?eye:'');
$('#hero').innerHTML=`<div class="intro">${label+name+role+tagline+actions}</div>
 <div class="collage">
 <div class="print">${pic(68,true)}
 ${v===0?`<img class="binder" src="assets/clip.webp" alt=""><div class="seal">${eye}</div>`:''}</div>
 <svg class="defs" aria-hidden="true" width="0" height="0"><filter id="paper-edge" x="-20%" y="-15%" width="140%" height="130%" color-interpolation-filters="sRGB">
 <feMorphology in="SourceAlpha" operator="dilate" radius="${[6,6,5,7,5,6][v]}" result="edge"/>
 <feGaussianBlur in="edge" stdDeviation="1.3" result="soft"/>
 <feComponentTransfer in="soft" result="shape"><feFuncA type="linear" slope="7" intercept="-2"/></feComponentTransfer>
 <feFlood flood-color="#fffdf7"/><feComposite in2="shape" operator="in"/>
 <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></svg>
 <div class="cutout"><img src="assets/tina-full.webp" width="209" height="524" alt="Tina in a white blouse and black maxi skirt"></div>
 ${v?'<img class="stars" alt="" src="assets/43-200.webp">':''}
 ${v===2?'<div class="seal">'+eye+'</div>':''}
 ${v===3?'<img class="binder" src="assets/clip.webp" alt="">':''}
 </div>`;
if(v===1)$('.tag').innerHTML=$('.tag').innerHTML.replace('<br>',eye+'<br>');
if(v===3)$('h1 i').insertAdjacentHTML('beforebegin',eye);
if(v===5)$('#brands').insertAdjacentHTML('afterbegin',eye);
const brands=[
 ['chloe','Chloé'],['yesstyle','YesStyle'],['maxfactor','Max Factor'],['girlcult','Girlcult'],['kaleidos','Kaleidos'],
 ['calvin','Calvin Klein'],['vt','VT Cosmetics'],['medicube','Medicube'],['boss','Hugo Boss'],['temu','Temu']
];
$('.marks').innerHTML=brands.map(([file,brand])=>`<div><img class="${file}" alt="${brand}" loading="lazy" src="assets/${file}.webp"></div>`).join('');
// Vary the torn edges once per card so both halves loop seamlessly.
function tornEdge(seed){
 const points=[];
 const jitter=()=>{
  seed=(seed*16807)%2147483647;
  return (seed/2147483647)**1.5;
 };
 for(let i=0;i<80;i++)points.push(`${i*1.25}% ${(jitter()*5).toFixed(2)}%`);
 for(let i=0;i<32;i++)points.push(`${(100-jitter()*2.2).toFixed(2)}% ${i*3.125}%`);
 for(let i=80;i>0;i--)points.push(`${i*1.25}% ${(100-jitter()*5).toFixed(2)}%`);
 for(let i=32;i>0;i--)points.push(`${(jitter()*2.2).toFixed(2)}% ${i*3.125}%`);
 return 'polygon('+points.join(',')+')';
}
if(v===0){
 const row=$('.marks');
 Array.from(row.children).forEach((el,i)=>el.style.setProperty('--edge',tornEdge(511+i*23)));
 const track=document.createElement('div');
 track.className='track';
 row.replaceWith(track);
 const duplicate=row.cloneNode(true);
 duplicate.setAttribute('aria-hidden','true');
 track.append(row,duplicate);
 const reel=document.createElement('div');
 reel.className='reel';
 track.replaceWith(reel);
 reel.append(track);
 const button=document.createElement('button');
 button.className='motion';
 $('#brands').append(button);
 function pause(paused){
  track.classList.toggle('paused',paused);
  button.setAttribute('aria-label',paused?'Play brand carousel':'Pause brand carousel');
  button.innerHTML=paused?'▶':'<svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path stroke="currentColor" stroke-width="3" d="M3 1v12M9 1v12"/></svg>';
 }
 pause(false);
 button.onclick=()=>pause(!track.classList.contains('paused'));
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 const accessibility=()=>{
  reel.tabIndex=preference.matches?0:-1;
  reel.scrollLeft=0;
 };
 preference.addEventListener('change',accessibility);
 accessibility();
}
function clip(i){
 const w=works[i];
 return `<article class="clip"><div class="still"><button data-play="${i}" aria-label="Play ${w.title} — ${w.format}"><img ${!('IntersectionObserver' in window)?'src':'data-src'}="assets/${w.poster}.jpg" alt="" width="400" height="712"><b aria-hidden="true">▶</b></button></div><strong>${w.title}</strong><span>${w.format}</span></article>`;
}
let filter=0;
$('#filters').innerHTML=categories.map((c,i)=>`<button data-filter="${i}">${c}</button>`).join('');
const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting){
  const img=entry.target;
  img.src=img.dataset.src;
  observer.unobserve(img);
 }
},{rootMargin:'120px'}):null;
function render(){
 document.querySelectorAll('#clips video').forEach(releasePlayer);
 observer?.disconnect();
 const groups=categories.map((title,i)=>({title,i,items:works.filter(w=>w.category===i)}))
 .filter(g=>g.items.length&&(!filter||g.i===filter));
 $('#clips').innerHTML=groups.map(g=>
  `<h3>${g.title}</h3><div class="grid">${g.items.map(w=>clip(works.indexOf(w))).join('')}</div>`
 ).join('');
 if(observer)document.querySelectorAll('#clips img').forEach(img=>observer.observe(img));
 $('#count').textContent=groups.reduce((sum,g)=>sum+g.items.length,0)+' videos';
 document.querySelectorAll('#filters button').forEach((el,i)=>el.setAttribute('aria-pressed',i===filter));
}
render();
function near(id,fn){
 if(!window.IntersectionObserver)return fn();
 const observer=new IntersectionObserver(entries=>{
 if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();fn()}
 },{rootMargin:'180px'});
 observer.observe($(id));
}

near('#photos',()=>$('#gallery').innerHTML=[6,17,11,14,1,22,60,41].map(i=>`<button data-photo="${i}">${pic(i)}</button>`).join(''));
const dialog=$('dialog'),viewer=$('#viewer');
document.addEventListener('play',event=>{
 if(event.target instanceof HTMLVideoElement){
  document.querySelectorAll('video').forEach(player=>{
   if(player!==event.target)player.pause();
  });
 }
},true);
new MutationObserver(()=>{
 if(dialog.open)document.querySelectorAll('video').forEach(player=>player.pause());
}).observe(dialog,{attributes:true,attributeFilter:['open']});
document.addEventListener('click',e=>{
 const t=e.target.closest('button,a');
 if(e.target===dialog||t===dialog.querySelector('button'))dialog.close();
 if(!t)return;
 const {play,photo,still,filter:f}=t.dataset;
 if(f!==undefined){filter=+f;render()}
 if(still){
 viewer.innerHTML=`<img src="assets/mf-${still}.jpg" alt="${t.querySelector('img').alt}">`;
 dialog.showModal();
 }else if(photo){
  viewer.innerHTML=pic(photo).replace('-480','-1060');
  dialog.showModal();
 }else if(play!==undefined){
  playInline(t,works[play]);
 }
});
dialog.onclose=()=>viewer.replaceChildren();

function releasePlayer(player){
 const cover=player.parentElement.querySelector('button');
 cover.dataset.resume=player.ended?0:player.currentTime;
 player.pause();
 player.onerror=null;
 player.removeAttribute('src');
 player.load();
 player.remove();
 cover.hidden=false;
}

function playInline(cover,film){
 document.querySelectorAll('video').forEach(other=>{
  if(other.parentElement!==cover.parentElement)releasePlayer(other);
 });
 const frame=cover.parentElement;
 let player=frame.querySelector('video');
 if(!player){
  player=document.createElement('video');
  player.controls=true;
  player.playsInline=true;
  const image=cover.querySelector('img');
  player.poster=image.dataset.file||image.dataset.src||image.src;
  player.setAttribute('aria-label',film.title+' — '+film.format);
  player.onerror=()=>{
   player.remove();
   cover.hidden=false;
   cover.querySelector('small,b').textContent='Retry';
   cover.setAttribute('aria-label','Retry '+film.title);
  };
  player.src=film.url;
  if(+cover.dataset.resume>0)player.currentTime=+cover.dataset.resume;
  cover.hidden=true;
  frame.append(player);
 }
 player.play().catch(()=>{ /* Native controls remain available. */ });
 player.focus({preventScroll:true});
 const rect=frame.getBoundingClientRect();
 if(rect.top<0||rect.bottom>innerHeight)frame.scrollIntoView({block:'center'});
}
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(console.warn);

const inquiry=$('#inquiry');
const message=inquiry.elements.message;
const fallback=$('#email-fallback');
const statusLine=$('#send-status');
const submitButton=inquiry.querySelector('button');
const directDelivery=Boolean(inquiry.elements.access_key.value.trim());
submitButton.disabled=false;
if(directDelivery){
 submitButton.textContent='Send message ↗';
 inquiry.querySelector('small').hidden=false;
}
function updateDraft(){
 fallback.href='mailto:tinawolfshtern@gmail.com?subject=UGC%20portfolio%20inquiry&body='+encodeURIComponent(message.value+'\n\nReply to: '+inquiry.elements.email.value);
}
inquiry.addEventListener('input',()=>{
 message.setCustomValidity('');
 if(!fallback.hidden)updateDraft();
 else statusLine.textContent='';
});
inquiry.addEventListener('submit',async event=>{
 event.preventDefault();
 const button=inquiry.querySelector('button');
 if(button.disabled||inquiry.elements.botcheck.checked)return;
 if(!message.value.trim()){
  message.setCustomValidity('Please enter a message.');
  message.reportValidity();
  return;
 }
 if(!directDelivery){
  updateDraft();
  statusLine.textContent='Send the draft in your email app, or email me directly at tinawolfshtern@gmail.com.';
  location.href=fallback.href;
  return;
 }
 const payload=Object.fromEntries(new FormData(inquiry));
 button.disabled=true;
 message.readOnly=inquiry.elements.email.readOnly=true;
 button.textContent='Sending…';
 fallback.hidden=true;
 statusLine.textContent='';
 const controller=new AbortController();
 const timeout=setTimeout(()=>controller.abort(),15000);
 try{
  const response=await fetch(inquiry.action,{
   method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},
   body:JSON.stringify(payload),signal:controller.signal
  });
  const result=await response.json();
  if(!response.ok||result.success!==true)throw Error('Unconfirmed');
  statusLine.textContent='Thanks! Your message has been submitted.';
  inquiry.reset();
 }catch{
  statusLine.textContent='I couldn’t confirm delivery. Your message is still here. Try again or email me directly.';
  updateDraft();
  fallback.hidden=false;
 }finally{
  clearTimeout(timeout);
  message.readOnly=inquiry.elements.email.readOnly=false;
  button.disabled=false;
  button.textContent='Send message ↗';
 }
});
