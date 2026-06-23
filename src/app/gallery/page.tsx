"use client";

import React, { useState, useMemo } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Image from 'next/image';
import { GALLERY_ITEMS } from '@/data/restaurantData';
import { Eye } from 'lucide-react';

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'food' | 'ambiance' | 'kitchen'>('all');

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const categories = [
    { id: 'all', name: 'All Photos' },
    { id: 'food', name: 'Signature Dishes' },
    { id: 'ambiance', name: 'Heritage Ambiance' },
    { id: 'kitchen', name: 'Inside Our Kitchen' }
  ] as const;

  return (
    <>
      <Navbar />
      
      {/* Banner */}
      <section className="relative pt-36 pb-20 bg-primary-green-dark text-coconut-cream text-center overflow-hidden">
        <div className="absolute inset-0 bg-mural-pattern opacity-10 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-brass-gold/5 blur-[120px] pointer-events-none" />
        
        <Container className="relative z-10 flex flex-col items-center">
          <span className="text-sm font-semibold tracking-widest text-brass-gold uppercase mb-2 font-sans">
            Visual Ambiance
          </span>
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-coconut-cream mb-4">
            Heritage Gallery
          </h1>
          <p className="text-sm md:text-base text-coconut-cream-dark max-w-lg font-light leading-relaxed">
            Take a visual tour through our dining rooms, authentic kitchens, and mouthwatering culinary creations.
          </p>
        </Container>
      </section>

      {/* Gallery Showcase */}
      <section className="py-16 bg-coconut-cream">
        <Container>
          
          {/* Gallery Category Tabs */}
          <div className="flex justify-center items-center gap-2 flex-wrap mb-12">
            {categories.map((cat) => {
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                    isActive
                      ? 'bg-primary-green text-brass-gold border-primary-green shadow-md scale-105'
                      : 'bg-coconut-cream text-bronze-wood/70 border-brass-gold/20 hover:border-brass-gold hover:text-primary-green'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="relative aspect-square rounded-xl overflow-hidden border border-brass-gold/15 group shadow-sm bg-primary-green/5 animate-fade-in"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-primary-green-dark/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-brass-gold/20 border border-brass-gold/40 flex items-center justify-center text-brass-gold mb-3 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                    <Eye size={22} />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-coconut-cream leading-tight">
                    {item.title}
                  </h4>
                  <span className="text-xs text-brass-gold uppercase tracking-wider mt-2 font-semibold">
                    {item.category}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </Container>
      </section>

      <Footer />
    </>
  );
}
