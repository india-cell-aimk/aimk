import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { GEOGRAPHICAL_ZONES, ZoneInfo } from '../data/partyData';

export const IndiaZoneMap: React.FC = () => {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState<ZoneInfo['id']>('south');

  const selectedZone = GEOGRAPHICAL_ZONES.find((z) => z.id === selectedId) ?? GEOGRAPHICAL_ZONES[0];

  const zoneButtonClass = (id: ZoneInfo['id']) =>
    `w-full text-left px-3.5 py-2.5 rounded-[2px] border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
      selectedId === id
        ? 'bg-[#142D4E] text-white border-[#142D4E]'
        : 'bg-white text-[#202B38] border-[#E5E9EF] hover:border-[#55A9DC] hover:bg-[#F5F7FA]'
    }`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Schematic India Zonal Visual */}
      <div className="lg:col-span-7 border border-[#E5E9EF] bg-[#F5F7FA] p-4 sm:p-6 rounded-[2px]">
        <div className="flex items-center justify-between border-b border-[#E5E9EF] pb-3 mb-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#142D4E]">
            {t('Six-Zone Coordination Framework Map', 'ஆறு மண்டல ஒருங்கிணைப்பு வரைபடம்')}
          </p>
          <span className="text-[11px] font-medium text-[#657181]">
            {t('Interactive Zonal Overview', 'மண்டலத் தேர்வு')}
          </span>
        </div>

        <svg
          viewBox="0 0 420 440"
          className="w-full max-w-[380px] mx-auto block"
          role="img"
          aria-label={t('Interactive schematic map of India across six geographical zones', 'இந்தியாவின் ஆறு புவியியல் மண்டல வரைபடம்')}
        >
          {/* North India Zone */}
          <path
            d="M150,25 L205,22 L235,55 L252,102 L222,135 L155,132 L120,108 L130,65 Z"
            fill={selectedId === 'north' ? '#142D4E' : '#FFFFFF'}
            stroke="#142D4E"
            strokeWidth="1.5"
            className="cursor-pointer transition-colors"
            onClick={() => setSelectedId('north')}
          />
          <text
            x="185"
            y="88"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={selectedId === 'north' ? '#FFFFFF' : '#142D4E'}
            className="pointer-events-none"
          >
            NORTH
          </text>

          {/* West India Zone */}
          <path
            d="M68,148 L120,108 L155,132 L155,198 L138,248 L88,236 L60,188 Z"
            fill={selectedId === 'west' ? '#142D4E' : '#FFFFFF'}
            stroke="#142D4E"
            strokeWidth="1.5"
            className="cursor-pointer transition-colors"
            onClick={() => setSelectedId('west')}
          />
          <text
            x="114"
            y="188"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={selectedId === 'west' ? '#FFFFFF' : '#142D4E'}
            className="pointer-events-none"
          >
            WEST
          </text>

          {/* Central India Zone */}
          <path
            d="M155,132 L222,135 L235,195 L208,235 L148,235 L155,198 Z"
            fill={selectedId === 'central' ? '#142D4E' : '#FFFFFF'}
            stroke="#142D4E"
            strokeWidth="1.5"
            className="cursor-pointer transition-colors"
            onClick={() => setSelectedId('central')}
          />
          <text
            x="190"
            y="188"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={selectedId === 'central' ? '#FFFFFF' : '#142D4E'}
            className="pointer-events-none"
          >
            CENTRAL
          </text>

          {/* East India Zone */}
          <path
            d="M222,135 L292,132 L305,176 L278,225 L228,232 L208,235 L235,195 Z"
            fill={selectedId === 'east' ? '#142D4E' : '#FFFFFF'}
            stroke="#142D4E"
            strokeWidth="1.5"
            className="cursor-pointer transition-colors"
            onClick={() => setSelectedId('east')}
          />
          <text
            x="262"
            y="182"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={selectedId === 'east' ? '#FFFFFF' : '#142D4E'}
            className="pointer-events-none"
          >
            EAST
          </text>

          {/* North-East India Zone */}
          <path
            d="M306,112 L378,105 L392,148 L368,195 L322,175 L305,148 Z"
            fill={selectedId === 'northeast' ? '#142D4E' : '#FFFFFF'}
            stroke="#142D4E"
            strokeWidth="1.5"
            className="cursor-pointer transition-colors"
            onClick={() => setSelectedId('northeast')}
          />
          <text
            x="350"
            y="148"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill={selectedId === 'northeast' ? '#FFFFFF' : '#142D4E'}
            className="pointer-events-none"
          >
            N-EAST
          </text>

          {/* South India Zone */}
          <path
            d="M138,248 L228,232 L212,305 L182,392 L152,375 L128,295 Z"
            fill={selectedId === 'south' ? '#142D4E' : '#FFFFFF'}
            stroke="#142D4E"
            strokeWidth="1.5"
            className="cursor-pointer transition-colors"
            onClick={() => setSelectedId('south')}
          />
          <text
            x="174"
            y="304"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={selectedId === 'south' ? '#FFFFFF' : '#142D4E'}
            className="pointer-events-none"
          >
            SOUTH
          </text>

          {/* Secretariat Pins (New Delhi & Chennai) */}
          <circle cx="174" cy="110" r="4.5" fill="#55A9DC" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="195" cy="336" r="4.5" fill="#C83943" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-[11px] text-[#657181]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#55A9DC]" />
            {t('New Delhi Liaison', 'புது தில்லி தொடர்பு')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#C83943]" />
            {t('Chennai Secretariat', 'சென்னை செயலகம்')}
          </span>
        </div>
      </div>

      {/* Zone Selector & States Details */}
      <div className="lg:col-span-5 space-y-4">
        <div className="grid grid-cols-2 gap-2">
          {GEOGRAPHICAL_ZONES.map((zone) => (
            <button
              key={zone.id}
              type="button"
              onClick={() => setSelectedId(zone.id)}
              className={zoneButtonClass(zone.id)}
            >
              {t(zone.name.en, zone.name.ta)}
            </button>
          ))}
        </div>

        <div className="border border-[#E5E9EF] bg-white p-5 rounded-[2px] space-y-3">
          <div className="flex items-center justify-between border-b border-[#E5E9EF] pb-2">
            <h3 className="font-heading text-base font-bold text-[#142D4E]">
              {t(selectedZone.name.en, selectedZone.name.ta)}
            </h3>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#55A9DC]">
              {t('Zonal Framework', 'மண்டலக் கட்டமைப்பு')}
            </span>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#657181] mb-1">
              {t('States & Union Territories Included', 'மாநிலங்கள் & யூனியன் பிரதேசங்கள்')}
            </p>
            <p className="text-sm text-[#202B38] leading-relaxed">
              {t(selectedZone.states.en, selectedZone.states.ta)}
            </p>
          </div>
          <p className="text-xs text-[#657181] bg-[#F5F7FA] p-3 border-l-2 border-[#55A9DC]">
            {t(selectedZone.coordinationNote.en, selectedZone.coordinationNote.ta)}
          </p>
        </div>
      </div>
    </div>
  );
};
