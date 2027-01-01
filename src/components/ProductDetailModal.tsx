import { useEffect } from 'react';
import { AlertCircle, CheckCircle2, Clock, MessageCircle, MessageSquare, X } from 'lucide-react';
import { formatPrice, type ProductItem } from '../data/catalog';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { PartVisual } from './PartVisual';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onInquire: (product: ProductItem) => void;
}

export function ProductDetailModal({ product, onClose, onInquire }: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.businessName}, I am inquiring about ${product.name} (SKU: ${product.sku}, Part #: ${product.partNumber}).`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070B14]/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Image Left */}
          <div className="border-b border-slate-200 bg-[#F1F4F8] md:col-span-6 md:border-b-0 md:border-r">
            <PartVisual
              visual={product.visual}
              alt={product.name}
              className="aspect-[4/3] h-full md:aspect-auto"
            />
          </div>

          {/* Contiguous Details & Inquiry Module Right */}
          <div className="flex flex-col p-6 sm:p-8 md:col-span-6">
            <p className="text-xs font-medium text-orange-600">{product.categoryLabel}</p>
            <h2
              id="modal-product-title"
              className="mt-1.5 pr-8 font-display text-2xl font-bold leading-snug text-slate-900"
            >
              {product.name}
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-500 tabular-nums">
              <span>SKU: {product.sku}</span>
              <span aria-hidden="true">·</span>
              <span>Part #: {product.partNumber}</span>
            </div>

            <div className="mt-5 flex items-center justify-between border-y border-slate-200 py-4">
              <div>
                <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                  {formatPrice(product.priceUsd)}
                </p>
                <p className="text-xs text-slate-500">Demo reference price</p>
              </div>
              <div>
                {product.availability === 'In Stock' && (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    In Stock
                  </span>
                )}
                {product.availability === 'Low Stock' && (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-700">
                    <AlertCircle className="h-4 w-4" aria-hidden="true" />
                    Low Stock
                  </span>
                )}
                {product.availability === 'Order on Request' && (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    Order on Request
                  </span>
                )}
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">{product.shortDescription}</p>

            {/* Compatible Vehicles */}
            <div className="mt-5">
              <h3 className="text-xs font-semibold text-slate-900">
                Compatible Brand &amp; Vehicles
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                <strong className="font-medium text-slate-800">{product.brand}</strong>
                <span aria-hidden="true" className="mx-1.5 text-slate-400">
                  ·
                </span>
                {product.compatibleVehicles.join(', ')}
              </p>
            </div>

            {/* Specifications Table */}
            <div className="mt-5">
              <h3 className="text-xs font-semibold text-slate-900">Key Specifications</h3>
              <dl className="mt-2 divide-y divide-slate-100 border-t border-slate-200 text-sm">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between gap-4 py-2">
                    <dt className="text-slate-500">{spec.label}</dt>
                    <dd className="text-right font-medium text-slate-800 tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Inquiry Actions */}
            <div className="mt-auto flex flex-col gap-2.5 pt-6">
              <button
                type="button"
                onClick={() => onInquire(product)}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-orange-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-500 cursor-pointer"
              >
                <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                Inquire About This Part
              </button>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#16A34A] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Ask on WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
