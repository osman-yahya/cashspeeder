import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Brain,
  TrendingUp,
  TrendingDown,
  Search,
  Calendar,
  Target,
  Zap,
  AlertCircle,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Sparkles
} from 'lucide-react';

const AIPredictionsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTimeframe, setSelectedTimeframe] = useState('1week');

  const timeframes = [
    { id: '1day', label: '1 Day' },
    { id: '1week', label: '1 Week' },
    { id: '1month', label: '1 Month' },
    { id: '3months', label: '3 Months' },
    { id: '6months', label: '6 Months' }
  ];

  const featuredPredictions = [
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      lastPrice: 189.43,
      predictedPrice: 205.80,
      realisedPrice: 197.25,
      predictionChange: 8.64,
      actualChange: 4.13,
      confidence: 87,
      direction: 'up',
      timeframe: '1 Week',
      signals: ['Strong Buy', 'Momentum Positive', 'High Volume']
    },
    {
      symbol: 'TSLA',
      name: 'Tesla Inc.',
      lastPrice: 242.84,
      predictedPrice: 268.50,
      realisedPrice: 255.60,
      predictionChange: 10.57,
      actualChange: 5.26,
      confidence: 82,
      direction: 'up',
      timeframe: '1 Week',
      signals: ['Buy', 'Pattern Bullish', 'Sentiment Positive']
    },
    {
      symbol: 'NVDA',
      name: 'NVIDIA Corp.',
      lastPrice: 485.50,
      predictedPrice: 520.30,
      realisedPrice: 508.75,
      predictionChange: 7.17,
      actualChange: 4.79,
      confidence: 91,
      direction: 'up',
      timeframe: '1 Week',
      signals: ['Strong Buy', 'AI Momentum', 'Sector Leader']
    }
  ];

  const predictions = [
    {
      symbol: 'MSFT',
      name: 'Microsoft Corporation',
      lastPrice: 415.26,
      predictedPrice: 432.40,
      realisedPrice: 422.80,
      predictionChange: 4.13,
      actualChange: 1.82,
      confidence: 85,
      direction: 'up'
    },
    {
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      lastPrice: 141.80,
      predictedPrice: 148.90,
      realisedPrice: 145.30,
      predictionChange: 5.01,
      actualChange: 2.47,
      confidence: 83,
      direction: 'up'
    },
    {
      symbol: 'AMZN',
      name: 'Amazon.com Inc.',
      lastPrice: 178.25,
      predictedPrice: 185.60,
      realisedPrice: 181.90,
      predictionChange: 4.12,
      actualChange: 2.05,
      confidence: 79,
      direction: 'up'
    },
    {
      symbol: 'META',
      name: 'Meta Platforms Inc.',
      lastPrice: 489.50,
      predictedPrice: 508.30,
      realisedPrice: 496.20,
      predictionChange: 3.84,
      actualChange: 1.37,
      confidence: 81,
      direction: 'up'
    },
    {
      symbol: 'BTC',
      name: 'Bitcoin',
      lastPrice: 68530,
      predictedPrice: 72800,
      realisedPrice: 70250,
      predictionChange: 6.23,
      actualChange: 2.51,
      confidence: 76,
      direction: 'up'
    },
    {
      symbol: 'ETH',
      name: 'Ethereum',
      lastPrice: 3842,
      predictedPrice: 4120,
      realisedPrice: 3985,
      predictionChange: 7.24,
      actualChange: 3.72,
      confidence: 78,
      direction: 'up'
    }
  ];

  const modelStats = [
    { label: 'Accuracy Rate', value: '84.3%', icon: Target },
    { label: 'Active Models', value: '15', icon: Brain },
    { label: 'Daily Predictions', value: '500+', icon: Activity }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-purple-500/10" />
        </div>

        <div className="relative max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-6 py-2 mb-6">
              <Brain className="w-5 h-5 text-purple-400" />
              <span className="text-purple-400 font-semibold">Powered by Machine Learning</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-2xl">
              AI Price Predictions
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto drop-shadow-lg">
              Advanced machine learning models analyze thousands of data points to forecast market movements with high accuracy
            </p>
          </motion.div>

          <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto mt-12">
            {modelStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="bg-slate-900/40 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-6 text-center"
                >
                  <Icon className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search for stocks, crypto, indices..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500/50 transition-colors"
              />
            </div>

            <div className="flex gap-2">
              {timeframes.map((timeframe) => (
                <button
                  key={timeframe.id}
                  onClick={() => setSelectedTimeframe(timeframe.id)}
                  className={`px-4 py-3 rounded-xl font-medium transition-all ${
                    selectedTimeframe === timeframe.id
                      ? 'bg-purple-500 text-white'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {timeframe.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center space-x-3 mb-6">
          <Sparkles className="w-6 h-6 text-purple-400" />
          <h2 className="text-2xl font-bold text-white">Top Predictions</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featuredPredictions.map((pred, index) => (
            <div
              key={pred.symbol}
              className="bg-slate-900/40 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">
                    {pred.symbol}
                  </h3>
                  <p className="text-sm text-slate-400">{pred.name}</p>
                </div>
                <div className={`p-2 rounded-lg ${
                  pred.direction === 'up' ? 'bg-emerald-500/20' : 'bg-red-500/20'
                }`}>
                  {pred.direction === 'up' ? (
                    <TrendingUp className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-red-400" />
                  )}
                </div>
              </div>

              <div className="mb-4 space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-slate-400">Last Price:</span>
                  <span className="text-lg font-bold text-slate-300">${pred.lastPrice}</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-slate-400">Predicted:</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-purple-400">${pred.predictedPrice}</span>
                    <span className={`text-xs font-semibold flex items-center ${
                      pred.predictionChange > 0 ? 'text-emerald-400' : 'text-red-400'
                    }`}>
                      {pred.predictionChange > 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                      {Math.abs(pred.predictionChange)}%
                    </span>
                  </div>
                </div>
                <div className="flex items-baseline justify-between border-t border-white/10 pt-3">
                  <span className="text-sm text-slate-400">Realised Price:</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-xl font-bold text-white">${pred.realisedPrice}</span>
                    <span className={`text-sm font-semibold flex items-center ${
                      pred.actualChange > 0 ? 'text-emerald-400' : 'text-red-400'
                    }`}>
                      {pred.actualChange > 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                      {Math.abs(pred.actualChange)}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-slate-400">AI Confidence</span>
                  <span className="text-white font-semibold">{pred.confidence}%</span>
                </div>
                <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                    style={{ width: `${pred.confidence}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2 mb-4">
                {pred.signals.map((signal) => (
                  <div key={signal} className="flex items-center text-xs">
                    <Zap className="w-3 h-3 text-purple-400 mr-2" />
                    <span className="text-slate-300">{signal}</span>
                  </div>
                ))}
              </div>

              <button className="w-full bg-purple-500/20 hover:bg-purple-500 border border-purple-500/50 hover:border-purple-500 text-purple-300 hover:text-white py-2.5 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-2 group">
                <span>View Details</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="text-2xl font-bold text-white mb-6">All Predictions</h2>
        
        <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-7 gap-4 p-4 border-b border-white/10 bg-white/5">
            <div className="col-span-2 text-sm font-semibold text-slate-300">Asset</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Last Price</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Predicted</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Realised Price</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Change</div>
            <div className="text-sm font-semibold text-slate-300 text-right">Confidence</div>
          </div>

          {predictions.map((pred, index) => (
            <div
              key={pred.symbol}
              className="grid grid-cols-7 gap-4 p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group"
            >
              <div className="col-span-2 flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  pred.direction === 'up' ? 'bg-emerald-500/20' : 'bg-red-500/20'
                }`}>
                  {pred.direction === 'up' ? (
                    <TrendingUp className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-red-400" />
                  )}
                </div>
                <div>
                  <div className="font-semibold text-white group-hover:text-purple-400 transition-colors">
                    {pred.symbol}
                  </div>
                  <div className="text-xs text-slate-400">{pred.name}</div>
                </div>
              </div>

              <div className="text-right font-semibold text-slate-300">
                ${pred.lastPrice.toLocaleString()}
              </div>

              <div className="text-right">
                <div className="font-semibold text-purple-400">
                  ${pred.predictedPrice.toLocaleString()}
                </div>
                <div className={`text-xs ${
                  pred.predictionChange > 0 ? 'text-emerald-400' : 'text-red-400'
                }`}>
                  {pred.predictionChange > 0 ? '+' : ''}{pred.predictionChange.toFixed(2)}%
                </div>
              </div>

              <div className="text-right font-semibold text-white">
                ${pred.realisedPrice.toLocaleString()}
              </div>

              <div className={`text-right font-bold flex items-center justify-end ${
                pred.actualChange > 0 ? 'text-emerald-400' : 'text-red-400'
              }`}>
                {pred.actualChange > 0 ? (
                  <ArrowUpRight className="w-4 h-4 mr-1" />
                ) : (
                  <ArrowDownRight className="w-4 h-4 mr-1" />
                )}
                {Math.abs(pred.actualChange).toFixed(2)}%
              </div>

              <div className="text-right">
                <div className="inline-flex items-center space-x-2">
                  <div className="w-16 bg-slate-700/50 rounded-full h-2">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                      style={{ width: `${pred.confidence}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-white">{pred.confidence}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-6 flex items-start space-x-4">
          <AlertCircle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-amber-400 mb-2">Important Disclaimer</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              These predictions are generated by AI models and should not be considered as financial advice. 
              Past performance and AI predictions do not guarantee future results. Always conduct your own research 
              and consult with a qualified financial advisor before making investment decisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIPredictionsPage;