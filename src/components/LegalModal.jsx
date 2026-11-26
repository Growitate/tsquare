import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, FileText, Building2, Check, ArrowRight } from 'lucide-react';

export function LegalModal({ isOpen, initialTab = 'privacy', onClose }) {
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  useEffect(() => {
    if (isOpen) {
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
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div data-lenis-prevent="true" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overscroll-none">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-foreground/75 backdrop-blur-sm"
          />

          {/* Compact Modal Box */}
          <motion.div
            data-lenis-prevent="true"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg md:max-w-xl bg-background border border-border shadow-2xl flex flex-col max-h-[90dvh] sm:max-h-[85vh] overflow-hidden"
          >
            {/* Modal Header */}
            <div className="p-6 border-b border-border flex items-start justify-between gap-4 bg-secondary/30">
              <div>
                <div className="flex items-center gap-2 text-[10px] tracking-wide-luxe uppercase font-mono text-accent">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>T Square Architects &bull; Studio Legal</span>
                </div>
                <h3 className="font-heading font-light text-2xl text-foreground mt-1">
                  {activeTab === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
                </h3>
                <p className="text-xs text-muted-foreground font-light mt-0.5">
                  T Square Architects &amp; Interior Designers &bull; Mumbai, India
                </p>
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="p-2 rounded-full border border-border/80 text-foreground hover:bg-foreground hover:text-background transition-colors"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Tab Switcher */}
            <div className="flex border-b border-border bg-background px-6 pt-2">
              <button
                onClick={() => setActiveTab('privacy')}
                className={`flex items-center gap-2 pb-3 px-3 text-xs tracking-wide-luxe uppercase font-mono border-b-2 transition-all ${
                  activeTab === 'privacy'
                    ? 'border-accent text-foreground font-medium'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Privacy Policy</span>
              </button>
              <button
                onClick={() => setActiveTab('terms')}
                className={`flex items-center gap-2 pb-3 px-3 text-xs tracking-wide-luxe uppercase font-mono border-b-2 transition-all ${
                  activeTab === 'terms'
                    ? 'border-accent text-foreground font-medium'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Terms &amp; Conditions</span>
              </button>
            </div>

            {/* Modal Body: Scrollable Content */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6 text-sm text-foreground/80 font-light leading-relaxed">
              {activeTab === 'privacy' ? (
                <>
                  {/* About the Studio & Confidentiality */}
                  <div className="p-4 bg-secondary/40 border border-border/70 space-y-2">
                    <span className="text-[10px] tracking-wide-luxe uppercase font-mono text-accent block">
                      About T Square &bull; Client Confidentiality
                    </span>
                    <p className="text-xs text-foreground/85 leading-relaxed">
                      Founded by Ar. Gaurav Baisane, <strong>T Square Architects &amp; Interior Designers</strong> is a Mumbai-based multidisciplinary studio specialising in bespoke luxury architecture, residential penthouses, coastal villas, and turnkey project execution. We treat all client identities, property locations, lifestyle requirements, and spatial documentation with the utmost professional discretion.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-heading font-normal text-base text-foreground">
                      1. Information We Collect
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      When you submit a consultation request through our website, concierge, or studio office, we collect your name, email address, phone number, project type, plot scale, and estimated budget solely for coordinating architectural reviews and site visits.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-heading font-normal text-base text-foreground">
                      2. Architectural Documentation &amp; Non-Disclosure
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Architectural drawings, structural surveys, cadastral records, and residential floor plans provided for municipal approvals (MCGM, BMC, MMRDA) are handled strictly under internal studio non-disclosure. We never share, sell, or distribute your private plans to unauthorized third parties or marketing lists.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-heading font-normal text-base text-foreground">
                      3. Photography &amp; Editorial Publishing
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Photographs and documentation of completed residences are published in our portfolio or press solely with explicit, written homeowner authorization, maintaining client anonymity and location privacy upon request.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-heading font-normal text-base text-foreground">
                      4. Direct Studio Contact
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      For any inquiries regarding data protection or confidentiality, please reach our studio directly at <span className="text-foreground font-mono">tsquarearchitectss@gmail.com</span> or via phone at <span className="text-foreground font-mono">+91 75883 50128</span> / <span className="text-foreground font-mono">+91 83558 19809</span>.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  {/* About the Studio & Terms */}
                  <div className="p-4 bg-secondary/40 border border-border/70 space-y-2">
                    <span className="text-[10px] tracking-wide-luxe uppercase font-mono text-accent block">
                      About T Square &bull; Studio Practice Standards
                    </span>
                    <p className="text-xs text-foreground/85 leading-relaxed">
                      <strong>T Square Architects &amp; Interior Designers</strong> is a licensed practice registered in Mumbai, Maharashtra, delivering comprehensive architectural planning, interior fit-outs, landscape masterplanning, municipal liaisoning, and turnkey PMC execution.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-heading font-normal text-base text-foreground">
                      1. Architectural Engagement &amp; Scope
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Website content, preliminary design portfolios, and initial inquiries do not constitute a formal contractual commitment. A formal client-studio engagement is established only upon execution of a detailed Studio Service Agreement and Scope of Work (SOW).
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-heading font-normal text-base text-foreground">
                      2. Intellectual Property &amp; Copyright
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      All architectural concepts, 3D visualizations, 1:10 working details, custom joinery designs, and CAD specifications developed by T Square remain the intellectual property and copyright of T Square Architects. Reproduction or unauthorized execution without studio consent is strictly prohibited.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-heading font-normal text-base text-foreground">
                      3. Statutory &amp; Municipal Liaisoning
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      While T Square provides full-service municipal liaisoning and technical coordination (MCGM, BMC, MMRDA, CIDCO), all statutory building approvals and sanctions remain subject to official municipal regulations, policies, and municipal timelines.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-heading font-normal text-base text-foreground">
                      4. Turnkey Execution &amp; Site Governance
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Turnkey construction and interior execution are executed to audited BOQ specifications and contract schedules. Natural material characteristics (such as marble veining, travertine fissures, or timber grain) are natural properties celebrated in our architecture.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-heading font-normal text-base text-foreground">
                      5. Governing Jurisdiction
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      All studio services, agreements, and interactions are subject to the exclusive jurisdiction of the competent courts of Mumbai, Maharashtra, India.
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 md:p-6 border-t border-border bg-secondary/30 flex items-center justify-between gap-4">
              <span className="text-[10px] tracking-wide-luxe uppercase font-mono text-muted-foreground">
                Effective &bull; {new Date().getFullYear()}
              </span>

              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-foreground text-background text-xs tracking-wide-luxe uppercase hover:bg-accent hover:text-foreground transition-all duration-300 font-medium"
              >
                Close Window
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
