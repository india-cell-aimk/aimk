import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';
import { PortraitPlaceholder } from '../components/PortraitPlaceholder';
import { NATIONAL_BODIES, PARTY_IDENTITY, PARTY_WINGS } from '../data/partyData';

export const LeadershipPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div>
      <PageHeader
        eyebrow={t('National Leadership', 'தேசியத் தலைமை')}
        title={t('Party Leadership & Institutional Bodies', 'கட்சித் தலைமை மற்றும் நிறுவன அமைப்புகள்')}
        description={t(
          'National leadership profile of Party Leader PMK Senthilkumar alongside the permanent executive bodies and specialised wings of Ahilaindiyarmakkalkatchi.',
          'கட்சித் தலைவர் PMK செந்தில்குமார் அவர்களின் தலைமை விவரமும் அகில இந்தியர் மக்கள் கட்சியின் நிரந்தர அமைப்புகள் மற்றும் அணிகளும்.'
        )}
        breadcrumbCurrent={t('Leadership', 'தலைமை')}
      />

      {/* National President Profile */}
      <section id="president" className="bg-white border-b border-[#E5E9EF] scroll-mt-24">
        <div className="institutional-container py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-4">
              <PortraitPlaceholder />
              <div className="border border-[#E5E9EF] bg-[#F5F7FA] p-4 rounded-[2px] text-xs space-y-2">
                <p className="font-bold uppercase tracking-wider text-[#142D4E]">
                  {t('Office Details', 'அலுவலக விவரங்கள்')}
                </p>
                <p className="text-[#657181]">
                  {t('Designation:', 'பதவி:')}{' '}
                  <strong className="text-[#202B38]">{t(PARTY_IDENTITY.leaderTitle.en, PARTY_IDENTITY.leaderTitle.ta)}</strong>
                </p>
                <p className="text-[#657181]">
                  {t('Secretariat:', 'செயலகம்:')}{' '}
                  <strong className="text-[#202B38]">{t(PARTY_IDENTITY.secretariatLocation.en, PARTY_IDENTITY.secretariatLocation.ta)}</strong>
                </p>
                <a
                  href={`mailto:${PARTY_IDENTITY.secretariatEmail}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#142D4E] hover:text-[#55A9DC] pt-1"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{PARTY_IDENTITY.secretariatEmail}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="border-b border-[#E5E9EF] pb-4">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
                  {t(PARTY_IDENTITY.leaderTitle.en, PARTY_IDENTITY.leaderTitle.ta)}
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E] mt-1">
                  {PARTY_IDENTITY.leaderName}
                </h2>
              </div>

              <blockquote className="border-l-4 border-[#142D4E] bg-[#F5F7FA] p-5 text-base sm:text-lg font-medium text-[#142D4E] leading-relaxed">
                “{t(PARTY_IDENTITY.leaderQuote.en, PARTY_IDENTITY.leaderQuote.ta)}”
              </blockquote>

              <div className="space-y-4 text-sm sm:text-base text-[#202B38] leading-relaxed">
                <h3 className="font-heading text-lg font-bold text-[#142D4E]">
                  {t('Verified Biography & Organisational Responsibilities', 'தலைமைப் பொறுப்புகள் மற்றும் வழிகாட்டுதல்')}
                </h3>
                <p>
                  {t(
                    'PMK Senthilkumar serves as Party Leader and National President of Ahilaindiyarmakkalkatchi (AIMK). In this capacity, he leads the National Executive Committee, directs all-India organisational development, coordinates policy formulation across the party’s Six Pillars, and oversees public engagement across States and Union Territories.',
                    'PMK செந்தில்குமார் அகில இந்தியர் மக்கள் கட்சியின் (AIMK) கட்சித் தலைவர் மற்றும் தேசியத் தலைவராகப் பணியாற்றுகிறார். தேசிய செயற்குழுவை வழிநடத்துவது, அகில இந்திய அமைப்பு வளர்ச்சியை இயக்குவது மற்றும் ஆறு கொள்கைத் தூண்கள் சார்ந்த கொள்கை உருவாக்கத்தை மேற்பார்வையிடுவது அவரது முதன்மைப் பொறுப்புகளாகும்.'
                  )}
                </p>
                <p className="text-[#657181] text-sm">
                  {t(
                    'This official profile strictly reflects verified party designations and constitutional roles under the AIMK Charter.',
                    'இந்த அதிகாரப்பூர்வப் பக்கம் AIMK சாசனத்தின் கீழ் உறுதிப்படுத்தப்பட்ட கட்சிப் பதவிகள் மற்றும் பொறுப்புகளை மட்டுமே வழங்குகிறது.'
                  )}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/press-releases"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#142D4E] text-white text-xs sm:text-sm font-semibold rounded-[2px] hover:bg-[#10243D]"
                >
                  <span>{t('Official Statements Archive', 'அதிகாரப்பூர்வ அறிக்கைகள்')}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/organisation"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#142D4E] text-[#142D4E] text-xs sm:text-sm font-semibold rounded-[2px] hover:bg-[#F5F7FA]"
                >
                  <span>{t('National Structure', 'தேசிய கட்டமைப்பு')}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* National Executive, Secretariat & Communications Board */}
      <section id="executive" className="bg-[#F5F7FA] border-b border-[#E5E9EF] scroll-mt-24">
        <div id="bodies" className="institutional-container py-12 lg:py-16 scroll-mt-24">
          <div className="max-w-2xl mb-8 space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
              {t('Central Governance Bodies', 'மத்திய நிர்வாக அமைப்புகள்')}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E]">
              {t('National Executive Committee & Central Secretariat', 'தேசிய செயற்குழு மற்றும் மத்திய செயலகம்')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NATIONAL_BODIES.map((body) => (
              <div key={body.code} className="bg-white border border-[#E5E9EF] p-6 rounded-[2px] space-y-3">
                <span className="inline-block px-2 py-0.5 text-xs font-bold bg-[#142D4E] text-white rounded-[2px]">
                  {body.code}
                </span>
                <h3 className="font-heading text-lg font-bold text-[#142D4E]">
                  {t(body.title.en, body.title.ta)}
                </h3>
                <p className="text-sm text-[#657181] leading-relaxed">
                  {t(body.description.en, body.description.ta)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialised Party Wings */}
      <section id="wings" className="bg-white scroll-mt-24">
        <div className="institutional-container py-12 lg:py-16">
          <div className="max-w-2xl mb-8 space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
              {t('National Wings', 'தேசிய அணிகள்')}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E]">
              {t('Specialised Party Wings', 'சிறப்புக் கட்சி அணிகள்')}
            </h2>
            <p className="text-sm text-[#657181]">
              {t(
                'Sectoral wings advancing youth education, women’s empowerment, agricultural welfare and transparent digital engagement.',
                'இளைஞர் கல்வி, மகளிர் மேம்பாடு, விவசாயிகள் நலன் மற்றும் டிஜிட்டல் தொடர்பை முன்னெடுக்கும் சிறப்பு அணிகள்.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PARTY_WINGS.map((wing) => (
              <div key={wing.id} className="border border-[#E5E9EF] bg-[#F5F7FA] p-6 rounded-[2px] space-y-2">
                <h3 className="font-heading text-lg font-bold text-[#142D4E]">
                  {t(wing.title.en, wing.title.ta)}
                </h3>
                <p className="text-sm text-[#202B38] leading-relaxed">
                  {t(wing.description.en, wing.description.ta)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
