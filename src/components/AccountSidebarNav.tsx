import { User, Package, Settings, LogOut } from 'lucide-react';
import type { User as UserType } from '../types';

interface AccountSidebarNavProps {
  user: UserType;
  onLogout: () => void;
}

export default function AccountSidebarNav({ user, onLogout }: AccountSidebarNavProps) {
  return (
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
        <button className="account-nav-item logout" onClick={onLogout}>
          <LogOut size={16} /> Sign Out
        </button>
      </nav>
    </div>
  );
}
