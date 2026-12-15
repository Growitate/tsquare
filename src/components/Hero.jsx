import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

export function Hero() {
  const containerRef = useRef(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const enableVideo = () => {
      if (!cancelled) setShouldLoadVideo(true);
    };
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(enableVideo, { timeout: 1200 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
      };
    }
    const timer = setTimeout(enableVideo, 400);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const scaleBg = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '-35%']);
  const opacityOverlay = useTransform(scrollYProgress, [0, 1], [0.45, 0.75]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      if (window.__lenis) {
        window.__lenis.scrollTo(el);
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-[500px] sm:min-h-[560px] md:h-[86svh] max-h-[820px] w-full overflow-hidden bg-foreground text-background flex flex-col justify-between"
    >
      {/* Background Poster + Deferred Video with Parallax */}
      <motion.div
        style={{ y: yBg, scale: scaleBg }}
        className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden"
      >
        <picture>
          <source srcSet="/videos/hero_poster.webp" type="image/webp" />
          <img
            src="/videos/hero_poster.jpg"
            alt="T Square Architects Luxury Portfolio"
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-center"
          />
        </picture>
        {shouldLoadVideo && (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            onCanPlay={() => setVideoReady(true)}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <source src="/videos/hero_background.mp4" type="video/mp4" />
          </video>
        )}
      </motion.div>

      {/* Atmospheric Overlays */}
      <motion.div
        style={{ opacity: opacityOverlay }}
        className="absolute inset-0 bg-foreground/50"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-foreground/30" />

      {/* Main Content */}
      <motion.div
        style={{ y: yText }}
        className="relative z-10 h-full flex flex-col justify-between px-4 sm:px-6 md:px-10 pt-20 sm:pt-24 pb-10 sm:pb-14 md:pt-28 md:pb-16 mx-auto max-w-[1600px] w-full"
      >
        {/* Top Tagline */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse shrink-0" />
          <p className="text-[10px] sm:text-xs tracking-wide-luxe sm:tracking-luxe uppercase text-background/80 font-light truncate sm:text-clip">
            Mumbai &bull; Architecture &bull; Luxury Interiors &bull; Turnkey
          </p>
        </div>

        {/* Central Headline */}
        <div className="my-auto py-6 sm:py-8">
          <h1 className="font-heading text-background font-light leading-[0.95] text-[clamp(2.15rem,7.5vw,7.5rem)] tracking-tight text-left break-words">
            <span className="block">WE DESIGN SPACES</span>
            <span className="block italic font-normal text-background/95">THAT DEFINE</span>
            <span className="block">EXPERIENCES.</span>
          </h1>
        </div>

        {/* Bottom Bar / CTAs */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 pt-4">
          <p className="max-w-md text-base md:text-lg text-background/85 font-body font-light leading-relaxed">
            Architecture, interiors and landscapes crafted with precision, character and timeless intent.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <button
              onClick={() => scrollTo('projects')}
              className="px-8 py-4 bg-background text-foreground text-[11px] tracking-wide-luxe uppercase hover:bg-accent hover:text-foreground transition-all duration-300 flex items-center justify-center gap-2 group font-medium"
            >
              <span>Explore Our Work</span>
              <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="px-8 py-4 border border-background/40 text-background text-[11px] tracking-wide-luxe uppercase hover:border-background hover:bg-background/10 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
