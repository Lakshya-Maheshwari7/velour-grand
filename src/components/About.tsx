"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-12 md:py-24 bg-deep-navy scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Hotel Interior"
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 border-4 border-gold/30 m-4 pointer-events-none" />
            </div>
            {/* Decorative Gold Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold/10 -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-gold/10 -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <h4 className="text-gold uppercase tracking-widest text-sm mb-4 font-semibold">Our Story</h4>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 text-white leading-tight">
              A Legacy of <br /> Unparalleled Elegance
            </h2>
            <div className="space-y-6 text-white/70 font-light leading-relaxed">
              <p>
                Since its inception, The Velour Grand has redefined the meaning of luxury. Nestled along the sun-kissed shores of Candolim, Goa, our resort offers an oasis of tranquility amidst the vibrant beachfront pulse. We believe that true hospitality lies in the anticipation of our guests' unspoken needs.
              </p>
              <p>
                Every corner of our estate has been meticulously designed to inspire and comfort. From the curated artwork adorning our halls to the bespoke furnishings in every suite, our commitment to excellence is unwavering. Experience a sanctuary where world-class design meets intuitive service.
              </p>
            </div>
            

          </motion.div>
        </div>
      </div>
    </section>
  );
}
