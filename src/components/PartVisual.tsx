import { useState } from 'react';
import { Wrench } from 'lucide-react';
import type { VisualSource } from '../data/catalog';

interface PartVisualProps {
  visual: VisualSource;
  alt: string;
  className?: string;
}

function TechnicalSchematic({ variant }: { variant: 'transmission' | 'cooling' | 'body' | 'accessories' }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#F1F4F8] overflow-hidden select-none">
      {/* Subtle blueprint drafting grid */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-40"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={`grid-${variant}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#CBD5E1" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${variant})`} />
      </svg>

      {variant === 'transmission' && (
        <svg viewBox="0 0 320 220" className="relative z-10 h-4/5 w-4/5" aria-hidden="true">
          <g fill="none" stroke="#0B1220" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            {/* Main clutch housing circle */}
            <circle cx="132" cy="112" r="68" fill="#E2E8F0" fillOpacity="0.6" />
            <circle cx="132" cy="112" r="48" stroke="#334155" strokeDasharray="5 4" />
            <circle cx="132" cy="112" r="22" fill="#FFFFFF" />
            <circle cx="132" cy="112" r="11" stroke="#EA580C" strokeWidth="2.6" />
            {/* Diaphragm fingers */}
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              return (
                <line
                  key={i}
                  x1={132 + Math.cos(angle) * 24}
                  y1={112 + Math.sin(angle) * 24}
                  x2={132 + Math.cos(angle) * 44}
                  y2={112 + Math.sin(angle) * 44}
                  stroke="#334155"
                  strokeWidth="1.8"
                />
              );
            })}
            {/* Bolt holes */}
            {Array.from({ length: 6 }).map((_, i) => {
              const angle = (i * 60 * Math.PI) / 180;
              return (
                <circle
                  key={i}
                  cx={132 + Math.cos(angle) * 58}
                  cy={112 + Math.sin(angle) * 58}
                  r="4"
                  fill="#0B1220"
                />
              );
            })}
            {/* Interlocking drive pinion gear */}
            <circle cx="236" cy="112" r="32" fill="#FFFFFF" stroke="#0B1220" />
            <circle cx="236" cy="112" r="14" stroke="#EA580C" strokeWidth="2.2" />
            {Array.from({ length: 10 }).map((_, i) => {
              const angle = (i * 36 * Math.PI) / 180;
              return (
                <line
                  key={i}
                  x1={236 + Math.cos(angle) * 32}
                  y1={112 + Math.sin(angle) * 32}
                  x2={236 + Math.cos(angle) * 39}
                  y2={112 + Math.sin(angle) * 39}
                  stroke="#0B1220"
                  strokeWidth="4"
                />
              );
            })}
            {/* Center axis */}
            <line x1="36" y1="112" x2="292" y2="112" stroke="#64748B" strokeWidth="1" strokeDasharray="6 4" />
          </g>
        </svg>
      )}

      {variant === 'cooling' && (
        <svg viewBox="0 0 320 220" className="relative z-10 h-4/5 w-4/5" aria-hidden="true">
          <g fill="none" stroke="#0B1220" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            {/* Radiator outer frame */}
            <rect x="64" y="42" width="192" height="136" rx="6" fill="#E2E8F0" fillOpacity="0.55" />
            {/* Side end tanks */}
            <rect x="64" y="42" width="24" height="136" rx="4" fill="#FFFFFF" />
            <rect x="232" y="42" width="24" height="136" rx="4" fill="#FFFFFF" />
            {/* Inlet / outlet ports */}
            <path d="M 88 54 L 88 28 L 116 28 L 116 42" stroke="#EA580C" strokeWidth="2.4" />
            <rect x="256" y="138" width="22" height="18" rx="2" fill="#FFFFFF" />
            <rect x="42" y="64" width="22" height="18" rx="2" fill="#FFFFFF" />
            {/* Core fins */}
            {Array.from({ length: 9 }).map((_, i) => (
              <line
                key={i}
                x1="92"
                y1={56 + i * 13.5}
                x2="228"
                y2={56 + i * 13.5}
                stroke="#334155"
                strokeWidth="1.8"
              />
            ))}
            {/* Fan ring silhouette */}
            <circle cx="160" cy="110" r="44" stroke="#0B1220" strokeWidth="2" fill="#FFFFFF" fillOpacity="0.82" />
            <circle cx="160" cy="110" r="10" fill="#0B1220" />
            {Array.from({ length: 5 }).map((_, i) => {
              const angle = (i * 72 - 90) * (Math.PI / 180);
              const cx = 160 + Math.cos(angle) * 24;
              const cy = 110 + Math.sin(angle) * 24;
              return <line key={i} x1="160" y1="110" x2={cx} y2={cy} stroke="#EA580C" strokeWidth="3.5" />;
            })}
            {/* Mount tabs */}
            <rect x="96" y="178" width="16" height="10" fill="#0B1220" />
            <rect x="208" y="178" width="16" height="10" fill="#0B1220" />
          </g>
        </svg>
      )}

      {variant === 'body' && (
        <svg viewBox="0 0 320 220" className="relative z-10 h-4/5 w-4/5" aria-hidden="true">
          <g fill="none" stroke="#0B1220" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            {/* Modern vehicle headlamp housing contour */}
            <path
              d="M 42 138 Q 52 72 134 62 L 266 56 Q 282 78 272 126 Q 252 154 166 156 L 60 156 Z"
              fill="#FFFFFF"
            />
            {/* Inner reflector sweep */}
            <path
              d="M 62 136 Q 74 86 144 78 L 248 74"
              stroke="#334155"
              strokeWidth="1.6"
              strokeDasharray="4 4"
            />
            {/* Bi-LED projector optics */}
            <circle cx="132" cy="112" r="24" fill="#E2E8F0" />
            <circle cx="132" cy="112" r="14" fill="#FFFFFF" stroke="#0B1220" />
            <circle cx="132" cy="112" r="5" fill="#EA580C" stroke="none" />
            <circle cx="198" cy="106" r="18" fill="#E2E8F0" />
            <circle cx="198" cy="106" r="9" fill="#FFFFFF" stroke="#0B1220" />
            {/* DRL signature blade */}
            <path d="M 62 142 L 246 138 L 262 114" stroke="#EA580C" strokeWidth="3.2" />
            {/* OE mounting brackets */}
            <rect x="86" y="156" width="22" height="12" rx="2" fill="#E2E8F0" />
            <rect x="206" y="150" width="22" height="12" rx="2" fill="#E2E8F0" />
            <rect x="148" y="48" width="20" height="11" rx="2" fill="#E2E8F0" />
          </g>
        </svg>
      )}

      {variant === 'accessories' && (
        <svg viewBox="0 0 320 220" className="relative z-10 h-4/5 w-4/5" aria-hidden="true">
          <g fill="none" stroke="#0B1220" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            {/* Curved beam wiper blade */}
            <path d="M 44 68 Q 160 40 276 68" stroke="#0B1220" strokeWidth="5" />
            <path d="M 46 76 Q 160 48 274 76" stroke="#EA580C" strokeWidth="2" />
            <rect x="148" y="46" width="24" height="14" rx="2" fill="#FFFFFF" />
            {/* Floor liner contour */}
            <path
              d="M 88 106 L 194 106 L 218 134 L 222 184 L 78 184 L 78 134 Z"
              fill="#FFFFFF"
            />
            {/* Liner traction ribs */}
            <line x1="100" y1="126" x2="184" y2="126" stroke="#334155" strokeWidth="1.6" />
            <line x1="100" y1="142" x2="202" y2="142" stroke="#334155" strokeWidth="1.6" />
            <line x1="100" y1="158" x2="202" y2="158" stroke="#334155" strokeWidth="1.6" />
            <line x1="100" y1="172" x2="202" y2="172" stroke="#334155" strokeWidth="1.6" />
            {/* Accessory bulb capsule */}
            <rect x="242" y="118" width="22" height="44" rx="11" fill="#E2E8F0" />
            <rect x="246" y="162" width="14" height="20" rx="2" fill="#0B1220" />
            <line x1="253" y1="130" x2="253" y2="148" stroke="#EA580C" strokeWidth="2.5" />
          </g>
        </svg>
      )}
    </div>
  );
}

export function PartVisual({ visual, alt, className = '' }: PartVisualProps) {
  const [failed, setFailed] = useState(false);

  if (visual.type === 'schematic') {
    return (
      <div className={`relative w-full overflow-hidden bg-[#F1F4F8] ${className}`}>
        <TechnicalSchematic variant={visual.variant} />
      </div>
    );
  }

  if (failed) {
    return (
      <div
        className={`flex w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F1F4F8] to-[#E2E8F0] text-slate-500 ${className}`}
      >
        <Wrench className="h-8 w-8 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
        <span className="px-4 text-center text-xs font-medium text-slate-600">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative w-full overflow-hidden bg-[#F1F4F8] ${className}`}>
      <img
        src={visual.src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}
