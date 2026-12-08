import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';
import { PolicyIcon } from '../components/PolicyIcon';
import { PARTY_IDENTITY, POLICY_PILLARS } from '../data/partyData';

export const VisionPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div>
      <PageHeader
        eyebrow={t('National Vision & Mission', 'தேசிய நோக்கம் & செயல் திட்டம்')}
        title={t('Our Vision for an Equitable India', 'சமத்துவ இந்தியாவிற்கான நமது தொலைநோக்கு')}
        description={t(
          'Foundational national vision, participatory grassroots mission, core civic values and the Six Policy Pillars of Ahilaindiyarmakkalkatchi.',
          'அகில இந்தியர் மக்கள் கட்சியின் அடிப்படை தேசியத் தொலைநோக்கு, அடித்தள ஜனநாயக இலக்கு மற்றும் ஆறு கொள்கைத் தூண்கள்.'
        )}
        breadcrumbCurrent={t('Vision & Mission', 'நோக்கம் & இலக்கு')}
      />

      {/* Vision & Mission Editorial Columns */}
      <section className="bg-white border-b border-[#E5E9EF]">
        <div className="institutional-container py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div className="border-t-4 border-[#142D4E] bg-[#F5F7FA] p-6 sm:p-8 rounded-[2px] space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#55A9DC]">
                {t('National Vision', 'தேசியத் தொலைநோக்கு')}
              </p>
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#142D4E]">
                {t('Integrity, Balanced Economy & Family Welfare', 'நேர்மை, சமச்சீர் பொருளாதாரம் & குடும்ப நலன்')}
              </h2>
              <p className="text-sm sm:text-base text-[#202B38] leading-relaxed">
                “{t(PARTY_IDENTITY.visionQuote.en, PARTY_IDENTITY.visionQuote.ta)}”
              </p>
            </div>

            <div className="border-t-4 border-[#55A9DC] bg-[#F5F7FA] p-6 sm:p-8 rounded-[2px] space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#142D4E]">
                {t('National Mission', 'தேசியச் செயல் திட்டம்')}
              </p>
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#142D4E]">
                {t('Participatory Democracy Through Local Institutions', 'உள்ளூர் அமைப்புகள் வழியாகப் பங்கேற்பு ஜனநாயகம்')}
              </h2>
              <p className="text-sm sm:text-base text-[#202B38] leading-relaxed">
                “{t(PARTY_IDENTITY.missionQuote.en, PARTY_IDENTITY.missionQuote.ta)}”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values & Public Service Commitments */}
      <section className="bg-[#142D4E] text-white border-b border-[#10243D]">
        <div className="institutional-container py-12">
          <div className="mb-8 space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
              {t('Core Values & Public Service', 'அடிப்படை மதிப்பீடுகள்')}
            </p>
            <h2 className="font-heading text-2xl font-extrabold">
              {t('Four Commitments Guiding Every Policy Resolution', 'ஒவ்வொரு கொள்கையையும் வழிநடத்தும் நான்கு உறுதிமொழிகள்')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                enTitle: 'Constitutional Integrity',
                taTitle: 'அரசியலமைப்பு நேர்மை',
                enDesc: 'Respecting constitutional institutions and transparent governance standards.',
                taDesc: 'அரசியலமைப்பு நிறுவனங்களையும் வெளிப்படையான ஆட்சித் தரங்களையும் மதித்தல்.',
              },
              {
                enTitle: 'Rural-Urban Balance',
                taTitle: 'கிராம-நகர சமச்சீர்',
                enDesc: 'Supporting agriculture and water security alongside modern MSME jobs.',
                taDesc: 'வேளாண்மை, நீர் பாதுகாப்போடு நவீன MSME வேலைவாய்ப்புகளையும் வளர்த்தல்.',
              },
              {
                enTitle: 'Universal Access',
                taTitle: 'அனைவருக்கும் அணுகல்',
                enDesc: 'Strengthening public schools, primary health centres and affordable diagnostics.',
                taDesc: 'அரசுப் பள்ளிகள் மற்றும் ஆரம்ப சுகாதார நிலையங்களை வலுப்படுத்துதல்.',
              },
              {
                enTitle: 'Social Dignity',
                taTitle: 'சமூக கண்ணியம்',
                enDesc: 'Advancing women’s safety, equal opportunity and senior citizen care.',
                taDesc: 'பெண்கள் பாதுகாப்பு, சம வாய்ப்பு மற்றும் மூத்த குடிமக்கள் நலனை முன்னெடுத்தல்.',
              },
            ].map((val) => (
              <div key={val.enTitle} className="bg-[#10243D] border border-white/15 p-5 rounded-[2px] space-y-2">
                <h3 className="font-heading text-base font-bold text-white">{t(val.enTitle, val.taTitle)}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{t(val.enDesc, val.taDesc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Sections for Each of the Six Policy Pillars */}
      <section className="bg-[#F5F7FA]">
        <div className="institutional-container py-12 lg:py-16 space-y-6">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
              {t('National Development Framework', 'தேசிய வளர்ச்சிக் கட்டமைப்பு')}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E]">
              {t('Six Policy Pillars in Detail', 'ஆறு கொள்கைத் தூண்கள் — விரிவான பார்வை')}
            </h2>
          </div>

          <div className="space-y-4">
            {POLICY_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="bg-white border border-[#E5E9EF] p-6 sm:p-8 rounded-[2px] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-5 space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center bg-[#142D4E] text-white rounded-[2px]">
                      <PolicyIcon iconKey={pillar.iconKey} className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-bold tracking-widest text-[#55A9DC]">
                      {t('PILLAR', 'தூண்')} {pillar.number}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-extrabold text-[#142D4E]">
                    {t(pillar.title.en, pillar.title.ta)}
                  </h3>
                  <p className="text-sm text-[#657181] leading-relaxed">
                    {t(pillar.intro.en, pillar.intro.ta)}
                  </p>
                </div>

                <div className="lg:col-span-7 space-y-3 border-t lg:border-t-0 lg:border-l border-[#E5E9EF] pt-4 lg:pt-0 lg:pl-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#142D4E]">
                    {t('Key Objectives', 'முக்கிய இலக்குகள்')}
                  </h4>
                  <ul className="space-y-2">
                    {pillar.objectives.map((obj, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[#202B38]">
                        <Check className="h-4 w-4 text-[#55A9DC] shrink-0 mt-0.5" />
                        <span>{t(obj.en, obj.ta)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <Link
                      to={`/policies#${pillar.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#142D4E] hover:text-[#55A9DC]"
                    >
                      <span>{t('Open Policy Charter', 'முழு கொள்கை சாசனம்')}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
