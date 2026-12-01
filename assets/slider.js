(() => {
  'use strict';
  const root = document.getElementById('campaignSlider');
  if (!root) return;
  const slides = [...root.querySelectorAll('.campaign-slide')];
  const dots = [...root.querySelectorAll('[data-slide]')];
  const toggle = root.querySelector('[data-slider-toggle]');
  const counter = root.querySelector('[data-slider-counter]');
  const live = root.querySelector('[data-slider-live]');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, paused = motion.matches, hover = false, focus = false, timer, start, pending = 0;
  function schedule() {
    clearTimeout(timer);
    if (!paused && !hover && !focus && !document.hidden) {
      timer = setTimeout(() => {
        if (!document.querySelector('.overlay.open')) show(index + 1);
        else schedule();
      }, 7500);
    }
  }
  async function show(next, manual = false) {
    const request = ++pending;
    clearTimeout(timer);
    const target = (next + slides.length) % slides.length;
    // Keep the current photograph visible if a later image fails to load.
    const img = slides[target].querySelector('img');
    if (!img.complete || !img.naturalWidth) {
      try { img.loading = 'eager'; await img.decode(); }
      catch { schedule(); return; }
    }
    if (request !== pending) return;
    index = target;
    slides.forEach((s, i) => { s.hidden = i !== index; });
    dots.forEach((d, i) => d.setAttribute('aria-current', String(i === index)));
    counter.textContent = `${index + 1} / ${slides.length}`;
    if (manual) live.textContent = `Diapositiva ${index + 1} de ${slides.length}: ${slides[index].dataset.title}`;
    schedule();
  }
  dots.forEach(d => d.addEventListener('click', () => show(Number(d.dataset.slide), true)));
  root.querySelector('[data-slider-prev]').addEventListener('click', () => show(index - 1, true));
  root.querySelector('[data-slider-next]').addEventListener('click', () => show(index + 1, true));
  function updateToggle() {
    toggle.textContent = paused ? 'Reproducir' : 'Pausar';
    toggle.setAttribute('aria-label', paused ? 'Activar cambio automático de banners' : 'Pausar cambio automático de banners');
    toggle.setAttribute('aria-pressed', String(paused));
  }
  toggle.addEventListener('click', () => { paused = !paused; updateToggle(); schedule(); });
  root.addEventListener('mouseenter', () => { hover = true; schedule(); });
  root.addEventListener('mouseleave', () => { hover = false; schedule(); });
  root.addEventListener('focusin', () => { focus = true; schedule(); });
  root.addEventListener('focusout', e => { if (!root.contains(e.relatedTarget)) { focus = false; schedule(); } });
  root.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); show(index + (e.key === 'ArrowLeft' ? -1 : 1), true); }
  });
  const viewport = root.querySelector('.slider-window');
  viewport.addEventListener('pointerdown', e => { start = e.isPrimary ? {x:e.clientX,y:e.clientY} : null; });
  viewport.addEventListener('pointerup', e => {
    if (!start) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    start = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      show(index + (dx < 0 ? 1 : -1), true);
      const suppressClick = ev => { ev.preventDefault(); ev.stopPropagation(); };
      viewport.addEventListener('click', suppressClick, {once:true,capture:true});
      setTimeout(() => viewport.removeEventListener('click', suppressClick, true), 400);
    }
  });
  viewport.addEventListener('pointercancel', () => { start = null; });
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', e => { paused = e.matches; updateToggle(); schedule(); });
  window.addEventListener('load', () => {
    setTimeout(() => slides.slice(1).forEach(s => { s.querySelector('img').loading = 'eager'; }), 1200);
  }, {once:true});
  // The hero renders before JavaScript; controls appear only once functional.
  root.querySelector('.slider-controls').hidden = false;
  updateToggle();
  schedule();
})();
