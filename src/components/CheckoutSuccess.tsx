import { Check } from 'lucide-react';
import type { User } from '../types';

interface CheckoutSuccessProps {
  user: User | null;
  orderTotal: number;
  onContinue: () => void;
}

export default function CheckoutSuccess({ user, orderTotal, onContinue }: CheckoutSuccessProps) {
  void orderTotal;
  return (
    <div className="order-success">
      <div className="success-icon"><Check size={48} /></div>
      <h2>Order Confirmed!</h2>
      <p>
        Thank you{user?.name ? `, ${user.name.split(' ')[0]}` : ''}! Your order has been placed and will ship within 1–2 business days.
      </p>
      <p className="order-num">Order #IRN-{Math.floor(Math.random() * 90000) + 10000}</p>
      <button className="btn btn-primary btn-lg" onClick={onContinue}>Continue Shopping</button>
    </div>
  );
}
