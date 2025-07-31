import React from 'react';
import { cn } from '../../lib/utils';

interface ContainerProps {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  className?: string;
}

const sizeClasses = {
  sm: 'max-w-4xl',
  md: 'max-w-6xl', 
  lg: 'max-w-7xl',
  xl: 'max-w-8xl',
  full: 'max-w-full'
};

export const Container: React.FC<ContainerProps> = ({ children, size = 'lg', className }) => {
  return (
    <div className={cn(sizeClasses[size], 'mx-auto px-4', className)}>
      {children}
    </div>
  );
};