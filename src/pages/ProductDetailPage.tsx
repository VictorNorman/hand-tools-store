import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import ProductBreadcrumb from '../components/ProductBreadcrumb';
import ProductImage from '../components/ProductImage';
import ProductInfo from '../components/ProductInfo';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const product = id ? products.find(p => p.id === Number(id)) : undefined;

  if (!product) {
    return (
      <div className="not-found">
        <h2>Product not found.</h2>
        <Link to="/shop" className="btn btn-primary">Back to Shop</Link>
      </div>
    );
  }

  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  function handleAddToCart(): void {
    addToCart(product!, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  function handleDecrement(): void {
    setQty(q => Math.max(1, q - 1));
  }

  function handleIncrement(): void {
    setQty(q => q + 1);
  }

  return (
    <div className="product-detail">
      <ProductBreadcrumb category={product.category} name={product.name} />

      <button className="back-link" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Back
      </button>

      <div className="detail-grid">
        <ProductImage src={product.image} alt={product.name} />
        <ProductInfo
          product={product}
          qty={qty}
          added={added}
          onAddToCart={handleAddToCart}
          onDecrement={handleDecrement}
          onIncrement={handleIncrement}
        />
      </div>

      {related.length > 0 && (
        <section className="section">
          <div className="section-header">
            <h2>Related Products</h2>
          </div>
          <div className="product-grid">
            {related.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
