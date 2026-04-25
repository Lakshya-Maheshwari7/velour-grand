export default function Footer() {
  return (
    <footer className="bg-deep-navy border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12 mb-16">
          <div className="text-center md:text-left">
            <h2 className="font-serif text-3xl font-bold tracking-widest text-gold mb-6">
              VELOUR GRAND
            </h2>
            <p className="text-white/50 font-light max-w-xs text-sm mb-6">
              Experience the pinnacle of luxury and elegance at our world-class estate.
            </p>
            <div className="text-white/50 text-sm font-light space-y-1">
              <p>The Velour Grand, Beachfront Drive</p>
              <p>Candolim, North Goa, 403515, India</p>
              <p className="pt-2">+91 98765 43210</p>
              <p>reservations@thevelourgrand.com</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-12 md:gap-24 text-center sm:text-left">
            <div>
              <h4 className="text-white font-serif mb-6 tracking-wider">Explore</h4>
              <ul className="space-y-4 text-white/50 text-sm font-light">
                <li><a href="#about" className="hover:text-gold transition-colors">Our Story</a></li>
                <li><a href="#rooms" className="hover:text-gold transition-colors">Accommodations</a></li>
                <li><a href="#amenities" className="hover:text-gold transition-colors">Amenities</a></li>
                <li><a href="#gallery" className="hover:text-gold transition-colors">Gallery</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-serif mb-6 tracking-wider">Connect With Us</h4>
              <ul className="space-y-4 text-white/50 text-sm font-light">
                <li><a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  Instagram
                </a></li>
                <li><a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  Facebook
                </a></li>
                <li><a href="https://www.tripadvisor.in" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 10.871A12.043 12.043 0 0012.025.019a12.043 12.043 0 00-7.391 21.43l1.109-2.316c-.958-.584-1.815-1.309-2.527-2.146-.076-.089-1.393-1.636-.582-2.573.71-.822 2.23-.231 2.308-.198 1.408.57 2.923.86 4.471.86 6.643 0 12.043-5.4 12.043-12.043 0-1.37-.234-2.705-.674-3.958L23.953 10.871z"/></svg>
                  TripAdvisor
                </a></li>
                <li><a href="https://www.makemytrip.com" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.85 17.15H6.15v-1.7h11.7v1.7zm0-3.4H6.15v-1.7h11.7v1.7zm0-3.4H6.15v-1.7h11.7v1.7z"/></svg>
                  MakeMyTrip
                </a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-8 gap-6">
          <p className="text-white/30 text-xs font-light">
            &copy; {new Date().getFullYear()} The Velour Grand. All rights reserved.
          </p>
          

        </div>
      </div>
    </footer>
  );
}
