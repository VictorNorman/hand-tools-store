import type { ReactNode } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import type { Theme } from '../types';

interface ThemeOption {
  value: Theme;
  icon: ReactNode;
  label: string;
}

const options: ThemeOption[] = [
  { value: 'light', icon: <Sun size={14} />, label: 'Light' },
  { value: 'system', icon: <Monitor size={14} />, label: 'System' },
  { value: 'dark', icon: <Moon size={14} />, label: 'Dark' },
];

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="theme-toggle" role="group" aria-label="Color theme">
      {options.map(o => (
        <button
          key={o.value}
          className={`theme-toggle-btn ${theme === o.value ? 'active' : ''}`}
          onClick={() => setTheme(o.value)}
          aria-label={o.label}
          title={o.label}
        >
          {o.icon}
        </button>
      ))}
    </div>
  );
}
