import React, { Suspense, useEffect } from 'react';
import { Hero } from './sections/Hero';
import { Capabilities } from './sections/Capabilities';
import { Process } from './sections/Process';
import { TechStack } from './sections/TechStack';
import { Testimonials } from './sections/Testimonials';
import { CTA } from './sections/CTA';
import { Footer } from './sections/Footer';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { usePerformanceMode } from './hooks/usePerformanceMode';
import { Settings } from 'lucide-react';
import { Navbar } from './components/ui/Navbar';
import { AboutUs } from './sections/AboutUs';
import { Careers } from './sections/Careers';
import { Blog } from './sections/Blog';
import { BlogDetail } from './components/blog/BlogDetail';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { NotFound } from './components/ui/NotFound';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Loading component
const LoadingScreen = () => (
  <div className="fixed inset-0 bg-navy-900 flex items-center justify-center z-50">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-teal-400 border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-white font-heading">Loading Cravora Solutions...</p>
    </div>
  </div>
);

// Performance toggle component
const PerformanceToggle = () => {
  const { isLiteMode, toggleLiteMode } = usePerformanceMode();

  if (import.meta.env.PROD) return null; // Hide in production

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={toggleLiteMode}
        className={`p-3 rounded-full shadow-lg transition-all duration-300 ${
          isLiteMode
            ? 'bg-green-500 hover:bg-green-600 text-white'
            : 'bg-gray-800 hover:bg-gray-700 text-white'
        }`}
        title={isLiteMode ? 'Performance Mode: ON' : 'Performance Mode: OFF'}
      >
        <Settings className="w-5 h-5" />
      </button>
    </div>
  );
};

function App() {
  useSmoothScroll();
  
  useEffect(() => {
    // Preload critical resources
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@400;500;600;700&display=swap';
    link.as = 'style';
    document.head.appendChild(link);

    // Add production analytics (example)
    if (import.meta.env.PROD) {
      // Google Analytics or other analytics service
      // Example: gtag('config', 'GA_MEASUREMENT_ID');
    }
  }, []);

  return (
    <ErrorBoundary>
      <Router>
        <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">
          <Navbar />
          <Suspense fallback={<LoadingScreen />}>
            <PerformanceToggle />
            <main>
              <Routes>
                <Route path="/" element={
                  <ErrorBoundary>
                    <Hero />
                    <Capabilities />
                    <Process />
                    <TechStack />
                    <Testimonials />
                    <CTA />
                  </ErrorBoundary>
                } />
                <Route path="/about" element={
                  <ErrorBoundary>
                    <AboutUs />
                  </ErrorBoundary>
                } />
                <Route path="/careers" element={
                  <ErrorBoundary>
                    <Careers />
                  </ErrorBoundary>
                } />
                <Route path="/blog" element={
                  <ErrorBoundary>
                    <Blog />
                  </ErrorBoundary>
                } />
                <Route path="/blog/:slug" element={
                  <ErrorBoundary>
                    <BlogDetail />
                  </ErrorBoundary>
                } />
                <Route path="*" element={<NotFound />} />
              </Routes>
              <Footer />
            </main>
          </Suspense>
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;