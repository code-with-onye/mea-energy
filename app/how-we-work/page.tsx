import type { Metadata } from 'next';
import { Handshake, Truck, Megaphone, HeartHandshake, ShieldAlert, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Section from '../components/Section';
import { howWeWorkHero, operationalPillars, ctaSection } from '../data/how-we-work';

export const metadata: Metadata = {
  title: 'How We Work — Our Operational Pillars',
  description:
    'Discover how MEA Energy operates with precision and foresight — building strategic alliances, managing complex supply chains, and delivering top-tier energy solutions across Nigeria and West Africa.',
  alternates: {
    canonical: '/how-we-work',
  },
  openGraph: {
    title: 'How MEA Energy Works — Strategic Alliances & Supply Chain Excellence',
    description:
      'We focus on high-demand market alignments, strategic alliances, and a risk-aware approach to deliver reliable energy solutions globally.',
    url: '/how-we-work',
  },
};

const iconMap = {
  Handshake,
  Truck,
  Megaphone,
  HeartHandshake,
  ShieldAlert,
} as const;

export default function HowWeWork() {
  return (
    <div>
      {/* Hero Section */}
      <Section variant="hero">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src={howWeWorkHero.backgroundImage}
            alt="Strategic Planning"
            fill
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-wider mb-4 font-medium text-white/80">{howWeWorkHero.label}</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight mb-8">
              {howWeWorkHero.heading} <span className="font-medium text-white">{howWeWorkHero.headingBold}</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-light max-w-2xl">
              {howWeWorkHero.description}
            </p>
          </div>
        </div>
      </Section>

      {/* Methodology Section */}
      <Section>
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-zinc-900 leading-tight mb-6">
            Our Operational <span className="font-medium text-[#2E6B4F]">Pillars.</span>
          </h2>
          <p className="text-lg text-zinc-600 font-light">
            We ensure reliability and excellence through a structured approach to every partnership and project we undertake.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {operationalPillars.map((pillar, index) => {
            const Icon = iconMap[pillar.iconName];
            return (
              <div key={index} className="bg-zinc-50 rounded-4xl p-8 group hover:bg-[#2E6B4F] transition-colors duration-500">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
                  <Icon className="w-6 h-6 text-[#2E6B4F] group-hover:text-white" />
                </div>
                <h3 className="text-xl font-medium text-zinc-900 group-hover:text-white mb-4 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-zinc-600 group-hover:text-white/70 leading-relaxed transition-colors">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* CTA Section */}
      <Section>
        <div className="bg-[#2E6B4F] rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-10">
            <Image
              src={ctaSection.backgroundImage}
              alt="Background"
              fill
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-light text-white leading-tight mb-8">
              {ctaSection.heading} <span className="font-medium text-white">{ctaSection.headingBold}</span>
            </h2>
            <p className="text-white/80 text-lg mb-10">
              {ctaSection.description}
            </p>
            <button className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-[#2E6B4F] hover:bg-zinc-200 transition-colors text-sm font-medium">
              {ctaSection.ctaText}
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Section>
    </div>
  );
}
