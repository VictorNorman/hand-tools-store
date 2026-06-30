import { Link } from 'react-router-dom';

export default function HomePromoBanner() {
  return (
    <section className="promo-banner">
      <div className="promo-content">
        <h2>IronClad Pro Membership</h2>
        <p>Join thousands of professionals. Get 15% off every order, early access to new tools, and priority support.</p>
        <Link to="/login" className="btn btn-white btn-lg">Join Today</Link>
      </div>
    </section>
  );
}
