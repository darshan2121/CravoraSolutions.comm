import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { GradientText } from '../components/ui/GradientText';

const footerLinks = {
  Services: [
    'Web Development',
    'Mobile Apps',
    'Cloud Solutions',
    'AI/ML Integration',
    'UI/UX Design'
  ],
  Company: [
    'About Us',
    'Our Process',
    'Case Studies',
    'Careers',
    'Blog'
  ],
  Resources: [
    'Documentation',
    'API Reference',
    'Support Center',
    'Status Page',
    'Privacy Policy'
  ]
};

const socialLinks = [
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' }
];

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-white border-t border-[#A259C6]/10">
      {/* Starfield background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[#A259C6]/10 to-transparent"></div>
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#A259C6] rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: Math.random() * 0.8 + 0.2
            }}
          />
        ))}
      </div>

      <Section padding="xl" className="relative z-10">
        {/* Mobile Layout */}
        <div className="lg:hidden">
          {/* Brand Section */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold font-heading mb-4">
              <GradientText>Cravora Solutions</GradientText>
            </h3>
            <p className="text-gray-500 leading-relaxed text-base mb-6">
              Ship Faster. Smarter. Safer. We build cutting-edge digital solutions 
              that drive measurable results.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-center gap-3">
                <Mail className="w-5 h-5 text-[#A259C6] flex-shrink-0" />
                <a href="mailto:hello@cravora.com" className="hover:text-[#A259C6] transition-colors text-base">
                  hello@cravora.com
                </a>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Phone className="w-5 h-5 text-[#A259C6] flex-shrink-0" />
                <a href="tel:+919512362944" className="hover:text-[#A259C6] transition-colors text-base">
                  +91 9512362944
                </a>
              </div>
              <div className="flex items-start justify-center gap-3">
                <MapPin className="w-5 h-5 text-[#A259C6] flex-shrink-0 mt-0.5" />
                <span className="text-base text-center">Hariyash Apartment, Opp Vatsral, Ahmedabad</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center gap-4 mb-8">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="p-3 rounded-full bg-gray-100 hover:bg-[#A259C6] hover:text-white transition-all duration-300 touch-manipulation"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Mobile Links Sections */}
          <div className="space-y-6 mb-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="text-center">
                <h4 className="text-lg font-semibold font-heading mb-4 text-gray-900">
                  {category}
                </h4>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-base text-gray-500 hover:text-[#A259C6] transition-colors touch-manipulation block py-2"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              © 2024 Cravora Solutions. All rights reserved.
            </p>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-8 sm:mb-12">
            {/* Brand Section */}
            <div className="md:col-span-2 lg:col-span-1">
              <div className="mb-4 sm:mb-6">
                <h3 className="text-xl sm:text-2xl font-bold font-heading mb-2">
                  <GradientText>Cravora Solutions</GradientText>
                </h3>
                <p className="text-gray-500 leading-relaxed text-sm sm:text-base">
                  Ship Faster. Smarter. Safer. We build cutting-edge digital solutions 
                  that drive measurable results.
                </p>
              </div>
              
              <div className="space-y-2 sm:space-y-3 text-sm text-gray-500">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#A259C6] flex-shrink-0" />
                  <a href="mailto:hello@cravora.com" className="hover:text-[#A259C6] transition-colors break-all">
                    <span>hello@cravora.com</span>
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#A259C6] flex-shrink-0" />
                  <a href="tel:+919512362944" className="hover:text-[#A259C6] transition-colors">
                    <span>+91 9512362944</span>
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#A259C6] flex-shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base">Hariyash Apartment, Opp Vatsral, Ahmedabad</span>
                </div>
              </div>
            </div>

            {/* Links Sections */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-lg font-semibold font-heading mb-4 text-gray-900">
                  {category}
                </h4>
                <ul className="space-y-2 sm:space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm sm:text-base text-gray-500 hover:text-[#A259C6] transition-colors touch-manipulation block py-1"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Section */}
          <div className="border-t border-gray-200 pt-6 sm:pt-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-8">
              {/* Copyright */}
              <div className="text-center sm:text-left">
                <p className="text-sm text-gray-500">
                  © 2024 Cravora Solutions. All rights reserved.
                </p>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    className="p-2 rounded-full bg-gray-100 hover:bg-[#A259C6] hover:text-white transition-all duration-300 touch-manipulation"
                    aria-label={label}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>
    </footer>
  );
};