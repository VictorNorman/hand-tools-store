import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Wrench, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  function handleLogout(): void {
    logout();
    setUserMenuOpen(false);
    navigate('/');
  }

  function handleMobileSignOut(): void {
    handleLogout();
    setMenuOpen(false);
  }

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <Wrench size={28} strokeWidth={2.5} />
          <span>IronClad Tools</span>
        </Link>

        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/shop" className="nav-link">Shop</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
        </div>

        <div className="nav-actions">
          <ThemeToggle />
          <Link to="/cart" className="cart-btn">
            <ShoppingCart size={22} />
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </Link>

          {user ? (
            <div className="user-menu-wrap">
              <button className="user-btn" onClick={() => setUserMenuOpen(o => !o)}>
                <User size={20} />
                <span>{user.name.split(' ')[0]}</span>
                <ChevronDown size={16} />
              </button>
              {userMenuOpen && (
                <div className="user-dropdown">
                  <div className="user-dropdown-header">
                    <p className="user-dropdown-name">{user.name}</p>
                    <p className="user-dropdown-email">{user.email || 'Guest'}</p>
                  </div>
                  {user.role !== 'guest' && (
                    <Link
                      to="/account"
                      className="user-dropdown-item"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      My Account
                    </Link>
                  )}
                  <button className="user-dropdown-item logout" onClick={handleLogout}>
                    <LogOut size={15} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm">Sign In</Link>
          )}

          <button className="mobile-menu-btn" onClick={() => setMenuOpen(o => !o)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <Link to="/" className="mobile-link" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/shop" className="mobile-link" onClick={() => setMenuOpen(false)}>Shop</Link>
          <Link to="/about" className="mobile-link" onClick={() => setMenuOpen(false)}>About</Link>
          <Link to="/contact" className="mobile-link" onClick={() => setMenuOpen(false)}>Contact</Link>
          <Link to="/cart" className="mobile-link" onClick={() => setMenuOpen(false)}>
            Cart ({totalItems})
          </Link>
          {user ? (
            <button className="mobile-link" onClick={handleMobileSignOut}>Sign Out</button>
          ) : (
            <Link to="/login" className="mobile-link" onClick={() => setMenuOpen(false)}>Sign In</Link>
          )}
        </div>
      )}
    </nav>
  );
}
