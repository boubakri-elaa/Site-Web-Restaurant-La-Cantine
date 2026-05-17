// =============================================
// i18n – FR / EN Language Switcher
// =============================================

const TRANSLATIONS = {
  fr: {
    // Nav
    'nav.home':    'Accueil',
    'nav.menu':    'Menu',
    'nav.about':   'À propos',
    'nav.contact': 'Contact',
    'nav.order':   'Commander',
    // Hero
    'hero.tag':    '✦ Ouvert jusqu\'à 04h00 · Chalon-sur-Saône',
    'hero.line1':  'Une cuisine',
    'hero.line2':  'généreuse',
    'hero.line3':  'livrée chez vous.',
    'hero.sub':    'Pizzas artisanales, tacos généreux, burgers savoureux, pâtes maison et spécialités tunisiennes — La Cantine c\'est tout ça et plus encore.',
    'hero.cta1':   'Voir la carte',
    'hero.cta2':   '📍 Nous trouver',
    'hero.delivery': 'Disponible sur',
    // Stats
    'stat.pizzas':    'Pizzas',
    'stat.homemade':  'Fait maison',
    'stat.close':     'Fermeture',
    'stat.platforms': 'Plateformes',
    // Categories
    'cat.title':  'Ce qui vous',
    'cat.title2': 'attend',
    'cat.all':    'Voir tout le menu →',
    // Gallery
    'gal.label':  'En images',
    'gal.title':  'Nos',
    'gal.title2': 'plats',
    'gal.sub':    'Des photos prises directement dans notre cuisine. Chaque plat est préparé avec soin.',
    'gal.all':    'Tout',
    // Promise
    'prom1.title': 'Ouvert tard',
    'prom1.desc':  '7h00 – 4h00 · Toute la semaine',
    'prom2.title': 'Fait maison',
    'prom2.desc':  'Cuisine préparée chaque jour',
    'prom3.title': 'Livraison rapide',
    'prom3.desc':  'Via Deliveroo, Uber Eats, Just Eat',
    'prom4.title': 'Saveurs du monde',
    'prom4.desc':  'Cuisine franco-tunisienne et plus',
    // CTA
    'cta.title': 'Envie d\'un bon repas ce soir ?',
    'cta.sub':   'Consultez notre carte complète et commandez en quelques clics.',
    'cta.btn':   'Voir la carte complète →',
    // Menu tabs
    'tab.pizzas':     '🍕 Pizzas',
    'tab.tacos':      '🌯 Tacos',
    'tab.burgers':    '🍔 Burgers',
    'tab.paninis':    '🥖 Paninis',
    'tab.sandwichs':  '🥙 Sandwichs',
    'tab.pates':      '🍝 Pâtes',
    'tab.ojjas':      '🍳 Ojjas',
    'tab.assiettes':  '🍽️ Assiettes',
    'tab.desserts':   '🍨 Desserts',
    'tab.supplements':'➕ Suppléments',
    // Footer
    'footer.tagline': 'Une cuisine généreuse au cœur de Chalon-sur-Saône. Ouverts jusqu\'à 04h00, tous les jours.',
    'footer.hours':   'Horaires',
    'footer.everyday':'Tous les jours',
    'footer.schedule':'07h00 – 04h00',
    // Image placeholder
    'ph.label': 'Photo à venir',
  },
  en: {
    // Nav
    'nav.home':    'Home',
    'nav.menu':    'Menu',
    'nav.about':   'About',
    'nav.contact': 'Contact',
    'nav.order':   'Order Now',
    // Hero
    'hero.tag':    '✦ Open until 4:00 AM · Chalon-sur-Saône',
    'hero.line1':  'Generous food,',
    'hero.line2':  'delivered',
    'hero.line3':  'to your door.',
    'hero.sub':    'Artisan pizzas, loaded tacos, juicy burgers, homemade pasta and Tunisian specialties — La Cantine has it all.',
    'hero.cta1':   'View the menu',
    'hero.cta2':   '📍 Find us',
    'hero.delivery': 'Available on',
    // Stats
    'stat.pizzas':    'Pizzas',
    'stat.homemade':  'Homemade',
    'stat.close':     'Closing time',
    'stat.platforms': 'Platforms',
    // Categories
    'cat.title':  'What\'s',
    'cat.title2': 'waiting for you',
    'cat.all':    'View full menu →',
    // Gallery
    'gal.label':  'In pictures',
    'gal.title':  'Our',
    'gal.title2': 'dishes',
    'gal.sub':    'Photos taken straight from our kitchen. Every dish is prepared with care.',
    'gal.all':    'All',
    // Promise
    'prom1.title': 'Open late',
    'prom1.desc':  '7:00 AM – 4:00 AM · Every day',
    'prom2.title': 'Homemade',
    'prom2.desc':  'Freshly prepared every day',
    'prom3.title': 'Fast delivery',
    'prom3.desc':  'Via Deliveroo, Uber Eats, Just Eat',
    'prom4.title': 'World flavors',
    'prom4.desc':  'French-Tunisian cuisine and more',
    // CTA
    'cta.title': 'Hungry tonight?',
    'cta.sub':   'Browse our full menu and order in a few clicks.',
    'cta.btn':   'View the full menu →',
    // Menu tabs
    'tab.pizzas':     '🍕 Pizzas',
    'tab.tacos':      '🌯 Tacos',
    'tab.burgers':    '🍔 Burgers',
    'tab.paninis':    '🥖 Paninis',
    'tab.sandwichs':  '🥙 Sandwiches',
    'tab.pates':      '🍝 Pasta',
    'tab.ojjas':      '🍳 Ojjas',
    'tab.assiettes':  '🍽️ Plates',
    'tab.desserts':   '🍨 Desserts',
    'tab.supplements':'➕ Extras',
    // Footer
    'footer.tagline': 'Generous food in the heart of Chalon-sur-Saône. Open until 4:00 AM every day.',
    'footer.hours':   'Hours',
    'footer.everyday':'Every day',
    'footer.schedule':'7:00 AM – 4:00 AM',
    // Image placeholder
    'ph.label': 'Photo coming soon',
  }
};

// ---- State ----
let currentLang = localStorage.getItem('lc_lang') || 'fr';

function applyTranslations(lang) {
  const T = TRANSLATIONS[lang];
  if (!T) return;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (T[key] !== undefined) el.textContent = T[key];
  });
  document.documentElement.lang = lang;
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('lc_lang', lang);
  // Update buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  applyTranslations(lang);
}

// ---- Dark mode ----
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('lc_theme', theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(current === 'dark' ? 'light' : 'dark');
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {

  // Restore theme
  const savedTheme = localStorage.getItem('lc_theme') || 'light';
  applyTheme(savedTheme);

  // Theme toggle
  document.querySelectorAll('#themeToggle').forEach(btn => {
    btn.addEventListener('click', toggleTheme);
  });

  // Lang buttons (all pages)
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });

  // Apply saved language
  setLang(currentLang);
});
