import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, ChevronDown, TrendingUp, TrendingDown } from 'lucide-react';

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
    { name: 'About', href: '/about' },
    { name: 'Support', href: '/support' },
    { name: 'Reports', href: '/reports' },
    { name: 'Analytics', href: '/analytics', hasDropdown: true, dropdownItems: [
        { name: 'AI Analysis', href: '/analytics/ai-predictions' },
        { name: 'Comparative Analysis', href: '/analytics/comparative' },
        { name: 'Fundamental Analysis', href: '/analytics/fundamental' },
        { name: 'Portfolio Analysis', href: '/analytics/portfolio' },
        { name: 'Sentiment Analysis', href: '/analytics/sentiment' },
        { name: 'Technical Analysis', href: '/analytics/technical' },
      ],
    },
  ];

  // Market data for ticker
  const marketData = [
    { symbol: 'S&P 500', value: '4,917', change: '+0.85%', isPositive: true },
    { symbol: 'DOW', value: '38,231', change: '+0.41%', isPositive: true },
    { symbol: 'NASDAQ', value: '15,481', change: '+1.12%', isPositive: true },
    { symbol: 'BIST 100', value: '9,847', change: '+2.34%', isPositive: true },
    { symbol: 'BIST 30', value: '10,234', change: '+1.87%', isPositive: true },
    { symbol: 'GOLD (oz)', value: '$2,146', change: '-0.12%', isPositive: false },
    { symbol: 'SILVER (oz)', value: '$25.43', change: '+0.34%', isPositive: true },
    { symbol: 'OIL (bbl)', value: '$78.92', change: '-0.56%', isPositive: false },
    { symbol: 'USD/TRY', value: '₺34.28', change: '+0.15%', isPositive: true },
    { symbol: 'USD/EUR', value: '€0.93', change: '+0.02%', isPositive: true },
    { symbol: 'GBP/USD', value: '$1.27', change: '-0.08%', isPositive: false },
    { symbol: 'USD/JPY', value: '¥149.85', change: '+0.21%', isPositive: true },
    { symbol: 'BTC', value: '$68,530', change: '+1.3%', isPositive: true },
    { symbol: 'ETH', value: '$3,842', change: '+2.1%', isPositive: true },
    { symbol: 'BNB', value: '$612', change: '+0.87%', isPositive: true },
    { symbol: 'SOL', value: '$178', change: '+3.45%', isPositive: true },
    { symbol: 'AAPL', value: '$189.43', change: '+1.23%', isPositive: true },
    { symbol: 'TSLA', value: '$242.84', change: '-0.45%', isPositive: false },
    { symbol: 'MSFT', value: '$415.26', change: '+0.67%', isPositive: true },
    { symbol: 'GOOGL', value: '$141.80', change: '+0.92%', isPositive: true },
  ];

  // Handle navigation
  const handleNavigation = (href) => {
    console.log(`Navigating to: ${href}`);
    window.location.href = href;
  };

  const handleAuthAction = () => {
    console.log('Opening authentication...');
    window.location.href = '/login';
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
                <img 
                  src="/your-logo.png"
                  alt="FinanceAI Logo"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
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
                    <div className="absolute top-full left-0 mt-2 w-56 bg-slate-900/30 backdrop-blur-3xl rounded-2xl border border-white/10 shadow-2xl shadow-black/50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50"
                         style={{
                           backdropFilter: 'blur(40px) saturate(180%)',
                           WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                         }}>
                      <div className="p-2">
                        <div className="px-4 py-3 text-slate-300/80 text-sm border-b border-white/10 drop-shadow-sm font-semibold">
                          {item.name}
                        </div>
                        {item.dropdownItems ? (
                          item.dropdownItems.map((dropdownItem) => (
                            <button 
                              key={dropdownItem.name}
                              onClick={() => handleNavigation(dropdownItem.href)}
                              className="w-full text-left px-4 py-2.5 text-slate-200/90 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-200 text-sm backdrop-blur-xl"
                            >
                              {dropdownItem.name}
                            </button>
                          ))
                        ) : null}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Enhanced Sign Up / Login Button */}
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
                onClick={handleAuthAction}
                className="ml-6 bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 hover:border-white/20 px-6 py-2.5 rounded-xl font-medium text-white transition-all duration-300 hover:shadow-xl hover:shadow-black/30 hover:scale-105 drop-shadow-lg"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  backdropFilter: 'blur(20px) saturate(150%)',
                  WebkitBackdropFilter: 'blur(20px) saturate(150%)',
                }}
              >
                Sign Up / Login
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
                handleAuthAction();
                setIsMenuOpen(false);
              }}
              className="w-full mt-4 bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 hover:border-white/20 px-4 py-3 rounded-xl font-medium text-white transition-all duration-300 drop-shadow-lg"
              style={{
                backdropFilter: 'blur(20px) saturate(150%)',
                WebkitBackdropFilter: 'blur(20px) saturate(150%)',
              }}
            >
              Sign Up / Login
            </motion.button>
          </div>
        </motion.div>
      </motion.header>

      {/* Market Ticker Banner - Below Header */}
      <motion.div 
        className="fixed top-[80px] w-full z-[9998] bg-slate-950/40 backdrop-blur-xl border-b border-white/5 overflow-hidden"
        initial={{ opacity: 1, y: 0 }}
        animate={{ 
          opacity: scrolled ? 0 : 1,
          y: scrolled ? -20 : 0
        }}
        transition={{ duration: 0.3 }}
        style={{
          backdropFilter: 'blur(30px) saturate(150%)',
          WebkitBackdropFilter: 'blur(30px) saturate(150%)',
          pointerEvents: scrolled ? 'none' : 'auto'
        }}>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/20 via-transparent to-slate-900/20" />
        
        <div className="relative flex whitespace-nowrap py-2.5">
          {/* First set of market data */}
          <motion.div
            className="flex items-center space-x-8 px-8"
            animate={{ x: [0, -1920] }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {[...marketData, ...marketData, ...marketData, ...marketData].map((item, index) => (
              <div 
                key={index}
                className="flex items-center space-x-2 px-4 py-1.5 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 cursor-pointer group"
              >
                <span className="text-slate-300 font-semibold text-sm drop-shadow-sm group-hover:text-white transition-colors">
                  {item.symbol}
                </span>
                <span className="text-white font-bold text-sm drop-shadow-sm">
                  {item.value}
                </span>
                <span className={`flex items-center text-sm font-bold ${
                  item.isPositive ? 'text-emerald-400' : 'text-red-400'
                } drop-shadow-sm`}>
                  {item.isPositive ? (
                    <TrendingUp className="w-3 h-3 mr-0.5" />
                  ) : (
                    <TrendingDown className="w-3 h-3 mr-0.5" />
                  )}
                  {item.change}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Header + Ticker Spacer - prevents content from hiding behind fixed elements */}
      <div className="h-[130px]" />

      {/* Demo Content */}
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-4">Welcome to FinanceAI</h1>
          <p className="text-slate-300 text-lg">
            Your advanced financial prediction engine with real-time market data.
          </p>
        </div>
      </div>
    </>
  );
};

export default FinancialHeader;