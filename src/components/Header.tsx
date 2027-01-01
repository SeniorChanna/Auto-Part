import { useState, type FormEvent } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: (value: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Categories', href: '#categories' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ searchQuery, onSearchChange, onSearchSubmit }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit(searchQuery);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B1220]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Logo & Name */}
        <a
          href="#home"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-white transition-opacity hover:opacity-90"
        >
          <svg
            viewBox="0 0 32 32"
            className="h-8 w-8 shrink-0"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="32" height="32" rx="6" fill="#EA580C" />
            <circle cx="16" cy="16" r="8" fill="none" stroke="#FFFFFF" strokeWidth="2.4" />
            <circle cx="16" cy="16" r="2.8" fill="#FFFFFF" />
            <path
              d="M16 4v4M16 24v4M4 16h4M24 16h4M7.5 7.5l2.8 2.8M21.7 21.7l2.8 2.8M24.5 7.5l-2.8 2.8M10.3 21.7l-2.8 2.8"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            {SITE_CONFIG.businessName}
          </span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Search + Contact CTA */}
        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <form onSubmit={handleSubmit} role="search" className="relative">
            <label htmlFor="header-search" className="sr-only">
              Search spare parts
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="header-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search part or SKU..."
              className="h-9 w-48 rounded-md border border-white/15 bg-white/5 pl-9 pr-3 text-sm text-white placeholder:text-slate-400 transition-colors focus:border-orange-500 focus:bg-[#10192B] focus:outline-none lg:w-56"
            />
          </form>
          <a
            href="#contact"
            className="inline-flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-orange-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-orange-500"
          >
            Contact Us
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/15 text-slate-200 transition-colors hover:bg-white/10 md:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-nav" className="border-t border-white/10 bg-[#0B1220] px-4 pb-5 pt-3 md:hidden">
          <form onSubmit={handleSubmit} role="search" className="relative mb-4">
            <label htmlFor="mobile-search" className="sr-only">
              Search spare parts
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="mobile-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search name, brand, or part number..."
              className="h-11 w-full rounded-md border border-white/15 bg-white/5 pl-9 pr-3 text-sm text-white placeholder:text-slate-400 focus:border-orange-500 focus:bg-[#10192B] focus:outline-none"
            />
          </form>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-11 items-center rounded-md px-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-3 flex h-11 w-full items-center justify-center rounded-md bg-orange-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-orange-500"
          >
            Contact Us
          </a>
        </div>
      )}
    </header>
  );
}
