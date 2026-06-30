import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { ProductCategory } from '../types';

interface CategoryTile {
  cat: ProductCategory;
  label: string;
  img: string;
}

const categories: CategoryTile[] = [
  { cat: 'striking', label: 'Striking', img: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=400&q=80' },
  { cat: 'cutting', label: 'Cutting', img: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&q=80' },
  { cat: 'measuring', label: 'Measuring', img: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=400&q=80' },
  { cat: 'fastening', label: 'Fastening', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' },
  { cat: 'gripping', label: 'Gripping', img: 'https://images.unsplash.com/photo-1609205807107-2d84892cec59?w=400&q=80' },
];

export default function HomeCategoryGrid() {
  return (
    <section className="section">
      <div className="section-header">
        <h2>Shop by Category</h2>
        <Link to="/shop" className="see-all">View All <ChevronRight size={16} /></Link>
      </div>
      <div className="category-grid">
        {categories.map(c => (
          <Link to={`/shop?cat=${c.cat}`} key={c.cat} className="category-card">
            <img src={c.img} alt={c.label} />
            <div className="category-label">{c.label}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
