'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Calendar, ArrowRight } from 'lucide-react';
import Section from '../components/Section';
import { newsHero, featuredStory, newsItems } from '../data/news-media';

export default function NewsMedia() {
  return (
    <div>
      {/* Hero Section */}
      <Section variant="hero">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src={newsHero.backgroundImage}
            alt="News and Media"
            fill
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-wider mb-4 font-medium text-white/80">{newsHero.label}</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight mb-8">
              {newsHero.heading} <span className="font-medium text-white">{newsHero.headingBold}</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-light max-w-2xl">
              {newsHero.description}
            </p>
          </div>
        </div>
      </Section>

      {/* Featured News Section */}
      <Section>
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-light text-zinc-900">Featured <span className="font-medium text-[#2E6B4F]">Story</span></h2>
        </div>

        <Link href={`/news-media/${featuredStory.slug}`} className="bg-zinc-50 rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row group cursor-pointer hover:shadow-xl transition-all duration-500 border border-zinc-200 hover:border-[#2E6B4F]/30">
          <div className="lg:w-1/2 overflow-hidden relative w-full h-full min-h-[400px]">
            <Image
              src={featuredStory.image}
              alt="Featured News"
              fill
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="lg:w-1/2 p-10 md:p-16 flex flex-col justify-center bg-white group-hover:bg-zinc-50 transition-colors">
            <div className="flex items-center gap-4 mb-6">
              <span className="px-4 py-1.5 rounded-full bg-[#2E6B4F]/10 text-[#2E6B4F] text-sm font-medium">{featuredStory.category}</span>
              <div className="flex items-center gap-2 text-zinc-500 text-sm">
                <Calendar className="w-4 h-4" />
                {featuredStory.date}
              </div>
            </div>
            <h3 className="text-3xl md:text-4xl font-medium text-zinc-900 mb-6 group-hover:text-[#2E6B4F] transition-colors leading-tight">
              {featuredStory.title}
            </h3>
            <p className="text-zinc-600 text-lg leading-relaxed mb-8">
              {featuredStory.excerpt}
            </p>
            <div className="flex items-center gap-2 text-zinc-900 font-medium group-hover:text-[#2E6B4F] transition-colors">
              Read Full Story
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </div>
          </div>
        </Link>
      </Section>

      {/* Recent News Grid */}
      <Section className="pt-0!">
        <div className="mb-12 flex justify-between items-end">
          <h2 className="text-3xl md:text-4xl font-light text-zinc-900">Recent <span className="font-medium text-[#2E6B4F]">Updates</span></h2>
          <Link href="/news-media" className="hidden md:flex items-center gap-2 text-zinc-600 hover:text-[#2E6B4F] transition-colors font-medium">
            View All News
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map((item) => (
            <Link href={`/news-media/${item.slug}`} key={item.slug} className="group cursor-pointer flex flex-col h-full">
              <div className="rounded-4xl overflow-hidden mb-6 aspect-4/3 border border-zinc-200 group-hover:border-[#2E6B4F]/30 transition-colors relative w-full">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-[#2E6B4F] text-sm font-medium">{item.category}</span>
                <span className="text-zinc-300">|</span>
                <span className="text-zinc-500 text-sm flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {item.date}
                </span>
              </div>
              <h3 className="text-2xl font-medium text-zinc-900 mb-4 group-hover:text-[#2E6B4F] transition-colors line-clamp-3">
                {item.title}
              </h3>
              <p className="text-zinc-600 leading-relaxed mb-6 line-clamp-3 grow">
                {item.excerpt}
              </p>
              <div className="flex items-center gap-2 text-sm font-medium text-zinc-900 group-hover:text-[#2E6B4F] transition-colors mt-auto">
                Read Article
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        <Link href="/news-media" className="md:hidden mt-12 w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-zinc-200 text-zinc-900 hover:bg-zinc-50 transition-colors font-medium">
          View All News
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </Section>

      {/* Newsletter Section */}
      <Section variant="full-width" className="py-24 bg-zinc-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-light text-zinc-900 mb-6">
            Stay <span className="font-medium text-[#2E6B4F]">Connected</span>
          </h2>
          <p className="text-zinc-600 text-lg mb-10 max-w-2xl mx-auto">
            Subscribe to our newsletter to receive the latest news, market insights, and updates from MEA Energy directly in your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email address"
              className="grow px-6 py-4 rounded-full border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-[#2E6B4F]/20 focus:border-[#2E6B4F] transition-all"
            />
            <button className="px-8 py-4 rounded-full bg-[#2E6B4F] text-white hover:bg-[#23533D] transition-colors font-medium whitespace-nowrap">
              Subscribe Now
            </button>
          </form>
        </div>
      </Section>
    </div>
  );
}
