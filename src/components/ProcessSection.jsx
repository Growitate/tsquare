import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { MotionReveal } from './MotionReveal';
import { TextReveal } from './TextReveal';
import { PROCESS_STEPS } from '../data/tsquareData';

export function ProcessSection() {
  const containerRef = useRef(null);
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 70%', 'end 70%'],
  });

  const smoothScaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <section id="process" ref={containerRef} className="bg-foreground text-background py-24 md:py-40 px-6 md:px-10 overflow-hidden">
      <div className="mx-auto max-w-[1600px]">
        {/* Section Header */}
        <MotionReveal>
          <div className="flex items-center gap-4 mb-14">
            <span className="text-[11px] tracking-luxe uppercase text-background/50">
              05 — Process
            </span>
            <span className="h-px flex-1 bg-background/20" />
          </div>
        </MotionReveal>

        <MotionReveal>
          <h2 className="font-heading font-light leading-[1.05] text-balance text-[clamp(2.25rem,5.5vw,5rem)] max-w-3xl">
            From idea to
            <span className="italic text-background/60 block sm:inline">
              {' '}reality.
            </span>
          </h2>
        </MotionReveal>

        {/* Timeline Container */}
        <div ref={timelineRef} className="relative mt-16 md:mt-28">
          {/* Vertical Center Line with Glowing Track */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-background/15 -translate-x-1/2">
            <motion.div
              style={{ scaleY: smoothScaleY }}
              className="absolute inset-0 origin-top bg-accent shadow-[0_0_12px_rgba(218,165,32,0.6)]"
            />
          </div>

          <ol className="space-y-16 md:space-y-28">
            {PROCESS_STEPS.map((step, idx) => {
              const isEven = idx % 2 === 1;

              return (
                <MotionReveal key={step.n} delay={idx * 0.04}>
                  <li className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-start group">
                    {/* Step Card */}
                    <div
                      className={`pl-12 md:pl-0 transition-transform duration-300 group-hover:translate-x-1 md:group-hover:translate-x-0 ${
                        isEven
                          ? 'md:order-2 md:pl-16 md:text-left'
                          : 'md:order-1 md:pr-16 md:text-right'
                      }`}
                    >
                      <span className="text-xs tracking-wide-luxe text-accent font-mono">
                        {step.n}
                      </span>
                      <h3 className="mt-2 font-heading font-light text-2xl md:text-3xl text-background group-hover:text-accent transition-colors">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm md:text-base text-background/70 font-light leading-relaxed max-w-md ml-0 md:inline-block">
                        {step.text}
                      </p>
                    </div>

                    {/* Timeline Milestone Dot in the center */}
                    <div className="absolute left-4 md:left-1/2 top-1.5 w-3.5 h-3.5 rounded-full bg-background border-2 border-foreground -translate-x-1/2 shadow-md group-hover:scale-125 group-hover:bg-accent transition-all duration-300" />

                    {/* Empty placeholder column for alternate grid balance */}
                    <div className={`hidden md:block ${isEven ? 'md:order-1' : 'md:order-2'}`} />
                  </li>
                </MotionReveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
