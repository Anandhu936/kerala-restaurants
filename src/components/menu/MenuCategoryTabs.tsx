import React from 'react';
import { MENU_CATEGORIES } from '@/data/restaurantData';

interface MenuCategoryTabsProps {
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
  className?: string;
}

export default function MenuCategoryTabs({
  activeCategory,
  onCategoryChange,
  className = '',
}: MenuCategoryTabsProps) {
  return (
    <div className={`w-full ${className}`}>
      {/* Horizontal scroll container for category tabs */}
      <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-brass-gold/20 -mx-4 px-4 md:mx-0 md:px-0 scroll-smooth snap-x snap-mandatory">
        {MENU_CATEGORIES.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`snap-center shrink-0 px-5 py-2.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300 border cursor-pointer ${
                isActive
                  ? 'bg-primary-green text-brass-gold border-primary-green shadow-md scale-105'
                  : 'bg-coconut-cream text-bronze-wood/80 border-brass-gold/20 hover:border-brass-gold hover:text-primary-green'
              }`}
            >
              {category.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
