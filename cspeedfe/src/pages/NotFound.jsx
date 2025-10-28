// NotFound.js
import React from 'react';
import { motion } from 'framer-motion';
import { XCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

const NotFound = () => {
  return (
    <section className="h-screen relative bg-gradient-to-r from-slate-900 to-slate-800 text-white">
      <div className="absolute inset-0 bg-slate-900/50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex items-center justify-center h-full space-y-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          <div className="flex items-center justify-center mb-6">
            <XCircle className="w-20 h-20 text-red-500" />
          </div>
          <h1 className="text-7xl md:text-9xl font-extralight leading-tight">
            404
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Page Not Found
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed">
            The page you are looking for does not exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center mt-8">
            <Link to="/" className="group bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-slate-500 px-12 py-6 rounded-2xl font-semibold text-xl transition-all duration-300 flex items-center justify-center">
              <ArrowLeft className="inline mr-3 w-5 h-5 group-hover:translate-x-[-1px] transition-transform" />
              Go Back Home
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NotFound;