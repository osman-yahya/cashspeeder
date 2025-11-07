import React from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  DollarSign, 
  LineChart, 
  BarChart3, 
  Percent, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle 
} from 'lucide-react';

const FundamentalAnalysisPage = () => {
  const fundamentals = [
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      marketCap: '2.9T',
      peRatio: 28.4,
      eps: 6.12,
      revenueGrowth: 8.2,
      roe: 34.5,
      direction: 'up',
    },
    {
      symbol: 'TSLA',
      name: 'Tesla Inc.',
      marketCap: '800B',
      peRatio: 62.1,
      eps: 3.45,
      revenueGrowth: 12.4,
      roe: 18.9,
      direction: 'up',
    },
    {
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      marketCap: '1.8T',
      peRatio: 27.2,
      eps: 5.31,
      revenueGrowth: 6.3,
      roe: 27.8,
      direction: 'up',
    },
    {
      symbol: 'NFLX',
      name: 'Netflix Inc.',
      marketCap: '260B',
      peRatio: 33.6,
      eps: 9.74,
      revenueGrowth: 4.1,
      roe: 21.4,
      direction: 'up',
    },
    {
      symbol: 'DIS',
      name: 'Walt Disney Co.',
      marketCap: '180B',
      peRatio: 42.8,
      eps: 2.45,
      revenueGrowth: -1.8,
      roe: 9.6,
      direction: 'down',
    },
  ];

  const stats = [
    { label: 'Avg P/E Ratio', value: '38.2', icon: LineChart },
    { label: 'Avg ROE', value: '22.4%', icon: Percent },
    { label: 'Total Market Cap', value: '$5.9T', icon: DollarSign },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-blue-500/10" />

        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-6 py-2 mb-6">
              <Building2 className="w-5 h-5 text-blue-400" />
              <span className="text-blue-400 font-semibold">Company Financial Insights</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-2xl">
              Fundamental Analysis
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto drop-shadow-lg">
              Evaluate company value through financial indicators — P/E, EPS, revenue growth, and return on equity — to identify long-term opportunities.
            </p>
          </motion.div>

          <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto mt-12">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="bg-slate-900/40 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-6 text-center"
                >
                  <Icon className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <div className="text-3xl font-bold text-white mb-1">{s.value}</div>
                  <div className="text-sm text-slate-400">{s.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fundamentals Table */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
          <BarChart3 className="w-6 h-6 text-blue-400" />
          <span>Key Financial Metrics</span>
        </h2>

        <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-7 gap-4 p-4 border-b border-white/10 bg-white/5">
            <div className="col-span-2 text-sm font-semibold text-slate-300">Company</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Market Cap</div>
            <div className="text-sm font-semibold text-slate-300 text-right">P/E Ratio</div>
            <div className="text-sm font-semibold text-slate-300 text-right">EPS ($)</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Revenue Growth</div>
            <div className="text-sm font-semibold text-slate-300 text-right">ROE</div>
          </div>

          {fundamentals.map((f) => (
            <div
              key={f.symbol}
              className="grid grid-cols-7 gap-4 p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group"
            >
              <div className="col-span-2 flex items-center space-x-3">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    f.direction === 'up' ? 'bg-emerald-500/20' : 'bg-red-500/20'
                  }`}
                >
                  {f.direction === 'up' ? (
                    <TrendingUp className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-red-400" />
                  )}
                </div>
                <div>
                  <div className="font-semibold text-white group-hover:text-blue-400 transition-colors">
                    {f.symbol}
                  </div>
                  <div className="text-xs text-slate-400">{f.name}</div>
                </div>
              </div>

              <div className="text-right font-semibold text-slate-300">{f.marketCap}</div>
              <div className="text-right text-slate-300">{f.peRatio}</div>
              <div className="text-right text-slate-300">{f.eps.toFixed(2)}</div>
              <div
                className={`text-right font-bold ${
                  f.revenueGrowth >= 0 ? 'text-emerald-400' : 'text-red-400'
                } flex items-center justify-end`}
              >
                {f.revenueGrowth >= 0 ? (
                  <TrendingUp className="w-4 h-4 mr-1" />
                ) : (
                  <TrendingDown className="w-4 h-4 mr-1" />
                )}
                {f.revenueGrowth}%
              </div>
              <div className="text-right text-slate-300">{f.roe}%</div>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-6 flex items-start space-x-4">
          <AlertTriangle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-amber-400 mb-2">Disclaimer</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Fundamental data is based on public financial reports and market sources.
              This content is for informational purposes only and does not constitute investment advice.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FundamentalAnalysisPage;
