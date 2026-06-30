import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import CheckoutSuccess from '../components/CheckoutSuccess';
import CheckoutSteps from '../components/CheckoutSteps';
import CheckoutShippingForm from '../components/CheckoutShippingForm';
import CheckoutPaymentForm from '../components/CheckoutPaymentForm';
import CheckoutOrderSummary from '../components/CheckoutOrderSummary';
import type { CheckoutForm } from '../types';

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState<CheckoutForm>({
    firstName: user?.name?.split(' ')[0] ?? '',
    lastName: user?.name?.split(' ')[1] ?? '',
    email: user?.email ?? '',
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

  function setField(field: keyof CheckoutForm, val: string): void {
    setForm(f => ({ ...f, [field]: val }));
  }

  function handleShippingSubmit(e: FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    setStep(2);
  }

  async function handlePaymentSubmit(e: FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    setPlacing(true);
    await new Promise(r => setTimeout(r, 1200));
    clearCart();
    setPlaced(true);
    setPlacing(false);
  }

  if (placed) {
    return (
      <CheckoutSuccess
        user={user}
        orderTotal={orderTotal}
        onContinue={() => navigate('/shop')}
      />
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
          <CheckoutSteps step={step} />
          {step === 1 && (
            <CheckoutShippingForm
              form={form}
              onChange={setField}
              onSubmit={handleShippingSubmit}
            />
          )}
          {step === 2 && (
            <CheckoutPaymentForm
              form={form}
              placing={placing}
              orderTotal={orderTotal}
              onChange={setField}
              onSubmit={handlePaymentSubmit}
              onBack={() => setStep(1)}
            />
          )}
        </div>
        <CheckoutOrderSummary
          items={items}
          totalPrice={totalPrice}
          shipping={shipping}
          tax={tax}
          orderTotal={orderTotal}
        />
      </div>
    </div>
  );
}
