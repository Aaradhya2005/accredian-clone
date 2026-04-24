"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative -mt-16 z-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] rounded-2xl shadow-2xl overflow-hidden relative"
        >
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-64 h-64 bg-accent/30 rounded-full blur-3xl"></div>
          
          <div className="relative p-8 md:p-12 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div className="flex-1 max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to transform your career?
              </h2>
              <p className="text-blue-100 text-lg md:text-xl">
                Get connected with an expert to discuss your learning goals and find the right program for you.
              </p>
            </div>
            
            <div className="w-full md:w-auto shrink-0">
              <button 
                onClick={() => window.dispatchEvent(new Event("open-contact-modal"))}
                className="w-full sm:w-auto px-8 py-4 bg-white text-primary rounded-lg font-bold text-lg shadow-xl hover:bg-gray-50 hover:scale-105 transition-all duration-300 flex items-center justify-center"
              >
                Talk to Expert <ArrowRight className="ml-2 w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
