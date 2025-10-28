import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown,
  Brain, 
  BarChart3, 
  Shield, 
  Zap, 
  Globe, 
  ArrowRight, 
  Star,
  ChevronDown,
  Menu,
  X,
  Target,
  Users,
  Award,
  LineChart,
  PieChart,
  Activity,
  DollarSign,
  Briefcase,
  Calculator,
  Database,
  Lock
} from 'lucide-react';

// Financial Chart Background Component
const FinancialChartBg = () => (
  <div className="absolute inset-0 opacity-10">
    <svg width="100%" height="100%" className="absolute inset-0">
      <defs>
        <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
      
      {/* Financial chart lines */}
      <path 
        d="M0,200 Q200,150 400,180 T800,160 L800,400 L0,400 Z" 
        fill="url(#greenGradient)" 
        opacity="0.3"
      />
      <path 
        d="M0,300 Q300,250 600,270 T1200,240" 
        stroke="#10B981" 
        strokeWidth="2" 
        fill="none" 
        opacity="0.6"
      />
      <path 
        d="M0,350 Q250,320 500,340 T1000,310" 
        stroke="#EF4444" 
        strokeWidth="1.5" 
        fill="none" 
        opacity="0.4"
      />
      
      <defs>
        <linearGradient id="greenGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.3"/>
          <stop offset="100%" stopColor="#10B981" stopOpacity="0"/>
        </linearGradient>
      </defs>
    </svg>
  </div>
);

// Market Ticker Component
const MarketTicker = () => {
  const tickers = [
    { symbol: 'AAPL', price: '184.25', change: '+2.34', positive: true },
    { symbol: 'GOOGL', price: '142.87', change: '-0.89', positive: false },
    { symbol: 'MSFT', price: '378.91', change: '+5.67', positive: true },
    { symbol: 'TSLA', price: '238.45', change: '-3.21', positive: false },
    { symbol: 'NVDA', price: '721.33', change: '+12.45', positive: true },
  ];

  return (
    <div className="overflow-hidden bg-slate-900/50 backdrop-blur-sm border-t border-b border-slate-700/50">
      <motion.div
        animate={{ x: [0, -100] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="flex whitespace-nowrap py-2"
      >
        {[...tickers, ...tickers].map((ticker, index) => (
          <div key={index} className="flex items-center mx-8 text-sm">
            <span className="text-slate-300 font-medium">{ticker.symbol}</span>
            <span className="text-white font-bold mx-2">${ticker.price}</span>
            <span className={`font-medium ${ticker.positive ? 'text-emerald-400' : 'text-red-400'}`}>
              {ticker.change}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const MainPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-hidden relative">
      

      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-32">
        {/* Subtle background elements */}
        <motion.div 
          style={{ y: y1 }}
          className="absolute top-32 left-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl"
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute bottom-20 right-10 w-80 h-80 bg-slate-700/10 rounded-full blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-12"
          >
            <motion.div variants={itemVariants} className="space-y-8">
              <motion.div 
                className="inline-flex items-center px-6 py-3 bg-slate-800/50 rounded-full backdrop-blur-sm border border-slate-700/50"
                whileHover={{ scale: 1.05, borderColor: 'rgba(52, 211, 153, 0.5)' }}
              >
                <div className="w-2 h-2 bg-emerald-400 rounded-full mr-3 animate-pulse" />
                <span className="text-sm font-medium text-slate-300">AI-Powered Financial Intelligence</span>
              </motion.div>
              
              <h1 className="text-6xl md:text-8xl font-extralight leading-tight tracking-tight">
                <span className="font-thin text-slate-300">Predict</span>
                <br />
                <span className="font-bold text-white">Financial</span>
                <br />
                <span className="bg-gradient-to-r from-emerald-400 to-slate-300 bg-clip-text text-transparent font-bold">
                  Markets
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-slate-400 max-w-4xl mx-auto leading-relaxed font-light">
                Advanced machine learning algorithms analyze global markets in real-time, 
                delivering institutional-grade predictions to optimize your investment strategy 
                with unprecedented precision and confidence.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.button 
                className="group bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-700 hover:to-slate-600 px-10 py-4 rounded-2xl font-semibold text-lg flex items-center border border-slate-600/50 hover:border-slate-500/50 transition-all"
                whileHover={{ 
                  scale: 1.02, 
                  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
                  y: -2
                }}
                whileTap={{ scale: 0.98 }}
              >
                Start Analysis
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <motion.button 
                className="border border-slate-600/50 hover:border-slate-500/50 px-10 py-4 rounded-2xl font-semibold text-lg hover:bg-slate-800/50 transition-all backdrop-blur-sm"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                View Demo
              </motion.button>
            </motion.div>

            <motion.div variants={itemVariants} className="pt-12">
              <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-slate-400">
                <div className="flex items-center bg-slate-800/30 px-4 py-2 rounded-full">
                  <TrendingUp className="w-4 h-4 text-emerald-400 mr-2" />
                  <span>94.7% Accuracy Rate</span>
                </div>
                <div className="flex items-center bg-slate-800/30 px-4 py-2 rounded-full">
                  <Users className="w-4 h-4 text-blue-400 mr-2" />
                  <span>Enterprise Grade</span>
                </div>
                <div className="flex items-center bg-slate-800/30 px-4 py-2 rounded-full">
                  <Lock className="w-4 h-4 text-slate-400 mr-2" />
                  <span>Bank-Level Security</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6 text-slate-500" />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-extralight mb-8 text-white">
              Professional{' '}
              <span className="font-bold bg-gradient-to-r from-emerald-400 to-slate-300 bg-clip-text text-transparent">
                Analytics
              </span>
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed">
              Institutional-grade tools and insights designed for serious investors 
              who demand precision and reliability in their financial decisions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <LineChart className="w-7 h-7" />,
                title: "Predictive Analytics",
                description: "Advanced forecasting models that analyze market patterns, sentiment data, and economic indicators to predict price movements with institutional accuracy.",
                accent: "emerald"
              },
              {
                icon: <Database className="w-7 h-7" />,
                title: "Real-Time Processing",
                description: "Lightning-fast data processing of global markets, news feeds, and economic events with sub-second latency for immediate actionable insights.",
                accent: "blue"
              },
              {
                icon: <Shield className="w-7 h-7" />,
                title: "Risk Management",
                description: "Comprehensive risk assessment frameworks with Monte Carlo simulations, VaR calculations, and stress testing for portfolio optimization.",
                accent: "slate"
              },
              {
                icon: <Target className="w-7 h-7" />,
                title: "Portfolio Intelligence",
                description: "AI-driven asset allocation recommendations with dynamic rebalancing strategies tailored to your risk profile and investment objectives.",
                accent: "emerald"
              },
              {
                icon: <Activity className="w-7 h-7" />,
                title: "Market Monitoring",
                description: "24/7 global market surveillance with intelligent alerts for significant events, anomalies, and emerging opportunities across all asset classes.",
                accent: "red"
              },
              {
                icon: <Briefcase className="w-7 h-7" />,
                title: "Strategy Backtesting",
                description: "Robust backtesting engine with historical market data spanning decades to validate strategies before deployment with statistical significance.",
                accent: "blue"
              }
            ].map((feature, index) => {
              const accentColors = {
                emerald: "from-emerald-500/20 to-emerald-600/20 border-emerald-500/20 hover:border-emerald-400/40",
                blue: "from-blue-500/20 to-blue-600/20 border-blue-500/20 hover:border-blue-400/40",
                slate: "from-slate-500/20 to-slate-600/20 border-slate-500/20 hover:border-slate-400/40",
                red: "from-red-500/20 to-red-600/20 border-red-500/20 hover:border-red-400/40"
              };

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className={`group bg-gradient-to-br ${accentColors[feature.accent]} backdrop-blur-sm rounded-3xl p-8 border transition-all duration-500 hover:shadow-2xl hover:shadow-black/20`}
                >
                  <div className="w-14 h-14 bg-slate-800/50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-slate-100 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed font-light group-hover:text-slate-300 transition-colors">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/50 to-slate-800/50" />
        <div className="max-w-5xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-8">
              <h2 className="text-5xl md:text-7xl font-extralight leading-tight">
                <span className="text-slate-300">Ready to</span>
                <br />
                <span className="font-bold bg-gradient-to-r from-emerald-400 to-slate-200 bg-clip-text text-transparent">
                  Revolutionize
                </span>
                <br />
                <span className="text-white font-light">Your Trading?</span>
              </h2>
              <p className="text-xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed">
                Join institutional investors and hedge funds who trust our AI-driven insights 
                to navigate complex markets and generate superior returns.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.button 
                className="group bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-slate-500 px-12 py-6 rounded-2xl font-semibold text-xl transition-all duration-300"
                whileHover={{ 
                  scale: 1.02, 
                  boxShadow: "0 25px 50px rgba(0, 0, 0, 0.5)",
                  y: -4
                }}
                whileTap={{ scale: 0.98 }}
              >
                Start Free Trial
                <ArrowRight className="inline ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <motion.button 
                className="border border-slate-600 hover:border-slate-500 px-12 py-6 rounded-2xl font-semibold text-xl hover:bg-slate-800/30 transition-all duration-300"
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
              >
                Schedule Demo
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-slate-800/50 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-10 h-10 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl flex items-center justify-center border border-slate-600/50">
                <Brain className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <span className="text-lg font-bold text-white">FinanceAI</span>
                <div className="text-xs text-slate-400">Professional Edition</div>
              </div>
            </div>
            <p className="text-slate-400 text-sm">
              © 2025 FinanceAI Technologies. Institutional-grade financial intelligence.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainPage;