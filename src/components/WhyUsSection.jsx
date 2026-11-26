import React from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  Sparkles,
  Ruler,
  Sliders,
  ShieldCheck,
  Users,
  CheckCircle2,
  ArrowRight,
  Shield,
  Layers,
  Award
} from 'lucide-react';
import { MotionReveal } from './MotionReveal';
import { WHY_US_CARDS } from '../data/tsquareData';

const ICON_MAP = {
  Compass: Compass,
  Sparkles: Sparkles,
  Ruler: Ruler,
  Sliders: Sliders,
  ShieldCheck: ShieldCheck,
  Users: Users
};

const PILLARS = [
  {
    pillarId: "Creative Vision",
    badge: "Pillar 01",
    label: "Creative Vision",
    summary: "Original architecture rooted in light, proportion, and contextual honesty.",
    indices: [0, 1]
  },
  {
    pillarId: "Technical Mastery",
    badge: "Pillar 02",
    label: "Technical Mastery",
    summary: "1:10 joinery documentation and BIM coordination eliminating site guesswork.",
    indices: [2, 3]
  },
  {
    pillarId: "Turnkey Trust",
    badge: "Pillar 03",
    label: "Turnkey Trust",
    summary: "Municipal liaisoning, budget auditing, and direct principal architect accountability.",
    indices: [4, 5]
  }
];

export function WhyUsSection() {
  return (
    <section id="why-us" className="bg-secondary/40 py-20 sm:py-24 md:py-40 px-4 sm:px-6 md:px-10 overflow-hidden">
      <div className="mx-auto max-w-[1600px]">
        {/* Section Header */}
        <MotionReveal>
          <div className="flex items-center gap-4 mb-14">
            <span className="text-[11px] tracking-luxe uppercase text-muted-foreground font-mono">
              07 — Why T Square
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>
        </MotionReveal>

        {/* 2-Column Split: Editorial Heading & Core Studio Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-start mb-16 md:mb-24">
          <div className="lg:col-span-7">
            <MotionReveal>
              <h2 className="font-heading font-light leading-[1.05] text-balance text-[clamp(2.25rem,5.5vw,4.75rem)] text-foreground">
                A studio built on
                <span className="italic text-muted-foreground block sm:inline">
                  {' '}discipline, craft &amp; trust.
                </span>
              </h2>
            </MotionReveal>
          </div>

          <div className="lg:col-span-5 lg:pt-2 space-y-6">
            <MotionReveal delay={0.15}>
              <p className="text-base text-foreground/80 font-light leading-relaxed">
                We reject template libraries, superficial decoration, and unmonitored contractor hand-offs. T Square operates on a rare synthesis of architectural vision, 1:10 construction detailing, and turnkey site governance — protecting your investment from first concept to final handover.
              </p>
            </MotionReveal>

            {/* 3 Benchmarks Bar */}
            <MotionReveal delay={0.25}>
              <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 border-t border-border/80">
                <div>
                  <span className="text-xl md:text-2xl font-light font-heading text-foreground">100%</span>
                  <p className="text-[10px] tracking-wide-luxe uppercase font-mono text-muted-foreground mt-0.5">
                    Bespoke Design
                  </p>
                </div>
                <div>
                  <span className="text-xl md:text-2xl font-light font-heading text-foreground">1:10</span>
                  <p className="text-[10px] tracking-wide-luxe uppercase font-mono text-muted-foreground mt-0.5">
                    Detailing Precision
                  </p>
                </div>
                <div>
                  <span className="text-xl md:text-2xl font-light font-heading text-foreground">Single</span>
                  <p className="text-[10px] tracking-wide-luxe uppercase font-mono text-muted-foreground mt-0.5">
                    Accountable Lead
                  </p>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>

        {/* 3 Organized Strategic Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PILLARS.map((pillar, pIdx) => {
            const pillarCards = pillar.indices.map(i => WHY_US_CARDS[i]).filter(Boolean);

            return (
              <MotionReveal key={pillar.badge} delay={pIdx * 0.1} className="flex flex-col">
                {/* Pillar Header Bar */}
                <div className="mb-6 pb-4 border-b border-border flex items-baseline justify-between">
                  <div>
                    <span className="text-[10px] tracking-wide-luxe uppercase font-mono text-accent block">
                      {pillar.badge}
                    </span>
                    <h3 className="font-heading font-light text-2xl text-foreground mt-1">
                      {pillar.label}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground/60">
                    0{pIdx + 1}
                  </span>
                </div>

                {/* 2 Stacked Cards for this Pillar */}
                <div className="space-y-6 flex-1 flex flex-col">
                  {pillarCards.map((card, cIdx) => {
                    const IconComponent = ICON_MAP[card.icon] || Compass;

                    return (
                      <motion.div
                        key={card.title}
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="group relative bg-background border border-border/80 hover:border-foreground/40 p-5 sm:p-7 md:p-8 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 h-full"
                      >
                        <div>
                          {/* Card Top: Icon & Index */}
                          <div className="flex items-center justify-between mb-6">
                            <div className="w-11 h-11 flex items-center justify-center border border-border/80 bg-secondary/50 text-foreground group-hover:border-accent group-hover:text-accent group-hover:bg-accent/5 transition-all duration-300">
                              <IconComponent className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                            </div>
                            <span className="text-xs tracking-wide-luxe uppercase font-mono text-muted-foreground/60 group-hover:text-foreground transition-colors">
                              {card.number}
                            </span>
                          </div>

                          {/* Titles */}
                          <h4 className="font-heading font-light text-2xl md:text-[1.65rem] leading-tight text-foreground group-hover:text-accent transition-colors duration-300">
                            {card.title}
                          </h4>
                          <p className="mt-1.5 text-[11px] tracking-wide-luxe uppercase text-accent font-mono font-medium">
                            {card.tagline}
                          </p>

                          {/* Narrative */}
                          <p className="mt-4 text-sm text-foreground/75 font-light leading-relaxed">
                            {card.text}
                          </p>
                        </div>

                        {/* Bullet Highlights */}
                        {card.highlights && (
                          <div className="mt-6 pt-5 border-t border-border/60 space-y-2.5">
                            {card.highlights.map((h, i) => (
                              <div key={i} className="flex items-start gap-2.5 text-xs text-foreground/80">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                                <span className="leading-snug font-light">{h}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </MotionReveal>
            );
          })}
        </div>

        {/* Studio Assurance Guarantee Banner */}
        <MotionReveal delay={0.3} className="mt-16 md:mt-24">
          <div className="bg-background border border-border p-8 md:p-12 shadow-lg">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-border/60">
              <div>
                <div className="inline-flex items-center gap-2 text-[10px] tracking-wide-luxe uppercase font-mono text-accent">
                  <Award className="w-3.5 h-3.5" />
                  <span>The T Square Studio Assurance</span>
                </div>
                <h3 className="font-heading font-light text-2xl md:text-3xl mt-1.5 text-foreground leading-tight">
                  Protecting your architectural vision from first sketch to permanent handover.
                </h3>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-foreground text-background text-xs tracking-wide-luxe uppercase hover:bg-accent hover:text-foreground transition-all duration-300 font-medium shrink-0 shadow-sm"
              >
                <span>Initiate Studio Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* 3 Trust Commitments */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <h4 className="text-sm font-medium text-foreground tracking-wide">
                    Direct Principal Leadership
                  </h4>
                </div>
                <p className="text-xs text-muted-foreground font-light leading-relaxed pl-6.5">
                  Ar. Gaurav Baisane personally leads concept design charrettes and critical site inspections on every project.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <h4 className="text-sm font-medium text-foreground tracking-wide">
                    100% Statutory Clearance
                  </h4>
                </div>
                <p className="text-xs text-muted-foreground font-light leading-relaxed pl-6.5">
                  Comprehensive municipal liaisoning across MCGM, BMC, MMRDA, and Alibaug regional authority frameworks.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <h4 className="text-sm font-medium text-foreground tracking-wide">
                    Turnkey BOQ Integrity
                  </h4>
                </div>
                <p className="text-xs text-muted-foreground font-light leading-relaxed pl-6.5">
                  Transparent contractor bidding, strict budget audits, zero cost creep, and post-handover warranty support.
                </p>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
