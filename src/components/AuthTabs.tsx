interface AuthTabsProps {
  mode: 'login' | 'register';
  onSetMode: (mode: 'login' | 'register') => void;
}

export default function AuthTabs({ mode, onSetMode }: AuthTabsProps) {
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
