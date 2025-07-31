import React from 'react';
import { Link } from 'react-router-dom';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-[#A259C6] to-[#7B2FF2] rounded-full flex items-center justify-center animate-float">
          <span className="text-6xl font-bold text-white">404</span>
        </div>
        
        <h1 className="text-3xl font-bold text-white mb-4">Page Not Found</h1>
        <p className="text-white/80 mb-8 text-lg">
          The page you're looking for doesn't exist or has been moved to a different location.
        </p>
        
        <div className="space-y-4">
          <Link
            to="/"
            className="inline-block w-full px-8 py-4 bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] text-white font-semibold rounded-lg hover:scale-105 transition-transform duration-200"
          >
            Go to Homepage
          </Link>
          
          <div className="flex gap-4">
            <Link
              to="/about"
              className="flex-1 px-6 py-3 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors duration-200"
            >
              About Us
            </Link>
            <Link
              to="/careers"
              className="flex-1 px-6 py-3 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors duration-200"
            >
              Careers
            </Link>
          </div>
        </div>
        
        <div className="mt-12 text-white/60">
          <p className="text-sm">Need help? Contact us at</p>
          <a 
            href="mailto:hello@cravora.com" 
            className="text-[#A259C6] hover:text-[#7B2FF2] transition-colors duration-200"
          >
            hello@cravora.com
          </a>
        </div>
      </div>
    </div>
  );
}; 