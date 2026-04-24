"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          
          {/* Left Column content */}
          <div className="flex-1 lg:pr-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight tracking-tight">
                Upskill your workforce with <span className="text-primary">Accredian Enterprise</span>
              </h1>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto lg:mx-0"
            >
              Transform your business with cutting-edge tech and product management programs built for modern teams.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button className="w-full sm:w-auto px-8 py-3.5 bg-accent text-white rounded-lg font-semibold shadow-lg shadow-accent/30 hover:bg-primary transition-all duration-300 hover:-translate-y-1 flex items-center justify-center">
                Explore Courses <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              
              <button 
                onClick={() => window.dispatchEvent(new Event("open-contact-modal"))}
                className="w-full sm:w-auto px-8 py-3.5 border-2 border-gray-200 text-text-primary rounded-lg font-semibold hover:border-accent hover:text-accent transition-all duration-300 flex items-center justify-center"
              >
                Talk to Expert
              </button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex items-center justify-center lg:justify-start gap-4 text-sm text-text-secondary font-medium"
            >
              <div className="flex items-center">
                <div className="flex -space-x-2 mr-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="avatar" />
                    </div>
                  ))}
                </div>
                <span>Trusted by 500+ enterprises</span>
              </div>
            </motion.div>
          </div>
          
          {/* Right Column Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 w-full max-w-lg lg:max-w-none"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-gradient-to-tr from-blue-50 to-indigo-50 border border-gray-100 shadow-2xl">
              {/* Abstract Placeholder Illustration */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-full relative">
                  <div className="absolute top-[10%] left-[10%] w-[80%] h-[80%] bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    {/* Mock UI Header */}
                    <div className="h-10 border-b border-gray-100 flex items-center px-4 gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                    {/* Mock UI Content */}
                    <div className="p-6 flex flex-col gap-4">
                      <div className="w-1/3 h-4 bg-gray-200 rounded-full"></div>
                      <div className="w-full h-24 bg-blue-50 rounded-lg"></div>
                      <div className="flex gap-4">
                        <div className="w-1/2 h-32 bg-indigo-50 rounded-lg"></div>
                        <div className="w-1/2 h-32 bg-green-50 rounded-lg"></div>
                      </div>
                    </div>
                  </div>
                  {/* Floating elements */}
                  <div className="absolute -right-4 top-1/4 w-24 h-24 bg-accent/10 backdrop-blur-md rounded-2xl border border-white/50 -rotate-12 shadow-lg z-10 flex items-center justify-center">
                    <span className="text-3xl">📈</span>
                  </div>
                  <div className="absolute -left-6 bottom-1/4 w-28 h-20 bg-cta/10 backdrop-blur-md rounded-xl border border-white/50 rotate-6 shadow-lg z-10 flex items-center justify-center">
                    <span className="text-2xl font-bold text-cta">10x ROI</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
