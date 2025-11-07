import React from 'react';
import { motion } from 'framer-motion';
import { 
  Brain,
  TrendingUp,
  BarChart3,
  MessageSquare,
  PieChart,
  GitCompare,
  ArrowRight,
  Sparkles,
  Activity,
  Target
} from 'lucide-react';

const AnalyticsMainPage = () => {
  // Analytics sections
  const analyticsTypes = [
    {
      id: 'ai-predictions',
      title: 'AI Predictions',
      description: 'Leverage advanced machine learning models to forecast stock prices, market movements, and identify potential investment opportunities.',
      icon: Brain,
      href: '/analytics/ai-predictions',
      color: 'from-purple-500 to-pink-500',
      features: ['Price Forecasting', 'Pattern Recognition', 'Risk Assessment', 'Trend Prediction']
    },
    {
      id: 'technical',
      title: 'Technical Analysis',
      description: 'Comprehensive technical indicators, chart patterns, and trading signals to help you make informed trading decisions.',
      icon: TrendingUp,
      href: '/analytics/technical',
      color: 'from-blue-500 to-cyan-500',
      features: ['Chart Patterns', 'Technical Indicators', 'Support/Resistance', 'Volume Analysis']
    },
    {
      id: 'fundamental',
      title: 'Fundamental Analysis',
      description: 'Deep dive into company financials, valuation metrics, and economic indicators to assess intrinsic value.',
      icon: BarChart3,
      href: '/analytics/fundamental',
      color: 'from-emerald-500 to-teal-500',
      features: ['Financial Ratios', 'Earnings Analysis', 'Balance Sheet Review', 'Cash Flow Analysis']
    },
    {
      id: 'sentiment',
      title: 'Sentiment Analysis',
      description: 'Track market sentiment through news analysis, social media trends, and investor behavior patterns.',
      icon: MessageSquare,
      href: '/analytics/sentiment',
      color: 'from-orange-500 to-red-500',
      features: ['News Sentiment', 'Social Media Trends', 'Investor Mood', 'Market Psychology']
    },
    {
      id: 'portfolio',
      title: 'Portfolio Analysis',
      description: 'Evaluate your portfolio performance, risk exposure, and asset allocation with advanced analytics tools.',
      icon: PieChart,
      href: '/analytics/portfolio',
      color: 'from-indigo-500 to-purple-500',
      features: ['Performance Tracking', 'Risk Metrics', 'Asset Allocation', 'Diversification Analysis']
    },
    {
      id: 'comparative',
      title: 'Comparative Analysis',
      description: 'Compare stocks, sectors, and market indices side-by-side to identify the best investment opportunities.',
      icon: GitCompare,
      href: '/analytics/comparative',
      color: 'from-yellow-500 to-orange-500',
      features: ['Stock Comparison', 'Sector Benchmarking', 'Peer Analysis', 'Performance Metrics']
    }
  ];

  // Stats for hero section
  const stats = [
    { label: 'Analysis Tools', value: '25+', icon: Activity },
    { label: 'Data Points', value: '1M+', icon: Target },
    { label: 'AI Models', value: '15+', icon: Sparkles }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <div className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated background gradient */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-purple-500/10 to-blue-500/10 animate-pulse" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-6 py-2 mb-6"
            >
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">AI-Powered Analytics</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl">
              Advanced Financial
              <span className="block bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Analytics Suite
              </span>
            </h1>

            <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-12 drop-shadow-lg">
              Harness the power of AI and data science to make smarter investment decisions. 
              Access comprehensive analysis tools designed for modern investors.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
                  >
                    <Icon className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                    <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-slate-400">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Analytics Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Choose Your Analysis Type
          </h2>
          <p className="text-slate-400 text-lg">
            Select from our comprehensive suite of analytical tools
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {analyticsTypes.map((type, index) => {
            const Icon = type.icon;
            return (
              <motion.div
                key={type.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="group relative bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-emerald-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/10 cursor-pointer overflow-hidden"
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${type.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                {/* Icon with gradient background */}
                <div className={`relative w-16 h-16 bg-gradient-to-br ${type.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <div className="relative">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                    {type.title}
                  </h3>
                  
                  <p className="text-slate-400 mb-6 leading-relaxed">
                    {type.description}
                  </p>

                  {/* Features list */}
                  <div className="space-y-2 mb-6">
                    {type.features.map((feature) => (
                      <div key={feature} className="flex items-center text-sm text-slate-500">
                        <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-2" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => window.location.href = type.href}
                    className="w-full bg-white/5 hover:bg-emerald-500 border border-white/10 hover:border-emerald-500 text-slate-300 hover:text-white py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-2 group"
                  >
                    <span>Explore {type.title}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="mt-20 bg-gradient-to-br from-emerald-500/10 to-purple-500/10 backdrop-blur-xl border border-white/10 rounded-3xl p-12 text-center"
        >
          <Sparkles className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
          <h3 className="text-3xl font-bold text-white mb-4">
            Need Custom Analytics?
          </h3>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Our team can create tailored analytical solutions to meet your specific investment needs. 
            Get in touch to discuss your requirements.
          </p>
          <button className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/50 hover:scale-105">
            Contact Our Team
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default AnalyticsMainPage;