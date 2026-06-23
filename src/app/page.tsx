import React from 'react';
import Navbar from '@/components/layout/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import KeralaMealsSection from '@/components/sections/KeralaMealsSection';
import SpecialDishesSection from '@/components/sections/SpecialDishesSection';
import ChefSpecialSection from '@/components/sections/ChefSpecialSection';
import GallerySection from '@/components/sections/GallerySection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        {/* Entrance / Hero banner */}
        <HeroSection />

        {/* Restaurant Heritage Story */}
        <AboutSection />

        {/* Kerala Sadya Focus */}
        <KeralaMealsSection />

        {/* Curated Signatures & Dishes */}
        <SpecialDishesSection />

        {/* Chef Profile and Spice Philosophy */}
        <ChefSpecialSection />


        {/* Guest Reviews */}
        <TestimonialsSection />

        {/* Contacts & Map */}
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
