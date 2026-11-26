import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { StudioSection } from '../components/StudioSection';
import { CapabilitiesSection } from '../components/CapabilitiesSection';
import { SelectedWorkSection } from '../components/SelectedWorkSection';
import { PhilosophySection } from '../components/PhilosophySection';
import { ProcessSection } from '../components/ProcessSection';
import { MaterialSection } from '../components/MaterialSection';
import { WhyUsSection } from '../components/WhyUsSection';
import { JournalSection } from '../components/JournalSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { ContactSection } from '../components/ContactSection';
import { ProjectModal } from '../components/ProjectModal';

export function HomePage() {
  const [selectedProject, setSelectedProject] = useState(null);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const timer = setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [location.hash]);

  const handleSelectService = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="relative">
      <Hero />
      <StudioSection />
      <SelectedWorkSection onSelectProject={setSelectedProject} />
      <CapabilitiesSection onSelectService={handleSelectService} />
      <PhilosophySection />
      <ProcessSection />
      <MaterialSection onBookConsultation={handleSelectService} />
      <WhyUsSection />
      <JournalSection onBookConsultation={handleSelectService} />
      <TestimonialsSection />
      <ContactSection />

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onBookConsultation={() => {
          setSelectedProject(null);
          const el = document.getElementById('contact');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />
    </main>
  );
}
