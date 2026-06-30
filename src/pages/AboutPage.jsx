import AboutStory from '../components/AboutStory';
import AboutStats from '../components/AboutStats';
import AboutTeam from '../components/AboutTeam';

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="page-hero">
        <h1>About IronClad Tools</h1>
        <p>Built by tradespeople, for tradespeople — since 1987.</p>
      </section>
      <AboutStory />
      <AboutStats />
      <AboutTeam />
    </div>
  );
}
