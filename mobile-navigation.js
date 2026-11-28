(() => {
  const nav = document.getElementById('main-nav');
  const drawer = document.createElement('dialog');
  if (!nav || typeof drawer.showModal !== 'function') return;

  const trigger = document.createElement('button');
  trigger.className = 'mobile-menu-trigger';
  trigger.type = 'button';
  trigger.setAttribute('aria-controls', 'mobile-drawer');
  trigger.setAttribute('aria-expanded', 'false');
  trigger.innerHTML = '<span aria-hidden="true">☰</span> Menu';

  drawer.id = 'mobile-drawer';
  drawer.className = 'mobile-drawer';
  drawer.setAttribute('aria-labelledby', 'mobile-drawer-title');
  drawer.innerHTML = `
    <div class="mobile-drawer-heading">
      <span id="mobile-drawer-title">Menu</span>
      <button class="mobile-drawer-close" type="button" aria-label="Fechar menu">×</button>
    </div>
    <nav aria-label="Navegação principal"></nav>
  `;
  const drawerNav = drawer.querySelector('nav');
  const close = drawer.querySelector('button');
  nav.querySelectorAll('a').forEach((link) => {
    const item = link.cloneNode(true);
    item.className = link.matches('.button, .topcta') ? 'mobile-drawer-cta' : '';
    item.addEventListener('click', () => drawer.close());
    drawerNav.append(item);
  });

  nav.before(trigger);
  document.body.append(drawer);
  nav.closest('header').classList.add('mobile-menu-ready');

  trigger.addEventListener('click', () => {
    drawer.showModal();
    trigger.setAttribute('aria-expanded', 'true');
    close.focus();
  });
  close.addEventListener('click', () => drawer.close());
  drawer.addEventListener('close', () => trigger.setAttribute('aria-expanded', 'false'));
  drawer.addEventListener('click', (event) => {
    if (event.target !== drawer) return;
    const bounds = drawer.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right) drawer.close();
  });
  window.matchMedia('(max-width: 46rem)').addEventListener('change', (event) => {
    if (!event.matches && drawer.open) drawer.close();
  });
})();
