import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';
import { IndiaZoneMap } from '../components/IndiaZoneMap';
import { GEOGRAPHICAL_ZONES, ORGANISATION_HIERARCHY } from '../data/partyData';

export const OrganisationPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div>
      <PageHeader
        eyebrow={t('National Organisation', 'தேசிய அமைப்பு')}
        title={t('Organisational Structure Across India', 'இந்தியா முழுவதும் உள்ள அமைப்பு கட்டமைப்பு')}
        description={t(
          'A transparent multi-tier framework designed to link national direction with state, district, constituency and local community units across six geographical zones.',
          'ஆறு புவியியல் மண்டலங்களில் தேசிய வழிகாட்டுதலை மாநில, மாவட்ட, தொகுதி மற்றும் உள்ளூர் அமைப்பு அலகுகளுடன் இணைக்கும் வெளிப்படையான கட்டமைப்பு.'
        )}
        breadcrumbCurrent={t('Organisation', 'அமைப்பு')}
      />

      {/* Interactive India Zone Map Section */}
      <section className="bg-white border-b border-[#E5E9EF]">
        <div className="institutional-container py-12 lg:py-16 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
              {t('Six Geographical Zones', 'ஆறு புவியியல் மண்டலங்கள்')}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E]">
              {t('All-India Zonal Framework', 'அகில இந்திய மண்டலக் கட்டமைப்பு')}
            </h2>
            <p className="text-sm text-[#657181]">
              {t(
                'Select any zone on the map or menu below to view constituent States and Union Territories alongside Secretariat coordination status.',
                'மண்டலத்தின் மாநிலங்கள் மற்றும் யூனியன் பிரதேசங்களைக் காண வரைபடத்தில் அல்லது பட்டியலில் தேர்வு செய்யவும்.'
              )}
            </p>
          </div>

          <IndiaZoneMap />
        </div>
      </section>

      {/* Organisational Hierarchy Diagram */}
      <section className="bg-[#F5F7FA] border-b border-[#E5E9EF]">
        <div className="institutional-container py-12 lg:py-16 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
                {t('Chain of Representation', 'பிரதிநிதித்துவப் படிநிலை')}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E]">
                {t('Six-Tier Institutional Architecture', 'ஆறு நிலை நிறுவனக் கட்டமைப்பு')}
              </h2>
            </div>
            <Link
              to="/committees"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#142D4E] text-white text-xs font-bold uppercase tracking-wider rounded-[2px] hover:bg-[#10243D] shrink-0"
            >
              <span>{t('Open Committees Directory', 'குழுக்கள் பதிவேட்டைத் திற')}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ORGANISATION_HIERARCHY.map((tier) => (
              <div key={tier.level} className="bg-white border border-[#E5E9EF] p-6 rounded-[2px] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-[#142D4E] text-white text-xs font-bold rounded-[2px]">
                    {t('Tier', 'நிலை')} {tier.level}
                  </span>
                  <Layers className="h-4 w-4 text-[#55A9DC]" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[#142D4E]">
                  {t(tier.title.en, tier.title.ta)}
                </h3>
                <p className="text-sm text-[#657181] leading-relaxed">
                  {t(tier.description.en, tier.description.ta)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parliamentary, Assembly & Zone Reference */}
      <section className="bg-white">
        <div className="institutional-container py-12 lg:py-16 space-y-6">
          <h2 className="font-heading text-2xl font-extrabold text-[#142D4E]">
            {t('Regional Zone Directory Overview', 'மண்டல வாரியான விவரம்')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GEOGRAPHICAL_ZONES.map((z) => (
              <div key={z.id} className="border border-[#E5E9EF] p-5 rounded-[2px] space-y-2">
                <h3 className="font-heading text-base font-bold text-[#142D4E]">
                  {t(z.name.en, z.name.ta)}
                </h3>
                <p className="text-sm text-[#202B38]">{t(z.states.en, z.states.ta)}</p>
                <p className="text-xs text-[#657181]">{t(z.coordinationNote.en, z.coordinationNote.ta)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
