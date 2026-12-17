import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export const TOURIST_DESTINATIONS = [
  {
    id: 'addis',
    name: 'Addis Ababa',
    regionValue: 'Addis Ababa',
    planePos: { x: 66, y: 74, rotate: -18 },
    pinPos: { x: 66, y: 136 },
    arcY: 74,
  },
  {
    id: 'axum',
    name: 'Axum',
    regionValue: 'Tigray (Axum & Gheralta)',
    planePos: { x: 138, y: 55, rotate: -13 },
    pinPos: { x: 138, y: 81 },
    arcY: 55,
  },
  {
    id: 'lalibela',
    name: 'Lalibela',
    regionValue: 'Amhara (Lalibela & Gondar)',
    planePos: { x: 210, y: 40, rotate: -9 },
    pinPos: { x: 210, y: 102 },
    arcY: 40,
  },
  {
    id: 'gondar',
    name: 'Gondar',
    regionValue: 'Amhara (Lalibela & Gondar)',
    planePos: { x: 282, y: 30, rotate: -5 },
    pinPos: { x: 282, y: 56 },
    arcY: 30,
  },
  {
    id: 'simien',
    name: 'Simien Peaks',
    regionValue: 'Amhara (Lalibela & Gondar)',
    planePos: { x: 354, y: 26, rotate: -2 },
    pinPos: { x: 354, y: 88 },
    arcY: 26,
  },
  {
    id: 'bluenile',
    name: 'Blue Nile Falls',
    regionValue: 'Amhara (Lalibela & Gondar)',
    planePos: { x: 426, y: 26, rotate: 2 },
    pinPos: { x: 426, y: 52 },
    arcY: 26,
  },
  {
    id: 'afar',
    name: 'Afar',
    regionValue: 'Afar (Danakil & Awash)',
    planePos: { x: 498, y: 30, rotate: 6 },
    pinPos: { x: 498, y: 92 },
    arcY: 30,
  },
  {
    id: 'harar',
    name: 'Harar Jugol',
    regionValue: 'Harari (Harar Jugol)',
    planePos: { x: 570, y: 40, rotate: 10 },
    pinPos: { x: 570, y: 66 },
    arcY: 40,
  },
  {
    id: 'bale',
    name: 'Bale Mountains',
    regionValue: 'Oromia (Bale & Rift Valley)',
    planePos: { x: 642, y: 55, rotate: 14 },
    pinPos: { x: 642, y: 117 },
    arcY: 55,
  },
  {
    id: 'omo',
    name: 'Omo Valley',
    regionValue: 'South Ethiopia (Omo & Arba Minch)',
    planePos: { x: 714, y: 74, rotate: 18 },
    pinPos: { x: 714, y: 100 },
    arcY: 74,
  },
];

export default function TourismSceneIllustration({
  onSelectDestination = undefined,
  initialDestinationId = 'lalibela',
}) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(initialDestinationId || 'lalibela');
  const [userInteracted, setUserInteracted] = useState(false);

  // Gently cycle through tourist places until the visitor touches a destination
  useEffect(() => {
    if (userInteracted || prefersReducedMotion) return undefined;
    const timer = setInterval(() => {
      setActiveId((current) => {
        const idx = TOURIST_DESTINATIONS.findIndex((d) => d.id === current);
        const nextIdx = (idx + 1) % TOURIST_DESTINATIONS.length;
        return TOURIST_DESTINATIONS[nextIdx].id;
      });
    }, 4500);
    return () => clearInterval(timer);
  }, [userInteracted, prefersReducedMotion]);

  const activeDestination =
    TOURIST_DESTINATIONS.find((d) => d.id === activeId) ||
    TOURIST_DESTINATIONS[2];

  useEffect(() => {
    if (onSelectDestination) {
      onSelectDestination(activeDestination, userInteracted);
    }
  }, [activeDestination, userInteracted, onSelectDestination]);

  const handleTouchPlace = (destination) => {
    setUserInteracted(true);
    setActiveId(destination.id);
  };

  return (
    <div className="relative overflow-visible">
      <svg
        viewBox="0 0 780 368"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`Animated Ethiopian tourism professionals in traditional cultural clothes along the route to ${activeDestination.name}`}
        className="w-full h-auto select-none"
      >
        {/* Floating clouds */}
        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : { x: [0, 14, 0], opacity: [0.5, 0.8, 0.5] }
          }
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M150 28 H192 C198 28 202 24 202 19 C202 14 198 10 192 10 C190 4 183 1 175 1 C165 1 158 7 157 15 C150 15 145 19 145 23 C145 26 147 28 150 28 Z"
            fill="rgba(255,255,255,0.62)"
          />
        </motion.g>

        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : { x: [0, -16, 0], opacity: [0.48, 0.78, 0.48] }
          }
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M578 26 H624 C630 26 634 22 634 17 C634 12 630 8 624 8 C622 3 615 0 606 0 C596 0 588 6 587 14 C581 14 578 18 578 22 Z"
            fill="rgba(255,255,255,0.58)"
          />
        </motion.g>

        {/* Curved Flight Route Arc */}
        <path
          d="M 66 74 Q 390 -24 714 74"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeDasharray="7 7"
          opacity="0.88"
          fill="none"
        />

        {/* Interactive Tourist Place Pins across Ethiopia (10 Destinations) */}
        {TOURIST_DESTINATIONS.map((dest) => {
          const isSelected = dest.id === activeId;
          return (
            <g
              key={dest.id}
              role="button"
              tabIndex={0}
              aria-label={`Select ${dest.name} tourism route`}
              aria-pressed={isSelected}
              onClick={() => handleTouchPlace(dest)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleTouchPlace(dest);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              {/* Generous invisible hit area for effortless touch/click */}
              <circle cx={dest.pinPos.x} cy={dest.pinPos.y} r="22" fill="transparent" />

              {/* Vertical connector tether from flight route down to pin */}
              <line
                x1={dest.pinPos.x}
                y1={dest.arcY + 3}
                x2={dest.pinPos.x}
                y2={dest.pinPos.y - 8}
                stroke={isSelected ? 'rgba(251, 191, 36, 0.9)' : 'rgba(255, 255, 255, 0.42)'}
                strokeWidth={isSelected ? '1.8' : '1.2'}
                strokeDasharray="3 3"
              />

              {isSelected && (
                <motion.circle
                  cx={dest.pinPos.x}
                  cy={dest.pinPos.y}
                  r="15"
                  fill="#14B8A6"
                  initial={{ scale: 0.6, opacity: 0.6 }}
                  animate={
                    prefersReducedMotion
                      ? { scale: 1, opacity: 0.35 }
                      : { scale: [0.8, 1.55, 0.8], opacity: [0.6, 0.15, 0.6] }
                  }
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
              <circle
                cx={dest.pinPos.x}
                cy={dest.pinPos.y}
                r={isSelected ? 7.5 : 5.2}
                fill={isSelected ? '#F59E0B' : '#00897B'}
                stroke="#FFFFFF"
                strokeWidth="2.2"
              />
              <text
                x={dest.pinPos.x}
                y={dest.pinPos.y - 12}
                textAnchor="middle"
                fontSize="11.2"
                fontWeight={isSelected ? '700' : '600'}
                fill={isSelected ? '#FEF3C7' : '#FFFFFF'}
                stroke="rgba(15, 23, 42, 0.88)"
                strokeWidth="3.5"
                paintOrder="stroke"
              >
                {dest.name}
              </text>
            </g>
          );
        })}

        {/* Animated Airplane */}
        <motion.g
          animate={{
            x: activeDestination.planePos.x,
            y: activeDestination.planePos.y,
            rotate: activeDestination.planePos.rotate,
          }}
          transition={
            prefersReducedMotion
              ? { duration: 0.01 }
              : { type: 'spring', stiffness: 75, damping: 14 }
          }
        >
          <line
            x1="-38"
            y1="2"
            x2="-16"
            y2="2"
            stroke="#FBBF24"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.9"
          />
          <path d="M-16 0 L10 -3 L22 0 L10 4 L-16 3 Z" fill="#00897B" stroke="#FFFFFF" strokeWidth="1" />
          <path d="M-2 -1 L-12 -14 L-4 -14 L6 -1 Z" fill="#0F766E" />
          <path d="M-2 2 L-10 13 L-3 13 L5 2 Z" fill="#14B8A6" />
          <path d="M-14 0 L-20 -8 L-15 -8 L-10 0 Z" fill="#F59E0B" />
          <circle cx="12" cy="0" r="1.5" fill="#FFFFFF" />
        </motion.g>

        {/* Lower Stage: Search Work Icon, 4 Cultural Figures, Jebena Desk, Get Job Icon */}
        <g
          transform="translate(30, -28)"
          style={{ filter: 'drop-shadow(0 6px 14px rgba(15, 23, 42, 0.35))' }}
        >
          {/* Subtle transparent shadow beneath the figures */}
          <ellipse cx="360" cy="374" rx="280" ry="16" fill="rgba(15, 23, 42, 0.28)" />

          {/* Left Icon: Search Work / Job Search (Animated Magnifying Glass over Job Card) */}
          <motion.g
            animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Job Posting Card */}
            <rect
              x="54"
              y="264"
              width="66"
              height="82"
              rx="10"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="2"
            />
            {/* Briefcase Emblem on Card */}
            <rect x="74" y="278" width="26" height="18" rx="3" fill="#00897B" />
            <path d="M81 278 V274 H93 V278" stroke="#00897B" strokeWidth="2.5" fill="none" />
            {/* Job Lines */}
            <rect x="66" y="306" width="42" height="5" rx="2.5" fill="#94A3B8" />
            <rect x="66" y="317" width="32" height="5" rx="2.5" fill="#CBD5E1" />
            <rect x="66" y="328" width="36" height="5" rx="2.5" fill="#CBD5E1" />

            {/* Animated Magnifying Glass Scanning Job */}
            <motion.g
              animate={
                prefersReducedMotion
                  ? undefined
                  : { x: [0, 8, -4, 0], y: [0, -6, 3, 0] }
              }
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <circle
                cx="108"
                cy="322"
                r="17"
                fill="rgba(240, 253, 250, 0.9)"
                stroke="#00897B"
                strokeWidth="4.5"
              />
              <circle cx="104" cy="318" r="4" fill="#99F6E4" />
              <line
                x1="120"
                y1="334"
                x2="134"
                y2="348"
                stroke="#D97706"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            </motion.g>
          </motion.g>

          {/* Right Icon: Get / Land the Job (Verified Briefcase & Checkmark Offer Badge) */}
          <motion.g
            animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.45 }}
          >
            {/* Briefcase Card */}
            <rect
              x="598"
              y="272"
              width="72"
              height="56"
              rx="10"
              fill="#FFFFFF"
              stroke="#00897B"
              strokeWidth="2.5"
            />
            {/* Briefcase Handle */}
            <path
              d="M620 272 V262 C620 259 622 257 625 257 H643 C646 257 648 259 648 262 V272"
              stroke="#00897B"
              strokeWidth="3.5"
              fill="none"
            />
            {/* Center Gold Clasp & Ribbon */}
            <rect x="598" y="295" width="72" height="5" fill="#CCFBF1" />
            <rect x="628" y="292" width="12" height="11" rx="2.5" fill="#D97706" />

            {/* Verified "Job Received / Accepted" Checkmark Seal */}
            <motion.g
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: [1, 1.08, 1] }
              }
              style={{ originX: '662px', originY: '326px' }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <circle
                cx="662"
                cy="326"
                r="17"
                fill="#00897B"
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
              <path
                d="M654 326 L660 332 L671 319"
                stroke="#FFFFFF"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </motion.g>
          </motion.g>

          {/* Teal Ministry Welcome Desk & Jebena Coffee Pot */}
          <g>
            <rect x="218" y="294" width="284" height="9" rx="4.5" fill="#00897B" />
            <rect x="242" y="303" width="5" height="68" fill="#0F766E" />
            <rect x="473" y="303" width="5" height="68" fill="#0F766E" />
            {/* Jebena */}
            <circle cx="364" cy="285" r="7" fill="#1E293B" />
            <path d="M364 270 V278" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M359 281 L354 275" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
            {/* Finjal Cup */}
            <rect x="378" y="287" width="8" height="6" rx="2" fill="#D97706" />
            <motion.path
              d="M362 264 Q359 256 364 250"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, -6, 0], opacity: [0.35, 0.9, 0.35] }
              }
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </g>

          {/* FIGURE 1 (Left): Woman in White Habesha Kemis & Woven Tibeb Border + Draped Netela */}
          <motion.g
            animate={prefersReducedMotion ? undefined : { y: [0, -2, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M164 282 L202 282 L214 364 L154 364 Z"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
            <rect x="155" y="352" width="58" height="4" fill="#00897B" />
            <rect x="154" y="356" width="60" height="4" fill="#D97706" />
            <rect x="154" y="360" width="60" height="3" fill="#B91C1C" />
            <path
              d="M168 228 C168 216 196 216 198 230 L202 282 L164 282 Z"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
            <rect x="180" y="222" width="6" height="48" fill="#00897B" />
            <rect x="182" y="222" width="2" height="48" fill="#D97706" />
            <path
              d="M165 224 Q188 236 206 276 L196 286 Q178 250 158 238 Z"
              fill="#F8FAFC"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />
            <line x1="196" y1="280" x2="205" y2="273" stroke="#D97706" strokeWidth="3" />
            <circle cx="182" cy="194" r="18" fill="#1E293B" />
            <ellipse cx="184" cy="202" rx="11" ry="13.5" fill="#8D5524" />
            <path d="M174 189 Q184 183 194 189" stroke="#D97706" strokeWidth="2.5" fill="none" />
          </motion.g>

          {/* FIGURE 2 (Center-Left): Licensed Heritage Tour Guide in Ethiopian Cultural Tunic & Gabi Wrap */}
          <motion.g
            animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M276 294 L274 364 L288 364 L292 310 L306 364 L320 364 L316 294 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
            <path d="M268 222 C272 210 314 210 320 222 L322 296 L268 296 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="291" y="216" width="8" height="48" fill="#00897B" />
            <rect x="293.5" y="216" width="3" height="48" fill="#D97706" />
            <rect x="268" y="288" width="54" height="5" fill="#00897B" />
            <rect x="268" y="293" width="54" height="3" fill="#D97706" />
            <path
              d="M316 218 L272 276 L282 284 L323 230 Z"
              fill="#F1F5F9"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />
            <line x1="273" y1="276" x2="282" y2="283" stroke="#B91C1C" strokeWidth="3" />
            <motion.g
              style={{ originX: '272px', originY: '230px' }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { rotate: [-6, 8, -6] }
              }
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M272 230 L242 218 L228 202"
                stroke="#FFFFFF"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M272 230 L242 218 L228 202"
                stroke="#CBD5E1"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="225" cy="199" r="5" fill="#8D5524" />
            </motion.g>
            <rect x="303" y="246" width="11" height="14" rx="2" fill="#00897B" />
            <circle cx="295" cy="192" r="17" fill="#1E293B" />
            <ellipse cx="294" cy="198" rx="11" ry="13.5" fill="#8D5524" />
            <path d="M278 186 Q295 178 312 186" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          </motion.g>

          {/* FIGURE 3 (Center-Right): Woman Hospitality Coordinator in Teal-Embroidered Habesha Kemis & Netela */}
          <motion.g
            animate={prefersReducedMotion ? undefined : { y: [0, -2, 0] }}
            transition={{ duration: 3.3, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
          >
            <path
              d="M398 224 C402 212 434 212 438 224 L446 364 L390 364 Z"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
            <rect x="391" y="348" width="54" height="6" fill="#00897B" />
            <rect x="390" y="354" width="56" height="5" fill="#D97706" />
            <rect x="390" y="359" width="56" height="4" fill="#0F766E" />
            <path
              d="M398 222 Q420 248 444 282 L434 292 Q408 258 390 236 Z"
              fill="#F0FDFA"
              stroke="#99F6E4"
              strokeWidth="1.2"
            />
            <line x1="435" y1="289" x2="443" y2="281" stroke="#00897B" strokeWidth="3.5" />
            <circle cx="418" cy="192" r="17" fill="#1E293B" />
            <ellipse cx="417" cy="200" rx="11" ry="13" fill="#8D5524" />
            <circle cx="418" cy="176" r="7" fill="#1E293B" />
            <path d="M408 188 Q418 182 428 188" stroke="#00897B" strokeWidth="2.5" fill="none" />
          </motion.g>

          {/* FIGURE 4 (Right): Digital Route Planner in Ethiopian Cultural Shirt (Yebahl Libs) & Tibeb Trim */}
          <motion.g
            animate={prefersReducedMotion ? undefined : { y: [0, -2.5, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.45 }}
          >
            <path d="M524 294 L506 364 L520 364 L538 308 L542 364 L556 364 L556 294 Z" fill="#1E293B" />
            <path
              d="M520 222 C522 210 556 210 560 224 L562 296 L518 296 Z"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
            <rect x="536" y="216" width="8" height="62" fill="#00897B" />
            <rect x="538.5" y="216" width="3" height="62" fill="#D97706" />
            <rect x="518" y="289" width="44" height="5" fill="#D97706" />
            <path
              d="M558 220 L528 264 L536 272 L564 232 Z"
              fill="#F8FAFC"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />
            <rect x="490" y="240" width="20" height="26" rx="3" transform="rotate(-12 490 240)" fill="#334155" />
            <rect x="493" y="244" width="14" height="17" rx="1" transform="rotate(-12 493 244)" fill="#99F6E4" />
            <circle cx="541" cy="192" r="17" fill="#1E293B" />
            <ellipse cx="539" cy="200" rx="11" ry="13.5" fill="#8D5524" />
          </motion.g>
        </g>
      </svg>
    </div>
  );
}
