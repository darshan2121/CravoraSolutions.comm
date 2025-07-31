import React from 'react';

export const HeroSection = ({
  title,
  subtext,
  illustration,
  backgroundClass = '',
}: {
  title: string;
  subtext: string;
  illustration: React.ReactNode;
  backgroundClass?: string;
}) => (
  <div className={`w-full py-20 px-4 flex flex-col md:flex-row items-center justify-between relative overflow-hidden ${backgroundClass}`}>
    <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left z-10">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg leading-tight">
        {title}
      </h1>
      <p className="text-lg md:text-xl text-white/90 font-medium max-w-2xl mb-4">
        {subtext}
      </p>
    </div>
    <div className="flex-1 flex justify-center md:justify-end z-0">
      {illustration}
    </div>
  </div>
); 