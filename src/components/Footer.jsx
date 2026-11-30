import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Instagram, Facebook, Linkedin, ArrowUpRight } from 'lucide-react';
import { LegalModal } from './LegalModal';
import { CONTACT_INFO } from '../data/tsquareData';

export function Footer() {
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState('privacy');
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (e, target) => {
    if (target.includes('#')) {
      e.preventDefault();
      const hashId = target.split('#')[1];

      if (location.pathname !== '/') {
        navigate(`/#${hashId}`);
      } else {
        const el = document.getElementById(hashId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else if (target === '/') {
      if (location.pathname === '/') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-background text-foreground border-t border-border pt-16 md:pt-24 pb-1 md:pb-3 px-4 sm:px-6 md:px-10 overflow-hidden relative">
      <div className="mx-auto max-w-[1600px]">
        {/* 4 Columns Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-12 pb-14">
          {/* Column 1: STUDIO */}
          <div className="lg:col-span-5 space-y-3">
            <p className="text-[11px] tracking-widest uppercase text-muted-foreground font-mono">
              STUDIO
            </p>
            <h3 className="font-heading font-normal text-2xl md:text-3xl text-foreground pt-1">
              T Square Architects &amp; Interior Designers
            </h3>
            <p className="text-xs md:text-sm text-muted-foreground font-light leading-relaxed max-w-md pt-2">
              A Mumbai-based multidisciplinary studio crafting architecture, interiors, landscape, liaisoning and turnkey execution with precision and timeless intent.
            </p>
          </div>

          {/* Column 2: CONTACT */}
          <div className="lg:col-span-3 space-y-3">
            <p className="text-[11px] tracking-widest uppercase text-muted-foreground font-mono">
              CONTACT
            </p>
            <div className="space-y-1.5 text-xs md:text-sm text-foreground/85 font-light pt-1">
              <p>Mumbai, Maharashtra, India</p>
              <a
                href="mailto:tsquarearchitectss@gmail.com"
                className="block hover:text-foreground transition-colors"
              >
                tsquarearchitectss@gmail.com
              </a>
              <a
                href={`https://${CONTACT_INFO.website}`}
                target="_blank"
                rel="noreferrer"
                className="block hover:text-foreground transition-colors"
              >
                {CONTACT_INFO.website}
              </a>
              <div className="pt-2 space-y-1">
                <a
                  href="tel:+917588350128"
                  className="block hover:text-foreground transition-colors font-mono text-xs"
                >
                  +91 75883 50128 (Ar. Gaurav)
                </a>
                <a
                  href="tel:+918355819809"
                  className="block hover:text-foreground transition-colors font-mono text-xs"
                >
                  +91 83558 19809 (Ar. Ajay)
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: EXPLORE */}
          <div className="lg:col-span-2 space-y-3">
            <p className="text-[11px] tracking-widest uppercase text-muted-foreground font-mono">
              EXPLORE
            </p>
            <ul className="space-y-1.5 text-xs md:text-sm text-foreground/85 font-light pt-1">
              <li>
                <a
                  href="/#about"
                  onClick={(e) => handleNavClick(e, '/#about')}
                  className="hover:text-foreground transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/#projects"
                  onClick={(e) => handleNavClick(e, '/#projects')}
                  className="hover:text-foreground transition-colors"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="/#services"
                  onClick={(e) => handleNavClick(e, '/#services')}
                  className="hover:text-foreground transition-colors"
                >
                  Services
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: CONNECT */}
          <div className="lg:col-span-2 space-y-3">
            <p className="text-[11px] tracking-widest uppercase text-muted-foreground font-mono">
              CONNECT
            </p>
            <div className="flex items-center gap-3 text-foreground/80 pt-1">
              <a
                href="https://www.instagram.com/tsquare_architects_"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="hover:text-foreground transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="hover:text-foreground transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="hover:text-foreground transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2">
              <a
                href="https://wa.me/917588350128"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] tracking-widest uppercase text-foreground/80 hover:text-foreground transition-colors font-medium"
              >
                <span>CHAT ON WHATSAPP</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Middle Divider & Sub-footer */}
        <div className="pt-8 pb-10 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] md:text-[11px] tracking-widest uppercase text-muted-foreground font-light">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => {
                setLegalModalTab('privacy');
                setLegalModalOpen(true);
              }}
              className="hover:text-foreground transition-colors cursor-pointer text-left"
            >
              PRIVACY POLICY
            </button>
            <button
              type="button"
              onClick={() => {
                setLegalModalTab('terms');
                setLegalModalOpen(true);
              }}
              className="hover:text-foreground transition-colors cursor-pointer text-left"
            >
              TERMS &amp; CONDITIONS
            </button>
          </div>

          <div className="flex flex-col xl:flex-row items-center md:items-end xl:items-center gap-2 xl:gap-3 text-center md:text-right">
            <p>
              &copy; {new Date().getFullYear()} T SQUARE ARCHITECTS &amp; INTERIOR DESIGNERS. ALL RIGHTS RESERVED.
            </p>
            <span className="hidden xl:inline text-muted-foreground/40" aria-hidden="true">&bull;</span>
            <p>
              BUILT BY{' '}
              <a
                href="https://growitate.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/80 hover:text-foreground transition-colors font-medium underline underline-offset-4"
              >
                GROWITATE
              </a>
            </p>
          </div>
        </div>

        {/* Large Watermark Typography */}
        <div className="w-full select-none pointer-events-none text-center leading-[0.9] pt-6 md:pt-8 pb-0 px-2 overflow-hidden">
          <span className="font-heading font-light tracking-[0.01em] text-[clamp(2.75rem,15vw,18.5rem)] text-foreground/25 dark:text-foreground/30 block uppercase whitespace-nowrap">
            T SQUARE
          </span>
        </div>
      </div>

      {/* Legal Modal (Privacy Policy & Terms and Conditions) */}
      <LegalModal
        isOpen={legalModalOpen}
        initialTab={legalModalTab}
        onClose={() => setLegalModalOpen(false)}
      />
    </footer>
  );
}
