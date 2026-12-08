import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Info, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';
import { COMMITTEE_DIRECTORY, GEOGRAPHICAL_ZONES, ZoneInfo } from '../data/partyData';

export const CommitteesPage: React.FC = () => {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedZone, setSelectedZone] = useState<'all' | ZoneInfo['id']>('all');

  const filteredUnits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COMMITTEE_DIRECTORY.filter((unit) => {
      const zoneMatch = selectedZone === 'all' || unit.zoneId === selectedZone;
      if (!zoneMatch) return false;
      if (!q) return true;
      const haystack = [
        unit.unitName.en,
        unit.unitName.ta,
        unit.zoneName.en,
        unit.zoneName.ta,
        unit.coverageScope.en,
        unit.coverageScope.ta,
        unit.status.en,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery, selectedZone]);

  return (
    <div>
      <PageHeader
        eyebrow={t('Committees Directory', 'குழுக்கள் பதிவேடு')}
        title={t('National, State & District Committee Structure', 'தேசிய, மாநில மற்றும் மாவட்டக் குழு அமைப்பு')}
        description={t(
          'Searchable directory of Central Secretariat liaison desks and regional organisational frameworks across India’s six geographical zones.',
          'இந்தியாவின் ஆறு புவியியல் மண்டலங்களில் உள்ள மத்திய செயலகத் தொடர்பு மற்றும் பிராந்திய அமைப்புக் கட்டமைப்புகளின் தேடல் பதிவேடு.'
        )}
        breadcrumbCurrent={t('Committees Directory', 'குழுக்கள் பதிவேடு')}
      />

      {/* Three-Tier Anchor Sections */}
      <section className="bg-white border-b border-[#E5E9EF]">
        <div className="institutional-container py-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div id="states" className="border border-[#E5E9EF] bg-[#F5F7FA] p-5 rounded-[2px] scroll-mt-24 space-y-1.5">
            <span className="text-xs font-bold text-[#55A9DC]">01</span>
            <h2 className="font-heading text-base font-bold text-[#142D4E]">
              {t('State & UT Committees', 'மாநில & யூனியன் பிரதேச குழுக்கள்')}
            </h2>
            <p className="text-xs sm:text-sm text-[#657181]">
              {t(
                'Regional executive coordination aligning state civic priorities with national party charters.',
                'மாநில குடிமை முன்னுரிமைகளைத் தேசியக் கட்சி சாசனத்துடன் இணைக்கும் பிராந்திய ஒருங்கிணைப்பு.'
              )}
            </p>
          </div>
          <div id="districts" className="border border-[#E5E9EF] bg-[#F5F7FA] p-5 rounded-[2px] scroll-mt-24 space-y-1.5">
            <span className="text-xs font-bold text-[#55A9DC]">02</span>
            <h2 className="font-heading text-base font-bold text-[#142D4E]">
              {t('District Committees', 'மாவட்டக் குழுக்கள்')}
            </h2>
            <p className="text-xs sm:text-sm text-[#657181]">
              {t(
                'District coordination framework connecting local municipal, panchayat and citizen desks.',
                'உள்ளூர் நகராட்சி, ஊராட்சி மற்றும் குடிமக்கள் தொடர்புகளை இணைக்கும் மாவட்ட கட்டமைப்பு.'
              )}
            </p>
          </div>
          <div id="constituencies" className="border border-[#E5E9EF] bg-[#F5F7FA] p-5 rounded-[2px] scroll-mt-24 space-y-1.5">
            <span className="text-xs font-bold text-[#55A9DC]">03</span>
            <h2 className="font-heading text-base font-bold text-[#142D4E]">
              {t('Constituency Committees', 'தொகுதி குழுக்கள்')}
            </h2>
            <p className="text-xs sm:text-sm text-[#657181]">
              {t(
                'Parliamentary and Assembly constituency engagement architecture confirmed individually upon notification.',
                'அதிகாரப்பூர்வ அறிவிப்பின் அடிப்படையில் உறுதிப்படுத்தப்படும் மக்களவை மற்றும் சட்டமன்றத் தொகுதி அமைப்புகள்.'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filter Directory */}
      <section className="bg-[#F5F7FA]">
        <div className="institutional-container py-12 lg:py-16 space-y-6">
          <div className="bg-white border border-[#E5E9EF] border-l-4 border-l-[#55A9DC] p-4 rounded-[2px] flex items-start gap-3 text-xs sm:text-sm">
            <Info className="h-5 w-5 text-[#142D4E] shrink-0 mt-0.5" />
            <p className="text-[#202B38]">
              {t(
                'Accuracy Standard: Units marked "Verification Pending" indicate geographical coordination frameworks under the party charter, not yet formally notified as active local offices.',
                'துல்லியத் தரநிலை: "உறுதிப்படுத்தல் நிலுவையில்" எனக் குறிக்கப்பட்டவை கட்சி சாசனத்தின் கீழ் உள்ள பிராந்தியக் கட்டமைப்புகளாகும்; நேரடி அலுவலக அறிவிப்புகள் தனியாக வெளியிடப்படும்.'
              )}
            </p>
          </div>

          <div className="bg-white border border-[#E5E9EF] p-5 rounded-[2px] grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-7">
              <label htmlFor="committee-search" className="block text-xs font-bold uppercase tracking-wider text-[#142D4E] mb-1.5">
                {t('Search State, Region or Framework', 'மாநிலம் அல்லது மண்டலத்தைத் தேடுக')}
              </label>
              <div className="relative">
                <Search className="h-4 w-4 text-[#657181] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="committee-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('e.g. Tamil Nadu, Delhi, North India...', 'உதா. தமிழ்நாடு, தில்லி, தென் இந்தியா...')}
                  className="w-full pl-9 pr-3 py-2.5 text-sm border border-[#E5E9EF] rounded-[2px] bg-[#F5F7FA] focus:bg-white"
                />
              </div>
            </div>

            <div className="md:col-span-5">
              <label htmlFor="zone-filter" className="block text-xs font-bold uppercase tracking-wider text-[#142D4E] mb-1.5">
                {t('Filter by Geographical Zone', 'புவியியல் மண்டல வடிகட்டி')}
              </label>
              <select
                id="zone-filter"
                value={selectedZone}
                onChange={(e) => setSelectedZone(e.target.value as 'all' | ZoneInfo['id'])}
                className="w-full px-3 py-2.5 text-sm border border-[#E5E9EF] rounded-[2px] bg-[#F5F7FA] focus:bg-white"
              >
                <option value="all">{t('All India (All Six Zones)', 'அனைத்து மண்டலங்களும் (அகில இந்தியா)')}</option>
                {GEOGRAPHICAL_ZONES.map((z) => (
                  <option key={z.id} value={z.id}>
                    {t(z.name.en, z.name.ta)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Mobile Card Layout (No horizontal table scroll) */}
          <div className="space-y-3 md:hidden">
            {filteredUnits.length > 0 ? (
              filteredUnits.map((unit) => (
                <article key={unit.id} className="bg-white border border-[#E5E9EF] p-4 rounded-[2px] space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#55A9DC]">
                      {t(unit.zoneName.en, unit.zoneName.ta)}
                    </span>
                    <span className="inline-block px-2 py-0.5 text-[11px] font-semibold bg-[#F5F7FA] border border-[#E5E9EF] text-[#142D4E] rounded-[2px]">
                      {t(unit.status.en, unit.status.ta)}
                    </span>
                  </div>
                  <h3 className="font-heading text-base font-bold text-[#142D4E]">
                    {t(unit.unitName.en, unit.unitName.ta)}
                  </h3>
                  <p className="text-xs text-[#657181] leading-relaxed">
                    {t(unit.coverageScope.en, unit.coverageScope.ta)}
                  </p>
                  <p className="text-xs text-[#202B38] pt-1 border-t border-[#E5E9EF]">
                    <span className="text-[#657181]">{t('Coordination:', 'தொடர்பு:')} </span>
                    <span className="font-medium break-all">{t(unit.coordinationDesk.en, unit.coordinationDesk.ta)}</span>
                  </p>
                </article>
              ))
            ) : (
              <div className="bg-white border border-[#E5E9EF] p-6 text-center text-sm text-[#657181]">
                {t('No matching units found. Clear filters to view all zonal frameworks.', 'பொருத்தமான பதிவுகள் இல்லை.')}
              </div>
            )}
          </div>

          {/* Desktop & Tablet Institutional Table */}
          <div className="hidden md:block bg-white border border-[#E5E9EF] rounded-[2px] overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#142D4E] text-white text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-4 font-semibold">{t('Committee / Framework Unit', 'குழு / கட்டமைப்பு')}</th>
                  <th className="py-3.5 px-4 font-semibold">{t('Zone', 'மண்டலம்')}</th>
                  <th className="py-3.5 px-4 font-semibold">{t('Jurisdiction Scope', 'எல்லை விவரம்')}</th>
                  <th className="py-3.5 px-4 font-semibold">{t('Coordination Desk', 'தொடர்புப் பிரிவு')}</th>
                  <th className="py-3.5 px-4 font-semibold">{t('Registry Status', 'பதிவு நிலை')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E9EF] text-xs sm:text-sm">
                {filteredUnits.length > 0 ? (
                  filteredUnits.map((unit) => (
                    <tr key={unit.id} className="hover:bg-[#F5F7FA] transition-colors">
                      <td className="py-3.5 px-4 font-bold text-[#142D4E]">
                        {t(unit.unitName.en, unit.unitName.ta)}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-[#202B38]">
                        {t(unit.zoneName.en, unit.zoneName.ta)}
                      </td>
                      <td className="py-3.5 px-4 text-[#657181]">
                        {t(unit.coverageScope.en, unit.coverageScope.ta)}
                      </td>
                      <td className="py-3.5 px-4 text-[#202B38] break-all">
                        {t(unit.coordinationDesk.en, unit.coordinationDesk.ta)}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="inline-block px-2.5 py-1 text-[11px] font-semibold bg-[#F5F7FA] border border-[#E5E9EF] text-[#142D4E] rounded-[2px]">
                          {t(unit.status.en, unit.status.ta)}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-8 px-4 text-center text-[#657181]">
                      {t('No matching units found. Clear filters to view all zonal frameworks.', 'பொருத்தமான பதிவுகள் இல்லை.')}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="text-xs text-[#657181]">
              {t(
                'Interested citizens wishing to coordinate regional outreach may contact the Central Secretariat directly.',
                'பிராந்திய ஒருங்கிணைப்பில் இணைய விரும்பும் குடிமக்கள் மத்திய செயலகத்தைத் தொடர்பு கொள்ளலாம்.'
              )}
            </p>
            <Link
              to="/contact"
              className="px-4 py-2 bg-[#142D4E] text-white text-xs font-bold uppercase tracking-wider rounded-[2px] hover:bg-[#10243D]"
            >
              {t('Contact Secretariat', 'செயலகத்தைத் தொடர்பு கொள்க')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
