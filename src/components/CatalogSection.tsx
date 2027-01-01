import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MessageSquare,
  Search,
  SearchX,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  formatPrice,
  type AvailabilityStatus,
  type CategoryId,
  type ProductCategory,
  type ProductItem,
} from '../data/catalog';
import { PartVisual } from './PartVisual';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

interface CatalogSectionProps {
  categories: ProductCategory[];
  products: ProductItem[];
  totalCount: number;
  searchQuery: string;
  selectedCategory: CategoryId | 'all';
  sortBy: SortOption;
  onSearchChange: (value: string) => void;
  onCategoryChange: (category: CategoryId | 'all') => void;
  onSortChange: (sort: SortOption) => void;
  onResetFilters: () => void;
  onViewDetails: (product: ProductItem) => void;
  onInquireNow: (product: ProductItem) => void;
}

function AvailabilityIndicator({ status }: { status: AvailabilityStatus }) {
  if (status === 'In Stock') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        In Stock
      </span>
    );
  }
  if (status === 'Low Stock') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700">
        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        Low Stock
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
      <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      Order on Request
    </span>
  );
}

export function CatalogSection({
  categories,
  products,
  totalCount,
  searchQuery,
  selectedCategory,
  sortBy,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  onResetFilters,
  onViewDetails,
  onInquireNow,
}: CatalogSectionProps) {
  const hasActiveFilter = searchQuery.trim().length > 0 || selectedCategory !== 'all';

  return (
    <section id="products" className="border-t border-slate-200 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Demo Data Notice */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-orange-600">Parts Catalog</p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Browse Automotive Spare Parts
            </h2>
          </div>
          <p className="text-xs leading-relaxed text-slate-500 md:max-w-sm md:text-right">
            Demo catalog data: sample product details, part numbers, and reference prices are shown
            for display and inquiry testing. No online payments are processed here.
          </p>
        </div>

        {/* Search, Filter & Sort Toolbar */}
        <div className="mt-8 space-y-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-lg">
              <label htmlFor="catalog-search" className="sr-only">
                Filter products by name, part number, SKU, brand, or category
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by name, SKU, part number, brand, or category..."
                className="h-11 w-full rounded-md border border-slate-300 bg-white pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-orange-600 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden text-xs text-slate-500 tabular-nums sm:inline">
                Showing {products.length} of {totalCount} parts
              </span>
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <label htmlFor="catalog-sort" className="sr-only">
                  Sort products
                </label>
                <select
                  id="catalog-sort"
                  value={sortBy}
                  onChange={(e) => onSortChange(e.target.value as SortOption)}
                  className="h-11 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 transition-colors focus:border-orange-600 focus:outline-none cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>
            </div>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter catalog by category"
            className="flex items-center gap-2 overflow-x-auto pb-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => onCategoryChange('all')}
              className={`h-9 shrink-0 whitespace-nowrap rounded-md px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#0B1220] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(cat.id)}
                  className={`h-9 shrink-0 whitespace-nowrap rounded-md px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-orange-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Filter Status */}
        {hasActiveFilter && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 text-sm text-slate-600">
            <p className="tabular-nums">
              {products.length} {products.length === 1 ? 'result' : 'results'}
              {selectedCategory !== 'all' && (
                <span>
                  {' '}
                  in{' '}
                  <strong className="font-semibold text-slate-900">
                    {categories.find((c) => c.id === selectedCategory)?.name}
                  </strong>
                </span>
              )}
              {searchQuery.trim() && (
                <span>
                  {' '}
                  matching <strong className="font-semibold text-slate-900">"{searchQuery.trim()}"</strong>
                </span>
              )}
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="text-xs font-semibold text-orange-600 underline underline-offset-4 hover:text-orange-700 cursor-pointer"
            >
              Reset all filters
            </button>
          </div>
        )}

        {/* Product Grid or Empty State */}
        {products.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
            <SearchX className="h-10 w-10 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-4 font-display text-xl font-semibold text-slate-900">
              No matching spare parts found
            </h3>
            <p className="mt-2 max-w-md text-sm text-slate-600">
              We couldn't find any demo parts matching your search or selected category. Try a
              different keyword, vehicle brand, or part number.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-[#0B1220] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#162238] cursor-pointer"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => onViewDetails(product)}
                  aria-label={`View details for ${product.name}`}
                  className="block w-full cursor-pointer border-b border-slate-100 text-left focus:outline-none"
                >
                  <PartVisual
                    visual={product.visual}
                    alt={`${product.name} — ${product.categoryLabel}`}
                    className="aspect-[4/3]"
                  />
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>{product.categoryLabel}</span>
                    <AvailabilityIndicator status={product.availability} />
                  </div>

                  <h3 className="mt-2.5 font-display text-[17px] font-semibold leading-snug text-slate-900">
                    <button
                      type="button"
                      onClick={() => onViewDetails(product)}
                      className="cursor-pointer text-left transition-colors hover:text-orange-600"
                    >
                      {product.name}
                    </button>
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-slate-500 tabular-nums">
                    <span>SKU: {product.sku}</span>
                    <span aria-hidden="true">·</span>
                    <span>Part #: {product.partNumber}</span>
                  </div>

                  <p className="mt-2.5 text-sm text-slate-600">
                    <span className="font-medium text-slate-800">{product.brand}</span>
                    <span aria-hidden="true" className="mx-1.5 text-slate-400">
                      ·
                    </span>
                    <span className="line-clamp-1">{product.compatibleVehicles.join(', ')}</span>
                  </p>

                  {/* Price & Action Footer */}
                  <div className="mt-auto pt-5">
                    <div className="flex items-baseline justify-between border-t border-slate-100 pt-4">
                      <div>
                        <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                          {formatPrice(product.priceUsd)}
                        </p>
                        <p className="text-[11px] text-slate-400">Demo reference price</p>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onViewDetails(product)}
                        className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-md border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-900 hover:bg-slate-50 cursor-pointer"
                      >
                        View Details
                      </button>
                      <button
                        type="button"
                        onClick={() => onInquireNow(product)}
                        className="inline-flex h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-orange-600 px-3 text-xs font-semibold text-white transition-colors hover:bg-orange-500 cursor-pointer"
                      >
                        <MessageSquare className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        Inquire Now
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
