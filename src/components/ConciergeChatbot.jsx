import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles, ArrowRight, CheckCircle2, Building, Home, Trees, Briefcase } from 'lucide-react';
import { CONCIERGE_KNOWLEDGE, PROJECTS } from '../data/tsquareData';
import { useToast } from './Toast';

export function ConciergeChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTeaser, setShowTeaser] = useState(true);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: CONCIERGE_KNOWLEDGE.assistantIntro,
      time: 'Just now',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [matchedProject, setMatchedProject] = useState(null);
  const messagesEndRef = useRef(null);
  const { toast } = useToast();

  const quickPrompts = [
    { label: 'Residential Interiors', query: 'I am looking for luxury interior design for my apartment in Mumbai' },
    { label: 'Villa Architecture', query: 'I want to build a private bungalow / villa in Maharashtra' },
    { label: 'Commercial & Office', query: 'Need turnkey architectural design for our commercial space' },
    { label: 'Cost & Budgeting', query: 'What are the approximate architectural and turnkey interior costs?' },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();

      // Disable Lenis background scroll while chat modal is open
      if (typeof window !== 'undefined' && window.__lenis) {
        window.__lenis.stop();
      }
      const prevHtmlOverflow = document.documentElement.style.overflow;
      const prevBodyOverflow = document.body.style.overflow;

      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') setIsOpen(false);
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
  }, [messages, isOpen, isTyping]);

  const handleOpenChat = () => {
    setIsOpen(true);
    setShowTeaser(false);
  };

  const handleSendMessage = async (textToSend) => {
    const text = (textToSend || inputText).trim();
    if (!text) return;

    // Add user message
    const newMessages = [...messages, { role: 'user', content: text, time: 'Just now' }];
    setMessages(newMessages);
    setInputText('');
    setIsTyping(true);

    const lower = text.toLowerCase();
    let responseText = '';
    let foundProject = null;

    if (lower.includes('villa') || lower.includes('bungalow') || lower.includes('garden') || lower.includes('landscape')) {
      foundProject = PROJECTS.find((p) => p.id === 'serene-garden-villa');
      responseText = "We specialize in tailored villa and landscape architecture across Mumbai, Alibaug, and Pune. We coordinate everything from structural zoning and MCGM approvals to turnkey execution. Here is a showcase of a private villa project we recently delivered.";
    } else if (lower.includes('interior') || lower.includes('apartment') || lower.includes('flat') || lower.includes('bhk')) {
      foundProject = PROJECTS.find((p) => p.id === 'marble-walnut-residence');
      responseText = "Our interior architecture practice focuses on material honesty, bespoke Italian marble, custom walnut joinery, and warm layered lighting. Here is our Bandra penthouse residence.";
    } else if (lower.includes('commercial') || lower.includes('office') || lower.includes('lobby') || lower.includes('hospitality')) {
      foundProject = PROJECTS.find((p) => p.id === 'the-brass-lobby');
      responseText = "For commercial and corporate commissions, we combine striking architectural identity with rigorous space planning and acoustic detailing.";
    } else if (lower.includes('cost') || lower.includes('price') || lower.includes('budget') || lower.includes('rate') || lower.includes('fee')) {
      responseText = "Our luxury turnkey interior commissions typically range from ₹2,500 to ₹5,500+ per sq.ft., while full architectural design starts at standard council percentages. Would you like us to prepare a personalized scope estimate for your site?";
    } else if (lower.includes('finance') || lower.includes('loan') || lower.includes('fund') || lower.includes('assistant') || lower.includes('assistance')) {
      responseText = "We provide dedicated financial assistance for our clients, having facilitated financing for 30+ completed architecture and interior commissions. Would you like our advisory team to guide you through available funding options and milestone-based payment schedules?";
    } else {
      foundProject = PROJECTS.find((p) => p.id === 'the-concrete-pavilion');
      responseText = "Thank you for sharing your project details. Ar. Gaurav Baisane and our senior architects review every commission brief to align on spatial intent, schedule, and execution feasibility.";
    }

    if (foundProject) {
      setMatchedProject(foundProject);
    }

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: responseText,
          time: 'Just now',
        },
      ]);
    }, 900);
  };

  const handleBookDirect = () => {
    setIsOpen(false);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Floating Teaser Banner */}
      <AnimatePresence>
        {showTeaser && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ delay: 1.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-20 right-3.5 sm:bottom-24 sm:right-5 md:bottom-28 md:right-8 z-40 w-[260px] sm:w-auto max-w-[calc(100vw-2rem)] sm:max-w-sm bg-background/95 backdrop-blur-xl border border-border/80 shadow-2xl p-3 sm:p-4 md:p-5"
          >
            <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-accent" strokeWidth={1.5} />
                <span className="text-[9px] sm:text-[10px] tracking-wide-luxe uppercase text-muted-foreground font-mono">
                  T Square Concierge
                </span>
              </div>
              <button
                onClick={() => setShowTeaser(false)}
                className="text-muted-foreground hover:text-foreground transition-colors p-0.5 -mr-0.5"
                aria-label="Dismiss banner"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="font-heading text-[13px] sm:text-base md:text-lg leading-snug text-foreground font-light">
              Planning a project in Mumbai or Thane? Let's talk about how we can bring it to life.
            </p>

            <button
              onClick={handleOpenChat}
              className="mt-2 sm:mt-3 text-[10px] sm:text-[11px] tracking-wide-luxe uppercase border-b border-foreground/40 pb-0.5 hover:text-accent hover:border-accent transition-colors font-medium flex items-center gap-1.5"
            >
              <span>Start the conversation</span>
              <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Circular Launcher Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            key="launcher"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ delay: 0.6, duration: 0.4 }}
            onClick={handleOpenChat}
            aria-label="Open design concierge chat"
            className="fixed fab-bottom fab-right z-40 flex items-center justify-center w-14 h-14 rounded-full bg-foreground text-background shadow-2xl hover:bg-accent hover:text-foreground transition-all duration-300 group touch-manipulation"
          >
            <MessageSquare className="w-6 h-6" strokeWidth={1.25} />
            <span className="absolute inset-0 rounded-full bg-accent/30 animate-ping opacity-0 group-hover:opacity-100" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Concierge Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent="true"
            className="fixed inset-x-0 bottom-0 sm:inset-x-auto sm:bottom-6 sm:right-6 z-50 w-full sm:w-[420px] h-[100dvh] sm:h-[620px] sm:max-h-[85vh] bg-background border border-border shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header with Safe Area Top on Mobile */}
            <div className="flex items-center justify-between px-4 sm:px-5 pt-[max(0.875rem,env(safe-area-inset-top,0px))] pb-3 sm:py-4 bg-foreground text-background shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-accent" strokeWidth={1.5} />
                    <span className="text-[10px] tracking-wide-luxe uppercase text-background/60 font-mono">
                      T Square Concierge
                    </span>
                  </div>
                  <p className="font-heading text-lg font-light mt-0.5">
                    Design Consultation
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2 -mr-1 text-background/70 hover:text-background transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Transcript Area */}
            <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4 bg-background grain">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-foreground text-background'
                        : 'bg-secondary/70 text-foreground border border-border/70 font-light'
                    }`}
                  >
                    <p>{msg.content}</p>
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-center gap-1.5 pl-2 py-2">
                  {[0, 1, 2].map((dot) => (
                    <motion.span
                      key={dot}
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: dot * 0.2 }}
                      className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60"
                    />
                  ))}
                </div>
              )}

              {/* Matched Project Card */}
              {matchedProject && (
                <div className="pt-2">
                  <p className="text-[10px] tracking-wide-luxe uppercase text-muted-foreground mb-2 font-mono">
                    A project like yours
                  </p>
                  <div className="relative aspect-[16/10] overflow-hidden border border-border group bg-muted">
                    <img
                      src={matchedProject.image}
                      alt={`${matchedProject.name} — ${matchedProject.location}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3 text-background">
                      <p className="font-heading text-lg leading-tight">
                        {matchedProject.name}
                      </p>
                      <p className="text-[10px] tracking-wide-luxe uppercase text-background/70 mt-0.5">
                        {matchedProject.location} &bull; {matchedProject.area}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Quick Prompt Chips */}
              <div className="pt-2 space-y-2">
                <p className="text-[10px] tracking-wide-luxe uppercase text-muted-foreground font-mono">
                  Suggested topics
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {quickPrompts.map((qp) => (
                    <button
                      key={qp.label}
                      onClick={() => handleSendMessage(qp.query)}
                      className="text-xs px-3 py-2 sm:px-2.5 sm:py-1.5 bg-secondary/80 hover:bg-foreground hover:text-background border border-border text-foreground transition-colors text-left active:scale-[0.98] touch-manipulation"
                    >
                      {qp.label}
                    </button>
                  ))}
                </div>
              </div>

              <div ref={messagesEndRef} />
            </div>

            {/* Bottom Action / Form Bar with Safe Area Bottom */}
            <div className="border-t border-border p-3 sm:p-4 bg-background shrink-0 space-y-2.5 pb-[max(1rem,env(safe-area-inset-bottom,0px))]">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  placeholder="Ask about materials, budget, or process..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="flex-1 bg-secondary/50 border border-border px-3.5 py-2.5 text-base sm:text-xs rounded-none focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="p-2.5 sm:p-2 bg-foreground text-background hover:bg-accent hover:text-foreground transition-colors shrink-0 min-w-[42px] min-h-[42px] flex items-center justify-center touch-manipulation"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

              <button
                onClick={handleBookDirect}
                className="w-full py-2.5 sm:py-2 bg-accent/20 hover:bg-accent/30 text-foreground text-[10px] tracking-wide-luxe uppercase border border-accent/40 transition-colors flex items-center justify-center gap-1.5 font-medium touch-manipulation"
              >
                <span>Jump to Comprehensive Brief Form &rarr;</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
