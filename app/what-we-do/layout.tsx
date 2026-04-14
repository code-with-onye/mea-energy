import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'What We Do — Our Energy Solutions',
  description:
    'Explore MEA Energy\'s core services: oil & gas storage infrastructure, optimised trading & logistics, fuel specialties, and gas solutions powering industries across Nigeria and West Africa.',
  keywords: [
    'oil and gas storage Nigeria',
    'energy trading West Africa',
    'fuel supply Nigeria',
    'LPG gas distribution',
    'petroleum products Africa',
    'energy infrastructure',
  ],
  alternates: {
    canonical: '/what-we-do',
  },
  openGraph: {
    title: 'What MEA Energy Does — Progressive Energy Solutions for Africa',
    description:
      'From oil & gas storage infrastructure to fuel and gas specialties — discover how MEA Energy powers industries across Nigeria and West Africa.',
    url: '/what-we-do',
  },
};

export default function WhatWeDoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
