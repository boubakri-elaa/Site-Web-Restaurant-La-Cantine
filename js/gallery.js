// =============================================
// GALLERY SYSTEM — Accepts jpg, jpeg, png, webp
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  const CATEGORIES = {
    pizzas:    { label: 'Pizzas',                  icon: 'local_pizza' },
    tacos:     { label: 'Tacos',                   icon: 'lunch_dining' },
    burgers:   { label: 'Burgers',                 icon: 'lunch_dining' },
    sandwichs: { label: 'Sandwichs',               icon: 'kebab_dining' },
    desserts:  { label: 'Desserts',                icon: 'icecream' },
    tunisie:   { label: 'Spécialités tunisiennes', icon: 'restaurant' },
    autres:    { label: 'Autres',                  icon: 'restaurant' },
    assiettes: { label: 'Assiettes',               icon: 'restaurant' },
    ojjas:     { label: 'Ojjas',                   icon: 'restaurant' },
    paninis:   { label: 'Paninis',                 icon: 'lunch_dining' },
    pates:     { label: 'Pâtes',                   icon: 'restaurant' },
  };

  // -------------------------------------------------------
  // VOS PHOTOS
  // -------------------------------------------------------
  const IMAGE_FILES = [

    'assiettes-assiette-escalope.jpg',
    'assiettes-assiette-kebab.jpg',
    'assiettes-assiette-kefta.jpg',
    'assiettes-assiette-merguez.jpg',
    'assiettes-assiette-steak.jpg',
    'assiettes-assiette-tunisienne.jpg',

    'burgers-baps.jpg',
    'burgers-cheeseburger.jpg',
    'burgers-chicken.jpg',
    'burgers-croque-monsieur.jpg',
    'burgers-fish.jpg',
    'burgers-maxi.jpg',
    'burgers-burger.jpeg',

    'desserts-barres-chocolatees.jpg',
    'desserts-glace-pot.jpg',
    'desserts-glace.jpg',
    'desserts-milkshake.jpg',
    'desserts-mister-freeze.jpg',
    'desserts-tarte-au-daim.jpg',
    'desserts-tarte.jpg',
    'desserts-tiramisu.jpg',

    'ojjas-ojja-escalope.jpg',
    'ojjas-ojja-fruits-de-mer.jpg',
    'ojjas-ojja-merguez.jpg',
    'ojjas-ojja-nature.jpg',

    'paninis-4-fromages.jpg',
    'paninis-jambon.jpg',
    'paninis-poulet.jpg',
    'paninis-saumon.jpg',
    'paninis-thon.jpg',

    'pates-pates-4-fromages.jpg',
    'pates-pates-bolognaise.jpg',
    'pates-pates-carbonara.jpg',
    'pates-pates-fruits-de-mer.jpg',
    'pates-pates-poulet-champignons.jpg',
    'pates-pates-poulet.jpg',
    'pates-pates-saumon.jpg',

    'pizzas-4-fromages.jpg',
    'pizzas-boisee.jpg',
    'pizzas-boursin.jpg',
    'pizzas-calzone.jpg',
    'pizzas-campione.jpg',
    'pizzas-chef.jpg',
    'pizzas-chevre-miel.jpg',
    'pizzas-chicken.jpg',
    'pizzas-chorizo.jpg',
    'pizzas-fermiere.jpg',
    'pizzas-kebab.jpg',
    'pizzas-kefta.jpg',
    'pizzas-marguerita.jpg',
    'pizzas-milano.jpg',
    'pizzas-napolitaine.jpg',
    'pizzas-norvegienne.jpg',
    'pizzas-oceane.jpg',
    'pizzas-orientale.jpg',
    'pizzas-pepperoni.jpg',
    'pizzas-reine.jpg',
    'pizzas-savoyarde.jpg',
    'pizzas-thonata.jpg',
    'pizzas-vegetarienne.jpg',

    'sandwichs-baguette-farcie.jpg',
    'sandwichs-sandwich-escalope.jpg',
    'sandwichs-sandwich-frites-omelette.jpg',
    'sandwichs-sandwich-kebab.jpg',
    'sandwichs-sandwich-kefta.jpg',
    'sandwichs-sandwich-merguez.jpg',
    'sandwichs-sandwich-steak.jpg',
    'sandwichs-sandwich-tunisien.jpg',

    'tacos-4-fromages.jpg',
    'tacos-double.jpg',
    'tacos-hannibal.jpg',
    'tacos-le-cheddar.jpg',
    'tacos-le-chevre-miel.jpg',
    'tacos-le-chevre.jpg',
    'tacos-le-classico.jpg',
    'tacos-le-croustillant.jpg',
    'tacos-le-maxi.jpg',
    'tacos-le-savoyard.jpg',
    'tacos-le-tartare.jpg',
    'tacos-maxi.jpg',
    'tacos-oriental.jpg',
    'tacos-simple.jpg',
    'tacos-taco-cheddar.jpg',

    'tunisia-brik.jpeg',
    'tunisia-chappati.jpeg',
    'tunisia-couscous.jpeg',
    'tunisia-fell.jpeg',
    'tunisia-fricasse.jpeg',
    'tunisia-jolbena.jpeg',
    'tunisia-kamounia.jpeg',
    'tunisia-makrouna.jpeg',
    'tunisia-mechwia.jpeg',
    'tunisia-mloukhia.jpeg',
    'tunisia-mosli.jpeg',
    'tunisia-riz.jpeg',
    'tunisia-sfefed.jpeg',
    'tunisia-tajin.jpeg',

  ];
  // -------------------------------------------------------

  function parseImages(files) {
    return files.map(file => {
      // Extrait la catégorie depuis le préfixe avant le premier tiret
      const base    = file.replace(/\.[^.]+$/, '');          // retire l'extension
      const dashIdx = base.indexOf('-');
      const rawCat  = dashIdx !== -1 ? base.slice(0, dashIdx) : 'autres';
      const cat     = rawCat === 'tunisia' ? 'tunisie' : rawCat;
      const validCat= CATEGORIES[cat] ? cat : 'autres';
      const rawName = dashIdx !== -1 ? base.slice(dashIdx + 1) : base;
      const name    = rawName.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

      // Chemin robuste : fonctionne depuis index.html ET pages/menu.html
      const inPages = window.location.href.includes('/pages/');
      const base_path = inPages ? '../images/' : 'images/';

      return { file, cat: validCat, name, src: base_path + file };
    });
  }

  const allImages = parseImages(IMAGE_FILES);

  const galGrid    = document.getElementById('galGrid');
  const galGuide   = document.getElementById('galleryGuide');
  const lbLightbox = document.getElementById('galLightbox');
  const lbImg      = document.getElementById('lbImg');
  const lbCaption  = document.getElementById('lbCaption');

  if (!galGrid) return;

  let currentFilter = 'all';
  let currentItems  = [];
  let lbIndex       = 0;

  function render() {
    const items = currentFilter === 'all'
      ? allImages
      : allImages.filter(i => i.cat === currentFilter);

    currentItems = items;
    galGrid.innerHTML = '';

    if (!allImages.length) {
      galGuide && (galGuide.style.display = 'block');
      return;
    }
    galGuide && (galGuide.style.display = items.length ? 'none' : 'block');

    items.forEach((item, idx) => {
      const cat = CATEGORIES[item.cat] || CATEGORIES.autres;
      const div = document.createElement('div');
      div.className = 'gal-item';
      div.style.animationDelay = `${(idx % 8) * 0.06}s`;
      div.innerHTML = `
        <img src="${item.src}" alt="${item.name}" loading="lazy"
             onerror="this.closest('.gal-item').style.display='none'">
        <div class="gal-item-overlay">
          <span class="gal-item-label">${item.name}</span>
        </div>
        <span class="gal-item-tag">${cat.label}</span>
      `;
      div.addEventListener('click', () => openLightbox(idx));
      galGrid.appendChild(div);
    });
  }

  document.querySelectorAll('.gal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.gal-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.cat;
      render();
    });
  });

  function openLightbox(idx) {
    lbIndex = idx;
    updateLightbox();
    lbLightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function updateLightbox() {
    const item = currentItems[lbIndex];
    if (!item) return;
    const cat = CATEGORIES[item.cat] || CATEGORIES.autres;
    lbImg.src = item.src;
    lbImg.alt = item.name;
    lbCaption.textContent = `${item.name} · ${cat.label}`;
  }
  function closeLightbox() {
    lbLightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
  function navigate(dir) {
    lbIndex = (lbIndex + dir + currentItems.length) % currentItems.length;
    updateLightbox();
  }

  document.getElementById('lbClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lbPrev')?.addEventListener('click', e => { e.stopPropagation(); navigate(-1); });
  document.getElementById('lbNext')?.addEventListener('click', e => { e.stopPropagation(); navigate(1); });
  lbLightbox?.addEventListener('click', closeLightbox);
  lbLightbox?.querySelector('.lb-content')?.addEventListener('click', e => e.stopPropagation());

  document.addEventListener('keydown', e => {
    if (!lbLightbox?.classList.contains('open')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowRight') navigate(1);
    if (e.key === 'ArrowLeft')  navigate(-1);
  });

  render();
});
