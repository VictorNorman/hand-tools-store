import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import type { CartItem } from '../types';

interface CartItemRowProps {
  item: CartItem;
  onRemove: (id: number) => void;
  onUpdateQty: (id: number, qty: number) => void;
}

export default function CartItemRow({ item, onRemove, onUpdateQty }: CartItemRowProps) {
  return (
    <div className="cart-item">
      <div className="cart-item-product">
        <img src={item.image} alt={item.name} className="cart-item-img" />
        <div>
          <Link to={`/product/${item.id}`} className="cart-item-name">{item.name}</Link>
          <p className="cart-item-cat">{item.category}</p>
          <button className="remove-btn" onClick={() => onRemove(item.id)}>
            <Trash2 size={14} /> Remove
          </button>
        </div>
      </div>
      <span className="cart-item-price">${item.price.toFixed(2)}</span>
      <div className="qty-control">
        <button onClick={() => onUpdateQty(item.id, item.qty - 1)}>-</button>
        <span>{item.qty}</span>
        <button onClick={() => onUpdateQty(item.id, item.qty + 1)}>+</button>
      </div>
      <span className="cart-item-total">${(item.price * item.qty).toFixed(2)}</span>
    </div>
  );
}
