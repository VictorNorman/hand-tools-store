export default function CheckoutSteps({ step }) {
  return (
    <div className="checkout-steps">
      <div className={`cstep ${step >= 1 ? 'active' : ''}`}>1. Shipping</div>
      <div className="cstep-divider" />
      <div className={`cstep ${step >= 2 ? 'active' : ''}`}>2. Payment</div>
    </div>
  );
}
