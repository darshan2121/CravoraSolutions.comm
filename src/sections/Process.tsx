import React from 'react';
import { Search, Palette, Code, Rocket, TrendingUp } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { GradientText } from '../components/ui/GradientText';

const processSteps = [
  {
    icon: Search,
    title: 'Discover',
    description: 'Deep dive into your business goals, user needs, and technical requirements.',
    details: ['Stakeholder interviews', 'Market research', 'Technical audit', 'Goal alignment']
  },
  {
    icon: Palette,
    title: 'Design',
    description: 'Create user-centered designs and technical architecture blueprints.',
    details: ['User journey mapping', 'Wireframing & prototyping', 'System architecture', 'Design systems']
  },
  {
    icon: Code,
    title: 'Build',
    description: 'Develop with modern technologies, following best practices and standards.',
    details: ['Agile development', 'Code reviews', 'Testing automation', 'Performance optimization']
  },
  {
    icon: Rocket,
    title: 'Launch',
    description: 'Deploy with confidence using automated pipelines and monitoring.',
    details: ['CI/CD deployment', 'Performance monitoring', 'Security scanning', 'User training']
  },
  {
    icon: TrendingUp,
    title: 'Scale',
    description: 'Continuous optimization and feature development based on real data.',
    details: ['Analytics setup', 'Performance tuning', 'Feature iteration', 'Growth optimization']
  }
];

export const Process: React.FC = () => {
  return (
    <Section id="process" background="default" className="bg-white" padding="xl">
      <div className="text-center mb-8 sm:mb-16">
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold font-heading mb-4 sm:mb-6">
          <GradientText>Our Process</GradientText>
        </h2>
        <p className="text-base sm:text-xl text-gray-400 max-w-3xl mx-auto px-4 sm:px-0">
          A proven methodology that delivers results, from initial concept to ongoing success.
        </p>
      </div>

      <div className="relative">
        {/* Process Line - Desktop Only */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full gradient-bg rounded-full opacity-50 hidden lg:block"></div>
        
        {/* Mobile Layout */}
        <div className="lg:hidden space-y-6">
          {processSteps.map((step, index) => (
            <div key={index} className="relative">
              {/* Mobile Step Card */}
              <div className="glass rounded-3xl p-6 hover:bg-white/10 transition-all duration-300 group">
                {/* Step Number */}
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-12 h-12 gradient-bg rounded-full flex items-center justify-center text-white font-bold text-lg font-heading shadow-2xl">
                  {index + 1}
                </div>
                
                {/* Icon and Title */}
                <div className="flex items-center justify-center mb-4 pt-4">
                  <div className="p-3 gradient-bg rounded-xl mr-3 group-hover:scale-110 transition-transform duration-300">
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold font-heading text-[#A259C6] group-hover:gradient-text transition-all duration-300">
                    {step.title}
                  </h3>
                </div>
                
                {/* Description */}
                <p className="text-gray-500 mb-4 text-center">
                  {step.description}
                </p>
                
                {/* Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {step.details.map((detail, detailIndex) => (
                    <div 
                      key={detailIndex}
                      className="px-3 py-2 bg-[#F3EAFD] border border-[#A259C6]/10 rounded-lg text-sm text-[#7B2FF2] hover:bg-[#E9D8FD] hover:border-[#A259C6]/30 transition-all duration-200 text-center"
                    >
                      {detail}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block space-y-16 lg:space-y-24">
          {processSteps.map((step, index) => (
            <div key={index} className={`flex flex-col lg:flex-row items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
              <div className={`w-full lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12 lg:text-left'} mb-8 lg:mb-0`}>
                <div className="glass rounded-3xl p-8 hover:bg-white/10 transition-all duration-300 group">
                  <div className={`flex items-center mb-6 ${index % 2 === 0 ? 'lg:justify-end' : 'lg:justify-start'} justify-center lg:justify-start`}>
                    <div className="p-4 gradient-bg rounded-2xl mr-4 group-hover:scale-110 transition-transform duration-300">
                      <step.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold font-heading text-[#A259C6] group-hover:gradient-text transition-all duration-300">
                      {step.title}
                    </h3>
                  </div>
                  
                  <p className="text-gray-500 mb-6">
                    {step.description}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {step.details.map((detail, detailIndex) => (
                      <div 
                        key={detailIndex}
                        className="px-4 py-3 bg-[#F3EAFD] border border-[#A259C6]/10 rounded-xl text-sm text-[#7B2FF2] hover:bg-[#E9D8FD] hover:border-[#A259C6]/30 transition-all duration-200"
                      >
                        {detail}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Center Circle */}
              <div className="relative z-10 w-20 h-20 gradient-bg rounded-full flex items-center justify-center text-white font-bold text-2xl font-heading shadow-2xl mb-8 lg:mb-0 hover:scale-110 transition-transform duration-300">
                {index + 1}
              </div>
              
              <div className="hidden lg:block lg:w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};