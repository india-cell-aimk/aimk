import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';
import { NEWS_ARTICLES, NewsArticle } from '../data/partyData';

const CATEGORIES: Array<'All' | NewsArticle['category']> = [
  'All',
  'Official Announcements',
  'Policy',
  'Organisation',
  'National Updates',
];

export const NewsPage: React.FC = () => {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeArticleSlug = searchParams.get('article');
  const initialCategory = searchParams.get('category');

  const [selectedCategory, setSelectedCategory] = useState<'All' | NewsArticle['category']>(
    CATEGORIES.includes(initialCategory as NewsArticle['category'])
      ? (initialCategory as NewsArticle['category'])
      : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');

  const activeArticle = useMemo(
    () => NEWS_ARTICLES.find((a) => a.slug === activeArticleSlug) ?? null,
    [activeArticleSlug]
  );

  const filteredNews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NEWS_ARTICLES.filter((item) => {
      const catOk = selectedCategory === 'All' || item.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return [item.headline.en, item.headline.ta, item.summary.en, item.summary.ta, item.category]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [selectedCategory, searchQuery]);

  if (activeArticle) {
    const related = NEWS_ARTICLES.filter((a) => a.slug !== activeArticle.slug);
    return (
      <div>
        <PageHeader
          eyebrow={t(activeArticle.category, activeArticle.categoryTa)}
          title={t(activeArticle.headline.en, activeArticle.headline.ta)}
          description={t(activeArticle.summary.en, activeArticle.summary.ta)}
          breadcrumbCurrent={t('Article', 'கட்டுரை')}
        />

        <section className="bg-white">
          <div className="institutional-container py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <article className="lg:col-span-8 space-y-6">
              <div className="flex items-center justify-between border-b border-[#E5E9EF] pb-3 text-xs text-[#657181]">
                <span className="font-semibold text-[#142D4E]">
                  {t(activeArticle.statusTag.en, activeArticle.statusTag.ta)}
                </span>
                <button
                  type="button"
                  onClick={() => setSearchParams({})}
                  className="inline-flex items-center gap-1.5 font-bold text-[#142D4E] hover:text-[#55A9DC] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{t('Back to All News', 'அனைத்து செய்திகளுக்குத் திரும்பு')}</span>
                </button>
              </div>

              {activeArticle.hasAuthenticVisual && (
                <div className="border border-[#E5E9EF] bg-[#F5F7FA] p-5 rounded-[2px] flex justify-center">
                  <img
                    src="/assets/party-logo.jpg"
                    alt={t(activeArticle.headline.en, activeArticle.headline.ta)}
                    className="max-h-72 w-auto object-contain"
                  />
                </div>
              )}

              <div className="space-y-4 text-base text-[#202B38] leading-relaxed">
                {activeArticle.body.map((p, idx) => (
                  <p key={idx}>{t(p.en, p.ta)}</p>
                ))}
              </div>
            </article>

            <aside className="lg:col-span-4 space-y-4">
              <div className="border border-[#E5E9EF] bg-[#F5F7FA] p-5 rounded-[2px] space-y-4">
                <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-[#142D4E] border-b border-[#E5E9EF] pb-2">
                  {t('Related Announcements', 'தொடர்புடைய அறிவிப்புகள்')}
                </h2>
                <div className="space-y-3">
                  {related.map((rel) => (
                    <div key={rel.slug} className="bg-white border border-[#E5E9EF] p-3.5 rounded-[2px] space-y-1">
                      <span className="text-[11px] font-bold uppercase text-[#55A9DC]">
                        {t(rel.category, rel.categoryTa)}
                      </span>
                      <h3 className="font-heading text-sm font-bold text-[#142D4E]">
                        {t(rel.headline.en, rel.headline.ta)}
                      </h3>
                      <Link
                        to={`/news?article=${rel.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#142D4E] hover:text-[#55A9DC] pt-1"
                      >
                        <span>{t('Read Article', 'படிக்க')}</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow={t('News & Announcements', 'செய்திகள் & அறிவிப்புகள்')}
        title={t('Latest News & Official Announcements', 'சமீபத்திய செய்திகள் & அதிகாரப்பூர்வ அறிவிப்புகள்')}
        description={t(
          'Official updates, portal releases, policy briefs and organisational notices published by Ahilaindiyarmakkalkatchi.',
          'அகில இந்தியர் மக்கள் கட்சியால் வெளியிடப்படும் அதிகாரப்பூர்வச் செய்திகள், கொள்கை அறிக்கைகள் மற்றும் அமைப்பு அறிவிப்புகள்.'
        )}
        breadcrumbCurrent={t('News', 'செய்திகள்')}
      />

      <section className="bg-[#F5F7FA]">
        <div className="institutional-container py-12 lg:py-16 space-y-8">
          {/* Filters & Search */}
          <div className="bg-white border border-[#E5E9EF] p-5 rounded-[2px] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-[2px] border cursor-pointer transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#142D4E] text-white border-[#142D4E]'
                      : 'bg-[#F5F7FA] text-[#202B38] border-[#E5E9EF] hover:border-[#55A9DC]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="h-4 w-4 text-[#657181] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('Search announcements...', 'செய்திகளைத் தேடுக...')}
                aria-label={t('Search news articles', 'செய்திகளைத் தேடுக')}
                className="w-full pl-9 pr-3 py-2 text-sm border border-[#E5E9EF] rounded-[2px] bg-[#F5F7FA] focus:bg-white"
              />
            </div>
          </div>

          {/* News Publication Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredNews.length > 0 ? (
              filteredNews.map((item) => (
                <article
                  key={item.slug}
                  className="bg-white border border-[#E5E9EF] rounded-[2px] p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="px-2.5 py-0.5 bg-[#142D4E] text-white font-semibold rounded-[2px]">
                        {t(item.category, item.categoryTa)}
                      </span>
                      <span className="text-[#657181] font-medium">
                        {t(item.statusTag.en, item.statusTag.ta)}
                      </span>
                    </div>
                    <h2 className="font-heading text-lg sm:text-xl font-bold text-[#142D4E] leading-snug">
                      {t(item.headline.en, item.headline.ta)}
                    </h2>
                    <p className="text-sm text-[#657181] leading-relaxed">
                      {t(item.summary.en, item.summary.ta)}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#E5E9EF]">
                    <Link
                      to={`/news?article=${item.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#142D4E] hover:text-[#55A9DC]"
                    >
                      <span>{t('Read Full Article', 'முழுக் கட்டுரையைப் படிக்க')}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))
            ) : (
              <div className="md:col-span-2 bg-white border border-[#E5E9EF] p-8 text-center text-sm text-[#657181]">
                {t('No matching articles found.', 'பொருத்தமான செய்திகள் இல்லை.')}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
