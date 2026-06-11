async function fetchHTML(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Impossible de charger ${url}: ${response.status}`);
  }
  return response.text();
}

async function includeHTML(path, placeholderId) {
  const target = document.querySelector(placeholderId);
  if (!target) return;
  try {
    target.innerHTML = await fetchHTML(path);
  } catch (error) {
    console.error(error);
    target.innerHTML = `<!-- Échec de chargement de ${path} -->`;
  }
}

function activateNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === currentPage || (currentPage === '' && href === 'index.html'));
  });
}
function initBurgerMenu() {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('main-nav');
  if (!burger || !nav) return;

  burger.addEventListener('click', (e) => {
    e.stopPropagation(); // ← EMPÊCHE la propagation au document
    nav.classList.toggle('open');
    const isOpen = nav.classList.contains('open');
    burger.setAttribute('aria-expanded', String(isOpen));
    const spans = burger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  document.addEventListener('click', (e) => {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !burger.contains(e.target)) {
      nav.classList.remove('open');
      const spans = burger.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });
}

function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });
}

function initScrollReveal() {
  const revealElements = document.querySelectorAll(
    '.coaching-inner > *, .about-inner > *, .service-card, .community-inner > *'
  );
  if (!revealElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = `fadeUp 0.7s ease ${i * 0.1}s both`;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });
}

async function initSite() {
  await includeHTML('header.html', '#site-header-placeholder');
  await includeHTML('footer.html', '#site-footer-placeholder');
    // ← AJOUTE CES LIGNES : déplace le nav hors du header
 

  activateNavLink();
  initBurgerMenu();
  initHeaderScroll();
  initScrollReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSite);
} else {
  initSite();
}
