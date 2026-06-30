import { Wrench } from 'lucide-react';

export default function AuthLogo() {
  return (
    <div className="auth-logo">
      <Wrench size={32} strokeWidth={2.5} />
      <span>IronClad Tools</span>
    </div>
  );
}
