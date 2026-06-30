export default function AuthTabs({ mode, onSetMode }) {
  return (
    <div className="auth-tabs">
      <button className={mode === 'login' ? 'active' : ''} onClick={() => onSetMode('login')}>
        Sign In
      </button>
      <button className={mode === 'register' ? 'active' : ''} onClick={() => onSetMode('register')}>
        Create Account
      </button>
    </div>
  );
}
