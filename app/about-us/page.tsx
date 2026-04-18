import type { Metadata } from 'next';
import { ShieldCheck, TrendingUp, Award, Building2, Leaf, Lightbulb, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Section from '../components/Section';
import { aboutHero, coreStrengths, quoteSection } from '../data/about-us';

export const metadata: Metadata = {
  title: 'About Us — Who We Are',
  description:
    'Learn about MEA Energy — a trusted and respected energy partner in Nigeria and West Africa. We deliver innovative, proficient, and proven oil & gas solutions with integrity, safety, and excellence.',
  alternates: {
    canonical: '/about-us',
  },
  openGraph: {
    title: 'About MEA Energy — Trusted Energy Partner in West Africa',
    description:
      'Building Productivity and Value. MEA Energy is dedicated to delivering innovative, proficient, and proven energy solutions across Africa.',
    url: '/about-us',
  },
};

const iconMap = {
  Building2,
  Award,
  TrendingUp,
  ShieldCheck,
  Leaf,
  Lightbulb,
} as const;

export default function AboutUs() {
  return (
    <div>
      {/* Hero Section */}
      <Section variant="hero">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src={aboutHero.backgroundImage}
            alt="Corporate Team"
            fill
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-wider mb-4 font-medium text-white/80">{aboutHero.label}</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight mb-8">
              {aboutHero.heading} <span className="font-medium text-white">{aboutHero.headingBold}</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-light max-w-2xl">
              {aboutHero.description}
            </p>
          </div>
        </div>
      </Section>

      {/* Core Strengths Section */}
      <Section>
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-zinc-900 leading-tight mb-6">
            Innovative, Proficient, <span className="font-medium text-[#2E6B4F]">Proven.</span>
          </h2>
          <p className="text-lg text-zinc-600 font-light">
            Our foundation is built on excellence, financial stability, and a deep commitment to responsible business practices across the global energy sector.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreStrengths.map((strength, index) => {
            const Icon = iconMap[strength.iconName];
            return (
              <div key={index} className="bg-zinc-50 rounded-4xl p-8 group hover:bg-[#2E6B4F] transition-colors duration-500">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
                  <Icon className="w-6 h-6 text-[#2E6B4F] group-hover:text-white" />
                </div>
                <h3 className="text-xl font-medium text-zinc-900 group-hover:text-white mb-4 transition-colors">
                  {strength.title}
                </h3>
                <p className="text-zinc-600 group-hover:text-white/70 leading-relaxed transition-colors">
                  {strength.description}
                </p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Image / Quote Section */}
      <Section>
        <div className="bg-[#2E6B4F] rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-12 md:p-16 flex flex-col justify-center">
            <ShieldCheck className="w-12 h-12 text-white/80 mb-8" />
            <h2 className="text-3xl md:text-4xl font-light text-white leading-tight mb-6">
              {quoteSection.quote}
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              {quoteSection.description}
            </p>
            <button className="flex items-center gap-3 px-8 py-3 rounded-full bg-white text-[#2E6B4F] hover:bg-zinc-200 transition-colors text-sm font-medium w-fit">
              {quoteSection.ctaText}
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:w-1/2 min-h-[400px] relative w-full">
            <Image
              src={quoteSection.image}
              alt="Team Collaboration"
              fill
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </Section>
    </div>
  );
}
