import { Link } from 'react-router-dom';

export default function AboutStory() {
  return (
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
  );
}
