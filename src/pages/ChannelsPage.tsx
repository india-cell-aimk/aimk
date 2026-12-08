import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, ExternalLink, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';
import { OFFICIAL_CHANNELS } from '../data/partyData';

export const ChannelsPage: React.FC = () => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const hashtags = '#Ahilaindiyarmakkalkatchi #AIMK #PMKSenthilkumar #PeopleFirstIndia';

  const copyHashtags = async () => {
    try {
      await navigator.clipboard.writeText(hashtags);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow={t('Official Digital Channels', 'அதிகாரப்பூர்வ டிஜிட்டல் தளங்கள்')}
        title={t('Verified Communications & Social Registry', 'சரிபார்க்கப்பட்ட சமூக ஊடகப் பதிவேடு')}
        description={t(
          'Verified digital communication channels and technical portals maintained by Ahilaindiyarmakkalkatchi.',
          'அகில இந்தியர் மக்கள் கட்சியால் பராமரிக்கப்படும் அதிகாரப்பூர்வ டிஜிட்டல் மற்றும் சமூக ஊடகத் தளங்கள்.'
        )}
        breadcrumbCurrent={t('Official Channels', 'அதிகாரப்பூர்வ தளங்கள்')}
      />

      <section className="bg-[#F5F7FA]">
        <div className="institutional-container py-12 lg:py-16 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {OFFICIAL_CHANNELS.map((ch) => (
              <article key={ch.id} className="bg-white border border-[#E5E9EF] p-6 rounded-[2px] flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-heading text-lg font-bold text-[#142D4E]">{ch.platform}</h2>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#55A9DC]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {t(ch.verifiedNote.en, ch.verifiedNote.ta)}
                    </span>
                  </div>
                  <p className="font-mono text-xs sm:text-sm font-semibold text-[#142D4E] bg-[#F5F7FA] px-3 py-1.5 border border-[#E5E9EF] rounded-[2px] inline-block">
                    {ch.handle}
                  </p>
                  <p className="text-sm text-[#657181] leading-relaxed">
                    {t(ch.description.en, ch.description.ta)}
                  </p>
                </div>

                {ch.url ? (
                  <a
                    href={ch.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#142D4E] hover:text-[#55A9DC]"
                  >
                    <span>{t('Visit Verified Channel', 'சரிபார்க்கப்பட்ட தளத்திற்குச் செல்ல')}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#657181] hover:text-[#142D4E]"
                  >
                    <span>{t('Verify Direct URL via Secretariat', 'செயலகம் மூலம் இணைப்பை உறுதிப்படுத்துக')}</span>
                  </Link>
                )}
              </article>
            ))}
          </div>

          <div className="bg-white border border-[#E5E9EF] p-6 rounded-[2px] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-heading text-base font-bold text-[#142D4E]">
                {t('Official Digital Tags', 'அதிகாரப்பூர்வ டிஜிட்டல் குறிச்சொற்கள்')}
              </h3>
              <p className="font-mono text-xs text-[#657181]">{hashtags}</p>
            </div>
            <button
              type="button"
              onClick={copyHashtags}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#142D4E] text-white text-xs font-bold uppercase tracking-wider rounded-[2px] cursor-pointer shrink-0"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#55A9DC]" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? t('Copied', 'நகலெடுக்கப்பட்டது') : t('Copy Official Hashtags', 'குறிச்சொற்களை நகலெடு')}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
