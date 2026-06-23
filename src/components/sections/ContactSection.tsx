import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import { Phone, Mail, MapPin, MessageSquare, Clock } from 'lucide-react';
import { RESTAURANT_INFO } from '@/data/restaurantData';

export default function ContactSection() {
  const whatsappLink = `https://wa.me/${RESTAURANT_INFO.whatsapp.replace(/\+/g, '').replace(/\s/g, '')}?text=Hello%20Tharavadu%20Heritage,%2520I%2520would%2520like%2520to%2520enquire%2520about%2520food%2520ordering.`;

  return (
    <section className="py-24 bg-gradient-to-b from-primary-green-dark to-primary-green relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-brass-gold/5 blur-[100px] pointer-events-none" />

      <Container>
        <SectionHeading
          title="Visit Us or Order Online"
          subtitle="Contact Information"
          align="center"
          light
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mt-8">
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">

            {/* Address Card */}
            <div className="bg-coconut-cream-dark/30 border border-brass-gold/15 p-6 rounded-xl shadow-sm flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-green/5 border border-primary-green/10 flex items-center justify-center shrink-0 text-brass-gold">
                <MapPin size={22} />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="font-serif font-bold text-brass-gold text-base">Our Location</h4>
                <p className="text-sm text-coconut-cream-dark/90 font-light leading-relaxed">
                  {RESTAURANT_INFO.address}
                </p>
                <a
                  href={RESTAURANT_INFO.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-brass-gold hover:text-coconut-cream underline font-medium mt-2 transition-colors"
                >
                  Get Directions via Google Maps
                </a>
              </div>
            </div>

            {/* Timings Card */}
            <div className="bg-coconut-cream-dark/30 border border-brass-gold/15 p-6 rounded-xl shadow-sm flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-green/5 border border-primary-green/10 flex items-center justify-center shrink-0 text-brass-gold">
                <Clock size={22} />
              </div>
              <div className="flex flex-col gap-1 w-full">
                <h4 className="font-serif font-bold text-brass-gold text-base">Opening Timings</h4>
                <div className="flex flex-col gap-1.5 mt-1">
                  {RESTAURANT_INFO.hours.map((hour, idx) => (
                    <div key={idx} className="flex justify-between items-center text-sm text-coconut-cream-dark/95 font-light">
                      <span className="font-semibold text-xs text-brass-gold uppercase tracking-wider">{hour.days}</span>
                      <span>{hour.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Contacts Card */}
            <div className="bg-coconut-cream-dark/30 border border-brass-gold/15 p-6 rounded-xl shadow-sm flex flex-col gap-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-green/5 border border-primary-green/10 flex items-center justify-center shrink-0 text-brass-gold">
                  <Phone size={22} />
                </div>
                <div className="flex flex-col gap-1">
                  <h4 className="font-serif font-bold text-brass-gold text-base">Phone & Reservations</h4>
                  <a href={`tel:${RESTAURANT_INFO.phone}`} className="text-sm text-coconut-cream hover:text-brass-gold font-medium transition-colors">
                    {RESTAURANT_INFO.phone}
                  </a>
                  <a href={`mailto:${RESTAURANT_INFO.email}`} className="text-xs text-coconut-cream-dark/70 hover:text-brass-gold transition-colors mt-0.5">
                    {RESTAURANT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="border-t border-brass-gold/15 pt-4">
                <Button
                  href={whatsappLink}
                  variant="secondary"
                  size="md"
                  className="w-full flex items-center justify-center gap-2"
                >
                  <MessageSquare size={18} />
                  Order via WhatsApp
                </Button>
              </div>
            </div>

          </div>

          {/* Right Column: Google Maps Interactive Placeholder */}
          <div className="lg:col-span-7">
            <div className="relative w-full h-full min-h-[350px] rounded-2xl overflow-hidden border border-brass-gold/20 shadow-lg bg-coconut-cream-dark/20 flex flex-col items-center justify-center p-8 text-center group">
              {/* Overlay styling for premium feel */}
              <div className="absolute inset-0 bg-mural-pattern opacity-10" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-green-dark/10 to-transparent pointer-events-none" />

              {/* Map Outline Decorative Drawing (mock) */}
              <div className="relative z-10 max-w-sm flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-brass-gold/15 border-2 border-brass-gold flex items-center justify-center text-brass-gold glow-gold mb-2 group-hover:scale-110 transition-transform duration-300">
                  <MapPin size={28} className="lamp-flame" />
                </div>
                <h4 className="font-serif text-xl font-bold text-brass-gold">Fort Kochi, Kerala</h4>
                <p className="text-sm text-coconut-cream-dark/90 font-light leading-relaxed">
                  We are nestled in the heart of historic Fort Kochi, close to the beautiful backwaters and traditional Chinese fishing nets.
                </p>
                <a
                  href={RESTAURANT_INFO.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-md bg-primary-green text-coconut-cream hover:bg-primary-green-light transition-all text-sm font-medium shadow-md hover:shadow-lg mt-2"
                >
                  Open Google Maps
                </a>
              </div>

              {/* Grid map border */}
              <div className="absolute inset-4 border border-brass-gold/10 rounded-xl pointer-events-none" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
