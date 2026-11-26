import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { MotionReveal } from './MotionReveal';
import { ParallaxImage } from './ParallaxImage';
import { MaterialModal } from './MaterialModal';
import { MATERIAL_DETAILS } from '../data/tsquareData';

export function MaterialSection({ onSelectMaterial, onBookConsultation }) {
  const [selectedMaterial, setSelectedMaterial] = useState(null);

  const handleCardClick = (item) => {
    setSelectedMaterial(item);
    if (onSelectMaterial) onSelectMaterial(item);
  };

  return (
    <section id="materials" className="bg-background py-20 sm:py-24 md:py-40 px-4 sm:px-6 md:px-10 overflow-hidden">
      <div className="mx-auto max-w-[1600px]">
        {/* Section Header */}
        <MotionReveal>
          <div className="flex items-center gap-4 mb-14">
            <span className="text-[11px] tracking-luxe uppercase text-muted-foreground">
              06 — Material &amp; Detail
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>
        </MotionReveal>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
          <MotionReveal>
            <h2 className="font-heading font-light leading-[1.05] text-balance text-[clamp(2.25rem,5.5vw,5rem)] max-w-3xl">
              Detail is the design.
            </h2>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <p className="text-xs md:text-sm text-muted-foreground font-light max-w-md">
              Click any material card below to explore studio sourcing, tactile finishes, and architectural detailing methods.
            </p>
          </MotionReveal>
        </div>

        {/* 4 Materials Grid with Scroll Parallax & Clickable Modals */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {MATERIAL_DETAILS.map((item, idx) => (
            <MotionReveal key={item.label} delay={idx * 0.08}>
              <motion.figure
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => handleCardClick(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(item);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View ${item.label} material details`}
                className="group relative aspect-[3/4] sm:aspect-[4/5] min-h-[280px] sm:min-h-[360px] md:min-h-[480px] overflow-hidden border border-border/40 bg-muted/20 shadow-lg cursor-pointer focus:outline-none focus:ring-1 focus:ring-accent"
              >
                <ParallaxImage
                  src={item.image}
                  alt={`${item.label} detail study — T Square material palette`}
                  containerClassName="w-full h-full min-h-[280px] sm:min-h-[360px] md:min-h-[480px]"
                  speed={8}
                  className="transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />

                {/* Subtle base gradient + rich hover vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/25 to-transparent opacity-70 group-hover:opacity-95 transition-opacity duration-500 pointer-events-none" />

                {/* Top Right Action Icon */}
                <div className="absolute top-3.5 right-3.5 p-2 rounded-full bg-background/85 backdrop-blur-md text-foreground sm:opacity-0 sm:group-hover:opacity-100 opacity-90 transition-all duration-300 group-hover:scale-110 shadow-md">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>

                {/* Top Left Study Badge */}
                <div className="absolute top-3.5 left-3.5 text-[9px] tracking-wide-luxe uppercase font-mono px-2.5 py-1 bg-background/80 backdrop-blur-md text-foreground/80 border border-border/50">
                  {item.badge || `0${idx + 1}`}
                </div>

                {/* Bottom Content Bar */}
                <figcaption className="absolute bottom-0 left-0 right-0 p-5 md:p-6 flex items-end justify-between gap-3 text-background pointer-events-none z-10">
                  <div>
                    <h3 className="font-heading font-light text-2xl md:text-3xl leading-tight group-hover:text-accent transition-colors duration-300">
                      {item.label}
                    </h3>
                    <p className="mt-1 text-[11px] tracking-wide-luxe uppercase text-background/70 font-light line-clamp-1">
                      {item.subtitle}
                    </p>
                  </div>

                  <span className="hidden sm:inline-block text-[10px] tracking-wide-luxe uppercase text-background/80 border-b border-background/40 pb-0.5 group-hover:text-accent group-hover:border-accent transition-colors shrink-0">
                    Explore &rarr;
                  </span>
                </figcaption>
              </motion.figure>
            </MotionReveal>
          ))}
        </div>
      </div>

      {/* Material Detail Modal */}
      <MaterialModal
        material={selectedMaterial}
        onClose={() => setSelectedMaterial(null)}
        onBookConsultation={onBookConsultation}
      />
    </section>
  );
}
