export function initNavigation() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  // Highlight active route across desktop & mobile drawer links
  const rawPath = window.location.pathname.replace(/\/+$/, '').replace(/\.html$/, '') || '/';
  const normalizedPath = rawPath === '/index' ? '/' : rawPath;
  const drawer = document.getElementById('mobile-nav-drawer');

  document.querySelectorAll('.site-header a[href], #mobile-nav-drawer a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('#')) return;
    const linkPath = href.split('#')[0].split('?')[0].replace(/\/+$/, '') || '/';
    if (linkPath === normalizedPath) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
      const dropdown = link.closest('.nav-dropdown');
      dropdown?.querySelector('.nav-trigger')?.classList.add('is-active');
      const mobileGroup = link.closest('.mobile-group');
      if (mobileGroup) {
        mobileGroup.querySelector('.mobile-group__trigger')?.classList.add('is-active');
        mobileGroup.querySelector('.mobile-group__trigger')?.setAttribute('aria-expanded', 'true');
        mobileGroup.querySelector('.mobile-group__list')?.classList.add('is-open');
      }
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

  // Full-Height Native Slide-In Mobile Navigation Drawer (<dialog> + scroll-snap)
  const hamburger = document.getElementById('mobile-menu-toggle');
  const closeDrawerBtn = document.getElementById('mobile-menu-close');
  const scroller = drawer?.querySelector('.drawer-scroller');
  const sheet = drawer?.querySelector('.drawer-sheet');
  let drawerHasEntered = false;

  const finishCloseDrawer = () => {
    if (!drawer?.open) return;
    drawer.close();
    hamburger?.setAttribute('aria-expanded', 'false');
    drawerHasEntered = false;
  };

  const openDrawer = async () => {
    if (!drawer || !scroller || !sheet || typeof drawer.showModal !== 'function') return;
    drawerHasEntered = false;
    drawer.showModal();
    hamburger?.setAttribute('aria-expanded', 'true');

    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: 0, behavior: 'instant' });
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    }
    scroller.scrollTo({ left: scroller.scrollWidth, behavior: 'auto' });
  };

  const closeDrawer = () => {
    if (!drawer?.open || !scroller) return;
    scroller.scrollTo({ left: 0, behavior: 'auto' });
    setTimeout(() => {
      if (drawer.open && (!sheet || scroller.scrollLeft < 4)) {
        finishCloseDrawer();
      }
    }, 320);
  };

  if (drawer && scroller && sheet) {
    if (!CSS.supports('animation-timeline', 'scroll()')) {
      scroller.addEventListener('scroll', () => {
        const w = sheet.offsetWidth || 300;
        const ratio = Math.min(1, Math.max(0, scroller.scrollLeft / w));
        drawer.style.setProperty('--drawer-backdrop', String(ratio));
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        if (entry.intersectionRatio >= 0.2) {
          drawerHasEntered = true;
        } else if (drawerHasEntered && entry.intersectionRatio < 0.02) {
          finishCloseDrawer();
        }
      },
      { root: drawer, threshold: [0.02, 0.2, 0.98] }
    );
    observer.observe(sheet);

    hamburger?.addEventListener('click', openDrawer);
    closeDrawerBtn?.addEventListener('click', closeDrawer);

    drawer.addEventListener('click', (e) => {
      if (!sheet.contains(e.target)) closeDrawer();
    });

    drawer.addEventListener('cancel', (e) => {
      if (e.cancelable) {
        e.preventDefault();
        closeDrawer();
      }
    });
  }

  // Expandable mobile navigation groups inside drawer
  const mobileGroups = drawer ? [...drawer.querySelectorAll('.mobile-group')] : [];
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
    link.addEventListener('click', () => finishCloseDrawer());
  });

  document.addEventListener('mousedown', (e) => {
    if (!header.contains(e.target)) {
      closeAllDropdowns();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDropdowns();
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
