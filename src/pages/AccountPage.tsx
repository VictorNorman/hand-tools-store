import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AccountSidebarNav from '../components/AccountSidebarNav';
import AccountProfile from '../components/AccountProfile';
import AccountOrders from '../components/AccountOrders';

export default function AccountPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user || user.role === 'guest') {
    navigate('/login');
    return null;
  }

  function handleLogout(): void {
    logout();
    navigate('/');
  }

  return (
    <div className="account-page">
      <AccountSidebarNav user={user} onLogout={handleLogout} />
      <div className="account-main">
        <AccountProfile user={user} />
        <AccountOrders />
      </div>
    </div>
  );
}
