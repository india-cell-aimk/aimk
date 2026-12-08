import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';
import { EVENT_CATEGORIES } from '../data/partyData';

export const EventsPage: React.FC = () => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? EVENT_CATEGORIES
      : EVENT_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <div>
      <PageHeader
        eyebrow={t('Events & Public Programmes', 'நிகழ்வுகள் & பொதுத் திட்டங்கள்')}
        title={t('Public Engagement & National Activities', 'பொதுத் தொடர்பு & தேசிய செயல்பாடுகள்')}
        description={t(
          'Programme framework spanning National Programmes, Public Dialogues, Policy Conferences, Youth Programmes, Farmers’ Meetings and Organisational Meetings.',
          'தேசியத் திட்டங்கள், மக்கள் கலந்துரையாடல்கள், கொள்கை மாநாடுகள், இளைஞர் திட்டங்கள், விவசாயிகள் கூட்டங்கள் மற்றும் அமைப்புக் கூட்டங்களின் கட்டமைப்பு.'
        )}
        breadcrumbCurrent={t('Events', 'நிகழ்வுகள்')}
      />

      {/* Upcoming & Completed Schedule Verification Sections */}
      <section className="bg-white border-b border-[#E5E9EF]">
        <div className="institutional-container py-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-[#E5E9EF] bg-[#F5F7FA] p-6 rounded-[2px] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#142D4E]">
              <Calendar className="h-4 w-4 text-[#55A9DC]" />
              <span>{t('Upcoming Programmes', 'வரவிருக்கும் திட்டங்கள்')}</span>
            </div>
            <h2 className="font-heading text-lg font-bold text-[#142D4E]">
              {t('Verified Schedule Registry', 'அதிகாரப்பூர்வ அட்டவணைப் பதிவு')}
            </h2>
            <p className="text-sm text-[#657181] leading-relaxed">
              {t(
                'No unverified public meetings or tentative programme dates are published in advance. Confirmed upcoming schedules, venues and speaker notices are posted here immediately upon Central Secretariat notification.',
                'உறுதிப்படுத்தப்படாத பொதுக்கூட்டங்கள் அல்லது உத்தேசத் தேதிகள் முன்கூட்டியே வெளியிடப்படுவதில்லை. மத்திய செயலகம் உறுதிப்படுத்தும் தேதிகள் மற்றும் இடங்கள் இங்குப் பதிவிடப்படும்.'
              )}
            </p>
          </div>

          <div className="border border-[#E5E9EF] bg-[#F5F7FA] p-6 rounded-[2px] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#142D4E]">
              <Clock className="h-4 w-4 text-[#C83943]" />
              <span>{t('Completed Programmes Archive', 'நிறைவடைந்த நிகழ்வுகள் தொகுப்பு')}</span>
            </div>
            <h2 className="font-heading text-lg font-bold text-[#142D4E]">
              {t('Authenticated Programme Records', 'அங்கீகரிக்கப்பட்ட நிகழ்வு ஆவணங்கள்')}
            </h2>
            <p className="text-sm text-[#657181] leading-relaxed">
              {t(
                'Official summaries and verified photographs from concluded public programmes are archived alongside our Official Gallery and Press Releases.',
                'நிறைவடைந்த நிகழ்வுகளின் அதிகாரப்பூர்வச் சுருக்கங்களும் புகைப்படங்களும் ஊடகத் தொகுப்பு மற்றும் செய்தி அறிக்கைகளுடன் இணைக்கப்படும்.'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Programme Streams */}
      <section className="bg-[#F5F7FA]">
        <div className="institutional-container py-12 lg:py-16 space-y-6">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-[2px] border cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#142D4E] text-white border-[#142D4E]'
                  : 'bg-white text-[#202B38] border-[#E5E9EF]'
              }`}
            >
              {t('All Programme Categories', 'அனைத்துத் திட்டப் பிரிவுகள்')}
            </button>
            {EVENT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-[2px] border cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#142D4E] text-white border-[#142D4E]'
                    : 'bg-white text-[#202B38] border-[#E5E9EF]'
                }`}
              >
                {t(cat.title.en, cat.title.ta)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleCategories.map((cat) => (
              <article key={cat.id} className="bg-white border border-[#E5E9EF] p-6 rounded-[2px] space-y-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#55A9DC]">
                  {t('Programme Category', 'திட்டப் பிரிவு')}
                </p>
                <h3 className="font-heading text-lg font-bold text-[#142D4E]">
                  {t(cat.title.en, cat.title.ta)}
                </h3>
                <p className="text-sm text-[#657181] leading-relaxed">
                  {t(cat.description.en, cat.description.ta)}
                </p>
              </article>
            ))}
          </div>

          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center px-5 py-2.5 bg-[#142D4E] text-white text-xs font-bold uppercase tracking-wider rounded-[2px] hover:bg-[#10243D]"
            >
              {t('Request Event Coordination Info', 'நிகழ்வு ஒருங்கிணைப்புத் தகவல் பெற')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
