import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, ShieldCheck, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PARTY_IDENTITY } from '../data/partyData';

type PolicyDocType = 'privacy' | 'terms' | 'accessibility' | null;

export const SiteFooter: React.FC = () => {
  const { t } = useLanguage();
  const [activeDoc, setActiveDoc] = useState<PolicyDocType>(null);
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
        <div className="institutional-container py-12 lg:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Party Identity Column */}
            <div className="lg:col-span-4 space-y-4">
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
              <div className="inline-flex items-center gap-2 text-xs text-[#55A9DC] font-medium pt-1">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>{t('Official National Portal • aimk.in', 'அதிகாரப்பூர்வ தேசியத் தளம் • aimk.in')}</span>
              </div>
            </div>

            {/* Party Links */}
            <nav className="lg:col-span-2" aria-label="Footer Party Navigation">
              <h2 className="text-xs font-bold uppercase tracking-widest text-white pb-2 mb-3 border-b border-white/15">
                {t('Party', 'கட்சி')}
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li>
                  <Link to="/about" className="text-slate-300 hover:text-white transition-colors">
                    {t('About AIMK', 'கட்சியைப் பற்றி')}
                  </Link>
                </li>
                <li>
                  <Link to="/vision" className="text-slate-300 hover:text-white transition-colors">
                    {t('Vision & Mission', 'நோக்கம் & இலக்கு')}
                  </Link>
                </li>
                <li>
                  <Link to="/leadership" className="text-slate-300 hover:text-white transition-colors">
                    {t('Party Leadership', 'கட்சித் தலைமை')}
                  </Link>
                </li>
                <li>
                  <Link to="/about#flag-emblem" className="text-slate-300 hover:text-white transition-colors">
                    {t('Flag & Emblem', 'கொடி & சின்னம்')}
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Organisation Links */}
            <nav className="lg:col-span-2" aria-label="Footer Organisation Navigation">
              <h2 className="text-xs font-bold uppercase tracking-widest text-white pb-2 mb-3 border-b border-white/15">
                {t('Organisation', 'அமைப்பு')}
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li>
                  <Link to="/organisation" className="text-slate-300 hover:text-white transition-colors">
                    {t('National Organisation', 'தேசிய அமைப்பு')}
                  </Link>
                </li>
                <li>
                  <Link to="/committees" className="text-slate-300 hover:text-white transition-colors">
                    {t('Committees Directory', 'குழுக்கள் பதிவேடு')}
                  </Link>
                </li>
                <li>
                  <Link to="/leadership#wings" className="text-slate-300 hover:text-white transition-colors">
                    {t('National Wings', 'தேசிய அணிகள்')}
                  </Link>
                </li>
                <li>
                  <Link to="/policies" className="text-slate-300 hover:text-white transition-colors">
                    {t('Six Policy Pillars', 'ஆறு கொள்கைத் தூண்கள்')}
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Information Links */}
            <nav className="lg:col-span-2" aria-label="Footer Information Navigation">
              <h2 className="text-xs font-bold uppercase tracking-widest text-white pb-2 mb-3 border-b border-white/15">
                {t('Information', 'தகவல்கள்')}
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li>
                  <Link to="/news" className="text-slate-300 hover:text-white transition-colors">
                    {t('News', 'செய்திகள்')}
                  </Link>
                </li>
                <li>
                  <Link to="/press-releases" className="text-slate-300 hover:text-white transition-colors">
                    {t('Press Releases', 'செய்தி அறிக்கைகள்')}
                  </Link>
                </li>
                <li>
                  <Link to="/events" className="text-slate-300 hover:text-white transition-colors">
                    {t('Events', 'நிகழ்வுகள்')}
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="text-slate-300 hover:text-white transition-colors">
                    {t('Media Gallery', 'ஊடகத் தொகுப்பு')}
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Contact Links */}
            <div className="lg:col-span-2">
              <h2 className="text-xs font-bold uppercase tracking-widest text-white pb-2 mb-3 border-b border-white/15">
                {t('Contact', 'தொடர்பு')}
              </h2>
              <div className="space-y-2.5 text-xs sm:text-sm">
                <p className="flex items-start gap-2 text-slate-300">
                  <MapPin className="h-4 w-4 text-[#55A9DC] shrink-0 mt-0.5" />
                  <span>
                    {t('National Secretariat:', 'மத்திய செயலகம்:')}{' '}
                    <strong className="text-white font-medium">
                      {t(PARTY_IDENTITY.secretariatLocation.en, PARTY_IDENTITY.secretariatLocation.ta)}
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
                  <Link to="/channels" className="text-[#55A9DC] hover:text-white font-medium">
                    {t('Social Media & Channels →', 'சமூகத் தளங்கள் →')}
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
              <span>{t('Official All-India National Political Party Portal', 'அகில இந்திய தேசிய அரசியல் கட்சி அதிகாரப்பூர்வத் தளம்')}</span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openNotice('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {t('Privacy Policy', 'தனியுரிமைக் கொள்கை')}
              </button>
              <button
                type="button"
                onClick={() => openNotice('terms')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {t('Terms of Use', 'பயன்பாட்டு விதிமுறைகள்')}
              </button>
              <button
                type="button"
                onClick={() => openNotice('accessibility')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {t('Accessibility', 'அணுகல்தன்மை')}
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
                {activeDoc === 'privacy' && t('Privacy Policy — Static Portal Notice', 'தனியுரிமைக் கொள்கை')}
                {activeDoc === 'terms' && t('Terms of Use', 'பயன்பாட்டு விதிமுறைகள்')}
                {activeDoc === 'accessibility' && t('Accessibility Statement', 'அணுகல்தன்மை அறிக்கை')}
              </h3>
              <button
                type="button"
                onClick={closeNotice}
                aria-label={t('Close notice', 'மூடு')}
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
                      'இந்த அதிகாரப்பூர்வ இணையதளம் (aimk.in) முழுமையாகத் தகவல் வழங்கும் நிலையான தளமாக செயல்படுகிறது. இது எந்தப் பயனர் தரவுத்தளத்தையோ தனிப்பட்ட தரவு சேகரிப்பு அமைப்பையோ இயக்கவில்லை.'
                    )}
                  </p>
                  <p className="text-[#657181]">
                    {t(
                      'Direct correspondence sent via email to secretariat@ahilaindiyarmakkalkatchi.org is handled through standard Secretariat email communications.',
                      'secretariat@ahilaindiyarmakkalkatchi.org முகவரிக்கு அனுப்பப்படும் மின்னஞ்சல்கள் மத்திய செயலகத் தொடர்பு வழியாகக் கையாளப்படுகின்றன.'
                    )}
                  </p>
                </>
              )}
              {activeDoc === 'terms' && (
                <>
                  <p>
                    {t(
                      'All official party visual assets, flag specifications, emblem imagery and policy statements published on this website belong to Ahilaindiyarmakkalkatchi (AIMK).',
                      'இந்த இணையதளத்தில் வெளியிடப்பட்டுள்ள கட்சி கொடி, சின்னம் மற்றும் கொள்கை அறிக்கைகள் அனைத்தும் அகில இந்தியர் மக்கள் கட்சிக்கு (AIMK) உரியவை.'
                    )}
                  </p>
                  <p className="text-[#657181]">
                    {t(
                      'Official party emblems and flags may not be altered, recoloured or misrepresented.',
                      'அதிகாரப்பூர்வக் கொடி மற்றும் சின்னத்தை மாற்றவோ தவறாகப் பயன்படுத்தவோ கூடாது.'
                    )}
                  </p>
                </>
              )}
              {activeDoc === 'accessibility' && (
                <>
                  <p>
                    {t(
                      'This portal is engineered to support semantic HTML landmarks, keyboard navigation, high-contrast typography, reduced-motion preferences and bilingual Tamil/English rendering across desktop and mobile devices.',
                      'இந்த இணையதளம் கீபோர்டு பயன்பாடு, தெளிவான எழுத்து வடிவம் மற்றும் தமிழ்/ஆங்கிலம் ஆகிய இரு மொழிகளிலும் எளிதாகப் படிக்கும் வகையில் வடிவமைக்கப்பட்டுள்ளது.'
                    )}
                  </p>
                </>
              )}
            </div>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={closeNotice}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#142D4E] text-white rounded-[2px] cursor-pointer"
              >
                {t('Close', 'மூடு')}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
};
