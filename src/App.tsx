import { useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CatalogSection, type SortOption } from './components/CatalogSection';
import { CategoriesSection } from './components/CategoriesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GlobalPresenceSection } from './components/GlobalPresenceSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductDetailModal } from './components/ProductDetailModal';
import {
  PRODUCT_CATEGORIES,
  SAMPLE_PRODUCTS,
  type CategoryId,
  type ProductItem,
} from './data/catalog';

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [inquiryProduct, setInquiryProduct] = useState<ProductItem | null>(null);

  const productCounts = useMemo(() => {
    const counts = {} as Record<CategoryId, number>;
    for (const cat of PRODUCT_CATEGORIES) {
      counts[cat.id] = 0;
    }
    for (const item of SAMPLE_PRODUCTS) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = SAMPLE_PRODUCTS.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.name,
        item.partNumber,
        item.sku,
        item.brand,
        item.categoryLabel,
        item.shortDescription,
        ...item.compatibleVehicles,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.priceUsd - b.priceUsd);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.priceUsd - a.priceUsd);
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
        break;
    }
    return sorted;
  }, [searchQuery, selectedCategory, sortBy]);

  const handleSearchSubmit = (value: string) => {
    setSearchQuery(value);
    scrollToSection('products');
  };

  const handleSelectCategory = (categoryId: CategoryId) => {
    setSelectedCategory(categoryId);
    scrollToSection('products');
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortBy('featured');
  };

  const handleInquireNow = (product: ProductItem) => {
    setActiveProduct(null);
    setInquiryProduct(product);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
      />

      <main>
        <Hero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          onBrowseProducts={() => scrollToSection('products')}
          totalCategories={PRODUCT_CATEGORIES.length}
        />

        <CategoriesSection
          categories={PRODUCT_CATEGORIES}
          selectedCategory={selectedCategory}
          productCounts={productCounts}
          onSelectCategory={handleSelectCategory}
        />

        <CatalogSection
          categories={PRODUCT_CATEGORIES}
          products={filteredProducts}
          totalCount={SAMPLE_PRODUCTS.length}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          sortBy={sortBy}
          onSearchChange={setSearchQuery}
          onCategoryChange={setSelectedCategory}
          onSortChange={setSortBy}
          onResetFilters={handleResetFilters}
          onViewDetails={setActiveProduct}
          onInquireNow={handleInquireNow}
        />

        <AboutSection />

        <GlobalPresenceSection />

        <ContactSection
          inquiryProduct={inquiryProduct}
          onClearInquiryProduct={() => setInquiryProduct(null)}
        />
      </main>

      <Footer categories={PRODUCT_CATEGORIES} onSelectCategory={handleSelectCategory} />

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onInquire={handleInquireNow}
      />
    </div>
  );
}
