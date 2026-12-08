import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  ExternalLink,
  FileText,
  Globe,
  Mail,
  MapPin,
  Maximize2,
  Play,
  Share2,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  EVENT_CATEGORIES,
  FLAG_SYMBOLISM,
  GALLERY_ITEMS,
  NATIONAL_BODIES,
  NEWS_ARTICLES,
  OFFICIAL_CHANNELS,
  OFFICIAL_STATEMENTS,
  ORGANISATION_HIERARCHY,
  PARTY_IDENTITY,
  PARTY_WINGS,
  POLICY_PILLARS,
} from '../data/partyData';
import { PolicyIcon } from '../components/PolicyIcon';
import { PortraitPlaceholder } from '../components/PortraitPlaceholder';
import { IndiaZoneMap } from '../components/IndiaZoneMap';
import { ImageLightbox } from '../components/ImageLightbox';

export const HomePage: React.FC = () => {
  const { t } = useLanguage();
  const [lightboxItem, setLightboxItem] = useState<{ src: string; title: string; caption: string } | null>(null);

  const featuredNews = NEWS_ARTICLES[0];
  const supportingNews = NEWS_ARTICLES.slice(1, 4);

  return (
    <div className="bg-white text-[#202B38]">
      {/* SECTION 1: NATIONAL HERO */}
      <section className="relative bg-white border-b border-[#E5E9EF] overflow-hidden">
        {/* Subtle institutional geometric pattern inspired by India coordinates and navy/sky architectural lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-1/2 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 35%, rgba(85, 169, 220, 0.14) 0%, transparent 55%), linear-gradient(to right, rgba(20, 45, 78, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(20, 45, 78, 0.04) 1px, transparent 1px)',
            backgroundSize: '100% 100%, 48px 48px, 48px 48px',
          }}
        />

        <div className="institutional-container relative py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Hero Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 border-l-4 border-[#55A9DC] pl-3">
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#142D4E]">
                  {t(
                    'AHILAINDIYARMAKKALKATCHI | OFFICIAL NATIONAL PORTAL',
                    'அகில இந்தியர் மக்கள் கட்சி | அதிகாரப்பூர்வ தேசியத் தளம்',
                    'अखिल इन्दियर मक्कल कच्ची | आधिकारिक राष्ट्रीय पोर्टल'
                  )}
                </span>
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-[#142D4E] leading-[1.15]">
                {t(PARTY_IDENTITY.heroHeading.en, PARTY_IDENTITY.heroHeading.ta, PARTY_IDENTITY.heroHeading.hi)}
              </h1>

              <p className="text-base sm:text-lg text-[#202B38] leading-relaxed max-w-2xl">
                {t(PARTY_IDENTITY.heroDescription.en, PARTY_IDENTITY.heroDescription.ta, PARTY_IDENTITY.heroDescription.hi)}
              </p>

              <p className="text-sm sm:text-base font-bold text-[#142D4E] flex flex-wrap items-center gap-x-2 gap-y-1">
                <span lang="ta">{PARTY_IDENTITY.tamilName}</span>
                <span aria-hidden="true" className="text-[#55A9DC]">&bull;</span>
                <span lang="hi">{PARTY_IDENTITY.hindiName}</span>
                <span aria-hidden="true" className="text-[#55A9DC]">&bull;</span>
                <span>{PARTY_IDENTITY.shortName}</span>
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#142D4E] text-white text-sm font-semibold rounded-[2px] hover:bg-[#10243D] transition-colors"
                >
                  <span>{t('Explore AIMK', 'AIMK-வை அறிய', 'AIMK के बारे में जानें')}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/vision"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-[#142D4E] text-[#142D4E] text-sm font-semibold rounded-[2px] hover:bg-[#F5F7FA] transition-colors"
                >
                  <span>{t('Our Vision & Mission', 'நமது நோக்கம் & இலக்கு', 'हमारा दृष्टिकोण एवं मिशन')}</span>
                </Link>
              </div>
            </div>

            {/* Right Editorial Composition: Authentic Official Flag + Leader Designation Frame */}
            <div className="lg:col-span-5 space-y-4">
              <div className="border border-[#E5E9EF] bg-[#F5F7FA] p-4 sm:p-5 rounded-[2px] shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-[#E5E9EF] pb-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#142D4E]">
                    {t('National President & Party Symbol', 'தேசியத் தலைவர் & கட்சிச் சின்னம்')}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#55A9DC]" aria-hidden="true" />
                </div>

                {/* Official Supplied Flag Artwork */}
                <div className="bg-white border border-[#E5E9EF] p-3 rounded-[2px]">
                  <img
                    src="/assets/party-logo.jpg"
                    alt="Ahilaindiyarmakkalkatchi (AIMK) Official Flag and Emblem"
                    width={1024}
                    height={753}
                    className="w-full h-auto object-contain"
                  />
                </div>

                {/* Leadership Identity Strip */}
                <div className="bg-white border border-[#E5E9EF] p-4 rounded-[2px] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#657181]">
                      {t(PARTY_IDENTITY.leaderTitle.en, PARTY_IDENTITY.leaderTitle.ta)}
                    </p>
                    <p className="font-heading text-lg font-extrabold text-[#142D4E]">
                      {PARTY_IDENTITY.leaderName}
                    </p>
                  </div>
                  <Link
                    to="/leadership"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#142D4E] hover:text-[#55A9DC] transition-colors shrink-0"
                  >
                    <span>{t('Leadership Profile', 'தலைமை விவரம்')}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: OFFICIAL PARTY IDENTITY */}
      <section className="bg-[#F5F7FA] border-b border-[#E5E9EF]">
        <div className="institutional-container py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="bg-white border border-[#E5E9EF] p-4 rounded-[2px] shadow-xs">
                <img
                  src="/assets/party-logo.jpg"
                  alt="Official AIMK Flag displaying Sky Blue, Black, and Red bands with India map and Thiruvalluvar"
                  width={1024}
                  height={753}
                  className="w-full h-auto object-contain"
                />
                <div className="pt-3 mt-3 border-t border-[#E5E9EF] flex items-center justify-between text-xs text-[#657181]">
                  <span>{t('Official Party Flag & Emblem', 'அதிகாரப்பூர்வக் கொடி மற்றும் சின்னம்')}</span>
                  <span className="font-semibold text-[#142D4E]">AIMK</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
                {t('Official Party Identity', 'அதிகாரப்பூர்வ கட்சி அடையாளம்', 'आधिकारिक पार्टी पहचान')}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E] leading-tight">
                {t(
                  'A National Organisation. A Commitment to the People.',
                  'ஒரு தேசிய அமைப்பு. மக்களுக்கான அர்ப்பணிப்பு.',
                  'एक राष्ट्रीय संगठन। जनता के प्रति समर्पण।'
                )}
              </h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-bold text-[#142D4E]">
                <span>{PARTY_IDENTITY.englishName} (AIMK)</span>
                <span aria-hidden="true" className="text-[#55A9DC]">&bull;</span>
                <span lang="ta">{PARTY_IDENTITY.tamilName}</span>
                <span aria-hidden="true" className="text-[#55A9DC]">&bull;</span>
                <span lang="hi">{PARTY_IDENTITY.hindiName}</span>
              </div>
              <p className="text-sm sm:text-base text-[#202B38] leading-relaxed">
                {t(
                  'Ahilaindiyarmakkalkatchi is organised as an all-India political party grounded in constitutional democracy, ethical administration, and citizen-centred development from village panchayats and urban wards to national institutions.',
                  'அகில இந்தியர் மக்கள் கட்சி அரசியலமைப்பு ஜனநாயகம், நெறிமுறை நிர்வாகம் மற்றும் கிராம ஊராட்சிகள் முதல் தேசிய நிறுவனங்கள் வரை மக்கள் நலனை அடிப்படையாகக் கொண்ட அகில இந்திய அரசியல் கட்சியாகச் செயல்படுகிறது.',
                  'अखिल इन्दियर मक्कल कच्ची ग्राम पंचायतों और शहरी वार्डों से लेकर राष्ट्रीय संस्थाओं तक संवैधानिक लोकतंत्र, नैतिक प्रशासन और जन-केंद्रित विकास पर आधारित एक अखिल भारतीय राजनीतिक दल के रूप में संगठित है।'
                )}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  {
                    title: t('Constitutional Loyalty', 'அரசியலமைப்பு விசுவாசம்'),
                    text: t('Commitment to parliamentary democracy and federal harmony.', 'நாடாளுமன்ற ஜனநாயகம் மற்றும் கூட்டாட்சி நல்லிணக்கத்திற்கான உறுதி.'),
                  },
                  {
                    title: t('Ethical Governance', 'நெறிமுறை ஆட்சி'),
                    text: t('Inspired by the universal civic wisdom of Thiruvalluvar.', 'திருவள்ளுவரின் உலகளாவிய அறநெறி ஞானத்தால் வழிநடத்தப்படுகிறது.'),
                  },
                ].map((principle) => (
                  <div key={principle.title} className="bg-white border border-[#E5E9EF] p-4 rounded-[2px]">
                    <h3 className="text-sm font-bold text-[#142D4E]">{principle.title}</h3>
                    <p className="text-xs sm:text-sm text-[#657181] mt-1">{principle.text}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#142D4E] hover:text-[#55A9DC] transition-colors"
                >
                  <span>{t('Discover Our Party', 'நமது கட்சியைப் பற்றி அறிய')}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: NATIONAL PRESIDENT */}
      <section className="bg-white border-b border-[#E5E9EF]">
        <div className="institutional-container py-14 lg:py-16">
          <div className="max-w-2xl mb-8 space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
              {t('National President', 'தேசியத் தலைவர்', 'राष्ट्रीय अध्यक्ष')}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E]">
              {t('Leadership & National Direction', 'தலைமை மற்றும் தேசிய வழிகாட்டுதல்', 'नेतृत्व एवं राष्ट्रीय दिशा')}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-4">
              <PortraitPlaceholder />
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div className="border-b border-[#E5E9EF] pb-4">
                <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#142D4E]">
                  {PARTY_IDENTITY.leaderName}
                </h3>
                <p className="text-sm font-semibold text-[#55A9DC]">
                  {t(PARTY_IDENTITY.leaderTitle.en, PARTY_IDENTITY.leaderTitle.ta, PARTY_IDENTITY.leaderTitle.hi)} &bull;{' '}
                  {PARTY_IDENTITY.englishName} ({PARTY_IDENTITY.shortName})
                </p>
              </div>

              <blockquote className="border-l-4 border-[#142D4E] bg-[#F5F7FA] px-5 py-4 text-base sm:text-lg font-medium text-[#142D4E] leading-relaxed">
                “{t(PARTY_IDENTITY.leaderQuote.en, PARTY_IDENTITY.leaderQuote.ta, PARTY_IDENTITY.leaderQuote.hi)}”
              </blockquote>

              <p className="text-sm sm:text-base text-[#202B38] leading-relaxed">
                {t(
                  'As Party Leader and National President of Ahilaindiyarmakkalkatchi (AIMK), PMK Senthilkumar guides the National Executive Committee, sets all-India organisational direction, oversees policy formulation across the Six Pillars, and directs coordination with regional and constituency frameworks across States and Union Territories.',
                  'அகில இந்தியர் மக்கள் கட்சியின் (AIMK) தேசியத் தலைவராக PMK செந்தில்குமார் தேசிய செயற்குழுவை வழிநடத்தி, அகில இந்திய அமைப்புத் திசை, ஆறு கொள்கைத் தூண்கள் சார்ந்த கொள்கை உருவாக்கம் மற்றும் மாநில-யூனியன் பிரதேச ஒருங்கிணைப்புகளை மேற்பார்வையிடுகிறார்.'
                )}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
                <div className="border border-[#E5E9EF] p-3.5 rounded-[2px]">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-[#657181]">
                    {t('Jurisdiction', 'செயல்பாட்டு எல்லை')}
                  </p>
                  <p className="font-bold text-[#142D4E] mt-1">
                    {t('All-India National Organisation', 'அகில இந்திய தேசிய அமைப்பு')}
                  </p>
                </div>
                <div className="border border-[#E5E9EF] p-3.5 rounded-[2px]">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-[#657181]">
                    {t('Core Mandate', 'முதன்மைப் பொறுப்பு')}
                  </p>
                  <p className="font-bold text-[#142D4E] mt-1">
                    {t('National Executive & Policy Chair', 'தேசிய செயற்குழு & கொள்கைத் தலைமை')}
                  </p>
                </div>
                <div className="border border-[#E5E9EF] p-3.5 rounded-[2px]">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-[#657181]">
                    {t('Secretariat Desk', 'செயலகத் தொடர்பு')}
                  </p>
                  <p className="font-bold text-[#142D4E] mt-1">
                    {t(PARTY_IDENTITY.secretariatLocation.en, PARTY_IDENTITY.secretariatLocation.ta)}
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <Link
                  to="/leadership"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#142D4E] text-white text-xs sm:text-sm font-semibold rounded-[2px] hover:bg-[#10243D] transition-colors"
                >
                  <span>{t('View Full Leadership Profile', 'முழு தலைமை விவரத்தைக் காண')}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: VISION AND MISSION */}
      <section className="bg-[#142D4E] text-white border-b border-[#10243D]">
        <div className="institutional-container py-14 lg:py-16">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
              {t('Institutional Mandate', 'நிறுவன இலக்கு', 'संस्थागत लक्ष्य')}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
              {t('Our Vision for India', 'இந்தியாவிற்கான நமது தொலைநோக்கு', 'भारत के लिए हमारा दृष्टिकोण')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 border-t border-white/15 pt-8">
            <div className="space-y-3 md:pr-6 md:border-r md:border-white/15">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#55A9DC]">
                01 &bull; {t('VISION', 'தொலைநோக்கு', 'दृष्टिकोण')}
              </p>
              <p className="text-base sm:text-lg text-slate-100 leading-relaxed font-medium">
                “{t(PARTY_IDENTITY.visionQuote.en, PARTY_IDENTITY.visionQuote.ta, PARTY_IDENTITY.visionQuote.hi)}”
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#55A9DC]">
                02 &bull; {t('MISSION', 'செயல் திட்டம்', 'मिशन')}
              </p>
              <p className="text-base sm:text-lg text-slate-100 leading-relaxed font-medium">
                “{t(PARTY_IDENTITY.missionQuote.en, PARTY_IDENTITY.missionQuote.ta, PARTY_IDENTITY.missionQuote.hi)}”
              </p>
              <div className="pt-2">
                <Link
                  to="/vision"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#55A9DC] hover:text-white transition-colors"
                >
                  <span>{t('Explore Vision & Core Values', 'நோக்கம் & மதிப்பீடுகளை அறிய', 'दृष्टिकोण एवं मूल्य देखें')}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: NATIONAL POLICY FRAMEWORK */}
      <section className="bg-[#F5F7FA] border-b border-[#E5E9EF]">
        <div className="institutional-container py-14 lg:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
                {t('National Policy Framework', 'தேசியக் கொள்கைக் கட்டமைப்பு', 'राष्ट्रीय नीति रूपरेखा')}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E]">
                {t('Six Pillars for an Equitable India', 'சமத்துவ இந்தியாவிற்கான ஆறு தூண்கள்', 'समतामूलक भारत के छह स्तंभ')}
              </h2>
            </div>
            <Link
              to="/policies"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#142D4E] hover:text-[#55A9DC] transition-colors shrink-0"
            >
              <span>{t('View Full Policy Portal', 'முழு கொள்கைத் தளம்')}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E5E9EF] border border-[#E5E9EF]">
            {POLICY_PILLARS.map((pillar) => (
              <article key={pillar.id} className="bg-white p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold tracking-widest text-[#55A9DC]">
                      {pillar.number}
                    </span>
                    <div className="h-9 w-9 flex items-center justify-center border border-[#E5E9EF] bg-[#F5F7FA] text-[#142D4E] rounded-[2px]">
                      <PolicyIcon iconKey={pillar.iconKey} className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#142D4E] leading-snug">
                    {t(pillar.title.en, pillar.title.ta)}
                  </h3>
                  <p className="text-xs font-medium text-[#657181]">
                    {t(pillar.summary.en, pillar.summary.ta)}
                  </p>
                  <p className="text-sm text-[#202B38] leading-relaxed">
                    {t(pillar.intro.en, pillar.intro.ta)}
                  </p>
                </div>

                <div>
                  <Link
                    to={`/policies#${pillar.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#142D4E] hover:text-[#55A9DC] transition-colors"
                  >
                    <span>{t('Learn More', 'மேலும் அறிய')}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: NATIONAL ORGANISATION */}
      <section className="bg-white border-b border-[#E5E9EF]">
        <div className="institutional-container py-14 lg:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
                {t('National Structure', 'தேசிய கட்டமைப்பு')}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E]">
                {t('A National Organisation Across India', 'இந்தியா முழுவதும் பரவிய தேசிய அமைப்பு')}
              </h2>
              <p className="text-sm sm:text-base text-[#657181]">
                {t(
                  'Building a structured organisation that connects national leadership with state, district and constituency-level representation.',
                  'தேசியத் தலைமையை மாநில, மாவட்ட மற்றும் தொகுதி அளவிலான பிரதிநிதித்துவத்துடன் இணைக்கும் கட்டமைப்பை உருவாக்குதல்.'
                )}
              </p>
            </div>
            <Link
              to="/organisation"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#142D4E] text-white text-xs font-bold uppercase tracking-wider rounded-[2px] hover:bg-[#10243D] transition-colors shrink-0"
            >
              <span>{t('Explore National Organisation', 'தேசிய அமைப்பை அறிய')}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
            {/* Organisational Hierarchy */}
            <div className="xl:col-span-5 border border-[#E5E9EF] bg-[#F5F7FA] p-5 sm:p-6 rounded-[2px]">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#142D4E] border-b border-[#E5E9EF] pb-3 mb-4">
                {t('Six-Tier Organisational Hierarchy', 'ஆறு நிலை அமைப்பு படிநிலை')}
              </h3>
              <ol className="space-y-2.5">
                {ORGANISATION_HIERARCHY.map((step, idx) => (
                  <li key={step.level} className="relative">
                    <div className="bg-white border border-[#E5E9EF] p-3.5 rounded-[2px] flex items-start gap-3">
                      <span className="shrink-0 inline-flex items-center justify-center h-6 w-6 text-[11px] font-bold bg-[#142D4E] text-white rounded-[2px]">
                        {step.level}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#142D4E]">
                          {t(step.title.en, step.title.ta)}
                        </p>
                        <p className="text-xs text-[#657181] mt-0.5">
                          {t(step.description.en, step.description.ta)}
                        </p>
                      </div>
                    </div>
                    {idx < ORGANISATION_HIERARCHY.length - 1 && (
                      <div className="pl-6 py-0.5 text-xs font-bold text-[#55A9DC]" aria-hidden="true">
                        ↓
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </div>

            {/* Interactive India 6 Geographical Zones Map */}
            <div className="xl:col-span-7">
              <IndiaZoneMap />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: LATEST NEWS */}
      <section className="bg-[#F5F7FA] border-b border-[#E5E9EF]">
        <div className="institutional-container py-14 lg:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
                {t('News & Announcements', 'செய்திகள் & அறிவிப்புகள்')}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E]">
                {t('Latest News & Official Announcements', 'சமீபத்திய செய்திகள் & அதிகாரப்பூர்வ அறிவிப்புகள்')}
              </h2>
            </div>
            <Link
              to="/news"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#142D4E] hover:text-[#55A9DC] transition-colors"
            >
              <span>{t('View All News', 'அனைத்து செய்திகள்')}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Featured Article */}
            <article className="lg:col-span-7 bg-white border border-[#E5E9EF] rounded-[2px] flex flex-col justify-between overflow-hidden">
              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="px-2.5 py-0.5 bg-[#142D4E] text-white font-semibold rounded-[2px]">
                    {t(featuredNews.category, featuredNews.categoryTa)}
                  </span>
                  <span className="text-[#657181] font-medium">
                    {t(featuredNews.statusTag.en, featuredNews.statusTag.ta)}
                  </span>
                </div>

                {featuredNews.hasAuthenticVisual && (
                  <div className="bg-[#F5F7FA] border border-[#E5E9EF] p-4 rounded-[2px] flex justify-center">
                    <img
                      src="/assets/party-logo.jpg"
                      alt={featuredNews.headline.en}
                      className="max-h-56 w-auto object-contain"
                    />
                  </div>
                )}

                <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#142D4E] leading-snug">
                  {t(featuredNews.headline.en, featuredNews.headline.ta)}
                </h3>
                <p className="text-sm sm:text-base text-[#202B38] leading-relaxed">
                  {t(featuredNews.summary.en, featuredNews.summary.ta)}
                </p>
              </div>
              <div className="px-6 sm:px-8 py-4 bg-[#F5F7FA] border-t border-[#E5E9EF]">
                <Link
                  to={`/news?article=${featuredNews.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#142D4E] hover:text-[#55A9DC]"
                >
                  <span>{t('Read More', 'மேலும் படிக்க')}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>

            {/* Supporting 3 Articles */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {supportingNews.map((item) => (
                <article
                  key={item.slug}
                  className="bg-white border border-[#E5E9EF] p-5 rounded-[2px] flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-bold uppercase tracking-wider text-[#55A9DC]">
                        {t(item.category, item.categoryTa)}
                      </span>
                      <span className="text-[#657181]">
                        {t(item.statusTag.en, item.statusTag.ta)}
                      </span>
                    </div>
                    <h3 className="font-heading text-base font-bold text-[#142D4E] leading-snug">
                      {t(item.headline.en, item.headline.ta)}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#657181] line-clamp-2">
                      {t(item.summary.en, item.summary.ta)}
                    </p>
                  </div>
                  <Link
                    to={`/news?article=${item.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#142D4E] hover:text-[#55A9DC]"
                  >
                    <span>{t('Read More', 'மேலும் படிக்க')}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: OFFICIAL PRESS RELEASES */}
      <section className="bg-white border-b border-[#E5E9EF]">
        <div className="institutional-container py-14 lg:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
                {t('Communications Board', 'தகவல் தொடர்பு வாரியம்')}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E]">
                {t('Official Statements & Press Releases', 'அதிகாரப்பூர்வ அறிக்கைகள் & செய்தி வெளியீடுகள்')}
              </h2>
            </div>
            <Link
              to="/press-releases"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#142D4E] hover:text-[#55A9DC]"
            >
              <span>{t('Full Statements Archive', 'அனைத்து அறிக்கைகள்')}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="border border-[#E5E9EF] divide-y divide-[#E5E9EF] rounded-[2px]">
            {OFFICIAL_STATEMENTS.map((stmt) => (
              <div
                key={stmt.id}
                className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#F5F7FA] transition-colors"
              >
                <div className="space-y-1.5 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#142D4E] bg-[#F5F7FA] border border-[#E5E9EF] px-2 py-0.5 rounded-[2px]">
                      <FileText className="h-3.5 w-3.5 text-[#55A9DC]" />
                      {stmt.documentCode}
                    </span>
                    <span className="font-semibold text-[#657181]">
                      {t(stmt.dateLabel.en, stmt.dateLabel.ta)}
                    </span>
                  </div>
                  <h3 className="font-heading text-base sm:text-lg font-bold text-[#142D4E]">
                    {t(stmt.title.en, stmt.title.ta)}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#657181]">
                    {t(stmt.summary.en, stmt.summary.ta)}
                  </p>
                </div>

                <Link
                  to={`/press-releases#${stmt.id}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#142D4E] text-[#142D4E] text-xs font-bold uppercase tracking-wider rounded-[2px] hover:bg-[#142D4E] hover:text-white transition-colors shrink-0 self-start lg:self-center"
                >
                  <span>{t('Read Full Statement', 'முழு அறிக்கையைப் படிக்க')}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: EVENTS AND PUBLIC PROGRAMMES */}
      <section className="bg-[#F5F7FA] border-b border-[#E5E9EF]">
        <div className="institutional-container py-14 lg:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
                {t('National Programmes & Dialogues', 'தேசியத் திட்டங்கள் & கலந்துரையாடல்கள்')}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E]">
                {t('Public Engagement & National Activities', 'பொதுத் தொடர்பு & தேசிய செயல்பாடுகள்')}
              </h2>
            </div>
            <Link
              to="/events"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#142D4E] hover:text-[#55A9DC]"
            >
              <span>{t('Explore All Events', 'அனைத்து நிகழ்வுகள்')}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="bg-white border border-[#E5E9EF] border-l-4 border-l-[#142D4E] p-5 rounded-[2px] mb-6 flex items-start gap-3">
            <Calendar className="h-5 w-5 text-[#142D4E] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-[#202B38] space-y-1">
              <p className="font-bold text-[#142D4E]">
                {t('Central Secretariat Programme Schedule Notice', 'மத்திய செயலகத் திட்ட அட்டவணை அறிவிப்பு')}
              </p>
              <p className="text-[#657181]">
                {t(
                  'Only verified dates and venues formally notified by the Central Secretariat appear in our public calendar. All six engagement streams below reflect AIMK’s active public-programme categories.',
                  'மத்திய செயலகத்தால் அதிகாரப்பூர்வமாக அறிவிக்கப்பட்ட தேதிகள் மற்றும் இடங்கள் மட்டுமே இங்கு வெளியிடப்படும்.'
                )}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {EVENT_CATEGORIES.map((cat) => (
              <div key={cat.id} className="bg-white border border-[#E5E9EF] p-5 rounded-[2px] space-y-2">
                <h3 className="font-heading text-base font-bold text-[#142D4E]">
                  {t(cat.title.en, cat.title.ta)}
                </h3>
                <p className="text-xs sm:text-sm text-[#657181] leading-relaxed">
                  {t(cat.description.en, cat.description.ta)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: PARTY LEADERSHIP AND WINGS */}
      <section className="bg-white border-b border-[#E5E9EF]">
        <div className="institutional-container py-14 lg:py-16">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
              {t('Institutional Bodies & Wings', 'நிறுவன அமைப்புகள் & அணிகள்')}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E]">
              {t('Organisation & National Leadership', 'அமைப்பு மற்றும் தேசியத் தலைமை')}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#657181]">
                {t('National Institutional Bodies', 'தேசிய நிறுவன அமைப்புகள்')}
              </h3>
              <div className="space-y-3">
                {NATIONAL_BODIES.map((body) => (
                  <div key={body.code} className="border border-[#E5E9EF] bg-[#F5F7FA] p-4 rounded-[2px]">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-bold text-[#55A9DC]">{body.code}</span>
                      <h4 className="font-heading text-base font-bold text-[#142D4E]">
                        {t(body.title.en, body.title.ta)}
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm text-[#657181] mt-1.5">
                      {t(body.description.en, body.description.ta)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#657181]">
                {t('Specialised Party Wings', 'சிறப்புக் கட்சி அணிகள்')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PARTY_WINGS.map((wing) => (
                  <div key={wing.id} className="border border-[#E5E9EF] bg-white p-4 rounded-[2px]">
                    <h4 className="font-heading text-sm sm:text-base font-bold text-[#142D4E]">
                      {t(wing.title.en, wing.title.ta)}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#657181] mt-1.5 leading-relaxed">
                      {t(wing.description.en, wing.description.ta)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: OFFICIAL FLAG AND SYMBOLISM */}
      <section className="bg-[#F5F7FA] border-b border-[#E5E9EF]">
        <div className="institutional-container py-14 lg:py-16">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
              {t('Flag & Emblem Specification', 'கொடி & சின்ன விளக்கம்')}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E]">
              {t('The Identity of AIMK', 'AIMK-வின் அடையாளம்')}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 bg-white border border-[#E5E9EF] p-5 rounded-[2px]">
              <img
                src="/assets/party-logo.jpg"
                alt="Official AIMK Flag Specification"
                width={1024}
                height={753}
                className="w-full h-auto object-contain"
              />
            </div>

            <div className="lg:col-span-6 space-y-3">
              {FLAG_SYMBOLISM.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#E5E9EF] p-4 rounded-[2px] flex items-start gap-4"
                >
                  <span
                    className="h-8 w-8 shrink-0 rounded-[2px] border border-[#E5E9EF]"
                    style={{ backgroundColor: item.colorHex }}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-heading text-sm sm:text-base font-bold text-[#142D4E]">
                      {t(item.title.en, item.title.ta)}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#657181] mt-0.5">
                      {t(item.meaning.en, item.meaning.ta)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: PHOTO AND VIDEO GALLERY */}
      <section className="bg-white border-b border-[#E5E9EF]">
        <div className="institutional-container py-14 lg:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
                {t('Media Archive', 'ஊடகத் தொகுப்பு')}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E]">
                {t('AIMK in Public Life', 'பொது வாழ்வில் AIMK')}
              </h2>
            </div>
            <div className="flex items-center gap-4 text-sm font-bold">
              <Link to="/gallery" className="text-[#142D4E] hover:text-[#55A9DC]">
                {t('Photo Gallery →', 'புகைப்படங்கள் →')}
              </Link>
              <Link to="/videos" className="text-[#142D4E] hover:text-[#55A9DC]">
                {t('Video Gallery →', 'காணொளிகள் →')}
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Authentic Official Video */}
            <div className="border border-[#E5E9EF] bg-[#F5F7FA] rounded-[2px] overflow-hidden flex flex-col">
              <div className="aspect-[16/10] bg-[#10243D] relative">
                <video
                  controls
                  preload="metadata"
                  poster="/assets/party-logo.jpg"
                  className="w-full h-full object-contain"
                >
                  <source src="/assets/party-flag-video.mp4" type="video/mp4" />
                </video>
              </div>
              <div className="p-4 bg-white flex-1 space-y-1.5 border-t border-[#E5E9EF]">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#55A9DC]">
                  <Play className="h-3.5 w-3.5" />
                  {t('Official Video', 'அதிகாரப்பூர்வக் காணொளி')}
                </p>
                <h3 className="font-heading text-base font-bold text-[#142D4E]">
                  {t('AIMK Official Flag & Emblem Reveal', 'AIMK அதிகாரப்பூர்வக் கொடி & சின்ன அறிமுகம்')}
                </h3>
                <p className="text-xs text-[#657181]">
                  {t(
                    'Official animated reveal of the three party bands, India map and Thiruvalluvar crest.',
                    'மூன்று வண்ணப் பட்டைகள், இந்திய வரைபடம் மற்றும் திருவள்ளுவர் சின்னத்தின் அதிகாரப்பூர்வக் காணொளி.'
                  )}
                </p>
              </div>
            </div>

            {/* Authentic Official Flag Graphic with Lightbox */}
            {GALLERY_ITEMS.slice(0, 2).map((item) => (
              <div
                key={item.id}
                className="border border-[#E5E9EF] bg-white rounded-[2px] overflow-hidden flex flex-col"
              >
                {item.src ? (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem({
                        src: item.src!,
                        title: t(item.title.en, item.title.ta),
                        caption: t(item.caption.en, item.caption.ta),
                      })
                    }
                    className="aspect-[16/10] bg-[#F5F7FA] p-4 relative group cursor-pointer text-left"
                  >
                    <img
                      src={item.src}
                      alt={t(item.title.en, item.title.ta)}
                      className="w-full h-full object-contain"
                    />
                    <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 bg-[#142D4E] text-white text-[11px] font-semibold rounded-[2px] opacity-90 group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3" />
                      {t('Inspect', 'பெரிதாக்கு')}
                    </span>
                  </button>
                ) : (
                  <div className="aspect-[16/10] bg-[#F5F7FA] flex flex-col items-center justify-center p-6 text-center">
                    <ShieldCheck className="h-8 w-8 text-[#142D4E]/40 mb-2" />
                    <p className="text-xs font-semibold text-[#142D4E]">
                      {t('Reserved Media Archive Frame', 'அதிகாரப்பூர்வப் புகைப்படத் தொகுப்பு')}
                    </p>
                    <p className="text-[11px] text-[#657181] mt-1">
                      {item.placeholderNote && t(item.placeholderNote.en, item.placeholderNote.ta)}
                    </p>
                  </div>
                )}
                <div className="p-4 space-y-1.5 border-t border-[#E5E9EF]">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#55A9DC]">
                    {t(item.category, item.categoryTa)}
                  </p>
                  <h3 className="font-heading text-base font-bold text-[#142D4E]">
                    {t(item.title.en, item.title.ta)}
                  </h3>
                  <p className="text-xs text-[#657181]">
                    {t(item.caption.en, item.caption.ta)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 13: OFFICIAL DIGITAL CHANNELS */}
      <section className="bg-[#F5F7FA] border-b border-[#E5E9EF]">
        <div className="institutional-container py-12 lg:py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
                {t('Verified Digital Presence', 'சரிபார்க்கப்பட்ட டிஜிட்டல் தளம்')}
              </p>
              <h2 className="font-heading text-2xl font-extrabold text-[#142D4E]">
                {t('Stay Connected with AIMK', 'AIMK-வுடன் இணைந்திருங்கள்')}
              </h2>
            </div>
            <Link
              to="/channels"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#142D4E] hover:text-[#55A9DC]"
            >
              <span>{t('Channels Registry', 'தளப் பதிவேடு')}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {OFFICIAL_CHANNELS.map((channel) => (
              <div
                key={channel.id}
                className="bg-white border border-[#E5E9EF] p-5 rounded-[2px] flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#142D4E]">
                      {channel.platform}
                    </span>
                    <Share2 className="h-4 w-4 text-[#55A9DC]" />
                  </div>
                  <p className="font-mono text-xs font-semibold text-[#142D4E] bg-[#F5F7FA] px-2.5 py-1 rounded-[2px] inline-block">
                    {channel.handle}
                  </p>
                  <p className="text-xs text-[#657181] leading-relaxed">
                    {t(channel.description.en, channel.description.ta)}
                  </p>
                </div>

                {channel.url ? (
                  <a
                    href={channel.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#142D4E] hover:text-[#55A9DC]"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    <span>{t('Open Verified Destination', 'சரிபார்க்கப்பட்ட இணைப்பு')}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <Link
                    to="/channels"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#657181] hover:text-[#142D4E]"
                  >
                    <span>{t(channel.verifiedNote.en, channel.verifiedNote.ta)}</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 14: JOIN AIMK */}
      <section className="bg-white border-b border-[#E5E9EF]">
        <div className="institutional-container py-14">
          <div className="bg-[#142D4E] text-white p-8 sm:p-10 lg:p-12 rounded-[2px] border-t-4 border-[#55A9DC] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#55A9DC]">
                {t('Citizen Participation', 'குடிமக்கள் பங்கேற்பு')}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                {t('Be Part of a National Movement', 'தேசிய இயக்கத்தின் அங்கமாகுங்கள்')}
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {t(
                  'Explore opportunities to connect with Ahilaindiyarmakkatchi and participate in organisational and public-service activities.',
                  'அகில இந்தியர் மக்கள் கட்சியுடன் இணைந்து அமைப்பு மற்றும் பொதுச் சேவை நடவடிக்கைகளில் பங்கேற்கும் வாய்ப்புகளை அறியுங்கள்.'
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/join"
                className="px-5 py-3 bg-[#55A9DC] text-[#10243D] text-xs sm:text-sm font-bold uppercase tracking-wider rounded-[2px] hover:bg-white transition-colors"
              >
                {t('Learn About Membership', 'உறுப்பினர் தகவல்கள்')}
              </Link>
              <Link
                to="/contact"
                className="px-5 py-3 border border-white/40 text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-[2px] hover:bg-white/10 transition-colors"
              >
                {t('Contact the Secretariat', 'செயலகத்தைத் தொடர்பு கொள்க')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 15: NATIONAL SECRETARIAT */}
      <section className="bg-[#F5F7FA]">
        <div className="institutional-container py-12 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
                {t('Official Correspondence', 'அதிகாரப்பூர்வத் தொடர்பு')}
              </p>
              <h2 className="font-heading text-2xl font-extrabold text-[#142D4E]">
                {t('Contact the National Secretariat', 'தேசிய செயலகத்தைத் தொடர்பு கொள்க')}
              </h2>
              <p className="text-sm text-[#657181]">
                {t(
                  'Verified central communication desk for citizen inquiries, press verification and regional coordination.',
                  'குடிமக்கள் விண்ணப்பங்கள், ஊடக சரிபார்ப்பு மற்றும் பிராந்திய ஒருங்கிணைப்பிற்கான மத்தியத் தொடர்புப் பிரிவு.'
                )}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border border-[#E5E9EF] p-5 rounded-[2px] space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#142D4E]">
                  <MapPin className="h-4 w-4 text-[#55A9DC]" />
                  <span>{t('Central Secretariat', 'மத்திய செயலகம்')}</span>
                </div>
                <p className="text-sm font-semibold text-[#202B38]">
                  {t(PARTY_IDENTITY.secretariatLocation.en, PARTY_IDENTITY.secretariatLocation.ta)}
                </p>
                <p className="text-xs text-[#657181]">
                  {t(
                    'Coordination offices supporting all-India institutional communications.',
                    'அகில இந்திய அளவிலான நிறுவனத் தொடர்புகளை ஒருங்கிணைக்கும் அலுவலகங்கள்.'
                  )}
                </p>
              </div>

              <div className="bg-white border border-[#E5E9EF] p-5 rounded-[2px] space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#142D4E]">
                  <Mail className="h-4 w-4 text-[#C83943]" />
                  <span>{t('Official Email & Channels', 'அதிகாரப்பூர்வ மின்னஞ்சல்')}</span>
                </div>
                <p className="text-sm font-semibold text-[#142D4E] break-all">
                  <a
                    href={`mailto:${PARTY_IDENTITY.secretariatEmail}`}
                    className="hover:underline"
                  >
                    {PARTY_IDENTITY.secretariatEmail}
                  </a>
                </p>
                <p className="text-xs text-[#657181]">
                  <Link to="/contact" className="font-semibold text-[#142D4E] hover:text-[#55A9DC]">
                    {t('Open Secretariat Communication Desk →', 'செயலகத் தொடர்புப் பக்கம் →')}
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ImageLightbox
        isOpen={Boolean(lightboxItem)}
        src={lightboxItem?.src ?? null}
        title={lightboxItem?.title ?? ''}
        caption={lightboxItem?.caption ?? ''}
        onClose={() => setLightboxItem(null)}
      />
    </div>
  );
};
