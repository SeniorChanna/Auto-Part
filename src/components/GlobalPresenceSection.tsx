import { MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG, STORE_LOCATIONS } from '../data/siteConfig';

export function GlobalPresenceSection() {
  const hq = STORE_LOCATIONS.find((s) => s.isHeadOffice) ?? STORE_LOCATIONS[0];

  return (
    <section id="global" className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-orange-600">Global Presence</p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Karachi Head Office &amp; Global Network
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Operating from {SITE_CONFIG.headOfficeCity} with {SITE_CONFIG.globalStoresLabel.toLowerCase()}.
            Additional branch details below are editable placeholders.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Stylized Vector World Map Graphic */}
          <div className="relative overflow-hidden rounded-lg border border-slate-200 bg-[#0B1220] p-5 sm:p-7 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 text-xs text-slate-400">
              <span>Head Office: {SITE_CONFIG.headOfficeShort}</span>
              <span className="font-mono text-orange-400 tabular-nums">
                {SITE_CONFIG.globalStoresLabel}
              </span>
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md bg-[#0E1729]">
              <svg
                viewBox="0 0 1000 500"
                className="h-full w-full"
                role="img"
                aria-label="World map graphic highlighting Head Office in Karachi, Pakistan and editable global store slots"
              >
                {/* Latitude / Longitude Hairline Grid */}
                <g stroke="#1E2C47" strokeWidth="1">
                  {[100, 200, 300, 400].map((y) => (
                    <line key={`lat-${y}`} x1="0" y1={y} x2="1000" y2={y} />
                  ))}
                  {[125, 250, 375, 500, 625, 750, 875].map((x) => (
                    <line key={`lon-${x}`} x1={x} y1="0" x2={x} y2="500" />
                  ))}
                </g>

                {/* Stylized Accurate-Proportion Continent Silhouettes */}
                <g fill="#1F2E4A" stroke="#2D4268" strokeWidth="1.2" strokeLinejoin="round">
                  {/* North America */}
                  <path d="M 85 92 L 155 68 L 248 76 L 298 118 L 274 166 L 246 184 L 222 222 L 198 238 L 178 212 L 154 202 L 122 162 L 90 128 Z" />
                  {/* Greenland */}
                  <path d="M 308 46 L 368 42 L 386 78 L 344 102 L 314 78 Z" />
                  {/* South America */}
                  <path d="M 232 252 L 296 266 L 336 312 L 318 372 L 284 428 L 256 456 L 242 404 L 236 346 L 214 294 Z" />
                  {/* Europe */}
                  <path d="M 454 96 L 522 82 L 568 100 L 578 144 L 542 158 L 512 162 L 472 168 L 444 148 L 448 122 Z" />
                  {/* Africa */}
                  <path d="M 448 184 L 522 178 L 572 206 L 594 260 L 574 334 L 538 394 L 496 388 L 474 328 L 448 282 L 434 226 Z" />
                  {/* Asia (including Arabian Peninsula & South Asia) */}
                  <path d="M 564 96 L 672 78 L 812 94 L 882 142 L 856 184 L 814 198 L 796 238 L 762 246 L 738 220 L 716 218 L 692 252 L 664 218 L 636 226 L 614 202 L 578 214 L 568 176 L 552 146 Z" />
                  {/* Japan / SE Asia Islands */}
                  <path d="M 852 198 L 872 188 L 876 214 L 856 222 Z" />
                  <path d="M 744 262 L 798 268 L 812 288 L 758 284 Z" />
                  {/* Australia */}
                  <path d="M 762 328 L 844 320 L 888 358 L 866 408 L 796 414 L 762 378 Z" />
                </g>

                {/* Network Connection Arcs from Karachi HQ */}
                {STORE_LOCATIONS.filter((s) => !s.isHeadOffice).map((branch) => {
                  const x1 = hq.mapX * 10;
                  const y1 = hq.mapY * 5;
                  const x2 = branch.mapX * 10;
                  const y2 = branch.mapY * 5;
                  const cx = (x1 + x2) / 2;
                  const cy = Math.min(y1, y2) - 42;
                  return (
                    <path
                      key={branch.id}
                      d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
                      fill="none"
                      stroke="#F97316"
                      strokeWidth="1.8"
                      strokeDasharray="5 5"
                      strokeOpacity="0.7"
                    />
                  );
                })}

                {/* Store Markers */}
                {STORE_LOCATIONS.map((loc) => {
                  const x = loc.mapX * 10;
                  const y = loc.mapY * 5;
                  return (
                    <g key={loc.id}>
                      {loc.isHeadOffice ? (
                        <>
                          <circle cx={x} cy={y} r="15" fill="#EA580C" fillOpacity="0.22" />
                          <circle cx={x} cy={y} r="7" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2.2" />
                          <text
                            x={x}
                            y={y - 20}
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize="13"
                            fontWeight="600"
                            fontFamily="Plus Jakarta Sans, sans-serif"
                          >
                            Karachi (HQ)
                          </text>
                        </>
                      ) : (
                        <>
                          <circle cx={x} cy={y} r="10" fill="#94A3B8" fillOpacity="0.2" />
                          <circle cx={x} cy={y} r="5" fill="#CBD5E1" stroke="#0B1220" strokeWidth="1.8" />
                        </>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-orange-600" aria-hidden="true" />
                Head Office — Karachi, Pakistan
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-slate-300" aria-hidden="true" />
                Editable Branch Slot (Coordinates &amp; Details Configurable)
              </span>
            </div>
          </div>

          {/* Store Directory List */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {STORE_LOCATIONS.map((location) => (
              <div
                key={location.id}
                className={`flex flex-1 flex-col justify-between rounded-lg border p-5 ${
                  location.isHeadOffice
                    ? 'border-[#0B1220] bg-white shadow-sm'
                    : 'border-dashed border-slate-300 bg-white/80'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <p
                      className={`text-xs font-semibold ${
                        location.isHeadOffice ? 'text-orange-600' : 'text-slate-500'
                      }`}
                    >
                      {location.label}
                    </p>
                    <span className="text-xs text-slate-500">{location.status}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-slate-900">
                    {location.region}
                  </h3>
                  <div className="mt-3 space-y-1.5 text-sm text-slate-600">
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      <span>{location.address}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      <span className="tabular-nums">{location.phone}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
