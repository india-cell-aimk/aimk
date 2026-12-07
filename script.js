if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
  import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js').catch(() => {
    // Graceful degradation if offline without native popover support
  });
}

const currentFileName = () => {
  const path = window.location.pathname.split('/').pop();
  return path && path.length > 0 ? path : 'index.html';
};

const initNavbar = () => {
  const header = document.querySelector('.site-header');
  const inner = document.querySelector('.header-inner');
  const menu = document.getElementById('site-menu');
  const mobileBar = document.querySelector('.mobile-action-bar');
  if (!header || !inner || !menu) return;

  const current = currentFileName();

  // Sync active page state in primary navigation and mobile bottom bar
  [menu, mobileBar].forEach((navRoot) => {
    if (!navRoot) return;
    navRoot.querySelectorAll('a[href]').forEach((link) => {
      const href = link.getAttribute('href')?.split('#')[0];
      if (href === current) {
        link.setAttribute('aria-current', 'page');
        const dropdown = link.closest('.nav-dropdown');
        dropdown?.querySelector('.dropdown-trigger')?.classList.add('is-active');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  });

  const dropdowns = [...menu.querySelectorAll('.nav-dropdown')];
  const supportsPositionArea = CSS.supports('position-area', 'block-end');
  let lastHeaderWidth = 0;
  let rafId = 0;

  const positionFallbackSubmenu = (trigger, submenu) => {
    if (supportsPositionArea) return;
    const tRect = trigger.getBoundingClientRect();
    const sRect = submenu.getBoundingClientRect();
    let top = tRect.bottom + 8;
    if (top + sRect.height > window.innerHeight && tRect.top - sRect.height - 8 >= 0) {
      top = tRect.top - sRect.height - 8;
    }
    const maxLeft = Math.max(0, window.innerWidth - sRect.width - 8);
    const left = Math.min(Math.max(8, tRect.left), maxLeft);
    submenu.style.top = `${top}px`;
    submenu.style.left = `${left}px`;
  };

  const syncDropdowns = (isWide) => {
    dropdowns.forEach((item) => {
      const trigger = item.querySelector('.dropdown-trigger');
      const submenu = item.querySelector('.dropdown-list');
      if (!trigger || !submenu) return;

      if (isWide) {
        submenu.setAttribute('popover', 'auto');
        submenu.hidden = false;
        trigger.setAttribute('popovertarget', submenu.id);
        trigger.setAttribute('aria-expanded', submenu.matches(':popover-open') ? 'true' : 'false');
      } else {
        if (submenu.matches(':popover-open')) {
          submenu.hidePopover?.();
        }
        submenu.removeAttribute('popover');
        trigger.removeAttribute('popovertarget');
        // Keep the active dropdown expanded inside the mobile sheet for quick orientation
        const isActiveGroup = trigger.classList.contains('is-active');
        submenu.hidden = !isActiveGroup;
        trigger.setAttribute('aria-expanded', isActiveGroup ? 'true' : 'false');
      }
    });
  };

  const measureLayout = () => {
    const wasOpen = !header.classList.contains('is-wide') && menu.matches(':popover-open');

    header.classList.add('is-measuring');
    if (wasOpen && typeof menu.hidePopover === 'function') {
      menu.hidePopover();
    }

    header.classList.add('is-wide');
    menu.removeAttribute('popover');
    syncDropdowns(true);

    const fitsWide = inner.scrollWidth <= inner.clientWidth;

    if (!fitsWide) {
      header.classList.remove('is-wide');
      menu.setAttribute('popover', 'auto');
      syncDropdowns(false);
      if (wasOpen && typeof menu.showPopover === 'function') {
        menu.showPopover();
      }
    }

    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      header.classList.remove('is-measuring');
    });
  };

  const observer = new ResizeObserver(() => {
    const currentWidth = header.clientWidth;
    const isWide = header.classList.contains('is-wide');
    if (isWide || currentWidth > lastHeaderWidth) {
      measureLayout();
    }
    lastHeaderWidth = currentWidth;
  });

  observer.observe(header);
  observer.observe(menu);
  measureLayout();

  dropdowns.forEach((item) => {
    const trigger = item.querySelector('.dropdown-trigger');
    const submenu = item.querySelector('.dropdown-list');
    if (!trigger || !submenu) return;

    let isHoverPreview = false;

    submenu.addEventListener('toggle', (event) => {
      if (!header.classList.contains('is-wide')) return;
      const isOpen = event.newState === 'open';
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (isOpen) {
        positionFallbackSubmenu(trigger, submenu);
      } else {
        isHoverPreview = false;
      }
    });

    trigger.addEventListener('click', (event) => {
      if (header.classList.contains('is-wide')) {
        if (isHoverPreview && submenu.matches(':popover-open')) {
          isHoverPreview = false;
          event.preventDefault();
        }
        return;
      }
      const nextHidden = !submenu.hidden;
      submenu.hidden = nextHidden;
      trigger.setAttribute('aria-expanded', nextHidden ? 'false' : 'true');
    });

    item.addEventListener('pointerenter', (event) => {
      if (!header.classList.contains('is-wide')) return;
      if (!window.matchMedia('(hover: hover)').matches || event.pointerType === 'touch') return;
      if (!submenu.matches(':popover-open')) {
        isHoverPreview = true;
        submenu.showPopover?.({ source: trigger });
      }
    });

    item.addEventListener('pointerleave', () => {
      if (!header.classList.contains('is-wide')) return;
      if (isHoverPreview && submenu.matches(':popover-open')) {
        submenu.hidePopover?.();
      }
      isHoverPreview = false;
    });

    item.addEventListener('focusout', (event) => {
      if (!header.classList.contains('is-wide')) return;
      if (event.relatedTarget && !item.contains(event.relatedTarget) && submenu.matches(':popover-open')) {
        submenu.hidePopover?.();
      }
    });
  });
};

const initDialogs = () => {
  document.addEventListener('click', (event) => {
    const openTrigger = event.target.closest('[data-dialog-open]');
    if (openTrigger) {
      const dialog = document.getElementById(openTrigger.dataset.dialogOpen);
      if (!dialog) return;

      if (openTrigger.dataset.photoSrc) {
        const img = dialog.querySelector('[data-lightbox-img]');
        const caption = dialog.querySelector('[data-lightbox-caption]');
        const title = dialog.querySelector('[data-dialog-title]');
        if (img) {
          img.src = openTrigger.dataset.photoSrc;
          img.alt = openTrigger.dataset.photoAlt || '';
        }
        if (title) title.textContent = openTrigger.dataset.photoTitle || 'Gallery Item';
        if (caption) caption.textContent = openTrigger.dataset.photoCaption || '';
      }

      if (openTrigger.dataset.prTitle) {
        const title = dialog.querySelector('[data-dialog-title]');
        const meta = dialog.querySelector('[data-pr-meta]');
        const body = dialog.querySelector('[data-pr-body]');
        if (title) title.textContent = openTrigger.dataset.prTitle;
        if (meta) {
          meta.textContent = `${openTrigger.dataset.prId || ''} • ${openTrigger.dataset.prDate || ''}`;
        }
        if (body) body.textContent = openTrigger.dataset.prBody || '';
      }

      dialog.showModal?.();
      return;
    }

    const closeTrigger = event.target.closest('[data-dialog-close]');
    if (closeTrigger) {
      closeTrigger.closest('dialog')?.close();
    }
  });
};

const initFilterContainers = () => {
  document.querySelectorAll('[data-filter-root]').forEach((root) => {
    const items = [...root.querySelectorAll('[data-filter-item]')];
    const searchInput = root.querySelector('[data-filter-search]');
    const selectInput = root.querySelector('[data-filter-select]');
    const pills = [...root.querySelectorAll('[data-filter-pill]')];
    const countEl = root.querySelector('[data-filter-count]');
    const emptyEl = root.querySelector('[data-filter-empty]');
    let activeCategory = 'all';

    const applyFilter = () => {
      const query = (searchInput?.value || '').trim().toLowerCase();
      const selectVal = (selectInput?.value || 'all').toLowerCase();
      let visible = 0;

      items.forEach((item) => {
        const itemCat = (item.dataset.category || '').toLowerCase();
        const itemZone = (item.dataset.zone || '').toLowerCase();
        const text = item.textContent.toLowerCase();

        const matchesCategory = activeCategory === 'all' || itemCat === activeCategory;
        const matchesSelect = selectVal === 'all' || itemZone === selectVal;
        const matchesQuery = !query || text.includes(query);

        const show = matchesCategory && matchesSelect && matchesQuery;
        item.hidden = !show;
        if (show) visible += 1;
      });

      if (countEl) {
        countEl.textContent = `Showing ${visible} of ${items.length} entries`;
      }
      if (emptyEl) {
        emptyEl.hidden = visible > 0;
      }
    };

    searchInput?.addEventListener('input', applyFilter);
    selectInput?.addEventListener('change', applyFilter);

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        activeCategory = (pill.dataset.filterPill || 'all').toLowerCase();
        pills.forEach((p) => p.setAttribute('aria-pressed', p === pill ? 'true' : 'false'));
        applyFilter();
      });
    });

    applyFilter();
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
      form.querySelector(':invalid')?.focus();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const role = String(data.get('role') || 'Inquiry');
    const district = String(data.get('district') || '').trim();
    const state = String(data.get('state') || '').trim();

    if (statusEl) {
      statusEl.textContent = `Thank you, ${name}. Your ${role} submission for ${district}, ${state} has been validated locally. Connect an official backend endpoint to store live submissions.`;
      statusEl.hidden = false;
    }

    form.reset();
  });
};

const initCopyButtons = () => {
  document.addEventListener('click', async (event) => {
    const btn = event.target.closest('[data-copy-text]');
    if (!btn) return;
    const text = btn.dataset.copyText;
    const feedback = btn.parentElement?.querySelector('[data-copy-status]');
    try {
      await navigator.clipboard.writeText(text);
      if (feedback) {
        feedback.textContent = 'Copied to clipboard.';
        setTimeout(() => {
          feedback.textContent = '';
        }, 2500);
      }
    } catch {
      if (feedback) feedback.textContent = 'Copy manually from the box above.';
    }
  });
};

const initHeroVideo = () => {
  const video = document.querySelector('.hero-emblem-card video');
  if (!video) return;

  const SPEED = 1.5;
  video.defaultPlaybackRate = SPEED;
  video.playbackRate = SPEED;

  // Prevent context menu / manual interaction if pointer-events are ever overridden
  video.addEventListener('contextmenu', (event) => event.preventDefault());

  const playOnceFast = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.removeAttribute('autoplay');
      video.pause();
      return;
    }
    video.defaultPlaybackRate = SPEED;
    video.playbackRate = SPEED;
    video.play().catch(() => {});
  };

  video.addEventListener('loadedmetadata', () => {
    video.defaultPlaybackRate = SPEED;
    video.playbackRate = SPEED;
  });

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      video.currentTime = 0;
      playOnceFast();
    }
  });

  playOnceFast();
};

const yearEl = document.getElementById('current-year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

initNavbar();
initDialogs();
initFilterContainers();
initMembershipForm();
initCopyButtons();
initHeroVideo();
