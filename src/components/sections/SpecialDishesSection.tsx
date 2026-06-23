"use client";

import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import DishCard from '../menu/DishCard';
import Button from '../ui/Button';
import { DISHES, RESTAURANT_INFO, Dish } from '@/data/restaurantData';

export default function SpecialDishesSection() {
  // Filter popular dishes (first 3-4 items)
  const popularDishes = DISHES.filter(dish => dish.isPopular || dish.isChefSpecial).slice(0, 3);

  const handleWhatsAppOrder = (dish: Dish) => {
    const cleanPhone = RESTAURANT_INFO.whatsapp.replace(/\+/g, '').replace(/\s/g, '');
    const message = `Hello Tharavadu Heritage, I would like to order the authentic ${dish.name} (Price: ₹${dish.price})! Please confirm.`;
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="py-24 bg-coconut-cream-dark/30 border-y border-brass-gold/10">
      <Container>
        <SectionHeading
          title="Our Culinary Masterpieces"
          subtitle="Signature Flavours"
          align="center"
        />

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {popularDishes.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              onOrderClick={handleWhatsAppOrder}
            />
          ))}
        </div>

        {/* View Menu CTA */}
        <div className="flex justify-center">
          <Button href="/menu" variant="primary" size="lg" className="px-10">
            View Our Full Menu
          </Button>
        </div>
      </Container>
    </section>
  );
}
