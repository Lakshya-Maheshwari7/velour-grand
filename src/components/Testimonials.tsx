"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kapoor",
    location: "Mumbai, India",
    rating: 5,
    text: "An absolutely exquisite experience. The hospitality at The Velour Grand is unmatched. Every detail, from the golden decor to the personalized service, spoke of pure luxury. I'll be back every season.",
  },
  {
    name: "Priya Malhotra",
    location: "New Delhi, India",
    rating: 5,
    text: "Spent my honeymoon here and it was nothing short of magical. The beachfront views, the spa treatments, and the fine dining exceeded all expectations. Highly recommended for anyone seeking premium getaway.",
  },
  {
    name: "James Mitchell",
    location: "London, UK",
    rating: 5,
    text: "I've stayed at luxury hotels across Europe, and The Velour Grand compares brilliantly. The attention to detail and warmth of service reminded me why I love Indian hospitality. Absolutely splendid!",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-deep-navy relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold uppercase tracking-widest text-sm mb-4 font-semibold"
          >
            Guest Experiences
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-bold text-white"
          >
            Words of Delight
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-[#070b24] p-10 border border-white/5 relative"
            >
              <div className="absolute -top-4 right-10 text-6xl text-gold/20 font-serif">"</div>
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-white/80 font-light italic mb-8 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-deep-navy border border-gold/30 flex items-center justify-center">
                  <span className="text-gold font-serif font-bold text-sm">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="text-white font-serif tracking-wide">{testimonial.name}</h4>
                  <p className="text-white/40 text-xs font-light tracking-wider uppercase">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
