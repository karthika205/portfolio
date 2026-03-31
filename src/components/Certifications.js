import React from 'react';

const certs = [
  { icon: '🌐', title: 'HTML, CSS, JavaScript', org: 'Coursera' },
  { icon: '☕', title: 'Java Programming',       org: 'Coursera' },
  { icon: '☁️', title: 'Cloud Foundations',      org: 'AWS Academy' },
  { icon: '💻', title: 'Full Stack Developer',   org: 'IBM' },
  { icon: '⚙️', title: 'Principles of DevOps & Software Engineering', org: 'Coursera' },
  { icon: '📊', title: 'Data Modeling in Power BI', org: 'Coursera' },
];

export default function Certifications() {
  return (
    <section id="certifications" style={{ background: '#0d0d15', maxWidth: '100%', padding: '80px 60px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div className="section-title">
          <h2>My <span>Certifications</span></h2>
          <div className="divider"></div>
        </div>
        <div className="cert-grid">
          {certs.map((c, i) => (
            <div className="cert-card" key={i}>
              <div className="cert-icon">{c.icon}</div>
              <div className="cert-info">
                <h4>{c.title}</h4>
                <p>{c.org}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
