import { useState, type FormEvent } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/catalog';
import { SITE_CONFIG } from '../data/siteConfig';

interface HeroProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: (value: string) => void;
  onBrowseProducts: () => void;
  totalCategories: number;
}

export function Hero({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onBrowseProducts,
  totalCategories,
}: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit(searchQuery);
  };

  return (
    <section id="home" className="relative bg-[#070B14] text-white">
      <div className="relative overflow-hidden">
        {/* Background photography with resilient fallback */}
        {!imgFailed && (
          <img
            src={HERO_IMAGE_PATH}
            alt="Precision automotive engine block, brake rotor, alternator, and transmission gears"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-right opacity-75"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#070B14] via-[#0B1220]/90 to-[#0B1220]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-[#070B14]/35"
        />

        {/* Main Hero Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-medium tracking-wide text-orange-400">
              Established {SITE_CONFIG.establishedYear}
              <span aria-hidden="true" className="mx-2 text-slate-500">
                ·
              </span>
              Head Office: {SITE_CONFIG.headOfficeCity}
            </p>

            <h1 className="text-balance font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white">
              Your Trusted Automotive Spare Parts Partner Since 2006
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Quality auto components, reliable service, and global availability.
            </p>

            {/* Primary Search Form */}
            <form onSubmit={handleSubmit} role="search" className="mt-8">
              <label htmlFor="hero-search" className="sr-only">
                Search by product name, brand, or part number
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="hero-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by product name, brand, or part number..."
                    className="h-13 w-full rounded-md border border-white/20 bg-[#0B1220]/90 pl-11 pr-4 text-sm text-white placeholder:text-slate-400 backdrop-blur-sm transition-colors focus:border-orange-500 focus:bg-[#10192B] focus:outline-none sm:text-[15px]"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-13 shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-orange-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-500 cursor-pointer"
                >
                  Search Parts
                </button>
              </div>
            </form>

            {/* Secondary Action */}
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onBrowseProducts}
                className="group inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-orange-400 hover:decoration-orange-400 cursor-pointer"
              >
                Browse Products
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <a
                href="#contact"
                className="whitespace-nowrap text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                Request Bulk Inquiry
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Key Business Strip */}
      <div className="border-y border-white/10 bg-[#0B1220]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="py-6 pr-4 sm:px-6 lg:pl-0">
            <p className="font-mono text-2xl font-semibold text-white tabular-nums">
              {SITE_CONFIG.establishedYear}
            </p>
            <p className="mt-1 text-xs text-slate-400">Year Established</p>
          </div>
          <div className="py-6 pl-4 sm:px-6">
            <p className="font-display text-xl font-semibold text-white sm:text-2xl">Karachi (KHI)</p>
            <p className="mt-1 text-xs text-slate-400">Head Office, Pakistan</p>
          </div>
          <div className="border-t border-white/10 py-6 pr-4 sm:px-6 lg:border-t-0">
            <p className="font-mono text-2xl font-semibold text-white tabular-nums">3+</p>
            <p className="mt-1 text-xs text-slate-400">Stores Worldwide</p>
          </div>
          <div className="border-t border-white/10 py-6 pl-4 sm:px-6 lg:border-t-0 lg:pr-0">
            <p className="font-mono text-2xl font-semibold text-white tabular-nums">
              {totalCategories}
            </p>
            <p className="mt-1 text-xs text-slate-400">Core Part Categories</p>
          </div>
        </div>
      </div>
    </section>
  );
}
