import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  FileText, 
  PieChart, 
  BarChart3, 
  LineChart, 
  Globe, 
  Briefcase, 
  DollarSign,
  Calendar,
  Download,
  Eye,
  ChevronRight,
  Star,
  Clock
} from 'lucide-react';

const ReportsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Report categories
  const categories = [
    { id: 'all', name: 'All Reports', icon: FileText },
    { id: 'market', name: 'Market Analysis', icon: TrendingUp },
    { id: 'sector', name: 'Sector Reports', icon: PieChart },
    { id: 'company', name: 'Company Analysis', icon: Briefcase },
    { id: 'economic', name: 'Economic Outlook', icon: Globe },
    { id: 'technical', name: 'Technical Analysis', icon: BarChart3 },
  ];

  // Sample reports data
  const reports = [
    // Market Analysis
    {
      id: 1,
      category: 'market',
      title: 'Q4 2024 Global Market Overview',
      description: 'Comprehensive analysis of global equity markets performance and outlook for 2025',
      date: '2024-10-28',
      author: 'FinanceAI Research Team',
      pages: 42,
      featured: true,
      tags: ['Global Markets', 'Equities', 'Outlook']
    },
    {
      id: 2,
      category: 'market',
      title: 'Emerging Markets Monthly Report',
      description: 'Analysis of emerging market trends, risks, and opportunities in developing economies',
      date: '2024-10-25',
      author: 'Global Markets Division',
      pages: 28,
      featured: false,
      tags: ['Emerging Markets', 'Growth', 'Risk Assessment']
    },
    {
      id: 3,
      category: 'market',
      title: 'Cryptocurrency Market Analysis',
      description: 'Deep dive into crypto market trends, institutional adoption, and regulatory landscape',
      date: '2024-10-20',
      author: 'Digital Assets Team',
      pages: 35,
      featured: true,
      tags: ['Crypto', 'Bitcoin', 'Blockchain']
    },

    // Sector Reports
    {
      id: 4,
      category: 'sector',
      title: 'Technology Sector Deep Dive',
      description: 'AI revolution impact on tech giants, semiconductor trends, and cloud computing growth',
      date: '2024-10-26',
      author: 'Tech Sector Analysts',
      pages: 56,
      featured: true,
      tags: ['Technology', 'AI', 'Semiconductors']
    },
    {
      id: 5,
      category: 'sector',
      title: 'Healthcare & Biotech Outlook',
      description: 'Pharmaceutical innovations, biotech breakthroughs, and healthcare investment opportunities',
      date: '2024-10-24',
      author: 'Healthcare Research',
      pages: 38,
      featured: false,
      tags: ['Healthcare', 'Biotech', 'Pharma']
    },
    {
      id: 6,
      category: 'sector',
      title: 'Energy Transition Report',
      description: 'Renewable energy growth, oil market dynamics, and the future of clean energy investing',
      date: '2024-10-22',
      author: 'Energy Sector Team',
      pages: 45,
      featured: false,
      tags: ['Energy', 'Renewables', 'ESG']
    },
    {
      id: 7,
      category: 'sector',
      title: 'Financial Services Industry Analysis',
      description: 'Banking sector resilience, fintech disruption, and interest rate impact assessment',
      date: '2024-10-18',
      author: 'Financial Services Group',
      pages: 33,
      featured: false,
      tags: ['Banking', 'Fintech', 'Interest Rates']
    },

    // Company Analysis
    {
      id: 8,
      category: 'company',
      title: 'FAANG Stocks Valuation Analysis',
      description: 'Detailed financial analysis and valuation models for major tech companies',
      date: '2024-10-27',
      author: 'Equity Research Team',
      pages: 67,
      featured: true,
      tags: ['FAANG', 'Valuation', 'Tech Stocks']
    },
    {
      id: 9,
      category: 'company',
      title: 'Tesla: Growth vs Valuation',
      description: 'Comprehensive look at Tesla\'s fundamentals, growth prospects, and current valuation',
      date: '2024-10-23',
      author: 'Automotive Analysts',
      pages: 29,
      featured: false,
      tags: ['Tesla', 'EV', 'Growth Stocks']
    },
    {
      id: 10,
      category: 'company',
      title: 'Semiconductor Leaders Comparison',
      description: 'NVIDIA, AMD, and Intel competitive analysis and market position evaluation',
      date: '2024-10-19',
      author: 'Tech Hardware Team',
      pages: 41,
      featured: false,
      tags: ['Semiconductors', 'NVIDIA', 'AMD']
    },

    // Economic Outlook
    {
      id: 11,
      category: 'economic',
      title: 'Global Economic Forecast 2025',
      description: 'GDP growth projections, inflation outlook, and central bank policy expectations',
      date: '2024-10-29',
      author: 'Economics Research',
      pages: 52,
      featured: true,
      tags: ['GDP', 'Inflation', 'Monetary Policy']
    },
    {
      id: 12,
      category: 'economic',
      title: 'Fed Rate Path Analysis',
      description: 'Federal Reserve policy trajectory and implications for equity and bond markets',
      date: '2024-10-21',
      author: 'Macro Strategy Team',
      pages: 24,
      featured: false,
      tags: ['Fed', 'Interest Rates', 'Policy']
    },
    {
      id: 13,
      category: 'economic',
      title: 'Turkey Economic Outlook',
      description: 'Turkish economy analysis, TCMB policy review, and investment opportunities',
      date: '2024-10-17',
      author: 'EMEA Economics',
      pages: 31,
      featured: false,
      tags: ['Turkey', 'TCMB', 'Emerging Markets']
    },

    // Technical Analysis
    {
      id: 14,
      category: 'technical',
      title: 'S&P 500 Technical Outlook',
      description: 'Chart patterns, support/resistance levels, and technical indicators analysis',
      date: '2024-10-28',
      author: 'Technical Analysis Team',
      pages: 18,
      featured: false,
      tags: ['S&P 500', 'Charts', 'Technical']
    },
    {
      id: 15,
      category: 'technical',
      title: 'Gold & Precious Metals Technical',
      description: 'Technical analysis of gold, silver trends and key price levels to watch',
      date: '2024-10-25',
      author: 'Commodities Technical',
      pages: 15,
      featured: false,
      tags: ['Gold', 'Silver', 'Commodities']
    },
    {
      id: 16,
      category: 'technical',
      title: 'Bitcoin Technical Analysis',
      description: 'Cryptocurrency chart analysis, momentum indicators, and trading ranges',
      date: '2024-10-20',
      author: 'Crypto Technical Team',
      pages: 22,
      featured: false,
      tags: ['Bitcoin', 'Crypto', 'Trading']
    },
  ];

  // Filter reports based on selected category
  const filteredReports = selectedCategory === 'all' 
    ? reports 
    : reports.filter(report => report.category === selectedCategory);

  // Featured reports
  const featuredReports = reports.filter(report => report.featured);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <div className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/10 to-transparent" />
        <div className="relative max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-2xl">
              Investment Reports
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto drop-shadow-lg">
              Access comprehensive market analysis, sector insights, and expert research to make informed investment decisions
            </p>
          </motion.div>
        </div>
      </div>

      {/* Featured Reports Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center space-x-3 mb-6">
          <Star className="w-6 h-6 text-yellow-400" />
          <h2 className="text-2xl font-bold text-white">Featured Reports</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredReports.map((report, index) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-900/40 backdrop-blur-xl border border-yellow-500/30 rounded-2xl p-6 hover:border-yellow-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/20 cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center">
                  <Star className="w-6 h-6 text-slate-900" />
                </div>
                <div className="flex space-x-2">
                  <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
                    <Eye className="w-4 h-4 text-slate-300" />
                  </button>
                  <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
                    <Download className="w-4 h-4 text-slate-300" />
                  </button>
                </div>
              </div>
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">
                {report.title}
              </h3>
              <p className="text-sm text-slate-400 mb-4 line-clamp-2">
                {report.description}
              </p>
              <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                <span className="flex items-center">
                  <Calendar className="w-3 h-3 mr-1" />
                  {new Date(report.date).toLocaleDateString()}
                </span>
                <span>{report.pages} pages</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {report.tags.slice(0, 2).map(tag => (
                  <span key={tag} className="px-2 py-1 bg-yellow-500/10 text-yellow-400 rounded-lg text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-medium transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/50'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReports.map((report, index) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-emerald-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10 cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-slate-900" />
                </div>
                <div className="flex space-x-2">
                  <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
                    <Eye className="w-4 h-4 text-slate-300" />
                  </button>
                  <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
                    <Download className="w-4 h-4 text-slate-300" />
                  </button>
                </div>
              </div>

              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                {report.title}
              </h3>
              
              <p className="text-sm text-slate-400 mb-4 line-clamp-2">
                {report.description}
              </p>

              <div className="mb-3">
                <p className="text-xs text-slate-500">By {report.author}</p>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                <span className="flex items-center">
                  <Calendar className="w-3 h-3 mr-1" />
                  {new Date(report.date).toLocaleDateString()}
                </span>
                <span>{report.pages} pages</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {report.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-emerald-500/10 text-emerald-400 rounded-lg text-xs">
                    {tag}
                  </span>
                ))}
              </div>

              <button className="w-full bg-white/5 hover:bg-emerald-500 border border-white/10 hover:border-emerald-500 text-slate-300 hover:text-white py-2.5 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-2 group">
                <span>View Report</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;