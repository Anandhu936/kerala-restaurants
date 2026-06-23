"use client";

import React, { useState } from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { REVIEWS } from '@/data/restaurantData';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const currentReview = REVIEWS[currentIndex];

  return (
    <section className="py-24 bg-coconut-cream relative overflow-hidden">
      {/* Visual background textures */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-brass-gold/5 rounded-full blur-[40px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-primary-green/5 rounded-full blur-[50px] pointer-events-none" />

      <Container>
        <SectionHeading
          title="What Our Guests Say"
          subtitle="Guest Reviews"
          align="center"
        />

        {/* Testimonial Card Slider */}
        <div className="max-w-3xl mx-auto relative px-12 mt-4">
          <div className="bg-coconut-cream-dark/30 border border-brass-gold/15 rounded-2xl p-8 md:p-12 shadow-sm relative flex flex-col items-center text-center">

            {/* Huge decorative quotes */}
            <Quote size={48} className="text-brass-gold/15 absolute top-6 left-6" />
            <Quote size={48} className="text-brass-gold/15 absolute bottom-6 right-6 rotate-180" />

            {/* Stars */}
            <div className="flex items-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className={
                    i < currentReview.rating
                      ? "fill-brass-gold text-brass-gold"
                      : "text-bronze-wood/20"
                  }
                />
              ))}
            </div>

            {/* Comment */}
            <p className="font-serif text-lg md:text-xl text-primary-green-dark leading-relaxed mb-8 font-light italic">
              &ldquo;{currentReview.comment}&rdquo;
            </p>

            {/* Author */}
            <div className="flex flex-col items-center">
              <h4 className="font-sans font-bold text-primary-green-dark text-base">
                {currentReview.name}
              </h4>
              <span className="text-xs text-brass-gold font-semibold uppercase tracking-wider mt-0.5">
                {currentReview.role}
              </span>
              <span className="text-[10px] text-bronze-wood/50 mt-1 font-light">
                {currentReview.date}
              </span>
            </div>
          </div>

          {/* Slider Buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-brass-gold/30 bg-coconut-cream hover:bg-primary-green hover:text-coconut-cream text-primary-green-dark flex items-center justify-center transition-all duration-300 shadow-md cursor-pointer z-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-brass-gold/30 bg-coconut-cream hover:bg-primary-green hover:text-coconut-cream text-primary-green-dark flex items-center justify-center transition-all duration-300 shadow-md cursor-pointer z-10"
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Indicators */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {REVIEWS.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === currentIndex
                  ? "bg-brass-gold w-6"
                  : "bg-brass-gold/20 hover:bg-brass-gold/50"
                }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
