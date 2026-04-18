'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, ArrowRight, Zap, Droplet, Database, Globe2, X } from 'lucide-react';
import Section from '../components/Section';
import { whatWeDoHero, services, expansionSection } from '../data/what-we-do';

const iconMap = {
  Database,
  Globe2,
  Droplet,
  Zap,
} as const;

export default function WhatWeDo() {
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  return (
    <div>
      {/* Hero Section */}
      <Section variant="hero">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src={whatWeDoHero.backgroundImage}
            alt="Energy Infrastructure Background"
            fill
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-wider mb-4 font-medium text-white/80">{whatWeDoHero.label}</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight mb-8">
              {whatWeDoHero.heading} <span className="font-medium text-white">{whatWeDoHero.headingBold}</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-light max-w-2xl">
              {whatWeDoHero.description}
            </p>
          </div>
        </div>
      </Section>

      {/* Core Services Grid */}
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => {
            const Icon = iconMap[service.iconName];
            return (
              <div key={service.id} className="bg-zinc-50 rounded-[2.5rem] p-8 md:p-12 flex flex-col justify-between group hover:bg-[#2E6B4F] transition-colors duration-500">
                <div className="mb-12">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-8 group-hover:bg-white/10 transition-colors">
                    <Icon className="w-6 h-6 text-[#2E6B4F] group-hover:text-white" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-medium text-zinc-900 group-hover:text-white mb-6 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-zinc-600 group-hover:text-white/70 text-lg leading-relaxed transition-colors mb-8">
                    {service.shortDesc}
                  </p>
                  <button
                    onClick={() => setSelectedService(service)}
                    className="flex items-center gap-2 text-[#2E6B4F] font-medium group-hover:text-white transition-colors"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
                <div className="rounded-2xl overflow-hidden h-64 relative w-full">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Expansion Section */}
      <Section>
        <div className="bg-[#2E6B4F] rounded-[2.5rem] p-8 md:p-16 flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1">
            <p className="text-sm uppercase tracking-wider mb-4 font-medium text-white/80">{expansionSection.label}</p>
            <h2 className="text-4xl md:text-5xl font-light text-white leading-tight mb-8">
              {expansionSection.heading} <span className="font-medium text-white">{expansionSection.headingBold}</span>
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-10 max-w-xl">
              {expansionSection.description}
            </p>
            <button className="flex items-center gap-3 px-8 py-3 rounded-full bg-white text-[#2E6B4F] hover:bg-zinc-200 transition-colors text-sm font-medium">
              {expansionSection.ctaText}
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 w-full">
            <div className="rounded-3xl overflow-hidden aspect-square lg:aspect-auto lg:h-[500px] relative w-full">
              <Image
                src={expansionSection.image}
                alt="Regional Expansion"
                fill
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Service Detail Modal */}
      {selectedService && (() => {
        const SelectedIcon = iconMap[selectedService.iconName];
        return (
          <div className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6">
            <div
              className="absolute inset-0 bg-[#2E6B4F]/80 backdrop-blur-sm transition-opacity"
              onClick={() => setSelectedService(null)}
            />
            <div className="relative bg-white rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 p-2 bg-zinc-100 hover:bg-zinc-200 rounded-full text-zinc-500 hover:text-zinc-900 transition-colors z-10"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex flex-col md:flex-row">
                <div className="md:w-2/5 h-64 md:h-auto relative w-full">
                  <Image
                    src={selectedService.image}
                    alt={selectedService.title}
                    fill
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <div className="md:w-3/5 p-8 md:p-12">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-100 flex items-center justify-center mb-6">
                    <SelectedIcon className="w-6 h-6 text-[#2E6B4F]" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-medium text-zinc-900 mb-6">
                    {selectedService.title}
                  </h3>
                  <div className="w-12 h-1 bg-[#2E6B4F] mb-6 rounded-full" />
                  <p className="text-zinc-600 text-lg leading-relaxed mb-8">
                    {selectedService.fullDesc}
                  </p>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="px-8 py-3 rounded-full bg-[#2E6B4F] text-white hover:bg-[#23533D] transition-colors text-sm font-medium"
                  >
                    Close Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
