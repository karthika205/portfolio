import React from 'react';

const skills = [
  { title: '💻 Languages', tags: ['C', 'C++', 'Python', 'Java', 'JavaScript'] },
  { title: '🌐 Web Technologies', tags: ['HTML5', 'CSS3', 'React.js', 'Node.js', 'Express.js'] },
  { title: '🗄️ Database', tags: ['MongoDB', 'SQL'] },
  { title: '🛠️ Tools & Platforms', tags: ['Git', 'GitHub', 'Docker'] },
];

export default function Skills() {
  return (
    <section id="skills" style={{ background: '#0d0d15', maxWidth: '100%', padding: '80px 60px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div className="section-title">
          <h2>Technical <span>Skills</span></h2>
          <div className="divider"></div>
        </div>
        <div className="skills-grid">
          {skills.map((s, i) => (
            <div className="skill-card" key={i}>
              <h4>{s.title}</h4>
              <div className="skill-tags">
                {s.tags.map(t => <span className="skill-tag" key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
