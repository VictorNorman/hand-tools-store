import type { FormEvent } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface AuthFormProps {
  mode: 'login' | 'register';
  name: string;
  email: string;
  password: string;
  showPass: boolean;
  error: string;
  loading: boolean;
  onChangeName: (v: string) => void;
  onChangeEmail: (v: string) => void;
  onChangePassword: (v: string) => void;
  onTogglePass: () => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export default function AuthForm({
  mode,
  name,
  email,
  password,
  showPass,
  error,
  loading,
  onChangeName,
  onChangeEmail,
  onChangePassword,
  onTogglePass,
  onSubmit,
}: AuthFormProps) {
  return (
    <form onSubmit={onSubmit} className="auth-form">
      {mode === 'register' && (
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            value={name}
            onChange={e => onChangeName(e.target.value)}
            placeholder="Jane Smith"
            required
          />
        </div>
      )}

      <div className="form-group">
        <label>Email Address</label>
        <input
          type="email"
          value={email}
          onChange={e => onChangeEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />
      </div>

      <div className="form-group">
        <label>Password</label>
        <div className="input-icon-wrap">
          <input
            type={showPass ? 'text' : 'password'}
            value={password}
            onChange={e => onChangePassword(e.target.value)}
            placeholder="••••••••"
            required
            minLength={6}
          />
          <button type="button" className="input-icon-btn" onClick={onTogglePass}>
            {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>

      {error && <p className="form-error">{error}</p>}

      <button type="submit" className="btn btn-primary btn-lg w-full" disabled={loading}>
        {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
      </button>
    </form>
  );
}
