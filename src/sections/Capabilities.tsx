import React from 'react';
import { Code, Cloud, Brain, Palette } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { GradientText } from '../components/ui/GradientText';
import { TiltCard } from '../components/ui/TiltCard';

const capabilities = [
  {
    icon: Code,
    title: 'Web & Mobile Engineering',
    description: 'Full-stack development with modern frameworks. React, Node.js, React Native, and cutting-edge technologies.',
    features: ['React & Next.js', 'Node.js & Python', 'React Native', 'TypeScript']
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    description: 'Scalable infrastructure and CI/CD pipelines. AWS, Kubernetes, Docker, and automated deployment strategies.',
    features: ['AWS & Azure', 'Kubernetes', 'CI/CD Pipelines', 'Monitoring']
  },
  {
    icon: Brain,
    title: 'AI/ML Integrations',
    description: 'Intelligent solutions powered by machine learning. Custom models, API integrations, and data analytics.',
    features: ['Custom Models', 'OpenAI Integration', 'Data Analytics', 'Automation']
  },
  {
    icon: Palette,
    title: 'UI/UX & Product Strategy',
    description: 'User-centered design and strategic product development. Research, prototyping, and conversion optimization.',
    features: ['User Research', 'Prototyping', 'Design Systems', 'A/B Testing']
  }
];

export const Capabilities: React.FC = () => {
  return (
    <Section id="capabilities" background="default" className="bg-white" padding="xl">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
          <GradientText>What We Do</GradientText>
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          We combine technical expertise with strategic thinking to deliver solutions that scale.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {capabilities.map((capability, index) => (
          <TiltCard key={index} glowEffect className="h-full group">
            <div className="h-full p-8 glass rounded-3xl hover:bg-white/10 transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="p-4 gradient-bg rounded-2xl mr-4 group-hover:scale-110 transition-transform duration-300">
                  <capability.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold font-heading text-[#A259C6] group-hover:gradient-text transition-all duration-300">
                  {capability.title}
                </h3>
              </div>
              
              <p className="text-gray-500 mb-6 leading-relaxed">
                {capability.description}
              </p>
              
              <div className="grid grid-cols-2 gap-3">
                {capability.features.map((feature, featureIndex) => (
                  <div 
                    key={featureIndex}
                    className="px-3 py-2 bg-[#F3EAFD] border border-[#A259C6]/10 rounded-xl text-sm text-[#7B2FF2] text-center hover:bg-[#E9D8FD] hover:border-[#A259C6]/30 transition-all duration-200"
                  >
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </TiltCard>
        ))}
      </div>
    </Section>
  );
};