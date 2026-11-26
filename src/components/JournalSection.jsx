import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, BookOpen, Clock, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MotionReveal } from './MotionReveal';
import { JOURNAL_ARTICLES } from '../data/tsquareData';
import { JournalModal } from './JournalModal';

const FEATURED_SLUGS = [
  '2-bhk-interior-design-cost-in-mumbai',
  '3-bhk-interior-design-cost-in-mumbai',
  'plywood-vs-mdf-vs-hdhmr',
  'luxury-interior-design-cost-in-mumbai'
];

export function JournalSection({ onBookConsultation }) {
  const [selectedArticle, setSelectedArticle] = useState(null);

  // Retrieve the 4 featured articles from the dataset
  const featuredArticles = FEATURED_SLUGS
    .map(slug => JOURNAL_ARTICLES.find(a => a.slug === slug))
    .filter(Boolean);

  // Fallback to first 4 articles if any slug doesn't match
  const displayArticles = featuredArticles.length === 4
    ? featuredArticles
    : JOURNAL_ARTICLES.slice(0, 4);

  return (
    <section id="journals" className="bg-background py-20 sm:py-24 md:py-36 border-t border-border/50 relative overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 md:px-10">
        {/* Section Tracker Tag */}
        <MotionReveal>
          <div className="flex items-center gap-4 mb-10 md:mb-14">
            <span className="text-[11px] tracking-luxe uppercase text-muted-foreground font-mono">
              08 — Journals
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>
        </MotionReveal>

        {/* Section Heading & Link to Full Journal */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-16">
          <MotionReveal>
            <h2 className="font-heading font-light leading-[1.05] text-balance text-[clamp(2.25rem,5.5vw,4.75rem)] text-foreground">
              Notes on space,
              <span className="italic text-muted-foreground block sm:inline">
                {' '}material and cost.
              </span>
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground font-light mt-4 max-w-xl leading-relaxed">
              Transparent cost breakdowns, coastal material intelligence, and architectural advisory guides written by our studio for Mumbai homeowners.
            </p>
          </MotionReveal>

        </div>

        {/* 4 Journals Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayArticles.map((article, index) => (
            <MotionReveal key={article.slug || index} delay={0.05 * index}>
              <div
                onClick={() => setSelectedArticle(article)}
                className="group relative h-full flex flex-col justify-between p-6 sm:p-7 bg-card border border-border hover:border-foreground/50 transition-all duration-300 hover:shadow-lg cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setSelectedArticle(article);
                  }
                }}
              >
                {/* Top: Category Tag & Read Time */}
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-border/50 text-[11px] font-mono uppercase text-muted-foreground">
                    <span className="px-2 py-0.5 bg-secondary text-foreground tracking-wider text-[10px]">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px]">
                      <Clock className="w-3 h-3 text-muted-foreground/80" />
                      {article.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading font-light text-xl sm:text-2xl text-foreground group-hover:text-accent transition-colors leading-snug mb-3">
                    {article.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed line-clamp-3 mb-6">
                    {article.excerpt}
                  </p>
                </div>

                {/* Bottom Action */}
                <div className="pt-4 border-t border-border/40 flex items-center justify-between text-xs tracking-wide-luxe uppercase text-foreground group-hover:text-accent font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Read &amp; Print</span>
                  </span>
                  <div className="flex items-center gap-2 text-muted-foreground group-hover:text-accent transition-transform group-hover:translate-x-1">
                    <Printer className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>

      {/* Journal Modal with Print functionality */}
      <JournalModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onConsultation={() => {
          setSelectedArticle(null);
          if (onBookConsultation) {
            onBookConsultation();
          } else {
            const el = document.getElementById('contact');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }
        }}
      />
    </section>
  );
}
