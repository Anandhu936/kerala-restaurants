import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Image from 'next/image';
import { Leaf, Award, CookingPot, Utensils } from 'lucide-react';

export default function AboutPage() {
  const principles = [
    {
      icon: <Leaf size={24} className="text-brass-gold" />,
      title: "Direct Farmers Sourcing",
      desc: "Our pepper comes from Wayanad, cardamom from Idukki hills, and virgin coconut oil from local cooperatives in Kozhikode."
    },
    {
      icon: <CookingPot size={24} className="text-brass-gold" />,
      title: "Clay & Brass Cooking",
      desc: "We slow-cook curries in *Manchattis* (clay pots) and desserts in *Urulis* (brass containers) to seal the natural flavors."
    },
    {
      icon: <Utensils size={24} className="text-brass-gold" />,
      title: "Granite Stone Grinding",
      desc: "Fresh masalas are rolled on granite stone rollers daily. No dry heating or machine processing to protect volatile spice oils."
    },
    {
      icon: <Award size={24} className="text-brass-gold" />,
      title: "Zero Artificial Additives",
      desc: "We never use MSG, commercial tasting powders, or chemical colors. The rich shades come from Kashmiri chilies and fresh turmeric."
    }
  ];

  return (
    <>
      <Navbar />
      
      {/* Banner */}
      <section className="relative pt-36 pb-20 bg-primary-green-dark text-coconut-cream text-center overflow-hidden">
        <div className="absolute inset-0 bg-mural-pattern opacity-10 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-brass-gold/5 blur-[120px] pointer-events-none" />
        
        <Container className="relative z-10 flex flex-col items-center">
          <span className="text-sm font-semibold tracking-widest text-brass-gold uppercase mb-2 font-sans">
            Our Legacy
          </span>
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-coconut-cream mb-4">
            The Story of Tharavadu
          </h1>
          <p className="text-sm md:text-base text-coconut-cream-dark max-w-lg font-light leading-relaxed">
            Preserving centuries of culinary art from the spice-rich coastlines and estates of Kerala.
          </p>
        </Container>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-coconut-cream">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <SectionHeading
                title="Savouring the Soul of God's Own Country"
                subtitle="Philosophy"
                align="left"
                className="mb-6"
              />
              <p className="text-base text-bronze-wood/80 leading-relaxed mb-4 font-light">
                *Tharavadu* refers to the ancestral home of a joint family in Kerala. It is a symbol of heritage, shelter, and grand banquets. At Tharavadu Heritage, we honor that exact spirit by cooking and serving food just like it was done in our grandparents&apos; courtyard.
              </p>
              <p className="text-base text-bronze-wood/80 leading-relaxed mb-6 font-light">
                Every ingredient is handpicked. From the parboiled red rice harvested in Kuttanad, to backwater prawns caught by local fishermen, to fresh toddy-vinegar used to balance our pork and beef roasts.
              </p>
              <blockquote className="border-l-4 border-brass-gold pl-4 py-1.5 italic text-primary-green-dark font-serif font-semibold text-base mb-6">
                &ldquo;We cook with patience, using recipes that are slow, deliberate, and deeply respectful of local nature.&rdquo;
              </blockquote>
            </div>

            {/* Right Graphic */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-brass-gold/25 shadow-xl group">
                <Image
                  src="/images/ambiance.png"
                  alt="Traditional brass cooking pots"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                />
              </div>
            </div>
          </div>

          {/* Cooking Principles Grid */}
          <div className="border-t border-brass-gold/20 pt-20">
            <SectionHeading
              title="How We Maintain Authenticity"
              subtitle="Our Kitchen Principles"
              align="center"
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-12">
              {principles.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-coconut-cream-dark/20 border border-brass-gold/15 p-8 rounded-xl flex gap-5 hover:border-brass-gold transition-colors duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-green/5 border border-primary-green/10 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h4 className="font-serif font-bold text-primary-green-dark text-lg">{item.title}</h4>
                    <p className="text-sm text-bronze-wood/75 leading-relaxed font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </Container>
      </section>

      {/* Sourcing Section */}
      <section className="py-20 bg-primary-green text-coconut-cream relative overflow-hidden">
        <div className="absolute inset-0 bg-mural-pattern opacity-10 pointer-events-none" />
        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
            <span className="text-sm font-semibold tracking-widest text-brass-gold uppercase mb-2 font-sans">
              Estate to Kitchen
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-coconut-cream">
              Supporting Smallholder Farmers
            </h2>
            <p className="text-base text-coconut-cream-dark/95 leading-relaxed font-light mb-8 max-w-xl">
              By working directly with small farm holdings in Kerala, we ensure that they receive a fair price for their premium spices while we get first-access to the finest cardamom, cinnamon, and pepper crops of the harvest season.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 text-brass-gold font-serif font-semibold text-lg">
              <span>Wayanad Spice Estates</span>
              <span className="hidden sm:inline text-coconut-cream/20">•</span>
              <span>Idukki Hills Cooperative</span>
              <span className="hidden sm:inline text-coconut-cream/20">•</span>
              <span>Fort Kochi Prawn Catchers</span>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </>
  );
}
