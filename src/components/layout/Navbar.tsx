"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import { RESTAURANT_INFO } from '@/data/restaurantData';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(path);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled
        ? 'bg-primary-green-dark/95 backdrop-blur-md border-b border-brass-gold/20 shadow-lg py-3'
        : 'bg-transparent py-5'
        }`}
    >
      <Container>
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full border border-brass-gold bg-primary-green glow-gold">
              <span className="text-xl font-serif text-brass-gold font-bold">T</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-serif font-bold text-brass-gold leading-none group-hover:text-brass-gold-light transition-colors">
                {RESTAURANT_INFO.name.split(' ')[0]}
              </span>
              <span className="text-[10px] tracking-wider text-coconut-cream-dark uppercase leading-none mt-1">
                {RESTAURANT_INFO.name.split(' ')[1]}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`relative text-sm font-medium tracking-wide transition-colors py-1 ${isActive(link.path)
                  ? 'text-brass-gold font-semibold'
                  : 'text-coconut-cream-dark hover:text-brass-gold'
                  }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brass-gold rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Reservation Button & Phone */}
          <div className="hidden lg:flex items-center gap-6">
            <Button
              href={`tel:${RESTAURANT_INFO.phone}`}
              variant="secondary"
              size="sm"
              className="flex items-center gap-2"
            >
              <Phone size={14} />
              <span>Call Now</span>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-4 md:hidden">
            <Button
              href={`tel:${RESTAURANT_INFO.phone}`}
              variant="secondary"
              size="sm"
              className="px-3.5 py-1.5 text-xs flex items-center gap-1"
            >
              <Phone size={12} />
              Call
            </Button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-coconut-cream hover:text-brass-gold transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isOpen && (
          <div className="md:hidden mt-4 py-4 px-2 bg-primary-green-dark/95 backdrop-blur-md rounded-lg border border-brass-gold/20 shadow-xl flex flex-col gap-3 animate-fade-in">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className={`px-4 py-2 text-base font-medium rounded-md transition-colors ${isActive(link.path)
                  ? 'bg-primary-green text-brass-gold font-semibold'
                  : 'text-coconut-cream-dark hover:bg-primary-green/30 hover:text-brass-gold'
                  }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="h-[1px] bg-brass-gold/20 my-2" />
            <a
              href={`tel:${RESTAURANT_INFO.phone}`}
              className="flex items-center gap-3 px-4 py-2 text-sm text-coconut-cream-dark hover:text-brass-gold transition-colors"
            >
              <Phone size={16} className="text-brass-gold" />
              <span>{RESTAURANT_INFO.phone}</span>
            </a>
          </div>
        )}
      </Container>
    </header>
  );
}
