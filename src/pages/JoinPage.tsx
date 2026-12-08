import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';
import { PARTY_IDENTITY, PARTY_WINGS } from '../data/partyData';

export const JoinPage: React.FC = () => {
  const { t } = useLanguage();

  const mailtoJoin = `mailto:${PARTY_IDENTITY.secretariatEmail}?subject=${encodeURIComponent(
    '[AIMK] Citizen Participation & Membership Inquiry'
  )}`;

  return (
    <div>
      <PageHeader
        eyebrow={t('Join AIMK', 'AIMK-வில் இணையுங்கள்')}
        title={t('Citizen Participation & Membership Information', 'குடிமக்கள் பங்கேற்பு மற்றும் உறுப்பினர் தகவல்கள்')}
        description={t(
          'Informational guide on connecting with Ahilaindiyarmakkalkatchi (AIMK), volunteering in policy and civic initiatives, and communicating with the National Secretariat.',
          'அகில இந்தியர் மக்கள் கட்சியுடன் இணைவது, பொதுச் சேவைப் பணிகளில் பங்கேற்பது மற்றும் தேசிய செயலகத்தைத் தொடர்பு கொள்வது குறித்த வழிகாட்டி.'
        )}
        breadcrumbCurrent={t('Join AIMK', 'இணையுங்கள்')}
      />

      <section className="bg-white border-b border-[#E5E9EF]">
        <div className="institutional-container py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
              {t('Be Part of a National Movement', 'தேசிய இயக்கத்தில் பங்கேற்க')}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E]">
              {t(
                'How Citizens Connect with Ahilaindiyarmakkalkatchi',
                'குடிமக்கள் அகில இந்தியர் மக்கள் கட்சியுடன் இணையும் முறை'
              )}
            </h2>
            <p className="text-sm sm:text-base text-[#202B38] leading-relaxed">
              {t(
                'Explore opportunities to connect with Ahilaindiyarmakkalkatchi and participate in organisational and public-service activities across your State, district or constituency.',
                'உங்கள் மாநிலம், மாவட்டம் அல்லது தொகுதியில் அகில இந்தியர் மக்கள் கட்சியுடன் இணைந்து அமைப்பு மற்றும் பொதுச் சேவை நடவடிக்கைகளில் பங்கேற்பதற்கான வழிகளை அறியுங்கள்.'
              )}
            </p>

            <div className="bg-[#F5F7FA] border border-[#E5E9EF] border-l-4 border-l-[#142D4E] p-5 rounded-[2px] flex items-start gap-3">
              <Info className="h-5 w-5 text-[#142D4E] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[#202B38] space-y-1">
                <p className="font-bold text-[#142D4E]">
                  {t('Direct Secretariat Registration Policy', 'மத்திய செயலகப் பதிவு நடைமுறை')}
                </p>
                <p className="text-[#657181]">
                  {t(
                    'This official website is an informational frontend portal and does not maintain an automated online membership database. All participation inquiries are verified directly through our Central Secretariat email correspondence.',
                    'இந்த இணையதளம் நேரடி தரவுத்தளத்தைப் பயன்படுத்தாத தகவல் தளமாகும். அனைத்து உறுப்பினர் மற்றும் தன்னார்வலர் விண்ணப்பங்களும் மத்திய செயலக மின்னஞ்சல் வழியாக நேரடியாகப் பரிசீலிக்கப்படும்.'
                  )}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={mailtoJoin}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#142D4E] text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-[2px] hover:bg-[#10243D]"
              >
                <Mail className="h-4 w-4" />
                <span>{t('Email Central Secretariat', 'மத்திய செயலகத்திற்கு மின்னஞ்சல் அனுப்புக')}</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#142D4E] text-[#142D4E] text-xs sm:text-sm font-bold uppercase tracking-wider rounded-[2px] hover:bg-[#F5F7FA]"
              >
                <span>{t('Use Correspondence Composer', 'தொடர்புப் படிவத்தைப் பயன்படுத்துக')}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#657181]">
              {t('Areas of Participation Across National Wings', 'தேசிய அணிகளில் பங்கேற்புத் துறைகள்')}
            </h3>
            <div className="space-y-3">
              {PARTY_WINGS.map((w) => (
                <div key={w.id} className="border border-[#E5E9EF] bg-[#F5F7FA] p-4 rounded-[2px]">
                  <h4 className="font-heading text-sm font-bold text-[#142D4E]">
                    {t(w.title.en, w.title.ta)}
                  </h4>
                  <p className="text-xs text-[#657181] mt-1">{t(w.description.en, w.description.ta)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
