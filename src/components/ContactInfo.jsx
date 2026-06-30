import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function ContactInfo() {
  return (
    <div className="contact-info">
      <h2>Get In Touch</h2>
      <div className="contact-detail">
        <Phone size={20} />
        <div>
          <strong>Phone</strong>
          <p>1-800-555-0173</p>
          <p className="contact-sub">Mon–Fri, 8am–6pm CT</p>
        </div>
      </div>
      <div className="contact-detail">
        <Mail size={20} />
        <div>
          <strong>Email</strong>
          <p>support@ironclad.com</p>
        </div>
      </div>
      <div className="contact-detail">
        <MapPin size={20} />
        <div>
          <strong>Headquarters</strong>
          <p>450 Trade Street</p>
          <p>Chicago, IL 60601</p>
        </div>
      </div>
      <div className="contact-detail">
        <Clock size={20} />
        <div>
          <strong>Business Hours</strong>
          <p>Monday – Friday: 8am – 6pm CT</p>
          <p>Saturday: 9am – 2pm CT</p>
        </div>
      </div>
    </div>
  );
}
