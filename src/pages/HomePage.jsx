import React, { useState, useEffect, lazy, Suspense } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/Hero';

const loadStudioSection = () => import('../components/StudioSection');
const loadSelectedWorkSection = () => import('../components/SelectedWorkSection');
const loadCapabilitiesSection = () => import('../components/CapabilitiesSection');
const loadPhilosophySection = () => import('../components/PhilosophySection');
const loadProcessSection = () => import('../components/ProcessSection');
const loadMaterialSection = () => import('../components/MaterialSection');
const loadWhyUsSection = () => import('../components/WhyUsSection');
const loadJournalSection = () => import('../components/JournalSection');
const loadTestimonialsSection = () => import('../components/TestimonialsSection');
const loadContactSection = () => import('../components/ContactSection');

const StudioSection = lazy(() => loadStudioSection().then((m) => ({ default: m.StudioSection })));
const SelectedWorkSection = lazy(() => loadSelectedWorkSection().then((m) => ({ default: m.SelectedWorkSection })));
const CapabilitiesSection = lazy(() => loadCapabilitiesSection().then((m) => ({ default: m.CapabilitiesSection })));
const PhilosophySection = lazy(() => loadPhilosophySection().then((m) => ({ default: m.PhilosophySection })));
const ProcessSection = lazy(() => loadProcessSection().then((m) => ({ default: m.ProcessSection })));
const MaterialSection = lazy(() => loadMaterialSection().then((m) => ({ default: m.MaterialSection })));
const WhyUsSection = lazy(() => loadWhyUsSection().then((m) => ({ default: m.WhyUsSection })));
const JournalSection = lazy(() => loadJournalSection().then((m) => ({ default: m.JournalSection })));
const TestimonialsSection = lazy(() => loadTestimonialsSection().then((m) => ({ default: m.TestimonialsSection })));
const ContactSection = lazy(() => loadContactSection().then((m) => ({ default: m.ContactSection })));
const ProjectModal = lazy(() => import('../components/ProjectModal').then((m) => ({ default: m.ProjectModal })));

export function HomePage() {
  const [selectedProject, setSelectedProject] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const preloadBelowFold = () => {
      loadStudioSection();
      loadSelectedWorkSection();
      loadCapabilitiesSection();
      loadPhilosophySection();
      loadProcessSection();
      loadMaterialSection();
      loadWhyUsSection();
      loadJournalSection();
      loadTestimonialsSection();
      loadContactSection();
    };
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preloadBelowFold, { timeout: 800 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(preloadBelowFold, 150);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const timer = setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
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
      <Suspense fallback={null}>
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
      </Suspense>

      {/* Project Detail Modal */}
      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onBookConsultation={() => {
              setSelectedProject(null);
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </Suspense>
      )}
    </main>
  );
}
