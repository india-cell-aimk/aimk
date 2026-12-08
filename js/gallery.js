export function initGallery() {
  // Category filtering (Gallery page)
  const filterBtns = [...document.querySelectorAll('[data-gallery-cat]')];
  const cards = [...document.querySelectorAll('[data-gallery-item]')];
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-gallery-cat') || 'All';
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      cards.forEach((card) => {
        const cat = card.getAttribute('data-gallery-item') || '';
        card.classList.toggle('is-hidden', target !== 'All' && cat !== target);
      });
    });
  });

  // Native <dialog> Lightbox
  const dialog = document.getElementById('image-lightbox-dialog');
  const titleEl = document.getElementById('lightbox-title');
  const imgEl = document.getElementById('lightbox-image');
  const captionEl = document.getElementById('lightbox-caption');
  if (!dialog || !titleEl || !imgEl || !captionEl) return;

  document.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const src = trigger.getAttribute('data-lightbox-src') || '';
      const title = trigger.getAttribute('data-lightbox-title') || '';
      const caption = trigger.getAttribute('data-lightbox-caption') || '';
      if (!src) return;
      imgEl.setAttribute('src', src);
      imgEl.setAttribute('alt', title);
      titleEl.textContent = title;
      captionEl.textContent = caption;
      dialog.showModal();
    });
  });

  document.querySelectorAll('[data-close-lightbox]').forEach((btn) => {
    btn.addEventListener('click', () => dialog.close());
  });

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
}
