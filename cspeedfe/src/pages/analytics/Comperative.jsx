import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Sigma,
  Percent,
  AlertTriangle,
} from 'lucide-react';

const ComparativeAnalysisPage = () => {
  const [selectedAssets, setSelectedAssets] = useState(['AAPL', 'TSLA', 'NVDA']);

  const comparisons = [
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      price: 189.43,
      change: 4.13,
      volatility: 1.8,
      correlation: 0.82,
      trend: 'up',
    },
    {
      symbol: 'TSLA',
      name: 'Tesla Inc.',
      price: 242.84,
      change: 5.26,
      volatility: 2.4,
      correlation: 0.74,
      trend: 'up',
    },
    {
      symbol: 'NVDA',
      name: 'NVIDIA Corp.',
      price: 485.5,
      change: 4.79,
      volatility: 1.9,
      correlation: 0.88,
      trend: 'up',
    },
  ];

  const metrics = [
    { label: 'Average Gain', value: '+4.72%', icon: TrendingUp },
    { label: 'Average Volatility', value: '2.03%', icon: Activity },
    { label: 'Mean Correlation', value: '0.81', icon: Sigma },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-blue-500/10 to-emerald-500/10" />
        </div>

        {/* Header */}
        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-6 py-2 mb-6">
              <BarChart3 className="w-5 h-5 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Data-Driven Comparison</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-2xl">
              Comparative Analysis
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto drop-shadow-lg">
              Compare performance, volatility, and correlation between multiple assets to identify
              relative market strength and diversification potential.
            </p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto mt-12">
            {metrics.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.label}
                  className="bg-slate-900/40 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-6 text-center"
                >
                  <Icon className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                  <div className="text-3xl font-bold text-white mb-1">{m.value}</div>
                  <div className="text-sm text-slate-400">{m.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
          <BarChart3 className="w-6 h-6 text-emerald-400" />
          <span>Asset Comparison Table</span>
        </h2>

        <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-6 gap-4 p-4 border-b border-white/10 bg-white/5">
            <div className="col-span-2 text-sm font-semibold text-slate-300">Asset</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Price</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Change</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Volatility</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Correlation</div>
          </div>

          {comparisons.map((a) => (
            <div
              key={a.symbol}
              className="grid grid-cols-6 gap-4 p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group"
            >
              <div className="col-span-2 flex items-center space-x-3">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    a.trend === 'up' ? 'bg-emerald-500/20' : 'bg-red-500/20'
                  }`}
                >
                  {a.trend === 'up' ? (
                    <TrendingUp className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-red-400" />
                  )}
                </div>
                <div>
                  <div className="font-semibold text-white group-hover:text-emerald-400 transition-colors">
                    {a.symbol}
                  </div>
                  <div className="text-xs text-slate-400">{a.name}</div>
                </div>
              </div>

              <div className="text-right font-semibold text-slate-300">
                ${a.price.toLocaleString()}
              </div>

              <div
                className={`text-right font-bold flex items-center justify-end ${
                  a.change >= 0 ? 'text-emerald-400' : 'text-red-400'
                }`}
              >
                {a.change >= 0 ? (
                  <ArrowUpRight className="w-4 h-4 mr-1" />
                ) : (
                  <ArrowDownRight className="w-4 h-4 mr-1" />
                )}
                {Math.abs(a.change).toFixed(2)}%
              </div>

              <div className="text-right text-slate-300">{a.volatility.toFixed(2)}%</div>
              <div className="text-right text-slate-300">{a.correlation.toFixed(2)}</div>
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
              This comparative data is provided for analytical purposes only and should not be
              considered investment advice. Past performance is not indicative of future results.
              Always perform your own due diligence.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparativeAnalysisPage;
