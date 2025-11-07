import React from 'react';
import { motion } from 'framer-motion';
import {
  MessageSquare,
  Smile,
  Frown,
  TrendingUp,
  TrendingDown,
  Gauge,
  BarChart3,
  AlertTriangle,
} from 'lucide-react';

const SentimentAnalysisPage = () => {
  const sentimentOverview = [
    { label: 'Market Sentiment', value: 'Bullish', change: '+5.2%', icon: TrendingUp },
    { label: 'Positive Mentions', value: '62%', icon: Smile },
    { label: 'Negative Mentions', value: '18%', icon: Frown },
  ];

  const sentimentData = [
    {
      source: 'Reddit',
      sentiment: 'Bullish',
      positive: 68,
      negative: 20,
      neutral: 12,
      trend: 'up',
    },
    {
      source: 'Twitter (X)',
      sentiment: 'Neutral',
      positive: 53,
      negative: 31,
      neutral: 16,
      trend: 'down',
    },
    {
      source: 'Financial News',
      sentiment: 'Bearish',
      positive: 41,
      negative: 45,
      neutral: 14,
      trend: 'down',
    },
    {
      source: 'YouTube Comments',
      sentiment: 'Bullish',
      positive: 66,
      negative: 22,
      neutral: 12,
      trend: 'up',
    },
  ];

  const sentimentLeaders = [
    { symbol: 'NVDA', name: 'NVIDIA Corp.', sentiment: 'Very Positive', score: 91 },
    { symbol: 'AAPL', name: 'Apple Inc.', sentiment: 'Positive', score: 83 },
    { symbol: 'TSLA', name: 'Tesla Inc.', sentiment: 'Neutral', score: 55 },
    { symbol: 'BTC', name: 'Bitcoin', sentiment: 'Positive', score: 76 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-rose-500/10 to-pink-500/10" />

        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-pink-500/10 border border-pink-500/20 rounded-full px-6 py-2 mb-6">
              <MessageSquare className="w-5 h-5 text-pink-400" />
              <span className="text-pink-400 font-semibold">AI-Based Market Emotion Tracking</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-2xl">
              Sentiment Analysis
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto drop-shadow-lg">
              Real-time analysis of news, social media, and market data to measure investor mood
              and detect shifts in confidence or fear.
            </p>
          </motion.div>

          {/* Overview Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto mt-12">
            {sentimentOverview.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="bg-slate-900/40 backdrop-blur-xl border border-pink-500/20 rounded-2xl p-6 text-center"
                >
                  <Icon className="w-8 h-8 text-pink-400 mx-auto mb-2" />
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                  {stat.change && (
                    <div className="text-xs text-emerald-400 mt-1">{stat.change} this week</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sentiment by Source */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
          <Gauge className="w-6 h-6 text-pink-400" />
          <span>Sentiment by Data Source</span>
        </h2>

        <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-6 gap-4 p-4 border-b border-white/10 bg-white/5">
            <div className="col-span-2 text-sm font-semibold text-slate-300">Source</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Sentiment</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Positive</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Negative</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Neutral</div>
          </div>

          {sentimentData.map((d) => (
            <div
              key={d.source}
              className="grid grid-cols-6 gap-4 p-4 border-b border-white/5 hover:bg-white/5 transition-colors group"
            >
              <div className="col-span-2 flex items-center space-x-3">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    d.trend === 'up' ? 'bg-emerald-500/20' : 'bg-red-500/20'
                  }`}
                >
                  {d.trend === 'up' ? (
                    <TrendingUp className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-red-400" />
                  )}
                </div>
                <div>
                  <div className="font-semibold text-white group-hover:text-pink-400 transition-colors">
                    {d.source}
                  </div>
                  <div className="text-xs text-slate-400">{d.sentiment}</div>
                </div>
              </div>

              <div className="text-right font-semibold text-slate-300">{d.sentiment}</div>
              <div className="text-right text-emerald-400 font-semibold">{d.positive}%</div>
              <div className="text-right text-red-400 font-semibold">{d.negative}%</div>
              <div className="text-right text-slate-400">{d.neutral}%</div>
            </div>
          ))}
        </div>
      </div>

      {/* Sentiment Leaders */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
          <BarChart3 className="w-6 h-6 text-pink-400" />
          <span>Top Assets by Sentiment Score</span>
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {sentimentLeaders.map((s) => (
            <div
              key={s.symbol}
              className="bg-slate-900/40 backdrop-blur-xl border border-pink-500/20 rounded-2xl p-6 hover:border-pink-500/40 transition-all hover:shadow-xl hover:shadow-pink-500/10 text-center"
            >
              <div className="text-3xl font-bold text-white mb-2">{s.symbol}</div>
              <div className="text-slate-400 text-sm mb-3">{s.name}</div>
              <div className="text-pink-400 font-semibold mb-2">{s.sentiment}</div>
              <div className="relative w-full bg-slate-700/50 h-2 rounded-full overflow-hidden">
                <div
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-pink-500 to-rose-500"
                  style={{ width: `${s.score}%` }}
                />
              </div>
              <div className="text-sm text-slate-300 mt-2">{s.score}% positivity</div>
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
              Sentiment analysis is based on AI interpretation of public content. Results are
              indicative and may not always reflect true market consensus. Always perform your own
              due diligence before investing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SentimentAnalysisPage;
