import React from 'react';
import Image from 'next/image';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { Quote } from 'lucide-react';

export default function ChefSpecialSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-primary-green-dark to-primary-green relative overflow-hidden">
      {/* Decorative SVG Spice/Leaf element in background */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-72 h-72 rounded-full bg-brass-gold/5 blur-[90px] pointer-events-none" />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Chef Portrait / Cooking Process */}
          <div className="lg:col-span-5 relative order-last lg:order-first">
            <div className="relative aspect-square rounded-2xl overflow-hidden border border-brass-gold/20 shadow-xl group">
              <Image
                src="/images/chef.jpg"
                alt="Head Chef of Tharavadu Heritage"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover group-hover:scale-105 transition-transform duration-750 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-green-dark/70 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 text-coconut-cream">
                <span className="text-xs uppercase tracking-widest text-brass-gold font-bold">Chef de Cuisine</span>
                <h3 className="font-serif text-xl font-bold mt-1">Chef Radhakrishnan Nair</h3>
                <p className="text-xs text-coconut-cream-dark/80 font-light mt-0.5">30+ Years of Traditional Culinary Art</p>
              </div>
            </div>
          </div>

          {/* Right Column: Chef's Philosophy & Techniques */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <SectionHeading
              title="From the Chef's Uruli"
              subtitle="Chef's Special"
              align="left"
              className="mb-6"
              light
            />

            {/* Blockquote Quote */}
            <div className="relative bg-primary-green-dark/40 text-coconut-cream rounded-xl p-8 border-l-4 border-brass-gold mb-8 shadow-md">
              <Quote size={32} className="absolute -top-4 right-6 text-brass-gold/30 rotate-180" />
              <p className="font-serif text-base italic leading-relaxed text-coconut-cream-dark font-light">
                &ldquo;Kerala food is not just about heat and chilies; it is a symphony of raw coconut oil, curry leaves, and spices roasted to their precise sweet spot. We prepare our masalas fresh every single morning, ensuring that the aroma you smell is exactly what you would experience in a traditional Kerala home.&rdquo;
              </p>
            </div>

            <h4 className="font-serif text-lg font-bold text-brass-gold mb-3">
              The Secret is in the Grind
            </h4>

            <p className="text-sm text-coconut-cream-dark/95 leading-relaxed mb-6 font-light">
              Unlike industrial kitchens, we do not buy pre-packaged curry powders. Our signature Malabar Beef Fry and Fish Curry base are ground using traditional stone rollers (*Ammi Kallu*), keeping the natural volatile oils of the spices intact.
            </p>

            {/* Sub-features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
              <div className="border-t border-brass-gold/20 pt-4">
                <h5 className="font-serif font-bold text-brass-gold text-sm">
                  Stone-Ground Masalas
                </h5>
                <p className="text-xs text-coconut-cream-dark/85 mt-1 font-light leading-relaxed">
                  Preserving spice aromatics by grinding without generating machine heat.
                </p>
              </div>
              <div className="border-t border-brass-gold/20 pt-4">
                <h5 className="font-serif font-bold text-brass-gold text-sm">
                  First-Press Coconut Milk
                </h5>
                <p className="text-xs text-coconut-cream-dark/85 mt-1 font-light leading-relaxed">
                  Extracted fresh daily from shredded coconuts to create creamy stews and payasams.
                </p>
              </div>
            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}
