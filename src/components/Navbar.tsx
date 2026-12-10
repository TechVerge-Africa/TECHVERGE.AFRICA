'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from './Logo';
import { BrandBar } from './Brand';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Insights', href: '/insights' },
  { name: 'Contact Us', href: '/contact' },
];

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile drawer on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  // Close mobile drawer on ESC and lock background scroll while open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isMobileOpen]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Header: fixed at top across every viewport so it never moves on scroll */}
      <header className="fixed top-0 inset-x-0 z-[90] w-full bg-surface-1/95 backdrop-blur-sm border-b border-line font-heading tracking-[0.02em]">
      {/* Brand strip: blue, orange and green converging, as in the V mark */}
      <BrandBar className="h-1.5" />
      <div className="container-site relative">
        <div className="flex h-16 md:h-[72px] items-center justify-between">
          {/* Logo lock-up */}
          <Link href="/" className="rounded-button" aria-label="Techverge Africa Ltd - Home">
            <Logo size={28} priority />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main" className="hidden lg:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`group relative whitespace-nowrap px-2.5 lg:px-3.5 py-2 text-base lg:text-lg font-medium rounded-button transition-colors ${
                    active ? 'text-action-primary' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {link.name}
                  {/* Active: Verge Blue underline with an orange tip. Hover: Growth Green. */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-2.5 right-2.5 lg:left-3.5 lg:right-3.5 -bottom-[13px] md:-bottom-[17px] h-[3px] rounded-full transition-transform duration-200 ease-out ${
                      active
                        ? 'bg-brand-blue'
                        : 'bg-brand-green scale-x-0 group-hover:scale-x-100 origin-left'
                    }`}
                  />
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute right-2.5 lg:right-3.5 -bottom-[13px] md:-bottom-[17px] h-[3px] w-2 rounded-full bg-brand-orange"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Header CTA: blue button */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 whitespace-nowrap px-4 lg:px-5 py-2.5 rounded-button bg-action-primary text-white font-semibold text-base lg:text-lg hover:bg-action-hover transition-colors"
            >
              <span>Book a Consultation</span>
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden -mr-2.5 p-2.5 rounded-button text-ink hover:bg-surface-2 transition-colors"
            aria-label={isMobileOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? <X size={24} strokeWidth={1.75} /> : <Menu size={24} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      </header>

      {/* Spacer matching fixed header height (6px BrandBar + 64px/72px bar + 1px border) */}
      <div className="h-[71px] md:h-[79px] shrink-0" aria-hidden="true" />

      {/* Mobile Drawer Backdrop */}
      <div
        onClick={() => setIsMobileOpen(false)}
        aria-hidden="true"
        className={`fixed inset-x-0 bottom-0 top-[71px] md:top-[79px] z-[94] bg-ink/40 backdrop-blur-[2px] lg:hidden transition-opacity duration-300 ${
          isMobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Mobile Slide-In Drawer (highest nav z-index so no section interferes) */}
      <div
        aria-hidden={!isMobileOpen}
        className={`fixed top-[71px] md:top-[79px] right-0 bottom-0 w-full sm:max-w-sm z-[95] bg-surface-1 lg:hidden flex flex-col justify-between px-6 pt-4 pb-8 overflow-y-auto border-t sm:border-l border-line shadow-2xl transition-all duration-300 ease-out ${
          isMobileOpen
            ? 'translate-x-0 opacity-100 visible pointer-events-auto'
            : 'translate-x-full opacity-0 invisible pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileOpen(false)}
                tabIndex={isMobileOpen ? 0 : -1}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center justify-between py-4 border-b border-line font-heading text-2xl font-semibold transition-colors ${
                  active ? 'text-action-primary border-l-4 border-l-brand-blue pl-3' : 'text-ink hover:text-brand-green-deep'
                }`}
              >
                <span>{link.name}</span>
                <ArrowRight
                  size={20}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className={active ? 'text-brand-orange' : 'text-ink-muted'}
                />
              </Link>
            );
          })}
        </nav>

        <div className="pt-8 space-y-4">
          <Link
            href="/contact"
            onClick={() => setIsMobileOpen(false)}
            tabIndex={isMobileOpen ? 0 : -1}
            className="w-full flex items-center justify-center gap-2 min-h-12 py-3 rounded-button bg-action-primary text-white font-semibold text-base hover:bg-action-hover transition-colors"
          >
            <span>Book a Consultation</span>
            <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  );
}
