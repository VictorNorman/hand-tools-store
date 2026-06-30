import ContactInfo from '../components/ContactInfo';
import ContactForm from '../components/ContactForm';

export default function ContactPage() {
  return (
    <div className="contact-page">
      <section className="page-hero">
        <h1>Contact Us</h1>
        <p>Our team typically responds within 1 business day.</p>
      </section>
      <div className="contact-layout">
        <ContactInfo />
        <div className="contact-form-wrap">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
