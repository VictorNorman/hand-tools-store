import ProductCard from './ProductCard';
import ShopToolbar from './ShopToolbar';

export default function ShopMain({
  filtered,
  query,
  sortBy,
  onSetQuery,
  onSetSortBy,
  onShowFilters,
  onClearFilters,
}) {
  return (
    <main className="shop-main">
      <ShopToolbar
        query={query}
        sortBy={sortBy}
        onSetQuery={onSetQuery}
        onSetSortBy={onSetSortBy}
        onShowFilters={onShowFilters}
      />

      <p className="results-count">
        {filtered.length} product{filtered.length !== 1 ? 's' : ''}
      </p>

      {filtered.length > 0 ? (
        <div className="product-grid">
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No products match your filters.</p>
          <button className="btn btn-primary" onClick={onClearFilters}>
            Clear Filters
          </button>
        </div>
      )}
    </main>
  );
}
