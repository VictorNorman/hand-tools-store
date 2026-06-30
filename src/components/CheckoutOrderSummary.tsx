import type { CartItem } from '../types';

interface CheckoutOrderSummaryProps {
  items: CartItem[];
  totalPrice: number;
  shipping: number;
  tax: number;
  orderTotal: number;
}

export default function CheckoutOrderSummary({
  items,
  totalPrice,
  shipping,
  tax,
  orderTotal,
}: CheckoutOrderSummaryProps) {
  return (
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
      <div className="summary-line">
        <span>Subtotal</span>
        <span>${totalPrice.toFixed(2)}</span>
      </div>
      <div className="summary-line">
        <span>Shipping</span>
        <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
      </div>
      <div className="summary-line">
        <span>Tax</span>
        <span>${tax.toFixed(2)}</span>
      </div>
      <div className="summary-line total-line">
        <span>Total</span>
        <span>${orderTotal.toFixed(2)}</span>
      </div>
    </aside>
  );
}
