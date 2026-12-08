import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, FileText } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';
import { PolicyIcon } from '../components/PolicyIcon';
import { POLICY_PILLARS } from '../data/partyData';

export const PoliciesPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div>
      <PageHeader
        eyebrow={t('National Policy Portal', 'தேசியக் கொள்கைத் தளம்')}
        title={t('Six Pillars for an Equitable India', 'சமத்துவ இந்தியாவிற்கான ஆறு கொள்கைத் தூண்கள்')}
        description={t(
          'Structured policy priorities addressing public education, primary healthcare, agriculture and water security, MSME employment, transparent governance and social justice.',
          'பொதுக் கல்வி, ஆரம்ப சுகாதாரம், வேளாண்மை & நீர் பாதுகாப்பு, MSME வேலைவாய்ப்பு, வெளிப்படையான ஆட்சி மற்றும் சமூக நீதிக்கான விரிவான கொள்கை சாசனங்கள்.'
        )}
        breadcrumbCurrent={t('Policies', 'கொள்கைகள்')}
      />

      {/* Sticky Quick Jump Strip */}
      <div className="bg-white border-b border-[#E5E9EF]">
        <div className="institutional-container py-3 flex flex-wrap gap-2">
          {POLICY_PILLARS.map((p) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#142D4E] bg-[#F5F7FA] border border-[#E5E9EF] rounded-[2px] hover:border-[#55A9DC]"
            >
              <span className="text-[#55A9DC]">{p.number}</span>
              <span>{t(p.shortTitle.en, p.shortTitle.ta)}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Detailed Editorial Sections for Each Policy Pillar */}
      <section className="bg-[#F5F7FA]">
        <div className="institutional-container py-12 lg:py-16 space-y-8">
          {POLICY_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              id={pillar.id}
              className="bg-white border border-[#E5E9EF] rounded-[2px] overflow-hidden scroll-mt-24"
            >
              <div className="bg-[#142D4E] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="h-8 w-8 flex items-center justify-center bg-white/10 rounded-[2px]">
                    <PolicyIcon iconKey={pillar.iconKey} className="h-4 w-4 text-[#55A9DC]" />
                  </span>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#55A9DC]">
                      {t('Policy Charter', 'கொள்கை சாசனம்')} {pillar.number}
                    </span>
                    <h2 className="font-heading text-lg sm:text-xl font-extrabold text-white">
                      {t(pillar.title.en, pillar.title.ta)}
                    </h2>
                  </div>
                </div>
                <Link
                  to="/press-releases#stmt-vision-mission"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-white"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>{t('Policy Resolution Reference', 'கொள்கைத் தீர்மானக் குறிப்பு')}</span>
                </Link>
              </div>

              <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-5 space-y-4">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#657181] mb-1.5">
                      {t('Policy Introduction', 'கொள்கை அறிமுகம்')}
                    </h3>
                    <p className="text-sm sm:text-base text-[#202B38] leading-relaxed">
                      {t(pillar.intro.en, pillar.intro.ta)}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#657181] mb-2">
                      {t('Key Areas of Focus', 'முதன்மைக் கவனப் பகுதிகள்')}
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                      {pillar.focusAreas.map((area, idx) => (
                        <li
                          key={idx}
                          className="px-3 py-1 bg-[#F5F7FA] border border-[#E5E9EF] text-xs font-semibold text-[#142D4E] rounded-[2px]"
                        >
                          {t(area.en, area.ta)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-5 border-t lg:border-t-0 lg:border-l border-[#E5E9EF] pt-5 lg:pt-0 lg:pl-8">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#657181] mb-2.5">
                      {t('Objectives', 'நோக்கங்கள்')}
                    </h3>
                    <ul className="space-y-2.5">
                      {pillar.objectives.map((obj, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-[#202B38]">
                          <CheckCircle2 className="h-4 w-4 text-[#142D4E] shrink-0 mt-0.5" />
                          <span>{t(obj.en, obj.ta)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#F5F7FA] border-l-4 border-[#55A9DC] p-4 rounded-[2px] space-y-1">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#142D4E]">
                      {t('Public-Interest Commitments', 'பொதுநல உறுதிமொழி')}
                    </h3>
                    {pillar.commitments.map((c, idx) => (
                      <p key={idx} className="text-sm text-[#202B38]">
                        {t(c.en, c.ta)}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
