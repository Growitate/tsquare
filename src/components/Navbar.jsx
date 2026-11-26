import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Phone, Mail, Instagram } from 'lucide-react';
import { NAV_LINKS } from '../data/tsquareData';

const SECTION_IDS = ['home', 'about', 'services', 'projects', 'philosophy', 'process', 'contact'];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // ScrollSpy to detect active section dynamically on homepage
  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY;
    setScrolled(scrollY > 40);

    if (location.pathname !== '/') {
      return;
    }

    if (scrollY < 100) {
      setActiveSection('home');
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname);
      }
      return;
    }

    // Check which section is in view
    const scrollPosition = scrollY + 280;
    for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
      const sectionId = SECTION_IDS[i];
      const el = document.getElementById(sectionId);
      if (el) {
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          setActiveSection(sectionId);
          return;
        }
      }
    }
  }, [location.pathname]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      handleScroll();
    }
  }, [location.pathname, handleScroll]);

  useEffect(() => {
    if (mobileMenuOpen) {
      if (typeof window !== 'undefined' && window.__lenis) {
        window.__lenis.stop();
      }
      document.body.style.overflow = 'hidden';
    } else {
      if (typeof window !== 'undefined' && window.__lenis) {
        window.__lenis.start();
      }
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  const handleNavClick = (e, target) => {
    if (target.includes('#')) {
      e.preventDefault();
      setMobileMenuOpen(false);
      const hashId = target.split('#')[1];

      if (location.pathname !== '/') {
        navigate(`/#${hashId}`);
      } else {
        const el = document.getElementById(hashId);
        if (el) {
          setActiveSection(hashId);
          if (typeof window !== 'undefined' && window.__lenis) {
            window.__lenis.start();
            window.__lenis.scrollTo(el, { offset: -70 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
          window.history.replaceState(null, '', `/#${hashId}`);
        }
      }
    } else if (target === '/') {
      setMobileMenuOpen(false);
      if (location.pathname === '/') {
        e.preventDefault();
        setActiveSection('home');
        if (typeof window !== 'undefined' && window.__lenis) {
          window.__lenis.start();
          window.__lenis.scrollTo(0);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        window.history.replaceState(null, '', '/');
      }
    }
  };

  const isLinkActive = (link) => {
    if (location.pathname === '/journal') {
      return link.to === '/journal';
    }
    if (location.pathname !== '/') {
      return location.pathname === link.to;
    }

    if (link.to === '/') {
      return activeSection === 'home';
    }
    if (link.to.startsWith('/#')) {
      const hash = link.to.replace('/#', '');
      return activeSection === hash;
    }
    return false;
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b border-border/80 shadow-sm ${
          scrolled ? 'py-3 md:py-4 shadow-md' : 'py-4 md:py-5'
        }`}
        style={{ backgroundColor: 'hsl(var(--background))' }}
      >
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="group flex items-center gap-3"
          >
            <span className="font-heading text-xl md:text-2xl tracking-luxe font-medium text-foreground transition-opacity group-hover:opacity-80">
              T SQUARE
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link);

              return (
                <a
                  key={link.label}
                  href={link.to}
                  onClick={(e) => handleNavClick(e, link.to)}
                  className={`group relative text-[11px] tracking-wide-luxe uppercase transition-colors duration-300 ${
                    active
                      ? 'text-foreground font-semibold'
                      : 'text-foreground/80 hover:text-foreground font-medium'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-accent transition-all duration-300 origin-left ${
                      active
                        ? 'scale-x-100 opacity-100'
                        : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right CTA / Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="/#contact"
              onClick={(e) => handleNavClick(e, '/#contact')}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-[11px] tracking-wide-luxe uppercase font-medium border border-foreground/40 hover:border-foreground hover:bg-foreground hover:text-background transition-all duration-300"
            >
              <span>Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-foreground hover:opacity-75 transition-opacity"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" strokeWidth={1.5} />
              ) : (
                <Menu className="w-6 h-6" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent="true"
            className="fixed inset-0 z-[60] bg-background lg:hidden flex flex-col justify-between overflow-y-auto overscroll-contain"
            style={{ backgroundColor: 'hsl(var(--background))' }}
          >
            {/* Top Header Bar inside drawer */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border/80 shrink-0 pt-safe">
              <Link
                to="/"
                onClick={(e) => handleNavClick(e, '/')}
                className="group flex items-center gap-3"
              >
                <span className="font-heading text-xl tracking-luxe font-medium text-foreground">
                  T SQUARE
                </span>
              </Link>

              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-foreground hover:opacity-75 transition-opacity"
                aria-label="Close navigation menu"
              >
                <X className="w-6 h-6" strokeWidth={1.5} />
              </button>
            </div>

            {/* Navigation Links Area */}
            <div className="flex-1 px-6 sm:px-8 py-8 space-y-6">
              <p className="text-[10px] tracking-luxe uppercase text-muted-foreground font-mono">
                Navigation
              </p>
              <ul className="space-y-4">
                {NAV_LINKS.map((link, idx) => {
                  const active = isLinkActive(link);

                  return (
                    <motion.li
                      key={link.label}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 + 0.05 }}
                    >
                      <a
                        href={link.to}
                        onClick={(e) => handleNavClick(e, link.to)}
                        className={`text-2xl font-heading font-light tracking-wide transition-colors flex items-center justify-between py-1 ${
                          active
                            ? 'text-accent font-normal'
                            : 'text-foreground hover:text-accent'
                        }`}
                      >
                        <span className={active ? 'text-accent font-medium' : 'text-foreground'}>
                          {link.label}
                        </span>
                        {active && (
                          <span className="text-xs font-mono text-accent px-2.5 py-0.5 border border-accent/40 bg-accent/10">
                            Active
                          </span>
                        )}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </div>

            {/* Bottom Footer Area */}
            <div className="px-6 sm:px-8 py-6 border-t border-border/80 space-y-4 pb-safe shrink-0 bg-secondary/30">
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <a
                  href="https://www.instagram.com/tsquare_architects_"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-foreground transition-colors font-medium"
                >
                  Instagram
                </a>
                <span>&bull;</span>
                <a
                  href="mailto:tsquarearchitectss@gmail.com"
                  className="hover:text-foreground transition-colors font-medium"
                >
                  Email
                </a>
                <span>&bull;</span>
                <a
                  href="https://wa.me/917588350128"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-foreground transition-colors font-medium"
                >
                  WhatsApp
                </a>
              </div>
              <p className="text-[11px] text-muted-foreground/70 font-light">
                &copy; {new Date().getFullYear()} T Square Architects &amp; Interior Designers
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
