import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MotionReveal } from './MotionReveal';
import { PHILOSOPHY_PILLARS } from '../data/tsquareData';

export function PhilosophySection() {
  const [activePillarIndex, setActivePillarIndex] = useState(0);

  useEffect(() => {
    PHILOSOPHY_PILLARS.forEach((p) => {
      if (p.image) {
        const img = new Image();
        img.src = p.image;
      }
    });
  }, []);

  const activePillar = PHILOSOPHY_PILLARS[activePillarIndex] || PHILOSOPHY_PILLARS[0];

  return (
    <section id="philosophy" className="bg-background py-16 sm:py-20 md:py-32 px-4 sm:px-6 md:px-10 overflow-hidden">
      <div className="mx-auto max-w-[1600px]">
        {/* Section Header */}
        <MotionReveal>
          <div className="flex items-center gap-4 mb-10 md:mb-14">
            <span className="text-[11px] tracking-luxe uppercase text-muted-foreground">
              04 — Philosophy
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>
        </MotionReveal>

        {/* Section Title */}
        <MotionReveal>
          <h2 className="font-heading font-light leading-[0.96] text-[clamp(2.5rem,7vw,6.5rem)] text-balance">
            SPACE. LIGHT.
            <span className="block italic font-normal text-muted-foreground">
              MATERIAL. EXPERIENCE.
            </span>
          </h2>
        </MotionReveal>

        {/* Functional Interactive Image Showcase */}
        <MotionReveal delay={0.15} className="relative mt-12 md:mt-20 w-full border border-border/40 overflow-hidden bg-muted/20">
          <div className="relative aspect-[16/9] md:aspect-[21/9] min-h-[260px] sm:min-h-[400px] md:min-h-[580px] w-full overflow-hidden">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={false}
                animate={{
                  opacity: activePillarIndex === idx ? 1 : 0,
                  scale: activePillarIndex === idx ? 1 : 1.04,
                  zIndex: activePillarIndex === idx ? 1 : 0,
                }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <img
                  src={pillar.image}
                  alt={`${pillar.title} — ${pillar.subtitle} in T Square design philosophy`}
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                  decoding="async"
                />
              </motion.div>
            ))}

            {/* Dark Cinematic Vignette & Bottom Protection Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 pointer-events-none" />

            {/* Bottom Caption Bar — High-contrast & crisp */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 md:bottom-8 md:left-8 md:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 z-10">
              <div className="max-w-xl">
                <span className="text-[10px] sm:text-[11px] tracking-wide-luxe uppercase px-3 py-1 bg-black/40 backdrop-blur-md text-white border border-white/20 font-mono inline-block shadow-sm">
                  0{activePillarIndex + 1} &bull; {activePillar.title}
                </span>
                <p className="font-heading font-light text-xl sm:text-2xl md:text-3xl text-white mt-2.5 drop-shadow-md leading-tight">
                  {activePillar.subtitle}
                </p>
                <p className="text-xs sm:text-sm text-white/85 font-light leading-relaxed mt-2 drop-shadow-sm max-w-lg">
                  {activePillar.text}
                </p>
              </div>

              {/* Quick Pillar Switcher Dots */}
              <div className="flex items-center gap-2 shrink-0 pb-1">
                {PHILOSOPHY_PILLARS.map((p, idx) => (
                  <button
                    key={p.title}
                    onClick={() => setActivePillarIndex(idx)}
                    className={`h-2 transition-all duration-300 rounded-full ${
                      activePillarIndex === idx
                        ? 'w-7 bg-white shadow-sm'
                        : 'w-2 bg-white/40 hover:bg-white/70'
                    }`}
                    aria-label={`View ${p.title}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </MotionReveal>

        {/* 4 Pillars Interactive Grid */}
        <div className="mt-8 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border w-full">
          {PHILOSOPHY_PILLARS.map((pillar, idx) => {
            const isActive = activePillarIndex === idx;

            return (
              <MotionReveal key={pillar.title} delay={idx * 0.06} className="bg-background">
                <div
                  onMouseEnter={() => setActivePillarIndex(idx)}
                  onClick={() => setActivePillarIndex(idx)}
                  className={`p-6 md:p-8 h-full flex flex-col justify-between space-y-5 cursor-pointer transition-all duration-300 relative ${
                    isActive
                      ? 'bg-secondary/60 shadow-inner'
                      : 'hover:bg-secondary/30'
                  }`}
                >
                  {/* Top Active Indicator Line */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-[2px] transition-all duration-300 ${
                      isActive ? 'bg-accent' : 'bg-transparent'
                    }`}
                  />

                  <div>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs tracking-wide-luxe font-mono transition-colors ${
                        isActive ? 'text-accent font-semibold' : 'text-muted-foreground'
                      }`}>
                        0{idx + 1}
                      </span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                      )}
                    </div>
                    <h3 className={`mt-3 font-heading font-light text-2xl md:text-3xl leading-tight transition-colors ${
                      isActive ? 'text-foreground' : 'text-foreground/80'
                    }`}>
                      {pillar.title}
                    </h3>
                    <p className="text-[11px] tracking-wide text-muted-foreground mt-1">
                      {pillar.subtitle}
                    </p>
                  </div>

                  <p className="text-xs md:text-sm text-foreground/75 font-light leading-relaxed">
                    {pillar.text}
                  </p>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
