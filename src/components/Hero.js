import React from 'react';

export default function Hero() {
  return (
    <div className="hero">
      <div>
        <div className="hero-tag">👋 Welcome to my Portfolio</div>
        <h1>Hi, I'm <span>Karthika C</span></h1>
        <h1>Full Stack Developer</h1>
        <p>
          B.Tech IT Student passionate about building modern web applications
          using MERN stack, with experience in Full Stack Developer internship.
        </p>
        <div className="hero-btns">
          <a href="#projects" className="btn-hero-primary">View Projects</a>
          <a href="#contact" className="btn-hero-outline">Contact Me</a>
        </div>
      </div>
    </div>
  );
}
