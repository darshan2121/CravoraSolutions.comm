import React from 'react';
import { Section } from '../components/ui/Section';
import { GradientText } from '../components/ui/GradientText';

const technologies = [
  { name: 'React', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Python', category: 'Backend' },
  { name: 'AWS', category: 'Cloud' },
  { name: 'Kubernetes', category: 'DevOps' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'Three.js', category: 'Graphics' },
  { name: 'TensorFlow', category: 'AI/ML' }
];

const categoryColors = {
  Frontend: 'from-[#A259C6] to-[#7B2FF2]',
  Backend: 'from-[#A259C6] to-[#C084FC]',
  Language: 'from-[#7B2FF2] to-[#A259C6]',
  Cloud: 'from-[#C084FC] to-[#A259C6]',
  DevOps: 'from-[#A259C6] to-[#7B2FF2]',
  Database: 'from-[#7B2FF2] to-[#C084FC]',
  Graphics: 'from-[#A259C6] to-[#C084FC]',
  'AI/ML': 'from-[#C084FC] to-[#A259C6]'
};

export const TechStack: React.FC = () => {
  return (
    <Section id="techstack" background="default" className="bg-white" padding="xl">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
          <GradientText>Tech Stack</GradientText>
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          We work with cutting-edge technologies to build scalable, performant solutions.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {technologies.map((tech, index) => (
          <div
            key={index}
                          className="group relative p-6 glass rounded-3xl hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer"
          >
            <div className="text-center">
              <div className={`inline-block px-4 py-2 bg-gradient-to-r ${categoryColors[tech.category as keyof typeof categoryColors]} rounded-full text-xs font-medium text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {tech.category}
              </div>
              <h3 className="text-lg font-bold font-heading gradient-text transition-all duration-300">
                {tech.name}
              </h3>
            </div>
            
            {/* Hover glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#A259C6]/0 to-[#7B2FF2]/0 group-hover:from-[#A259C6]/10 group-hover:to-[#7B2FF2]/10 rounded-3xl transition-all duration-300"></div>
          </div>
        ))}
      </div>
    </Section>
  );
};