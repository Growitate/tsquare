import React from 'react';
import { motion } from 'framer-motion';
import { MotionReveal } from './MotionReveal';
import { Counter } from './Counter';
import { ParallaxImage } from './ParallaxImage';
import {
  IMAGES,
  FOUNDER_DATA,
  FOUNDER_STATS,
  PRINCIPAL_ARCHITECT,
  CLIENT_LOGOS
} from '../data/tsquareData';

export function StudioSection() {
  return (
    <section id="about" className="bg-background py-24 md:py-36 px-6 md:px-10 overflow-hidden">
      <div className="mx-auto max-w-[1600px] space-y-20 md:space-y-32">
        {/* ========================================================================= */}
        {/* SUBSECTION 1: Studio Vision & Overview */}
        {/* ========================================================================= */}
        <div>
          {/* Section Header */}
          <MotionReveal>
            <div className="flex items-center gap-4 mb-10 md:mb-14">
              <span className="text-[11px] tracking-luxe uppercase text-muted-foreground font-mono">
                01 — About
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>
          </MotionReveal>

          {/* 2-Column Grid: Large Heading & Introduction */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-start">
            <div className="lg:col-span-7">
              <MotionReveal>
                <h2 className="font-heading font-light leading-[1.02] text-balance text-[clamp(2.5rem,6.5vw,5.5rem)]">
                  Architecture with intent.
                </h2>
                <span className="block italic text-muted-foreground font-heading font-light text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.05] mt-1">
                  Creating with character.
                </span>
              </MotionReveal>
            </div>
            <div className="lg:col-span-5 lg:pt-3">
              <MotionReveal delay={0.2}>
                <p className="text-base md:text-lg text-foreground/80 font-light leading-relaxed">
                  T Square is a Mumbai-based multidisciplinary studio specialising in architecture, interiors, landscaping, liaisoning, project management and execution. We approach every commission as a study in light, proportion and material — balancing rigorous process with a singular design sensibility.
                </p>
              </MotionReveal>
            </div>
          </div>

          {/* Studio Showcase Panoramic Image */}
          <MotionReveal delay={0.25} className="mt-12 md:mt-20 w-full">
            <div className="border border-border/40 overflow-hidden shadow-2xl bg-muted/20">
              <ParallaxImage
                src={IMAGES.studioHero}
                alt="T Square Architecture studio vision and spatial materiality"
                containerClassName="aspect-[16/9] md:aspect-[21/9] min-h-[400px] md:min-h-[560px] w-full"
                speed={10}
                className="grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </MotionReveal>
        </div>

        {/* ========================================================================= */}
        {/* SUBSECTION 2: Impact & Key Milestones Grid */}
        {/* ========================================================================= */}
        <div>
          <MotionReveal>
            <div className="flex items-center justify-between gap-4 mb-8">
              <p className="text-[11px] tracking-luxe uppercase text-muted-foreground font-mono">
                Studio Impact &amp; Track Record
              </p>
              <span className="hidden sm:block text-[10px] tracking-wide uppercase text-muted-foreground/70 font-mono">
                Tie-ups with 2 Well-Known Developers &bull; Pan-Maharashtra Execution
              </span>
            </div>
          </MotionReveal>

          {/* 5 Clean Stats Cards in Balanced Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 lg:gap-4 xl:gap-5">
            {FOUNDER_STATS.map((stat, idx) => (
              <MotionReveal
                key={stat.label}
                delay={idx * 0.08}
                className={`h-full ${idx === 4 ? "col-span-2 sm:col-span-1" : ""}`}
              >
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="px-5 py-6 sm:px-6 sm:py-7 md:py-8 lg:px-5 lg:py-7 xl:px-6 xl:py-8 min-h-[155px] sm:min-h-[175px] md:min-h-[185px] lg:min-h-[175px] xl:min-h-[195px] border border-border/60 bg-muted/15 hover:bg-secondary/40 transition-all duration-300 flex flex-col justify-between h-full group"
                >
                  <p className="font-heading font-light text-3xl sm:text-4xl md:text-4xl lg:text-3xl xl:text-4xl text-foreground group-hover:text-accent transition-colors duration-300 tracking-tight">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-[10px] sm:text-[11px] xl:text-xs tracking-wide-luxe uppercase text-muted-foreground font-light mt-4 pt-3.5 sm:pt-4 border-t border-border/30 leading-snug">
                    {stat.label}
                  </p>
                </motion.div>
              </MotionReveal>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* SUBSECTION 3: Leadership (Founder & Principal Architect) */}
        {/* ========================================================================= */}
        {/* ========================================================================= */}
        {/* SUBSECTION 3: Leadership (Founder & Principal Architect) */}
        {/* ========================================================================= */}
        <div className="pt-6 md:pt-10">
          <MotionReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 md:mb-16">
              <div>
                <p className="text-xs sm:text-sm tracking-luxe uppercase text-muted-foreground font-mono">
                  Studio Leadership
                </p>
                <h3 className="font-heading font-light text-4xl sm:text-5xl md:text-6xl text-foreground mt-2 tracking-tight">
                  Design Directors
                </h3>
              </div>
              <p className="text-sm md:text-base text-muted-foreground font-light max-w-lg leading-relaxed">
                Guiding every project from initial volumetric sketches to technical detailing, site precision, and turnkey handover.
              </p>
            </div>
          </MotionReveal>

          {/* 2-Column Balanced Leadership Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 xl:gap-10 items-stretch">
            {/* Leader 1: Founder Ar. Gaurav Baisane */}
            <MotionReveal delay={0.1}>
              <div className="h-full border border-border/60 bg-muted/10 p-4 sm:p-7 md:p-8 lg:p-8 flex flex-col justify-between hover:border-border/90 hover:bg-muted/15 transition-all duration-500 shadow-md hover:shadow-xl">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-7 md:gap-8 items-start">
                  {/* Photo Frame (Prominent, Large 2:3 Portrait Frame) */}
                  <div className="sm:col-span-7 flex justify-center sm:justify-start">
                    <div
                      style={{ aspectRatio: '2 / 3' }}
                      className="relative w-full min-h-[340px] sm:min-h-[500px] md:min-h-[560px] overflow-hidden border border-border/40 group shadow-xl bg-muted/20"
                    >
                      <img
                        src={FOUNDER_DATA.image}
                        alt="Ar. Gaurav Baisane — Architect & Founder at T Square Architects, Mumbai"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Director Credentials, Bio & Specializations */}
                  <div className="sm:col-span-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3.5">
                      <span className="text-[10px] sm:text-[11px] tracking-wide-luxe uppercase px-2.5 py-1 bg-background text-foreground border border-border/60 font-mono inline-block shadow-sm">
                        {FOUNDER_DATA.badge}
                      </span>
                      <div>
                        <h4 className="font-heading font-light text-2xl sm:text-3xl lg:text-[2rem] text-foreground tracking-tight">
                          {FOUNDER_DATA.name}
                        </h4>
                        <p className="text-xs sm:text-[13px] tracking-wide-luxe uppercase text-muted-foreground font-medium pt-0.5">
                          {FOUNDER_DATA.role}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-foreground/80 font-light leading-relaxed pt-3 border-t border-border/30">
                        {FOUNDER_DATA.bio}
                      </p>
                    </div>

                    {/* Core Specializations */}
                    <div className="pt-3 border-t border-border/20">
                      <p className="text-[10px] sm:text-[11px] tracking-wide-luxe uppercase text-muted-foreground font-mono mb-2">
                        Core Specializations
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {FOUNDER_DATA.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[9px] sm:text-[10px] tracking-wide uppercase px-2 py-0.5 sm:px-2.5 sm:py-1 border border-border/60 text-foreground/85 bg-background/60 font-mono transition-colors hover:border-accent hover:text-accent"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </MotionReveal>

            {/* Leader 2: Principal Architect Ar. Ajay Ankushe */}
            <MotionReveal delay={0.2}>
              <div className="h-full border border-border/60 bg-muted/10 p-4 sm:p-7 md:p-8 lg:p-8 flex flex-col justify-between hover:border-border/90 hover:bg-muted/15 transition-all duration-500 shadow-md hover:shadow-xl">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-7 md:gap-8 items-start">
                  {/* Photo Frame (Prominent, Large 2:3 Portrait Frame) */}
                  <div className="sm:col-span-7 flex justify-center sm:justify-start">
                    <div
                      style={{ aspectRatio: '2 / 3' }}
                      className="relative w-full min-h-[340px] sm:min-h-[500px] md:min-h-[560px] overflow-hidden border border-border/40 group shadow-xl bg-muted/20"
                    >
                      <img
                        src={PRINCIPAL_ARCHITECT.image}
                        alt={`${PRINCIPAL_ARCHITECT.name} — ${PRINCIPAL_ARCHITECT.role} at T Square Architects`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Director Credentials, Bio & Specializations */}
                  <div className="sm:col-span-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3.5">
                      <span className="text-[10px] sm:text-[11px] tracking-wide-luxe uppercase px-2.5 py-1 bg-background text-foreground border border-border/50 font-mono inline-block shadow-sm">
                        {PRINCIPAL_ARCHITECT.badge}
                      </span>
                      <div>
                        <h4 className="font-heading font-light text-2xl sm:text-3xl lg:text-[2rem] text-foreground tracking-tight">
                          {PRINCIPAL_ARCHITECT.name}
                        </h4>
                        <p className="text-xs sm:text-[13px] tracking-wide-luxe uppercase text-muted-foreground font-medium pt-0.5">
                          {PRINCIPAL_ARCHITECT.role}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-foreground/80 font-light leading-relaxed pt-3 border-t border-border/30">
                        {PRINCIPAL_ARCHITECT.bio}
                      </p>
                    </div>

                    {/* Core Specializations */}
                    <div className="pt-3 border-t border-border/20">
                      <p className="text-[10px] sm:text-[11px] tracking-wide-luxe uppercase text-muted-foreground font-mono mb-2">
                        Core Specializations
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {PRINCIPAL_ARCHITECT.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[9px] sm:text-[10px] tracking-wide uppercase px-2 py-0.5 sm:px-2.5 sm:py-1 border border-border/60 text-foreground/85 bg-background/60 font-mono transition-colors hover:border-accent hover:text-accent"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* SUBSECTION 4: Company Associates */}
        {/* ========================================================================= */}
        <div>
          <MotionReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-14">
              <div>
                <p className="text-[11px] tracking-luxe uppercase text-muted-foreground font-mono">
                  Trusted Partnerships
                </p>
                <h3 className="font-heading font-light text-3xl md:text-4xl text-foreground mt-2">
                  Company Associates
                </h3>
              </div>
              <p className="text-xs md:text-sm text-muted-foreground font-light max-w-md">
                Partnering with visionary developers, innovative enterprises, and construction leaders to craft landmarks across India.
              </p>
            </div>
          </MotionReveal>

          {/* Client Logos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {CLIENT_LOGOS.map((client, idx) => (
              <MotionReveal key={client.name} delay={idx * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="p-8 h-full border border-border/40 bg-card/60 hover:bg-card hover:border-accent/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6 group rounded-sm"
                >
                  <div className="space-y-5">
                    {/* Logo Canvas Frame */}
                    <div className="h-32 w-full flex items-center justify-center p-5 bg-white border border-border/20 rounded-sm overflow-hidden shadow-[inset_0_1px_3px_rgba(0,0,0,0.02)]">
                      <img
                        src={client.logo}
                        alt={`${client.name} logo - T Square Architects Client`}
                        loading="lazy"
                        decoding="async"
                        className={`w-auto object-contain transition-transform duration-300 group-hover:scale-105 ${
                          client.name === "Tata Housing" ? "max-h-20 max-w-[70%] rounded-sm shadow-sm" : "max-h-16 max-w-[82%]"
                        }`}
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] tracking-wider uppercase font-mono px-2.5 py-1 bg-background border border-border/60 text-muted-foreground">
                          {client.sector}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>

                      <h4 className="font-heading font-normal text-2xl text-foreground mt-4 group-hover:text-accent transition-colors">
                        {client.name}
                      </h4>
                      <p className="text-[11px] tracking-wide-luxe uppercase text-muted-foreground mt-1 font-medium">
                        {client.role}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-foreground/75 font-light leading-relaxed pt-3 border-t border-border/30">
                    {client.specialty}
                  </p>
                </motion.div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default StudioSection;
