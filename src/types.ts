export type ProductCategory =
  | 'striking'
  | 'cutting'
  | 'measuring'
  | 'fastening'
  | 'gripping';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  price: number;
  rating: number;
  reviews: number;
  inStock: boolean;
  badge: string | null;
  image: string;
  shortDesc: string;
  description: string;
  specs: ProductSpec[];
}

export interface Category {
  id: 'all' | ProductCategory;
  name: string;
}

export type UserRole = 'user' | 'admin' | 'guest';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

export type AuthResult =
  | { success: true }
  | { success: false; error: string };

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => AuthResult;
  register: (name: string, email: string, password: string) => AuthResult;
  guestLogin: () => void;
  logout: () => void;
}

export interface CartItem extends Product {
  qty: number;
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQty: (productId: number, qty: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

export type Theme = 'light' | 'dark' | 'system';

export interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export type SortBy =
  | 'default'
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'reviews';

export interface CheckoutForm {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
}
