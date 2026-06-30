import type { User } from '../types';

interface AccountProfileProps {
  user: User;
}

export default function AccountProfile({ user }: AccountProfileProps) {
  return (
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
  );
}
