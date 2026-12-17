(() => {
  const root = document.documentElement;
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');

  if (menuButton && nav) {
    const closeMenu = () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    };

    menuButton.addEventListener('click', event => {
      event.stopPropagation();
      const opened = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(opened));
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Close when the user taps or clicks anywhere outside the menu and toggle.
    document.addEventListener('pointerdown', event => {
      if (!nav.classList.contains('open')) return;
      if (!nav.contains(event.target) && !menuButton.contains(event.target)) {
        closeMenu();
      }
    });

    // Close the mobile menu as soon as the page starts scrolling.
    window.addEventListener('scroll', () => {
      if (nav.classList.contains('open')) closeMenu();
    }, { passive: true });

    // Also support the Escape key for keyboard users.
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  const languageLink = document.querySelector('[data-language-link]');
  if (languageLink) languageLink.addEventListener('click', () => {
    try { localStorage.setItem('nellad-language', languageLink.dataset.languageLink); } catch (_) {}
  });

  try {
    const saved = localStorage.getItem('nellad-language');
    if (saved && languageLink) languageLink.dataset.lastChoice = saved;
  } catch (_) {}
})();
