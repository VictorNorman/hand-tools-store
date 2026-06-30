import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';
import { products } from '../data/products';

const featured = products.filter(p => p.badge === 'Best Seller' || p.badge === 'New').slice(0, 4);

export default function HomeFeatured() {
  return (
    <section className="section section-alt">
      <div className="section-header">
        <h2>Featured Products</h2>
        <Link to="/shop" className="see-all">View All <ChevronRight size={16} /></Link>
      </div>
      <div className="product-grid">
        {featured.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
