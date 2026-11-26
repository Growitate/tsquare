import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Check, Sparkles, Layers } from 'lucide-react';

export function MaterialModal({ material, onClose, onBookConsultation }) {
  useEffect(() => {
    if (material) {
      if (typeof window !== 'undefined' && window.__lenis) {
        window.__lenis.stop();
      }
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        if (typeof window !== 'undefined' && window.__lenis) {
          window.__lenis.start();
        }
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [material, onClose]);

  return (
    <AnimatePresence>
      {material && (
        <div data-lenis-prevent="true" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 overscroll-none">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-foreground/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            data-lenis-prevent="true"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[90dvh] sm:max-h-[90vh] bg-background border border-border overflow-y-auto overscroll-contain shadow-2xl flex flex-col scrollbar-thin"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-background/85 backdrop-blur-md border border-border text-foreground hover:bg-foreground hover:text-background transition-all duration-200 shadow-md"
              aria-label="Close material modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Hero Image Banner */}
            <div className="relative aspect-[21/9] min-h-[260px] md:min-h-[320px] w-full bg-muted overflow-hidden">
              <img
                src={material.image}
                alt={`${material.title} — T Square studio material palette`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-95" />

              <div className="absolute bottom-5 left-6 md:left-10 right-16">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-background/90 backdrop-blur-md border border-border text-[10px] tracking-wide-luxe uppercase font-mono text-accent">
                  <Sparkles className="w-3 h-3 text-accent" />
                  <span>{material.badge || 'Material Study'}</span>
                </div>
                <h2 className="font-heading font-light text-3xl md:text-5xl mt-2.5 text-foreground leading-tight">
                  {material.title}
                </h2>
                <p className="text-xs md:text-sm tracking-wide-luxe uppercase text-muted-foreground font-light mt-1">
                  {material.subtitle}
                </p>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 md:p-10 space-y-8">
              {/* Specs Meta Grid */}
              {material.specs && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 bg-secondary/40 border border-border/80">
                  {material.specs.map((spec, i) => (
                    <div key={i} className="space-y-1">
                      <p className="text-[10px] tracking-wide-luxe uppercase text-muted-foreground font-mono">
                        {spec.label}
                      </p>
                      <p className="text-xs md:text-sm font-medium text-foreground leading-snug">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Lead Paragraph */}
              {material.lead && (
                <p className="font-heading text-lg md:text-xl font-light text-foreground/90 leading-relaxed italic border-l-2 border-accent pl-4">
                  {material.lead}
                </p>
              )}

              {/* Narrative Content */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] tracking-wide-luxe uppercase text-muted-foreground font-mono">
                    Studio Methodology &amp; Sourcing
                  </span>
                  <span className="h-px flex-1 bg-border" />
                </div>
                <p className="text-sm md:text-base text-foreground/80 font-light leading-relaxed">
                  {material.description}
                </p>
                {material.detailing && (
                  <p className="text-sm md:text-base text-foreground/80 font-light leading-relaxed">
                    {material.detailing}
                  </p>
                )}
              </div>

              {/* Features / Highlights */}
              {material.features && (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2 text-[11px] tracking-wide-luxe uppercase text-muted-foreground font-mono">
                    <Layers className="w-3.5 h-3.5 text-accent" />
                    <span>Architectural Treatments &amp; Execution</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {material.features.map((feat, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 p-3 bg-background border border-border/70 text-xs md:text-sm text-foreground/85"
                      >
                        <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Ethos Quote */}
              {material.quote && (
                <blockquote className="p-5 bg-muted/30 border-l-2 border-accent text-sm md:text-base text-foreground/80 font-heading italic leading-relaxed">
                  {material.quote}
                  <span className="block not-italic text-[10px] tracking-wide-luxe uppercase font-mono text-muted-foreground mt-2">
                    — T Square Studio Architectural Palette Ethos
                  </span>
                </blockquote>
              )}

              {/* CTA Action Bar */}
              <div className="pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div>
                  <p className="font-heading font-light text-lg text-foreground">
                    Custom Material Palette Consultation
                  </p>
                  <p className="text-xs text-muted-foreground font-light mt-0.5">
                    Discuss tailored stone, timber, metal and lighting curation for your project.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={onClose}
                    className="px-5 py-3 border border-border text-xs tracking-wide-luxe uppercase hover:bg-secondary transition-colors"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      if (onBookConsultation) {
                        onBookConsultation();
                      } else {
                        const el = document.getElementById('contact');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="px-6 py-3 bg-foreground text-background text-xs tracking-wide-luxe uppercase hover:bg-accent hover:text-foreground transition-all flex items-center justify-center gap-2 font-medium shrink-0 shadow-sm"
                  >
                    <span>Discuss Material</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
