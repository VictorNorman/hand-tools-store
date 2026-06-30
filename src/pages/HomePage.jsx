import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RotateCcw, Award, ChevronRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const featured = products.filter(p => p.badge === 'Best Seller' || p.badge === 'New').slice(0, 4);

const perks = [
  { icon: <ShieldCheck size={36} />, title: 'Lifetime Warranty', desc: 'Every tool backed by our no-questions guarantee.' },
  { icon: <Truck size={36} />, title: 'Free Shipping', desc: 'On all orders over $75. Fast 2-3 day delivery.' },
  { icon: <RotateCcw size={36} />, title: '60-Day Returns', desc: 'Not satisfied? Return for a full refund, no hassle.' },
  { icon: <Award size={36} />, title: 'Pro-Grade Quality', desc: 'Tools tested and approved by working professionals.' },
];

export default function HomePage() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">Trusted Since 1987</span>
          <h1>Tools Built for the <span className="accent">Toughest Jobs</span></h1>
          <p>Professional-grade hand tools engineered for tradespeople, contractors, and serious DIYers. Built to last a lifetime.</p>
          <div className="hero-btns">
            <Link to="/shop" className="btn btn-primary btn-lg">Shop All Tools <ChevronRight size={18} /></Link>
            <Link to="/about" className="btn btn-outline btn-lg">Our Story</Link>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=80"
            alt="Professional hand tools on a workbench"
          />
        </div>
      </section>

      {/* Perks Bar */}
      <section className="perks">
        {perks.map(p => (
          <div key={p.title} className="perk">
            <span className="perk-icon">{p.icon}</span>
            <div>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Category Grid */}
      <section className="section">
        <div className="section-header">
          <h2>Shop by Category</h2>
          <Link to="/shop" className="see-all">View All <ChevronRight size={16} /></Link>
        </div>
        <div className="category-grid">
          {[
            { cat: 'striking', label: 'Striking', img: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=400&q=80' },
            { cat: 'cutting', label: 'Cutting', img: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&q=80' },
            { cat: 'measuring', label: 'Measuring', img: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=400&q=80' },
            { cat: 'fastening', label: 'Fastening', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' },
            { cat: 'gripping', label: 'Gripping', img: 'https://images.unsplash.com/photo-1609205807107-2d84892cec59?w=400&q=80' },
          ].map(c => (
            <Link to={`/shop?cat=${c.cat}`} key={c.cat} className="category-card">
              <img src={c.img} alt={c.label} />
              <div className="category-label">{c.label}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="section section-alt">
        <div className="section-header">
          <h2>Featured Products</h2>
          <Link to="/shop" className="see-all">View All <ChevronRight size={16} /></Link>
        </div>
        <div className="product-grid">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Banner */}
      <section className="promo-banner">
        <div className="promo-content">
          <h2>IronClad Pro Membership</h2>
          <p>Join thousands of professionals. Get 15% off every order, early access to new tools, and priority support.</p>
          <Link to="/login" className="btn btn-white btn-lg">Join Today</Link>
        </div>
      </section>
    </div>
  );
}
