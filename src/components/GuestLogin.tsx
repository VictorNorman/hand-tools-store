import { UserCheck } from 'lucide-react';

interface GuestLoginProps {
  mode: 'login' | 'register';
  onSetMode: (mode: 'login' | 'register') => void;
  onGuest: () => void;
}

export default function GuestLogin({ mode, onSetMode, onGuest }: GuestLoginProps) {
  return (
    <>
      <div className="auth-divider"><span>or</span></div>
      <button className="btn btn-outline btn-lg w-full guest-btn" onClick={onGuest}>
        <UserCheck size={18} /> Continue as Guest
      </button>
      <p className="auth-footer">
        {mode === 'login'
          ? <>Don&apos;t have an account? <button onClick={() => onSetMode('register')}>Create one</button></>
          : <>Already have an account? <button onClick={() => onSetMode('login')}>Sign in</button></>}
      </p>
    </>
  );
}
