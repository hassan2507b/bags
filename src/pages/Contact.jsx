import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import useTitle from '../hooks/useTitle.js';

const MAP_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13609.483574695225!2d74.3211447!3d31.5820453!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391904e4f1b12345%3A0x8b7e2eab11f09c3!2sLahore%2C%20Pakistan!5e0!3m2!1sen!2s!4v1699800000000!5m2!1sen!2s';

export default function Contact() {
  useTitle('Contact');
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <>
      <header className="page-head">
        <span className="eyebrow">Get in touch</span>
        <h1>Contact us</h1>
        <p>Have a question or feedback? We’d love to hear from you. Fill out the form and we’ll get back to you soon.</p>
      </header>

      <div className="container narrow">
        {sent ? (
          <div className="card-box notice" role="status">
            <CheckCircle2 size={36} strokeWidth={1.4} />
            <h2>Message sent</h2>
            <p>Thank you for contacting us! We’ll get back to you soon.</p>
            <button className="btn btn-ghost" onClick={() => setSent(false)}>Send another message</button>
          </div>
        ) : (
          <form onSubmit={submit} className="card-box">
            <div className="form-grid">
              <label>Your name<input name="name" required autoComplete="name" /></label>
              <label>Email address<input name="email" type="email" required autoComplete="email" /></label>
              <label className="span2">Subject<input name="subject" /></label>
              <label className="span2">Your message<textarea name="message" rows="5" required /></label>
            </div>
            <button className="btn btn-primary" type="submit">Send message</button>
          </form>
        )}
      </div>

      <div className="map-wrap container narrow">
        <iframe title="Our location in Lahore, Pakistan" src={MAP_SRC} loading="lazy" allowFullScreen />
      </div>
    </>
  );
}
