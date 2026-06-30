import { Link } from 'react-router-dom';
import { Star, ShoppingCart, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      {product.badge && (
        <span className={`product-badge ${product.badge === 'Out of Stock' ? 'badge-out' : product.badge === 'New' ? 'badge-new' : 'badge-hot'}`}>
          {product.badge}
        </span>
      )}
      <Link to={`/product/${product.id}`}>
        <div className="product-img-wrap">
          <img src={product.image} alt={product.name} className="product-img" />
        </div>
      </Link>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <Link to={`/product/${product.id}`}>
          <h3 className="product-name">{product.name}</h3>
        </Link>
        <p className="product-short-desc">{product.shortDesc}</p>
        <div className="product-rating">
          <span className="stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={13} fill={i < Math.round(product.rating) ? 'currentColor' : 'none'} />
            ))}
          </span>
          <span className="rating-val">{product.rating}</span>
          <span className="rating-count">({product.reviews})</span>
        </div>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          {product.inStock ? (
            <button className="btn btn-primary btn-sm" onClick={() => addToCart(product)}>
              <ShoppingCart size={15} />
              Add to Cart
            </button>
          ) : (
            <span className="out-of-stock"><AlertCircle size={14} /> Out of Stock</span>
          )}
        </div>
      </div>
    </div>
  );
}
