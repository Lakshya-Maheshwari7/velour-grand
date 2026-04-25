"use client";

import { motion } from "framer-motion";
import { Waves, Flower2, UtensilsCrossed, Dumbbell, ConciergeBell, Wine } from "lucide-react";

const amenities = [
  { icon: Waves, name: "Infinity Pool", description: "Temperature-controlled rooftop pool with city views." },
  { icon: Flower2, name: "Luxury Spa", description: "Rejuvenating treatments in a serene environment." },
  { icon: UtensilsCrossed, name: "Fine Dining", description: "Michelin-starred chefs crafting exquisite dishes." },
  { icon: Dumbbell, name: "Fitness Center", description: "State-of-the-art equipment and personal trainers." },
  { icon: ConciergeBell, name: "24/7 Concierge", description: "Dedicated service for your every need." },
  { icon: Wine, name: "Rooftop Bar", description: "Signature cocktails and premium spirits." },
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-12 md:py-24 bg-deep-navy scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold uppercase tracking-widest text-sm mb-4 font-semibold"
          >
            Facilities
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-bold text-white"
          >
            World-Class Amenities
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12 md:gap-x-12 md:gap-y-16">
          {amenities.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-20 h-20 rounded-full border border-gold/30 flex items-center justify-center mb-6 group-hover:bg-gold/10 transition-colors duration-300">
                <item.icon className="text-gold" size={32} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-3 text-white">{item.name}</h3>
              <p className="text-white/60 font-light text-sm max-w-xs">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
