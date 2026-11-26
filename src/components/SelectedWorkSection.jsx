import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { MotionReveal } from './MotionReveal';
import { TextReveal } from './TextReveal';
import { ParallaxImage } from './ParallaxImage';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/tsquareData';

export function SelectedWorkSection({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = PROJECTS.filter(
    (p) => activeCategory === 'All' || p.category === activeCategory
  );

  return (
    <section id="projects" className="bg-background py-20 sm:py-24 md:py-40 px-4 sm:px-6 md:px-10 overflow-hidden">
      <div className="mx-auto max-w-[1600px]">
        {/* Section Header */}
        <MotionReveal>
          <div className="flex items-center gap-4 mb-14">
            <span className="text-[11px] tracking-luxe uppercase text-muted-foreground">
              02 — Projects
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>
        </MotionReveal>

        {/* Title & Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14 md:mb-20">
          <MotionReveal>
            <h2 className="font-heading font-light leading-[1.05] text-balance text-[clamp(2.25rem,5.5vw,5rem)] max-w-3xl">
              Spaces defined by
              <span className="italic text-muted-foreground block sm:inline">
                {' '}restraint and detail.
              </span>
            </h2>
          </MotionReveal>

          <MotionReveal delay={0.1}>
            <div className="flex flex-wrap gap-2">
              {PROJECT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-[11px] tracking-wide-luxe uppercase border transition-all duration-300 ${
                    activeCategory === cat
                      ? 'bg-foreground text-background border-foreground font-medium shadow-sm'
                      : 'border-border text-muted-foreground hover:text-foreground hover:border-foreground/40'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </MotionReveal>
        </div>

        {/* Projects Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 w-full">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: idx * 0.06 }}
                className={`${project.span} cursor-pointer group`}
                onClick={() => onSelectProject && onSelectProject(project)}
              >
                <div className="relative h-full w-full overflow-hidden border border-border/40 bg-muted/20 aspect-[16/10] min-h-[260px] sm:min-h-[440px] md:min-h-[520px]">
                  {/* Image with Parallax Depth */}
                  <ParallaxImage
                    src={project.image}
                    alt={`${project.name} — ${project.type} in ${project.location}`}
                    containerClassName="w-full h-full min-h-[260px] sm:min-h-[440px] md:min-h-[520px]"
                    speed={6}
                    className="transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />

                  {/* Atmospheric Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

                  {/* Top Right Action Icon */}
                  <div className="absolute top-3.5 right-3.5 p-2 rounded-full bg-background/85 backdrop-blur-md text-foreground sm:opacity-0 sm:group-hover:opacity-100 opacity-90 transition-all duration-300 group-hover:scale-110 shadow-md">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>

                  {/* Bottom Content Bar */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 flex items-end justify-between gap-4 text-background pointer-events-none">
                    <div>
                      <h3 className="font-heading font-light text-xl md:text-2xl leading-tight group-hover:text-accent transition-colors duration-300">
                        {project.name}
                      </h3>
                      <p className="mt-1 text-xs tracking-wide-luxe uppercase text-background/70 font-light">
                        {project.location} &bull; {project.area} &bull; {project.year}
                      </p>
                    </div>

                    <span className="hidden sm:inline-block text-[10px] tracking-wide-luxe uppercase text-background/60 border-b border-background/30 pb-0.5 group-hover:text-accent group-hover:border-accent transition-colors shrink-0">
                      View Project &rarr;
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
