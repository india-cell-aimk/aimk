import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PARTY_IDENTITY } from '../data/partyData';

interface NavSubItem {
  label: { en: string; ta: string; hi: string };
  to: string;
}

interface NavGroup {
  id: string;
  label: { en: string; ta: string; hi: string };
  to?: string;
  children?: NavSubItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'home',
    label: { en: 'HOME', ta: 'முகப்பு', hi: 'मुख्य पृष्ठ' },
    to: '/',
  },
  {
    id: 'party',
    label: { en: 'PARTY', ta: 'கட்சி', hi: 'पार्टी' },
    children: [
      { label: { en: 'About AIMK', ta: 'கட்சியைப் பற்றி', hi: 'AIMK परिचय' }, to: '/about' },
      { label: { en: 'Party History', ta: 'கட்சி வரலாறு', hi: 'पार्टी पृष्ठभूमि' }, to: '/about#history' },
      { label: { en: 'Flag & Emblem', ta: 'கொடி & சின்னம்', hi: 'ध्वज एवं प्रतीक' }, to: '/about#flag-emblem' },
      { label: { en: 'Vision & Mission', ta: 'நோக்கம் & இலக்கு', hi: 'दृष्टिकोण एवं मिशन' }, to: '/vision' },
      { label: { en: 'Party Constitution / Charter', ta: 'கட்சி சாசனம்', hi: 'पार्टी संविधान / चार्टर' }, to: '/about#charter' },
    ],
  },
  {
    id: 'leadership',
    label: { en: 'LEADERSHIP', ta: 'தலைமை', hi: 'नेतृत्व' },
    children: [
      { label: { en: 'National President', ta: 'தேசியத் தலைவர்', hi: 'राष्ट्रीय अध्यक्ष' }, to: '/leadership#president' },
      { label: { en: 'National Executive', ta: 'தேசிய செயற்குழு', hi: 'राष्ट्रीय कार्यकारिणी' }, to: '/leadership#executive' },
      { label: { en: 'National Committees', ta: 'தேசியக் குழுக்கள்', hi: 'राष्ट्रीय समितियाँ' }, to: '/leadership#bodies' },
      { label: { en: 'National Wings', ta: 'தேசிய அணிகள்', hi: 'राष्ट्रीय प्रकोष्ठ' }, to: '/leadership#wings' },
    ],
  },
  {
    id: 'organisation',
    label: { en: 'ORGANISATION', ta: 'அமைப்பு', hi: 'संगठन' },
    children: [
      { label: { en: 'National Structure', ta: 'தேசிய கட்டமைப்பு', hi: 'राष्ट्रीय संरचना' }, to: '/organisation' },
      { label: { en: 'State Committees', ta: 'மாநிலக் குழுக்கள்', hi: 'राज्य समितियाँ' }, to: '/committees#states' },
      { label: { en: 'District Committees', ta: 'மாவட்டக் குழுக்கள்', hi: 'जिला समितियाँ' }, to: '/committees#districts' },
      { label: { en: 'Constituency Committees', ta: 'தொகுதி குழுக்கள்', hi: 'निर्वाचन क्षेत्र समितियाँ' }, to: '/committees#constituencies' },
      { label: { en: 'Organisational Directory', ta: 'அமைப்புப் பதிவேடு', hi: 'संगठन निर्देशिका' }, to: '/committees' },
    ],
  },
  {
    id: 'policies',
    label: { en: 'POLICIES', ta: 'கொள்கைகள்', hi: 'नीतियाँ' },
    children: [
      { label: { en: 'Education', ta: 'கல்வி', hi: 'शिक्षा' }, to: '/policies#education' },
      { label: { en: 'Healthcare', ta: 'சுகாதாரம்', hi: 'स्वास्थ्य सेवा' }, to: '/policies#healthcare' },
      { label: { en: 'Agriculture', ta: 'வேளாண்மை', hi: 'कृषि एवं जल सुरक्षा' }, to: '/policies#agriculture' },
      { label: { en: 'Employment & MSMEs', ta: 'வேலைவாய்ப்பு & MSME', hi: 'रोज़गार एवं MSME' }, to: '/policies#employment' },
      { label: { en: 'Governance', ta: 'நல்லாட்சி', hi: 'पारदर्शी शासन' }, to: '/policies#governance' },
      { label: { en: 'Women & Social Justice', ta: 'மகளிர் & சமூக நீதி', hi: 'महिला एवं सामाजिक न्याय' }, to: '/policies#social-justice' },
    ],
  },
  {
    id: 'news',
    label: { en: 'NEWS & UPDATES', ta: 'செய்திகள்', hi: 'समाचार' },
    children: [
      { label: { en: 'Latest News', ta: 'சமீபத்திய செய்திகள்', hi: 'नवीनतम समाचार' }, to: '/news' },
      {
        label: { en: 'Official Announcements', ta: 'அதிகாரப்பூர்வ அறிவிப்புகள்', hi: 'आधिकारिक घोषणाएँ' },
        to: '/news?category=Official%20Announcements',
      },
      { label: { en: 'Press Releases', ta: 'செய்தி அறிக்கைகள்', hi: 'प्रेस विज्ञप्तियाँ' }, to: '/press-releases' },
      { label: { en: 'Party Statements', ta: 'கட்சி அறிக்கைகள்', hi: 'आधिकारिक वक्तव्य' }, to: '/press-releases#statements' },
    ],
  },
  {
    id: 'media',
    label: { en: 'MEDIA', ta: 'ஊடகம்', hi: 'मीडिया' },
    children: [
      { label: { en: 'Photo Gallery', ta: 'புகைப்படத் தொகுப்பு', hi: 'फोटो गैलरी' }, to: '/gallery' },
      { label: { en: 'Video Gallery', ta: 'காணொளித் தொகுப்பு', hi: 'वीडियो गैलरी' }, to: '/videos' },
      { label: { en: 'Official Social Channels', ta: 'அதிகாரப்பூர்வ சமூகத் தளங்கள்', hi: 'आधिकारिक चैनल' }, to: '/channels' },
    ],
  },
  {
    id: 'contact',
    label: { en: 'CONTACT', ta: 'தொடர்பு', hi: 'संपर्क' },
    to: '/contact',
  },
];

export const SiteHeader: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [location.pathname, location.hash, location.search]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const isGroupActive = (group: NavGroup): boolean => {
    if (group.to === '/') return location.pathname === '/';
    if (group.to) return location.pathname === group.to.split('#')[0];
    if (group.children) {
      return group.children.some((child) => location.pathname === child.to.split('#')[0].split('?')[0]);
    }
    return false;
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_0_#E5E9EF]">
      {/* Thin Institutional Top Information Strip */}
      <div className="bg-[#10243D] text-white text-[11px] sm:text-xs border-b border-white/10">
        <div className="institutional-container flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-1.5">
          <div className="flex items-center gap-1.5 sm:gap-2 text-slate-200 tracking-wide min-w-0">
            <span className="font-medium text-white truncate">
              {t('Official Website', 'அதிகாரப்பூர்வ இணையதளம்', 'आधिकारिक वेबसाइट')}
            </span>
            <span aria-hidden="true" className="text-slate-400 hidden sm:inline">|</span>
            <span className="hidden sm:inline truncate">
              {t('All-India National Political Party', 'அகில இந்திய தேசிய அரசியல் கட்சி', 'अखिल भारतीय राष्ट्रीय राजनीतिक दल')}
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 text-slate-200 shrink-0">
            <div
              className="flex items-center gap-1"
              role="group"
              aria-label={t('Language Selection', 'மொழி தேர்வு', 'भाषा चयन')}
            >
              <button
                type="button"
                onClick={() => setLang('ta')}
                aria-pressed={lang === 'ta'}
                className={`px-1.5 py-0.5 rounded-sm transition-colors cursor-pointer min-h-[26px] ${
                  lang === 'ta'
                    ? 'bg-[#55A9DC] text-[#10243D] font-semibold'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                <span lang="ta">தமிழ்</span>
              </button>
              <span aria-hidden="true" className="text-slate-500">/</span>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-1.5 py-0.5 rounded-sm transition-colors cursor-pointer min-h-[26px] ${
                  lang === 'en'
                    ? 'bg-[#55A9DC] text-[#10243D] font-semibold'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                English
              </button>
              <span aria-hidden="true" className="text-slate-500">/</span>
              <button
                type="button"
                onClick={() => setLang('hi')}
                aria-pressed={lang === 'hi'}
                className={`px-1.5 py-0.5 rounded-sm transition-colors cursor-pointer min-h-[26px] ${
                  lang === 'hi'
                    ? 'bg-[#55A9DC] text-[#10243D] font-semibold'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                <span lang="hi">हिन्दी</span>
              </button>
            </div>
            <span aria-hidden="true" className="text-slate-500 hidden md:inline">|</span>
            <Link to="/channels" className="hover:text-white transition-colors hidden md:inline">
              {t('Official Channels', 'அதிகாரப்பூர்வ தளங்கள்', 'आधिकारिक चैनल')}
            </Link>
            <span aria-hidden="true" className="text-slate-500 hidden md:inline">|</span>
            <Link to="/contact" className="hover:text-white transition-colors hidden md:inline">
              {t('Contact', 'தொடர்பு', 'संपर्क')}
            </Link>
          </div>
        </div>
      </div>

      {/* Restrained AIMK Three-Band Identity Rule */}
      <div className="editorial-rule" aria-hidden="true" />

      {/* Main Institutional Header */}
      <div ref={navRef} className="bg-white">
        <div className="institutional-container flex items-center justify-between gap-2.5 sm:gap-4 py-2 sm:py-2.5 lg:py-3">
          {/* Official Emblem + Compact Trilingual Masthead */}
          <Link
            to="/"
            className="flex items-center gap-2 sm:gap-3 min-w-0 shrink group"
            aria-label="Ahilaindiyarmakkalkatchi (AIMK) Home"
          >
            <div className="shrink-0 rounded-[2px] border border-[#E5E9EF] bg-white p-0.5 shadow-xs">
              <img
                src="/assets/party-logo.jpg"
                alt="Ahilaindiyarmakkalkatchi Official Flag and Emblem"
                width={52}
                height={38}
                className="block h-8 w-auto sm:h-10 object-contain"
              />
            </div>
            <div className="min-w-0 leading-tight">
              <p className="text-[11px] sm:text-[13px] font-bold text-[#142D4E] truncate">
                {lang === 'hi' ? (
                  <span lang="hi">{PARTY_IDENTITY.hindiName}</span>
                ) : (
                  <span lang="ta">{PARTY_IDENTITY.tamilName}</span>
                )}
              </p>
              <p className="font-heading text-[11px] sm:text-[13px] lg:text-[14px] font-extrabold tracking-tight text-[#191919] brand-word-safe">
                <span className="sm:hidden">AIMK</span>
                <span className="hidden sm:inline">AHILAINDIYARMAKKALKATCHI</span>
              </p>
              <p className="hidden sm:block text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.08em] text-[#657181]">
                {t('Official National Portal', 'அதிகாரப்பூர்வ தேசியத் தளம்', 'आधिकारिक राष्ट्रीय पोर्टल')}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-0.5" aria-label="Primary Navigation">
            {NAV_GROUPS.map((group) => {
              const active = isGroupActive(group);
              if (!group.children && group.to) {
                return (
                  <Link
                    key={group.id}
                    to={group.to}
                    className={`px-2.5 py-2 text-[12px] font-semibold tracking-wide transition-colors rounded-[2px] whitespace-nowrap ${
                      active
                        ? 'text-[#142D4E] bg-[#F5F7FA] underline decoration-[#55A9DC] decoration-2 underline-offset-4'
                        : 'text-[#202B38] hover:text-[#142D4E] hover:bg-[#F5F7FA]'
                    }`}
                  >
                    {t(group.label.en, group.label.ta, group.label.hi)}
                  </Link>
                );
              }

              const isOpen = openDropdown === group.id;
              return (
                <div
                  key={group.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(group.id)}
                  onMouseLeave={() => setOpenDropdown((cur) => (cur === group.id ? null : cur))}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenDropdown((cur) => (cur === group.id ? null : group.id))}
                    className={`inline-flex items-center gap-1 px-2.5 py-2 text-[12px] font-semibold tracking-wide transition-colors rounded-[2px] whitespace-nowrap cursor-pointer ${
                      active || isOpen
                        ? 'text-[#142D4E] bg-[#F5F7FA]'
                        : 'text-[#202B38] hover:text-[#142D4E] hover:bg-[#F5F7FA]'
                    }`}
                  >
                    <span>{t(group.label.en, group.label.ta, group.label.hi)}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-[#657181] transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#142D4E]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && group.children && (
                    <div className="absolute left-0 top-full pt-1 w-60 z-50">
                      <ul className="bg-white border border-[#E5E9EF] shadow-lg rounded-[2px] py-1.5">
                        {group.children.map((item) => (
                          <li key={item.to}>
                            <Link
                              to={item.to}
                              onClick={() => setOpenDropdown(null)}
                              className="block px-4 py-2 text-[13px] font-medium text-[#202B38] hover:bg-[#F5F7FA] hover:text-[#142D4E] border-l-2 border-transparent hover:border-[#55A9DC] transition-colors"
                            >
                              {t(item.label.en, item.label.ta, item.label.hi)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              to="/join"
              className="ml-2 inline-flex items-center justify-center px-3.5 py-2 text-[12px] font-bold tracking-wider uppercase rounded-[2px] bg-[#142D4E] text-white hover:bg-[#C83943] transition-colors whitespace-nowrap"
            >
              {t('JOIN AIMK', 'இணையுங்கள்', 'AIMK से जुड़ें')}
            </Link>
          </nav>

          {/* Compact Mobile / Tablet Right Controls */}
          <div className="flex items-center gap-2 xl:hidden shrink-0">
            <Link
              to="/join"
              className="hidden sm:inline-flex items-center px-3.5 min-h-[40px] text-[11px] font-bold uppercase tracking-wider rounded-[2px] bg-[#142D4E] text-white hover:bg-[#10243D] transition-colors"
            >
              {t('JOIN AIMK', 'இணையுங்கள்', 'जुड़ें')}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? t('Close navigation menu', 'பட்டியலை மூடு', 'मेनू बंद करें') : t('Open navigation menu', 'பட்டியலைத் திற', 'मेनू खोलें')}
              className="inline-flex items-center gap-1.5 min-h-[44px] min-w-[44px] justify-center px-3 rounded-[2px] border border-[#E5E9EF] bg-[#F5F7FA] text-[#142D4E] text-xs font-semibold cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="hidden xs:inline">{t('Menu', 'பட்டியல்', 'मेनू')}</span>
            </button>
          </div>
        </div>

        {/* Full-Width Accessible Mobile Menu Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="xl:hidden border-t border-[#E5E9EF] bg-white shadow-lg max-h-[calc(100dvh-100px)] overflow-y-auto"
          >
            <nav className="institutional-container py-4 space-y-1" aria-label="Mobile Navigation">
              {NAV_GROUPS.map((group) => {
                const groupActive = isGroupActive(group);
                if (!group.children && group.to) {
                  return (
                    <Link
                      key={group.id}
                      to={group.to}
                      className={`flex items-center justify-between min-h-[48px] px-3 text-sm font-semibold rounded-[2px] border-l-2 ${
                        groupActive
                          ? 'bg-[#F5F7FA] text-[#142D4E] border-[#55A9DC]'
                          : 'text-[#142D4E] border-transparent hover:bg-[#F5F7FA]'
                      }`}
                    >
                      <span>{t(group.label.en, group.label.ta, group.label.hi)}</span>
                    </Link>
                  );
                }
                const isExpanded = mobileAccordion === group.id;
                return (
                  <div key={group.id} className="border-b border-[#E5E9EF]/70 last:border-b-0">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setMobileAccordion((cur) => (cur === group.id ? null : group.id))}
                      className={`w-full flex items-center justify-between min-h-[48px] px-3 text-sm font-semibold text-left cursor-pointer border-l-2 ${
                        groupActive
                          ? 'bg-[#F5F7FA] text-[#142D4E] border-[#55A9DC]'
                          : 'text-[#142D4E] border-transparent hover:bg-[#F5F7FA]'
                      }`}
                    >
                      <span>{t(group.label.en, group.label.ta, group.label.hi)}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#657181] transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isExpanded && group.children && (
                      <ul className="bg-[#F5F7FA] py-1 px-2 mb-2 rounded-[2px]">
                        {group.children.map((item) => (
                          <li key={item.to}>
                            <Link
                              to={item.to}
                              className="flex items-center min-h-[44px] px-3 text-[13px] font-medium text-[#202B38] hover:text-[#142D4E]"
                            >
                              {t(item.label.en, item.label.ta, item.label.hi)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}

              <div className="pt-3 flex flex-col gap-2">
                <Link
                  to="/join"
                  className="flex items-center justify-center min-h-[48px] w-full bg-[#142D4E] text-white text-sm font-bold tracking-wider uppercase rounded-[2px] hover:bg-[#C83943] transition-colors"
                >
                  {t('JOIN AIMK — CITIZEN PARTICIPATION', 'AIMK-வில் இணையுங்கள்', 'AIMK से जुड़ें — नागरिक सहभागिता')}
                </Link>
                <div className="flex items-center justify-between px-3 py-2.5 bg-[#F5F7FA] text-xs text-[#657181] rounded-[2px]">
                  <Link to="/channels" className="font-semibold text-[#142D4E] min-h-[32px] inline-flex items-center">
                    {t('Official Channels', 'அதிகாரப்பூர்வ தளங்கள்', 'आधिकारिक चैनल')}
                  </Link>
                  <Link to="/contact" className="font-semibold text-[#142D4E] min-h-[32px] inline-flex items-center">
                    {t('Secretariat Contact', 'செயலகத் தொடர்பு', 'सचिवालय संपर्क')}
                  </Link>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
