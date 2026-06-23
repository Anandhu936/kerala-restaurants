import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import ContactSection from '@/components/sections/ContactSection';

export default function ContactPage() {
  return (
    <>
      <Navbar />
      
      {/* Banner */}
      <section className="relative pt-36 pb-20 bg-primary-green-dark text-coconut-cream text-center overflow-hidden">
        <div className="absolute inset-0 bg-mural-pattern opacity-10 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-brass-gold/5 blur-[120px] pointer-events-none" />
        
        <Container className="relative z-10 flex flex-col items-center">
          <span className="text-sm font-semibold tracking-widest text-brass-gold uppercase mb-2 font-sans">
            Connect & Dine
          </span>
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-coconut-cream mb-4">
            Contact & Directions
          </h1>
          <p className="text-sm md:text-base text-coconut-cream-dark max-w-lg font-light leading-relaxed">
            Reach out to us for enquiries, check our business hours, find our location in Fort Kochi, or message us directly via WhatsApp.
          </p>
        </Container>
      </section>

      {/* Direct Contact info, timing details and Google maps */}
      <ContactSection />

      <Footer />
    </>
  );
}
