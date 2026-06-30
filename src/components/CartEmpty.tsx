import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';

export default function CartEmpty() {
  return (
    <div className="cart-empty">
      <ShoppingBag size={64} strokeWidth={1.2} />
      <h2>Your cart is empty</h2>
      <p>Browse our catalog to find the tools you need.</p>
      <Link to="/shop" className="btn btn-primary btn-lg">Shop Now</Link>
    </div>
  );
}
