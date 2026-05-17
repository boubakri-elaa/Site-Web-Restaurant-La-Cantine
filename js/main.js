// =============================================
// LA CANTINE V2 – Shared JS
// =============================================

// Apply theme IMMEDIATELY to prevent flash of wrong theme
(function() {
  const t = localStorage.getItem('lc_theme');
  if (t) document.documentElement.setAttribute('data-theme', t);
})();

document.addEventListener('DOMContentLoaded', () => {

  // ---- Mobile menu ----
  const burger = document.getElementById('burger');
  const mobileNav = document.getElementById('mobileNav');
  if (burger && mobileNav) {
    burger.addEventListener('click', () => mobileNav.classList.toggle('open'));
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.classList.remove('open')));
  }

  // ---- Scroll reveal ----
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const ro = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => entry.target.classList.add('visible'), delay * 90);
          ro.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el, i) => { el.dataset.delay = i % 5; ro.observe(el); });
  }

  // ---- Header scroll shadow ----
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.style.boxShadow = window.scrollY > 20 ? '0 4px 24px rgba(18,21,76,0.08)' : '';
    }, { passive: true });
  }

});

// =============================================
// AUTO EXTENSION FALLBACK
// Si une image ne se charge pas, essaie automatiquement
// .jpeg → .jpg → .png → .webp (et vice-versa)
// =============================================
window.tryNextExt = function(img, baseName) {
  const EXTS = ['jpeg', 'jpg', 'png', 'webp'];
  const current = img.src.split('.').pop().split('?')[0];
  const idx = EXTS.indexOf(current);
  if (idx === -1 || idx >= EXTS.length - 1) {
    // Toutes les extensions épuisées → cache la carte
    img.closest('.item-img') && (img.closest('.item-img').style.background = 'var(--bg-warm)');
    img.style.display = 'none';
    return;
  }
  const nextExt = EXTS[idx + 1];
  const folder = img.src.includes('../images/') ? '../images/' : 'images/';
  img.src = folder + baseName + '.' + nextExt;
  img.onerror = () => window.tryNextExt(img, baseName);
};

// =============================================
// AUTO MENU IMAGES
// Lit chaque carte du menu, construit le nom
// du fichier depuis le nom du plat, et injecte
// l'image automatiquement si elle existe.
//
// Convention de nommage dans images/ :
//   pizzas-margherita.jpg  (ou .jpeg .png .webp)
//   tacos-classico.jpg
//   burgers-chicken.jpg
//   etc.
//
// Le script détecte la catégorie active depuis
// l'onglet et essaie toutes les extensions.
// Tu n'as RIEN à modifier dans le HTML.
// =============================================

function slugify(str) {
  return str.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // retire accents
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function autoLoadMenuImages() {
  // Détecte le préfixe du dossier selon la page
  const inPages = window.location.href.includes('/pages/');
  const base = inPages ? '../images/' : 'images/';
  const EXTS = ['jpg', 'jpeg', 'png', 'webp'];

  // Pour chaque carte du menu
  document.querySelectorAll('.item-card').forEach(card => {
    const nameEl = card.querySelector('.item-name');
    const imgDiv = card.querySelector('.item-img');
    if (!nameEl || !imgDiv) return;

    // Si une vraie image est déjà là, skip
    if (imgDiv.querySelector('img')) return;

    // Trouve la catégorie parente (panel actif ou n'importe quel panel)
    const panel = card.closest('.menu-panel');
    const panelId = panel ? panel.id.replace('panel-', '') : 'autres';

    const dishSlug = slugify(nameEl.textContent.trim());
    const baseName = `${panelId}-${dishSlug}`;

    // Essaie chaque extension en cascade
    tryLoadImage(imgDiv, base, baseName, EXTS, 0);
  });
}

function tryLoadImage(container, base, baseName, exts, idx) {
  if (idx >= exts.length) return; // aucune extension n'a marché → garde placeholder

  const img = new Image();
  const src = base + baseName + '.' + exts[idx];

  img.onload = function() {
    // Image trouvée ! Remplace le placeholder
    container.innerHTML = '';
    const el = document.createElement('img');
    el.src = src;
    el.alt = baseName;
    el.loading = 'lazy';
    container.appendChild(el);
  };
  img.onerror = function() {
    // Essaie la prochaine extension
    tryLoadImage(container, base, baseName, exts, idx + 1);
  };
  img.src = src;
}

// Lance après le chargement du DOM
document.addEventListener('DOMContentLoaded', () => {
  autoLoadMenuImages();

  // Relance quand on change d'onglet (les nouvelles cartes apparaissent)
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setTimeout(autoLoadMenuImages, 50);
    });
  });
});
