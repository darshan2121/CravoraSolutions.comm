import React, { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { GradientText } from '../components/ui/GradientText';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO, TechFlow',
    company: 'TechFlow Solutions',
    content: 'Cravora delivered our platform 2 weeks ahead of schedule. The code quality and attention to detail exceeded our expectations.',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Founder, GrowthLab',
    company: 'GrowthLab Analytics',
    content: 'The team transformed our complex requirements into an elegant solution. Our conversion rates increased by 40% post-launch.',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
  },
  {
    name: 'Emily Watson',
    role: 'VP Engineering, DataSync',
    company: 'DataSync Corp',
    content: 'Professional, reliable, and innovative. Cravora helped us scale from startup to enterprise with their robust architecture.',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
  }
];

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Section id="testimonials" background="default" className="bg-white" padding="xl">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
          <GradientText>Client Success Stories</GradientText>
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Don't just take our word for it. Here's what our clients say about working with us.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-white shadow border border-[#A259C6]/10">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {testimonials.map((testimonial, index) => (
              <div key={index} className="w-full flex-shrink-0 p-12">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 gradient-bg rounded-full mb-8">
                    <Quote className="w-8 h-8 text-white" />
                  </div>
                  
                  <blockquote className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed font-medium">
                    "{testimonial.content}"
                  </blockquote>
                  
                  <div className="flex items-center justify-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 text-yellow-400 fill-current mx-1" />
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-center">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-20 h-20 rounded-full mr-6 object-cover border-2 border-white/20"
                    />
                    <div className="text-left">
                      <div className="font-bold text-white text-xl font-heading">{testimonial.name}</div>
                      <div className="text-gray-400 text-lg">{testimonial.role}</div>
                      <div className="gradient-text text-sm font-medium">{testimonial.company}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Indicators */}
        <div className="flex justify-center mt-10 space-x-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`w-4 h-4 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'gradient-bg scale-125' 
                  : 'bg-white/20 hover:bg-white/40'
              }`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </Section>
  );
};