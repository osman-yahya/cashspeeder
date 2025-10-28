import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';

const FinancialHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for header background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigation items with their respective routes
  const navigationItems = [
    { name: 'Analytics', href: '/analytics', hasDropdown: true },
    { name: 'Predictions', href: '/predictions' },
    { name: 'Reports', href: '/reports', hasDropdown: true },
    { name: 'Platform', href: '/platform' }
  ];

  // Handle navigation
  const handleNavigation = (href) => {
    // You can replace this with your preferred navigation method
    // For example, using React Router: navigate(href)
    console.log(`Navigating to: ${href}`);
    window.location.href = href; // Simple navigation - replace with your router
  };

  const handleAccessPlatform = () => {
    // Handle platform access - could be login redirect or dashboard
    console.log('Accessing platform...');
    window.location.href = '/login'; // Replace with your platform access logic
  };

  return (
    <>
      {/* Fixed Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 w-full z-[9999] transition-all duration-500 ${
          scrolled 
            ? 'bg-slate-900/20 backdrop-blur-3xl border-b border-white/10 shadow-2xl shadow-black/50' 
            : 'bg-slate-900/10 backdrop-blur-2xl border-b border-white/5'
        }`}
        style={{
          backdropFilter: 'blur(40px) saturate(180%)',
          WebkitBackdropFilter: 'blur(40px) saturate(180%)',
        }}
      >
        {/* Enhanced glass overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/30 via-slate-800/20 to-slate-900/30 backdrop-blur-3xl" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            
            {/* Logo Section */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center space-x-4 cursor-pointer relative z-10"
              onClick={() => handleNavigation('/')}
            >
              {/* Logo Container - Enhanced glass effect */}
              <div className="w-11 h-11 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center overflow-hidden hover:scale-105 transition-transform duration-300 shadow-lg shadow-black/20">
                {/* Replace this div with your actual logo image */}
                <img 
                  src="/your-logo.png" // Replace with your logo path
                  alt="FinanceAI Logo"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    // Fallback if logo doesn't load - you can remove this
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
                {/* Fallback placeholder - remove this once you have your logo */}
                <div className="w-7 h-7 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center text-slate-900 font-bold text-sm shadow-lg">
                  AI
                </div>
              </div>
              
              {/* Brand Text */}
              <div className="hidden sm:block">
                <div className="text-xl font-bold text-white tracking-tight drop-shadow-lg">FinanceAI</div>
                <div className="text-xs text-slate-300/80 font-medium tracking-wide drop-shadow-sm">Prediction Engine</div>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1 relative z-10">
              {navigationItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="relative group"
                >
                  <button
                    onClick={() => handleNavigation(item.href)}
                    className="flex items-center px-4 py-2.5 rounded-xl text-slate-200/90 hover:text-white hover:bg-white/5 backdrop-blur-xl transition-all duration-300 font-medium relative group border border-transparent hover:border-white/10"
                  >
                    <span className="drop-shadow-sm">{item.name}</span>
                    {item.hasDropdown && (
                      <ChevronDown className="w-4 h-4 ml-1 group-hover:rotate-180 transition-transform duration-300 drop-shadow-sm" />
                    )}
                    
                    {/* Enhanced hover indicator */}
                    <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-emerald-400 to-emerald-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full shadow-lg shadow-emerald-400/50" />
                  </button>

                  {/* Enhanced Dropdown */}
                  {item.hasDropdown && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-slate-900/30 backdrop-blur-3xl rounded-2xl border border-white/10 shadow-2xl shadow-black/50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50"
                         style={{
                           backdropFilter: 'blur(40px) saturate(180%)',
                           WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                         }}>
                      <div className="p-2">
                        <div className="px-4 py-3 text-slate-300/80 text-sm border-b border-white/10 drop-shadow-sm">
                          {item.name} Options
                        </div>
                        <button className="w-full text-left px-4 py-2.5 text-slate-200/90 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-200 text-sm backdrop-blur-xl">
                          View All
                        </button>
                        <button className="w-full text-left px-4 py-2.5 text-slate-200/90 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-200 text-sm backdrop-blur-xl">
                          Recent
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Enhanced Access Platform Button */}
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
                onClick={handleAccessPlatform}
                className="ml-6 bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 hover:border-white/20 px-6 py-2.5 rounded-xl font-medium text-white transition-all duration-300 hover:shadow-xl hover:shadow-black/30 hover:scale-105 drop-shadow-lg"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  backdropFilter: 'blur(20px) saturate(150%)',
                  WebkitBackdropFilter: 'blur(20px) saturate(150%)',
                }}
              >
                Access Platform
              </motion.button>
            </nav>

            {/* Enhanced Mobile Menu Button */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="md:hidden p-2.5 rounded-xl hover:bg-white/5 backdrop-blur-xl transition-all duration-300 border border-transparent hover:border-white/10 relative z-10"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ rotate: isMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isMenuOpen ? <X className="w-6 h-6 text-white drop-shadow-lg" /> : <Menu className="w-6 h-6 text-slate-200 drop-shadow-sm" />}
              </motion.div>
            </motion.button>
          </div>
        </div>

        {/* Enhanced Mobile Navigation Menu */}
        <motion.div
          initial={false}
          animate={{
            height: isMenuOpen ? 'auto' : 0,
            opacity: isMenuOpen ? 1 : 0
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="md:hidden overflow-hidden bg-slate-900/20 backdrop-blur-3xl border-t border-white/10 relative z-[9998]"
          style={{
            backdropFilter: 'blur(40px) saturate(180%)',
            WebkitBackdropFilter: 'blur(40px) saturate(180%)',
          }}
        >
          {/* Mobile menu glass overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/20 to-slate-900/30" />
          
          <div className="relative px-4 py-6 space-y-3">
            {navigationItems.map((item, index) => (
              <motion.button
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ 
                  opacity: isMenuOpen ? 1 : 0, 
                  x: isMenuOpen ? 0 : -20 
                }}
                transition={{ delay: isMenuOpen ? index * 0.1 : 0 }}
                onClick={() => {
                  handleNavigation(item.href);
                  setIsMenuOpen(false);
                }}
                className="w-full text-left px-4 py-3 text-slate-200/90 hover:text-white hover:bg-white/5 backdrop-blur-xl rounded-xl transition-all duration-300 font-medium border border-transparent hover:border-white/10 drop-shadow-sm"
              >
                {item.name}
              </motion.button>
            ))}
            
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ 
                opacity: isMenuOpen ? 1 : 0, 
                x: isMenuOpen ? 0 : -20 
              }}
              transition={{ delay: isMenuOpen ? navigationItems.length * 0.1 : 0 }}
              onClick={() => {
                handleAccessPlatform();
                setIsMenuOpen(false);
              }}
              className="w-full mt-4 bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 hover:border-white/20 px-4 py-3 rounded-xl font-medium text-white transition-all duration-300 drop-shadow-lg"
              style={{
                backdropFilter: 'blur(20px) saturate(150%)',
                WebkitBackdropFilter: 'blur(20px) saturate(150%)',
              }}
            >
              Access Platform
            </motion.button>
          </div>
        </motion.div>
      </motion.header>

      {/* Header Spacer - prevents content from hiding behind fixed header */}
      <div className="h-20" />
    </>
  );
};

export default FinancialHeader;