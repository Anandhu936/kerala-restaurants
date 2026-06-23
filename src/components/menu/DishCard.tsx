import React from 'react';
import Image from 'next/image';
import { Flame, Star } from 'lucide-react';
import { Dish } from '@/data/restaurantData';

interface DishCardProps {
  dish: Dish;
  onOrderClick?: (dish: Dish) => void;
}

export default function DishCard({ dish, onOrderClick }: DishCardProps) {
  return (
    <article className="group bg-coconut-cream rounded-xl overflow-hidden border border-brass-gold/15 shadow-sm hover-card-effect flex flex-col h-full">
      {/* Image container */}
      <div className="relative h-56 w-full overflow-hidden bg-primary-green/5 shrink-0">
        <Image
          src={dish.image}
          alt={dish.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
          priority={dish.isPopular}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {/* Veg / Non-Veg Badge */}
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md shadow-sm border ${dish.isVeg
                ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/30'
                : 'bg-rose-950/80 text-rose-300 border-rose-500/30'
              }`}
          >
            <span className={`w-2 h-2 rounded-full ${dish.isVeg ? 'bg-emerald-400' : 'bg-rose-400'}`} />
            {dish.isVeg ? 'Veg' : 'Non-Veg'}
          </span>

          {/* Spicy Badge */}
          {dish.isSpicy && (
            <span className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-950/80 text-red-300 border border-red-500/30 backdrop-blur-md shadow-sm">
              <Flame size={12} className="fill-red-400 text-red-400" />
              Spicy
            </span>
          )}
        </div>

        {/* Popular / Chef Special Badge */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-10">
          {dish.isChefSpecial ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-brass-gold text-primary-green-dark border border-brass-gold-light/40 shadow-sm animate-pulse">
              <Star size={12} className="fill-primary-green-dark" />
              Chef Special
            </span>
          ) : dish.isPopular ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-primary-green-light text-coconut-cream border border-primary-green/30 shadow-sm">
              Popular
            </span>
          ) : null}
        </div>
      </div>

      {/* Content details */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="font-serif text-lg font-bold text-primary-green-dark group-hover:text-primary-green transition-colors leading-tight">
            {dish.name}
          </h3>
          <span className="font-sans font-bold text-lg text-brass-gold-dark shrink-0">
            ₹{dish.price}
          </span>
        </div>

        <p className="text-sm text-bronze-wood/75 leading-relaxed mb-6 font-light flex-grow">
          {dish.description}
        </p>


      </div>
    </article>
  );
}
