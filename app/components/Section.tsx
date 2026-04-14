import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  variant?: 'default' | 'full-width' | 'hero';
}

export default function Section({
  children,
  className = '',
  id,
  variant = 'default',
}: SectionProps) {
  if (variant === 'full-width') {
    return (
      <section id={id} className={className}>
        {children}
      </section>
    );
  }

  if (variant === 'hero') {
    return (
      <section id={id} className={`relative pt-40 pb-24 lg:pt-48 lg:pb-32 bg-black overflow-hidden ${className}`}>
        {children}
      </section>
    );
  }

  return (
    <section id={id} className={`py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 ${className}`}>
      {children}
    </section>
  );
}
