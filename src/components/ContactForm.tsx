import { useState } from 'react';
import type { FormEvent } from 'react';
import { Check } from 'lucide-react';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormData>({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  function setField(field: keyof ContactFormData, val: string): void {
    setForm(f => ({ ...f, [field]: val }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    setSending(true);
    await new Promise(r => setTimeout(r, 800));
    setSent(true);
    setSending(false);
  }

  if (sent) {
    return (
      <div className="form-success">
        <Check size={48} />
        <h3>Message Sent!</h3>
        <p>Thanks for reaching out. We'll get back to you within 1 business day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <h2>Send a Message</h2>
      <div className="form-row">
        <div className="form-group">
          <label>Your Name</label>
          <input value={form.name} onChange={e => setField('name', e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" value={form.email} onChange={e => setField('email', e.target.value)} required />
        </div>
      </div>
      <div className="form-group">
        <label>Subject</label>
        <select value={form.subject} onChange={e => setField('subject', e.target.value)} required>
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
        <textarea rows={5} value={form.message} onChange={e => setField('message', e.target.value)} required />
      </div>
      <button type="submit" className="btn btn-primary btn-lg" disabled={sending}>
        {sending ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
}
