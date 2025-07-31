import React from 'react';
import { Section } from '../components/ui/Section';
import { GradientText } from '../components/ui/GradientText';
import { KPI } from '../components/ui/KPI';

export const AboutUs: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactClick = () => {
    // Scroll to contact section or open contact modal
    scrollToSection('cta');
  };

  const handleScheduleCall = () => {
    // Open phone dialer or contact form
    window.open('tel:+919512362944', '_self');
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="w-full py-16 sm:py-20 px-4 flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Professional background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23A259C6' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>
        
        {/* Subtle animated elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-2 h-2 bg-[#A259C6] rounded-full animate-pulse hidden sm:block" style={{ animationDuration: '4s' }}></div>
          <div className="absolute top-40 right-20 w-3 h-3 bg-[#7B2FF2] rounded-full animate-pulse hidden sm:block" style={{ animationDuration: '6s', animationDelay: '2s' }}></div>
          <div className="absolute bottom-20 left-20 w-2 h-2 bg-[#38BDF8] rounded-full animate-pulse hidden sm:block" style={{ animationDuration: '5s', animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/4 w-1 h-1 bg-[#A259C6] rounded-full animate-pulse hidden sm:block" style={{ animationDuration: '7s', animationDelay: '3s' }}></div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-0">
          <div className="mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-3 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6 sm:mb-8">
              <div className="w-2 h-2 bg-[#A259C6] rounded-full animate-pulse" style={{ animationDuration: '2s' }}></div>
              <span className="text-white/90 text-xs sm:text-sm font-medium">Est. 2019</span>
            </div>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-extrabold text-white mb-4 sm:mb-6 drop-shadow-lg leading-tight">
            <span>We Build</span>
            <br />
            <span className="bg-gradient-to-r from-[#A259C6] via-[#7B2FF2] to-[#38BDF8] bg-clip-text text-transparent">
              Digital Dreams
            </span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-white/90 font-medium max-w-3xl mx-auto mb-6 sm:mb-8 leading-relaxed">
            Transforming businesses through innovative technology solutions. We combine cutting-edge expertise with creative problem-solving to deliver exceptional digital experiences.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12 w-full">
            <button 
              onClick={() => scrollToSection('leadership')}
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-white bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 text-base sm:text-lg touch-manipulation min-h-[48px] flex items-center justify-center"
            >
              Our Story
            </button>
            <button 
              onClick={() => scrollToSection('leadership')}
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-white/90 border-2 border-white/30 hover:bg-white/10 active:scale-95 transition-all duration-300 text-base sm:text-lg touch-manipulation min-h-[48px] flex items-center justify-center"
            >
              Meet Our Team
            </button>
          </div>
          
          {/* Professional stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-white mb-1">50+</div>
              <div className="text-white/70 text-xs sm:text-sm">Projects Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-white mb-1">25+</div>
              <div className="text-white/70 text-xs sm:text-sm">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-white mb-1">5+</div>
              <div className="text-white/70 text-xs sm:text-sm">Years Experience</div>
            </div>
          </div>
        </div>
      </div>

      {/* Founders Section */}
      <Section id="leadership" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Meet Our <GradientText>Leadership</GradientText>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our experienced leadership team brings together decades of expertise in technology, design, and business strategy.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" 
                  alt="Rahul Sharma"
                  className="w-24 h-24 rounded-2xl object-cover mb-6 shadow-lg"
                />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Rahul Sharma</h3>
                <p className="text-[#A259C6] font-semibold mb-4">CEO & Co-Founder</p>
                <p className="text-gray-600 leading-relaxed">
                  With over 10 years of experience in software development and business strategy, Rahul leads our company with a vision for innovation and excellence. He specializes in scalable architecture and digital transformation.
                </p>
              </div>
              
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face" 
                  alt="Priya Patel"
                  className="w-24 h-24 rounded-2xl object-cover mb-6 shadow-lg"
                />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Priya Patel</h3>
                <p className="text-[#A259C6] font-semibold mb-4">CTO & Co-Founder</p>
                <p className="text-gray-600 leading-relaxed">
                  Priya brings deep technical expertise in AI/ML and cloud architecture. She leads our technology strategy and ensures we stay at the forefront of emerging technologies while maintaining robust, scalable solutions.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-xl border border-gray-100">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                    <img 
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" 
                      alt="Amit Kumar"
                      className="w-16 h-16 rounded-full object-cover mx-auto mb-4 shadow-md"
                    />
                    <h4 className="font-semibold text-gray-900 mb-2">Innovation</h4>
                    <p className="text-sm text-gray-600">Cutting-edge solutions</p>
                  </div>
                  
                  <div className="text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                    <img 
                      src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face" 
                      alt="Neha Singh"
                      className="w-16 h-16 rounded-full object-cover mx-auto mb-4 shadow-md"
                    />
                    <h4 className="font-semibold text-gray-900 mb-2">Quality</h4>
                    <p className="text-sm text-gray-600">Excellence in delivery</p>
                  </div>
                  
                  <div className="text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                    <img 
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face" 
                      alt="Vikram Mehta"
                      className="w-16 h-16 rounded-full object-cover mx-auto mb-4 shadow-md"
                    />
                    <h4 className="font-semibold text-gray-900 mb-2">Team</h4>
                    <p className="text-sm text-gray-600">Expert collaboration</p>
                  </div>
                  
                  <div className="text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                    <img 
                      src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=face" 
                      alt="Rajesh Verma"
                      className="w-16 h-16 rounded-full object-cover mx-auto mb-4 shadow-md"
                    />
                    <h4 className="font-semibold text-gray-900 mb-2">Value</h4>
                    <p className="text-sm text-gray-600">ROI focused</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Vision & Mission */}
      <Section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                Our <GradientText>Vision</GradientText> & Mission
              </h2>
              
              <div className="space-y-8">
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="flex items-start gap-4">
                    <img 
                      src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=80&h=80&fit=crop&crop=center" 
                      alt="Vision"
                      className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                    />
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">Vision</h3>
                      <p className="text-gray-600 leading-relaxed">
                        To be the leading digital transformation partner for businesses worldwide, empowering them to thrive in the digital age through innovative technology solutions and exceptional user experiences.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="flex items-start gap-4">
                    <img 
                      src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=80&h=80&fit=crop&crop=center" 
                      alt="Mission"
                      className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                    />
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">Mission</h3>
                      <p className="text-gray-600 leading-relaxed">
                        To deliver cutting-edge digital solutions that drive business growth, enhance user engagement, and create lasting value for our clients through creativity, technical excellence, and unwavering commitment to quality.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-[#A259C6] to-[#7B2FF2] rounded-3xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Our Values</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="font-medium">Innovation at the Core</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="font-medium">Client Success First</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="font-medium">Technical Excellence</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="font-medium">Collaborative Approach</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="font-medium">Continuous Learning</span>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-[#38BDF8] to-[#A259C6] rounded-2xl opacity-80"></div>
            </div>
          </div>
        </div>
      </Section>

      {/* Timeline */}
      <Section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our <GradientText>Journey</GradientText>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              From humble beginnings to becoming a trusted technology partner for businesses worldwide.
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-[#A259C6] to-[#7B2FF2]"></div>
            
            <div className="space-y-12">
              <div className="relative flex items-center">
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#A259C6] rounded-full border-4 border-white shadow-lg"></div>
                <div className="w-5/12 pr-8 text-right">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">2019 - Foundation</h3>
                  <p className="text-gray-600">Started with a vision to transform businesses through technology</p>
                </div>
                <div className="w-5/12 pl-8">
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <div className="text-sm text-gray-500 mb-2">Milestone</div>
                    <div className="font-semibold text-gray-900">Company Founded</div>
                  </div>
                </div>
              </div>
              
              <div className="relative flex items-center">
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#7B2FF2] rounded-full border-4 border-white shadow-lg"></div>
                <div className="w-5/12 pr-8 text-right">
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <div className="text-sm text-gray-500 mb-2">Achievement</div>
                    <div className="font-semibold text-gray-900">First 10 Clients</div>
                  </div>
                </div>
                <div className="w-5/12 pl-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">2020 - Growth</h3>
                  <p className="text-gray-600">Expanded team and delivered our first major projects</p>
                </div>
              </div>
              
              <div className="relative flex items-center">
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#38BDF8] rounded-full border-4 border-white shadow-lg"></div>
                <div className="w-5/12 pr-8 text-right">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">2022 - Innovation</h3>
                  <p className="text-gray-600">Launched AI/ML services and expanded to new markets</p>
                </div>
                <div className="w-5/12 pl-8">
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <div className="text-sm text-gray-500 mb-2">Expansion</div>
                    <div className="font-semibold text-gray-900">AI/ML Division</div>
                  </div>
                </div>
              </div>
              
              <div className="relative flex items-center">
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#A259C6] rounded-full border-4 border-white shadow-lg"></div>
                <div className="w-5/12 pr-8 text-right">
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <div className="text-sm text-gray-500 mb-2">Today</div>
                    <div className="font-semibold text-gray-900">50+ Projects Delivered</div>
                  </div>
                </div>
                <div className="w-5/12 pl-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">2024 - Leadership</h3>
                  <p className="text-gray-600">Recognized as a leading technology partner with global reach</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* KPIs */}
      <Section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our <GradientText>Impact</GradientText>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Numbers that reflect our commitment to excellence and client success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100&h=100&fit=crop&crop=center" 
                alt="Projects"
                className="w-16 h-16 rounded-full object-cover mx-auto mb-6 shadow-md"
              />
              <KPI value={50} label="Projects Delivered" suffix="+" />
              <p className="text-gray-600 text-sm mt-3">Successfully completed projects across various industries</p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center">
              <img 
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=100&h=100&fit=crop&crop=center" 
                alt="Clients"
                className="w-16 h-16 rounded-full object-cover mx-auto mb-6 shadow-md"
              />
              <KPI value={25} label="Happy Clients" suffix="+" />
              <p className="text-gray-600 text-sm mt-3">Long-term partnerships built on trust and results</p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center">
              <img 
                src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=100&h=100&fit=crop&crop=center" 
                alt="Experience"
                className="w-16 h-16 rounded-full object-cover mx-auto mb-6 shadow-md"
              />
              <KPI value={5} label="Years Experience" suffix="+" />
              <p className="text-gray-600 text-sm mt-3">Deep expertise in modern technologies and methodologies</p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center">
              <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100&h=100&fit=crop&crop=center" 
                alt="Satisfaction"
                className="w-16 h-16 rounded-full object-cover mx-auto mb-6 shadow-md"
              />
              <KPI value={99} label="Client Satisfaction" suffix="%" />
              <p className="text-gray-600 text-sm mt-3">Consistently high ratings and positive feedback</p>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section id="cta" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to <GradientText>Transform</GradientText> Your Business?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Let's discuss how our expertise can help you achieve your digital goals and drive business growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleContactClick}
              className="px-8 py-4 rounded-full font-bold text-white bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] shadow-lg hover:scale-105 transition-all duration-300 text-lg"
            >
              Start a Project
            </button>
            <button 
              onClick={handleScheduleCall}
              className="px-8 py-4 rounded-full font-bold text-[#A259C6] border-2 border-[#A259C6] hover:bg-[#A259C6] hover:text-white transition-all duration-300 text-lg"
            >
              Schedule a Call
            </button>
          </div>
        </div>
      </Section>
    </div>
  );
}; 