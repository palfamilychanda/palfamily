// PAL Family v1.4 — responsive navigation and expandable genealogy details.
(() => {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
      toggle.textContent = isOpen ? '×' : '☰';
    });
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation');
        toggle.textContent = '☰';
      }
    });
    const links = [...nav.querySelectorAll('a')];
    const sections = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
      }), { rootMargin: '-25% 0px -65% 0px' });
      sections.forEach(section => observer.observe(section));
    }
  }
  const treeDetails = [...document.querySelectorAll('.pal-genealogy details')];
  document.getElementById('expand-branches')?.addEventListener('click', () => treeDetails.forEach(item => item.open = true));
  document.getElementById('collapse-branches')?.addEventListener('click', () => treeDetails.forEach(item => item.open = false));
})();
