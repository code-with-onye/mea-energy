'use client';

import { MapPin, Mail, Phone, Send } from 'lucide-react';
import Image from 'next/image';
import Section from '../components/Section';
import { contactHero, contactInfoCards, subjectOptions } from '../data/contact-us';

const iconMap = {
  MapPin,
  Mail,
  Phone,
} as const;

export default function ContactUs() {
  return (
    <div>
      {/* Hero Section */}
      <Section variant="hero">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src={contactHero.backgroundImage}
            alt="Office Contact"
            fill
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-wider mb-4 font-medium text-white/80">{contactHero.label}</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight mb-8">
              {contactHero.heading} <span className="font-medium text-white">{contactHero.headingBold}</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-light max-w-2xl">
              {contactHero.description}
            </p>
          </div>
        </div>
      </Section>

      {/* Contact Info & Form Section */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Contact Information Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-light text-zinc-900 leading-tight mb-4">
                Get in <span className="font-medium text-[#2E6B4F]">Touch</span>
              </h2>
              <p className="text-zinc-600 font-light">
                Reach out to us through any of the following channels. We aim to respond to all inquiries within 24 hours.
              </p>
            </div>

            {contactInfoCards.map((card, index) => {
              const Icon = iconMap[card.iconName];
              return (
                <div key={index} className="bg-zinc-50 rounded-4xl p-8 group hover:bg-[#2E6B4F] transition-colors duration-500">
                  <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
                    <Icon className="w-6 h-6 text-[#2E6B4F] group-hover:text-white" />
                  </div>
                  <h3 className="text-xl font-medium text-zinc-900 group-hover:text-white mb-2 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-zinc-600 group-hover:text-white/70 leading-relaxed transition-colors">
                    {card.line1}<br />
                    {card.line2}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-zinc-200 rounded-[2.5rem] p-8 md:p-12 shadow-sm">
              <h3 className="text-2xl font-medium text-zinc-900 mb-8">Send us a Message</h3>
              <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="firstName" className="text-sm font-medium text-zinc-700">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      className="px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-[#2E6B4F]/20 focus:border-[#2E6B4F] outline-none transition-all"
                      placeholder="John"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="lastName" className="text-sm font-medium text-zinc-700">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      className="px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-[#2E6B4F]/20 focus:border-[#2E6B4F] outline-none transition-all"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-zinc-700">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    className="px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-[#2E6B4F]/20 focus:border-[#2E6B4F] outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="text-sm font-medium text-zinc-700">Subject</label>
                  <select
                    id="subject"
                    className="px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-[#2E6B4F]/20 focus:border-[#2E6B4F] outline-none transition-all appearance-none"
                  >
                    {subjectOptions.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-sm font-medium text-zinc-700">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    className="px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:ring-2 focus:ring-[#2E6B4F]/20 focus:border-[#2E6B4F] outline-none transition-all resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <button className="mt-4 flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#2E6B4F] text-white hover:bg-[#23533D] transition-colors text-sm font-medium group">
                  Send Message
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>

        </div>
      </Section>
    </div>
  );
}
