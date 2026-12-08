import React, { useState } from 'react';
import { Maximize2, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';
import { ImageLightbox } from '../components/ImageLightbox';
import { GALLERY_ITEMS, GalleryItem } from '../data/partyData';

const GALLERY_FILTERS: Array<'All' | GalleryItem['category']> = [
  'All',
  'Official Identity',
  'Leadership',
  'National Programmes',
  'Public Outreach',
];

export const GalleryPage: React.FC = () => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxItem, setLightboxItem] = useState<{ src: string; title: string; caption: string } | null>(null);

  const visibleItems =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <div>
      <PageHeader
        eyebrow={t('Photo Gallery', 'புகைப்படத் தொகுப்பு')}
        title={t('Official Party Artwork & Public Media Archive', 'அதிகாரப்பூர்வக் கட்சி காட்சிகள் & ஊடகத் தொகுப்பு')}
        description={t(
          'Verified high-resolution flag artwork and neutral editorial frames reserved for authenticated party photography.',
          'உயர்தர அதிகாரப்பூர்வக் கொடி வடிவமைப்பும் அங்கீகரிக்கப்பட்ட கட்சிப் புகைப்படங்களுக்கான நடுநிலைத் தொகுப்புப் பகுதிகளும்.'
        )}
        breadcrumbCurrent={t('Photo Gallery', 'புகைப்படத் தொகுப்பு')}
      />

      <section className="bg-[#F5F7FA]">
        <div className="institutional-container py-12 lg:py-16 space-y-8">
          <div className="flex flex-wrap gap-2">
            {GALLERY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-[2px] border cursor-pointer ${
                  filter === cat
                    ? 'bg-[#142D4E] text-white border-[#142D4E]'
                    : 'bg-white text-[#202B38] border-[#E5E9EF]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleItems.map((item) => (
              <figure key={item.id} className="bg-white border border-[#E5E9EF] rounded-[2px] overflow-hidden">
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
                    className="w-full aspect-[16/10] bg-[#F5F7FA] p-6 relative group cursor-pointer block"
                  >
                    <img
                      src={item.src}
                      alt={t(item.title.en, item.title.ta)}
                      className="w-full h-full object-contain"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#142D4E] text-white text-xs font-semibold rounded-[2px]">
                      <Maximize2 className="h-3.5 w-3.5" />
                      {t('View Lightbox', 'பெரிதாக்கிப் பார்')}
                    </span>
                  </button>
                ) : (
                  <div className="w-full aspect-[16/10] bg-[#F5F7FA] flex flex-col items-center justify-center p-8 text-center">
                    <ShieldCheck className="h-10 w-10 text-[#142D4E]/35 mb-3" />
                    <p className="text-sm font-bold text-[#142D4E]">
                      {t('Reserved Editorial Frame', 'அதிகாரப்பூர்வப் புகைப்படத் தொகுப்பு')}
                    </p>
                    <p className="text-xs text-[#657181] max-w-sm mt-1">
                      {item.placeholderNote && t(item.placeholderNote.en, item.placeholderNote.ta)}
                    </p>
                  </div>
                )}

                <figcaption className="p-5 border-t border-[#E5E9EF] space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#55A9DC]">
                    {t(item.category, item.categoryTa)}
                  </p>
                  <h2 className="font-heading text-lg font-bold text-[#142D4E]">
                    {t(item.title.en, item.title.ta)}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#657181]">
                    {t(item.caption.en, item.caption.ta)}
                  </p>
                </figcaption>
              </figure>
            ))}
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
