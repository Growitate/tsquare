import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Search, Filter, Phone, Mail, MapPin, Calendar, Clock, CheckCircle2, User, RefreshCw, Trash2, ArrowUpRight } from 'lucide-react';
import { useToast } from '../components/Toast';

export function AdminLeadsPage() {
  const [leads, setLeads] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedLead, setSelectedLead] = useState(null);
  const { toast } = useToast();

  const loadLeads = () => {
    const data = JSON.parse(localStorage.getItem('tsquare_leads') || '[]');
    if (data.length === 0) {
      // Default sample leads
      const sampleLeads = [
        {
          id: 'ENQ-MUM-892',
          name: 'Rajesh Singhania',
          phone: '+91 98201 54321',
          email: 'rajesh.singhania@group.in',
          project_location: 'Worli Sea Face, Mumbai',
          property_type: 'Apartment',
          approximate_area: '4,500 sq.ft.',
          budget: '₹1 Crore – ₹3 Crores',
          required_services: 'High-End Interiors',
          expected_start_date: 'Within 30 Days',
          message: 'Acquired a 4 BHK bare shell duplex with sea views. Looking for minimalist luxury aesthetic with Italian marble, custom acoustic panelling, and automated lighting.',
          status: 'new',
          created_at: new Date(Date.now() - 3600000 * 4).toISOString(),
        },
        {
          id: 'ENQ-THN-419',
          name: 'Dr. Priya Desai',
          phone: '+91 97690 12845',
          email: 'priya.desai@clinic.com',
          project_location: 'Vasant Vihar, Thane',
          property_type: 'Villa',
          approximate_area: '6,200 sq.ft.',
          budget: '₹3 Crores+',
          required_services: 'Architecture',
          expected_start_date: 'Immediate',
          message: 'Planning ground-up construction of a contemporary private bungalow with central courtyard, private lap pool, and landscape integration.',
          status: 'qualified',
          created_at: new Date(Date.now() - 3600000 * 28).toISOString(),
        },
      ];
      localStorage.setItem('tsquare_leads', JSON.stringify(sampleLeads));
      setLeads(sampleLeads);
    } else {
      setLeads(data);
    }
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const handleStatusChange = (leadId, newStatus) => {
    const updated = leads.map((l) =>
      l.id === leadId ? { ...l, status: newStatus } : l
    );
    setLeads(updated);
    localStorage.setItem('tsquare_leads', JSON.stringify(updated));
    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead({ ...selectedLead, status: newStatus });
    }
    toast({
      title: 'Status updated',
      description: `Lead status changed to "${newStatus}"`,
    });
  };

  const handleDeleteLead = (leadId) => {
    const updated = leads.filter((l) => l.id !== leadId);
    setLeads(updated);
    localStorage.setItem('tsquare_leads', JSON.stringify(updated));
    if (selectedLead?.id === leadId) {
      setSelectedLead(null);
    }
    toast({
      title: 'Lead removed',
      description: 'The enquiry has been deleted from records.',
    });
  };

  const filteredLeads = leads.filter((l) => {
    const matchStatus = filterStatus === 'all' || l.status === filterStatus;
    const matchSearch =
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.phone.includes(search) ||
      (l.email && l.email.toLowerCase().includes(search.toLowerCase())) ||
      (l.project_location && l.project_location.toLowerCase().includes(search.toLowerCase()));
    return matchStatus && matchSearch;
  });

  return (
    <div className="min-h-screen bg-background pt-20 sm:pt-24 pb-20 px-4 sm:px-6 md:px-10">
      <div className="mx-auto max-w-[1600px] space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6">
          <div className="space-y-1">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[10px] tracking-wide-luxe uppercase text-muted-foreground hover:text-foreground transition-colors mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Studio</span>
            </Link>
            <h1 className="font-heading font-light text-3xl md:text-4xl text-foreground">
              Consultation Enquiries &amp; Leads
            </h1>
            <p className="text-xs text-muted-foreground font-light">
              Manage client commissions, review briefs, and track engagement status.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadLeads}
              className="p-2 border border-border hover:bg-secondary text-foreground transition-colors"
              title="Refresh"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <Link
              to="/settings"
              className="px-4 py-2 border border-border text-xs tracking-wide-luxe uppercase hover:bg-foreground hover:text-background transition-colors"
            >
              Settings
            </Link>
          </div>
        </div>

        {/* Filter / Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-secondary/30 p-4 border border-border">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by client name, phone, city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-background border border-border pl-10 pr-4 py-2 text-base sm:text-xs focus:outline-none focus:border-foreground"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
            {['all', 'new', 'contacted', 'qualified', 'closed'].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1.5 text-[10px] tracking-wide-luxe uppercase border transition-colors shrink-0 ${
                  filterStatus === st
                    ? 'bg-foreground text-background border-foreground font-medium'
                    : 'border-border bg-background text-muted-foreground hover:text-foreground'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Leads List */}
          <div className="lg:col-span-6 space-y-3">
            {filteredLeads.map((lead) => {
              const isSelected = selectedLead?.id === lead.id;
              return (
                <div
                  key={lead.id}
                  onClick={() => setSelectedLead(lead)}
                  className={`p-5 border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-foreground text-background border-foreground shadow-lg'
                      : 'bg-background hover:bg-secondary/40 border-border'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`text-[9px] tracking-wide-luxe uppercase px-2 py-0.5 border font-mono ${
                          isSelected ? 'border-background/40 bg-background/10 text-background' : 'border-border bg-secondary text-foreground'
                        }`}>
                          {lead.status}
                        </span>
                        <span className={`text-[10px] font-mono ${isSelected ? 'text-background/60' : 'text-muted-foreground'}`}>
                          {lead.id}
                        </span>
                      </div>

                      <h3 className="font-heading text-xl font-light mt-2">
                        {lead.name}
                      </h3>
                      <p className={`text-xs mt-1 ${isSelected ? 'text-background/70' : 'text-muted-foreground'}`}>
                        {lead.property_type} &bull; {lead.project_location || 'Mumbai'} &bull; {lead.budget}
                      </p>
                    </div>

                    <p className={`text-[10px] font-mono shrink-0 ${isSelected ? 'text-background/60' : 'text-muted-foreground'}`}>
                      {new Date(lead.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              );
            })}

            {filteredLeads.length === 0 && (
              <div className="p-12 text-center border border-dashed border-border text-muted-foreground">
                <p className="font-heading text-xl font-light">No consultation briefs found.</p>
              </div>
            )}
          </div>

          {/* Lead Detail Panel */}
          <div className="lg:col-span-6">
            {selectedLead ? (
              <div className="border border-border p-6 md:p-8 bg-background sticky top-28 space-y-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div>
                    <span className="text-[10px] tracking-wide-luxe uppercase text-muted-foreground font-mono">
                      Enquiry Details
                    </span>
                    <h2 className="font-heading text-2xl md:text-3xl font-light mt-1">
                      {selectedLead.name}
                    </h2>
                  </div>

                  <button
                    onClick={() => handleDeleteLead(selectedLead.id)}
                    className="p-2 text-red-500 hover:bg-red-50 transition-colors"
                    title="Delete lead"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Status Toggle Bar */}
                <div className="space-y-2">
                  <p className="text-[10px] tracking-wide-luxe uppercase text-muted-foreground font-mono">
                    Update Pipeline Status
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['new', 'contacted', 'qualified', 'closed'].map((st) => (
                      <button
                        key={st}
                        onClick={() => handleStatusChange(selectedLead.id, st)}
                        className={`px-3 py-1 text-[10px] tracking-wide-luxe uppercase border transition-colors ${
                          selectedLead.status === st
                            ? 'bg-foreground text-background border-foreground font-medium'
                            : 'border-border text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y border-border text-xs">
                  <div>
                    <p className="text-muted-foreground font-mono uppercase text-[9px]">Phone</p>
                    <a href={`tel:${selectedLead.phone}`} className="font-medium hover:underline mt-0.5 block">
                      {selectedLead.phone}
                    </a>
                  </div>
                  <div>
                    <p className="text-muted-foreground font-mono uppercase text-[9px]">Email</p>
                    <a href={`mailto:${selectedLead.email}`} className="font-medium hover:underline mt-0.5 block truncate">
                      {selectedLead.email || 'N/A'}
                    </a>
                  </div>
                  <div>
                    <p className="text-muted-foreground font-mono uppercase text-[9px]">Location</p>
                    <p className="font-medium mt-0.5">{selectedLead.project_location || 'Mumbai'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground font-mono uppercase text-[9px]">Scale / Area</p>
                    <p className="font-medium mt-0.5">{selectedLead.approximate_area || 'Unspecified'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground font-mono uppercase text-[9px]">Property Type</p>
                    <p className="font-medium mt-0.5">{selectedLead.property_type}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground font-mono uppercase text-[9px]">Budget Range</p>
                    <p className="font-medium mt-0.5">{selectedLead.budget}</p>
                  </div>
                </div>

                {/* Brief Message */}
                {selectedLead.message && (
                  <div className="space-y-2">
                    <p className="text-[10px] tracking-wide-luxe uppercase text-muted-foreground font-mono">
                      Client Brief &amp; Site Notes
                    </p>
                    <p className="p-4 bg-secondary/50 border border-border text-xs leading-relaxed font-light">
                      {selectedLead.message}
                    </p>
                  </div>
                )}

                {/* Quick Action Links */}
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <a
                    href={`https://wa.me/${selectedLead.phone.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2.5 bg-foreground text-background hover:bg-accent hover:text-foreground text-[10px] tracking-wide-luxe uppercase transition-colors text-center font-medium"
                  >
                    Open WhatsApp Chat
                  </a>
                  <a
                    href={`tel:${selectedLead.phone}`}
                    className="flex-1 py-2.5 border border-border hover:bg-secondary text-[10px] tracking-wide-luxe uppercase transition-colors text-center"
                  >
                    Call Client
                  </a>
                </div>
              </div>
            ) : (
              <div className="border border-border p-12 text-center text-muted-foreground bg-secondary/10">
                <p className="font-heading text-2xl font-light">Select an enquiry to view full brief</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
