import React, { useMemo, useState } from 'react';
import { FileText, Mail, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';
import { OFFICIAL_STATEMENTS, OfficialStatement, PARTY_IDENTITY } from '../data/partyData';

export const PressReleasesPage: React.FC = () => {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | OfficialStatement['category']>('All');
  const [openStatementId, setOpenStatementId] = useState<string | null>(OFFICIAL_STATEMENTS[0].id);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OFFICIAL_STATEMENTS.filter((s) => {
      const catOk = categoryFilter === 'All' || s.category === categoryFilter;
      if (!catOk) return false;
      if (!q) return true;
      return [s.documentCode, s.title.en, s.title.ta, s.summary.en, s.summary.ta]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [searchQuery, categoryFilter]);

  return (
    <div>
      <PageHeader
        eyebrow={t('Press & Communications Archive', 'செய்தி & தொடர்பு ஆவணக் காப்பகம்')}
        title={t('Official Press Releases & Statements', 'அதிகாரப்பூர்வ செய்தி வெளியீடுகள் & அறிக்கைகள்')}
        description={t(
          'Formal archive of verified foundational statements, national policy charters and press verification guidance issued by Ahilaindiyarmakkalkatchi.',
          'அகில இந்தியர் மக்கள் கட்சியால் வெளியிடப்படும் அதிகாரப்பூர்வ அறிக்கைகள், கொள்கை சாசனங்கள் மற்றும் ஊடக சரிபார்ப்பு வழிகாட்டுதல்.'
        )}
        breadcrumbCurrent={t('Press Releases', 'செய்தி அறிக்கைகள்')}
      />

      <section id="statements" className="bg-[#F5F7FA] scroll-mt-24">
        <div className="institutional-container py-12 lg:py-16 space-y-6">
          {/* Search & Media Desk Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center bg-white border border-[#E5E9EF] p-5 rounded-[2px]">
            <div className="lg:col-span-5 relative">
              <Search className="h-4 w-4 text-[#657181] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('Search statement code or subject...', 'அறிக்கை எண் அல்லது தலைப்பைத் தேடுக...')}
                className="w-full pl-9 pr-3 py-2 text-sm border border-[#E5E9EF] rounded-[2px] bg-[#F5F7FA] focus:bg-white"
              />
            </div>

            <div className="lg:col-span-4 flex flex-wrap gap-1.5">
              {(['All', 'Leadership', 'Policy', 'Charter'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-[2px] border cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-[#142D4E] text-white border-[#142D4E]'
                      : 'bg-[#F5F7FA] text-[#202B38] border-[#E5E9EF]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="lg:col-span-3 text-xs text-[#657181] flex items-center gap-2 lg:justify-end">
              <Mail className="h-4 w-4 text-[#142D4E] shrink-0" />
              <a href={`mailto:${PARTY_IDENTITY.pressEmail}`} className="font-semibold text-[#142D4E] hover:underline break-all">
                {PARTY_IDENTITY.pressEmail}
              </a>
            </div>
          </div>

          {/* Statements Table / Readers */}
          <div className="space-y-4">
            {filtered.map((stmt) => {
              const isOpen = openStatementId === stmt.id;
              return (
                <article
                  key={stmt.id}
                  id={stmt.id}
                  className="bg-white border border-[#E5E9EF] rounded-[2px] overflow-hidden scroll-mt-24"
                >
                  <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5 text-xs">
                        <span className="inline-flex items-center gap-1 font-mono font-bold text-[#142D4E] bg-[#F5F7FA] border border-[#E5E9EF] px-2.5 py-0.5 rounded-[2px]">
                          <FileText className="h-3.5 w-3.5 text-[#55A9DC]" />
                          {stmt.documentCode}
                        </span>
                        <span className="px-2 py-0.5 bg-[#142D4E] text-white font-semibold rounded-[2px]">
                          {t(stmt.category, stmt.categoryTa)}
                        </span>
                        <span className="text-[#657181]">
                          {t(stmt.dateLabel.en, stmt.dateLabel.ta)}
                        </span>
                      </div>
                      <h2 className="font-heading text-lg sm:text-xl font-bold text-[#142D4E]">
                        {t(stmt.title.en, stmt.title.ta)}
                      </h2>
                      <p className="text-sm text-[#657181]">
                        {t(stmt.summary.en, stmt.summary.ta)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setOpenStatementId(isOpen ? null : stmt.id)}
                      aria-expanded={isOpen}
                      className="px-4 py-2 border border-[#142D4E] text-xs font-bold uppercase tracking-wider text-[#142D4E] hover:bg-[#142D4E] hover:text-white rounded-[2px] shrink-0 self-start lg:self-center cursor-pointer transition-colors"
                    >
                      {isOpen ? t('Hide Statement', 'சுருக்குக') : t('Read Full Statement', 'முழு அறிக்கையைப் படிக்க')}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-4 bg-[#F5F7FA] border-t border-[#E5E9EF] space-y-3 text-sm sm:text-base text-[#202B38] leading-relaxed">
                      {stmt.fullText.map((para, idx) => (
                        <p key={idx}>{t(para.en, para.ta)}</p>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="bg-white border border-[#E5E9EF] p-5 rounded-[2px] text-xs sm:text-sm text-[#657181]">
            <strong className="text-[#142D4E]">
              {t('Media Verification & PDF Circulars Policy:', 'ஊடக சரிபார்ப்பு & PDF அறிக்கை கொள்கை:')}
            </strong>{' '}
            {t(
              'Dated press communiques and downloadable PDF attachments appear in this archive only as officially issued by the National Communications & Media Board.',
              'தேசிய தகவல் தொடர்பு வாரியத்தால் அதிகாரப்பூர்வமாக வெளியிடப்படும் தேதியிட்ட செய்தி அறிக்கைகள் மற்றும் PDF கோப்புகள் மட்டுமே இங்குப் பதிவேற்றப்படும்.'
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
