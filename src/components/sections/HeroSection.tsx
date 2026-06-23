"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Container from '../ui/Container';
import Button from '../ui/Button';
import { Sparkles, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const HERO_SLIDES = [
  {
    tag: "The Ultimate Heritage Feast",
    heading: "Authentic Kerala Sadya",
    subheading: "Experience the grand banquet feast served on a fresh banana leaf, featuring 24+ traditional curries, pickles, and sweet payasams.",
    image: "/images/sadya.png",
    link: "/menu"
  },

  {
    tag: "Fragrant Malabar Classic",
    heading: "Thalassery Chicken Biryani",
    subheading: "Aromatic short-grain Kaima rice layered with tender marinated chicken and slow-cooked on dum with native spices.",
    image: "/images/chicken-biriyani.jpg",
    link: "/menu"
  },
  {
    tag: "Coastal Claypot Delicacy",
    heading: "Fiery Fish Curry Meals",
    subheading: "Traditional Kerala red parboiled rice served with spicy claypot-cooked kingfish curry, coconut thorans, and crispy papadums.",
    image: "/images/meals.png",
    link: "/menu"
  },
  {
    tag: "Quintessential Tea-Time Combination",
    heading: "Malabar Beef Fry & Porotta",
    subheading: "Flaky, multi-layered flatbreads served alongside tender chunks of beef slow-roasted with coconut shards and curry leaves.",
    image: "/images/poratta-beef.jpg",
    link: "/menu"
  }
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  // Automatically cycle through slides every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrent((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center bg-gradient-to-b from-primary-green-dark to-primary-green overflow-hidden">
      {/* Heritage Pattern Background Overlay */}
      <div className="absolute inset-0 bg-mural-pattern opacity-15 pointer-events-none" />

      {/* Light glow effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-brass-gold/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-emerald-500/10 blur-[140px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[500px]">

          {/* Left Column: Heading and Text (with slide transitions) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === current;
              return (
                <div
                  key={index}
                  className={`transition-all duration-700 ease-in-out flex flex-col items-start ${isActive ? 'opacity-100 translate-y-0 relative' : 'opacity-0 -translate-y-4 absolute pointer-events-none hidden'
                    }`}
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brass-gold/10 border border-brass-gold/30 text-brass-gold text-xs font-semibold uppercase tracking-wider mb-6 animate-pulse">
                    <Sparkles size={14} />
                    <span>{slide.tag}</span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-sans text-coconut-cream leading-[1.1] mb-6">
                    {slide.heading.split(' ')[0]} <br />
                    <span className="text-brass-gold bg-gradient-to-r from-brass-gold-light to-brass-gold bg-clip-text text-transparent">
                      {slide.heading.substring(slide.heading.indexOf(' ') + 1)}
                    </span>
                  </h1>

                  <p className="text-base sm:text-lg text-coconut-cream-dark/90 font-light leading-relaxed max-w-xl mb-8">
                    {slide.subheading}
                  </p>

                  <div className="flex flex-wrap gap-4 w-full sm:w-auto">
                    <Button href={slide.link} variant="secondary" size="sm" className="group shadow-lg">
                      View Menu
                      <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>

                  </div>
                </div>
              );
            })}

            {/* Quick Badges */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-coconut-cream/10 w-full max-w-lg">
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-serif font-bold text-brass-gold">100%</span>
                <span className="text-xs text-coconut-cream-dark/70 uppercase tracking-wider mt-1">Authentic Spices</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-serif font-bold text-brass-gold">24+</span>
                <span className="text-xs text-coconut-cream-dark/70 uppercase tracking-wider mt-1">Sadya Dishes</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-serif font-bold text-brass-gold">Homely</span>
                <span className="text-xs text-coconut-cream-dark/70 uppercase tracking-wider mt-1">Traditional Taste</span>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Visual Showcase (with slide transitions) */}
          <div className="lg:col-span-5 relative flex items-center justify-center h-[350px] sm:h-[420px]">
            <div className="relative w-full max-w-[420px] aspect-square h-full">
              {/* Decorative Circle Plate behind */}
              <div className="absolute inset-0 rounded-full border border-brass-gold/20 scale-105 animate-spin-slow pointer-events-none" />
              <div className="absolute inset-4 rounded-full border border-brass-gold/30 scale-95 pointer-events-none" />

              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === current;
                return (
                  <div
                    key={index}
                    className={`absolute inset-0 rounded-full overflow-hidden border-2 border-brass-gold shadow-2xl z-10 glow-gold transition-all duration-1000 ease-in-out ${isActive ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-90 rotate-3 pointer-events-none'
                      }`}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.heading}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-cover"
                    />
                  </div>
                );
              })}

              {/* Slider Arrows */}
              <button
                onClick={handlePrev}
                className="absolute left-4 bottom-4 w-10 h-10 rounded-full border border-brass-gold/40 bg-primary-green-dark/80 text-brass-gold hover:bg-brass-gold hover:text-primary-green-dark flex items-center justify-center transition-all duration-300 shadow-md cursor-pointer z-20"
                aria-label="Previous slide"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                onClick={handleNext}
                className="absolute right-4 bottom-4 w-10 h-10 rounded-full border border-brass-gold/40 bg-primary-green-dark/80 text-brass-gold hover:bg-brass-gold hover:text-primary-green-dark flex items-center justify-center transition-all duration-300 shadow-md cursor-pointer z-20"
                aria-label="Next slide"
              >
                <ChevronRight size={20} />
              </button>

              {/* Slide indicators */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {HERO_SLIDES.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${index === current
                      ? "bg-brass-gold w-6"
                      : "bg-brass-gold/30 hover:bg-brass-gold/60"
                      }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

        </div>
      </Container>

      {/* Decorative Wave Bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[30px] fill-coconut-cream text-coconut-cream"
        >
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,42.4V0Z" />
        </svg>
      </div>
    </section>
  );
}
