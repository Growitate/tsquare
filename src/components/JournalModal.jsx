import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Share2, ArrowRight, Clock, Tag, BookOpen, Check } from 'lucide-react';
import { useToast } from './Toast';
import { CONTACT_INFO } from '../data/tsquareData';

// Helper to render markdown content into rich HTML elements & tables
function renderArticleContent(rawText) {
  if (!rawText) return null;

  const lines = rawText.split('\n');
  const elements = [];
  let inTable = false;
  let tableHeader = [];
  let tableRows = [];
  let currentList = [];

  const flushList = () => {
    if (currentList.length > 0) {
      elements.push(
        <ul key={`ul-${elements.length}`} className="my-3 space-y-2 pl-4 list-disc marker:text-accent">
          {currentList.map((item, idx) => (
            <li key={idx} className="text-foreground/80 font-light leading-relaxed text-sm sm:text-base">
              {renderInlineBold(item)}
            </li>
          ))}
        </ul>
      );
      currentList = [];
    }
  };

  const flushTable = () => {
    if (inTable && (tableHeader.length > 0 || tableRows.length > 0)) {
      elements.push(
        <div key={`table-${elements.length}`} className="my-6 overflow-x-auto border border-border bg-card">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            {tableHeader.length > 0 && (
              <thead>
                <tr className="bg-secondary/60 border-b border-border font-medium text-foreground">
                  {tableHeader.map((th, idx) => (
                    <th key={idx} className="p-3 sm:p-3.5 tracking-wide text-xs uppercase font-mono text-muted-foreground">
                      {th.trim()}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {tableRows.map((row, rIdx) => (
                <tr key={rIdx} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="p-3 sm:p-3.5 text-foreground/85 font-light">
                      {renderInlineBold(cell.trim())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      inTable = false;
      tableHeader = [];
      tableRows = [];
    }
  };

  const renderInlineBold = (text) => {
    if (!text.includes('**')) return text;
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, pIdx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={pIdx} className="font-semibold text-foreground">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // Markdown Table handling
    if (line.startsWith('|') && line.endsWith('|')) {
      flushList();
      const cells = line.split('|').slice(1, -1);
      // Skip separator row like |---|---|
      if (line.includes('---')) {
        continue;
      }
      if (!inTable) {
        inTable = true;
        tableHeader = cells;
      } else {
        tableRows.push(cells);
      }
      continue;
    } else {
      flushTable();
    }

    // Markdown List items
    if (line.startsWith('- ')) {
      currentList.push(line.slice(2));
      continue;
    } else {
      flushList();
    }

    // Headings
    if (line.startsWith('#### ')) {
      elements.push(
        <h4 key={i} className="font-heading font-medium text-lg sm:text-xl text-foreground mt-6 mb-2">
          {line.replace('#### ', '')}
        </h4>
      );
    } else if (line.startsWith('### ')) {
      elements.push(
        <h3 key={i} className="font-heading font-light text-xl sm:text-2xl text-foreground mt-8 mb-3 pb-1 border-b border-border/40">
          {line.replace('### ', '')}
        </h3>
      );
    } else if (line.length > 0) {
      elements.push(
        <p key={i} className="text-foreground/80 font-light leading-relaxed my-3 text-sm sm:text-base">
          {renderInlineBold(line)}
        </p>
      );
    }
  }

  flushList();
  flushTable();

  return elements;
}

export function JournalModal({ article, onClose, onConsultation }) {
  const { toast } = useToast();

  useEffect(() => {
    if (article) {
      // Disable Lenis background scrolling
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
  }, [article, onClose]);

  if (!article) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    const url = `${window.location.origin}/journal/${article.slug || ''}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      toast({
        title: 'Article Link Copied',
        description: `Link to "${article.title}" copied to clipboard.`,
      });
    }
  };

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
          className="absolute inset-0 bg-foreground/75 backdrop-blur-md no-print"
        />

        {/* Modal Container */}
        <motion.div
          data-lenis-prevent="true"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-4xl max-h-[90dvh] sm:max-h-[90vh] bg-background border border-border shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Top Control Bar (Hidden when printing) */}
          <div className="no-print shrink-0 flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-border bg-background/95 backdrop-blur-sm z-20">
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="px-2.5 py-1 text-[10px] font-mono tracking-wide-luxe uppercase bg-secondary text-foreground">
                {article.category}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-xs text-muted-foreground font-mono">
                <Clock className="w-3.5 h-3.5" />
                {article.readTime}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* PRINT BUTTON */}
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-foreground text-background text-xs tracking-wider uppercase font-medium hover:bg-accent hover:text-foreground transition-all duration-200"
                title="Print journal or save as PDF"
                aria-label="Print article"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>

              {/* SHARE BUTTON */}
              <button
                onClick={handleShare}
                className="p-1.5 sm:px-3 sm:py-1.5 border border-border text-foreground hover:bg-secondary text-xs tracking-wider uppercase font-mono transition-colors inline-flex items-center gap-1.5"
                title="Copy share link"
                aria-label="Share article"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Share</span>
              </button>

              {/* CLOSE BUTTON */}
              <button
                onClick={onClose}
                className="p-1.5 border border-border text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                aria-label="Close modal"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>

          {/* Scrollable Printable Article Content */}
          <div 
            id="printable-journal-content"
            className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-8 md:p-12 space-y-6 printable-journal"
          >
            {/* PRINT-ONLY HEADER */}
            <div className="hidden print:block pb-6 mb-8 border-b-2 border-black">
              <div className="flex justify-between items-end">
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-black uppercase font-mono">
                    T SQUARE ARCHITECTS
                  </h1>
                  <p className="text-xs text-neutral-600 mt-1">
                    Architecture • Interior Architecture • Turnkey Execution &bull; Mumbai Studio
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[11px] uppercase tracking-widest font-mono text-neutral-500">
                    The Journal &bull; {article.category}
                  </span>
                  <p className="text-xs text-neutral-600 mt-1">
                    {article.date || 'Mumbai Edition'} &bull; {article.readTime}
                  </p>
                </div>
              </div>
            </div>

            {/* Article Metadata (Screen & Print) */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs tracking-wide-luxe uppercase text-muted-foreground font-mono">
                <span>{article.category}</span>
                <span>&bull;</span>
                <span>{article.date || 'Archive'}</span>
                <span>&bull;</span>
                <span>{article.readTime}</span>
              </div>

              <h1 className="font-heading font-light text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight text-foreground">
                {article.title}
              </h1>

              <p className="text-xs tracking-wide-luxe uppercase text-muted-foreground">
                Published by T Square Architects &bull; Studio Research &amp; Cost Intelligence
              </p>
            </div>

            {/* Excerpt callout */}
            {article.excerpt && (
              <div className="border-l-2 border-accent pl-4 sm:pl-6 py-2 bg-secondary/30 italic text-foreground/90 font-serif text-base sm:text-lg leading-relaxed">
                "{article.excerpt}"
              </div>
            )}

            {/* Body Content */}
            <div className="pt-4 border-t border-border">
              {renderArticleContent(article.content)}
            </div>

            {/* PRINT-ONLY FOOTER */}
            <div className="hidden print:block pt-8 mt-12 border-t border-neutral-300 text-xs text-neutral-600">
              <div className="flex justify-between items-center">
                <p>&copy; {new Date().getFullYear()} T Square Architects. All rights reserved. Prepared for client consultation.</p>
                <p>{CONTACT_INFO.website} &bull; Mumbai, Maharashtra</p>
              </div>
            </div>

            {/* On-Screen Consultation CTA (Hidden in print) */}
            <div className="no-print pt-8 mt-10 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-secondary/40 p-6 sm:p-8">
              <div>
                <p className="font-heading text-lg sm:text-xl text-foreground">
                  Need customized estimates or drawings for your site?
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Our architecture directors prepare transparent BOQs, concept plans, and 3D walkthroughs.
                </p>
              </div>

              <button
                onClick={() => {
                  onClose();
                  if (onConsultation) {
                    onConsultation();
                  } else {
                    const el = document.getElementById('contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="px-6 py-3 bg-foreground text-background text-xs tracking-wide-luxe uppercase hover:bg-accent hover:text-foreground transition-colors font-medium text-center shrink-0 inline-flex items-center justify-center gap-2"
              >
                <span>Request Feasibility</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
