"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <motion.div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat scale-110"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1542314831-c6a4d14d8859?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')",
          y
        }}
      >
        <div className="absolute inset-0 bg-deep-navy/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-navy/30 via-transparent to-deep-navy" />
      </motion.div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gold uppercase tracking-[0.3em] text-sm md:text-base mb-6 font-semibold"
        >
          Welcome to
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-wide drop-shadow-lg"
        >
          The Velour Grand
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-2xl text-white/90 mb-10 font-light"
        >
          A sanctuary of elegance and unmatched luxury.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a
            href="#rooms"
            className="px-8 py-4 bg-gold text-deep-navy uppercase tracking-widest text-sm font-semibold hover:bg-white transition-colors duration-300 w-full sm:w-auto"
          >
            Book a Room
          </a>
          <a
            href="#about"
            className="px-8 py-4 border border-white text-white uppercase tracking-widest text-sm font-semibold hover:bg-white hover:text-deep-navy transition-colors duration-300 w-full sm:w-auto"
          >
            Explore
          </a>
        </motion.div>

        {/* Info Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs md:text-sm text-white/80 font-light tracking-widest uppercase"
        >
          <span>Check-in: 2:00 PM</span>
          <span className="hidden sm:inline text-gold">|</span>
          <span>Check-out: 11:00 AM</span>
          <span className="hidden sm:inline text-gold">|</span>
          <span>24/7 Front Desk</span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-xs uppercase tracking-widest text-white/70 mb-2">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="text-gold" size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
}
