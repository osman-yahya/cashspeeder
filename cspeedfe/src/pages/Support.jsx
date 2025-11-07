import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Brain,
  Search,
  MessageCircle,
  Mail,
  Phone,
  FileText,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Clock,
  CheckCircle,
  BookOpen,
  Video,
  Send,
  AlertCircle,
  Zap,
  Shield,
  DollarSign,
  Settings,
  BarChart3,
  Lock
} from 'lucide-react';

const SupportPage = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  };

  const contactMethods = [
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Live Chat",
      description: "Get instant answers from our support team",
      availability: "24/7 Available",
      action: "Start Chat",
      color: "emerald"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Support",
      description: "Send us a detailed message",
      availability: "Response within 2 hours",
      action: "Send Email",
      color: "blue"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone Support",
      description: "Talk to our experts directly",
      availability: "Mon-Fri, 9am-6pm EST",
      action: "Call Now",
      color: "slate"
    }
  ];

  const resources = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Documentation",
      description: "Comprehensive guides and API references",
      link: "Browse Docs",
      color: "emerald"
    },
    {
      icon: <Video className="w-6 h-6" />,
      title: "Video Tutorials",
      description: "Step-by-step walkthroughs and tips",
      link: "Watch Videos",
      color: "blue"
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Knowledge Base",
      description: "Searchable articles and solutions",
      link: "Search Articles",
      color: "slate"
    }
  ];

  const faqs = [
    {
      category: "Getting Started",
      icon: <Zap className="w-5 h-5" />,
      questions: [
        {
          question: "How do I get started with FinanceAI?",
          answer: "Sign up for a free trial, connect your brokerage account (optional), and start exploring our predictive analytics dashboard. Our onboarding wizard will guide you through the setup process in under 5 minutes."
        },
        {
          question: "What markets and assets does FinanceAI cover?",
          answer: "We cover 150+ global exchanges including stocks, ETFs, cryptocurrencies, forex, commodities, and futures. Our AI analyzes over 50,000 tradable assets in real-time."
        },
        {
          question: "Do I need coding experience to use FinanceAI?",
          answer: "No coding required! Our platform features an intuitive interface designed for all skill levels. However, we also offer a comprehensive API for advanced users who want to build custom integrations."
        }
      ]
    },
    {
      category: "Pricing & Billing",
      icon: <DollarSign className="w-5 h-5" />,
      questions: [
        {
          question: "What's included in the free trial?",
          answer: "The 14-day free trial includes full access to all features: real-time predictions, portfolio analysis, risk management tools, and 24/7 support. No credit card required."
        },
        {
          question: "Can I cancel my subscription anytime?",
          answer: "Yes, you can cancel anytime with no penalties. Your subscription will remain active until the end of your billing period, and you won't be charged again."
        },
        {
          question: "Do you offer refunds?",
          answer: "We offer a 30-day money-back guarantee for annual plans. If you're not satisfied within the first 30 days, contact support for a full refund."
        }
      ]
    },
    {
      category: "Security & Privacy",
      icon: <Shield className="w-5 h-5" />,
      questions: [
        {
          question: "How secure is my data?",
          answer: "We use bank-level encryption (AES-256) and are SOC 2 Type II certified. All data is encrypted in transit and at rest. We never share your personal information with third parties."
        },
        {
          question: "Do you have access to my brokerage account?",
          answer: "We use read-only API connections that never allow trading or withdrawals. You maintain full control of your accounts at all times. We only access data necessary for analysis."
        },
        {
          question: "Where is my data stored?",
          answer: "Data is stored in secure, redundant data centers with 99.99% uptime. We maintain backups across multiple geographic regions for maximum reliability and disaster recovery."
        }
      ]
    },
    {
      category: "Platform Features",
      icon: <BarChart3 className="w-5 h-5" />,
      questions: [
        {
          question: "How accurate are the predictions?",
          answer: "Our AI models achieve 94.7% accuracy rate, validated across millions of predictions. We continuously improve our models using the latest market data and machine learning techniques."
        },
        {
          question: "Can I backtest my strategies?",
          answer: "Yes! Our backtesting engine includes historical data spanning 20+ years. You can test strategies across different market conditions and timeframes with detailed performance metrics."
        },
        {
          question: "Does FinanceAI provide investment advice?",
          answer: "FinanceAI provides data-driven insights and predictions, not personalized investment advice. All investment decisions remain yours. Consult with a licensed financial advisor for personalized guidance."
        }
      ]
    }
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-hidden relative">
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20">
        <div className="absolute top-32 left-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-slate-700/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-12"
          >
            <motion.div variants={itemVariants} className="text-center space-y-8">
              <motion.div 
                className="inline-flex items-center px-6 py-3 bg-slate-800/50 rounded-full backdrop-blur-sm border border-slate-700/50"
                whileHover={{ scale: 1.05, borderColor: 'rgba(52, 211, 153, 0.5)' }}
              >
                <HelpCircle className="w-4 h-4 text-emerald-400 mr-3" />
                <span className="text-sm font-medium text-slate-300">Support Center</span>
              </motion.div>
              
              <h1 className="text-6xl md:text-8xl font-extralight leading-tight tracking-tight">
                <span className="font-thin text-slate-300">How Can We</span>
                <br />
                <span className="font-bold bg-gradient-to-r from-emerald-400 to-slate-300 bg-clip-text text-transparent">
                  Help You
                </span>
                <br />
                <span className="font-bold text-white">Today?</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-light">
                Get expert assistance 24/7. Our team is here to ensure your success with FinanceAI.
              </p>
            </motion.div>

            {/* Search Bar */}
            <motion.div variants={itemVariants} className="max-w-3xl mx-auto">
              <div className="relative">
                <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 w-6 h-6 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search for help articles, guides, or FAQs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-16 pr-6 py-6 bg-slate-800/50 border border-slate-700/50 rounded-2xl text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50 transition-all backdrop-blur-sm text-lg"
                />
              </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div variants={itemVariants} className="flex flex-wrap justify-center items-center gap-8 text-sm text-slate-400">
              <div className="flex items-center bg-slate-800/30 px-4 py-2 rounded-full">
                <Clock className="w-4 h-4 text-emerald-400 mr-2" />
                <span>Avg. Response: 2 mins</span>
              </div>
              <div className="flex items-center bg-slate-800/30 px-4 py-2 rounded-full">
                <CheckCircle className="w-4 h-4 text-blue-400 mr-2" />
                <span>98% Satisfaction Rate</span>
              </div>
              <div className="flex items-center bg-slate-800/30 px-4 py-2 rounded-full">
                <MessageCircle className="w-4 h-4 text-slate-400 mr-2" />
                <span>24/7 Live Support</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-extralight mb-6 text-white">
              Get In{' '}
              <span className="font-bold bg-gradient-to-r from-emerald-400 to-slate-300 bg-clip-text text-transparent">
                Touch
              </span>
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto font-light">
              Choose your preferred way to reach our support team
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {contactMethods.map((method, index) => {
              const colorClasses = {
                emerald: "from-emerald-500/20 to-emerald-600/20 border-emerald-500/20 hover:border-emerald-400/40 text-emerald-400",
                blue: "from-blue-500/20 to-blue-600/20 border-blue-500/20 hover:border-blue-400/40 text-blue-400",
                slate: "from-slate-500/20 to-slate-600/20 border-slate-500/20 hover:border-slate-400/40 text-slate-400"
              };

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className={`group bg-gradient-to-br ${colorClasses[method.color]} backdrop-blur-sm rounded-3xl p-8 border transition-all duration-300`}
                >
                  <div className={`w-14 h-14 bg-slate-800/50 rounded-2xl flex items-center justify-center mb-6 ${colorClasses[method.color].split(' ').pop()} group-hover:scale-110 transition-transform`}>
                    {method.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">{method.title}</h3>
                  <p className="text-slate-400 mb-4 font-light">{method.description}</p>
                  <div className="flex items-center text-sm text-slate-300 mb-6">
                    <Clock className="w-4 h-4 mr-2" />
                    {method.availability}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-slate-500 px-6 py-3 rounded-xl font-semibold transition-all"
                  >
                    {method.action}
                  </motion.button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-extralight mb-6 text-white">
              Self-Service{' '}
              <span className="font-bold bg-gradient-to-r from-emerald-400 to-slate-300 bg-clip-text text-transparent">
                Resources
              </span>
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto font-light">
              Find answers instantly with our comprehensive learning materials
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {resources.map((resource, index) => {
              const colorClasses = {
                emerald: "border-emerald-500/20 hover:border-emerald-400/40 text-emerald-400",
                blue: "border-blue-500/20 hover:border-blue-400/40 text-blue-400",
                slate: "border-slate-500/20 hover:border-slate-400/40 text-slate-400"
              };

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className={`group bg-slate-800/30 backdrop-blur-sm rounded-3xl p-8 border ${colorClasses[resource.color]} transition-all duration-300`}
                >
                  <div className={`w-14 h-14 bg-slate-800/50 rounded-2xl flex items-center justify-center mb-6 ${colorClasses[resource.color].split(' ')[2]} group-hover:scale-110 transition-transform`}>
                    {resource.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">{resource.title}</h3>
                  <p className="text-slate-400 mb-6 font-light">{resource.description}</p>
                  <button className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center group-hover:translate-x-1 transition-transform">
                    {resource.link}
                    <ChevronDown className="ml-2 w-4 h-4 rotate-[-90deg]" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-extralight mb-6 text-white">
              Frequently Asked{' '}
              <span className="font-bold bg-gradient-to-r from-emerald-400 to-slate-300 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto font-light">
              Quick answers to common questions about FinanceAI
            </p>
          </motion.div>

          <div className="space-y-8">
            {faqs.map((category, catIndex) => (
              <motion.div
                key={catIndex}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: catIndex * 0.1 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400">
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white">{category.category}</h3>
                </div>

                {category.questions.map((faq, qIndex) => {
                  const faqIndex = `${catIndex}-${qIndex}`;
                  const isOpen = openFaq === faqIndex;

                  return (
                    <motion.div
                      key={qIndex}
                      className="bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden transition-all duration-300 hover:border-slate-600/50"
                    >
                      <button
                        onClick={() => toggleFaq(faqIndex)}
                        className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-slate-800/20 transition-colors"
                      >
                        <span className="text-lg font-semibold text-white pr-4">{faq.question}</span>
                        <motion.div
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ChevronDown className="w-6 h-6 text-slate-400 flex-shrink-0" />
                        </motion.div>
                      </button>
                      <motion.div
                        initial={false}
                        animate={{ height: isOpen ? 'auto' : 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-8 pb-6 text-slate-400 leading-relaxed font-light">
                          {faq.answer}
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 relative">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-3xl p-8 md:p-12 border border-slate-700/50 backdrop-blur-sm"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                Still Need Help?
              </h2>
              <p className="text-slate-400 font-light">
                Send us a message and we'll get back to you within 2 hours
              </p>
            </div>

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50 transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Subject</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => handleInputChange('subject', e.target.value)}
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50 transition-all"
                  placeholder="How can we help?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                <textarea
                  rows={5}
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50 transition-all resize-none"
                  placeholder="Tell us more about your question or issue..."
                />
              </div>

              <motion.button
                onClick={handleSubmit}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-slate-500 px-8 py-4 rounded-xl font-semibold text-lg flex items-center justify-center transition-all"
              >
                Send Message
                <Send className="ml-3 w-5 h-5" />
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

export default SupportPage;