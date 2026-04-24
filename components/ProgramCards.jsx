"use client";

import { motion } from "framer-motion";
import { Code, Box, LineChart, Briefcase, Database, Layout } from "lucide-react";

export default function ProgramCards() {
  const programs = [
    {
      id: 1,
      title: "Product Management",
      desc: "Master product strategy, wireframing, metrics and lead cross-functional teams.",
      icon: <Box className="w-8 h-8 text-accent" />,
      color: "bg-blue-50"
    },
    {
      id: 2,
      title: "Data Science & AI",
      desc: "Learn machine learning, AI, and data analytics to drive business decisions.",
      icon: <Database className="w-8 h-8 text-accent" />,
      color: "bg-indigo-50"
    },
    {
      id: 3,
      title: "Executive Leadership",
      desc: "Accelerate your career with advanced leadership and business growth strategies.",
      icon: <Briefcase className="w-8 h-8 text-accent" />,
      color: "bg-purple-50"
    },
    {
      id: 4,
      title: "UI/UX Design",
      desc: "Create stunning, user-centric designs and engaging digital experiences.",
      icon: <Layout className="w-8 h-8 text-accent" />,
      color: "bg-pink-50"
    },
    {
      id: 5,
      title: "Software Engineering",
      desc: "Build scalable applications and master modern software development lifecycle.",
      icon: <Code className="w-8 h-8 text-accent" />,
      color: "bg-emerald-50"
    },
    {
      id: 6,
      title: "Business Analytics",
      desc: "Transform data into actionable insights and optimize operational efficiency.",
      icon: <LineChart className="w-8 h-8 text-accent" />,
      color: "bg-orange-50"
    }
  ];

  return (
    <section id="programs" className="py-20 bg-section-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-text-primary mb-4"
          >
            Empower your team with <span className="text-primary">Executive Programs</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-text-secondary"
          >
            Choose from a wide variety of industry-relevant certifications designed for professionals.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((prog, index) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-xl p-8 border border-gray-100 shadow-[0_4px_12px_rgba(0,0,0,0.05)] hover:-translate-y-[5px] hover:shadow-[0_12px_24px_rgba(0,0,0,0.08)] transition-all duration-300 group cursor-pointer"
            >
              <div className={`w-16 h-16 rounded-xl ${prog.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {prog.icon}
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors">
                {prog.title}
              </h3>
              <p className="text-text-secondary leading-relaxed mb-6">
                {prog.desc}
              </p>
              <div className="flex items-center text-accent font-semibold group-hover:underline">
                View curriculum <span className="ml-2">→</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="px-6 py-3 border border-gray-300 text-text-primary font-semibold rounded-lg hover:bg-gray-50 transition-colors">
            View All Programs
          </button>
        </div>

      </div>
    </section>
  );
}
