"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-12 md:py-24 bg-[#070b24] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/3"
          >
            <h4 className="text-gold uppercase tracking-widest text-sm mb-4 font-semibold">Reservations</h4>
            <h2 className="font-serif text-4xl font-bold mb-8 text-white">Contact Us</h2>
            <p className="text-white/70 font-light mb-10 leading-relaxed">
              We look forward to welcoming you to The Velour Grand. For inquiries regarding reservations, special events, or bespoke requests, please contact our dedicated team.
            </p>
            
            <div className="space-y-6 text-white/80 font-light">
              <div>
                <h5 className="font-serif text-gold text-lg mb-1">Address</h5>
                <p>The Velour Grand, Beachfront Drive,<br />Candolim, North Goa, 403515, India</p>
              </div>
              <div>
                <h5 className="font-serif text-gold text-lg mb-1">Contact</h5>
                <p>Phone: +91 98765 43210<br />WhatsApp: +91 98765 43210<br />Email: reservations@thevelourgrand.com</p>
              </div>
              <div>
                <h5 className="font-serif text-gold text-lg mb-1">Office Hours</h5>
                <p>Mon - Sun: 10:00 AM - 8:00 PM</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-2/3 bg-deep-navy p-8 md:p-12 border border-white/10 relative overflow-hidden"
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-deep-navy/95 backdrop-blur z-10 text-center px-6"
              >
                <CheckCircle2 className="text-gold mb-4" size={64} />
                <h3 className="font-serif text-3xl text-white mb-2">Request Received</h3>
                <p className="text-white/70 font-light">
                  Thank you for your inquiry. Our concierge team will contact you shortly to finalize your reservation details.
                </p>
              </motion.div>
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-6 relative z-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/50">Full Name</label>
                  <input required type="text" className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-gold transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/50">Email Address</label>
                  <input required type="email" className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-gold transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/50">Check-in Date</label>
                  <input required type="date" className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-gold transition-colors [color-scheme:dark]" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/50">Check-out Date</label>
                  <input required type="date" className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-gold transition-colors [color-scheme:dark]" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/50">Room Type</label>
                <select className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer">
                  <option value="deluxe" className="bg-deep-navy">Deluxe Room</option>
                  <option value="suite" className="bg-deep-navy">Luxury Suite</option>
                  <option value="presidential" className="bg-deep-navy">Presidential Suite</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/50">Special Requests</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-gold transition-colors resize-none"></textarea>
              </div>

              <div className="mt-8 flex flex-col items-center sm:items-start">
                <div className="inline-flex flex-wrap items-center justify-center md:justify-start gap-2 py-2 px-4 mx-2 md:mx-0 rounded-full bg-gold/10 text-gold border border-gold/30 mb-4 max-w-full">
                  <CheckCircle2 size={16} className="flex-shrink-0" />
                  <span className="text-[10px] sm:text-xs uppercase tracking-widest font-semibold text-center">
                    Best Price Guarantee — Book Direct & Save
                  </span>
                </div>
                <button type="submit" className="w-full py-4 bg-gold text-deep-navy uppercase tracking-widest font-semibold hover:bg-white transition-colors duration-300">
                  Submit Request
                </button>
              </div>
            </form>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 w-full"
        >
          <iframe
            src="https://www.google.com/maps?q=Candolim+Beach,+North+Goa,+India&output=embed"
            width="100%"
            height="400"
            style={{ border: 0, borderRadius: '12px', borderColor: '#C5A880', borderWidth: '1px' }}
            allowFullScreen
            loading="lazy"
          />
          <div className="flex justify-center mt-6">
            <a 
              href="https://www.google.com/maps/dir/?api=1&destination=Candolim+Beach,North+Goa,India" 
              target="_blank" 
              rel="noreferrer" 
              className="px-8 py-3 border border-gold text-gold hover:bg-gold hover:text-deep-navy transition-all duration-300 uppercase tracking-widest text-sm"
            >
              Get Directions
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
