import React, { useState } from 'react';
import { Container } from './Container';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={closeMenu}
        />
      )}

      <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[95vw] max-w-6xl bg-white/60 backdrop-blur-lg shadow-sm border border-gray-200/60 rounded-full px-4 sm:px-6 py-2 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 hover:scale-105 transition-transform duration-200 touch-manipulation">
          <img src="/header_logo.png" alt="Cravora Solutions Logo" className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg" />
          <span className="font-extrabold text-lg sm:text-xl text-[#A259C6] tracking-wide">CRAVORA</span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex gap-8 text-gray-700 font-medium text-base">
          <Link to="/" className="hover:text-[#A259C6] transition touch-manipulation">Home</Link>
          <Link to="/about" className="hover:text-[#A259C6] transition touch-manipulation">About Us</Link>
          <Link to="/careers" className="hover:text-[#A259C6] transition touch-manipulation">Careers</Link>
          <Link to="/blog" className="hover:text-[#A259C6] transition touch-manipulation">Blog</Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="lg:hidden p-2 rounded-full hover:bg-gray-100 transition-colors touch-manipulation"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6 text-gray-700" />
          ) : (
            <Menu className="w-6 h-6 text-gray-700" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed top-0 right-0 z-50 w-80 h-full bg-white shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden ${
        isMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <Link to="/" onClick={closeMenu} className="flex items-center gap-2 hover:scale-105 transition-transform duration-200 touch-manipulation">
              <img src="/header_logo.png" alt="Cravora Solutions Logo" className="w-8 h-8 rounded-lg" />
              <span className="font-extrabold text-lg text-[#A259C6] tracking-wide">CRAVORA</span>
            </Link>
            <button
              onClick={closeMenu}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors touch-manipulation"
              aria-label="Close menu"
            >
              <X className="w-6 h-6 text-gray-700" />
            </button>
          </div>

          {/* Mobile Menu Links */}
          <div className="flex-1 p-6">
            <div className="space-y-4">
              <Link
                to="/"
                onClick={closeMenu}
                className="block py-3 px-4 text-lg font-medium text-gray-700 hover:text-[#A259C6] hover:bg-gray-50 rounded-lg transition-colors touch-manipulation"
              >
                Home
              </Link>
              <Link
                to="/about"
                onClick={closeMenu}
                className="block py-3 px-4 text-lg font-medium text-gray-700 hover:text-[#A259C6] hover:bg-gray-50 rounded-lg transition-colors touch-manipulation"
              >
                About Us
              </Link>
              <Link
                to="/careers"
                onClick={closeMenu}
                className="block py-3 px-4 text-lg font-medium text-gray-700 hover:text-[#A259C6] hover:bg-gray-50 rounded-lg transition-colors touch-manipulation"
              >
                Careers
              </Link>
              <Link
                to="/blog"
                onClick={closeMenu}
                className="block py-3 px-4 text-lg font-medium text-gray-700 hover:text-[#A259C6] hover:bg-gray-50 rounded-lg transition-colors touch-manipulation"
              >
                Blog
              </Link>
            </div>
          </div>

          {/* Mobile Menu Footer */}
          <div className="p-6 border-t border-gray-200">
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-4 h-4 text-[#A259C6]">📧</span>
                <a href="mailto:hello@cravora.com" className="hover:text-[#A259C6] transition-colors">
                  hello@cravora.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-4 h-4 text-[#A259C6]">📞</span>
                <a href="tel:+919512362944" className="hover:text-[#A259C6] transition-colors">
                  +91 9512362944
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}; 