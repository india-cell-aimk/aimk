import React, { useState } from 'react';
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageHeader } from '../components/PageHeader';
import { PARTY_IDENTITY } from '../data/partyData';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [stateUt, setStateUt] = useState('');
  const [subject, setSubject] = useState('Citizen Inquiry');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const formattedBody = `Name: ${name || '(Not provided)'}\nState / UT: ${stateUt || '(Not provided)'}\nTopic: ${subject}\n\nMessage:\n${message || '(Please write your inquiry here)'}`;
  const mailtoHref = `mailto:${PARTY_IDENTITY.secretariatEmail}?subject=${encodeURIComponent(
    `[AIMK Portal] ${subject}`
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedBody);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow={t('National Secretariat', 'தேசிய செயலகம்')}
        title={t('Contact Ahilaindiyarmakkalkatchi (AIMK)', 'அகில இந்தியர் மக்கள் கட்சியைத் தொடர்பு கொள்க')}
        description={t(
          'Verified contact desks for citizen inquiries, press verification and organisational correspondence with the Central Secretariat.',
          'குடிமக்கள் கேள்விகள், ஊடக சரிபார்ப்பு மற்றும் மத்திய செயலகத் தொடர்புகளுக்கான அதிகாரப்பூர்வ முகவரிகள்.'
        )}
        breadcrumbCurrent={t('Contact', 'தொடர்பு')}
      />

      <section className="bg-[#F5F7FA]">
        <div className="institutional-container py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Verified Contact Directory */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-[#E5E9EF] p-6 rounded-[2px] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#142D4E]">
                <MapPin className="h-4 w-4 text-[#55A9DC]" />
                <span>{t('Central Secretariat', 'மத்திய செயலகம்')}</span>
              </div>
              <p className="text-base font-bold text-[#142D4E]">
                {t(PARTY_IDENTITY.secretariatLocation.en, PARTY_IDENTITY.secretariatLocation.ta)}
              </p>
              <p className="text-xs sm:text-sm text-[#657181]">
                {t(
                  'All-India coordination offices serving organisational and citizen correspondence.',
                  'அகில இந்திய அளவிலான அமைப்பு மற்றும் குடிமக்கள் தொடர்புகளுக்கான அலுவலகங்கள்.'
                )}
              </p>
            </div>

            <div className="bg-white border border-[#E5E9EF] p-6 rounded-[2px] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#142D4E]">
                <Mail className="h-4 w-4 text-[#55A9DC]" />
                <span>{t('Official Email Addresses', 'அதிகாரப்பூர்வ மின்னஞ்சல்கள்')}</span>
              </div>
              <div className="space-y-2 text-sm">
                <div>
                  <p className="text-xs text-[#657181]">{t('General Secretariat Desk:', 'பொதுச் செயலகம்:')}</p>
                  <a
                    href={`mailto:${PARTY_IDENTITY.secretariatEmail}`}
                    className="font-bold text-[#142D4E] hover:underline break-all"
                  >
                    {PARTY_IDENTITY.secretariatEmail}
                  </a>
                </div>
                <div>
                  <p className="text-xs text-[#657181]">{t('Press & Media Verification:', 'ஊடக சரிபார்ப்புப் பிரிவு:')}</p>
                  <a
                    href={`mailto:${PARTY_IDENTITY.pressEmail}`}
                    className="font-bold text-[#142D4E] hover:underline break-all"
                  >
                    {PARTY_IDENTITY.pressEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Honest Direct Email Composer (Static Portal) */}
          <div className="lg:col-span-7 bg-white border border-[#E5E9EF] p-6 sm:p-8 rounded-[2px] space-y-5">
            <div className="border-b border-[#E5E9EF] pb-3 space-y-1">
              <h2 className="font-heading text-xl font-bold text-[#142D4E]">
                {t('Prepare Correspondence to the Secretariat', 'செயலகத்திற்குத் தொடர்பு மடல் தயாரிக்க')}
              </h2>
              <p className="text-xs sm:text-sm text-[#657181]">
                {t(
                  'Because aimk.in is a pure static portal with no backend database, your message opens directly in your email application addressed to secretariat@ahilaindiyarmakkalkatchi.org.',
                  'இது தரவுத்தளமற்ற நிலையான இணையதளம் என்பதால், உங்கள் தகவல் நேரடியாக உங்கள் மின்னஞ்சல் செயலி மூலம் செயலகத்திற்கு அனுப்பப்படும்.'
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-[#142D4E] mb-1">
                  {t('Full Name', 'முழுப் பெயர்')}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E5E9EF] rounded-[2px] bg-[#F5F7FA] focus:bg-white"
                  placeholder={t('Your name', 'உங்கள் பெயர்')}
                />
              </div>

              <div>
                <label htmlFor="contact-state" className="block text-xs font-bold uppercase tracking-wider text-[#142D4E] mb-1">
                  {t('State / Union Territory', 'மாநிலம் / யூனியன் பிரதேசம்')}
                </label>
                <input
                  id="contact-state"
                  type="text"
                  value={stateUt}
                  onChange={(e) => setStateUt(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E5E9EF] rounded-[2px] bg-[#F5F7FA] focus:bg-white"
                  placeholder={t('e.g. Tamil Nadu, Delhi', 'உதா. தமிழ்நாடு, தில்லி')}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-bold uppercase tracking-wider text-[#142D4E] mb-1">
                {t('Inquiry Area', 'தொடர்புப் பிரிவு')}
              </label>
              <select
                id="contact-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#E5E9EF] rounded-[2px] bg-[#F5F7FA] focus:bg-white"
              >
                <option value="Citizen Inquiry">{t('Citizen Inquiry', 'குடிமக்கள் கேள்வி')}</option>
                <option value="Organisational Coordination">{t('Organisational Coordination', 'அமைப்பு ஒருங்கிணைப்பு')}</option>
                <option value="Press & Media Accreditation">{t('Press & Media Accreditation', 'ஊடகத் தொடர்பு')}</option>
                <option value="Policy Feedback">{t('Policy Feedback', 'கொள்கைக் கருத்து')}</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-msg" className="block text-xs font-bold uppercase tracking-wider text-[#142D4E] mb-1">
                {t('Message', 'செய்தி')}
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#E5E9EF] rounded-[2px] bg-[#F5F7FA] focus:bg-white"
                placeholder={t('Write your correspondence for the National Secretariat...', 'மத்திய செயலகத்திற்கான உங்கள் செய்தியை எழுதுங்கள்...')}
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#142D4E] text-white text-xs font-bold uppercase tracking-wider rounded-[2px] hover:bg-[#10243D]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{t('Open in Email App', 'மின்னஞ்சல் செயலியில் திற')}</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#142D4E] text-[#142D4E] text-xs font-bold uppercase tracking-wider rounded-[2px] hover:bg-[#F5F7FA] cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#55A9DC]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? t('Copied Text', 'நகலெடுக்கப்பட்டது') : t('Copy Formatted Inquiry', 'செய்தியை நகலெடு')}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
