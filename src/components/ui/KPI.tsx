import React, { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { GradientText } from './GradientText';

interface KPIProps {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export const KPI: React.FC<KPIProps> = ({
  value,
  label,
  suffix = '',
  prefix = '',
  duration = 2000,
  className
}) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  useEffect(() => {
    if (!inView) return;

    let startTime: number;
    const startValue = 0;
    const endValue = value;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentValue = Math.floor(startValue + (endValue - startValue) * easeOutQuart);
      
      setCount(currentValue);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [inView, value, duration]);

  return (
    <div ref={ref} className={className}>
      <div className="text-4xl md:text-6xl font-bold font-heading mb-3">
        <GradientText>
          {prefix}{count.toLocaleString()}{suffix}
        </GradientText>
      </div>
      <div className="text-gray-400 text-sm uppercase tracking-wider font-medium">
        {label}
      </div>
    </div>
  );
};