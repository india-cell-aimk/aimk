import { getActiveLang } from './i18n.js';

const ZONES_DATA = {
  north: {
    name: {
      en: 'North India',
      ta: 'வட இந்தியா',
      hi: 'उत्तर भारत',
    },
    states: {
      en: 'Delhi (NCT), Uttar Pradesh, Uttarakhand, Punjab, Haryana, Himachal Pradesh, Chandigarh, Jammu & Kashmir, Ladakh',
      ta: 'தில்லி, உத்தரப் பிரதேசம், உத்தரகாண்ட், பஞ்சாப், ஹரியானா, இமாச்சலப் பிரதேசம், சண்டிகர், ஜம்மு-காஷ்மீர், லடாக்',
      hi: 'दिल्ली, उत्तर प्रदेश, उत्तराखंड, पंजाब, हरियाणा, हिमाचल प्रदेश, चंडीगढ़, जम्मू एवं कश्मीर, लद्दाख',
    },
    note: {
      en: 'Coordinated through the Central Secretariat Liaison Framework in New Delhi.',
      ta: 'புது தில்லியில் உள்ள மத்திய செயலகத் தொடர்பு கட்டமைப்பு வழியாக ஒருங்கிணைக்கப்படுகிறது.',
      hi: 'नई दिल्ली स्थित केंद्रीय सचिवालय संपर्क रूपरेखा के माध्यम से समन्वित।',
    },
  },
  south: {
    name: {
      en: 'South India',
      ta: 'தென் இந்தியா',
      hi: 'दक्षिण भारत',
    },
    states: {
      en: 'Tamil Nadu, Puducherry, Karnataka, Kerala, Andhra Pradesh, Telangana, Lakshadweep',
      ta: 'தமிழ்நாடு, புதுச்சேரி, கர்நாடகா, கேரளா, ஆந்திரப் பிரதேசம், தெலங்கானா, லட்சத்தீவு',
      hi: 'तमिलनाडु, पुदुच्चेरी, कर्नाटक, केरल, आंध्र प्रदेश, तेलंगाना, लक्षद्वीप',
    },
    note: {
      en: 'Coordinated alongside the Chennai Secretariat Office and State Framework Desks.',
      ta: 'சென்னை செயலக அலுவலகம் மற்றும் மாநில கட்டமைப்பு பிரிவுகளுடன் ஒருங்கிணைக்கப்படுகிறது.',
      hi: 'चेन्नई सचिवालय कार्यालय और राज्य रूपरेखा डेस्क के साथ समन्वित।',
    },
  },
  west: {
    name: {
      en: 'West India',
      ta: 'மேற்கு இந்தியா',
      hi: 'पश्चिम भारत',
    },
    states: {
      en: 'Maharashtra, Goa, Gujarat, Rajasthan, Dadra & Nagar Haveli and Daman & Diu',
      ta: 'மகாராஷ்டிரா, கோவா, குஜராத், ராஜஸ்தான், தாத்ரா நகர் ஹவேலி மற்றும் தாமன் தியூ',
      hi: 'महाराष्ट्र, गोवा, गुजरात, राजस्थान, दादरा और नगर हवेली तथा दमन और दीव',
    },
    note: {
      en: 'Regional organisational framework open for verified district and citizen coordination.',
      ta: 'அங்கீகரிக்கப்பட்ட மாவட்ட மற்றும் குடிமக்கள் ஒருங்கிணைப்பிற்கான பிராந்தியக் கட்டமைப்பு.',
      hi: 'सत्यापित जिला एवं नागरिक समन्वय के लिए क्षेत्रीय संगठनात्मक रूपरेखा।',
    },
  },
  central: {
    name: {
      en: 'Central India',
      ta: 'மத்திய இந்தியா',
      hi: 'मध्य भारत',
    },
    states: {
      en: 'Madhya Pradesh, Chhattisgarh',
      ta: 'மத்தியப் பிரதேசம், சத்தீஸ்கர்',
      hi: 'मध्य प्रदेश, छत्तीसगढ़',
    },
    note: {
      en: 'Focused on rural water security, agriculture and rural-civic engagement frameworks.',
      ta: 'கிராமப்புற நீர் பாதுகாப்பு, வேளாண்மை மற்றும் குடிமைப் பங்கேற்பு கட்டமைப்புகளில் கவனம்.',
      hi: 'ग्रामीण जल सुरक्षा, कृषि एवं नागरिक सहभागिता रूपरेखा पर केंद्रित।',
    },
  },
  east: {
    name: {
      en: 'East India',
      ta: 'கிழக்கு இந்தியா',
      hi: 'पूर्व भारत',
    },
    states: {
      en: 'West Bengal, Bihar, Jharkhand, Odisha, Andaman & Nicobar Islands',
      ta: 'மேற்கு வங்காளம், பீகார், ஜார்க்கண்ட், ஒடிசா, அந்தமான் நிக்கோபார் தீவுகள்',
      hi: 'पश्चिम बंगाल, बिहार, झारखंड, ओडिशा, अंडमान और निकोबार द्वीप समूह',
    },
    note: {
      en: 'Regional liaison framework supporting MSME employment, skills and agricultural outreach.',
      ta: 'MSME வேலைவாய்ப்பு, திறன் மேம்பாடு மற்றும் வேளாண் தொடர்புகளுக்கான பிராந்தியக் கட்டமைப்பு.',
      hi: 'MSME रोज़गार, कौशल विकास और कृषि संपर्क हेतु क्षेत्रीय समन्वय रूपरेखा।',
    },
  },
  northeast: {
    name: {
      en: 'North-East India',
      ta: 'வடகிழக்கு இந்தியா',
      hi: 'पूर्वोत्तर भारत',
    },
    states: {
      en: 'Assam, Meghalaya, Manipur, Tripura, Mizoram, Nagaland, Arunachal Pradesh, Sikkim',
      ta: 'அசாம், மேகாலயா, மணிப்பூர், திரிபுரா, மிசோரம், நாகாலாந்து, அருணாச்சலப் பிரதேசம், சிக்கிம்',
      hi: 'असम, मेघालय, मणिपुर, त्रिपुरा, मिज़ोरम, नगालैंड, अरुणाचल प्रदेश, सिक्किम',
    },
    note: {
      en: 'Zonal outreach framework anchored in equitable infrastructure and youth development.',
      ta: 'சமமான கட்டமைப்பு மற்றும் இளைஞர் மேம்பாட்டில் வேரூன்றிய மண்டல தொடர்பு கட்டமைப்பு.',
      hi: 'संतुलित अवसंरचना और युवा विकास पर आधारित क्षेत्रीय संपर्क रूपरेखा।',
    },
  },
};

function initHeroVideo() {
  const heroVideo = document.getElementById('hero-ambient-video');
  if (!heroVideo) return;
  heroVideo.controls = false;
  const p = heroVideo.play?.();
  if (p && typeof p.catch === 'function') {
    p.catch(() => {
      // Autoplay blocked by browser policy; fall back gracefully to poster artwork without controls
    });
  }
}

function initZoneMap() {
  const container = document.getElementById('india-zone-widget');
  if (!container) return;

  let activeZone = 'south';
  const titleEl = document.getElementById('zone-detail-title');
  const statesEl = document.getElementById('zone-detail-states');
  const noteEl = document.getElementById('zone-detail-note');
  const shapes = [...container.querySelectorAll('[data-zone-shape]')];
  const labels = [...container.querySelectorAll('[data-zone-label]')];
  const buttons = [...container.querySelectorAll('[data-zone-btn]')];

  const renderZone = (zoneId) => {
    activeZone = zoneId in ZONES_DATA ? zoneId : 'south';
    const lang = getActiveLang();
    const info = ZONES_DATA[activeZone];

    if (titleEl) titleEl.textContent = info.name[lang] || info.name.en;
    if (statesEl) statesEl.textContent = info.states[lang] || info.states.en;
    if (noteEl) noteEl.textContent = info.note[lang] || info.note.en;

    shapes.forEach((s) => {
      const selected = s.getAttribute('data-zone-shape') === activeZone;
      s.setAttribute('fill', selected ? '#EEF1F4' : '#FFFFFF');
      s.setAttribute('stroke', selected ? '#142D4E' : '#94A3B8');
      s.setAttribute('stroke-width', selected ? '2' : '1.25');
    });

    labels.forEach((l) => {
      l.setAttribute('fill', '#142D4E');
    });

    buttons.forEach((btn) => {
      const selected = btn.getAttribute('data-zone-btn') === activeZone;
      btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
  };

  shapes.forEach((s) => {
    s.addEventListener('click', () => renderZone(s.getAttribute('data-zone-shape') || 'south'));
  });
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => renderZone(btn.getAttribute('data-zone-btn') || 'south'));
  });

  document.addEventListener('aimk:langchange', () => renderZone(activeZone));
  renderZone(activeZone);
}

function initCommitteesFilter() {
  const searchInput = document.getElementById('committee-search');
  const zoneSelect = document.getElementById('zone-filter');
  if (!searchInput || !zoneSelect) return;

  const cards = [...document.querySelectorAll('[data-committee-item]')];
  const emptyMobile = document.getElementById('committees-empty-mobile');
  const emptyTable = document.getElementById('committees-empty-table');

  const applyFilter = () => {
    const q = searchInput.value.trim().toLowerCase();
    const z = zoneSelect.value;
    let visibleCount = 0;

    cards.forEach((el) => {
      const itemZone = el.getAttribute('data-zone') || '';
      const text = (el.textContent || '').toLowerCase();
      const show = (z === 'all' || itemZone === z) && (!q || text.includes(q));
      el.classList.toggle('is-hidden', !show);
      if (show && el.tagName === 'TR') visibleCount += 1;
    });

    const anyCardShown = cards.some((el) => !el.classList.contains('is-hidden'));
    emptyMobile?.classList.toggle('is-hidden', anyCardShown);
    emptyTable?.classList.toggle('is-hidden', visibleCount > 0 || anyCardShown);
  };

  searchInput.addEventListener('input', applyFilter);
  zoneSelect.addEventListener('change', applyFilter);
}

function initNewsFilterAndReader() {
  const listView = document.getElementById('news-list-view');
  const readerView = document.getElementById('news-reader-view');
  if (!listView || !readerView) return;

  const filterButtons = [...document.querySelectorAll('[data-news-cat]')];
  const searchInput = document.getElementById('news-search');
  const cards = [...document.querySelectorAll('[data-news-card]')];
  const emptyMsg = document.getElementById('news-empty');

  let activeCat = new URLSearchParams(window.location.search).get('category') || 'All';

  const applyNewsFilter = () => {
    const q = (searchInput?.value || '').trim().toLowerCase();
    let count = 0;
    cards.forEach((c) => {
      const cat = c.getAttribute('data-news-card-cat') || '';
      const text = (c.textContent || '').toLowerCase();
      const show = (activeCat === 'All' || cat === activeCat) && (!q || text.includes(q));
      c.classList.toggle('is-hidden', !show);
      if (show) count += 1;
    });
    emptyMsg?.classList.toggle('is-hidden', count > 0);
    filterButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-news-cat') === activeCat ? 'true' : 'false');
    });
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.getAttribute('data-news-cat') || 'All';
      applyNewsFilter();
    });
  });
  searchInput?.addEventListener('input', applyNewsFilter);

  const openArticleBySlug = (slug) => {
    const panels = [...document.querySelectorAll('[data-article-panel]')];
    const target = panels.find((p) => p.getAttribute('data-article-panel') === slug);
    if (!target) {
      listView.classList.remove('is-hidden');
      readerView.classList.add('is-hidden');
      return;
    }
    panels.forEach((p) => p.classList.toggle('is-hidden', p !== target));
    listView.classList.add('is-hidden');
    readerView.classList.remove('is-hidden');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  document.querySelectorAll('[data-open-article]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const slug = link.getAttribute('data-open-article');
      if (!slug) return;
      const url = new URL(window.location.href);
      url.searchParams.set('article', slug);
      window.history.pushState({}, '', url);
      openArticleBySlug(slug);
    });
  });

  document.getElementById('news-back-btn')?.addEventListener('click', () => {
    const url = new URL(window.location.href);
    url.searchParams.delete('article');
    window.history.pushState({}, '', url);
    listView.classList.remove('is-hidden');
    readerView.classList.add('is-hidden');
  });

  const initialSlug = new URLSearchParams(window.location.search).get('article');
  if (initialSlug) openArticleBySlug(initialSlug);
  applyNewsFilter();
}

function initPressReleases() {
  const searchInput = document.getElementById('press-search');
  const filterBtns = [...document.querySelectorAll('[data-press-cat]')];
  const cards = [...document.querySelectorAll('[data-press-item]')];
  if (!cards.length) return;

  let activeCat = 'All';

  const applyFilter = () => {
    const q = (searchInput?.value || '').trim().toLowerCase();
    cards.forEach((card) => {
      const cat = card.getAttribute('data-press-item-cat') || '';
      const text = (card.textContent || '').toLowerCase();
      const show = (activeCat === 'All' || cat === activeCat) && (!q || text.includes(q));
      card.classList.toggle('is-hidden', !show);
    });
    filterBtns.forEach((b) => {
      b.setAttribute('aria-pressed', b.getAttribute('data-press-cat') === activeCat ? 'true' : 'false');
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.getAttribute('data-press-cat') || 'All';
      applyFilter();
    });
  });
  searchInput?.addEventListener('input', applyFilter);

  cards.forEach((card) => {
    const trigger = card.querySelector('[data-press-toggle]');
    const body = card.querySelector('[data-press-body]');
    if (!trigger || !body) return;
    trigger.addEventListener('click', () => {
      const willOpen = body.classList.contains('is-hidden');
      body.classList.toggle('is-hidden', !willOpen);
      trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });

  const hash = window.location.hash.replace('#', '');
  if (hash) {
    const targetCard = document.getElementById(hash);
    const body = targetCard?.querySelector('[data-press-body]');
    const trigger = targetCard?.querySelector('[data-press-toggle]');
    if (body && trigger) {
      body.classList.remove('is-hidden');
      trigger.setAttribute('aria-expanded', 'true');
    }
  }
}

function initEventsFilter() {
  const buttons = [...document.querySelectorAll('[data-event-cat]')];
  const cards = [...document.querySelectorAll('[data-event-item]')];
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-event-cat') || 'all';
      buttons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      cards.forEach((c) => {
        c.classList.toggle('is-hidden', cat !== 'all' && c.getAttribute('data-event-item') !== cat);
      });
    });
  });
}

function initContactAndCopy() {
  // Hashtag copy on channels page
  const hashCopyBtn = document.getElementById('copy-hashtags-btn');
  if (hashCopyBtn) {
    hashCopyBtn.addEventListener('click', async () => {
      const text = '#Ahilaindiyarmakkalkatchi #AIMK #PMKSenthilkumar #PeopleFirstIndia';
      try {
        await navigator.clipboard.writeText(text);
        const orig = hashCopyBtn.textContent;
        hashCopyBtn.textContent = 'Copied';
        setTimeout(() => {
          hashCopyBtn.textContent = orig;
        }, 2200);
      } catch {
        // Clipboard unavailable
      }
    });
  }

  // Contact correspondence mailto composer
  const form = document.getElementById('secretariat-composer');
  const mailtoBtn = document.getElementById('composer-mailto-btn');
  const copyBtn = document.getElementById('composer-copy-btn');
  if (!form || !mailtoBtn) return;

  const getFormatted = () => {
    const name = document.getElementById('contact-name')?.value || '(Not provided)';
    const state = document.getElementById('contact-state')?.value || '(Not provided)';
    const topic = document.getElementById('contact-subject')?.value || 'Citizen Inquiry';
    const msg = document.getElementById('contact-msg')?.value || '(Please write your inquiry here)';
    return {
      topic,
      body: `Name: ${name}\nState / UT: ${state}\nTopic: ${topic}\n\nMessage:\n${msg}`,
    };
  };

  const syncMailto = () => {
    const { topic, body } = getFormatted();
    mailtoBtn.setAttribute(
      'href',
      `mailto:secretariat@ahilaindiyarmakkalkatchi.org?subject=${encodeURIComponent(
        `[AIMK Portal] ${topic}`
      )}&body=${encodeURIComponent(body)}`
    );
  };

  form.addEventListener('input', syncMailto);
  form.addEventListener('change', syncMailto);
  syncMailto();

  copyBtn?.addEventListener('click', async () => {
    const { body } = getFormatted();
    try {
      await navigator.clipboard.writeText(body);
      const orig = copyBtn.textContent;
      copyBtn.textContent = 'Copied Inquiry';
      setTimeout(() => {
        copyBtn.textContent = orig;
      }, 2200);
    } catch {
      // Clipboard unavailable
    }
  });
}

function initOrganogramAccordions() {
  const triggers = [...document.querySelectorAll('[data-org-toggle]')];
  if (!triggers.length) return;
  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (window.matchMedia('(min-width: 768px)').matches) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
    });
  });
}

export function initInteractions() {
  initHeroVideo();
  initOrganogramAccordions();
  initZoneMap();
  initCommitteesFilter();
  initNewsFilterAndReader();
  initPressReleases();
  initEventsFilter();
  initContactAndCopy();
}
