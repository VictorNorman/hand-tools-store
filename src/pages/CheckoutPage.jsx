import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ')[1] || '',
    email: user?.email || '',
    address: '',
    city: '',
    state: '',
    zip: '',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });
  const [step, setStep] = useState(1);
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);

  const shipping = totalPrice >= 75 ? 0 : 9.99;
  const tax = totalPrice * 0.08;
  const orderTotal = totalPrice + shipping + tax;

  function set(field, val) {
    setForm(f => ({ ...f, [field]: val }));
  }

  async function placeOrder(e) {
    e.preventDefault();
    setPlacing(true);
    await new Promise(r => setTimeout(r, 1200));
    clearCart();
    setPlaced(true);
    setPlacing(false);
  }

  if (placed) {
    return (
      <div className="order-success">
        <div className="success-icon"><Check size={48} /></div>
        <h2>Order Confirmed!</h2>
        <p>Thank you{user?.name ? `, ${user.name.split(' ')[0]}` : ''}! Your order has been placed and will ship within 1–2 business days.</p>
        <p className="order-num">Order #IRN-{Math.floor(Math.random() * 90000) + 10000}</p>
        <button className="btn btn-primary btn-lg" onClick={() => navigate('/shop')}>Continue Shopping</button>
      </div>
    );
  }

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-layout">
        <div className="checkout-form-col">
          <div className="checkout-steps">
            <div className={`cstep ${step >= 1 ? 'active' : ''}`}>1. Shipping</div>
            <div className="cstep-divider" />
            <div className={`cstep ${step >= 2 ? 'active' : ''}`}>2. Payment</div>
          </div>

          {step === 1 && (
            <form onSubmit={e => { e.preventDefault(); setStep(2); }} className="checkout-step-form">
              <h3>Shipping Information</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input value={form.firstName} onChange={e => set('firstName', e.target.value)} required />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input value={form.lastName} onChange={e => set('lastName', e.target.value)} required />
                </div>
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" value={form.email} onChange={e => set('email', e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input value={form.address} onChange={e => set('address', e.target.value)} placeholder="123 Main St" required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input value={form.city} onChange={e => set('city', e.target.value)} required />
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input value={form.state} onChange={e => set('state', e.target.value)} maxLength={2} placeholder="IL" required />
                </div>
                <div className="form-group">
                  <label>ZIP</label>
                  <input value={form.zip} onChange={e => set('zip', e.target.value)} maxLength={5} required />
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-lg">Continue to Payment</button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={placeOrder} className="checkout-step-form">
              <h3>Payment Details</h3>
              <p className="payment-note"><ShieldCheck size={14} /> Secure, encrypted payment</p>
              <div className="form-group">
                <label>Name on Card</label>
                <input value={form.cardName} onChange={e => set('cardName', e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Card Number</label>
                <input value={form.cardNumber} onChange={e => set('cardNumber', e.target.value.replace(/\D/g, '').slice(0, 16))} placeholder="1234 5678 9012 3456" required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Expiry (MM/YY)</label>
                  <input value={form.expiry} onChange={e => set('expiry', e.target.value)} placeholder="12/28" maxLength={5} required />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input value={form.cvv} onChange={e => set('cvv', e.target.value.replace(/\D/g, '').slice(0, 4))} placeholder="123" required />
                </div>
              </div>
              <div className="checkout-step-btns">
                <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>Back</button>
                <button type="submit" className="btn btn-primary btn-lg" disabled={placing}>
                  {placing ? 'Placing Order...' : `Place Order — $${orderTotal.toFixed(2)}`}
                </button>
              </div>
            </form>
          )}
        </div>

        <aside className="checkout-summary">
          <h3>Order Summary</h3>
          <div className="checkout-items">
            {items.map(item => (
              <div key={item.id} className="checkout-item">
                <img src={item.image} alt={item.name} />
                <div>
                  <p>{item.name}</p>
                  <p className="checkout-item-qty">Qty: {item.qty}</p>
                </div>
                <span>${(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="summary-line"><span>Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
          <div className="summary-line"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
          <div className="summary-line"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
          <div className="summary-line total-line"><span>Total</span><span>${orderTotal.toFixed(2)}</span></div>
        </aside>
      </div>
    </div>
  );
}
