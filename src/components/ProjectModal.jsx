import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, Maximize2, Tag, ArrowRight, Check } from 'lucide-react';

export function ProjectModal({ project, onClose, onBookConsultation }) {
  useEffect(() => {
    if (project) {
      // Stop Lenis smooth scrolling so wheel events don't scroll background
      if (typeof window !== 'undefined' && window.__lenis) {
        window.__lenis.stop();
      }

      const prevHtmlOverflow = document.documentElement.style.overflow;
      const prevBodyOverflow = document.body.style.overflow;

      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);

      return () => {
        if (typeof window !== 'undefined' && window.__lenis) {
          window.__lenis.start();
        }
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.overflow = prevBodyOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div 
        data-lenis-prevent="true"
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 overscroll-none"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-foreground/75 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          data-lenis-prevent="true"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-4xl max-h-[90dvh] sm:max-h-[90vh] bg-background border border-border overflow-y-auto overscroll-contain shadow-2xl flex flex-col"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-background/90 backdrop-blur-md border border-border text-foreground hover:bg-foreground hover:text-background transition-all shadow-lg"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Hero Image Banner - with shrink-0 and explicit height so flexbox cannot collapse it */}
          <div className="relative w-full h-[260px] sm:h-[320px] md:h-[380px] shrink-0 bg-muted overflow-hidden">
            <img
              src={project.modalImage || project.image}
              alt={project.name}
              className="w-full h-full object-cover object-center"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-transparent" />
            <div className="absolute bottom-4 left-6 md:left-10 right-16">
              <span className="text-[10px] tracking-wide-luxe uppercase px-3 py-1 bg-background/90 backdrop-blur-sm text-foreground border border-border font-mono inline-block">
                {project.type}
              </span>
              <h2 className="font-heading font-light text-2xl sm:text-3xl md:text-5xl mt-2 text-foreground text-balance">
                {project.name}
              </h2>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-6 md:p-10 space-y-8">
            {/* Meta Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-border">
              <div>
                <p className="text-[10px] tracking-wide-luxe uppercase text-muted-foreground font-mono">
                  Location
                </p>
                <p className="text-sm font-medium mt-1">{project.location}</p>
              </div>
              <div>
                <p className="text-[10px] tracking-wide-luxe uppercase text-muted-foreground font-mono">
                  Scale
                </p>
                <p className="text-sm font-medium mt-1">{project.area}</p>
              </div>
              <div>
                <p className="text-[10px] tracking-wide-luxe uppercase text-muted-foreground font-mono">
                  Status / Year
                </p>
                <p className="text-sm font-medium mt-1">{project.year}</p>
              </div>
              <div>
                <p className="text-[10px] tracking-wide-luxe uppercase text-muted-foreground font-mono">
                  Category
                </p>
                <p className="text-sm font-medium mt-1">{project.type}</p>
              </div>
            </div>

            {/* Design Theme & Scope Bar (if present) */}
            {(project.theme || project.scope) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-muted/20 border border-border/60">
                {project.theme && (
                  <div>
                    <span className="text-[10px] tracking-wide-luxe uppercase text-muted-foreground font-mono block">
                      Design Theme
                    </span>
                    <p className="text-sm text-foreground/90 font-medium mt-0.5">
                      {project.theme}
                    </p>
                  </div>
                )}
                {project.scope && (
                  <div>
                    <span className="text-[10px] tracking-wide-luxe uppercase text-muted-foreground font-mono block">
                      Project Scope
                    </span>
                    <p className="text-sm text-foreground/90 font-medium mt-0.5">
                      {project.scope}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Project Overview / Narrative */}
            <div className="space-y-3">
              <h3 className="font-heading text-2xl font-light">Project Overview</h3>
              <p className="text-base text-foreground/80 font-light leading-relaxed whitespace-pre-line">
                {project.description}
              </p>
            </div>

            {/* Design Approach */}
            {project.approach && (
              <div className="space-y-3">
                <h3 className="font-heading text-2xl font-light">Design Approach</h3>
                <p className="text-base text-foreground/80 font-light leading-relaxed whitespace-pre-line">
                  {project.approach}
                </p>
              </div>
            )}

            {/* Key Features */}
            {project.features && project.features.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-heading text-2xl font-light">Key Features</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {project.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/85 font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Complete Turnkey Scope */}
            {project.turnkeyScope && project.turnkeyScope.length > 0 ? (
              <div className="space-y-3 pt-2">
                <p className="text-[11px] tracking-wide-luxe uppercase text-muted-foreground font-mono">
                  Complete Turnkey Scope
                </p>
                <p className="text-xs md:text-sm text-muted-foreground font-light leading-relaxed">
                  The project was conceptualized, designed and executed by our team, with responsibility extending across the complete interior execution process:
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.turnkeyScope.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-secondary text-xs text-foreground border border-border/80 font-mono"
                    >
                      <Check className="w-3.5 h-3.5 text-accent" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ) : project.services && (
              <div className="space-y-3">
                <p className="text-[11px] tracking-wide-luxe uppercase text-muted-foreground font-mono">
                  Studio Scope &amp; Deliverables
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.services.map((svc) => (
                    <span
                      key={svc}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-secondary text-xs text-foreground border border-border/80"
                    >
                      <Check className="w-3.5 h-3.5 text-accent" />
                      {svc}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* CTA Bar */}
            <div className="pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-heading font-light text-lg">
                  Planning a similar project in Mumbai or Maharashtra?
                </p>
                <p className="text-xs text-muted-foreground font-light">
                  Direct consultation with Ar. Gaurav Baisane, Ar. Ajay Ankushe &amp; senior studio leads.
                </p>
              </div>

              <button
                onClick={() => {
                  onClose();
                  if (onBookConsultation) onBookConsultation();
                  else {
                    const el = document.getElementById('contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="px-6 py-3 bg-foreground text-background text-xs tracking-wide-luxe uppercase hover:bg-accent hover:text-foreground transition-all flex items-center justify-center gap-2 font-medium shrink-0"
              >
                <span>Discuss This Concept</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
