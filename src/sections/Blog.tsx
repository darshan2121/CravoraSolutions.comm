import React, { useState } from 'react';
import { Section } from '../components/ui/Section';
import { GradientText } from '../components/ui/GradientText';
import { BlogCard } from '../components/blog/BlogCard';
import { blogCategories, blogPosts, getFeaturedPosts, getPostsByCategory } from '../data/blogData';

export const Blog: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const featuredPosts = getFeaturedPosts();
  const filteredPosts = activeCategory === 'all' 
    ? blogPosts.filter(post => !post.featured)
    : getPostsByCategory(activeCategory).filter(post => !post.featured);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubscribe = () => {
    // Open email subscription or show subscription modal
    const email = prompt('Enter your email to subscribe to our newsletter:');
    if (email) {
      alert(`Thank you for subscribing! We'll send updates to ${email}`);
    }
  };

  const handleContactClick = () => {
    // Scroll to contact section
    scrollToSection('cta');
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="w-full py-16 sm:py-20 px-4 flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
        {/* Animated wave background */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full animate-pulse" style={{ animationDuration: '4s' }} viewBox="0 0 1200 400" preserveAspectRatio="none">
            <path
              d="M0,200 Q300,100 600,200 T1200,200 L1200,400 L0,400 Z"
              fill="url(#wave-gradient)"
              className="animate-slide"
              style={{ animationDuration: '8s' }}
            />
            <defs>
              <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#A259C6" />
                <stop offset="50%" stopColor="#7B2FF2" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        {/* Floating code elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 text-white/10 font-mono text-sm animate-float hidden sm:block" style={{ animationDuration: '8s' }}>
            {'<div>Hello World</div>'}
          </div>
          <div className="absolute top-40 right-20 text-white/10 font-mono text-sm animate-float hidden sm:block" style={{ animationDuration: '10s', animationDelay: '2s' }}>
            {'function innovate() {'}
          </div>
          <div className="absolute bottom-20 left-20 text-white/10 font-mono text-sm animate-float hidden sm:block" style={{ animationDuration: '12s', animationDelay: '4s' }}>
            {'return future;'}
          </div>
          <div className="absolute top-1/2 left-1/4 text-white/10 font-mono text-sm animate-wiggle hidden sm:block" style={{ animationDuration: '6s', animationDelay: '1s' }}>
            {'const future = now();'}
          </div>
          <div className="absolute bottom-1/3 right-1/4 text-white/10 font-mono text-sm animate-shake hidden sm:block" style={{ animationDuration: '7s', animationDelay: '3s' }}>
            {'export default awesome;'}
          </div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-0">
          <div className="mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-3 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6 sm:mb-8 animate-pulse" style={{ animationDuration: '3s' }}>
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#A259C6] animate-bounce" style={{ animationDuration: '2s' }} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
              </svg>
              <span className="text-white/90 text-xs sm:text-sm font-medium animate-fade" style={{ animationDuration: '2s' }}>Latest Insights</span>
            </div>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-extrabold text-white mb-4 sm:mb-6 drop-shadow-lg leading-tight">
            <span className="animate-slide" style={{ animationDuration: '2s' }}>Insights &</span>
            <br />
            <span className="bg-gradient-to-r from-[#A259C6] via-[#7B2FF2] to-[#38BDF8] bg-clip-text text-transparent animate-glow" style={{ animationDuration: '4s' }}>
              Innovation
            </span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-white/90 font-medium max-w-3xl mx-auto mb-6 sm:mb-8 leading-relaxed animate-fade" style={{ animationDuration: '2s', animationDelay: '0.5s' }}>
            Read expert insights, industry trends, and tech innovations from our team. Stay ahead with cutting-edge knowledge and practical solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12 w-full">
            <button 
              onClick={() => scrollToSection('featured-posts')}
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-white bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 text-base sm:text-lg animate-zoom touch-manipulation min-h-[48px] flex items-center justify-center" style={{ animationDuration: '2s', animationDelay: '1s' }}>
              Read Latest
            </button>
            <button 
              onClick={handleSubscribe}
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-white/90 border-2 border-white/30 hover:bg-white/10 active:scale-95 transition-all duration-300 text-base sm:text-lg animate-zoom touch-manipulation min-h-[48px] flex items-center justify-center" style={{ animationDuration: '2s', animationDelay: '1.5s' }}>
              Subscribe
            </button>
          </div>
          
          {/* Quick stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-2xl mx-auto">
            <div className="text-center animate-fade" style={{ animationDuration: '2s', animationDelay: '2s' }}>
              <div className="text-xl sm:text-2xl font-bold text-white mb-1 animate-bounce" style={{ animationDuration: '3s' }}>{blogPosts.length}+</div>
              <div className="text-white/70 text-xs sm:text-sm">Articles Published</div>
            </div>
            <div className="text-center animate-fade" style={{ animationDuration: '2s', animationDelay: '2.5s' }}>
              <div className="text-xl sm:text-2xl font-bold text-white mb-1 animate-bounce" style={{ animationDuration: '3s', animationDelay: '0.5s' }}>10k+</div>
              <div className="text-white/70 text-xs sm:text-sm">Monthly Readers</div>
            </div>
            <div className="text-center animate-fade" style={{ animationDuration: '2s', animationDelay: '3s' }}>
              <div className="text-xl sm:text-2xl font-bold text-white mb-1 animate-bounce" style={{ animationDuration: '3s', animationDelay: '1s' }}>{blogCategories.length}</div>
              <div className="text-white/70 text-xs sm:text-sm">Categories</div>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute bottom-10 left-10 hidden md:block">
          <div className="w-16 h-16 bg-gradient-to-br from-[#A259C6] to-[#7B2FF2] rounded-full opacity-30 animate-rotate" style={{ animationDuration: '8s' }}></div>
        </div>
        <div className="absolute top-20 right-20 hidden md:block">
          <div className="w-12 h-12 bg-gradient-to-br from-[#38BDF8] to-[#A259C6] rounded-2xl rotate-12 animate-float" style={{ animationDuration: '6s' }}></div>
        </div>
        <div className="absolute top-1/3 left-5 hidden md:block">
          <div className="w-8 h-8 bg-[#A259C6] rounded-full animate-wiggle" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>
        </div>
        <div className="absolute bottom-1/4 right-5 hidden md:block">
          <div className="w-6 h-6 bg-[#7B2FF2] rounded-full animate-shake" style={{ animationDuration: '5s', animationDelay: '2s' }}></div>
        </div>
        <div className="absolute top-1/2 right-10 hidden md:block">
          <div className="w-4 h-4 bg-[#38BDF8] rounded-full animate-bounce" style={{ animationDuration: '3s', animationDelay: '1s' }}></div>
        </div>
      </div>

      {/* Categories Filter */}
      <div className="w-full flex flex-row items-center justify-center gap-2 py-6 bg-white/60 backdrop-blur sticky top-0 z-20">
        <button
          onClick={() => setActiveCategory('all')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-all duration-300 text-sm
            ${activeCategory === 'all' ? 'bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] text-white shadow-lg' : 'bg-white/70 text-[#A259C6] hover:bg-[#F3EAFD]'}
          `}
        >
          {activeCategory === 'all' && (
            <span className="inline-block w-4 h-4 bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] rounded-full flex items-center justify-center animate-bounce" style={{ animationDuration: '2s' }}>
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 16 16"><path d="M4 8l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </span>
          )}
          All
        </button>
        {blogCategories.map((cat, index) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-all duration-300 text-sm
              ${activeCategory === cat.id ? 'bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] text-white shadow-lg' : 'bg-white/70 text-[#A259C6] hover:bg-[#F3EAFD]'}
            `}
          >
            {activeCategory === cat.id && (
              <span className="inline-block w-4 h-4 bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] rounded-full flex items-center justify-center animate-bounce" style={{ animationDuration: '2s' }}>
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 16 16"><path d="M4 8l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
            )}
            {cat.name}
          </button>
        ))}
      </div>

      {/* Featured Blog Preview */}
      {featuredPosts.length > 0 && (
        <Section id="featured-posts" className="py-12 bg-transparent">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">Featured Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredPosts.map(post => (
                <BlogCard key={post.id} post={post} featured={true} />
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* Blog Grid */}
      <Section className="py-12 bg-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">
            {activeCategory === 'all' ? 'All Articles' : `${blogCategories.find(c => c.id === activeCategory)?.name} Articles`}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No articles found in this category.</p>
            </div>
          )}
        </div>
      </Section>

      {/* Newsletter CTA */}
      <Section id="cta" className="py-12 bg-transparent">
        <div className="max-w-2xl mx-auto bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] rounded-2xl shadow-xl p-8 flex flex-col items-center relative overflow-hidden">
          <div className="absolute -top-8 right-8 w-16 h-16 bg-white/30 rounded-full flex items-center justify-center animate-float" style={{ animationDuration: '6s' }}>
            <svg className="w-10 h-10 text-[#A259C6]" fill="none" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="10" rx="3" fill="#A259C6" opacity="0.2"/><path d="M3 7l9 6 9-6" stroke="#A259C6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">Subscribe for more insights</h3>
          <form className="w-full flex flex-col sm:flex-row gap-4 items-center justify-center" onSubmit={(e) => { e.preventDefault(); handleSubscribe(); }}>
            <input type="email" placeholder="Your email" className="flex-1 px-4 py-3 rounded-full bg-white/80 text-[#A259C6] placeholder-[#A259C6] focus:outline-none" required />
            <button type="submit" className="px-6 py-3 rounded-full font-bold text-white bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] shadow-lg hover:scale-105 transition-all duration-300 text-base">Subscribe</button>
          </form>
        </div>
      </Section>
    </div>
  );
}; 