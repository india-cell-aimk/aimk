import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Flag, Landmark } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';
import { FLAG_SYMBOLISM, PARTY_IDENTITY } from '../data/partyData';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div>
      <PageHeader
        eyebrow={t('About the Party', 'கட்சியைப் பற்றி')}
        title={t('Ahilaindiyarmakkalkatchi (AIMK)', 'அகில இந்தியர் மக்கள் கட்சி (AIMK)')}
        description={t(
          'An all-India national political party led by PMK Senthilkumar, committed to constitutional democracy, public morality and balanced progress across every State and Union Territory.',
          'PMK செந்தில்குமார் தலைமையில் அரசியலமைப்பு ஜனநாயகம், பொது நேர்மை மற்றும் சமச்சீர் வளர்ச்சிக்காகப் பணியாற்றும் அகில இந்திய அரசியல் கட்சி.'
        )}
        breadcrumbCurrent={t('About AIMK', 'கட்சியைப் பற்றி')}
      />

      {/* Editorial Storytelling — National Identity & Party Introduction */}
      <section className="bg-white border-b border-[#E5E9EF]">
        <div className="institutional-container py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
                {t('National Identity', 'தேசிய அடையாளம்')}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E]">
                {t(
                  'All-India People’s Organisation Grounded in Ethics and Service',
                  'அறநெறி மற்றும் பொதுச் சேவையில் வேரூன்றிய அகில இந்திய மக்கள் அமைப்பு'
                )}
              </h2>
              <p className="text-sm sm:text-base text-[#202B38] leading-relaxed">
                {t(
                  'Ahilaindiyarmakkalkatchi (AIMK) — known in Tamil as அகில இந்தியர் மக்கள் கட்சி — is organised with an all-India national perspective to unite citizens across regions around accountable public governance, social dignity and inclusive economic welfare.',
                  'அகில இந்தியர் மக்கள் கட்சி (AIMK) இந்தியாவின் அனைத்துப் பகுதிகளிலும் உள்ள குடிமக்களைப் பொறுப்பான நல்லாட்சி, சமூக கண்ணியம் மற்றும் சமச்சீர் பொருளாதார நலனுக்காக ஒன்றிணைக்கும் தேசியப் பார்வையுடன் அமைக்கப்பட்டுள்ளது.'
                )}
              </p>
              <p className="text-sm sm:text-base text-[#202B38] leading-relaxed">
                {t(
                  'Guided by Party Leader and National President PMK Senthilkumar, the party brings together families, students, farmers, workers, artisans and civic volunteers under one structured democratic framework.',
                  'கட்சித் தலைவரும் தேசியத் தலைவருமான PMK செந்தில்குமார் அவர்களின் வழிகாட்டுதலின் கீழ் குடும்பங்கள், மாணவர்கள், விவசாயிகள், தொழிலாளர்கள் மற்றும் குடிமைத் தன்னார்வலர்கள் ஒரு ஜனநாயகக் கட்டமைப்பில் ஒன்றிணைகின்றனர்.'
                )}
              </p>
            </div>

            <div className="lg:col-span-5 border border-[#E5E9EF] bg-[#F5F7FA] p-6 rounded-[2px] space-y-4">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#142D4E] border-b border-[#E5E9EF] pb-2">
                {t('Institutional Profile Summary', 'நிறுவனச் சுருக்கம்')}
              </h3>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#657181]">{t('Official Name', 'அதிகாரப்பூர்வப் பெயர்')}</dt>
                  <dd className="font-bold text-[#142D4E]">Ahilaindiyarmakkalkatchi (AIMK)</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#657181]">{t('Tamil Name', 'தமிழ்ப் பெயர்')}</dt>
                  <dd lang="ta" className="font-bold text-[#142D4E]">{PARTY_IDENTITY.tamilName}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#657181]">{t('Party Leader', 'கட்சித் தலைவர்')}</dt>
                  <dd className="font-bold text-[#142D4E]">{PARTY_IDENTITY.leaderName}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#657181]">{t('National Scope', 'செயல்பாட்டு எல்லை')}</dt>
                  <dd className="font-semibold text-[#202B38]">
                    {t('All-India National Political Party', 'அகில இந்திய தேசிய அரசியல் கட்சி')}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Party Background & Constitutional Foundation */}
      <section id="history" className="bg-[#F5F7FA] border-b border-[#E5E9EF] scroll-mt-24">
        <div className="institutional-container py-12 lg:py-16">
          <div className="max-w-3xl space-y-4 mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
              {t('Background & Foundation', 'பின்னணி & அடித்தளம்')}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E]">
              {t('From Grassroots Listening to All-India Institutional Structure', 'அடித்தள மக்கள் குரலிலிருந்து அகில இந்திய அமைப்பு வரை')}
            </h2>
            <p className="text-sm sm:text-base text-[#202B38] leading-relaxed">
              {t(
                'Ahilaindiyarmakkalkatchi was formed to bridge the gap between everyday household concerns—quality public schools, accessible clinics, irrigation water security, honest public services—and accountable legislative and policy advocacy at the state and national levels.',
                'அன்றாடக் குடும்பத் தேவைகளான தரமான அரசுப் பள்ளிகள், எளிதில் அணுகக்கூடிய மருத்துவமனைகள், நீர்ப்பாசனப் பாதுகாப்பு மற்றும் நேர்மையான அரசுச் சேவைகளை மாநில-தேசிய கொள்கை நிலைப்பாடுகளுடன் இணைப்பதே அகில இந்தியர் மக்கள் கட்சியின் அடிப்படை நோக்கமாகும்.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: Landmark,
                title: t('Constitutional Commitments', 'அரசியலமைப்பு உறுதிப்பாடுகள்'),
                body: t(
                  'Unconditional allegiance to the Constitution of India, parliamentary democracy, secular harmony, federal respect and rule of law.',
                  'இந்திய அரசியலமைப்பு, நாடாளுமன்ற ஜனநாயகம், சமய நல்லிணக்கம், கூட்டாட்சி மதிப்பு மற்றும் சட்டத்தின் ஆட்சிக்கு முழுமையான உறுதி.'
                ),
              },
              {
                icon: BookOpen,
                title: t('Ethical Philosophy', 'அறநெறித் தத்துவம்'),
                body: t(
                  'Guided by universal human ethics embodied by Thiruvalluvar and the Thirukkural—prioritising justice, fairness and civic virtue.',
                  'நீதி, நேர்மை மற்றும் குடிமை அறத்தை வலியுறுத்தும் திருவள்ளுவர் மற்றும் திருக்குறளின் உலகளாவிய அறநெறியால் வழிநடத்தப்படுகிறது.'
                ),
              },
              {
                icon: Flag,
                title: t('National Coordination', 'தேசிய ஒருங்கிணைப்பு'),
                body: t(
                  'Structured around six geographical zones and Central Secretariat desks in New Delhi & Chennai to serve citizens nationwide.',
                  'ஆறு புவியியல் மண்டலங்கள் மற்றும் புது தில்லி, சென்னை மத்திய செயலகங்கள் மூலம் நாடு முழுவதும் ஒருங்கிணைப்பைப் பேணுகிறது.'
                ),
              },
            ].map((card) => (
              <div key={card.title} className="bg-white border border-[#E5E9EF] p-6 rounded-[2px] space-y-3">
                <card.icon className="h-5 w-5 text-[#142D4E]" />
                <h3 className="font-heading text-lg font-bold text-[#142D4E]">{card.title}</h3>
                <p className="text-sm text-[#657181] leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flag & Emblem Identity */}
      <section id="flag-emblem" className="bg-white border-b border-[#E5E9EF] scroll-mt-24">
        <div className="institutional-container py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="border border-[#E5E9EF] bg-[#F5F7FA] p-5 rounded-[2px]">
                <img
                  src="/assets/party-logo.jpg"
                  alt="Ahilaindiyarmakkalkatchi Official Flag and Emblem"
                  width={1024}
                  height={753}
                  className="w-full h-auto object-contain bg-white border border-[#E5E9EF]"
                />
              </div>
              <p className="text-xs text-[#657181]">
                {t(
                  'Authentic Official Flag & Emblem of Ahilaindiyarmakkalkatchi (AIMK) displayed in original proportions.',
                  'அகில இந்தியர் மக்கள் கட்சியின் (AIMK) அசல் விகிதாச்சாரத்தில் உள்ள அதிகாரப்பூர்வக் கொடி மற்றும் சின்னம்.'
                )}
              </p>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
                {t('Flag & Thiruvalluvar Identity', 'கொடி & திருவள்ளுவர் அடையாளம்')}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#142D4E]">
                {t('Symbolism of the Official AIMK Flag', 'அதிகாரப்பூர்வ AIMK கொடியின் அடையாளப் பொருள்')}
              </h2>
              <div className="space-y-3">
                {FLAG_SYMBOLISM.map((item) => (
                  <div key={item.id} className="border border-[#E5E9EF] p-4 rounded-[2px] flex items-start gap-3.5">
                    <span
                      className="h-7 w-7 shrink-0 rounded-[2px] border border-[#E5E9EF]"
                      style={{ backgroundColor: item.colorHex }}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-heading text-sm sm:text-base font-bold text-[#142D4E]">
                        {t(item.title.en, item.title.ta)}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#657181] mt-0.5">
                        {t(item.meaning.en, item.meaning.ta)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Party Principles & Charter */}
      <section id="charter" className="bg-[#F5F7FA] scroll-mt-24">
        <div className="institutional-container py-12 lg:py-16">
          <div className="bg-white border border-[#E5E9EF] p-6 sm:p-8 lg:p-10 rounded-[2px] space-y-6">
            <div className="space-y-2 border-b border-[#E5E9EF] pb-4">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#55A9DC]">
                {t('Party Constitution & Principles', 'கட்சி சாசனம் & அடிப்படைக் கொள்கைகள்')}
              </p>
              <h2 className="font-heading text-2xl font-extrabold text-[#142D4E]">
                {t('AIMK Core Charter Commitments', 'AIMK அடிப்படைச் சாசன உறுதிமொழிகள்')}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  en: 'People-first governance that upholds constitutional rights and equal citizenship.',
                  ta: 'அரசியலமைப்பு உரிமைகளையும் சமக் குடியுரிமையையும் பாதுகாக்கும் மக்கள் முதன்மை ஆட்சி.',
                },
                {
                  en: 'Zero tolerance for institutional discrimination across region, language, caste or gender.',
                  ta: 'பிராந்தியம், மொழி, சாதி அல்லது பாலின அடிப்படையிலான பாகுபாடுகளுக்கு எதிரான உறுதியான நிலைப்பாடு.',
                },
                {
                  en: 'Balanced national development strengthening rural water security alongside MSMEs and education.',
                  ta: 'கிராமப்புற நீர் பாதுகாப்பையும் MSME, கல்வி வளர்ச்சியையும் இணைக்கும் சமச்சீர் தேசிய வளர்ச்சி.',
                },
                {
                  en: 'Transparent multi-tier organisational accountability from Local Units to the National Executive Committee.',
                  ta: 'உள்ளூர் அலகுகள் முதல் தேசிய செயற்குழு வரை வெளிப்படையான பலநிலை அமைப்புப் பொறுப்புக்கூறல்.',
                },
              ].map((pt, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-[#F5F7FA] border border-[#E5E9EF] rounded-[2px]">
                  <CheckCircle2 className="h-5 w-5 text-[#142D4E] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#202B38] leading-relaxed">{t(pt.en, pt.ta)}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/vision"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#142D4E] text-white text-xs sm:text-sm font-semibold rounded-[2px] hover:bg-[#10243D]"
              >
                <span>{t('Read Vision & Mission', 'நோக்கம் & இலக்கைப் படிக்க')}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/leadership"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#142D4E] text-[#142D4E] text-xs sm:text-sm font-semibold rounded-[2px] hover:bg-[#F5F7FA]"
              >
                <span>{t('View Party Leadership', 'கட்சித் தலைமையைக் காண')}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
