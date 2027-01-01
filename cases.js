const maxFactor={
 title:'Max Factor',format:'2000 Calorie Long Lash Era Mascara',url:videoBase+'max-factor.mp4'
};
(()=>{
 const params=new URLSearchParams(location.search);
 const variant=[1,2,3,4,5].includes(+params.get('case'))?+params.get('case'):1;
 const preview=params.has('preview');
 const root=document.querySelector('#cases');
 const frames={
  label:['The tube','Long Lash Era in Black Brown, shown horizontally'],
  tube:['One-eye test','Tina holding the tube with mascara on one eye'],
  wand:['The brush','Close-up of the tapered mascara brush against a palm'],
  apply:['Application','Brushing mascara through upper lashes'],
  finish:['The finish','Tina looking up to show the finished lashes'],
  contrast:['Side by side','Bare lashes and coated lashes in the same frame'],
  detail:['Lash detail','Close-up of lifted lashes from a slight angle'],
  angle:['The reveal','Finished makeup and pink tube held diagonally']
 };
 const button=(key)=>`<button data-still="${key}" aria-label="Enlarge — ${frames[key][0]}"><img width="360" height="450" data-file="assets/mf-${key}-sm.jpg" alt="${frames[key][1]}"><span>${frames[key][0]}</span></button>`;
 const series=[
  ['label','wand','apply','finish'],
  ['tube','wand','apply','finish'],
  ['contrast','detail','angle'],
  ['wand','apply','finish'],
  ['label','tube','wand','apply','detail','finish']
 ][variant-1];
 const text=[
  'I opened with one eye bare and one coated so you can see the difference in a single frame. A close-up of the brush leads into the application, then I show the finished look from both sides.',
  'I filmed the pink tube, the tapered brush and the application in sequence. Watch how I work the wand through the upper lashes, then turn towards the light to show the tips.',
  'What changes when only one eye has mascara on? I kept both eyes in the same light, then moved in closer to show the length and separation before finishing the second eye.',
  'The first shot puts bare and coated lashes side by side. A close-up follows the brush through my lashes before the camera pulls back for the full look.',
  'I held the wand against my palm so the fine bristles would stand out. The final close-ups show how the lashes look straight on and from below.'
 ];
 root.className='case-'+variant;
 root.innerHTML=`
 <div class="case-top"><h2 class="label">Case study &nbsp; / &nbsp; 01</h2><span class="label">Beauty &nbsp; · &nbsp; Product demo</span></div>
 <div class="case-layout">
 <div class="case-info">
  <img class="case-logo" src="assets/maxfactor.webp" alt="Max Factor" width="350" height="59">
  <h3 id="case-name"><span>2000 Calorie</span> <i>Long Lash Era</i></h3>
  <p>I used Max Factor’s lengthening mascara in Black Brown to lift and define the lashes. ${text[variant-1]}</p>
  <button class="solid watch" data-film="max-factor">Watch the film &nbsp; ↗</button>
 </div>
 <div class="case-film"><button class="case-cover" data-film="max-factor" aria-label="Play Max Factor mascara video, 32 seconds">
  <img width="540" height="960" data-file="assets/mf-cover.jpg" alt="Tina holding Max Factor mascara">
  <span aria-hidden="true">▶</span><small>00:32</small>
 </button></div>
 <div class="case-frames">${series.map(button).join('')}</div>
 </div>`;
 if(preview){
  document.body.classList.add('case-preview');
  const bar=document.createElement('nav');
  bar.className='case-nav';
  bar.setAttribute('aria-label','Case study layouts');
  bar.innerHTML=['Paper','Story','Focus','Cinema','Gallery'].map((name,i)=>`<a href="?preview=1&case=${i+1}" ${i+1===variant?'aria-current="page"':''}>${name}</a>`).join('')+`<a href="?case=${variant}#cases">Site ↗</a>`;
  document.body.prepend(bar);
  document.title='Max Factor · '+variant+' / 5 · Tina Wolfshtern';
 }
 near('#cases',()=>root.querySelectorAll('[data-file]').forEach(img=>img.src=img.dataset.file));
})();

// Case 02 — Chloé
(()=>{
 const section=document.querySelector('#chloe');
 if(document.body.classList.contains('case-preview'))return;
 const shots=[
  ['Wood & spice','Cedrus de Nuit with wood and cinnamon reflected on a silver surface'],
  ['On the vanity','Chloé perfume beside a silver necklace in a shaft of light'],
  ['The initial','An overhead view of the bottle framed by a C made of peppercorns']
 ];
 const print=i=>`<button class="fragrance-print" data-series="${i}" aria-label="Enlarge — ${shots[i][0]}">
  <img width="480" height="640" alt="${shots[i][1]}">
  <span>${shots[i][0]}</span></button>`;
 section.innerHTML=`
 <div class="case-top"><h2 class="label">Case study &nbsp; / &nbsp; 02</h2><span class="label">Fragrance &nbsp; · &nbsp; UGC photography</span></div>
 <div class="fragrance-layout">
  <div class="case-info">
   <img class="chloe-logo" src="assets/chloe.webp" alt="Chloé" width="350" height="112">
   <h3 id="chloe-title">Atelier des Fleurs<br><i>Cedrus de Nuit</i></h3>
   <p>How do you photograph a scent? I paired the deep blue glass with rough wood and cinnamon, then softened the scene with silver jewellery and a slant of light. For the overhead shot, I traced Chloé’s initial in peppercorns.</p>
   <button class="solid watch" data-series="0">View the series &nbsp; ↗</button>
  </div>
  ${print(0)}
  <div class="fragrance-pair">${print(1)}${print(2)}</div>
 </div>`;
 near('#chloe',()=>section.querySelectorAll('.fragrance-print img').forEach((img,i)=>{
  img.src='assets/cedrus-'+(i+1)+'-'+(i?'480':'900')+'.jpg';
 }));
 setupSeries(section,shots,i=>'assets/cedrus-'+(i+1)+'-1440.jpg');
})();

function setupSeries(section,shots,source){
 let current=0;
 function display(i){
  current=(i+shots.length)%shots.length;
  const image=viewer.querySelector('img');
  image.src=source(current);
  image.alt=shots[current][1];
  viewer.querySelector('output').textContent='0'+(current+1)+' / 0'+shots.length+' · '+shots[current][0];
 }
 section.addEventListener('click',event=>{
  const trigger=event.target.closest('[data-series]');
  if(!trigger)return;
  viewer.innerHTML=`<img class="fragrance-full" width="1440" height="1920" alt="">
   <div class="photo-controls"><button aria-label="Previous photo">←</button><output aria-live="polite"></output><button aria-label="Next photo">→</button></div>`;
  viewer.dataset.series=section.id;
  display(+trigger.dataset.series);
  viewer.querySelector('button:first-child').onclick=()=>display(current-1);
  viewer.querySelector('button:last-child').onclick=()=>display(current+1);
  dialog.showModal();
 });
 dialog.addEventListener('keydown',event=>{
  if(viewer.dataset.series!==section.id||!viewer.querySelector('.fragrance-full'))return;
  if(event.key==='ArrowRight')display(current+1);
  if(event.key==='ArrowLeft')display(current-1);
 });
}

const kaleidosFilm={title:'Kaleidos',format:'Four glossy lip combos',url:videoBase+'kaleidos-0101.mp4'};
(()=>{
 if(document.body.classList.contains('case-preview'))return;
 const section=document.querySelector('#kaleidos');
 const looks=[
  ['Caramel nude','Warm nude gloss with a brown outline',5560,'#a56b5c'],
  ['Dusty rose','Glossy rose lips with a soft mauve edge',5559,'#a15765'],
  ['Dark cocoa','Deep brown gloss with a sharply defined contour',5561,'#48292e'],
  ['Black plum','A high-shine plum lip with a deep violet outline',5564,'#592a50']
 ];
 section.innerHTML=`
 <div class="case-top"><h2 class="label">Case study &nbsp; / &nbsp; 03</h2><span class="label">Beauty &nbsp; · &nbsp; Video &amp; photography</span></div>
 <div class="case-layout">
  <div class="case-info">
   <img class="case-logo" src="assets/kaleidos.webp" width="350" height="75" alt="Kaleidos">
   <h3 id="lip-title">Four glossy<br><i>lip combos</i></h3>
   <p>I kept the eye makeup soft and changed just the lips. In the film, I trace the outline with a pencil, then layer gloss over it. Four close-ups show how the same look shifts from a warm nude to a deep plum.</p>
   <button class="solid watch" data-film="kaleidos">Watch the film &nbsp; ↗</button>
  </div>
  <div class="case-frames">
   ${looks.map(([name,alt,id,tone],i)=>`<button data-series="${i}" aria-label="Enlarge — ${name}"><img width="480" height="640" data-file="assets/lips-${id}-480.jpg" alt="${alt}"><span style="--tone:${tone}">${name}</span></button>`).join('')}
  </div>
  <div class="case-film"><button class="case-cover" data-film="kaleidos" aria-label="Play Kaleidos lip combos, 49 seconds">
   <img width="540" height="960" data-file="assets/kaleidos-film.jpg" alt="Tina holding a Kaleidos lip product">
   <span aria-hidden="true">▶</span><small>00:49</small>
  </button></div>
 </div>`;
 near('#kaleidos',()=>section.querySelectorAll('[data-file]').forEach(img=>img.src=img.dataset.file));
 setupSeries(section,looks,i=>'assets/lips-'+looks[i][2]+'-1086.jpg');
})();

// Keep the poster in the paper frame until playback is requested.
const caseFilms={'max-factor':maxFactor,kaleidos:kaleidosFilm};
document.querySelectorAll('[data-film]').forEach(trigger=>{
 trigger.addEventListener('click',()=>{
  const film=caseFilms[trigger.dataset.film];
  const frame=trigger.closest('section').querySelector('.case-film');
  const cover=frame.querySelector('.case-cover');
  playInline(cover,film);
 });
});
