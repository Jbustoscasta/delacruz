// Gallery from sudaderas-premium.html, with its original transparent images.
(()=>{

const items=[{"id": "lino", "name": "Lino", "color": "Crudo", "style": "Cuello camisero", "letter": "D", "src": "assets/rack-premium/lino.webp"}, {"id": "verbena", "name": "Verbena", "color": "Crudo", "style": "Cuello redondo", "letter": "S", "src": "assets/rack-premium/verbena.webp"}, {"id": "marinero", "name": "Marinero", "color": "Azul marino", "style": "Cuello camisero", "letter": "C", "src": "assets/rack-premium/marinero.webp"}, {"id": "amapola", "name": "Amapola", "color": "Azul marino", "style": "Cuello redondo", "letter": "N", "src": "assets/rack-premium/amapola.webp"}, {"id": "sevilla", "name": "Sevilla", "color": "Burdeos", "style": "Cuello camisero", "letter": "B", "src": "assets/rack-premium/sevilla.webp"}, {"id": "grosella", "name": "Grosella", "color": "Burdeos", "style": "Cuello redondo", "letter": "M", "src": "assets/rack-premium/grosella.webp"}, {"id": "limonero", "name": "Limonero", "color": "Amarillo pastel", "style": "Cuello camisero", "letter": "A", "src": "assets/rack-premium/limonero.webp"}, {"id": "leonor", "name": "Leonor", "color": "Amarillo pastel", "style": "Cuello redondo", "letter": "L", "src": "assets/rack-premium/leonor.webp"}, {"id": "nenufar", "name": "Nenúfar", "color": "Verde agua", "style": "Cuello camisero", "letter": "E", "src": "assets/rack-premium/nenufar.webp"}, {"id": "olivia", "name": "Olivia", "color": "Verde agua", "style": "Cuello redondo", "letter": "V", "src": "assets/rack-premium/olivia.webp"}];
const colors={'Crudo':'#e7dcc2','Azul marino':'#23394c','Burdeos':'#7d3640','Amarillo pastel':'#e8d37c','Verde agua':'#aacaba'};
const track=document.getElementById('pr-track');
const swatches=document.getElementById('pr-swatches');
const nameEl=document.getElementById('pr-name');
const metaEl=document.getElementById('pr-meta');
const counterEl=document.getElementById('pr-counter');
const progressBar=document.getElementById('pr-progressBar');
const prevBtn=document.getElementById('pr-prev');
const nextBtn=document.getElementById('pr-next');
let active=0;
let lock=false;
items.forEach((item,i)=>{
  const slide=document.createElement('article');
  slide.className='pr-slide'+(i===0?' pr-is-active':'');
  slide.dataset.index=i;
  slide.innerHTML=`<button class="pr-card" aria-label="Ver ${item.name}"><div class="pr-photo"><img src="${item.src}" alt="${item.name} · ${item.color}"></div><div class="pr-mini"><strong>${item.name}</strong><span>${item.style} · ${item.color}</span><small>Inicial bordada: ${item.letter}</small></div></button>`;
  slide.querySelector('.pr-card').addEventListener('click',()=>go(i));
  track.appendChild(slide);
  const dot=document.createElement('button');
  dot.className='pr-dot'; dot.type='button'; dot.setAttribute('aria-label','Ver '+item.name); dot.style.setProperty('--swatch', colors[item.color]||'#ddd');
  dot.innerHTML='<i aria-hidden="true"></i>'; dot.addEventListener('click',()=>go(i)); swatches.appendChild(dot);
});
const slides=[...track.querySelectorAll('.pr-slide')];

function clamp(v,min,max){return Math.max(min,Math.min(max,v));}
function updateUI(){
  slides.forEach((s,i)=>s.classList.toggle('pr-is-active', i===active));
  [...swatches.children].forEach((d,i)=>d.setAttribute('aria-current', i===active ? 'true' : 'false'));
  const item=items[active];
  nameEl.textContent=item.name;
  metaEl.textContent=`${item.style} · ${item.color}`;
  counterEl.textContent=`${String(active+1).padStart(2,'0')} / ${String(items.length).padStart(2,'0')}`;
  progressBar.style.width=`${((active+1)/items.length)*100}%`;
  prevBtn.disabled=active===0;
  nextBtn.disabled=active===items.length-1;
}
function go(i, behavior='smooth'){
  active=clamp(i,0,items.length-1);
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) behavior='auto';
  const slide=slides[active];
  lock=true;
  track.scrollTo({left:slide.offsetLeft-slides[0].offsetLeft, behavior});
  updateUI();
  window.clearTimeout(go._t); go._t=window.setTimeout(()=>lock=false, behavior==='smooth'?380:0);
}
function nearestIndex(){
  if(lock) return;
  const left=track.scrollLeft;
  let best=0, dist=Infinity;
  slides.forEach((slide,i)=>{
    const d=Math.abs(slide.offsetLeft-slides[0].offsetLeft-left);
    if(d<dist){dist=d; best=i;}
  });
  if(best!==active){active=best; updateUI();}
}
let raf=0;
track.addEventListener('scroll', ()=>{ if(raf) cancelAnimationFrame(raf); raf=requestAnimationFrame(nearestIndex); }, {passive:true});
track.addEventListener('keydown', e=>{ if(e.key==='ArrowRight'){e.preventDefault();go(active+1)} if(e.key==='ArrowLeft'){e.preventDefault();go(active-1)} });
prevBtn.addEventListener('click',()=>go(active-1));
nextBtn.addEventListener('click',()=>go(active+1));
document.getElementById('pr-cta').addEventListener('click',()=>showProduct(items[active].id));
updateUI();
track.scrollLeft=0;
new ResizeObserver(()=>{track.style.setProperty('--tail',Math.max(0,track.clientWidth-slides[0].getBoundingClientRect().width)+'px')}).observe(track);

})();
