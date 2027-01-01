import { ArrowUpRight } from 'lucide-react';
import type { CategoryId, ProductCategory } from '../data/catalog';
import { PartVisual } from './PartVisual';

interface CategoriesSectionProps {
  categories: ProductCategory[];
  selectedCategory: CategoryId | 'all';
  productCounts: Record<CategoryId, number>;
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function CategoriesSection({
  categories,
  selectedCategory,
  productCounts,
  onSelectCategory,
}: CategoriesSectionProps) {
  return (
    <section id="categories" className="bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-orange-600">Product Categories</p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Shop Components by System
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Select a category to filter our catalog directly by vehicle assembly.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const isSelected = selectedCategory === category.id;
            const count = productCounts[category.id] ?? 0;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className={`group flex flex-col overflow-hidden rounded-lg border bg-white text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer ${
                  isSelected
                    ? 'border-orange-600 ring-1 ring-orange-600'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <PartVisual
                  visual={category.visual}
                  alt={category.name}
                  className="aspect-[16/10] border-b border-slate-100"
                />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-slate-900 transition-colors group-hover:text-orange-600">
                      {category.name}
                    </h3>
                    <ArrowUpRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange-600"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {category.description}
                  </p>
                  <p className="mt-4 font-mono text-xs text-slate-500 tabular-nums">
                    {count} sample {count === 1 ? 'listing' : 'listings'}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
