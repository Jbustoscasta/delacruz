(() => {
  'use strict';
  const search = $('catalogSearch');
  search.addEventListener('input', () => { searchTerm = search.value; renderCatalog(); });
  $('toggleSaved').onclick = () => { onlySaved = !onlySaved; renderCatalog(); };
  function resetCatalog() {
    searchTerm = ''; onlySaved = false; filter = 'Todos'; colorFilter = 'Todos'; search.value = '';
    document.querySelectorAll('[data-filter]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.filter === 'Todos')));
    document.querySelectorAll('[data-color]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.color === 'Todos')));
    renderCatalog();
  }
  $('clearCatalog').onclick = resetCatalog;
  $('openSaved').onclick = () => { resetCatalog(); onlySaved = true; renderCatalog(); $('coleccion').scrollIntoView(); $('toggleSaved').focus({preventScroll:true}); };
  $('catalog').addEventListener('click', e => {
    if (e.target.closest('[data-reset-catalog]')) { resetCatalog(); search.focus({preventScroll:true}); return; }
    const save = e.target.closest('[data-save]');
    if (!save) return;
    const id = save.dataset.save;
    if (savedIds.has(id)) savedIds.delete(id); else savedIds.add(id);
    try { localStorage.setItem('delacruz-kids-favorites', JSON.stringify([...savedIds])); } catch {}
    const product = byId(id);
    toast(savedIds.has(id) ? `${product.name} guardado en favoritos.` : `${product.name} eliminado de favoritos.`);
    renderCatalog();
    const current = $('catalog').querySelector(`[data-save="${id}"]`);
    (current || $('toggleSaved')).focus({preventScroll:true});
  });
  function updateSelection() {
    const bits = [];
    if (size) bits.push(`Talla ${size}`);
    if (letter) bits.push(`Inicial ${letter}`);
    $('selectionSummary').textContent = bits.length ? bits.join(' · ') : 'Elige su talla y su inicial.';
    $('selectionSummary').classList.toggle('is-ready', !!size && !!letter);
  }
  const previousRender = renderPersonalization;
  renderPersonalization = function () {
    previousRender();
    const labels = {custom:'Tu inicial', sample:'Bordado real', detail:'El cuello'};
    $('galleryTabs').querySelectorAll('[data-view]').forEach(button => {
      const sample = button.dataset.view !== 'custom';
      button.innerHTML = `<span class="gallery-thumb ${button.dataset.view==='detail'?'neck-thumb':''}"><img src="assets/${selected.id}-${sample?'sample':'plain'}.webp" alt="" width="1100" height="1100"></span><span>${labels[button.dataset.view]}</span>`;
    });
    updateSelection();
  };
  $('sizes').addEventListener('click', updateSelection);
  $('toggleSizeHelp').onclick = () => {
    $('sizeHelp').hidden = !$('sizeHelp').hidden;
    $('toggleSizeHelp').setAttribute('aria-expanded', String(!$('sizeHelp').hidden));
  };
  const zoom = $('photoZoom');
  $('openPhotoZoom').onclick = () => {
    const photo = $('productArt').querySelector('.photo-art');
    if (!photo) return;
    $('zoomCanvas').innerHTML = photo.outerHTML;
    $('zoomTitle').textContent = `${selected.name}, de cerca.`;
    $('zoomCanvas').classList.remove('is-zoomed');
    $('togglePhotoScale').setAttribute('aria-pressed','false');
    $('togglePhotoScale').textContent = 'Acercar';
    zoom.showModal();
  };
  $('closePhotoZoom').onclick = () => zoom.close();
  zoom.addEventListener('click', e => { if (e.target === zoom) zoom.close(); });
  zoom.addEventListener('close', () => $('openPhotoZoom').focus({preventScroll:true}));
  $('togglePhotoScale').onclick = () => {
    const expanded = $('zoomCanvas').classList.toggle('is-zoomed');
    $('togglePhotoScale').setAttribute('aria-pressed', String(expanded));
    $('togglePhotoScale').textContent = expanded ? 'Ver completa' : 'Acercar';
  };
  renderCatalog();
})();
