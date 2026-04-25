"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";


export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Rooms", href: "#rooms" },
    { name: "Amenities", href: "#amenities" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? "bg-deep-navy/90 backdrop-blur-md py-4 shadow-lg border-b border-gold/30" : "bg-transparent py-6 border-b border-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center gap-3">
            <a href="#" className="flex items-center gap-3 group">
              <img
                src="/logo.png"
                alt="Velour Grand Logo"
                className="h-[60px] md:h-[80px] w-auto object-contain"
                style={{ background: 'transparent' }}
              />
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm uppercase tracking-widest hover:text-gold transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="px-6 py-2 border border-gold text-gold hover:bg-gold hover:text-deep-navy transition-all duration-300 uppercase tracking-widest text-sm"
            >
              Book Now
            </a>
          </div>

          <div className="md:hidden flex-shrink-0 pr-1">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gold focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-deep-navy/95 backdrop-blur-md absolute w-full left-0 border-t border-gold/10"
          >
            <div className="px-4 py-6 space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsOpen(false);
                    setTimeout(() => {
                      document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                    }, 100);
                  }}
                  className="block text-center text-lg uppercase tracking-widest hover:text-gold transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 flex justify-center">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsOpen(false);
                    setTimeout(() => {
                      document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                    }, 100);
                  }}
                  className="px-8 py-3 border border-gold text-gold hover:bg-gold hover:text-deep-navy transition-all duration-300 uppercase tracking-widest"
                >
                  Book Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
