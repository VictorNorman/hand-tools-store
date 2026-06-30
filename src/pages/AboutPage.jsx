import { Link } from 'react-router-dom';
import { Award, Users, Factory, TrendingUp } from 'lucide-react';

const stats = [
  { icon: <Award size={32} />, value: '37+', label: 'Years in Business' },
  { icon: <Users size={32} />, value: '200K+', label: 'Happy Customers' },
  { icon: <Factory size={32} />, value: '500+', label: 'Products' },
  { icon: <TrendingUp size={32} />, value: '4.8★', label: 'Average Rating' },
];

const team = [
  { name: 'Robert Callahan', title: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&q=80' },
  { name: 'Diana Chu', title: 'Head of Product', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80' },
  { name: 'Marcus Webb', title: 'VP of Operations', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80' },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="page-hero">
        <h1>About IronClad Tools</h1>
        <p>Built by tradespeople, for tradespeople — since 1987.</p>
      </section>

      <section className="section about-story">
        <div className="about-text">
          <h2>Our Story</h2>
          <p>
            IronClad Tools was founded in a small Chicago garage by Robert Callahan, a third-generation carpenter who was tired of tools that failed on the job. With a background in metallurgy and a passion for precision craftsmanship, Robert designed his first hammer and sold it to local contractors out of his truck.
          </p>
          <p>
            Word spread. Within five years, IronClad had outgrown the garage and moved into a 40,000 sq ft manufacturing facility. Today, we supply professional tradespeople, contractors, and serious DIYers across all 50 states, maintaining the same uncompromising standard for quality that started in that garage.
          </p>
          <p>
            Every IronClad tool is tested on real job sites by working professionals before it ever reaches our catalog. We believe the best tools are made by people who understand the work.
          </p>
          <Link to="/shop" className="btn btn-primary">Shop Our Tools</Link>
        </div>
        <div className="about-img">
          <img src="https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&q=80" alt="Craftsperson at work" />
        </div>
      </section>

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

      <section className="section">
        <h2 className="section-title-centered">Leadership Team</h2>
        <div className="team-grid">
          {team.map(m => (
            <div key={m.name} className="team-card">
              <img src={m.img} alt={m.name} />
              <h4>{m.name}</h4>
              <p>{m.title}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
