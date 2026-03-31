import React from 'react';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">KC.</div>
      <nav>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#certifications">Certifications</a>
        <a href="#contact">Contact</a>
      </nav>
    </nav>
  );
}
