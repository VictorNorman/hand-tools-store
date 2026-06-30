import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Check } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  function set(field, val) { setForm(f => ({ ...f, [field]: val })); }

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    await new Promise(r => setTimeout(r, 800));
    setSent(true);
    setSending(false);
  }

  return (
    <div className="contact-page">
      <section className="page-hero">
        <h1>Contact Us</h1>
        <p>Our team typically responds within 1 business day.</p>
      </section>

      <div className="contact-layout">
        <div className="contact-info">
          <h2>Get In Touch</h2>
          <div className="contact-detail"><Phone size={20} /><div><strong>Phone</strong><p>1-800-555-0173</p><p className="contact-sub">Mon–Fri, 8am–6pm CT</p></div></div>
          <div className="contact-detail"><Mail size={20} /><div><strong>Email</strong><p>support@ironclad.com</p></div></div>
          <div className="contact-detail"><MapPin size={20} /><div><strong>Headquarters</strong><p>450 Trade Street</p><p>Chicago, IL 60601</p></div></div>
          <div className="contact-detail"><Clock size={20} /><div><strong>Business Hours</strong><p>Monday – Friday: 8am – 6pm CT</p><p>Saturday: 9am – 2pm CT</p></div></div>
        </div>

        <div className="contact-form-wrap">
          {sent ? (
            <div className="form-success">
              <Check size={48} />
              <h3>Message Sent!</h3>
              <p>Thanks for reaching out. We'll get back to you within 1 business day.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <h2>Send a Message</h2>
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name</label>
                  <input value={form.name} onChange={e => set('name', e.target.value)} required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" value={form.email} onChange={e => set('email', e.target.value)} required />
                </div>
              </div>
              <div className="form-group">
                <label>Subject</label>
                <select value={form.subject} onChange={e => set('subject', e.target.value)} required>
                  <option value="">Select a topic...</option>
                  <option value="order">Order / Shipping</option>
                  <option value="product">Product Question</option>
                  <option value="warranty">Warranty Claim</option>
                  <option value="return">Returns & Refunds</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea rows={5} value={form.message} onChange={e => set('message', e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-primary btn-lg" disabled={sending}>
                {sending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
