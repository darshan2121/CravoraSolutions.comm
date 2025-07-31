import React from 'react';
import { cn } from '../../lib/utils';

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  gradient?: 'primary' | 'reverse' | 'custom';
  customGradient?: string;
}

const gradientClasses = {
  primary: 'bg-gradient-to-r from-[#A259C6] to-[#7B2FF2]',
  reverse: 'bg-gradient-to-r from-[#7B2FF2] to-[#A259C6]',
  custom: ''
};

export const GradientText: React.FC<GradientTextProps> = ({
  children,
  className,
  gradient = 'primary',
  customGradient
}) => {
  const gradientStyle = gradient === 'custom' && customGradient 
    ? { background: customGradient }
    : {};

  return (
    <span 
      className={cn(
        'bg-clip-text text-transparent',
        gradient !== 'custom' && gradientClasses[gradient],
        className
      )}
      style={gradientStyle}
    >
      {children}
    </span>
  );
};