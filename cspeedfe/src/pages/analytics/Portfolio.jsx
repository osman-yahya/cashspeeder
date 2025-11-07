import React from 'react';
import { motion } from 'framer-motion';
import {
  PieChart,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Percent,
  DollarSign,
  AlertTriangle,
} from 'lucide-react';

const PortfolioAnalysisPage = () => {
  const holdings = [
    { symbol: 'AAPL', name: 'Apple Inc.', allocation: 28, change: 4.2, value: 28000 },
    { symbol: 'TSLA', name: 'Tesla Inc.', allocation: 20, change: 5.8, value: 20000 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', allocation: 18, change: 2.7, value: 18000 },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', allocation: 15, change: 3.1, value: 15000 },
    { symbol: 'BTC', name: 'Bitcoin', allocation: 10, change: 6.4, value: 10000 },
    { symbol: 'GOLD', name: 'Gold ETF', allocation: 9, change: -1.3, value: 9000 },
  ];

  const stats = [
    { label: 'Total Portfolio Value', value: '$100,000', icon: DollarSign },
    { label: 'Overall Return', value: '+3.8%', icon: TrendingUp },
    { label: 'Diversification Score', value: '87%', icon: Percent },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-lime-500/10 to-emerald-500/10" />

        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-6 py-2 mb-6">
              <PieChart className="w-5 h-5 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Portfolio Overview</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-2xl">
              Portfolio Analysis
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto drop-shadow-lg">
              Review portfolio allocation, asset performance, and diversification to optimize
              long-term returns and reduce risk.
            </p>
          </motion.div>

          {/* Portfolio Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto mt-12">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="bg-slate-900/40 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-6 text-center"
                >
                  <Icon className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                  <div className="text-3xl font-bold text-white mb-1">{s.value}</div>
                  <div className="text-sm text-slate-400">{s.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Holdings Table */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
          <BarChart3 className="w-6 h-6 text-emerald-400" />
          <span>Portfolio Holdings</span>
        </h2>

        <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-6 gap-4 p-4 border-b border-white/10 bg-white/5">
            <div className="col-span-2 text-sm font-semibold text-slate-300">Asset</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Value</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Allocation</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Change</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Trend</div>
          </div>

          {holdings.map((h) => (
            <div
              key={h.symbol}
              className="grid grid-cols-6 gap-4 p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group"
            >
              <div className="col-span-2 flex items-center space-x-3">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    h.change >= 0 ? 'bg-emerald-500/20' : 'bg-red-500/20'
                  }`}
                >
                  {h.change >= 0 ? (
                    <TrendingUp className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-red-400" />
                  )}
                </div>
                <div>
                  <div className="font-semibold text-white group-hover:text-emerald-400 transition-colors">
                    {h.symbol}
                  </div>
                  <div className="text-xs text-slate-400">{h.name}</div>
                </div>
              </div>

              <div className="text-right font-semibold text-slate-300">
                ${h.value.toLocaleString()}
              </div>

              <div className="text-right text-slate-300">{h.allocation}%</div>

              <div
                className={`text-right font-bold flex items-center justify-end ${
                  h.change >= 0 ? 'text-emerald-400' : 'text-red-400'
                }`}
              >
                {h.change >= 0 ? '+' : ''}
                {h.change.toFixed(2)}%
              </div>

              <div className="text-right text-slate-300">
                {h.change >= 0 ? 'Bullish' : 'Bearish'}
              </div>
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
              Portfolio data is simulated for demonstration purposes. Actual performance may vary.
              This analysis is not financial advice. Please consult a licensed financial advisor for
              investment decisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioAnalysisPage;
