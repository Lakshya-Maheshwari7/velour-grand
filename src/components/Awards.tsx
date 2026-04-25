"use client";

import { motion } from "framer-motion";
import { Award, Star, Trophy } from "lucide-react";

const awards = [
  {
    title: "Best Luxury Hotel 2025",
    organization: "GLOBAL HOSPITALITY AWARDS",
    icon: <Trophy size={40} className="text-gold" strokeWidth={1.5} />,
  },
  {
    title: "Excellence Award",
    organization: "TripAdvisor",
    icon: <Award size={40} className="text-gold" strokeWidth={1.5} />,
  },
  {
    title: "5-Star Certified",
    organization: "Luxury Travel Guide",
    icon: <Star size={40} className="text-gold" strokeWidth={1.5} />,
  },
];

export default function Awards() {
  return (
    <section className="py-12 md:py-24 bg-deep-navy relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold uppercase tracking-widest text-sm mb-4 font-semibold"
          >
            Awards &amp; Recognition
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-bold text-white"
          >
            A Standard of Excellence
          </motion.h2>
        </div>

        {/* Mobile: 2-column grid with 3rd spanning full width and centered */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {awards.map((award, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`bg-[#070b24] p-6 md:p-10 border border-gold/20 flex flex-col items-center text-center group hover:border-gold/60 transition-colors duration-500 ${
                index === 2 ? "col-span-2 md:col-span-1 max-w-[50%] md:max-w-full mx-auto w-full" : ""
              }`}
            >
              <div className="mb-4 md:mb-6 transform group-hover:scale-110 transition-transform duration-500">
                {award.icon}
              </div>
              <h3 className="font-serif text-lg md:text-2xl font-bold text-white mb-1 md:mb-2">
                {award.title}
              </h3>
              <p className="text-white/50 text-xs md:text-sm tracking-wider uppercase">
                {award.organization}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
