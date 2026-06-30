import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, ChevronRight, AlertCircle, Check, ArrowLeft } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find(p => p.id === Number(id));
  if (!product) {
    return (
      <div className="not-found">
        <h2>Product not found.</h2>
        <Link to="/shop" className="btn btn-primary">Back to Shop</Link>
      </div>
    );
  }

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  function handleAddToCart() {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="product-detail">
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={14} />
        <Link to="/shop">Shop</Link>
        <ChevronRight size={14} />
        <Link to={`/shop?cat=${product.category}`} className="capitalize">{product.category}</Link>
        <ChevronRight size={14} />
        <span>{product.name}</span>
      </div>

      <button className="back-link" onClick={() => navigate(-1)}><ArrowLeft size={16} /> Back</button>

      <div className="detail-grid">
        <div className="detail-image-col">
          <div className="detail-img-wrap">
            <img src={product.image} alt={product.name} />
          </div>
        </div>

        <div className="detail-info-col">
          {product.badge && (
            <span className={`product-badge ${product.badge === 'Out of Stock' ? 'badge-out' : product.badge === 'New' ? 'badge-new' : 'badge-hot'}`}>
              {product.badge}
            </span>
          )}
          <h1 className="detail-name">{product.name}</h1>
          <div className="detail-rating">
            <span className="stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill={i < Math.round(product.rating) ? 'currentColor' : 'none'} />
              ))}
            </span>
            <span>{product.rating}</span>
            <span className="rating-count">({product.reviews} reviews)</span>
          </div>

          <p className="detail-price">${product.price.toFixed(2)}</p>
          <p className="detail-desc">{product.description}</p>

          {product.inStock ? (
            <div className="detail-buy">
              <div className="qty-control">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}>-</button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => q + 1)}>+</button>
              </div>
              <button
                className={`btn btn-lg ${added ? 'btn-success' : 'btn-primary'}`}
                onClick={handleAddToCart}
              >
                {added ? <><Check size={18} /> Added!</> : <><ShoppingCart size={18} /> Add to Cart</>}
              </button>
            </div>
          ) : (
            <div className="out-of-stock-msg"><AlertCircle size={18} /> Currently out of stock</div>
          )}

          <div className="detail-specs">
            <h3>Specifications</h3>
            <table>
              <tbody>
                {product.specs.map(s => (
                  <tr key={s.label}>
                    <td className="spec-label">{s.label}</td>
                    <td>{s.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section">
          <div className="section-header">
            <h2>Related Products</h2>
          </div>
          <div className="product-grid">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
