// =============================================
// MENU PAGE – Tab System
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  const tabs = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.menu-panel');

  function activateTab(cat) {
    // Update tab buttons
    tabs.forEach(t => t.classList.toggle('active', t.dataset.cat === cat));
    // Update panels
    panels.forEach(p => p.classList.toggle('active', p.id === `panel-${cat}`));
    // Scroll tabs into view on mobile
    const activeTab = document.querySelector(`.tab-btn[data-cat="${cat}"]`);
    if (activeTab) {
      activeTab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
    // Update URL without reload
    const url = new URL(window.location);
    url.searchParams.set('cat', cat);
    history.replaceState(null, '', url);
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => activateTab(tab.dataset.cat));
  });

  // Read from URL on load (supports links from home page)
  const params = new URLSearchParams(window.location.search);
  const initialCat = params.get('cat');
  if (initialCat && document.getElementById(`panel-${initialCat}`)) {
    activateTab(initialCat);
  }

  // Smooth scroll to top of menu content when switching tabs
  const menuMain = document.querySelector('.menu-main');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const tabsWrap = document.getElementById('menuTabsWrap');
      if (tabsWrap) {
        const top = tabsWrap.getBoundingClientRect().bottom + window.scrollY;
        window.scrollTo({ top: top - 10, behavior: 'smooth' });
      }
    });
  });

});
