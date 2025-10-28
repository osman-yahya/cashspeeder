import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { 
  Brain, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight,
  AlertCircle,
  User,
  CreditCard,
  CheckCircle,
  Clock
} from 'lucide-react';
import { 
  loginUser, 
  signupUser,
  logoutUser,
  selectUser, 
  selectIsAuthenticated, 
  selectLoading, 
  selectError,
  selectSuccessMessage,
  clearError,
  clearMessages
} from '../store/userSlice.jsx';

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);
  const successMessage = useSelector(selectSuccessMessage);

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [showSuccessScreen, setShowSuccessScreen] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    tckno: ''
  });

  // Handle successful authentication with countdown
  useEffect(() => {
    if (isAuthenticated && user) {
      setShowSuccessScreen(true);
      setCountdown(5);
      
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            navigate('/dash');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isAuthenticated, user, navigate]);

  // Clear messages when switching between forms
  useEffect(() => {
    dispatch(clearMessages());
    setFormData({
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      tckno: ''
    });
  }, [isLogin, dispatch]);

  // Clear success message after showing it for a few seconds
  useEffect(() => {
    if (successMessage && !isAuthenticated) {
      const timer = setTimeout(() => {
        dispatch(clearMessages());
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [successMessage, isAuthenticated, dispatch]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isLogin) {
      dispatch(loginUser({ 
        email: formData.email, 
        password: formData.password 
      }));
    } else {
      dispatch(signupUser({
        tckno: formData.tckno,
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password
      }));
    }
  };

  const handleImmediateRedirect = () => {
    navigate('/dash');
  };

  const formVariants = {
    hidden: { opacity: 0, x: isLogin ? -50 : 50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    },
    exit: { 
      opacity: 0, 
      x: isLogin ? 50 : -50,
      transition: { duration: 0.3 }
    }
  };

  const inputVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5
      }
    })
  };

  const successVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { 
        duration: 0.6, 
        ease: "easeOut",
        type: "spring",
        bounce: 0.3
      }
    }
  };

  const countdownVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: { 
        duration: 0.3,
        ease: "easeOut" 
      }
    },
    exit: { 
      scale: 0, 
      opacity: 0,
      transition: { duration: 0.2 }
    }
  };

  // Success screen with countdown
  if (showSuccessScreen && isAuthenticated && user) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <motion.div
          variants={successVariants}
          initial="hidden"
          animate="visible"
          className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-3xl p-8 border border-slate-700/50 text-center max-w-md w-full relative overflow-hidden"
        >
          {/* Success confetti background effect */}
          <div className="absolute inset-0">
            <div className="absolute top-4 left-4 w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
            <div className="absolute top-8 right-8 w-1 h-1 bg-emerald-300 rounded-full animate-pulse" />
            <div className="absolute bottom-12 left-8 w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" />
            <div className="absolute bottom-4 right-4 w-1 h-1 bg-emerald-400 rounded-full animate-ping" style={{ animationDelay: '0.5s' }} />
          </div>

          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, duration: 0.8, type: "spring", bounce: 0.5 }}
            className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/25"
          >
            <CheckCircle className="w-10 h-10 text-white" />
          </motion.div>
          
          {/* Welcome Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-white mb-2">Welcome Back!</h2>
            <p className="text-slate-400 mb-2">
              Hello, {user.first_name} {user.last_name}
            </p>
            <p className="text-sm text-slate-500 mb-8">{user.email}</p>
          </motion.div>

          {/* Countdown Circle */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex items-center justify-center mb-6"
          >
            <div className="relative">
              <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 64 64">
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  stroke="rgb(71, 85, 105)"
                  strokeWidth="4"
                  fill="none"
                  opacity="0.3"
                />
                <motion.circle
                  cx="32"
                  cy="32"
                  r="28"
                  stroke="rgb(16, 185, 129)"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ strokeDasharray: "0 175.9" }}
                  animate={{ strokeDasharray: `${(countdown / 5) * 175.9} 175.9` }}
                  transition={{ duration: 0.5, ease: "linear" }}
                />
              </svg>
              <AnimatePresence mode="wait">
                <motion.div
                  key={countdown}
                  variants={countdownVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <span className="text-2xl font-bold text-emerald-400">{countdown}</span>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Redirect Message */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mb-6"
          >
            <div className="flex items-center justify-center text-slate-400 text-sm mb-4">
              <Clock className="w-4 h-4 mr-2" />
              Redirecting to dashboard in {countdown} seconds...
            </div>
          </motion.div>

          {/* Manual Redirect Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleImmediateRedirect}
            className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-emerald-500/25"
          >
            Go to Dashboard Now
            <ArrowRight className="w-5 h-5 ml-2" />
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-slate-700/10 rounded-full blur-3xl" />
        
        {/* Financial pattern background */}
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="financial-grid" width="100" height="100" patternUnits="userSpaceOnUse">
                <path d="M 100 0 L 0 0 0 100" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#financial-grid)" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, type: "spring" }}
              className="w-16 h-16 bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-slate-600/50"
            >
              <Brain className="w-8 h-8 text-emerald-400" />
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-3xl font-bold text-white mb-2"
            >
              FinanceAI
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-slate-400 font-light"
            >
              Professional Financial Intelligence
            </motion.p>
          </div>

          {/* Form Container */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-3xl p-8 border border-slate-700/50 shadow-2xl"
          >
            {/* Toggle Buttons */}
            <div className="flex bg-slate-800/50 rounded-xl p-1 mb-8">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${
                  isLogin
                    ? 'bg-slate-700 text-white shadow-lg'
                    : 'text-slate-400 hover:text-slate-300'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${
                  !isLogin
                    ? 'bg-slate-700 text-white shadow-lg'
                    : 'text-slate-400 hover:text-slate-300'
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Success Message */}
            <AnimatePresence>
              {successMessage && !isAuthenticated && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center text-emerald-400"
                >
                  <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0" />
                  <span className="text-sm">{successMessage}</span>
                  <button 
                    onClick={() => dispatch(clearMessages())}
                    className="ml-auto text-emerald-400 hover:text-emerald-300"
                  >
                    ×
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center text-red-400"
                >
                  <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0" />
                  <span className="text-sm">{error}</span>
                  <button 
                    onClick={() => dispatch(clearError())}
                    className="ml-auto text-red-400 hover:text-red-300"
                  >
                    ×
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <AnimatePresence mode="wait">
              <motion.form
                key={isLogin ? 'login' : 'signup'}
                variants={formVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {!isLogin && (
                  <>
                    <motion.div 
                      custom={0}
                      variants={inputVariants}
                      initial="hidden"
                      animate="visible"
                      className="relative"
                    >
                      <CreditCard className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
                      <input
                        type="text"
                        name="tckno"
                        value={formData.tckno}
                        onChange={handleInputChange}
                        placeholder="TC Kimlik No"
                        required={!isLogin}
                        className="w-full bg-slate-800/50 border border-slate-600/50 rounded-xl py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 focus:bg-slate-800/70 transition-all duration-300"
                      />
                    </motion.div>

                    <div className="grid grid-cols-2 gap-4">
                      <motion.div 
                        custom={1}
                        variants={inputVariants}
                        initial="hidden"
                        animate="visible"
                        className="relative"
                      >
                        <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          placeholder="First Name"
                          required={!isLogin}
                          className="w-full bg-slate-800/50 border border-slate-600/50 rounded-xl py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 focus:bg-slate-800/70 transition-all duration-300"
                        />
                      </motion.div>

                      <motion.div 
                        custom={2}
                        variants={inputVariants}
                        initial="hidden"
                        animate="visible"
                        className="relative"
                      >
                        <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          placeholder="Last Name"
                          required={!isLogin}
                          className="w-full bg-slate-800/50 border border-slate-600/50 rounded-xl py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 focus:bg-slate-800/70 transition-all duration-300"
                        />
                      </motion.div>
                    </div>
                  </>
                )}

                <motion.div 
                  custom={isLogin ? 0 : 3}
                  variants={inputVariants}
                  initial="hidden"
                  animate="visible"
                  className="relative"
                >
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email address"
                    required
                    className="w-full bg-slate-800/50 border border-slate-600/50 rounded-xl py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 focus:bg-slate-800/70 transition-all duration-300"
                  />
                </motion.div>

                <motion.div 
                  custom={isLogin ? 1 : 4}
                  variants={inputVariants}
                  initial="hidden"
                  animate="visible"
                  className="relative"
                >
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Password"
                    required
                    className="w-full bg-slate-800/50 border border-slate-600/50 rounded-xl py-4 pl-12 pr-12 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 focus:bg-slate-800/70 transition-all duration-300"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-slate-400 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </motion.div>

                <motion.button
                  custom={isLogin ? 2 : 5}
                  variants={inputVariants}
                  initial="hidden"
                  animate="visible"
                  type="submit"
                  disabled={loading}
                  className="group w-full bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-700 hover:to-slate-600 border border-slate-600/50 hover:border-emerald-500/50 py-4 px-6 rounded-xl font-semibold text-white transition-all duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: loading ? 1 : 1.02, y: loading ? 0 : -1 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                >
                  {loading ? (
                    <div className="w-6 h-6 border-2 border-slate-400 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      {isLogin ? 'Sign In' : 'Create Account'}
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </motion.button>
              </motion.form>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;