import type { FormEvent } from 'react';
import type { CheckoutForm } from '../types';

interface CheckoutShippingFormProps {
  form: CheckoutForm;
  onChange: (field: keyof CheckoutForm, value: string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export default function CheckoutShippingForm({ form, onChange, onSubmit }: CheckoutShippingFormProps) {
  return (
    <form onSubmit={onSubmit} className="checkout-step-form">
      <h3>Shipping Information</h3>
      <div className="form-row">
        <div className="form-group">
          <label>First Name</label>
          <input value={form.firstName} onChange={e => onChange('firstName', e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Last Name</label>
          <input value={form.lastName} onChange={e => onChange('lastName', e.target.value)} required />
        </div>
      </div>
      <div className="form-group">
        <label>Email</label>
        <input type="email" value={form.email} onChange={e => onChange('email', e.target.value)} required />
      </div>
      <div className="form-group">
        <label>Address</label>
        <input
          value={form.address}
          onChange={e => onChange('address', e.target.value)}
          placeholder="123 Main St"
          required
        />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>City</label>
          <input value={form.city} onChange={e => onChange('city', e.target.value)} required />
        </div>
        <div className="form-group">
          <label>State</label>
          <input
            value={form.state}
            onChange={e => onChange('state', e.target.value)}
            maxLength={2}
            placeholder="IL"
            required
          />
        </div>
        <div className="form-group">
          <label>ZIP</label>
          <input value={form.zip} onChange={e => onChange('zip', e.target.value)} maxLength={5} required />
        </div>
      </div>
      <button type="submit" className="btn btn-primary btn-lg">Continue to Payment</button>
    </form>
  );
}
