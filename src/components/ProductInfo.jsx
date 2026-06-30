import { Star, ShoppingCart, AlertCircle, Check } from 'lucide-react';

function StarRating({ rating, reviews }) {
  return (
    <div className="detail-rating">
      <span className="stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={16} fill={i < Math.round(rating) ? 'currentColor' : 'none'} />
        ))}
      </span>
      <span>{rating}</span>
      <span className="rating-count">({reviews} reviews)</span>
    </div>
  );
}

function SpecsTable({ specs }) {
  return (
    <div className="detail-specs">
      <h3>Specifications</h3>
      <table>
        <tbody>
          {specs.map(s => (
            <tr key={s.label}>
              <td className="spec-label">{s.label}</td>
              <td>{s.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function QtyControl({ qty, onDecrement, onIncrement }) {
  return (
    <div className="qty-control">
      <button onClick={onDecrement}>-</button>
      <span>{qty}</span>
      <button onClick={onIncrement}>+</button>
    </div>
  );
}

export default function ProductInfo({ product, qty, added, onAddToCart, onDecrement, onIncrement }) {
  return (
    <div className="detail-info-col">
      {product.badge && (
        <span className={`product-badge ${product.badge === 'Out of Stock' ? 'badge-out' : product.badge === 'New' ? 'badge-new' : 'badge-hot'}`}>
          {product.badge}
        </span>
      )}

      <h1 className="detail-name">{product.name}</h1>

      <StarRating rating={product.rating} reviews={product.reviews} />

      <p className="detail-price">${product.price.toFixed(2)}</p>
      <p className="detail-desc">{product.description}</p>

      {product.inStock ? (
        <div className="detail-buy">
          <QtyControl qty={qty} onDecrement={onDecrement} onIncrement={onIncrement} />
          <button
            className={`btn btn-lg ${added ? 'btn-success' : 'btn-primary'}`}
            onClick={onAddToCart}
          >
            {added ? (
              <><Check size={18} /> Added!</>
            ) : (
              <><ShoppingCart size={18} /> Add to Cart</>
            )}
          </button>
        </div>
      ) : (
        <div className="out-of-stock-msg">
          <AlertCircle size={18} /> Currently out of stock
        </div>
      )}

      <SpecsTable specs={product.specs} />
    </div>
  );
}
