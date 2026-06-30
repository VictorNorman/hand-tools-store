import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ChevronRight, ShieldCheck, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function CartPage() {
  const { items, removeFromCart, updateQty, totalPrice, clearCart } = useCart();
  const { user } = useAuth();

  const shipping = totalPrice >= 75 ? 0 : 9.99;
  const tax = totalPrice * 0.08;
  const orderTotal = totalPrice + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <ShoppingBag size={64} strokeWidth={1.2} />
        <h2>Your cart is empty</h2>
        <p>Browse our catalog to find the tools you need.</p>
        <Link to="/shop" className="btn btn-primary btn-lg">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>
      <div className="cart-layout">
        <div className="cart-items">
          <div className="cart-header-row">
            <span>Product</span>
            <span>Price</span>
            <span>Qty</span>
            <span>Total</span>
          </div>
          {items.map(item => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-product">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div>
                  <Link to={`/product/${item.id}`} className="cart-item-name">{item.name}</Link>
                  <p className="cart-item-cat">{item.category}</p>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              </div>
              <span className="cart-item-price">${item.price.toFixed(2)}</span>
              <div className="qty-control">
                <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
              </div>
              <span className="cart-item-total">${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
          <div className="cart-actions">
            <button className="btn btn-outline btn-sm" onClick={clearCart}>Clear Cart</button>
            <Link to="/shop" className="btn btn-outline btn-sm">Continue Shopping</Link>
          </div>
        </div>

        <aside className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-line">
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className="summary-line">
            <span>Shipping</span>
            <span>{shipping === 0 ? <span className="free-ship">FREE</span> : `$${shipping.toFixed(2)}`}</span>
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
      </div>
    </div>
  );
}
