import React from 'react';
import { Section } from '../components/ui/Section';
import { KPI } from '../components/ui/KPI';
import { ChevronRight, Play } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactClick = () => {
    // Scroll to contact section
    scrollToSection('cta');
  };

  const handleScheduleCall = () => {
    // Open phone dialer
    window.open('tel:+919512362944', '_self');
  };

  return (
    <Section id="hero" className="relative min-h-screen flex items-center justify-center bg-grid-hirecry pt-20 sm:pt-24" padding="xl">
      {/* Hero Background Gradient, Grid, and Shapes */}
      <div className="absolute inset-0 -z-20 pointer-events-none select-none">
        {/* Blue ellipse with shadow, more visible */}
        <svg
          className="absolute right-24 bottom-16 z-0 hidden md:block"
          width="340"
          height="220"
          viewBox="0 0 340 220"
          fill="none"
        >
          <ellipse
            cx="170"
            cy="110"
            rx="140"
            ry="90"
            fill="#F8FBFF"
            filter="url(#shadow)"
          />
          <defs>
            <filter id="shadow" x="0" y="0" width="340" height="220">
              <feDropShadow dx="0" dy="0" stdDeviation="16" floodColor="#3ABFF8" floodOpacity="0.25" />
            </filter>
          </defs>
        </svg>
        {/* Decorative SVG shapes */}
        <svg className="absolute right-32 top-24 opacity-30 hidden md:block" width="120" height="120" viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="60" fill="#A259C6" fillOpacity="0.12"/></svg>
        <svg className="absolute right-10 bottom-32 opacity-20 hidden md:block" width="80" height="80" viewBox="0 0 80 80" fill="none"><rect width="80" height="80" rx="24" fill="#7B2FF2" fillOpacity="0.10"/></svg>
      </div>
      
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile Layout */}
        <div className="lg:hidden">
          {/* Hero Content */}
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 leading-tight" style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}>
              Cravora Solutions —<br />
              Ship <span className="text-[#A259C6]">Faster.</span>
              <span className="text-[#A259C6]"> Smarter.</span>
              <span className="text-[#A259C6]"> Safer.</span>
            </h1>
            
            <p className="text-base sm:text-lg text-gray-500 mb-6 max-w-md mx-auto leading-relaxed">
              We build cutting-edge digital solutions that drive measurable results. From concept to deployment, we deliver with confidence.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col gap-3 mb-8">
              <button 
                onClick={handleContactClick}
                className="w-full px-6 py-4 rounded-full font-bold text-base text-white bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] shadow-md hover:scale-105 active:scale-95 transition-all duration-300 touch-manipulation min-h-[52px] flex items-center justify-center"
              >
                <span className="flex items-center justify-center gap-2">
                  View Our Work
                  <ChevronRight className="w-5 h-5" />
                </span>
              </button>
              <button 
                onClick={handleScheduleCall}
                className="w-full px-6 py-4 rounded-full font-bold text-base text-[#A259C6] bg-white border border-[#A259C6] shadow hover:bg-[#f3eafd] hover:scale-105 active:scale-95 transition-all duration-300 touch-manipulation min-h-[52px] flex items-center justify-center"
              >
                <span className="flex items-center justify-center gap-2">
                  <Play className="w-5 h-5" />
                  Start a Project
                </span>
              </button>
            </div>
          </div>
          
          {/* KPIs - Mobile Layout */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="rounded-2xl bg-white/80 shadow p-4 flex flex-col items-center border border-gray-100 min-h-[80px] justify-center">
              <KPI value={99} suffix="%" label="UPTIME GUARANTEE" className="text-[#A259C6] text-2xl font-bold" />
            </div>
            <div className="rounded-2xl bg-white/80 shadow p-4 flex flex-col items-center border border-gray-100 min-h-[80px] justify-center">
              <KPI value={95} suffix="+" label="CLIENT NPS SCORE" className="text-[#A259C6] text-2xl font-bold" />
            </div>
          </div>
          
          {/* Trusted by logos */}
          <div className="text-center mb-8">
            <span className="text-gray-400 text-sm mb-4 block">Trusted by 50+ startups and enterprises</span>
            <div className="flex flex-wrap gap-4 justify-center items-center">
              <img 
                src="/jay_rubber_logo_retina.png" 
                alt="Ajay Rubber Logo" 
                className="h-8 object-contain touch-manipulation"
              />
              {/* <svg width="24" height="24" fill="none" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#E9D8FD"/><text x="16" y="21" text-anchor="middle" fill="#A259C6" font-size="14" font-family="sans-serif">B2</text></svg> */}
              <img 
                src="/dr-enterprise-logo.png" 
                alt="DR-Enterprise Logo" 
                className="h-10 object-contain touch-manipulation"
              />
              {/* <svg width="24" height="24" fill="none" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#E9D8FD"/><text x="16" y="21" text-anchor="middle" fill="#A259C6" font-size="14" font-family="sans-serif">B4</text></svg> */}
              <img 
                src="/k.b_logo.png" 
                alt="KB Logo" 
                className="h-10 object-contain brightness-110 contrast-125 touch-manipulation"
              />
            </div>
          </div>
          
          {/* Astronaut Image - Mobile */}
          <div className="flex justify-center">
            <img 
              src="/astronaut.png" 
              alt="Astronaut Mascot" 
              className="w-48 sm:w-64 max-w-full animate-float z-10 pointer-events-none select-none relative touch-manipulation"
              style={{ filter: 'drop-shadow(0 8px 32px rgba(162,89,198,0.18))' }}
            />
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          {/* Left: Content */}
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left max-w-2xl lg:max-w-none">
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold mb-4 sm:mb-6 leading-tight" style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}>
              Cravora Solutions —<br />
              Ship <span className="text-[#A259C6]">Faster.</span>
              <span className="text-[#A259C6]"> Smarter.</span>
              <span className="text-[#A259C6]"> Safer.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-500 mb-6 sm:mb-8 max-w-2xl leading-relaxed">
              We build cutting-edge digital solutions that drive measurable results. From concept to deployment, we deliver with confidence.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8 sm:mb-12 w-full max-w-sm sm:max-w-none">
              <button 
                onClick={handleContactClick}
                className="w-full sm:w-auto px-6 sm:px-8 py-4 rounded-full font-bold text-sm sm:text-base text-white bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] shadow-md hover:scale-105 active:scale-95 transition-all duration-300 touch-manipulation min-h-[52px] flex items-center justify-center"
              >
                <span className="flex items-center justify-center gap-2">
                  View Our Work
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
              </button>
              <button 
                onClick={handleScheduleCall}
                className="w-full sm:w-auto px-6 sm:px-8 py-4 rounded-full font-bold text-sm sm:text-base text-[#A259C6] bg-white border border-[#A259C6] shadow hover:bg-[#f3eafd] hover:scale-105 active:scale-95 transition-all duration-300 touch-manipulation min-h-[52px] flex items-center justify-center"
              >
                <span className="flex items-center justify-center gap-2">
                  <Play className="w-4 h-4 sm:w-5 sm:h-5" />
                  Start a Project
                </span>
              </button>
            </div>
            
            {/* KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-3xl mx-auto lg:mx-0 w-full">
              <div className="rounded-2xl bg-white/80 shadow p-4 sm:p-6 flex flex-col items-center border border-gray-100 min-h-[80px] sm:min-h-[100px] justify-center">
                <KPI value={150} suffix="+" label="Projects Delivered" className="text-[#A259C6] text-xl sm:text-2xl md:text-3xl font-bold" />
              </div>
              <div className="rounded-2xl bg-white/80 shadow p-4 sm:p-6 flex flex-col items-center border border-gray-100 min-h-[80px] sm:min-h-[100px] justify-center">
                <KPI value={99} suffix="%" label="Uptime Guarantee" className="text-[#A259C6] text-xl sm:text-2xl md:text-3xl font-bold" />
              </div>
              <div className="rounded-2xl bg-white/80 shadow p-4 sm:p-6 flex flex-col items-center border border-gray-100 min-h-[80px] sm:min-h-[100px] justify-center sm:col-span-1">
                <KPI value={95} suffix="+" label="Client NPS Score" className="text-[#A259C6] text-xl sm:text-2xl md:text-3xl font-bold" />
              </div>
            </div>
            
            {/* Trusted by logos */}
            <div className="mt-8 sm:mt-12 flex flex-col items-center lg:items-start w-full">
              <span className="text-gray-400 text-xs sm:text-sm mb-4 sm:mb-6">Trusted by 50+ startups and enterprises</span>
              <div className="flex flex-wrap gap-4 sm:gap-6 lg:gap-8 items-center justify-center lg:justify-start w-full">
                <img 
                  src="/jay_rubber_logo_retina.png" 
                  alt="Ajay Rubber Logo" 
                  className="h-8 sm:h-10 md:h-12 object-contain touch-manipulation"
                />
                {/* <svg width="24" height="24" className="sm:w-8 sm:h-8" fill="none" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#E9D8FD"/><text x="16" y="21" text-anchor="middle" fill="#A259C6" font-size="14" font-family="sans-serif">B2</text></svg> */}
                <img 
                  src="/dr-enterprise-logo.png" 
                  alt="DR-Enterprise Logo" 
                  className="h-10 sm:h-12 md:h-16 object-contain touch-manipulation"
                />
                {/* <svg width="24" height="24" className="sm:w-8 sm:h-8" fill="none" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#E9D8FD"/><text x="16" y="21" text-anchor="middle" fill="#A259C6" font-size="14" font-family="sans-serif">B4</text></svg> */}
                <img 
                  src="/k.b_logo.png" 
                  alt="KB Logo" 
                  className="h-10 sm:h-12 md:h-16 object-contain brightness-110 contrast-125 touch-manipulation"
                />
              </div>
            </div>
          </div>
          
          {/* Right: Astronaut and Cloud */}
          <div className="flex-1 flex flex-col items-center justify-center relative min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] w-full mt-8 lg:mt-0">
            {/* Floating Astronaut Image */}
            <img 
              src="/astronaut.png" 
              alt="Astronaut Mascot" 
              className="w-48 sm:w-64 md:w-80 lg:w-96 xl:w-[32rem] max-w-full animate-float z-10 pointer-events-none select-none relative touch-manipulation"
              style={{ filter: 'drop-shadow(0 8px 32px rgba(162,89,198,0.18))', bottom: '2rem' }}
            />
          </div>
        </div>
      </div>
    </Section>
  );
};