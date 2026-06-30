import type { FormEvent } from 'react';
import { ShieldCheck } from 'lucide-react';
import type { CheckoutForm } from '../types';

interface CheckoutPaymentFormProps {
  form: CheckoutForm;
  placing: boolean;
  orderTotal: number;
  onChange: (field: keyof CheckoutForm, value: string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onBack: () => void;
}

export default function CheckoutPaymentForm({
  form,
  placing,
  orderTotal,
  onChange,
  onSubmit,
  onBack,
}: CheckoutPaymentFormProps) {
  return (
    <form onSubmit={onSubmit} className="checkout-step-form">
      <h3>Payment Details</h3>
      <p className="payment-note"><ShieldCheck size={14} /> Secure, encrypted payment</p>
      <div className="form-group">
        <label>Name on Card</label>
        <input value={form.cardName} onChange={e => onChange('cardName', e.target.value)} required />
      </div>
      <div className="form-group">
        <label>Card Number</label>
        <input
          value={form.cardNumber}
          onChange={e => onChange('cardNumber', e.target.value.replace(/\D/g, '').slice(0, 16))}
          placeholder="1234 5678 9012 3456"
          required
        />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Expiry (MM/YY)</label>
          <input
            value={form.expiry}
            onChange={e => onChange('expiry', e.target.value)}
            placeholder="12/28"
            maxLength={5}
            required
          />
        </div>
        <div className="form-group">
          <label>CVV</label>
          <input
            value={form.cvv}
            onChange={e => onChange('cvv', e.target.value.replace(/\D/g, '').slice(0, 4))}
            placeholder="123"
            required
          />
        </div>
      </div>
      <div className="checkout-step-btns">
        <button type="button" className="btn btn-outline" onClick={onBack}>Back</button>
        <button type="submit" className="btn btn-primary btn-lg" disabled={placing}>
          {placing ? 'Placing Order...' : `Place Order — $${orderTotal.toFixed(2)}`}
        </button>
      </div>
    </form>
  );
}
