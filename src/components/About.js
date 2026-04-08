import React from 'react';

export default function About() {
  return (
    <section id="about">
      <div className="section-title">
        <h2>About <span>Me</span></h2>
        <div className="divider"></div>
      </div>
      <div className="about-grid">
        <div className="about-text">
          <h3>B.Tech IT Student & Full Stack Developer</h3>
          <p>
            I'm a passionate developer currently pursuing B.Tech in Information Technology
            at Kumaraguru College of Technology, Coimbatore (2023–2026).
          </p>
          <p>
            I have strong foundational knowledge in Full-Stack development and DevOps,
            with hands-on experience building MERN stack applications. Currently working
            as a Full Stack Developer Intern (Dec 2025 - Mar 2026).
          </p>
          <div className="about-info">
            <div><span>📅 DOB:</span><span>25 March 2002</span></div>
            <div><span>📍 City:</span><span>Kovilpatti, Thoothukudi</span></div>
            <div><span>🎓 Degree:</span><span>B.Tech - Information Technology</span></div>
            <div><span>📧 Email:</span><span>karthika2002karthi@gmail.com</span></div>
            <div><span>📱 Phone:</span><span>+91 9150483950</span></div>
          </div>
        </div>
        <div>
          <div className="about-card">
            <h4>🎓 Education</h4>
            <ul>
              <li>B.Tech IT – KCT, Coimbatore (2023–2026) | CGPA: 7.0</li>
              <li>Diploma CE – KVPC, Perundurai (2019–2021) | 95%</li>
              <li>HSC – Govt. HSS, Kalugumalai (2019) | 68.8%</li>
              <li>SSLC – Govt. HSS, Kalugumalai (2017) | 82.2%</li>
            </ul>
          </div>
          <div className="about-card" style={{ marginTop: 16 }}>
            <h4>🌟 Soft Skills</h4>
            <ul>
              <li>Problem Solving</li>
              <li>Communication</li>
              <li>Teamwork</li>
              <li>Time Management</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
