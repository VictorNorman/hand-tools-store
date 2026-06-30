import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/products';
import ShopSidebar from '../components/ShopSidebar';
import ShopMain from '../components/ShopMain';
import type { SortBy } from '../types';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortBy>('default');
  const [maxPrice, setMaxPrice] = useState(200);
  const [showFilters, setShowFilters] = useState(false);

  const activeCat = searchParams.get('cat') ?? 'all';

  function setCategory(cat: string): void {
    setSearchParams(cat === 'all' ? {} : { cat });
  }

  function clearFilters(): void {
    setQuery('');
    setSortBy('default');
    setMaxPrice(200);
    setCategory('all');
  }

  let filtered = products.filter(p => {
    const matchCat = activeCat === 'all' || p.category === activeCat;
    const matchQuery =
      query === '' ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.shortDesc.toLowerCase().includes(query.toLowerCase());
    const matchPrice = p.price <= maxPrice;
    return matchCat && matchQuery && matchPrice;
  });

  if (sortBy === 'price-asc') {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'reviews') {
    filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);
  }

  return (
    <div className="shop-page">
      <div className="shop-hero">
        <h1>Hand Tool Shop</h1>
        <p>Browse our full catalog of professional-grade hand tools.</p>
      </div>

      <div className="shop-layout">
        <ShopSidebar
          categories={categories}
          activeCat={activeCat}
          maxPrice={maxPrice}
          showFilters={showFilters}
          onSetCategory={setCategory}
          onSetMaxPrice={setMaxPrice}
          onClearFilters={clearFilters}
          onClose={() => setShowFilters(false)}
        />
        <ShopMain
          filtered={filtered}
          query={query}
          sortBy={sortBy}
          onSetQuery={setQuery}
          onSetSortBy={setSortBy}
          onShowFilters={() => setShowFilters(true)}
          onClearFilters={clearFilters}
        />
      </div>
    </div>
  );
}
