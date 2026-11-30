import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, MessageSquare, Send, Mail, MapPin } from 'lucide-react';
import { MotionReveal } from './MotionReveal';
import { useToast } from './Toast';
import { PROPERTY_TYPES, REQUIRED_SERVICES_LIST, BUDGET_RANGES, CONTACT_INFO } from '../data/tsquareData';

const inputClass = "w-full bg-transparent border-b border-background/20 py-3.5 text-base sm:text-sm placeholder:text-background/40 focus:outline-none focus:border-background transition-colors text-background";

const INITIAL_FORM_DATA = {
  name: '',
  phone: '',
  email: '',
  project_location: '',
  property_type: 'Apartment',
  approximate_area: '',
  budget: '₹50 Lakhs – ₹1 Crore',
  required_services: 'High-End Interiors',
  expected_start_date: '',
  message: '',
};

function buildWhatsAppEnquiryUrl(lead) {
  const lines = [
    'Hello T Square Architects, I would like to submit a consultation enquiry:',
    '',
    `*Enquiry ID:* ${lead.id}`,
    `*Name:* ${lead.name.trim()}`,
    `*Phone:* ${lead.phone.trim()}`,
    lead.email.trim() ? `*Email:* ${lead.email.trim()}` : null,
    lead.project_location.trim() ? `*Project Location:* ${lead.project_location.trim()}` : null,
    `*Property Type:* ${lead.property_type}`,
    lead.approximate_area.trim() ? `*Approx. Area:* ${lead.approximate_area.trim()}` : null,
    `*Expected Budget:* ${lead.budget}`,
    `*Required Services:* ${lead.required_services}`,
    lead.expected_start_date.trim() ? `*Start Timeline:* ${lead.expected_start_date.trim()}` : null,
    lead.message.trim() ? `*Project Brief:* ${lead.message.trim()}` : null,
  ].filter((line) => line !== null);

  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function ContactSection() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState('');
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  const handleChange = (field, val) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim()) {
      toast({
        title: 'Missing required details',
        description: 'Please provide at least your name and contact phone number.',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);

    try {
      const newLead = {
        id: 'ENQ-' + Date.now().toString(36).toUpperCase(),
        ...formData,
        status: 'new',
        created_at: new Date().toISOString(),
      };

      // Save enquiry to localStorage so it reflects in the Admin Leads page
      try {
        const existingLeads = JSON.parse(localStorage.getItem('tsquare_leads') || '[]');
        const safeLeads = Array.isArray(existingLeads) ? existingLeads : [];
        localStorage.setItem('tsquare_leads', JSON.stringify([newLead, ...safeLeads]));
      } catch {
        // Ignore storage errors so WhatsApp handoff still proceeds
      }

      const whatsappUrl = buildWhatsAppEnquiryUrl(newLead);
      setLastWhatsappUrl(whatsappUrl);

      // Open synchronously inside submit handler so popup blockers allow it
      const popup = window.open(whatsappUrl, '_blank');
      let navigated = Boolean(popup);
      if (popup) {
        popup.opener = null;
      } else {
        // Fallback: navigate directly if browser blocked opening a new tab
        try {
          if (window.self === window.top) {
            window.location.assign(whatsappUrl);
            navigated = true;
          } else if (window.top) {
            window.top.location.assign(whatsappUrl);
            navigated = true;
          }
        } catch {
          // Cross-origin iframe blocked top navigation; rely on the inline WhatsApp button below
        }
      }

      setSubmitted(true);
      toast({
        title: navigated ? 'Opening WhatsApp...' : 'Enquiry ready for WhatsApp',
        description: navigated
          ? 'Please tap Send in WhatsApp to deliver your brief to our studio.'
          : 'Automatic redirect was blocked by your browser. Click "Open in WhatsApp" below to send.',
      });

      setFormData(INITIAL_FORM_DATA);
    } catch (err) {
      toast({
        title: 'Could not send message',
        description: 'Please try again or contact us directly via WhatsApp/Email.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-foreground text-background py-20 sm:py-24 md:py-40 px-4 sm:px-6 md:px-10">
      <div className="mx-auto max-w-[1600px]">
        {/* Section Header */}
        <MotionReveal>
          <div className="flex items-center gap-4 mb-14">
            <span className="text-[11px] tracking-luxe uppercase text-background/50">
              10 — Contact
            </span>
            <span className="h-px flex-1 bg-background/20" />
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left Column Info */}
          <div className="lg:col-span-5">
            <MotionReveal>
              <h2 className="font-heading font-light leading-[1] text-balance text-[clamp(2.5rem,6vw,5.5rem)]">
                Let’s create
                <span className="block italic text-background/60">
                  something exceptional.
                </span>
              </h2>
            </MotionReveal>

            <MotionReveal delay={0.1}>
              <p className="mt-8 text-base text-background/65 font-light leading-relaxed max-w-md">
                Share your brief and our team will respond with next steps. Every enquiry is reviewed personally — no call centres, no templates.
              </p>
            </MotionReveal>

            <MotionReveal delay={0.15}>
              <div className="mt-12 space-y-6">
                <div>
                  <a
                    href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-3 text-[11px] tracking-wide-luxe uppercase border-b border-background/40 pb-1 hover:text-accent hover:border-accent transition-colors font-mono"
                  >
                    <span>Chat on WhatsApp &rarr;</span>
                  </a>
                </div>

                <div className="pt-2">
                  <p className="text-[11px] tracking-wide-luxe uppercase text-background/40 font-mono">
                    Direct Studio Lines
                  </p>
                  <div className="mt-2 space-y-1.5 text-sm font-light text-background/90">
                    <p className="flex items-center gap-2">
                      <span className="text-background/50 text-[11px] uppercase font-mono tracking-wider w-24">Ar. Gaurav:</span>
                      <a href="tel:+917588350128" className="hover:text-accent transition-colors font-mono tracking-wide">+91 75883 50128</a>
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="text-background/50 text-[11px] uppercase font-mono tracking-wider w-24">Ar. Ajay:</span>
                      <a href="tel:+918355819809" className="hover:text-accent transition-colors font-mono tracking-wide">+91 83558 19809</a>
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <p className="text-[11px] tracking-wide-luxe uppercase text-background/40 font-mono">
                    Book a Consultation
                  </p>
                  <a
                    href="mailto:tsquarearchitectss@gmail.com"
                    className="mt-1 inline-block text-base hover:text-accent transition-colors font-light font-mono"
                  >
                    tsquarearchitectss@gmail.com
                  </a>
                </div>

                <div>
                  <p className="text-[11px] tracking-wide-luxe uppercase text-background/40 font-mono">
                    Studio Locations
                  </p>
                  <p className="mt-1 text-sm text-background/80 font-light">
                    Mumbai &bull; Thane &bull; Alibaug &bull; Pan-Maharashtra
                  </p>
                </div>
              </div>
            </MotionReveal>
          </div>

          {/* Right Column Form */}
          <div className="lg:col-span-7">
            <MotionReveal delay={0.1}>
              <form onSubmit={handleSubmit} className="space-y-8 bg-background/[0.02] p-4 sm:p-8 md:p-10 border border-background/10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                  <div>
                    <label className="block text-[10px] tracking-wide-luxe uppercase text-background/50 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anand Mahindra"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-wide-luxe uppercase text-background/50 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                  <div>
                    <label className="block text-[10px] tracking-wide-luxe uppercase text-background/50 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-wide-luxe uppercase text-background/50 mb-1">
                      Project Location / City
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Worli, Bandra, Powai, Thane"
                      value={formData.project_location}
                      onChange={(e) => handleChange('project_location', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
                  <div>
                    <label className="block text-[10px] tracking-wide-luxe uppercase text-background/50 mb-1">
                      Property Type
                    </label>
                    <select
                      value={formData.property_type}
                      onChange={(e) => handleChange('property_type', e.target.value)}
                      className={`${inputClass} cursor-pointer [&>option]:bg-foreground [&>option]:text-background`}
                    >
                      {PROPERTY_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-wide-luxe uppercase text-background/50 mb-1">
                      Approx. Area (Sq.Ft.)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 2,400 sq.ft."
                      value={formData.approximate_area}
                      onChange={(e) => handleChange('approximate_area', e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-wide-luxe uppercase text-background/50 mb-1">
                      Expected Budget
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => handleChange('budget', e.target.value)}
                      className={`${inputClass} cursor-pointer [&>option]:bg-foreground [&>option]:text-background`}
                    >
                      {BUDGET_RANGES.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                  <div>
                    <label className="block text-[10px] tracking-wide-luxe uppercase text-background/50 mb-1">
                      Required Services
                    </label>
                    <select
                      value={formData.required_services}
                      onChange={(e) => handleChange('required_services', e.target.value)}
                      className={`${inputClass} cursor-pointer [&>option]:bg-foreground [&>option]:text-background`}
                    >
                      {REQUIRED_SERVICES_LIST.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-wide-luxe uppercase text-background/50 mb-1">
                      Estimated Start Timeline
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Immediate / Next 1-2 Months"
                      value={formData.expected_start_date}
                      onChange={(e) => handleChange('expected_start_date', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-wide-luxe uppercase text-background/50 mb-1">
                    Project Brief / Notes
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your spatial vision, requirements, or site nuances..."
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {submitted && lastWhatsappUrl && (
                  <div className="p-4 border border-accent/40 bg-background/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <p className="text-xs text-background/85 font-light leading-relaxed">
                        Your brief is ready on WhatsApp. If WhatsApp didn&apos;t open automatically, click to send it now.
                      </p>
                    </div>
                    <a
                      href={lastWhatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-accent text-foreground text-[10px] tracking-wide-luxe uppercase font-medium hover:bg-background transition-colors"
                    >
                      <span>Open in WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-[11px] text-background/50 font-light">
                    Protected by strict confidentiality &bull; Direct Architect Review
                  </p>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto px-9 py-4 bg-background text-foreground text-[11px] tracking-wide-luxe uppercase hover:bg-accent hover:text-foreground transition-all duration-300 font-medium disabled:opacity-50 flex items-center justify-center gap-2 group"
                  >
                    {loading ? (
                      <span>Opening WhatsApp...</span>
                    ) : (
                      <>
                        <span>Submit Consultation Brief</span>
                        <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
