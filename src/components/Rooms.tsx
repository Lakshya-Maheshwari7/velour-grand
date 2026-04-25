"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wifi, Coffee, Tv, Wind, X } from "lucide-react";

type Room = {
  name: string;
  price: string;
  images: string[];
  description: string;
  amenities: { icon: React.ReactNode; label: string }[];
};

const rooms: Room[] = [
  {
    name: "Deluxe Room",
    price: "₹12,000",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200",
      "https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=1200",
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=1200"
    ],
    description: "A perfect blend of comfort and style, featuring ocean views and premium bedding. Retreat to a sanctuary designed to cater to your every need, combining modern aesthetics with timeless elegance.",
    amenities: [
      { icon: <Wifi size={16} />, label: "Free High-Speed Wi-Fi" },
      { icon: <Coffee size={16} />, label: "Nespresso Machine" },
      { icon: <Tv size={16} />, label: "55-inch Smart TV" },
      { icon: <Wind size={16} />, label: "Climate Control" },
    ],
  },
  {
    name: "Luxury Suite",
    price: "₹22,000",
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200"
    ],
    description: "Spacious and elegant, with a separate living area and stunning panoramic views. Ideal for extended stays or those desiring extra space to unwind and entertain in uncompromised luxury.",
    amenities: [
      { icon: <Wifi size={16} />, label: "Premium Wi-Fi" },
      { icon: <Coffee size={16} />, label: "Espresso Bar" },
      { icon: <Tv size={16} />, label: "65-inch OLED TV" },
      { icon: <Wind size={16} />, label: "Advanced Climate Control" },
    ],
  },
  {
    name: "Presidential Suite",
    price: "₹45,000",
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200",
      "https://images.unsplash.com/photo-1578774204375-826dc5d996ed?w=1200",
      "https://images.unsplash.com/photo-1631049035182-249067d7618e?w=1200"
    ],
    description: "The pinnacle of luxury. Features a private terrace, dining room, and 24-hour butler service. Experience the ultimate in grandeur and exclusivity, where every detail is meticulously curated.",
    amenities: [
      { icon: <Wifi size={16} />, label: "Dedicated Wi-Fi Network" },
      { icon: <Coffee size={16} />, label: "Private Bar & Pantry" },
      { icon: <Tv size={16} />, label: "Home Theater System" },
      { icon: <Wind size={16} />, label: "Personalized Environment" },
    ],
  },
];

export default function Rooms() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const handleBookingClick = () => {
    setSelectedRoom(null);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="rooms" className="py-12 md:py-24 bg-[#070b24] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-0">
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold uppercase tracking-widest text-sm mb-4 font-semibold"
          >
            Accommodations
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-bold text-white"
          >
            Rooms & Suites
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <motion.div
              key={room.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-deep-navy border border-white/10 group overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={room.images[0]}
                  alt={room.name}
                  className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute top-4 right-4 bg-deep-navy/90 backdrop-blur-sm px-4 py-2 border border-gold/50">
                  <span className="text-gold font-semibold tracking-wider">{room.price}</span>
                  <span className="text-white/70 text-xs ml-1">/night</span>
                </div>
              </div>

              <div className="p-8">
                <h3 className="font-serif text-2xl font-bold mb-3 text-white">{room.name}</h3>
                <p className="text-white/60 font-light text-sm mb-6 line-clamp-2">
                  {room.description}
                </p>

                <div className="grid grid-cols-2 gap-y-3 mb-8">
                  {room.amenities.map((amenity, i) => (
                    <div key={i} className="flex items-center text-white/70 text-xs font-light">
                      <span className="text-gold mr-2">{amenity.icon}</span>
                      {amenity.label}
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => setSelectedRoom(room)}
                  className="w-full py-3 border border-white/20 text-white uppercase tracking-widest text-sm hover:border-gold hover:text-gold transition-colors duration-300"
                >
                  View Room
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedRoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-deep-navy/95 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-[#070b24] border border-gold/30 w-full max-w-5xl rounded-sm overflow-hidden flex flex-col max-h-[90vh] shadow-2xl relative my-auto"
            >
              <button
                onClick={() => setSelectedRoom(null)}
                className="absolute top-4 right-4 z-10 bg-deep-navy/80 p-2 text-white hover:text-gold border border-white/20 hover:border-gold transition-colors"
              >
                <X size={24} />
              </button>

              <div className="flex-shrink-0 flex overflow-x-auto snap-x snap-mandatory scrollbar-hide border-b border-white/10">
                {selectedRoom.images.map((img, i) => (
                  <div key={i} className="w-full sm:w-[80%] md:w-[60%] flex-shrink-0 snap-center h-[40vh] min-h-[300px]">
                    <img src={img} alt={`${selectedRoom.name} - Image ${i + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>

              <div className="p-8 md:p-12 overflow-y-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8 border-b border-white/10 pb-8">
                  <div>
                    <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-4">{selectedRoom.name}</h2>
                    <p className="text-white/70 font-light text-base md:text-lg max-w-2xl leading-relaxed">
                      {selectedRoom.description}
                    </p>
                  </div>
                  <div className="text-left md:text-right flex-shrink-0">
                    <p className="text-white/50 uppercase tracking-widest text-xs mb-2">Starting from</p>
                    <p className="text-gold font-serif text-4xl">{selectedRoom.price}<span className="text-white/50 text-lg font-sans">/night</span></p>
                  </div>
                </div>

                <div className="mb-10">
                  <h4 className="text-white font-serif text-xl tracking-wider mb-6">Room Amenities</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {selectedRoom.amenities.map((amenity, i) => (
                      <div key={i} className="flex items-center text-white/80 font-light bg-white/5 p-4 rounded-sm border border-white/5">
                        <span className="text-gold mr-3">{amenity.icon}</span>
                        <span className="text-sm">{amenity.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={handleBookingClick}
                    className="px-10 py-4 bg-gold text-deep-navy uppercase tracking-widest font-semibold hover:bg-white transition-colors duration-300 w-full md:w-auto text-sm"
                  >
                    Request Booking
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
