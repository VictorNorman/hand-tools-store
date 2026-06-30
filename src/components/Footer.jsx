import { Link } from 'react-router-dom';
import { Wrench, Phone, Mail, MapPin, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <Wrench size={24} strokeWidth={2.5} />
            <span>IronClad Tools</span>
          </div>
          <p>Professional-grade hand tools trusted by tradespeople and craftspeople since 1987.</p>
          <div className="footer-socials">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="Instagram"><ExternalLink size={15} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <Link to="/shop?cat=striking">Striking Tools</Link>
          <Link to="/shop?cat=cutting">Cutting Tools</Link>
          <Link to="/shop?cat=measuring">Measuring Tools</Link>
          <Link to="/shop?cat=fastening">Fastening Tools</Link>
          <Link to="/shop?cat=gripping">Gripping &amp; Clamping</Link>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
          <a href="#">Careers</a>
          <a href="#">Press</a>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <p><Phone size={14} /> 1-800-555-0173</p>
          <p><Mail size={14} /> support@ironclad.com</p>
          <p><MapPin size={14} /> 450 Trade St, Chicago, IL 60601</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} IronClad Tools Inc. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
