// PAL Family v1.3 — mobile navigation, active section highlighting and family-tree controls.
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
    nav.addEventListener('click', (event) => {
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
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
        });
      }, { rootMargin: '-25% 0px -65% 0px' });
      sections.forEach(section => observer.observe(section));
    }
  }

  const branchButtons = [...document.querySelectorAll('.branch-toggle')];
  const setBranch = (button, expanded) => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    if (!panel) return;
    button.setAttribute('aria-expanded', String(expanded));
    panel.hidden = !expanded;
    button.innerHTML = expanded ? 'Hide branch details <span>−</span>' : 'Explore this branch <span>＋</span>';
  };
  branchButtons.forEach(button => button.addEventListener('click', () => setBranch(button, button.getAttribute('aria-expanded') !== 'true')));
  document.getElementById('expand-branches')?.addEventListener('click', () => branchButtons.forEach(button => setBranch(button, true)));
  document.getElementById('collapse-branches')?.addEventListener('click', () => branchButtons.forEach(button => setBranch(button, false)));
})();
