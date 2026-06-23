import React from 'react';
import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  className?: string;
  children: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-sans font-medium rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brass-gold/50 disabled:opacity-50 disabled:pointer-events-none cursor-pointer';
  
  const variants = {
    primary: 'bg-primary-green text-coconut-cream hover:bg-primary-green-light border border-transparent shadow-md hover:shadow-lg',
    secondary: 'bg-brass-gold text-primary-green-dark hover:bg-brass-gold-light border border-transparent shadow-md hover:shadow-lg font-semibold',
    outline: 'border-2 border-primary-green text-primary-green hover:bg-primary-green hover:text-coconut-cream',
    ghost: 'text-primary-green hover:bg-primary-green/5',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-2.5 text-base',
    lg: 'px-8 py-3.5 text-lg',
  };

  const combinedStyles = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedStyles}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedStyles} {...props}>
      {children}
    </button>
  );
}
