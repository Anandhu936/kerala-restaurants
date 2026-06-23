import React from 'react';
import Image from 'next/image';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import { ArrowRight, Leaf, ShieldCheck, Heart } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="py-24 bg-coconut-cream relative overflow-hidden">
      {/* Background visual accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 rounded-full bg-brass-gold/5 blur-[80px] pointer-events-none" />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Traditional Ambiance Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-brass-gold/20 shadow-xl group">
              <Image
                src="/images/owner.png"
                alt="Tharavadu Heritage Dining Room"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-green-dark/60 via-transparent to-transparent" />

              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-coconut-cream/95 backdrop-blur-sm border border-brass-gold/20 p-5 rounded-xl shadow-lg">
                <span className="text-xs font-semibold uppercase tracking-wider text-brass-gold block mb-1">
                  Culinary Heritage
                </span>
                <p className="font-serif text-base font-bold text-primary-green-dark">
                  Cooking in Clay Pots (*Manchatti*) & Brass Cookware (*Uruli*)
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <SectionHeading
              title="Our Culinary Story & Heritage"
              subtitle="The Taste of Tradition"
              align="left"
              className="mb-6"
            />

            <p className="text-base text-bronze-wood/80 leading-relaxed mb-6 font-light">
              At Tharavadu Heritage, we invite you to experience the soul of Kerala. Our recipes have been passed down through generations, reflecting the authentic flavours of spice-rich hills, backwaters, and coconut groves.
            </p>

            <p className="text-base text-bronze-wood/80 leading-relaxed mb-8 font-light">
              We steer clear of artificial additives, colors, or modern shortcuts. Our chefs slow-cook curries in traditional clay pots, grind spices on granite stone rollers, and source our pure coconut oil directly from local mills.
            </p>

            {/* Core Values / Bullet Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 w-full">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-green/5 border border-primary-green/10 flex items-center justify-center shrink-0">
                  <Leaf size={18} className="text-banana-leaf" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-primary-green-dark text-sm">Pure Ingredients</h4>
                  <p className="text-xs text-bronze-wood/70 mt-0.5">Wayanad Pepper & Idukki Cardamom</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-green/5 border border-primary-green/10 flex items-center justify-center shrink-0">
                  <ShieldCheck size={18} className="text-banana-leaf" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-primary-green-dark text-sm">No Preservatives</h4>
                  <p className="text-xs text-bronze-wood/70 mt-0.5">Healthy, natural, and fresh preparations</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-green/5 border border-primary-green/10 flex items-center justify-center shrink-0">
                  <Heart size={18} className="text-banana-leaf" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-primary-green-dark text-sm">Homely Taste</h4>
                  <p className="text-xs text-bronze-wood/70 mt-0.5">True authentic coastal recipes</p>
                </div>
              </div>
            </div>

            <Button href="/about" variant="outline" className="group">
              Read Our Full Story
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
