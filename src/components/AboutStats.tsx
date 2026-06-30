import type { ReactNode } from 'react';
import { Award, Users, Factory, TrendingUp } from 'lucide-react';

interface Stat {
  icon: ReactNode;
  value: string;
  label: string;
}

const stats: Stat[] = [
  { icon: <Award size={32} />, value: '37+', label: 'Years in Business' },
  { icon: <Users size={32} />, value: '200K+', label: 'Happy Customers' },
  { icon: <Factory size={32} />, value: '500+', label: 'Products' },
  { icon: <TrendingUp size={32} />, value: '4.8★', label: 'Average Rating' },
];

export default function AboutStats() {
  return (
    <section className="section section-alt">
      <div className="stats-grid">
        {stats.map(s => (
          <div key={s.label} className="stat-card">
            <span className="stat-icon">{s.icon}</span>
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
