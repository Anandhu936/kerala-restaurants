import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, MessageSquare } from 'lucide-react';
import Container from '../ui/Container';
import { RESTAURANT_INFO } from '@/data/restaurantData';

export default function Footer() {
  return (
    <footer className="bg-primary-green-dark text-coconut-cream border-t-2 border-brass-gold/30">
      {/* Upper Footer */}
      <div className="py-16 relative overflow-hidden">
        {/* Background Mural Overlay */}
        <div className="absolute inset-0 bg-mural-pattern opacity-10 pointer-events-none" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Column 1: Brand & Tagline */}
            <div className="flex flex-col gap-4">
              <Link href="/" className="flex items-center gap-2 group">
                <div className="relative flex items-center justify-center w-12 h-12 rounded-full border-2 border-brass-gold bg-primary-green glow-gold">
                  <span className="text-2xl font-serif text-brass-gold font-bold">T</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-serif font-bold text-brass-gold leading-none">
                    {RESTAURANT_INFO.name}
                  </span>
                  <span className="text-xs tracking-wider text-coconut-cream-dark uppercase mt-1">
                    {RESTAURANT_INFO.tagline}
                  </span>
                </div>
              </Link>
              <p className="text-sm text-coconut-cream-dark leading-relaxed mt-2 font-light">
                Bringing the authentic, rich culinary recipes from the kitchens of Kerala to your table. Prepared with fresh local spices and traditional methods.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div className="flex flex-col gap-4">
              <h3 className="font-serif text-lg font-bold text-brass-gold tracking-wide border-b border-brass-gold/20 pb-2">
                Quick Links
              </h3>
              <nav className="flex flex-col gap-2.5 text-sm">
                <Link href="/" className="text-coconut-cream-dark hover:text-brass-gold transition-colors font-light">
                  Home
                </Link>
                <Link href="/menu" className="text-coconut-cream-dark hover:text-brass-gold transition-colors font-light font-sans">
                  Our Menu
                </Link>
                <Link href="/about" className="text-coconut-cream-dark hover:text-brass-gold transition-colors font-light">
                  Our Story
                </Link>
                <Link href="/gallery" className="text-coconut-cream-dark hover:text-brass-gold transition-colors font-light">
                  Heritage Gallery
                </Link>

              </nav>
            </div>

            {/* Column 3: Contact Details */}
            <div className="flex flex-col gap-4">
              <h3 className="font-serif text-lg font-bold text-brass-gold tracking-wide border-b border-brass-gold/20 pb-2">
                Get in Touch
              </h3>
              <ul className="flex flex-col gap-3 text-sm font-light">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-brass-gold shrink-0 mt-0.5" />
                  <span className="text-coconut-cream-dark leading-relaxed">{RESTAURANT_INFO.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={16} className="text-brass-gold shrink-0" />
                  <a href={`tel:${RESTAURANT_INFO.phone}`} className="text-coconut-cream-dark hover:text-brass-gold transition-colors">
                    {RESTAURANT_INFO.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MessageSquare size={16} className="text-brass-gold shrink-0" />
                  <a href={`https://wa.me/${RESTAURANT_INFO.whatsapp.replace(/\+/g, '').replace(/\s/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-coconut-cream-dark hover:text-brass-gold transition-colors">
                    WhatsApp
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={16} className="text-brass-gold shrink-0" />
                  <a href={`mailto:${RESTAURANT_INFO.email}`} className="text-coconut-cream-dark hover:text-brass-gold transition-colors">
                    {RESTAURANT_INFO.email}
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Opening Hours */}
            <div className="flex flex-col gap-4">
              <h3 className="font-serif text-lg font-bold text-brass-gold tracking-wide border-b border-brass-gold/20 pb-2">
                Opening Hours
              </h3>
              <ul className="flex flex-col gap-3 text-sm font-light">
                {RESTAURANT_INFO.hours.map((item, idx) => (
                  <li key={idx} className="flex flex-col gap-1">
                    <span className="text-brass-gold flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
                      <Clock size={12} />
                      {item.days}
                    </span>
                    <span className="text-coconut-cream-dark pl-5">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </div>

      {/* Lower Footer */}
      <div className="bg-primary-green-dark border-t border-brass-gold/10 py-6">
        <Container>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-coconut-cream-dark/60 font-light">
            <p>
              &copy; {new Date().getFullYear()} {RESTAURANT_INFO.name}. All Rights Reserved.
            </p>
            <p className="flex items-center gap-1">
              Made with love, traditional spices, and fresh coconuts 🥥
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
