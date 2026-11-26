import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Quote,
  Star,
  ArrowRight
} from 'lucide-react';
import { MotionReveal } from './MotionReveal';
import { TESTIMONIALS } from '../data/tsquareData';

export function TestimonialsSection() {
  const [isHovered, setIsHovered] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const containerRef = useRef(null);

  // Duplicate testimonials for seamless infinite continuous scroll
  const loopedCards = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId;
    const speed = 0.75; // smooth luxury gliding speed

    const step = () => {
      if (!isHovered && !isInteracting) {
        container.scrollLeft += speed;

        // Reset scroll position seamlessly at 1/3 or 2/3 mark
        const singleSetWidth = container.scrollWidth / 3;
        if (container.scrollLeft >= singleSetWidth * 2) {
          container.scrollLeft -= singleSetWidth;
        } else if (container.scrollLeft <= 0) {
          container.scrollLeft += singleSetWidth;
        }
      }
      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isHovered, isInteracting]);

  return (
    <section id="testimonials" className="bg-background py-24 md:py-40 border-t border-border/50 overflow-hidden relative">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        {/* Section Header */}
        <MotionReveal>
          <div className="flex items-center gap-4 mb-14">
            <span className="text-[11px] tracking-luxe uppercase text-muted-foreground font-mono">
              09 — Testimonials
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>
        </MotionReveal>

        {/* Heading Area */}
        <div className="mb-12 md:mb-16 max-w-3xl">
          <MotionReveal>
            <h2 className="font-heading font-light leading-[1.05] text-balance text-[clamp(2.25rem,5.5vw,4.75rem)] text-foreground">
              Words from our clients.
              <span className="italic text-muted-foreground block sm:inline">
                {' '}Trust built over time.
              </span>
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground font-light mt-3 max-w-xl leading-relaxed">
              Reflections from private homeowners, industrialists, and villa clients across South Mumbai, the Western Suburbs, and Alibaug.
            </p>
          </MotionReveal>
        </div>
      </div>

      {/* Auto-Scrolling Card Track with Gradient Masks */}
      <div className="relative w-full">
        {/* Left & Right Cinematic Gradient Masks */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-24 md:w-36 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-24 md:w-36 bg-gradient-to-l from-background via-background/80 to-transparent z-10" />

        {/* Horizontal Card Scroll Container */}
        <div
          ref={containerRef}
          data-lenis-prevent="true"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsInteracting(true)}
          onTouchEnd={() => setIsInteracting(false)}
          className="flex gap-4 sm:gap-6 md:gap-8 overflow-x-auto scrollbar-none py-4 px-4 sm:px-6 md:px-12 cursor-grab active:cursor-grabbing select-none"
          style={{ scrollBehavior: 'auto' }}
        >
          {loopedCards.map((t, idx) => (
            <div
              key={`${t.client}-${idx}`}
              className="w-[82vw] max-w-[340px] sm:w-[420px] md:w-[460px] shrink-0 flex flex-col justify-between p-6 sm:p-8 md:p-10 bg-secondary/35 hover:bg-background border border-border/80 hover:border-accent/60 transition-all duration-300 shadow-sm hover:shadow-2xl group min-h-[360px] sm:min-h-[380px] md:min-h-[400px]"
            >
              <div>
                {/* Card Top: Stars & Verification Badge */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating || 5)].map((_, starI) => (
                      <Star
                        key={starI}
                        className="w-3.5 h-3.5 fill-accent text-accent"
                      />
                    ))}
                  </div>

                  <span className="text-[10px] tracking-wide-luxe uppercase font-mono px-2.5 py-1 bg-background/90 border border-border/60 text-muted-foreground">
                    {t.year} &bull; Verified
                  </span>
                </div>

                {/* Quote Icon & Narrative */}
                <div className="relative">
                  <Quote className="w-7 h-7 text-accent/25 mb-3 group-hover:text-accent/40 transition-colors" />
                  <p className="font-heading font-light text-base md:text-lg text-foreground/90 italic leading-relaxed">
                    {t.testimonial}
                  </p>
                </div>
              </div>

              {/* Client Profile Footer */}
              <div className="mt-8 pt-6 border-t border-border/60 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full border border-accent/40 bg-accent/10 text-accent font-heading font-medium text-sm flex items-center justify-center shrink-0 group-hover:border-accent group-hover:bg-accent group-hover:text-background transition-all duration-300">
                    {t.initials || t.client.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-medium text-sm md:text-base text-foreground leading-tight">
                      {t.client}
                    </h4>
                    <p className="text-[11px] tracking-wide-luxe uppercase text-muted-foreground font-mono mt-0.5">
                      {t.location}
                    </p>
                  </div>
                </div>

                <span className="hidden sm:block text-[9px] tracking-wide-luxe uppercase font-mono text-accent/90 border border-accent/25 px-2 py-1 bg-accent/5 shrink-0 max-w-[150px] truncate text-right">
                  {t.scope}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trust Bottom Bar */}
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 mt-12 md:mt-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-border/60 text-xs text-muted-foreground">
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-wide-luxe uppercase">
            <span className="inline-block w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span>Hover or touch any card to pause &bull; 5.0 Rating Across 50+ Commissions</span>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-foreground hover:text-accent font-mono text-[11px] tracking-wide-luxe uppercase transition-colors"
          >
            <span>Commission a Private Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
