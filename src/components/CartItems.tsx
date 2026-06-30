import { Link } from 'react-router-dom';
import CartItemRow from './CartItemRow';
import type { CartItem } from '../types';

interface CartItemsProps {
  items: CartItem[];
  onRemove: (id: number) => void;
  onUpdateQty: (id: number, qty: number) => void;
  onClear: () => void;
}

export default function CartItems({ items, onRemove, onUpdateQty, onClear }: CartItemsProps) {
  return (
    <div className="cart-items">
      <div className="cart-header-row">
        <span>Product</span>
        <span>Price</span>
        <span>Qty</span>
        <span>Total</span>
      </div>
      {items.map(item => (
        <CartItemRow
          key={item.id}
          item={item}
          onRemove={onRemove}
          onUpdateQty={onUpdateQty}
        />
      ))}
      <div className="cart-actions">
        <button className="btn btn-outline btn-sm" onClick={onClear}>Clear Cart</button>
        <Link to="/shop" className="btn btn-outline btn-sm">Continue Shopping</Link>
      </div>
    </div>
  );
}
