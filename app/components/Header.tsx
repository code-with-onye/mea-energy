'use client';
// Force rebuild: resolving stale lucide-react module factory error

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Logo from './Logo';
import { navLinks } from '../data/navigation';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  const isLightPage = pathname.startsWith('/news-media/') && pathname !== '/news-media';
  const useLightHeader = isScrolled || isLightPage;

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Logo className="h-10 text-[#2E6B4F]" />
        </Link>

        {/* Desktop Links */}
        <div className={`hidden lg:flex items-center gap-8 text-sm font-medium ${useLightHeader ? 'text-zinc-900' : 'text-white/90'}`}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              className={`transition-colors ${
                pathname === link.path
                  ? useLightHeader ? 'text-[#2E6B4F] font-semibold' : 'text-white font-semibold'
                  : useLightHeader ? 'text-zinc-600 hover:text-[#2E6B4F]' : 'text-white/80 hover:text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          {/* <button className={`p-2 transition-colors rounded-full border ${
            useLightHeader
              ? 'text-zinc-600 border-zinc-200 hover:bg-zinc-100 hover:text-[#2E6B4F]'
              : 'text-white/90 border-white/20 hover:bg-white/10 hover:text-white'
          }`}>
            <Search className="w-4 h-4" />
          </button>
          <button className={`p-2 transition-colors rounded-full border ${
            useLightHeader
              ? 'text-zinc-600 border-zinc-200 hover:bg-zinc-100 hover:text-[#2E6B4F]'
              : 'text-white/90 border-white/20 hover:bg-white/10 hover:text-white'
          }`}>
            <Globe className="w-4 h-4" />
          </button> */}
          <Link href="/contact-us" className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium border transition-colors backdrop-blur-sm ${
            useLightHeader
              ? 'bg-[#2E6B4F] text-white border-[#2E6B4F] hover:bg-[#23533D]'
              : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
          }`}>
            Contact Us
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className={`lg:hidden p-2 ${useLightHeader ? 'text-zinc-900' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className={`lg:hidden absolute top-full left-0 w-full border-t py-6 px-6 flex flex-col gap-1 shadow-xl ${
          useLightHeader ? 'bg-white border-zinc-100' : 'bg-[#2E6B4F] border-white/10'
        }`}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              className={`py-3 text-base ${
                pathname === link.path
                  ? useLightHeader ? 'text-[#2E6B4F] font-semibold' : 'text-white font-semibold'
                  : useLightHeader ? 'text-zinc-600 hover:text-[#2E6B4F]' : 'text-white/80 hover:text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className={`h-px my-3 ${useLightHeader ? 'bg-zinc-200' : 'bg-white/10'}`} />
          {/* <div className="flex items-center gap-3">
            <button className={`p-2.5 transition-colors rounded-full border ${
              useLightHeader
                ? 'text-zinc-600 border-zinc-200 hover:bg-zinc-100'
                : 'text-white/90 border-white/20 hover:bg-white/10'
            }`}>
              <Search className="w-4 h-4" />
            </button>
            <button className={`p-2.5 transition-colors rounded-full border ${
              useLightHeader
                ? 'text-zinc-600 border-zinc-200 hover:bg-zinc-100'
                : 'text-white/90 border-white/20 hover:bg-white/10'
            }`}>
              <Globe className="w-4 h-4" />
            </button>
          </div> */}
          <Link
            href="/contact-us"
            className={`mt-2 flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium border transition-colors ${
              useLightHeader
                ? 'bg-[#2E6B4F] text-white border-[#2E6B4F] hover:bg-[#23533D]'
                : 'bg-white text-[#2E6B4F] border-white hover:bg-zinc-100'
            }`}
          >
            Contact Us
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </nav>
  );
}
