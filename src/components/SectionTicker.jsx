import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SECTIONS = [
  { id: 'about', label: '01 About' },
  { id: 'projects', label: '02 Projects' },
  { id: 'services', label: '03 Services' },
  { id: 'philosophy', label: '04 Philosophy' },
  { id: 'process', label: '05 Process' },
  { id: 'materials', label: '06 Materials' },
  { id: 'why-us', label: '07 Why Us' },
  { id: 'journals', label: '08 Journals' },
  { id: 'testimonials', label: '09 Reviews' },
  { id: 'contact', label: '10 Contact' },
];

export function SectionTicker() {
  const [activeSection, setActiveSection] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setVisible(scrollY > 400);

      const sectionElements = SECTIONS.map((s) => ({
        id: s.id,
        el: document.getElementById(s.id),
      })).filter((s) => s.el !== null);

      const scrollPosition = scrollY + window.innerHeight * 0.4;

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const { id, el } = sectionElements[i];
        if (el.offsetTop <= scrollPosition) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.4 }}
          className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-3 pointer-events-auto"
        >
          {SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => scrollTo(sec.id)}
                className="group flex items-center gap-3 py-1 focus:outline-none"
                aria-label={`Scroll to ${sec.label}`}
              >
                <span
                  className={`text-[9px] tracking-wide-luxe uppercase font-mono transition-all duration-300 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 ${
                    isActive ? 'opacity-100 text-foreground font-medium' : 'text-muted-foreground'
                  }`}
                >
                  {sec.label}
                </span>
                <span
                  className={`h-1.5 transition-all duration-300 rounded-full ${
                    isActive
                      ? 'w-6 bg-accent shadow-sm'
                      : 'w-1.5 bg-border group-hover:bg-foreground group-hover:w-3'
                  }`}
                />
              </button>
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
