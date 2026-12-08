export function initNavigation() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  // Highlight active route across desktop & mobile links
  const rawPath = window.location.pathname.replace(/\/+$/, '').replace(/\.html$/, '') || '/';
  const normalizedPath = rawPath === '/index' ? '/' : rawPath;

  header.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('#')) return;
    const linkPath = href.split('#')[0].split('?')[0].replace(/\/+$/, '') || '/';
    if (linkPath === normalizedPath) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
      const dropdown = link.closest('.nav-dropdown');
      dropdown?.querySelector('.nav-trigger')?.classList.add('is-active');
      const mobileGroup = link.closest('.mobile-group');
      mobileGroup?.querySelector('.mobile-group__trigger')?.classList.add('is-active');
    }
  });

  // Desktop dropdown menus (hover + click + Esc + outside click)
  const dropdowns = [...header.querySelectorAll('.nav-dropdown')];
  const closeAllDropdowns = () => {
    dropdowns.forEach((dd) => {
      dd.classList.remove('is-open');
      dd.querySelector('.nav-trigger')?.setAttribute('aria-expanded', 'false');
    });
  };

  dropdowns.forEach((dd) => {
    const trigger = dd.querySelector('.nav-trigger');
    if (!trigger) return;

    dd.addEventListener('mouseenter', () => {
      closeAllDropdowns();
      dd.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    });

    dd.addEventListener('mouseleave', () => {
      dd.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
    });

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !dd.classList.contains('is-open');
      closeAllDropdowns();
      if (willOpen) {
        dd.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Mobile Hamburger Menu Drawer
  const hamburger = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  const iconOpen = hamburger?.querySelector('[data-icon-open]');
  const iconClose = hamburger?.querySelector('[data-icon-close]');

  const setDrawerOpen = (open) => {
    if (!drawer || !hamburger) return;
    drawer.classList.toggle('is-open', open);
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (iconOpen && iconClose) {
      iconOpen.classList.toggle('is-hidden', open);
      iconClose.classList.toggle('is-hidden', !open);
    }
  };

  hamburger?.addEventListener('click', () => {
    const next = !drawer?.classList.contains('is-open');
    setDrawerOpen(Boolean(next));
  });

  // Expandable mobile navigation groups
  const mobileGroups = [...header.querySelectorAll('.mobile-group')];
  mobileGroups.forEach((group) => {
    const trigger = group.querySelector('.mobile-group__trigger');
    const list = group.querySelector('.mobile-group__list');
    if (!trigger || !list) return;

    trigger.addEventListener('click', () => {
      const willOpen = trigger.getAttribute('aria-expanded') !== 'true';
      mobileGroups.forEach((other) => {
        other.querySelector('.mobile-group__trigger')?.setAttribute('aria-expanded', 'false');
        other.querySelector('.mobile-group__list')?.classList.remove('is-open');
      });
      if (willOpen) {
        trigger.setAttribute('aria-expanded', 'true');
        list.classList.add('is-open');
      }
    });
  });

  drawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  document.addEventListener('mousedown', (e) => {
    if (!header.contains(e.target)) {
      closeAllDropdowns();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDropdowns();
      setDrawerOpen(false);
    }
  });

  // Footer Legal Notice Dialogs
  const legalDialog = document.getElementById('legal-notice-dialog');
  const legalTitle = document.getElementById('legal-dialog-title');
  const legalBody = document.getElementById('legal-dialog-body');
  const legalCloseBtns = document.querySelectorAll('[data-close-legal-dialog]');

  const LEGAL_CONTENT = {
    privacy: {
      title: 'Privacy Policy — Static Portal Notice',
      paragraphs: [
        'This official portal (aimk.in) operates purely as a static HTML informational website. It does not operate a user database, authentication system, or server-side personal data collection backend.',
        'Direct correspondence sent via email to secretariat@ahilaindiyarmakkalkatchi.org is handled strictly through standard Secretariat email communications.',
      ],
    },
    terms: {
      title: 'Terms of Use',
      paragraphs: [
        'All official party visual assets, flag specifications, emblem imagery and policy statements published on this website belong to Ahilaindiyarmakkalkatchi (AIMK).',
        'Official flags and emblems may not be altered, recoloured or misrepresented.',
      ],
    },
    accessibility: {
      title: 'Accessibility Statement',
      paragraphs: [
        'This portal uses semantic HTML5 landmarks, keyboard-accessible menus, high-contrast Navy/White palettes, reduced-motion media queries, and Tamil, English, and Hindi font support across desktop and mobile devices.',
      ],
    },
  };

  document.querySelectorAll('[data-open-legal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-open-legal');
      const data = key ? LEGAL_CONTENT[key] : null;
      if (!data || !legalDialog || !legalTitle || !legalBody) return;
      legalTitle.textContent = data.title;
      legalBody.innerHTML = data.paragraphs.map((p) => `<p>${p}</p>`).join('');
      legalDialog.showModal();
    });
  });

  legalCloseBtns.forEach((btn) => {
    btn.addEventListener('click', () => legalDialog?.close());
  });

  legalDialog?.addEventListener('click', (e) => {
    if (e.target === legalDialog) legalDialog.close();
  });
}
