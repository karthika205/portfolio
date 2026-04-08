import React from 'react';

const projects = [
  {
    icon: '🏦',
    title: 'Online Banking Management System',
    desc: 'A secure MERN stack app with JWT-based authentication, bcrypt password hashing, and role-based access control for managing users and transactions.',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT', 'bcrypt', 'RBAC'],
    link: 'https://github.com/karthika205/Online-Banking-Management-System',
  },
  {
    icon: '🌾',
    title: 'AI-Powered Crop & Soil Health Monitoring System',
    desc: 'Built a Python and Streamlit-based application for crop recommendation and plant disease detection using machine learning and deep learning, with multilingual and voice-enabled outputs for better accessibility.',
    tags: ['Python', 'Streamlit', 'Machine Learning', 'Deep Learning', 'TensorFlow'],
    link: 'https://github.com/karthika205/Soil-Crop-Health-Monitoring',
  },
  {
    icon: '🍽️',
    title: 'Restaurant & Cafe Management System',
    desc: 'A MERN stack web app for table reservations, menu updates, and order tracking with real-time features and an admin dashboard.',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Admin Dashboard'],
    link: 'https://github.com/karthika205/Restaurant-system',
  },
];

export default function Projects() {
  const handleCardClick = (link) => {
    if (link) {
      window.open(link, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="projects">
      <div className="section-title">
        <h2>My <span>Projects</span></h2>
        <div className="divider"></div>
      </div>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <div
            className="project-card"
            key={i}
            onClick={() => handleCardClick(p.link)}
            style={{ cursor: p.link ? 'pointer' : 'default' }}
          >
            <div className="project-icon">{p.icon}</div>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <div className="project-tags">
              {p.tags.map(t => <span className="project-tag" key={t}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}