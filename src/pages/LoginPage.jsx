import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Wrench, Eye, EyeOff, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register, guestLogin } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 400));

    if (mode === 'login') {
      const result = login(email, password);
      if (result.success) {
        navigate('/');
        return;
      }
      setError(result.error);
    } else {
      if (!name.trim()) {
        setError('Please enter your name.');
        setLoading(false);
        return;
      }
      const result = register(name, email, password);
      if (result.success) {
        navigate('/');
        return;
      }
      setError(result.error);
    }
    setLoading(false);
  }

  function handleGuest() {
    guestLogin();
    navigate('/');
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <Wrench size={32} strokeWidth={2.5} />
          <span>IronClad Tools</span>
        </div>

        <div className="auth-tabs">
          <button className={mode === 'login' ? 'active' : ''} onClick={() => { setMode('login'); setError(''); }}>Sign In</button>
          <button className={mode === 'register' ? 'active' : ''} onClick={() => { setMode('register'); setError(''); }}>Create Account</button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {mode === 'register' && (
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Jane Smith" required />
            </div>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-icon-wrap">
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                minLength={6}
              />
              <button type="button" className="input-icon-btn" onClick={() => setShowPass(s => !s)}>
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="btn btn-primary btn-lg w-full" disabled={loading}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        {mode === 'login' && (
          <p className="auth-hint">
            Demo: <code>john@example.com</code> / <code>password123</code>
          </p>
        )}

        <div className="auth-divider"><span>or</span></div>

        <button className="btn btn-outline btn-lg w-full guest-btn" onClick={handleGuest}>
          <UserCheck size={18} /> Continue as Guest
        </button>

        <p className="auth-footer">
          {mode === 'login'
            ? <>Don&apos;t have an account? <button onClick={() => setMode('register')}>Create one</button></>
            : <>Already have an account? <button onClick={() => setMode('login')}>Sign in</button></>}
        </p>
      </div>
    </div>
  );
}
