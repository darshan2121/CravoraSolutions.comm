import React from 'react';
import { CheckCircle, ArrowRight, Mail, Phone } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { GradientText } from '../components/ui/GradientText';

export const CTA: React.FC = () => {
  const handleGetStarted = () => {
    // Open contact form or email
    window.open('mailto:hello@cravora.com?subject=New Project Inquiry', '_blank');
  };

  const handleLearnMore = () => {
    // Scroll to about section or navigate to about page
    window.location.href = '/about';
  };

  return (
    <Section id="cta" background="default" className="bg-white" padding="xl">
              <div className="max-w-4xl mx-auto">
          <div className="relative p-6 sm:p-12 glass rounded-3xl overflow-hidden hover:bg-white/15 transition-all duration-500">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#A259C6]/10 to-[#7B2FF2]/10"></div>
          
          {/* Content */}
          <div className="relative z-10 text-center">
            {/* Animated Checkmark */}
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-24 sm:h-24 gradient-bg rounded-full mb-6 sm:mb-10 animate-glow">
              <CheckCircle className="w-8 h-8 sm:w-12 sm:h-12 text-white animate-pulse" />
            </div>
            
            <h2 className="text-2xl sm:text-4xl md:text-6xl font-bold font-heading mb-4 sm:mb-8">
              Ready to <GradientText>Ship with Confidence</GradientText>?
            </h2>
            
            <p className="text-base sm:text-xl text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto">
              Let's discuss your project and explore how we can help you achieve your goals. 
              <span className="gradient-text font-medium text-[#A259C6]"> We ship with confidence, every time.</span>
            </p>
            
                          {/* Contact Form */}
              <div className="max-w-lg mx-auto mb-6 sm:mb-10">
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 sm:px-6 py-3 sm:py-4 glass rounded-2xl text-[#A259C6] placeholder-[#A259C6]/60 focus:outline-none focus:ring-2 focus:ring-[#A259C6] focus:border-transparent transition-all duration-300 bg-white text-base"
                  />
                  <button
                    onClick={handleGetStarted}
                    className="px-6 sm:px-8 py-3 sm:py-4 gradient-bg rounded-2xl font-medium text-white transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-2xl hover:shadow-[#A259C6]/25 flex items-center justify-center gap-2 touch-manipulation min-h-[48px]"
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              </div>
            
                          {/* Contact Options */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-gray-400">
                <div className="flex items-center gap-2">
                  <div className="p-2 glass rounded-xl">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#A259C6]" />
                  </div>
                  <a href="mailto:hello@cravora.com" className="text-base sm:text-lg hover:text-[#A259C6] transition-colors">
                    hello@cravora.com
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <div className="p-2 glass rounded-xl">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#A259C6]" />
                  </div>
                  <a href="tel:+919512362944" className="text-base sm:text-lg hover:text-[#A259C6] transition-colors">
                    +91 9512362944
                  </a>
                </div>
              </div>
            
            {/* Additional Info */}
            <div className="mt-8 pt-8 border-t border-white/20">
              <p className="text-white/70 text-sm mb-4">Or learn more about our services</p>
              <button 
                onClick={handleLearnMore}
                className="text-[#A259C6] hover:text-[#7B2FF2] transition-colors font-medium"
              >
                Explore Our Services →
              </button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};