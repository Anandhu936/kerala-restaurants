import React from 'react';
import Image from 'next/image';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import { CalendarRange, Sparkle } from 'lucide-react';

export default function KeralaMealsSection() {
  const sadyaItems = [
    { name: "Kerala Red Rice (*Matta*)", desc: "Nutrient-rich local parboiled rice, local staple." },
    { name: "Avial", desc: "Thick mixture of coastal vegetables, coconut, curd, and coconut oil." },
    { name: "Thoran", desc: "Dry, finely chopped fresh vegetables sauteed with grated coconut and mustard." },
    { name: "Olan", desc: "Subtle dish of ash gourd and red cowpeas simmered in pure coconut milk." },
    { name: "Sambar & Rasam", desc: "Tangy lentil-based vegetable stew and spiced tamarind soup." },
    { name: "Ada Pradhaman (Payasam)", desc: "Sweet dessert with rice flakes cooked in jaggery syrup and coconut milk." }
  ];

  return (
    <section className="py-24 bg-primary-green text-coconut-cream relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-mural-pattern opacity-10 pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-brass-gold/10 blur-[100px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Descriptive Content */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <span className="text-sm font-semibold tracking-widest text-brass-gold uppercase mb-2 font-sans">
              The Ultimate Feast
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-coconut-cream leading-tight mb-4">
              Traditional Kerala Sadya on a Banana Leaf
            </h2>
            <div className="h-[2px] w-20 bg-brass-gold mb-6"></div>

            <p className="text-base text-coconut-cream-dark/90 font-light leading-relaxed mb-8">
              Served in the absolute traditional order, starting from the left of the leaf to the right. A harmony of sour, sweet, salty, spicy, and bitter flavours that represents Kerala&apos;s true heritage feast.
            </p>

            {/* Sadya Components Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 w-full">
              {sadyaItems.map((item, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="mt-1 shrink-0">
                    <Sparkle size={14} className="text-brass-gold fill-brass-gold lamp-flame" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-brass-gold text-base">{item.name}</h4>
                    <p className="text-xs text-coconut-cream-dark/80 mt-0.5 leading-relaxed font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 w-full sm:w-auto">
              <Button href="/contact#booking" variant="secondary" size="lg" className="flex items-center gap-2">
                <CalendarRange size={18} />
                Book Sadya Feast
              </Button>
              <Button href="/menu" variant="outline" size="lg" className="border-coconut-cream text-white hover:bg-coconut-cream hover:text-white">
                View Menu Categories
              </Button>
            </div>
          </div>

          {/* Right Column: Visual Sadya Representation */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden border-2 border-brass-gold shadow-2xl glow-gold group">
              <Image
                src="/images/sadya.png"
                alt="Kerala Sadya feast close-up"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
              />
              {/* Gold decorative border overlay */}
              <div className="absolute inset-4 border border-brass-gold/30 rounded-xl pointer-events-none" />
            </div>

            {/* Callout box */}
            <div className="absolute -bottom-6 -right-4 bg-primary-green-dark border border-brass-gold p-4 rounded-lg shadow-xl max-w-[200px] hidden sm:block">
              <p className="text-xs text-brass-gold font-bold uppercase tracking-wider mb-1">
                Festival Booking
              </p>
              <p className="text-[11px] text-coconut-cream-dark font-light leading-relaxed">
                Sadya is served daily during lunch hours (12 PM - 3 PM). Pre-booking recommended.
              </p>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}
