import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Section from './components/Section';
import {
  heroData,
  serviceCards,
  philosophyImages,
  growthVision,
  coreValues,
  homeNewsItems,
  milestoneData,
} from './data/home';

export const metadata: Metadata = {
  title: 'MEA Energy | Keeps Nigeria and West Africa Energised',
  description:
    'MEA Energy is a resourceful global energy partner delivering oil & gas trading, storage infrastructure, and fuel specialties across Nigeria and West Africa. Explore our energy solutions.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'MEA Energy | Keeps Nigeria and West Africa Energised',
    description:
      'Facilitating the energy transition and empowering the next generation through progressive energy solutions for Africa and beyond.',
    url: '/',
  },
};

const BRAND_ACCENT = '#2E6B4F';

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'MEA Energy - Home',
  description:
    'MEA Energy is a resourceful global energy partner delivering oil & gas trading, storage infrastructure, and fuel specialties across Nigeria and West Africa.',
  url: 'https://mea-energy.com',
  mainEntity: {
    '@type': 'Organization',
    name: 'MEA Energy',
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      {/* Hero Section */}
      <Section variant="full-width" className="relative h-screen min-h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://res.cloudinary.com/dz7c3ar3k/image/upload/v1776538429/pexels-mmg-cancelli-11139595_w6szbu.jpg"
            alt="Hero Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
          <div className="max-w-4xl">
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-light text-white leading-tight mb-2">
              {heroData.heading1}
            </h1>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-medium mb-6 text-white">
              {heroData.heading2}
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl font-light">
              {heroData.description}
            </p>
            <Link
              href={heroData.ctaLink}
              className="inline-flex items-center gap-3 px-8 py-3 rounded-full border border-white/30 text-white hover:bg-white hover:text-[#2E6B4F] transition-all duration-300 group"
            >
              {heroData.ctaText}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </Section>

      {/* Growth & Impact Section */}
      <Section id="what-we-do">
        <div className="mb-16">
          <p className="text-sm uppercase tracking-wider text-zinc-500 mb-4 font-medium" style={{ color: BRAND_ACCENT }}>What We Do</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-zinc-900 leading-tight max-w-5xl">
            A resourceful global energy partner delivering products <span className="font-medium">more responsibly</span> through top-tier strategic alliances.
          </h2>
          <Link href="/what-we-do" className="mt-8 inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-zinc-300 text-zinc-900 hover:bg-zinc-50 transition-colors text-sm font-medium">
            Learn More
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {serviceCards.map((card, index) => (
            <div key={index} className="bg-[#2E6B4F] rounded-3xl p-8 flex flex-col justify-between text-white overflow-hidden group">
              <div>
                <div className="flex justify-between items-center mb-12">
                  <span className="text-lg font-light">{card.category}</span>
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-3xl md:text-4xl font-medium mb-4">{card.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-8">
                  {card.description}
                </p>
              </div>
              <div className="-mx-8 -mb-8 mt-auto">
                <Image
                  src={card.image}
                  alt={card.title}
                  width={800}
                  height={600}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Philosophy Section */}
      <Section id="philosophy">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Arched Images */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 h-[320px] sm:h-[400px] md:h-[500px]">
            <div className="rounded-t-full rounded-b-2xl overflow-hidden mt-6 sm:mt-12">
              <Image src={philosophyImages[0].src} alt={philosophyImages[0].alt} width={800} height={1000} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
            </div>
            <div className="rounded-t-full rounded-b-2xl overflow-hidden mb-6 sm:mb-12">
              <Image src={philosophyImages[1].src} alt={philosophyImages[1].alt} width={800} height={1000} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
            </div>
            <div className="rounded-t-full rounded-b-2xl overflow-hidden mt-12 sm:mt-24 hidden sm:block">
              <Image src={philosophyImages[2].src} alt={philosophyImages[2].alt} width={800} height={1000} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
            </div>
          </div>

          {/* Text Content */}
          <div>
            <p className="text-sm uppercase tracking-wider mb-6 font-medium" style={{ color: BRAND_ACCENT }}>Business With Integrity</p>
            <h2 className="text-4xl md:text-5xl font-light text-zinc-900 leading-tight mb-8">
              Local know-how, global reach. Problem solving and commercial excellence driven by <span className="text-zinc-400">Safety, Excellence, and Collaboration.</span>
            </h2>
            <Link href="/about-us" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-zinc-300 text-zinc-900 hover:bg-zinc-50 transition-colors text-sm font-medium">
              About MEA Energy
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </Section>

      {/* Passion for Progress Section */}
      <Section id="commitment">
        <div className="mb-12">
          <p className="text-sm uppercase tracking-wider mb-4 font-medium" style={{ color: BRAND_ACCENT }}>Our Commitment</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-zinc-900 leading-tight max-w-4xl">
            Progressive energy solutions for Africa and beyond, <span className="text-zinc-400">focusing our energy on regional expansion opportunities.</span>
          </h2>
        </div>

        <div className="bg-[#2E6B4F] rounded-[2.5rem] p-4 md:p-8 flex flex-col lg:flex-row gap-8 items-stretch">
          <div className="flex-1 p-8 flex flex-col justify-between">
            <h3 className="text-3xl md:text-4xl font-light text-white mb-8">{growthVision.title}</h3>
            <div>
              <p className="text-white/70 text-sm leading-relaxed max-w-md mb-8">
                {growthVision.description}
              </p>
              <Link href={growthVision.ctaLink} className="flex items-center gap-3 px-6 py-3 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors text-sm font-medium w-fit">
                {growthVision.ctaText}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="flex-1 rounded-3xl overflow-hidden min-h-[300px] lg:min-h-[500px]">
            <Image
              src={growthVision.image}
              alt="Strategy"
              width={1200}
              height={800}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="flex justify-center mt-12">
          <Link href="/what-we-do" className="flex items-center gap-2 px-8 py-3 rounded-full border border-zinc-300 text-zinc-900 hover:bg-zinc-50 transition-colors text-sm font-medium">
            Explore Our Solutions
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </Section>

      {/* Core Values Section */}
      <Section id="core-values">
        <div className="mb-16">
          <p className="text-sm uppercase tracking-wider mb-4 font-medium" style={{ color: BRAND_ACCENT }}>Our Core Values</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-zinc-900 leading-tight max-w-4xl">
            The principles that guide our operations and <span className="text-zinc-400">help us affirm our brand.</span>
          </h2>
        </div>

        <div className="w-full">
          {/* Table Header - hidden on mobile */}
          <div className="hidden sm:grid grid-cols-12 gap-4 pb-4 border-b border-zinc-200 text-xs font-medium text-zinc-500 uppercase tracking-wider">
            <div className="col-span-4 lg:col-span-3">Value</div>
            <div className="col-span-8 lg:col-span-9">Description</div>
          </div>

          {/* Table Rows */}
          {coreValues.map((item, index) => (
            <div key={index} className="flex flex-col sm:grid sm:grid-cols-12 gap-1 sm:gap-4 py-6 border-b border-zinc-200 sm:items-center hover:bg-zinc-50 transition-colors group cursor-pointer">
              <div className="sm:col-span-4 lg:col-span-3 text-sm font-medium text-zinc-900">{item.value}</div>
              <div className="sm:col-span-8 lg:col-span-9 text-base sm:text-lg md:text-xl text-zinc-600 font-light group-hover:text-[#2E6B4F] transition-colors">{item.desc}</div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <Link href="/about-us" className="flex items-center gap-2 px-8 py-3 rounded-full border border-zinc-300 text-zinc-900 hover:bg-zinc-50 transition-colors text-sm font-medium">
            Learn About Us
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Section>

      {/* News & Media Section */}
      <Section id="news-media">
        <div className="mb-16">
          <p className="text-sm uppercase tracking-wider mb-4 font-medium" style={{ color: BRAND_ACCENT }}>News & Media</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-zinc-900 leading-tight max-w-4xl">
            The place where we share insights, innovations, <span className="text-zinc-400">and best practices in energy, sustainability, and technology.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {homeNewsItems.map((item, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="rounded-3xl overflow-hidden mb-6 aspect-4/3">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={800}
                  height={600}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h3 className="text-2xl font-light text-zinc-900 mb-4 group-hover:text-[#2E6B4F] transition-colors line-clamp-2">
                {item.title}
              </h3>
              <p className="text-sm text-zinc-500">
                {item.category} <span className="mx-2">/</span> {item.date}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-16">
          <Link href="/news-media" className="flex items-center gap-2 px-8 py-3 rounded-full border border-zinc-300 text-zinc-900 hover:bg-zinc-50 transition-colors text-sm font-medium">
            View All News
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </Section>

      {/* Milestone Banner */}
      <Section variant="full-width" className="relative bg-[#3A7D5C] overflow-hidden py-16 lg:py-24">
        {/* Architectural Wireframe Background */}
        <div className="absolute inset-0 z-0 opacity-15 mix-blend-overlay">
          <Image
            src={milestoneData.backgroundImage}
            alt="Architectural Structure"
            fill
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-4 sm:gap-8 md:gap-16 text-center md:text-left">
          <div className="text-[5rem] sm:text-[8rem] md:text-[14rem] lg:text-[18rem] font-bold text-white leading-none tracking-tighter select-none">
            {milestoneData.number}
          </div>
          <div className="max-w-2xl pt-4 md:pt-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-[1.3]">
              Years<br />
              dedicated to empowering<br />
              Africa and the world with<br />
              sustainable energy
            </h2>
          </div>
        </div>
      </Section>
    </>
  );
}
