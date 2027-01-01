import type { CategoryId, ProductCategory } from '../data/catalog';
import { SITE_CONFIG } from '../data/siteConfig';

interface FooterProps {
  categories: ProductCategory[];
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function Footer({ categories, onSelectCategory }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#070B14] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-2.5 text-white">
              <svg
                viewBox="0 0 32 32"
                className="h-7 w-7 shrink-0"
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
              <span className="font-display text-lg font-bold tracking-tight">
                {SITE_CONFIG.businessName}
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Trusted automotive spare parts supplier and retailer since{' '}
              {SITE_CONFIG.establishedYear}. Head Office in {SITE_CONFIG.headOfficeCity} with{' '}
              {SITE_CONFIG.globalStoresLabel.toLowerCase()}.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-slate-400">
              {SITE_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="transition-colors hover:text-orange-400"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#home" className="text-slate-400 transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#products" className="text-slate-400 transition-colors hover:text-white">
                  Products
                </a>
              </li>
              <li>
                <a href="#categories" className="text-slate-400 transition-colors hover:text-white">
                  Categories
                </a>
              </li>
              <li>
                <a href="#about" className="text-slate-400 transition-colors hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#global" className="text-slate-400 transition-colors hover:text-white">
                  Global Presence
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 transition-colors hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Product Categories</h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="cursor-pointer text-left text-slate-400 transition-colors hover:text-white"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Contact</h3>
            <address className="mt-4 space-y-2.5 text-sm not-italic text-slate-400">
              <p className="text-slate-200">{SITE_CONFIG.headOfficeCity}</p>
              <p>{SITE_CONFIG.contact.address}</p>
              <p>Phone: {SITE_CONFIG.contact.phone}</p>
              <p>WhatsApp: {SITE_CONFIG.contact.whatsapp}</p>
              <p>Email: {SITE_CONFIG.contact.email}</p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {SITE_CONFIG.establishedYear}–{new Date().getFullYear()} {SITE_CONFIG.businessName}
            . All rights reserved.
          </p>
          <p>Product catalog prices and availability are illustrative demo data.</p>
        </div>
      </div>
    </footer>
  );
}
