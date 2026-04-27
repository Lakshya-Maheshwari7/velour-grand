"use client";

import { motion } from "framer-motion";

const images = [
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80&fm=jpg&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80&fm=jpg&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80&fm=jpg&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80&fm=jpg&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80&fm=jpg&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80&fm=jpg&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1455587734955-081b22074882?w=800&q=80&fm=jpg&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?w=800&q=80&fm=jpg&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80&fm=jpg&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80&fm=jpg&fit=crop&auto=format",
  "http://yuanthaispa.com/blog/wp-content/uploads/2025/06/Spa-Therapy.png",
  "/12th.png"
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-12 md:py-24 bg-[#070b24] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-gold uppercase tracking-widest text-sm mb-4 font-semibold"
          >
            Gallery
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-bold text-white"
          >
            A Glimpse of Velour
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
              className="relative overflow-hidden group aspect-square"
            >
              <img
                src={src}
                alt={`Gallery image ${index + 1}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
              <div className="absolute inset-0 bg-deep-navy/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
