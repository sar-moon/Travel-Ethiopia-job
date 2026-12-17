import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ETHIOPIAN_PROVIDER_CATEGORIES } from '../data/providerCategories.js';
import CategoryPhoto from './CategoryPhoto.jsx';

const ANIMATED_BACKDROP_SCENES = [
  {
    src: '/src/assets/images/bg_simien_highlands_1797014130583.jpg',
    alt: 'Simien Mountains dramatic highland ridges in Ethiopia',
  },
  {
    src: '/src/assets/images/bg_blue_nile_falls_1797015771239.jpg',
    alt: 'Blue Nile Falls cascading in golden light in Ethiopia',
  },
  {
    src: '/src/assets/images/bg_bale_mountains_1797015770798.jpg',
    alt: 'Bale Mountains Sanetti alpine plateau in Ethiopia',
  },
  {
    src: '/src/assets/images/bg_lalibela_churches_1797014130922.jpg',
    alt: 'Lalibela rock-hewn heritage landmark in Ethiopia',
  },
];

const VALUE_POINTS = [
  {
    label: 'Global Visibility:',
    text: 'Put your business in front of international and domestic travelers.',
  },
  {
    label: 'Direct Connections:',
    text: 'Connect with customers without unnecessary middlemen.',
  },
  {
    label: 'Business Freedom:',
    text: 'Manage your services, products, prices, and listings.',
  },
  {
    label: 'National Reach:',
    text: "Promote your business across Ethiopia's top destinations.",
  },
  {
    label: 'Lasting Opportunities:',
    text: 'Build your reputation and grow through customer connections.',
  },
];



export default function TourismProviderSection({
  onRegisterProvider = undefined,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    ANIMATED_BACKDROP_SCENES.forEach((scene) => {
      const img = new window.Image();
      img.src = scene.src;
    });
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % ANIMATED_BACKDROP_SCENES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  const currentBg = ANIMATED_BACKDROP_SCENES[bgIndex];

  return (
    <div className="relative z-10">
      {/* Crisp white architectural separator between Hero and Grow Your Business sections */}
      <div
        aria-hidden="true"
        className="h-3 sm:h-4 w-full bg-white border-y border-slate-200/80"
      />

      {/* Animated Scenic Ethiopian Backdrop Section for Grow & Zero-Commission Proposition */}
      <section
        id="about"
        aria-labelledby="ethiopia-provider-heading"
        className="relative overflow-hidden py-16 sm:py-20 px-6 bg-[#0b192c]"
      >
        {/* Animated Scenic Photo Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden z-0"
        >
          <AnimatePresence initial={false} mode="sync">
            <motion.img
              key={currentBg.src}
              src={currentBg.src}
              alt={currentBg.alt}
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.03 }}
              animate={{
                opacity: 1,
                scale: prefersReducedMotion ? 1 : 1.08,
              }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: {
                  duration: prefersReducedMotion ? 0.01 : 1.8,
                  ease: [0.22, 1, 0.36, 1],
                },
                scale: {
                  duration: prefersReducedMotion ? 0.01 : 6.8,
                  ease: 'linear',
                },
              }}
              className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
            />
          </AnimatePresence>

          {/* Measured photographic contrast scrim so animated scenery stays vivid and text stays sharp */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(11, 25, 44, 0.62) 0%, rgba(15, 23, 42, 0.44) 45%, rgba(15, 23, 42, 0.62) 100%)',
            }}
          />

          {/* Subtle floating golden & teal light orbs */}
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [0, 36, 0], y: [0, -24, 0], opacity: [0.35, 0.58, 0.35] }
            }
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-20 -left-16 w-96 h-96 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(20, 184, 166, 0.28) 0%, transparent 70%)',
            }}
          />
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [0, -32, 0], y: [0, 26, 0], opacity: [0.3, 0.55, 0.3] }
            }
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-24 -right-12 w-[28rem] h-[28rem] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(245, 158, 11, 0.26) 0%, transparent 70%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1040px] mx-auto">
          {/* Intro Heading */}
          <div className="text-center max-w-2xl mx-auto">
            <h2
              id="ethiopia-provider-heading"
              className="mot-display mot-gateway-title text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-tight text-white text-balance"
            >
              Grow Your Tourism Business Across Ethiopia
            </h2>
            <p className="mt-3 text-base sm:text-lg text-white/95 mot-gateway-title">
              Let travelers and partners discover your Ethiopian tourism
              services. Reach more guests directly.
            </p>
          </div>

          {/* Transparent editorial block directly over the animated Ethiopian scenery */}
          <div className="mt-10 pt-8 border-t border-white/25 text-white">
            <h3 className="mot-display mot-gateway-title text-xl sm:text-2xl font-bold text-[#5eead4] text-balance">
              Grow Your Business — Reach the World.
            </h3>

            <p className="mt-3.5 text-sm sm:text-base text-white/95 leading-relaxed max-w-3xl mot-gateway-title">
              GoWise connects Ethiopian tourism providers with travelers
              worldwide. Showcase your services, attract customers, and grow
              your business without unnecessary barriers.
            </p>

            <ul className="mt-7 space-y-3.5 text-sm sm:text-[0.9375rem] text-white leading-relaxed mot-gateway-title">
              {VALUE_POINTS.map((point) => (
                <li key={point.label} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-amber-300 shrink-0"
                  />
                  <span>
                    <strong className="font-semibold text-amber-300">
                      {point.label}
                    </strong>{' '}
                    {point.text}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-white/25 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-xs sm:text-sm text-white/90 mot-gateway-title">
                Built for all Ethiopian tourism providers—from licensed tour
                guides to regional hotels and artisan shops.
              </p>
              <button
                type="button"
                onClick={() => onRegisterProvider && onRegisterProvider(undefined)}
                className="mot-btn-primary shrink-0 shadow-md"
              >
                <span>Become a Tourism Provider</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 15 Ethiopian Tourism Service Provider Categories Grid */}
      <section
        aria-labelledby="ethiopia-categories-heading"
        className="bg-white py-14 sm:py-16 px-6"
      >
        <div className="max-w-[1120px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-11">
            <h2
              id="ethiopia-categories-heading"
              className="mot-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance"
            >
              Ethiopian Tourism &amp; Hospitality Services
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Select your tourism business category to register directly on the
              Ethiopian platform.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-11">
            {ETHIOPIAN_PROVIDER_CATEGORIES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  onRegisterProvider && onRegisterProvider(item.categoryValue)
                }
                className="group text-center flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00897b] rounded-xl"
              >
                <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                  <CategoryPhoto
                    item={item}
                    className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mot-display mt-4 text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#00897b] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed max-w-[34ch]">
                  {item.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
