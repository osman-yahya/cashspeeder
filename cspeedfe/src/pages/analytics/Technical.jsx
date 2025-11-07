import React from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  TrendingUp,
  TrendingDown,
  Activity,
  Layers,
  AlertTriangle,
  BarChart3,
  Signal,
} from 'lucide-react';

const TechnicalAnalysisPage = () => {
  const indicators = [
    { name: 'RSI (Relative Strength Index)', value: 58.3, signal: 'Neutral', direction: 'up' },
    { name: 'MACD', value: '+1.24', signal: 'Bullish Crossover', direction: 'up' },
    { name: 'Moving Average (50/200)', value: '50 > 200', signal: 'Golden Cross', direction: 'up' },
    { name: 'Bollinger Bands', value: 'Tightening', signal: 'Volatility Drop', direction: 'neutral' },
    { name: 'Volume Momentum', value: '+8.6%', signal: 'Rising Volume', direction: 'up' },
  ];

  const patternData = [
    { symbol: 'AAPL', name: 'Apple Inc.', pattern: 'Ascending Triangle', confidence: 82, direction: 'up' },
    { symbol: 'TSLA', name: 'Tesla Inc.', pattern: 'Head and Shoulders', confidence: 76, direction: 'down' },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', pattern: 'Cup and Handle', confidence: 88, direction: 'up' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', pattern: 'Flag Pattern', confidence: 79, direction: 'up' },
  ];

  const stats = [
    { label: 'Overall Market Trend', value: 'Bullish', icon: TrendingUp },
    { label: 'Avg Indicator Confidence', value: '81%', icon: Signal },
    { label: 'Active Signals', value: '24', icon: Activity },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-cyan-500/10 to-emerald-500/10" />

        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-6 py-2 mb-6">
              <LineChart className="w-5 h-5 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Price Pattern Recognition</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-2xl">
              Technical Analysis
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto drop-shadow-lg">
              Explore price action, momentum indicators, and chart patterns to identify short-term opportunities and key support/resistance levels.
            </p>
          </motion.div>

          {/* Stats */}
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

      {/* Technical Indicators */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
          <Layers className="w-6 h-6 text-emerald-400" />
          <span>Key Technical Indicators</span>
        </h2>

        <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-4 gap-4 p-4 border-b border-white/10 bg-white/5">
            <div className="col-span-2 text-sm font-semibold text-slate-300">Indicator</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Value</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Signal</div>
          </div>

          {indicators.map((i) => (
            <div
              key={i.name}
              className="grid grid-cols-4 gap-4 p-4 border-b border-white/5 hover:bg-white/5 transition-colors group"
            >
              <div className="col-span-2 text-white font-medium group-hover:text-emerald-400 transition-colors">
                {i.name}
              </div>
              <div className="text-right text-slate-300">{i.value}</div>
              <div
                className={`text-right font-semibold ${
                  i.direction === 'up'
                    ? 'text-emerald-400'
                    : i.direction === 'down'
                    ? 'text-red-400'
                    : 'text-slate-400'
                }`}
              >
                {i.signal}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chart Patterns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
          <BarChart3 className="w-6 h-6 text-emerald-400" />
          <span>Recognized Chart Patterns</span>
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {patternData.map((p) => (
            <div
              key={p.symbol}
              className="bg-slate-900/40 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-6 hover:border-emerald-500/40 transition-all hover:shadow-xl hover:shadow-emerald-500/10 text-center"
            >
              <div className="text-3xl font-bold text-white mb-2">{p.symbol}</div>
              <div className="text-slate-400 text-sm mb-2">{p.name}</div>
              <div
                className={`font-semibold mb-2 ${
                  p.direction === 'up' ? 'text-emerald-400' : 'text-red-400'
                }`}
              >
                {p.pattern}
              </div>
              <div className="relative w-full bg-slate-700/50 h-2 rounded-full overflow-hidden">
                <div
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-emerald-500 to-cyan-500"
                  style={{ width: `${p.confidence}%` }}
                />
              </div>
              <div className="text-sm text-slate-300 mt-2">{p.confidence}% confidence</div>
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
              Technical analysis is based on historical data and price trends. These signals do not
              guarantee future performance and should be combined with fundamental and sentiment
              insights before making trading decisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnicalAnalysisPage;
