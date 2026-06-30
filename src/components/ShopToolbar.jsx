import { Search, SlidersHorizontal } from 'lucide-react';

export default function ShopToolbar({ query, sortBy, onSetQuery, onSetSortBy, onShowFilters }) {
  return (
    <div className="shop-toolbar">
      <div className="search-wrap">
        <Search size={18} className="search-icon" />
        <input
          type="text"
          placeholder="Search tools..."
          value={query}
          onChange={e => onSetQuery(e.target.value)}
          className="search-input"
        />
      </div>
      <div className="toolbar-right">
        <button className="btn btn-outline btn-sm filter-toggle" onClick={onShowFilters}>
          <SlidersHorizontal size={16} /> Filters
        </button>
        <select
          className="sort-select"
          value={sortBy}
          onChange={e => onSetSortBy(e.target.value)}
        >
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
          <option value="reviews">Most Reviewed</option>
        </select>
      </div>
    </div>
  );
}
