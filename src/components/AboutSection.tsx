import { Award, Globe2, Headphones, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

const PILLARS = [
  {
    number: '01',
    title: 'Experience',
    description:
      'Supplying automotive workshops, retailers, and vehicle owners continuously since 2006 with deep component knowledge and reliable sourcing.',
    icon: Award,
  },
  {
    number: '02',
    title: 'Quality',
    description:
      'Focused on dependable replacement components chosen for consistent fitment, durability, and everyday driving safety across major vehicle brands.',
    icon: ShieldCheck,
  },
  {
    number: '03',
    title: 'Customer Service',
    description:
      'Straightforward part verification, transparent quotations, and responsive inquiry support by phone, WhatsApp, and direct message.',
    icon: Headphones,
  },
  {
    number: '04',
    title: 'International Reach',
    description:
      'Anchored by our Head Office in Karachi, Pakistan and supported by a growing global network of 3+ stores serving regional and international demand.',
    icon: Globe2,
  },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-[#0B1220] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-orange-400">About Us</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Driven by Trust Since 2006
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              {SITE_CONFIG.businessName} began operating in {SITE_CONFIG.establishedYear} as a
              dedicated automotive spare parts supplier and retailer. From our Head Office in{' '}
              {SITE_CONFIG.headOfficeCity}, we have built lasting relationships with mechanics,
              fleet operators, dealers, and everyday drivers.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Today, our operations span {SITE_CONFIG.globalStoresLabel.toLowerCase()}, connecting
              customers to essential engine, braking, suspension, electrical, cooling, transmission,
              body, filter, and accessory components through honest pricing and attentive service.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-6">
              <div>
                <p className="font-mono text-3xl font-semibold text-white tabular-nums">
                  {SITE_CONFIG.establishedYear}
                </p>
                <p className="mt-1 text-xs text-slate-400">Established in Karachi</p>
              </div>
              <div>
                <p className="font-mono text-3xl font-semibold text-white tabular-nums">3+</p>
                <p className="mt-1 text-xs text-slate-400">Global Store Network</p>
              </div>
            </div>
          </div>

          {/* Right 4 Pillars */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.number}
                  className="flex flex-col rounded-lg border border-white/10 bg-[#10192B] p-6 transition-colors hover:border-white/20"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-orange-400 tabular-nums">
                      {pillar.number}.
                    </span>
                    <Icon className="h-5 w-5 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
