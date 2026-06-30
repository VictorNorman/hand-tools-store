import { useNavigate } from 'react-router-dom';
import { User, Package, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const mockOrders = [
  { id: 'IRN-48291', date: '2026-06-12', status: 'Delivered', total: 84.97, items: ['Pro-Grip Claw Hammer', 'Utility Knife Pro'] },
  { id: 'IRN-47053', date: '2026-05-29', status: 'Shipped', total: 34.99, items: ['Precision Hand Saw'] },
  { id: 'IRN-46108', date: '2026-05-03', status: 'Delivered', total: 164.96, items: ['Digital Level Pro', 'Combination Screwdriver Set', 'Block Plane'] },
];

export default function AccountPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user || user.role === 'guest') {
    navigate('/login');
    return null;
  }

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <div className="account-page">
      <div className="account-sidebar">
        <div className="account-avatar">
          <div className="avatar-circle">{user.name[0]}</div>
          <div>
            <p className="account-name">{user.name}</p>
            <p className="account-email">{user.email}</p>
          </div>
        </div>
        <nav className="account-nav">
          <a className="account-nav-item active"><User size={16} /> Profile</a>
          <a className="account-nav-item"><Package size={16} /> Orders</a>
          <a className="account-nav-item"><Settings size={16} /> Settings</a>
          <button className="account-nav-item logout" onClick={handleLogout}><LogOut size={16} /> Sign Out</button>
        </nav>
      </div>

      <div className="account-main">
        <section className="account-section">
          <h2>Profile</h2>
          <div className="profile-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input defaultValue={user.name} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input defaultValue={user.email} />
            </div>
          </div>
          <button className="btn btn-primary btn-sm">Save Changes</button>
        </section>

        <section className="account-section">
          <h2>Recent Orders</h2>
          <div className="orders-list">
            {mockOrders.map(o => (
              <div key={o.id} className="order-card">
                <div className="order-card-header">
                  <div>
                    <p className="order-id">{o.id}</p>
                    <p className="order-date">{new Date(o.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                  <div className="order-card-right">
                    <span className={`order-status ${o.status.toLowerCase()}`}>{o.status}</span>
                    <span className="order-total">${o.total.toFixed(2)}</span>
                  </div>
                </div>
                <p className="order-items">{o.items.join(', ')}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
