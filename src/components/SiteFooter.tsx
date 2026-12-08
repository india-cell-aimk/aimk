import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Globe, Mail, MapPin, Share2, ShieldCheck, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PARTY_IDENTITY } from '../data/partyData';

type PolicyDocType = 'privacy' | 'terms' | 'accessibility' | null;

interface FooterLinkGroup {
  id: string;
  heading: { en: string; ta: string; hi: string };
  links: Array<{ to: string; label: { en: string; ta: string; hi: string } }>;
}

const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    id: 'party',
    heading: { en: 'Party', ta: 'கட்சி', hi: 'पार्टी' },
    links: [
      { to: '/about', label: { en: 'About AIMK', ta: 'கட்சியைப் பற்றி', hi: 'AIMK परिचय' } },
      { to: '/vision', label: { en: 'Vision & Mission', ta: 'நோக்கம் & இலக்கு', hi: 'दृष्टिकोण एवं मिशन' } },
      { to: '/leadership', label: { en: 'Party Leadership', ta: 'கட்சித் தலைமை', hi: 'पार्टी नेतृत्व' } },
      { to: '/about#flag-emblem', label: { en: 'Flag & Emblem', ta: 'கொடி & சின்னம்', hi: 'ध्वज एवं प्रतीक' } },
    ],
  },
  {
    id: 'organisation',
    heading: { en: 'Organisation', ta: 'அமைப்பு', hi: 'संगठन' },
    links: [
      { to: '/organisation', label: { en: 'National Organisation', ta: 'தேசிய அமைப்பு', hi: 'राष्ट्रीय संगठन' } },
      { to: '/committees', label: { en: 'Committees Directory', ta: 'குழுக்கள் பதிவேடு', hi: 'समितियाँ निर्देशिका' } },
      { to: '/leadership#wings', label: { en: 'National Wings', ta: 'தேசிய அணிகள்', hi: 'राष्ट्रीय प्रकोष्ठ' } },
      { to: '/policies', label: { en: 'Six Policy Pillars', ta: 'ஆறு கொள்கைத் தூண்கள்', hi: 'छह नीति स्तंभ' } },
    ],
  },
  {
    id: 'information',
    heading: { en: 'Information', ta: 'தகவல்கள்', hi: 'सूचना' },
    links: [
      { to: '/news', label: { en: 'News', ta: 'செய்திகள்', hi: 'समाचार' } },
      { to: '/press-releases', label: { en: 'Press Releases', ta: 'செய்தி அறிக்கைகள்', hi: 'प्रेस विज्ञप्तियाँ' } },
      { to: '/events', label: { en: 'Events', ta: 'நிகழ்வுகள்', hi: 'कार्यक्रम' } },
      { to: '/gallery', label: { en: 'Media Gallery', ta: 'ஊடகத் தொகுப்பு', hi: 'मीडिया गैलरी' } },
    ],
  },
];

export const SiteFooter: React.FC = () => {
  const { t } = useLanguage();
  const [activeDoc, setActiveDoc] = useState<PolicyDocType>(null);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>('party');
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const openNotice = (doc: Exclude<PolicyDocType, null>) => {
    setActiveDoc(doc);
    dialogRef.current?.showModal();
  };

  const closeNotice = () => {
    dialogRef.current?.close();
    setActiveDoc(null);
  };

  return (
    <>
      <footer className="bg-[#10243D] text-slate-200 border-t-4 border-[#142D4E]">
        <div className="editorial-rule" aria-hidden="true" />
        <div className="institutional-container py-10 sm:py-12 lg:py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Party Identity Column */}
            <div className="md:col-span-2 lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="shrink-0 bg-white p-1 rounded-[2px] border border-white/20">
                  <img
                    src="/assets/party-logo.jpg"
                    alt="AIMK Official Emblem"
                    width={64}
                    height={47}
                    className="h-11 w-auto object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="min-w-0">
                  <p lang="ta" className="text-sm font-bold text-white">
                    {PARTY_IDENTITY.tamilName}
                  </p>
                  <p lang="hi" className="text-xs font-semibold text-slate-300">
                    {PARTY_IDENTITY.hindiName}
                  </p>
                  <p className="font-heading text-sm font-extrabold tracking-tight text-white brand-word-safe">
                    Ahilaindiyarmakkalkatchi (AIMK)
                  </p>
                </div>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-300 max-w-sm">
                {t(
                  'Official All-India National Political Party Portal led by National President PMK Senthilkumar, dedicated to constitutional governance, balanced regional development and public welfare.',
                  'தேசியத் தலைவர் PMK செந்தில்குமார் தலைமையிலான அகில இந்தியர் மக்கள் கட்சியின் அதிகாரப்பூர்வத் தளம். அரசியலமைப்பு ஆட்சி, சமச்சீர் வளர்ச்சி மற்றும் மக்கள் நலனுக்காக அர்ப்பணிக்கப்பட்டது.',
                  'राष्ट्रीय अध्यक्ष PMK सेंथिलकुमार के नेतृत्व में अखिल इन्दियर मक्कल कच्ची (AIMK) का आधिकारिक राष्ट्रीय पोर्टल, जो संवैधानिक शासन, संतुलित विकास और जनकल्याण के लिए समर्पित है।'
                )}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#55A9DC] font-medium">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>{t('Official National Portal • aimk.in', 'அதிகாரப்பூர்வ தேசியத் தளம் • aimk.in', 'आधिकारिक राष्ट्रीय पोर्टल • aimk.in')}</span>
                </span>
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={PARTY_IDENTITY.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="India Cell Official GitHub Portal"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/15 bg-white/5 text-slate-200 hover:bg-[#55A9DC] hover:text-[#10243D] transition-colors"
                >
                  <Globe className="h-4 w-4" />
                </a>
                <Link
                  to="/channels"
                  aria-label={t('Official Social Channels', 'அதிகாரப்பூர்வ சமூகத் தளங்கள்', 'आधिकारिक चैनल')}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/15 bg-white/5 text-slate-200 hover:bg-[#55A9DC] hover:text-[#10243D] transition-colors"
                >
                  <Share2 className="h-4 w-4" />
                </Link>
                <a
                  href={`mailto:${PARTY_IDENTITY.secretariatEmail}`}
                  aria-label="Email National Secretariat"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/15 bg-white/5 text-slate-200 hover:bg-[#55A9DC] hover:text-[#10243D] transition-colors"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Mobile Expandable Accordion Navigation Groups */}
            <div className="md:hidden border-y border-white/15 divide-y divide-white/15">
              {FOOTER_LINK_GROUPS.map((group) => {
                const isOpen = openMobileGroup === group.id;
                return (
                  <div key={group.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenMobileGroup((cur) => (cur === group.id ? null : group.id))}
                      className="w-full min-h-[48px] flex items-center justify-between text-xs font-bold uppercase tracking-widest text-white cursor-pointer"
                    >
                      <span>{t(group.heading.en, group.heading.ta, group.heading.hi)}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#55A9DC] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <ul className="pb-3 space-y-1.5 text-sm">
                        {group.links.map((link) => (
                          <li key={link.to}>
                            <Link
                              to={link.to}
                              className="inline-flex items-center min-h-[40px] text-slate-300 hover:text-white transition-colors"
                            >
                              {t(link.label.en, link.label.ta, link.label.hi)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Desktop & Tablet Multi-Column Links */}
            {FOOTER_LINK_GROUPS.map((group) => (
              <nav
                key={group.id}
                className="hidden md:block lg:col-span-2"
                aria-label={`Footer ${group.heading.en} Navigation`}
              >
                <h2 className="text-xs font-bold uppercase tracking-widest text-white pb-2 mb-3 border-b border-white/15">
                  {t(group.heading.en, group.heading.ta, group.heading.hi)}
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm">
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="text-slate-300 hover:text-white transition-colors">
                        {t(link.label.en, link.label.ta, link.label.hi)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            {/* National Secretariat Contact */}
            <div className="lg:col-span-2">
              <h2 className="text-xs font-bold uppercase tracking-widest text-white pb-2 mb-3 border-b border-white/15">
                {t('Contact', 'தொடர்பு', 'संपर्क')}
              </h2>
              <div className="space-y-3 text-xs sm:text-sm">
                <p className="flex items-start gap-2 text-slate-300">
                  <MapPin className="h-4 w-4 text-[#55A9DC] shrink-0 mt-0.5" />
                  <span>
                    {t('National Secretariat:', 'மத்திய செயலகம்:', 'राष्ट्रीय सचिवालय:')}{' '}
                    <strong className="text-white font-medium">
                      {t(
                        PARTY_IDENTITY.secretariatLocation.en,
                        PARTY_IDENTITY.secretariatLocation.ta,
                        PARTY_IDENTITY.secretariatLocation.hi
                      )}
                    </strong>
                  </span>
                </p>
                <p className="flex items-start gap-2 text-slate-300 break-all">
                  <Mail className="h-4 w-4 text-[#55A9DC] shrink-0 mt-0.5" />
                  <a
                    href={`mailto:${PARTY_IDENTITY.secretariatEmail}`}
                    className="hover:text-white underline decoration-white/25 underline-offset-2"
                  >
                    {PARTY_IDENTITY.secretariatEmail}
                  </a>
                </p>
                <p className="pt-1">
                  <Link
                    to="/channels"
                    className="inline-flex items-center min-h-[36px] text-[#55A9DC] hover:text-white font-medium"
                  >
                    {t('Social Media & Channels →', 'சமூகத் தளங்கள் →', 'सोशल मीडिया एवं चैनल →')}
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Institutional Strip */}
        <div className="bg-[#0B192C] border-t border-white/10">
          <div className="institutional-container py-4 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>© 2026 Ahilaindiyarmakkalkatchi (AIMK).</span>
              <span className="hidden sm:inline" aria-hidden="true">•</span>
              <span>
                {t(
                  'Official All-India National Political Party Portal',
                  'அகில இந்திய தேசிய அரசியல் கட்சி அதிகாரப்பூர்வத் தளம்',
                  'अखिल भारतीय राष्ट्रीय राजनीतिक दल का आधिकारिक पोर्टल'
                )}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openNotice('privacy')}
                className="min-h-[36px] inline-flex items-center hover:text-white transition-colors cursor-pointer"
              >
                {t('Privacy Policy', 'தனியுரிமைக் கொள்கை', 'गोपनीयता नीति')}
              </button>
              <button
                type="button"
                onClick={() => openNotice('terms')}
                className="min-h-[36px] inline-flex items-center hover:text-white transition-colors cursor-pointer"
              >
                {t('Terms of Use', 'பயன்பாட்டு விதிமுறைகள்', 'उपयोग की शर्तें')}
              </button>
              <button
                type="button"
                onClick={() => openNotice('accessibility')}
                className="min-h-[36px] inline-flex items-center hover:text-white transition-colors cursor-pointer"
              >
                {t('Accessibility', 'அணுகல்தன்மை', 'सुलभता')}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Native Institutional Notice Dialog */}
      <dialog
        ref={dialogRef}
        onCancel={closeNotice}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeNotice();
        }}
        className="backdrop:bg-[#10243D]/70 p-0 rounded-[2px] border border-[#E5E9EF] max-w-lg w-[calc(100%-2rem)] m-auto bg-white text-[#202B38] shadow-2xl"
      >
        {activeDoc && (
          <div className="p-6 space-y-4">
            <div className="flex items-start justify-between gap-4 border-b border-[#E5E9EF] pb-3">
              <h3 className="font-heading text-lg font-bold text-[#142D4E]">
                {activeDoc === 'privacy' && t('Privacy Policy — Static Portal Notice', 'தனியுரிமைக் கொள்கை', 'गोपनीयता नीति')}
                {activeDoc === 'terms' && t('Terms of Use', 'பயன்பாட்டு விதிமுறைகள்', 'उपयोग की शर्तें')}
                {activeDoc === 'accessibility' && t('Accessibility Statement', 'அணுகல்தன்மை அறிக்கை', 'सुलभता वक्तव्य')}
              </h3>
              <button
                type="button"
                onClick={closeNotice}
                aria-label={t('Close notice', 'மூடு', 'बंद करें')}
                className="p-1 text-[#657181] hover:text-[#142D4E] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="text-sm text-[#202B38] space-y-3 leading-relaxed">
              {activeDoc === 'privacy' && (
                <>
                  <p>
                    {t(
                      'This official portal (aimk.in) operates purely as a static informational website. It does not operate a user database, server-side tracking account system, or automated personal data collection backend.',
                      'இந்த அதிகாரப்பூர்வ இணையதளம் (aimk.in) முழுமையாகத் தகவல் வழங்கும் நிலையான தளமாக செயல்படுகிறது. இது எந்தப் பயனர் தரவுத்தளத்தையோ தனிப்பட்ட தரவு சேகரிப்பு அமைப்பையோ இயக்கவில்லை.',
                      'यह आधिकारिक पोर्टल (aimk.in) पूर्णतः एक स्थिर सूचना वेबसाइट के रूप में संचालित होता है। इसमें कोई उपयोगकर्ता डेटाबेस या स्वचालित व्यक्तिगत डेटा संग्रहण प्रणाली नहीं है।'
                    )}
                  </p>
                  <p className="text-[#657181]">
                    {t(
                      'Direct correspondence sent via email to secretariat@ahilaindiyarmakkalkatchi.org is handled through standard Secretariat email communications.',
                      'secretariat@ahilaindiyarmakkalkatchi.org முகவரிக்கு அனுப்பப்படும் மின்னஞ்சல்கள் மத்திய செயலகத் தொடர்பு வழியாகக் கையாளப்படுகின்றன.',
                      'secretariat@ahilaindiyarmakkalkatchi.org पर भेजा गया ईमेल पत्राचार मानक सचिवालय ईमेल प्रणाली के माध्यम से देखा जाता है।'
                    )}
                  </p>
                </>
              )}
              {activeDoc === 'terms' && (
                <p>
                  {t(
                    'All official party visual assets, flag specifications, emblem imagery and policy statements published on this website belong to Ahilaindiyarmakkalkatchi (AIMK) and may not be distorted or misrepresented.',
                    'இந்த இணையதளத்தில் வெளியிடப்பட்டுள்ள கட்சி கொடி, சின்னம் மற்றும் கொள்கை அறிக்கைகள் அனைத்தும் அகில இந்தியர் மக்கள் கட்சிக்கு (AIMK) உரியவை.',
                    'इस वेबसाइट पर प्रकाशित सभी आधिकारिक ध्वज विनिर्देश, प्रतीक चिह्न और नीतिगत वक्तव्य अखिल इन्दियर मक्कल कच्ची (AIMK) की संपत्ति हैं और इन्हें विकृत नहीं किया जा सकता।'
                  )}
                </p>
              )}
              {activeDoc === 'accessibility' && (
                <p>
                  {t(
                    'This portal supports semantic HTML landmarks, keyboard navigation, high-contrast typography, reduced-motion preferences and Tamil, English, and Hindi rendering across desktop and mobile devices.',
                    'இந்த இணையதளம் கீபோர்டு பயன்பாடு, தெளிவான எழுத்து வடிவம் மற்றும் தமிழ், ஆங்கிலம், இந்தி ஆகிய மொழிகளில் எளிதாகப் படிக்கும் வகையில் வடிவமைக்கப்பட்டுள்ளது.',
                    'यह पोर्टल डेस्कटॉप और मोबाइल उपकरणों पर कीबोर्ड नेविगेशन, उच्च कंट्रास्ट, रिड्यूस्ड-मोशन तथा तमिल, अंग्रेज़ी और हिन्दी पाठन के अनुकूल बनाया गया है।'
                  )}
                </p>
              )}
            </div>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={closeNotice}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#142D4E] text-white rounded-[2px] cursor-pointer"
              >
                {t('Close', 'மூடு', 'बंद करें')}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
};
