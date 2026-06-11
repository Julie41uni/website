// =============================================
//  LIGHTBOX — ateliers.html
// =============================================

(function () {
  const overlay  = document.getElementById('lightbox');
  const img      = document.getElementById('lightbox-img');
  const caption  = document.getElementById('lightbox-caption');
  const btnClose = document.getElementById('lightbox-close');
  const btnPrev  = document.getElementById('lightbox-prev');
  const btnNext  = document.getElementById('lightbox-next');

  if (!overlay) return; // sécurité : la lightbox n'existe que sur ateliers.html

  // Collecte toutes les images de la galerie dans l'ordre du DOM
  const items = Array.from(document.querySelectorAll('.atel-img-wrap[data-lightbox]'));
  let current = 0;

  // ---- Ouvrir ----
  function open(index) {
    current = index;
    const wrap = items[current];
    const imgEl = wrap.querySelector('img');
    img.src = imgEl.src;
    img.alt = imgEl.alt;
    caption.textContent = wrap.dataset.caption || '';
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    btnPrev.style.display = items.length <= 1 ? 'none' : '';
    btnNext.style.display = items.length <= 1 ? 'none' : '';
  }

  // ---- Fermer ----
  function close() {
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    // Vider src après la transition pour éviter le flash
    setTimeout(() => { img.src = ''; }, 300);
  }

  // ---- Navigation ----
  function go(dir) {
    current = (current + dir + items.length) % items.length;
    const wrap = items[current];
    const imgEl = wrap.querySelector('img');
    // Petit fade entre les photos
    img.style.opacity = '0';
    setTimeout(() => {
      img.src = imgEl.src;
      img.alt = imgEl.alt;
      caption.textContent = wrap.dataset.caption || '';
      img.style.opacity = '1';
    }, 150);
  }

  // ---- Événements sur les images ----
  items.forEach((wrap, i) => {
    wrap.addEventListener('click', () => open(i));
  });

  // ---- Boutons ----
  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', () => go(-1));
  btnNext.addEventListener('click', () => go(1));

  // ---- Clic sur le fond sombre = fermer ----
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  // ---- Clavier ----
  document.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('is-open')) return;
    if (e.key === 'Escape')      close();
    if (e.key === 'ArrowLeft')   go(-1);
    if (e.key === 'ArrowRight')  go(1);
  });

  // ---- Transition opacity sur l'image ----
  img.style.transition = 'opacity 0.15s ease';
})();
