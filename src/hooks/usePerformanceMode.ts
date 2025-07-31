import { useState, useEffect } from 'react';

export const usePerformanceMode = () => {
  const [isLiteMode, setIsLiteMode] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleLiteMode = () => {
    setIsLiteMode(prev => !prev);
  };

  return {
    isLiteMode,
    toggleLiteMode,
    prefersReducedMotion
  };
};