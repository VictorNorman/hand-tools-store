import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import CartEmpty from '../components/CartEmpty';
import CartItems from '../components/CartItems';
import CartSummary from '../components/CartSummary';

export default function CartPage() {
  const { items, removeFromCart, updateQty, totalPrice, clearCart } = useCart();
  const { user } = useAuth();

  const shipping = totalPrice >= 75 ? 0 : 9.99;
  const tax = totalPrice * 0.08;
  const orderTotal = totalPrice + shipping + tax;

  if (items.length === 0) {
    return <CartEmpty />;
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>
      <div className="cart-layout">
        <CartItems
          items={items}
          onRemove={removeFromCart}
          onUpdateQty={updateQty}
          onClear={clearCart}
        />
        <CartSummary
          totalPrice={totalPrice}
          shipping={shipping}
          tax={tax}
          orderTotal={orderTotal}
          user={user}
        />
      </div>
    </div>
  );
}
