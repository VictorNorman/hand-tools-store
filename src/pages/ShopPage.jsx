import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [maxPrice, setMaxPrice] = useState(200);
  const [showFilters, setShowFilters] = useState(false);

  const activeCat = searchParams.get('cat') || 'all';

  function setCategory(cat) {
    setSearchParams(cat === 'all' ? {} : { cat });
  }

  function clearFilters() {
    setQuery('');
    setSortBy('default');
    setMaxPrice(200);
    setCategory('all');
  }

  let filtered = products.filter(p => {
    const matchCat = activeCat === 'all' || p.category === activeCat;
    const matchQuery = query === '' || p.name.toLowerCase().includes(query.toLowerCase()) || p.shortDesc.toLowerCase().includes(query.toLowerCase());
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
        {/* Sidebar */}
        <aside className={`shop-sidebar ${showFilters ? 'sidebar-open' : ''}`}>
          <div className="sidebar-header">
            <h3>Filters</h3>
            <button className="sidebar-close" onClick={() => setShowFilters(false)}><X size={20} /></button>
          </div>

          <div className="filter-group">
            <h4>Category</h4>
            {categories.map(c => (
              <label key={c.id} className="filter-option">
                <input
                  type="radio"
                  name="category"
                  checked={activeCat === c.id}
                  onChange={() => setCategory(c.id)}
                />
                {c.name}
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h4>Max Price: ${maxPrice}</h4>
            <input
              type="range"
              min={10}
              max={200}
              step={5}
              value={maxPrice}
              onChange={e => setMaxPrice(Number(e.target.value))}
              className="price-range"
            />
            <div className="price-range-labels"><span>$10</span><span>$200</span></div>
          </div>

          <button className="btn btn-outline btn-sm" onClick={clearFilters}>
            Clear Filters
          </button>
        </aside>

        {/* Main */}
        <main className="shop-main">
          <div className="shop-toolbar">
            <div className="search-wrap">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Search tools..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="search-input"
              />
            </div>
            <div className="toolbar-right">
              <button className="btn btn-outline btn-sm filter-toggle" onClick={() => setShowFilters(true)}>
                <SlidersHorizontal size={16} /> Filters
              </button>
              <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="default">Sort: Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="reviews">Most Reviewed</option>
              </select>
            </div>
          </div>

          <p className="results-count">{filtered.length} product{filtered.length !== 1 ? 's' : ''}</p>

          {filtered.length > 0 ? (
            <div className="product-grid">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="empty-state">
              <p>No products match your filters.</p>
              <button className="btn btn-primary" onClick={clearFilters}>
                Clear Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
