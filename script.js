if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
  import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js').catch(() => {
    // Graceful degradation if offline without native popover support
  });
}

const initNavbar = () => {
  const header = document.querySelector('.site-header');
  const inner = document.querySelector('.header-inner');
  const menu = document.getElementById('site-menu');
  if (!header || !inner || !menu) return;

  let lastHeaderWidth = 0;
  let rafId = 0;

  const measureLayout = () => {
    const wasOpen = !header.classList.contains('is-wide') && menu.matches(':popover-open');

    header.classList.add('is-measuring');
    if (wasOpen && typeof menu.hidePopover === 'function') {
      menu.hidePopover();
    }

    header.classList.add('is-wide');
    menu.removeAttribute('popover');

    const fitsWide = inner.scrollWidth <= inner.clientWidth;

    if (!fitsWide) {
      header.classList.remove('is-wide');
      menu.setAttribute('popover', 'auto');
      if (wasOpen && typeof menu.showPopover === 'function') {
        menu.showPopover();
      }
    }

    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      header.classList.remove('is-measuring');
    });
  };

  const handleResize = () => {
    const currentWidth = header.clientWidth;
    const isWide = header.classList.contains('is-wide');
    if (isWide || currentWidth > lastHeaderWidth) {
      measureLayout();
    }
    lastHeaderWidth = currentWidth;
  };

  const observer = new ResizeObserver(handleResize);
  observer.observe(header);
  observer.observe(menu);

  measureLayout();

  // Close mobile popover menu when selecting an in-page link
  menu.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    menu.querySelectorAll('a[aria-current="page"]').forEach((el) => {
      el.removeAttribute('aria-current');
    });
    link.setAttribute('aria-current', 'page');

    if (!header.classList.contains('is-wide') && menu.matches(':popover-open')) {
      menu.hidePopover?.();
    }
  });
};

const initCharterDialog = () => {
  const dialog = document.getElementById('charter-dialog');
  const openBtn = document.getElementById('open-charter-btn');
  const closeBtn = document.getElementById('close-charter-btn');
  if (!dialog || !openBtn) return;

  openBtn.addEventListener('click', () => {
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    }
  });

  closeBtn?.addEventListener('click', () => {
    dialog.close();
  });
};

const initMembershipForm = () => {
  const form = document.getElementById('membership-form');
  const statusEl = document.getElementById('form-status');
  if (!form) return;

  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
  const dirtyState = new WeakMap();
  const flagged = new WeakSet();
  const announced = new WeakSet();

  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);

  let announceTimer = 0;
  let announcedField = null;

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
      n.replaceWith(`${n.getAttribute('aria-label')}: `);
    });
    return copy.textContent.replace(/\s+/g, ' ').trim();
  };

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error);
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 500);
  };

  const isFieldUserInvalid = (el) =>
    (supportsUserInvalid && el.matches(':user-invalid')) ||
    el.classList.contains('user-invalid-fallback');

  const syncAria = (el, announce = false) => {
    if (!el.matches?.('input, select, textarea') || el.type === 'radio') return;
    const invalid = isFieldUserInvalid(el);
    if (invalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  const updateFallbackState = (input) => {
    const isValid = input.validity.valid;
    input.classList.toggle('user-invalid-fallback', !isValid);
    input.classList.toggle('user-valid-fallback', isValid);
  };

  // Initialize aria-invalid="false" on validated controls
  form.querySelectorAll('input:not([type="radio"]), select, textarea').forEach((el) => {
    syncAria(el);
  });

  form.addEventListener(
    'blur',
    (e) => {
      const target = e.target;
      if (!target.matches?.('input, select, textarea')) return;
      if (!supportsUserInvalid || target.classList.contains('user-invalid-fallback')) {
        const state = dirtyState.get(target) || { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyState.set(target, state);
        if (state.hasInteracted) updateFallbackState(target);
      }
      syncAria(target, true);
    },
    true
  );

  form.addEventListener('input', (e) => {
    const target = e.target;
    if (!target.matches?.('input, select, textarea')) return;
    if (!supportsUserInvalid || target.classList.contains('user-invalid-fallback')) {
      const state = dirtyState.get(target) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      dirtyState.set(target, state);
      if (state.hasBlurred) updateFallbackState(target);
    }
    if (target.hasAttribute('aria-invalid')) {
      syncAria(target);
    }
  });

  form.addEventListener(
    'change',
    (e) => {
      const target = e.target;
      if (!target.matches?.('input, select, textarea')) return;
      if (!supportsUserInvalid || target.classList.contains('user-invalid-fallback')) {
        const state = dirtyState.get(target) || { hasInteracted: false, hasBlurred: false };
        state.hasInteracted = true;
        dirtyState.set(target, state);
        updateFallbackState(target);
      }
      syncAria(target, true);
    },
    true
  );

  form.addEventListener(
    'invalid',
    (e) => {
      const target = e.target;
      dirtyState.set(target, { hasInteracted: true, hasBlurred: true });
      updateFallbackState(target);
      announced.add(target);
      syncAria(target);
    },
    true
  );

  form.addEventListener('reset', () => {
    setTimeout(() => {
      form.querySelectorAll('input:not([type="radio"]), select, textarea').forEach((el) => {
        dirtyState.delete(el);
        el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
        syncAria(el);
      });
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (statusEl) {
      statusEl.hidden = true;
      statusEl.textContent = '';
    }

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      firstInvalid?.focus();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const role = String(data.get('role') || 'Member');
    const district = String(data.get('district') || '').trim();
    const state = String(data.get('state') || '').trim();

    if (statusEl) {
      statusEl.textContent = `Thank you, ${name}. Your ${role} pledge for ${district}, ${state} has been validated. Connect a backend form service to record live submissions.`;
      statusEl.hidden = false;
    }

    form.reset();
  });
};

const yearEl = document.getElementById('current-year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

initNavbar();
initCharterDialog();
initMembershipForm();
