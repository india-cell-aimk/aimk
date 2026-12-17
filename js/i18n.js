const STORAGE_KEY = 'aimk_lang';
const SUPPORTED_LANGS = ['en', 'ta', 'hi'];

export function getActiveLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
  } catch {
    // Ignore storage access errors in private mode
  }
  return 'en';
}

export function applyLanguage(nextLang) {
  const lang = SUPPORTED_LANGS.includes(nextLang) ? nextLang : 'en';
  document.documentElement.lang = lang;

  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage error
  }

  // Update switcher buttons state
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    const isMatch = btn.getAttribute('data-set-lang') === lang;
    btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
  });

  // Update localized elements while preserving original crawlable English text in dataset
  document.querySelectorAll('[data-ta], [data-hi]').forEach((el) => {
    if (!el.dataset.enOriginal) {
      el.dataset.enOriginal = el.textContent ?? '';
    }
    if (lang === 'ta' && el.dataset.ta) {
      el.textContent = el.dataset.ta;
    } else if (lang === 'hi' && el.dataset.hi) {
      el.textContent = el.dataset.hi;
    } else {
      el.textContent = el.dataset.enOriginal;
    }
  });

  // Update localized placeholders cleanly
  document.querySelectorAll('[data-placeholder-ta], [data-placeholder-hi]').forEach((el) => {
    if (!el.dataset.placeholderEn) {
      el.dataset.placeholderEn = el.getAttribute('placeholder') ?? '';
    }
    if (lang === 'ta' && el.dataset.placeholderTa) {
      el.setAttribute('placeholder', el.dataset.placeholderTa);
    } else if (lang === 'hi' && el.dataset.placeholderHi) {
      el.setAttribute('placeholder', el.dataset.placeholderHi);
    } else {
      el.setAttribute('placeholder', el.dataset.placeholderEn);
    }
  });

  // Swap localized hero videos cleanly without showing controls
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('video[data-video-en], video[data-video-ta], video[data-video-hi]').forEach((video) => {
    const targetSrc =
      lang === 'ta'
        ? video.dataset.videoTa
        : lang === 'hi'
          ? video.dataset.videoHi
          : video.dataset.videoEn;
    if (!targetSrc) return;
    const sourceEl = video.querySelector('source');
    const currentSrc = sourceEl ? sourceEl.getAttribute('src') : video.getAttribute('src');
    if (currentSrc !== targetSrc) {
      if (sourceEl) {
        sourceEl.setAttribute('src', targetSrc);
      } else {
        video.setAttribute('src', targetSrc);
      }
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.load();
      if (!reducedMotion) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      }
    }
  });

  document.dispatchEvent(new CustomEvent('aimk:langchange', { detail: { lang } }));
}

export function initI18n() {
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-set-lang');
      if (targetLang) applyLanguage(targetLang);
    });
  });

  const initial = getActiveLang();
  if (initial !== 'en') {
    applyLanguage(initial);
  } else {
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-set-lang') === 'en' ? 'true' : 'false');
    });
  }
}
