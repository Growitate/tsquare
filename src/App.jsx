import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ConciergeChatbot } from './components/ConciergeChatbot';
import { ToastProvider } from './components/Toast';
import { SmoothScrollProvider } from './components/SmoothScroll';
import { ScrollProgress } from './components/ScrollProgress';
import { SectionTicker } from './components/SectionTicker';
import { HomePage } from './pages/HomePage';
import { JournalPage } from './pages/JournalPage';
import { AdminLeadsPage } from './pages/AdminLeadsPage';
import { SettingsPage } from './pages/SettingsPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { immediate: true });
      }
    }
  }, [pathname, hash]);

  return null;
}

function Layout({ children, showTicker = false }) {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background relative overflow-x-hidden">
      <ScrollToTop />
      <ScrollProgress />
      <Navbar />
      {showTicker && <SectionTicker />}
      <div className="flex-1">
        {children}
      </div>
      <Footer />
      <ConciergeChatbot />
    </div>
  );
}

export function App() {
  return (
    <ToastProvider>
      <SmoothScrollProvider>
        <BrowserRouter>
          <Routes>
            <Route
              path="/"
              element={
                <Layout showTicker={true}>
                  <HomePage />
                </Layout>
              }
            />
            <Route
              path="/journal"
              element={
                <Layout showTicker={false}>
                  <JournalPage />
                </Layout>
              }
            />
            <Route
              path="/journal/:slug"
              element={
                <Layout showTicker={false}>
                  <JournalPage />
                </Layout>
              }
            />
            <Route
              path="/admin/leads"
              element={
                <Layout showTicker={false}>
                  <AdminLeadsPage />
                </Layout>
              }
            />
            <Route
              path="/settings"
              element={
                <Layout showTicker={false}>
                  <SettingsPage />
                </Layout>
              }
            />
            <Route
              path="*"
              element={
                <Layout showTicker={false}>
                  <NotFoundPage />
                </Layout>
              }
            />
          </Routes>
        </BrowserRouter>
      </SmoothScrollProvider>
    </ToastProvider>
  );
}

export default App;
