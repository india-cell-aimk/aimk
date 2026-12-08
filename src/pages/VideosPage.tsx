import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';

export const VideosPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div>
      <PageHeader
        eyebrow={t('Video Gallery', 'காணொளித் தொகுப்பு')}
        title={t('Official Party Video Broadcasts', 'அதிகாரப்பூர்வக் கட்சி காணொளிகள்')}
        description={t(
          'Authenticated video presentations of Ahilaindiyarmakkalkatchi’s official flag reveal and digital broadcasts.',
          'அகில இந்தியர் மக்கள் கட்சியின் அதிகாரப்பூர்வக் கொடி அறிமுகம் மற்றும் காணொளி வெளியீடுகள்.'
        )}
        breadcrumbCurrent={t('Video Gallery', 'காணொளித் தொகுப்பு')}
      />

      <section className="bg-[#F5F7FA]">
        <div className="institutional-container py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 bg-white border border-[#E5E9EF] rounded-[2px] overflow-hidden">
            <div className="aspect-video bg-[#10243D]">
              <video
                controls
                preload="none"
                controlsList="nodownload"
                poster="/assets/party-logo.jpg"
                className="w-full h-full object-contain"
              >
                <source src="/assets/party-flag-video.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="p-6 space-y-2 border-t border-[#E5E9EF]">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#55A9DC]">
                <Play className="h-3.5 w-3.5" />
                <span>{t('Official Presentation', 'அதிகாரப்பூர்வ வெளியீடு')}</span>
              </div>
              <h2 className="font-heading text-xl font-extrabold text-[#142D4E]">
                {t(
                  'Ahilaindiyarmakkalkatchi (AIMK) — Official Flag & Emblem Animation Reveal',
                  'அகில இந்தியர் மக்கள் கட்சி (AIMK) — அதிகாரப்பூர்வக் கொடி மற்றும் சின்ன அறிமுகம்'
                )}
              </h2>
              <p className="text-sm text-[#657181] leading-relaxed">
                {t(
                  'Animated visual presentation highlighting the Sky Blue, Black and Red party flag bands alongside the outline map of India and Thiruvalluvar emblem.',
                  'வானநீலம், கருப்பு மற்றும் சிவப்பு வண்ணப் பட்டைகள், இந்திய வரைபடம் மற்றும் திருவள்ளுவர் சின்னத்தை விளக்கும் அதிகாரப்பூர்வக் காணொளி.'
                )}
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-4">
            <div className="bg-white border border-[#E5E9EF] p-6 rounded-[2px] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#142D4E]">
                <Film className="h-4 w-4 text-[#55A9DC]" />
                <span>{t('Upcoming Broadcasts', 'வரவிருக்கும் காணொளிகள்')}</span>
              </div>
              <p className="text-sm text-[#657181] leading-relaxed">
                {t(
                  'Official speeches by National President PMK Senthilkumar and recorded conference proceedings are published here alongside AIMK Official digital channels as released.',
                  'தேசியத் தலைவர் PMK செந்தில்குமார் அவர்களின் அதிகாரப்பூர்வ உரைகள் மற்றும் மாநாட்டுப் பதிவுகள் வெளியிடப்படும்போது இங்குச் சேர்க்கப்படும்.'
                )}
              </p>
              <Link
                to="/channels"
                className="inline-block text-xs font-bold uppercase tracking-wider text-[#142D4E] hover:text-[#55A9DC]"
              >
                {t('View Official Social Channels →', 'அதிகாரப்பூர்வ சமூகத் தளங்கள் →')}
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
