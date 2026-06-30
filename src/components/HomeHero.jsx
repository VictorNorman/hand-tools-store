import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function HomeHero() {
  return (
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
  );
}
