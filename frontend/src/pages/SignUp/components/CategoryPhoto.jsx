import React, { useState } from 'react';
import { Compass } from 'lucide-react';

export function CateringArtwork({ className = '' }) {
  return (
    <div
      className={`w-full h-full bg-gradient-to-br from-[#16283d] via-[#103835] to-[#261a10] flex items-center justify-center p-2 ${className}`}
    >
      <svg
        viewBox="0 0 320 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-full h-full"
      >
        <defs>
          <radialGradient id="cateringWarmGlow" cx="50%" cy="45%" r="52%">
            <stop offset="0%" stopColor="rgba(245, 158, 11, 0.28)" />
            <stop offset="100%" stopColor="rgba(245, 158, 11, 0)" />
          </radialGradient>
        </defs>

        <rect width="320" height="240" fill="url(#cateringWarmGlow)" />
        <rect x="26" y="168" width="268" height="12" rx="6" fill="#0F766E" />
        <rect x="38" y="172" width="244" height="4" rx="2" fill="#F59E0B" opacity="0.85" />
        <path d="M126 168 L138 142 H182 L194 168 Z" fill="#B45309" />
        <path d="M132 156 H188" stroke="#FBBF24" strokeWidth="3" />
        <path d="M135 149 H185" stroke="#14B8A6" strokeWidth="2.5" />
        <ellipse cx="160" cy="142" rx="44" ry="12" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
        <ellipse cx="160" cy="141" rx="36" ry="8.5" fill="#E7D3A1" />
        <circle cx="160" cy="140" r="6" fill="#B91C1C" />
        <circle cx="144" cy="142" r="4.5" fill="#D97706" />
        <circle cx="176" cy="142" r="4.5" fill="#0F766E" />
        <circle cx="152" cy="136" r="3.5" fill="#F59E0B" />
        <circle cx="168" cy="136" r="3.5" fill="#15803D" />
        <rect x="44" y="152" width="60" height="16" rx="3" fill="#CBD5E1" />
        <path d="M46 152 C46 126 102 126 102 152 Z" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.5" />
        <circle cx="74" cy="129" r="4" fill="#FEF3C7" />
        <circle cx="242" cy="153" r="14" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
        <rect x="239" y="124" width="6" height="18" rx="3" fill="#1E293B" />
        <path d="M232 145 L223 136" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        <path d="M254 146 C262 146 262 158 254 158" stroke="#1E293B" strokeWidth="3" fill="none" />
        <rect x="266" y="158" width="11" height="9" rx="2.5" fill="#F59E0B" />
        <rect x="281" y="158" width="11" height="9" rx="2.5" fill="#14B8A6" />
        <path d="M74 118 Q70 106 76 96" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        <path d="M241 116 Q237 104 243 94" stroke="#99F6E4" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
      </svg>
    </div>
  );
}

export default function CategoryPhoto({ item, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (item.customIllustration === 'catering') {
    return <CateringArtwork className={className} />;
  }

  if (failed || !item.image) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-slate-800 via-[#0f3b36] to-slate-900 flex flex-col items-center justify-center p-2 text-center text-white ${className}`}
      >
        <Compass className="w-6 h-6 text-teal-300" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={item.image}
      alt={item.alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover object-center ${className}`}
    />
  );
}
