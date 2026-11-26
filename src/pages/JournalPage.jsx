import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, BookOpen, Clock, Tag, X, Share2, ArrowUpRight } from 'lucide-react';
import { MotionReveal } from '../components/MotionReveal';
import { JOURNAL_ARTICLES, JOURNAL_CATEGORIES } from '../data/tsquareData';
import { useToast } from '../components/Toast';
import { JournalModal } from '../components/JournalModal';

export function JournalPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState(null);
  const { toast } = useToast();

  const filteredArticles = JOURNAL_ARTICLES.filter((article) => {
    const matchesCat =
      selectedCategory === 'All' || article.category === selectedCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleShare = (article) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: 'Link copied to clipboard',
        description: `Ready to share "${article.title}"`,
      });
    }
  };

  return (
    <main className="bg-background pt-24 sm:pt-28 md:pt-36 pb-20 sm:pb-24 md:pb-32 px-4 sm:px-6 md:px-10 min-h-screen">
      <div className="mx-auto max-w-[1600px]">
        {/* Top Header */}
        <MotionReveal>
          <p className="text-[11px] tracking-luxe uppercase text-muted-foreground font-mono">
            The T Square Journal
          </p>
          <h1 className="mt-4 font-heading font-light leading-[1.02] text-balance text-[clamp(2.5rem,6vw,5.5rem)]">
            Notes on space,
            <span className="italic text-muted-foreground block sm:inline">
              {' '}material and cost.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-foreground/70 font-light leading-relaxed">
            An editorial resource on architecture, interiors and the craft of building in Mumbai — written by the studio for clients who value informed decisions.
          </p>
        </MotionReveal>

        {/* Filter & Search Bar */}
        <MotionReveal delay={0.1} className="mt-12 md:mt-16 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            {/* Search Input */}
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search articles on costs, plywood, marble, vastu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-secondary/50 border border-border pl-10 pr-4 py-2.5 text-base sm:text-xs placeholder:text-muted-foreground/70 focus:outline-none focus:border-foreground transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Category Filter Chips */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`px-3.5 py-1.5 text-[10px] tracking-wide-luxe uppercase border transition-all shrink-0 ${
                  selectedCategory === 'All'
                    ? 'bg-foreground text-background border-foreground font-medium'
                    : 'border-border text-muted-foreground hover:text-foreground hover:border-foreground/40'
                }`}
              >
                All Topics
              </button>
              {JOURNAL_CATEGORIES.slice(0, 5).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 text-[10px] tracking-wide-luxe uppercase border transition-all shrink-0 ${
                    selectedCategory === cat
                      ? 'bg-foreground text-background border-foreground font-medium'
                      : 'border-border text-muted-foreground hover:text-foreground hover:border-foreground/40'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </MotionReveal>

        {/* Articles Grid */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredArticles.map((article, idx) => (
              <motion.article
                key={article.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onClick={() => setActiveArticle(article)}
                className="group border border-border p-8 bg-background hover:bg-secondary/30 transition-all duration-300 flex flex-col justify-between cursor-pointer space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[10px] tracking-wide-luxe uppercase font-mono text-muted-foreground">
                    <span className="px-2 py-0.5 bg-secondary border border-border/60">
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>

                  <h2 className="font-heading font-light text-2xl md:text-3xl leading-snug group-hover:text-accent transition-colors duration-300">
                    {article.title}
                  </h2>

                  <p className="text-sm text-foreground/70 font-light leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs tracking-wide-luxe uppercase text-muted-foreground group-hover:text-foreground transition-colors">
                  <span>Read Guide</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-accent" />
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {filteredArticles.length === 0 && (
          <div className="py-20 text-center space-y-3">
            <p className="font-heading text-2xl text-muted-foreground font-light">
              No matching journal guides found.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="text-xs uppercase tracking-widest border-b border-foreground pb-0.5"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Article Detail Reader Modal with Print support */}
      <JournalModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />
    </main>
  );
}
