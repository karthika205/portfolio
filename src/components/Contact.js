import React, { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" style={{ background: '#0d0d15', maxWidth: '100%', padding: '80px 60px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div className="section-title">
          <h2>Get In <span>Touch</span></h2>
          <div className="divider"></div>
        </div>
        <div className="contact-wrapper">
          <div className="contact-info">
            <h3>Let's work together!</h3>
            <p>I’m currently working as a Full Stack Developer Intern and looking for full-time opportunities to begin my professional career and enhance my skills.</p>
            <div className="contact-links">
              <a href="mailto:karthika2002karthi@gmail.com" className="contact-link">
                <span>📧</span><span>karthika2002karthi@gmail.com</span>
              </a>
              <a href="tel:+919150483950" className="contact-link">
                <span>📱</span><span>+91 9150483950</span>
              </a>
              <a href="https://github.com/karthika205" target="_blank" rel="noreferrer" className="contact-link">
                <span>🐙</span><span>github.com/karthika205</span>
              </a>
              <a href="https://www.linkedin.com/in/karthika-c25" target="_blank" rel="noreferrer" className="contact-link">
                <span>💼</span><span>linkedin.com/in/karthika-c25</span>
              </a>
              <div className="contact-link">
                <span>📍</span><span>Kovilpatti, Thoothukudi, Tamil Nadu</span>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            {sent && <p style={{ color: '#34d399', fontSize: '0.9rem' }}>✅ Message sent successfully!</p>}
            <input
              placeholder="Your Name" value={form.name}
              onChange={e => setForm({...form, name: e.target.value})} required />
            <input
              type="email" placeholder="Your Email" value={form.email}
              onChange={e => setForm({...form, email: e.target.value})} required />
            <textarea
              placeholder="Your Message" value={form.message}
              onChange={e => setForm({...form, message: e.target.value})} required />
            <button type="submit" className="btn-send">Send Message 🚀</button>
          </form>
        </div>
      </div>
    </section>
  );
}
