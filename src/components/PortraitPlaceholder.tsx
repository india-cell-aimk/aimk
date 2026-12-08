import React from 'react';
import { Shield } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PARTY_IDENTITY } from '../data/partyData';

interface PortraitPlaceholderProps {
  compact?: boolean;
}

export const PortraitPlaceholder: React.FC<PortraitPlaceholderProps> = ({ compact = false }) => {
  const { t } = useLanguage();

  return (
    <figure className="border border-[#E5E9EF] bg-[#F5F7FA] rounded-[2px] overflow-hidden">
      <div
        className={`relative flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#FFFFFF] to-[#F5F7FA] ${
          compact ? 'px-5 py-7' : 'px-6 py-10 sm:py-12'
        }`}
      >
        {/* Subtle institutional grid frame */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#142D4E]" aria-hidden="true" />
        <div className="mb-4 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border-2 border-[#142D4E]/15 bg-white shadow-xs">
          <img
            src="/assets/party-logo.jpg"
            alt=""
            aria-hidden="true"
            className="h-12 w-auto object-contain"
          />
        </div>
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#55A9DC] mb-1">
          {t('Official Leadership Frame', 'அதிகாரப்பூர்வத் தலைமைப் பதிவு', 'आधिकारिक नेतृत्व फ्रेम')}
        </p>
        <p className="font-heading text-lg sm:text-xl font-extrabold text-[#142D4E]">
          {PARTY_IDENTITY.leaderName}
        </p>
        <p className="text-xs sm:text-sm font-medium text-[#657181] mt-0.5">
          {t(PARTY_IDENTITY.leaderTitle.en, PARTY_IDENTITY.leaderTitle.ta, PARTY_IDENTITY.leaderTitle.hi)}
        </p>
        <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#E5E9EF] rounded-[2px] text-[11px] text-[#657181]">
          <Shield className="h-3.5 w-3.5 text-[#142D4E]" />
          <span>
            {t(
              'Official High-Resolution Portrait Awaited',
              'அதிகாரப்பூர்வப் புகைப்படம் பதிவேற்றப்பட உள்ளது',
              'आधिकारिक उच्च-रिज़ॉल्यूशन चित्र प्रतीक्षित'
            )}
          </span>
        </div>
      </div>
    </figure>
  );
};
