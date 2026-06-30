interface TeamMember {
  name: string;
  title: string;
  img: string;
}

const team: TeamMember[] = [
  { name: 'Robert Callahan', title: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&q=80' },
  { name: 'Diana Chu', title: 'Head of Product', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80' },
  { name: 'Marcus Webb', title: 'VP of Operations', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80' },
];

export default function AboutTeam() {
  return (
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
  );
}
