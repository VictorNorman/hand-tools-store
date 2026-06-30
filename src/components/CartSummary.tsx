import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, ChevronRight } from 'lucide-react';
import type { User } from '../types';

interface CartSummaryProps {
  totalPrice: number;
  shipping: number;
  tax: number;
  orderTotal: number;
  user: User | null;
}

export default function CartSummary({ totalPrice, shipping, tax, orderTotal, user }: CartSummaryProps) {
  return (
    <aside className="cart-summary">
      <h3>Order Summary</h3>
      <div className="summary-line">
        <span>Subtotal</span>
        <span>${totalPrice.toFixed(2)}</span>
      </div>
      <div className="summary-line">
        <span>Shipping</span>
        <span>
          {shipping === 0 ? <span className="free-ship">FREE</span> : `$${shipping.toFixed(2)}`}
        </span>
      </div>
      {shipping > 0 && (
        <p className="free-ship-hint">Add ${(75 - totalPrice).toFixed(2)} more for free shipping!</p>
      )}
      <div className="summary-line">
        <span>Tax (8%)</span>
        <span>${tax.toFixed(2)}</span>
      </div>
      <div className="summary-line total-line">
        <span>Total</span>
        <span>${orderTotal.toFixed(2)}</span>
      </div>

      {user ? (
        <Link to="/checkout" className="btn btn-primary btn-lg checkout-btn">
          Proceed to Checkout <ChevronRight size={18} />
        </Link>
      ) : (
        <div className="checkout-auth">
          <Link to="/checkout" className="btn btn-primary btn-lg checkout-btn">
            Guest Checkout <ChevronRight size={18} />
          </Link>
          <p>or</p>
          <Link to="/login" className="btn btn-outline btn-lg checkout-btn">
            Sign In to Checkout
          </Link>
        </div>
      )}

      <div className="cart-trust">
        <span><ShieldCheck size={14} /> Secure checkout</span>
        <span><Truck size={14} /> Free returns</span>
      </div>
    </aside>
  );
}
