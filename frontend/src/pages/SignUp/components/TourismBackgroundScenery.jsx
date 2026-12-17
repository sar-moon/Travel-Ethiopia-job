import React, { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

export const BACKGROUND_SCENES = {
  addis: {
    src: '/src/assets/images/bg_addis_ababa_skyline_1797015770132.jpg',
    alt: 'Addis Ababa panoramic skyline framed by the Entoto hills at golden hour',
    caption: 'Addis Ababa · Entoto & Diplomatic Capital Gateway',
  },
  axum: {
    src: '/src/assets/images/bg_axum_stelae_1797015770530.jpg',
    alt: 'Ancient carved granite obelisks at Axum Stelae Park in Tigray, Ethiopia',
    caption: 'Axum · Ancient Monolithic Stelae Heritage',
  },
  lalibela: {
    src: '/src/assets/images/bg_lalibela_churches_1797014130922.jpg',
    alt: 'Bete Giyorgis rock-hewn church in Lalibela, Ethiopia',
    caption: 'Lalibela · Rock-Hewn Monolithic Churches',
  },
  gondar: {
    src: '/src/assets/images/bg_gondar_fasilides_1797014130054.jpg',
    alt: 'Fasil Ghebbi historic stone castles in Gondar, Ethiopia',
    caption: 'Gondar · Fasil Ghebbi Royal Enclosure',
  },
  simien: {
    src: '/src/assets/images/bg_simien_highlands_1797014130583.jpg',
    alt: 'Simien Mountains dramatic highland cliffs in northern Ethiopia',
    caption: 'Simien Peaks · UNESCO Alpine Highlands',
  },
  bluenile: {
    src: '/src/assets/images/bg_blue_nile_falls_1797015771239.jpg',
    alt: 'Tis Abay Blue Nile Falls cascading into a lush basalt gorge in Ethiopia',
    caption: 'Blue Nile Falls · Tis Abay Gorge',
  },
  afar: {
    src: '/src/assets/images/bg_afar_danakil_1797014129838.jpg',
    alt: 'Dallol geothermal mineral terraces in Afar Danakil Depression, Ethiopia',
    caption: 'Afar · Danakil Depression & Dallol Terraces',
  },
  harar: {
    src: '/src/assets/images/bg_harar_jugol_1797015770482.jpg',
    alt: 'Historic walled old town alleyways of Harar Jugol in eastern Ethiopia',
    caption: 'Harar Jugol · Historic Walled City',
  },
  bale: {
    src: '/src/assets/images/bg_bale_mountains_1797015770798.jpg',
    alt: 'Sanetti Plateau afro-alpine moorland and giant lobelia in Bale Mountains, Ethiopia',
    caption: 'Bale Mountains · Sanetti Alpine Plateau',
  },
  omo: {
    src: '/src/assets/images/bg_omo_valley_1797015771667.jpg',
    alt: 'Winding Omo River and acacia savannah across southern Ethiopia at sunset',
    caption: 'Omo Valley · Southern Cultural & River Basin',
  },
};

export default function TourismBackgroundScenery({
  activeDestinationId = 'lalibela',
  hideCaption = false,
}) {
  const prefersReducedMotion = useReducedMotion();
  const activeScene =
    BACKGROUND_SCENES[activeDestinationId] || BACKGROUND_SCENES.lalibela;

  // Preload all destination photos so switching places crossfades smoothly with zero flicker
  useEffect(() => {
    Object.values(BACKGROUND_SCENES).forEach((scene) => {
      const img = new window.Image();
      img.src = scene.src;
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0 bg-slate-900"
    >
      <AnimatePresence initial={false} mode="sync">
        <motion.img
          key={activeScene.src}
          src={activeScene.src}
          alt={activeScene.alt}
          referrerPolicy="no-referrer"
          initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: {
              duration: prefersReducedMotion ? 0.01 : 1.6,
              ease: [0.22, 1, 0.36, 1],
            },
            scale: {
              duration: prefersReducedMotion ? 0.01 : 4.8,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
        />
      </AnimatePresence>

      {/* Soft atmospheric contrast scrim so landmark photo stays vivid to the white border */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(15, 23, 42, 0.52) 0%, rgba(15, 23, 42, 0.18) 30%, rgba(15, 23, 42, 0.10) 62%, rgba(15, 23, 42, 0.36) 100%)',
        }}
      />

      {/* Landmark location caption */}
      {!hideCaption && (
        <div className="absolute bottom-3.5 left-6 z-10 rounded-md bg-slate-950/65 backdrop-blur-xs px-3 py-1.5 text-xs font-medium text-white border border-white/15">
          {activeScene.caption}
        </div>
      )}
    </div>
  );
}
