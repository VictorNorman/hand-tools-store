import { X } from 'lucide-react';
import type { Category } from '../types';

interface ShopSidebarProps {
  categories: Category[];
  activeCat: string;
  maxPrice: number;
  showFilters: boolean;
  onSetCategory: (cat: string) => void;
  onSetMaxPrice: (price: number) => void;
  onClearFilters: () => void;
  onClose: () => void;
}

export default function ShopSidebar({
  categories,
  activeCat,
  maxPrice,
  showFilters,
  onSetCategory,
  onSetMaxPrice,
  onClearFilters,
  onClose,
}: ShopSidebarProps) {
  return (
    <aside className={`shop-sidebar ${showFilters ? 'sidebar-open' : ''}`}>
      <div className="sidebar-header">
        <h3>Filters</h3>
        <button className="sidebar-close" onClick={onClose}>
          <X size={20} />
        </button>
      </div>

      <div className="filter-group">
        <h4>Category</h4>
        {categories.map(c => (
          <label key={c.id} className="filter-option">
            <input
              type="radio"
              name="category"
              checked={activeCat === c.id}
              onChange={() => onSetCategory(c.id)}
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
          onChange={e => onSetMaxPrice(Number(e.target.value))}
          className="price-range"
        />
        <div className="price-range-labels">
          <span>$10</span>
          <span>$200</span>
        </div>
      </div>

      <button className="btn btn-outline btn-sm" onClick={onClearFilters}>
        Clear Filters
      </button>
    </aside>
  );
}
