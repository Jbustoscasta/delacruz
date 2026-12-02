// Gallery from sudaderas-premium.html, with its original transparent images.
(()=>{

const items=products.filter(p=>p.featured!==false).map(p=>({...p,letter:p.sample,src:photo(p,'rackPhoto')})); if(!items.length){document.getElementById('perchero').hidden=true;return;} document.querySelector('.pr-meta-top').textContent=items.length+' modelos · Desliza para descubrir';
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
  slide.innerHTML=`<button class="pr-card" aria-label="Ver ${esc(item.name)}"><div class="pr-photo"><img src="${esc(item.src)}" alt="${esc(item.name)} · ${esc(item.color)}"></div><div class="pr-mini"><strong>${esc(item.name)}</strong><span>${esc(item.style)} · ${esc(item.color)}</span><small>Inicial bordada: ${esc(item.letter)}</small></div></button>`;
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
  nameEl.textContent=item.name;document.querySelector('.pr-price').textContent=money(item.price)+' · Inicial bordada incluida';
  metaEl.textContent=`${esc(item.style)} · ${esc(item.color)}`;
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
