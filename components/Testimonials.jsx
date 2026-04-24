"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Product Manager at TechFlow",
      quote: "The Product Management curriculum transformed how I approach feature prioritization. Our team's velocity increased by 40% after implementing the frameworks I learned.",
      avatar: "https://i.pravatar.cc/150?img=47"
    },
    {
      name: "Michael Rodriguez",
      role: "Lead Data Scientist at NextGen",
      quote: "Accredian's AI curriculum was exactly what I needed to transition from software engineering to machine learning. The 1-on-1 mentorship was invaluable.",
      avatar: "https://i.pravatar.cc/150?img=11"
    },
    {
      name: "Priya Sharma",
      role: "VP of Engineering at CloudScale",
      quote: "We partnered with Accredian to upskill our entire mid-level engineering team. The ROI has been incredible, and retention in that cohort is at 100%.",
      avatar: "https://i.pravatar.cc/150?img=32"
    }
  ];

  return (
    <section className="py-24 bg-section-bg pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-text-primary mb-4"
          >
            Hear from our <span className="text-primary">Alumni</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-text-secondary"
          >
            Join 50,000+ professionals who have supercharged their careers.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testi, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-gray-100 rotate-180" />
              
              <div className="flex gap-1 text-amber-400 mb-6">
                {[1, 2, 3, 4, 5].map(i => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              
              <p className="text-text-primary font-medium leading-relaxed mb-8 relative z-10">
                "{testi.quote}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={testi.avatar} 
                  alt={testi.name} 
                  className="w-14 h-14 rounded-full border-2 border-primary/20 object-cover"
                />
                <div>
                  <h4 className="font-bold text-text-primary">{testi.name}</h4>
                  <p className="text-xs text-text-secondary mt-0.5">{testi.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
