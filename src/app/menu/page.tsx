"use client";

import React, { useState, useMemo } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import MenuCategoryTabs from '@/components/menu/MenuCategoryTabs';
import DishCard from '@/components/menu/DishCard';
import { DISHES, RESTAURANT_INFO, Dish } from '@/data/restaurantData';
import { Search, RotateCcw } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [foodType, setFoodType] = useState<'all' | 'veg' | 'non-veg'>('all');

  const filteredDishes = useMemo(() => {
    return DISHES.filter((dish) => {
      // Category filter
      const matchesCategory =
        activeCategory === 'all' || dish.category === activeCategory;

      // Search query filter
      const matchesSearch =
        dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dish.description.toLowerCase().includes(searchQuery.toLowerCase());

      // Veg/Non-Veg filter
      const matchesFoodType =
        foodType === 'all' ||
        (foodType === 'veg' && dish.isVeg) ||
        (foodType === 'non-veg' && !dish.isVeg);

      return matchesCategory && matchesSearch && matchesFoodType;
    });
  }, [activeCategory, searchQuery, foodType]);

  const handleWhatsAppOrder = (dish: Dish) => {
    const cleanPhone = RESTAURANT_INFO.whatsapp.replace(/\+/g, '').replace(/\s/g, '');
    const message = `Hello Tharavadu Heritage, I would like to order: ${dish.name} (Price: ₹${dish.price}). Please take my order!`;
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const resetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setFoodType('all');
  };

  return (
    <>
      <Navbar />
      
      {/* Banner */}
      <section className="relative pt-36 pb-20 bg-primary-green-dark text-coconut-cream text-center overflow-hidden">
        <div className="absolute inset-0 bg-mural-pattern opacity-10 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-brass-gold/5 blur-[120px] pointer-events-none" />
        
        <Container className="relative z-10 flex flex-col items-center">
          <span className="text-sm font-semibold tracking-widest text-brass-gold uppercase mb-2 font-sans">
            Tharavadu Flavours
          </span>
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-coconut-cream mb-4">
            Our Culinary Menu
          </h1>
          <p className="text-sm md:text-base text-coconut-cream-dark max-w-lg font-light leading-relaxed">
            Delve into Kochi&apos;s finest collection of traditional delicacies. From local coastal fish curries to classical temple sadya feasts.
          </p>
        </Container>
      </section>

      {/* Main Menu Grid & Filters */}
      <section className="py-16 bg-coconut-cream">
        <Container>
          
          {/* Search and Food Type Selector Row */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8 bg-coconut-cream-dark/20 border border-brass-gold/15 p-4 rounded-2xl">
            {/* Search Bar */}
            <div className="relative flex-grow max-w-xl">
              <input
                type="text"
                placeholder="Search for biryani, appam, curry..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-brass-gold/30 bg-coconut-cream text-sm text-bronze-wood focus:outline-none focus:border-primary-green focus:ring-1 focus:ring-primary-green transition-all"
              />
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brass-gold-dark" />
            </div>

            {/* Veg / Non-Veg filters */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFoodType('all')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all border cursor-pointer ${
                  foodType === 'all'
                    ? 'bg-primary-green text-brass-gold border-primary-green'
                    : 'bg-coconut-cream text-bronze-wood/70 border-brass-gold/25 hover:border-brass-gold'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFoodType('veg')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all border cursor-pointer flex items-center gap-1.5 ${
                  foodType === 'veg'
                    ? 'bg-emerald-900 text-emerald-300 border-emerald-800'
                    : 'bg-coconut-cream text-emerald-700/80 border-brass-gold/25 hover:border-emerald-600'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Veg Only
              </button>
              <button
                onClick={() => setFoodType('non-veg')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all border cursor-pointer flex items-center gap-1.5 ${
                  foodType === 'non-veg'
                    ? 'bg-rose-900 text-rose-300 border-rose-800'
                    : 'bg-coconut-cream text-rose-700/80 border-brass-gold/25 hover:border-rose-600'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                Non-Veg Only
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <MenuCategoryTabs
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            className="mb-10"
          />

          {/* Result Stats / Clear filter */}
          {(searchQuery || activeCategory !== 'all' || foodType !== 'all') && (
            <div className="flex justify-between items-center mb-8 pb-3 border-b border-brass-gold/15">
              <p className="text-sm text-bronze-wood/70 font-light">
                Showing <span className="font-semibold text-primary-green-dark">{filteredDishes.length}</span> results
              </p>
              <button
                onClick={resetFilters}
                className="text-xs text-brass-gold-dark hover:text-primary-green font-medium flex items-center gap-1 transition-colors cursor-pointer"
              >
                <RotateCcw size={12} />
                Clear Filters
              </button>
            </div>
          )}

          {/* Dishes Grid */}
          {filteredDishes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDishes.map((dish) => (
                <DishCard
                  key={dish.id}
                  dish={dish}
                  onOrderClick={handleWhatsAppOrder}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-coconut-cream-dark/20 border border-dashed border-brass-gold/30 rounded-2xl max-w-md mx-auto">
              <p className="text-base text-bronze-wood/70 font-light mb-4">
                No dishes found matching your selection.
              </p>
              <Button onClick={resetFilters} variant="outline" size="sm">
                Reset Filters
              </Button>
            </div>
          )}

        </Container>
      </section>

      <Footer />
    </>
  );
}
