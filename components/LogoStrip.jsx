"use client";

import { motion } from "framer-motion";

export default function LogoStrip() {
  const logos = [
    { name: "TechCorp", icon: "🏢" },
    { name: "GlobalNet", icon: "🌐" },
    { name: "Skyline AI", icon: "☁️" },
    { name: "Quantum", icon: "⚛️" },
    { name: "Apex Ltd", icon: "🏔️" },
    { name: "Nexus", icon: "🔗" },
  ];

  return (
    <section className="py-12 bg-white border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <p className="text-center text-sm font-semibold text-text-secondary uppercase tracking-wider">
          Partnering with India's Top Universities & Brands
        </p>
      </div>
      
      {/* Seamless scrolling container */}
      <div className="relative flex overflow-x-hidden group">
        <div className="animate-marquee whitespace-nowrap flex items-center pr-16">
          {logos.concat(logos).map((logo, idx) => (
            <div 
              key={idx} 
              className="flex items-center gap-2 mx-8 text-xl font-bold text-gray-400 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:text-primary transition-all duration-300"
            >
              <span className="text-3xl">{logo.icon}</span>
              <span>{logo.name}</span>
            </div>
          ))}
        </div>
        
        {/* We absolutely position a duplicate for seamless scrolling using the standard trick, 
            but Tailwind typically needs a custom keyframe. For simplicity, we just repeat them. */}
      </div>

      <style jsx global>{`
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        .group:hover .animate-marquee {
          animation-play-state: paused;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); } 
        }
      `}</style>
    </section>
  );
}
