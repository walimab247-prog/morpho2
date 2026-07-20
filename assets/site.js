(() => {
  const navOffset = () => {
    const nav = document.querySelector('[data-section="navbar"]');
    return nav ? nav.offsetHeight + 24 : 96;
  };

  const closeMobileMenu = () => {
    const button = document.querySelector('[data-mobile-menu-toggle]');
    const menu = document.querySelector('[data-mobile-menu]');
    if (!button || !menu) return;
    button.setAttribute('aria-expanded', 'false');
    menu.hidden = true;
  };

  const initMobileMenu = () => {
    const button = document.querySelector('[data-mobile-menu-toggle]');
    const menu = document.querySelector('[data-mobile-menu]');
    if (!button || !menu) return;
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      menu.hidden = expanded;
    });
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMobileMenu));
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768) closeMobileMenu();
    });
  };

  const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        event.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - navOffset();
        window.scrollTo({ top, behavior: 'smooth' });
        if (history.pushState) history.pushState(null, '', href);
        closeMobileMenu();
      });
    });
  };

  const resizeFooterTitles = () => {
    document.querySelectorAll('[data-footer-title]').forEach((title) => {
      const container = title.parentElement;
      if (!container) return;
      const available = Math.max(container.clientWidth, 320);
      const length = Math.max(title.textContent.trim().length, 8);
      const size = Math.max(44, Math.min(190, available / (length * 0.52)));
      title.style.fontSize = `${size}px`;
    });
  };

  const initCurrentYear = () => {
    document.querySelectorAll('[data-current-year]').forEach((node) => {
      node.textContent = new Date().getFullYear();
    });
  };

  const initFaq = () => {
    document.querySelectorAll('[data-faq-trigger]').forEach((button) => {
      button.addEventListener('click', () => {
        const item = button.closest('[data-faq-item]');
        if (!item) return;
        const expanded = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', String(!expanded));
        item.classList.toggle('is-open', !expanded);
      });
    });
  };

  window.addEventListener('load', resizeFooterTitles);
  window.addEventListener('resize', resizeFooterTitles);
  document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initSmoothScroll();
    initCurrentYear();
    initFaq();
    resizeFooterTitles();
  });
})();
