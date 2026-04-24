"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function Benefits() {
  const benefits = [
    {
      title: "Industry Experts",
      desc: "Learn directly from product leaders and tech executives from top product companies."
    },
    {
      title: "Live Interactive Sessions",
      desc: "Engage in real-time discussions, case studies, and hands-on problem solving."
    },
    {
      title: "1-on-1 Career Coaching",
      desc: "Get personalized guidance to navigate your career transition and growth."
    },
    {
      title: "Mock Interviews",
      desc: "Practice with structured feedback loops to ace those tough technical rounds."
    },
    {
      title: "Resume & Portfolio Help",
      desc: "Craft a compelling narrative that highlights your impact and potential."
    },
    {
      title: "Lifetime Career Support",
      desc: "Join a thriving alumni network and access exclusive job board opportunities."
    }
  ];

  return (
    <section id="benefits" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Column Text */}
          <div className="flex-1 lg:pr-8">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl font-bold text-text-primary mb-6"
            >
              Why professionals choose <br /><span className="text-primary">Accredian Enterprise</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-text-secondary mb-10"
            >
              We don't just teach theory. We build capabilities through immersive, application-based learning that translates to real-world business impact.
            </motion.p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
              {benefits.map((benefit, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + (index * 0.1) }}
                  className="flex items-start gap-4"
                >
                  <CheckCircle2 className="w-6 h-6 text-cta flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-text-primary mb-1">{benefit.title}</h4>
                    <p className="text-sm text-text-secondary">{benefit.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
          </div>
          
          {/* Right Column Image/Placeholder */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex-1 w-full"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gray-100 aspect-square sm:aspect-[4/3] lg:aspect-square">
              {/* Image Placeholder */}
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" 
                alt="Team collaboration" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              
              {/* Overlay Stat box */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm p-6 rounded-xl border border-white/20 shadow-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-text-secondary">Average Salary Hike</p>
                    <p className="text-3xl font-bold text-primary mt-1">45%</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-xl">📈</span>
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
