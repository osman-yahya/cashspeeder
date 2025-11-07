import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Brain, 
  Target,
  TrendingUp,
  Users,
  Globe,
  Shield,
  DollarSign,
  BarChart3,
  ArrowRight,
  Lock,
  Award,
  Zap
} from 'lucide-react';

const AboutPage = () => {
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

  const stats = [
    { 
      icon: <Target className="w-8 h-8" />, 
      value: "94.7%", 
      label: "Prediction Accuracy",
      description: "Industry-leading accuracy rate",
      color: "emerald"
    },
    { 
      icon: <DollarSign className="w-8 h-8" />, 
      value: "$2.8B", 
      label: "Capital Managed",
      description: "Total assets under analysis",
      color: "blue"
    },
    { 
      icon: <Users className="w-8 h-8" />, 
      value: "12,500+", 
      label: "Active Users",
      description: "Professional investors worldwide",
      color: "slate"
    },
    { 
      icon: <Globe className="w-8 h-8" />, 
      value: "150+", 
      label: "Global Markets",
      description: "Exchanges covered 24/7",
      color: "emerald"
    },
    { 
      icon: <Shield className="w-8 h-8" />, 
      value: "SOC 2", 
      label: "Type II Certified",
      description: "Bank-level security standards",
      color: "blue"
    },
    { 
      icon: <Award className="w-8 h-8" />, 
      value: "$75M", 
      label: "Funding Raised",
      description: "Series B from top VCs",
      color: "slate"
    }
  ];

  const reasons = [
    {
      icon: <Zap className="w-7 h-7" />,
      title: "Institutional-Grade Technology",
      description: "Built by former Wall Street quants and AI researchers from MIT and Stanford, our platform delivers the same sophisticated analysis used by hedge funds.",
      accent: "emerald"
    },
    {
      icon: <BarChart3 className="w-7 h-7" />,
      title: "Proven Track Record",
      description: "Our predictions consistently outperform traditional analysis methods with 94.7% accuracy, validated across millions of trading scenarios.",
      accent: "blue"
    },
    {
      icon: <Lock className="w-7 h-7" />,
      title: "Enterprise Security",
      description: "SOC 2 Type II certified with military-grade encryption, multi-factor authentication, and continuous security monitoring to protect your data.",
      accent: "slate"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-hidden relative">
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20">
        <motion.div 
          style={{ y: y1 }}
          className="absolute top-32 left-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl"
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute bottom-20 right-10 w-80 h-80 bg-slate-700/10 rounded-full blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-16"
          >
            <motion.div variants={itemVariants} className="text-center space-y-8">
              <motion.div 
                className="inline-flex items-center px-6 py-3 bg-slate-800/50 rounded-full backdrop-blur-sm border border-slate-700/50"
                whileHover={{ scale: 1.05, borderColor: 'rgba(52, 211, 153, 0.5)' }}
              >
                <div className="w-2 h-2 bg-emerald-400 rounded-full mr-3 animate-pulse" />
                <span className="text-sm font-medium text-slate-300">About FinanceAI</span>
              </motion.div>
              
              <h1 className="text-6xl md:text-8xl font-extralight leading-tight tracking-tight">
                <span className="bg-gradient-to-r from-emerald-400 to-slate-300 bg-clip-text text-transparent font-bold">
                  AI-Powered
                </span>
                <br />
                <span className="font-thin text-slate-300">Financial Intelligence</span>
                <br />
                <span className="font-bold text-white">For Everyone</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-slate-400 max-w-4xl mx-auto leading-relaxed font-light">
                We democratize institutional-grade market analysis through cutting-edge AI, 
                empowering investors with the same sophisticated tools used by Wall Street's elite.
              </p>
            </motion.div>

            {/* Stats Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {stats.map((stat, index) => {
                const colorClasses = {
                  emerald: "text-emerald-400 border-emerald-500/20 hover:border-emerald-400/40",
                  blue: "text-blue-400 border-blue-500/20 hover:border-blue-400/40",
                  slate: "text-slate-400 border-slate-500/20 hover:border-slate-400/40"
                };

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.08 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className={`bg-slate-800/30 backdrop-blur-sm rounded-2xl p-6 border transition-all duration-300 ${colorClasses[stat.color]}`}
                  >
                    <div className={`mb-4 ${colorClasses[stat.color].split(' ')[0]}`}>{stat.icon}</div>
                    <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                    <div className="text-sm font-medium text-slate-200 mb-1">{stat.label}</div>
                    <div className="text-xs text-slate-400 font-light">{stat.description}</div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-32 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-16 items-center"
          >
            <div className="space-y-8">
              <h2 className="text-5xl md:text-6xl font-extralight text-white">
                Who{' '}
                <span className="font-bold bg-gradient-to-r from-emerald-400 to-slate-300 bg-clip-text text-transparent">
                  We Are
                </span>
              </h2>
              <div className="space-y-6 text-slate-400 text-lg leading-relaxed font-light">
                <p>
                  Founded in 2019 by AI researchers and Wall Street veterans, FinanceAI bridges the gap 
                  between cutting-edge machine learning and practical investment strategy.
                </p>
                <p>
                  Our team combines expertise from MIT, Stanford, Goldman Sachs, and Google to build 
                  predictive models that process billions of data points daily, delivering insights that 
                  consistently outperform traditional analysis.
                </p>
                <p>
                  Today, over 12,500 professional investors trust FinanceAI to navigate complex markets 
                  across 150+ global exchanges, managing $2.8B in assets with industry-leading accuracy.
                </p>
              </div>
            </div>

            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-3xl p-8 border border-slate-700/50 backdrop-blur-sm"
              >
                <div className="space-y-6">
                  <div className="flex items-center space-x-4 p-4 bg-slate-800/50 rounded-2xl">
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                      <Brain className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">AI Research Team</div>
                      <div className="text-sm text-slate-400">MIT & Stanford PhDs</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-slate-800/50 rounded-2xl">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">Quant Experts</div>
                      <div className="text-sm text-slate-400">Former Goldman Sachs VPs</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-slate-800/50 rounded-2xl">
                    <div className="w-12 h-12 bg-slate-500/20 rounded-xl flex items-center justify-center">
                      <Zap className="w-6 h-6 text-slate-400" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">Infrastructure Team</div>
                      <div className="text-sm text-slate-400">Ex-Google Engineers</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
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
              Why Choose{' '}
              <span className="font-bold bg-gradient-to-r from-emerald-400 to-slate-300 bg-clip-text text-transparent">
                FinanceAI
              </span>
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed">
              The most advanced financial intelligence platform trusted by professional investors worldwide.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {reasons.map((reason, index) => {
              const accentColors = {
                emerald: "from-emerald-500/20 to-emerald-600/20 border-emerald-500/20 hover:border-emerald-400/40",
                blue: "from-blue-500/20 to-blue-600/20 border-blue-500/20 hover:border-blue-400/40",
                slate: "from-slate-500/20 to-slate-600/20 border-slate-500/20 hover:border-slate-400/40"
              };

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className={`group bg-gradient-to-br ${accentColors[reason.accent]} backdrop-blur-sm rounded-3xl p-8 border transition-all duration-500 hover:shadow-2xl hover:shadow-black/20`}
                >
                  <div className="w-14 h-14 bg-slate-800/50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    {reason.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-slate-100 transition-colors">
                    {reason.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed font-light group-hover:text-slate-300 transition-colors">
                    {reason.description}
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
                <span className="text-slate-300">Experience</span>
                <br />
                <span className="font-bold bg-gradient-to-r from-emerald-400 to-slate-200 bg-clip-text text-transparent">
                  Professional-Grade
                </span>
                <br />
                <span className="text-white font-light">Market Intelligence</span>
              </h2>
              <p className="text-xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed">
                Join thousands of professional investors who trust FinanceAI for accurate, 
                real-time market predictions backed by institutional-grade technology.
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
                View Pricing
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

export default AboutPage;