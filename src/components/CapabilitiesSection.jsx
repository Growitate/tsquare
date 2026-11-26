import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MotionReveal } from './MotionReveal';
import { SERVICES } from '../data/tsquareData';

export function CapabilitiesSection({ onSelectService }) {
  return (
    <section id="services" className="bg-foreground text-background py-16 sm:py-20 md:py-32 px-4 sm:px-6 md:px-10 overflow-hidden">
      <div className="mx-auto max-w-[1600px]">
        {/* Section Header */}
        <MotionReveal>
          <div className="flex items-center gap-4 mb-8 md:mb-12">
            <span className="text-[11px] tracking-luxe uppercase text-background/50 font-mono">
              03 — Services
            </span>
            <span className="h-px flex-1 bg-background/20" />
          </div>
        </MotionReveal>

        {/* Section Title */}
        <MotionReveal>
          <div className="mb-12 md:mb-16 max-w-3xl">
            <h2 className="font-heading font-light leading-[1.08] text-balance text-[clamp(2rem,4.5vw,3.75rem)]">
              A full-spectrum studio,
              <span className="italic text-background/60 block sm:inline">
                {' '}from first line to final handover.
              </span>
            </h2>
            <p className="mt-4 text-xs md:text-sm text-background/65 font-light leading-relaxed max-w-xl">
              From architectural masterplanning and high-end residential interiors to municipal liaisoning and turnkey execution across Mumbai and Maharashtra.
            </p>
          </div>
        </MotionReveal>

        {/* 4 Service Cards Grid — All 4 on a Single Line across Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {SERVICES.map((service, idx) => (
            <MotionReveal key={service.slug} delay={idx * 0.08} className="h-full">
              <div
                onClick={() => onSelectService && onSelectService(service)}
                className="group relative h-full flex flex-col justify-between p-6 sm:p-7 bg-background/[0.04] border border-background/15 hover:border-accent/60 hover:bg-background/[0.07] transition-all duration-300 hover:shadow-2xl cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    if (onSelectService) onSelectService(service);
                  }
                }}
              >
                {/* Top: Text Content First */}
                <div className="flex-1 flex flex-col">
                  {/* Top Bar: Number & Arrow */}
                  <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-background/15">
                    <span className="text-[11px] tracking-wide-luxe text-background/50 font-mono">
                      {service.number}
                    </span>
                    <div className="p-1.5 rounded-full border border-background/20 group-hover:border-accent group-hover:bg-accent group-hover:text-foreground transition-all duration-300 shrink-0">
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Service Title */}
                  <h3 className="font-heading font-light text-xl sm:text-2xl text-background group-hover:text-accent transition-colors duration-300 leading-snug mb-3">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-background/70 font-light leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Highlight Scope Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {service.highlights.slice(0, 3).map((h) => (
                      <span
                        key={h}
                        className="text-[9px] tracking-wide uppercase px-2 py-0.5 bg-background/10 text-background/80 border border-background/10"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom: Dedicated Picture Below */}
                <div className="mt-auto relative aspect-[16/11] w-full overflow-hidden border border-background/20 bg-background/10">
                  <img
                    src={service.image}
                    alt={`${service.title} by T Square Architects, Mumbai`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
