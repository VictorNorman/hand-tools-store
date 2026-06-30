import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthLogo from '../components/AuthLogo';
import AuthTabs from '../components/AuthTabs';
import AuthForm from '../components/AuthForm';
import GuestLogin from '../components/GuestLogin';

type AuthMode = 'login' | 'register';

export default function LoginPage() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register, guestLogin } = useAuth();
  const navigate = useNavigate();

  function switchMode(newMode: AuthMode): void {
    setMode(newMode);
    setError('');
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>): Promise<void> {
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

  function handleGuest(): void {
    guestLogin();
    navigate('/');
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <AuthLogo />
        <AuthTabs mode={mode} onSetMode={switchMode} />
        <AuthForm
          mode={mode}
          name={name}
          email={email}
          password={password}
          showPass={showPass}
          error={error}
          loading={loading}
          onChangeName={setName}
          onChangeEmail={setEmail}
          onChangePassword={setPassword}
          onTogglePass={() => setShowPass(s => !s)}
          onSubmit={handleSubmit}
        />
        {mode === 'login' && (
          <p className="auth-hint">
            Demo: <code>john@example.com</code> / <code>password123</code>
          </p>
        )}
        <GuestLogin mode={mode} onSetMode={switchMode} onGuest={handleGuest} />
      </div>
    </div>
  );
}
