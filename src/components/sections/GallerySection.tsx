import React from 'react';
import Image from 'next/image';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import { GALLERY_ITEMS } from '@/data/restaurantData';
import { ArrowRight, Eye } from 'lucide-react';

export default function GallerySection() {
  // Show first 4 items for the Home page preview
  const previewItems = GALLERY_ITEMS.slice(0, 4);

  return (
    <section className="py-24 bg-coconut-cream-dark/20 border-t border-brass-gold/10">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <SectionHeading
            title="Sights of Our Heritage"
            subtitle="Visual Journey"
            align="left"
            className="mb-0!"
          />
          <Button href="/gallery" variant="outline" className="group mt-6 md:mt-0 shrink-0">
            View All Photos
            <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {previewItems.map((item) => (
            <div
              key={item.id}
              className="relative aspect-square rounded-xl overflow-hidden border border-brass-gold/15 group shadow-sm bg-primary-green/5"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-primary-green-dark/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                <div className="w-10 h-10 rounded-full bg-brass-gold/20 border border-brass-gold/40 flex items-center justify-center text-brass-gold mb-3 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                  <Eye size={20} />
                </div>
                <h4 className="font-serif text-base font-bold text-coconut-cream leading-tight">
                  {item.title}
                </h4>
                <span className="text-[10px] text-brass-gold uppercase tracking-wider mt-1.5 font-semibold">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
