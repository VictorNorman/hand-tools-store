import type { ReactNode } from 'react';
import { ShieldCheck, Truck, RotateCcw, Award } from 'lucide-react';

interface Perk {
  icon: ReactNode;
  title: string;
  desc: string;
}

const perks: Perk[] = [
  { icon: <ShieldCheck size={36} />, title: 'Lifetime Warranty', desc: 'Every tool backed by our no-questions guarantee.' },
  { icon: <Truck size={36} />, title: 'Free Shipping', desc: 'On all orders over $75. Fast 2-3 day delivery.' },
  { icon: <RotateCcw size={36} />, title: '60-Day Returns', desc: 'Not satisfied? Return for a full refund, no hassle.' },
  { icon: <Award size={36} />, title: 'Pro-Grade Quality', desc: 'Tools tested and approved by working professionals.' },
];

export default function HomePerks() {
  return (
    <section className="perks">
      {perks.map(p => (
        <div key={p.title} className="perk">
          <span className="perk-icon">{p.icon}</span>
          <div>
            <h4>{p.title}</h4>
            <p>{p.desc}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
