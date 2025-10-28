import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { Menu } from 'lucide-react';
// Import your logo - adjust the path based on your project structure
import logoImage from '../assets/test.jpg'; // Update this path to match your project structure

const TestHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  // Handle scrolling effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-gray-900 shadow-lg' : 'bg-gray-900/90'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center h-16 lg:h-20 relative">
            {/* Left Navigation - Desktop */}
            <div className="hidden md:flex absolute left-8 space-x-4">
              <button 
                onClick={() => navigateTo('/about')}
                className="text-gray-300 font-medium px-3 py-2 text-sm rounded-md hover:text-white hover:bg-gray-800 hover:scale-110 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-gray-900 focus:text-white transition-all duration-200"
              >
                Hakkımızda
              </button>
              <button 
                onClick={() => navigateTo('/explore')}
                className="text-gray-300 font-medium px-3 py-2 text-sm rounded-md hover:text-white hover:bg-gray-800 hover:scale-110 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-gray-900 focus:text-white transition-all duration-200"
              >
                İncele
              </button>
            </div>

            {/* Logo - Center with enhanced hover effect but no focus */}
            <div className="flex justify-center">
              <Link to="/" className="outline-none">
                <div className="w-32 md:w-40 h-8 md:h-10 flex items-center justify-center overflow-hidden transition-all duration-300 hover:opacity-80 hover:transform hover:scale-105">
                  <img 
                    src={logoImage} 
                    alt="Company Logo" 
                    className="h-full w-auto object-contain"
                  />
                </div>
              </Link>
            </div>

            {/* Right Navigation - Desktop */}
            <div className="hidden md:flex absolute right-8 space-x-4">
              <button 
                onClick={() => navigateTo('/contact')}
                className="text-gray-300 font-medium px-3 py-2 text-sm rounded-md hover:text-white hover:bg-gray-800 hover:scale-110 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-gray-900 focus:text-white transition-all duration-200"
              >
                İletişim
              </button>
              <button 
                onClick={() => navigateTo('/login')}
                className="bg-orange-600 text-white font-medium px-4 py-2 text-sm rounded-md hover:bg-orange-700 hover:scale-110 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-gray-900 focus:bg-orange-700 transition-all duration-200"
              >
                Giriş Yap
              </button>
            </div>

            {/* Mobile Menu Button - Positioned to not affect centering */}
            <div className="md:hidden absolute right-4 top-1/2 transform -translate-y-1/2">
              <button 
                onClick={toggleMenu}
                className="text-gray-300 p-2 rounded-md hover:text-white hover:bg-gray-700 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-gray-900"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden bg-gray-800 ${isMenuOpen ? 'block' : 'hidden'}`}>
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button 
              onClick={() => navigateTo('/about')}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700 hover:scale-105 hover:pl-4 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:text-white transition-all duration-200"
            >
              Hakkımızda
            </button>
            <button 
              onClick={() => navigateTo('/explore')}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700 hover:scale-105 hover:pl-4 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:text-white transition-all duration-200"
            >
              İncele
            </button>
            <button 
              onClick={() => navigateTo('/contact')}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700 hover:scale-105 hover:pl-4 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:text-white transition-all duration-200"
            >
              İletişim
            </button>
            <button 
              onClick={() => navigateTo('/login')}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium bg-orange-600 text-white hover:bg-orange-700 hover:scale-105 hover:pl-4 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-200"
            >
              Giriş Yap
            </button>
          </div>
        </div>
      </header>
      {/* Spacer to prevent content from hiding behind the fixed header */}
      <div className="h-16 lg:h-20"></div>
    </>
  );
};

export default TestHeader;