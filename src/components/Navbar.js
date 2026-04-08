import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="navbar-logo">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#4F46E5"/>
            <path d="M8 8h10a6 6 0 010 12H8V8z" fill="white"/>
            <rect x="8" y="22" width="16" height="2.5" rx="1.25" fill="white" opacity="0.6"/>
          </svg>
          <span className="navbar-logo-text">Folio</span>
        </a>

        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <li><a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a></li>
          <li><a href="#features" onClick={() => setMenuOpen(false)}>Features</a></li>
          <li><a href="#compare" onClick={() => setMenuOpen(false)}>Why Folio</a></li>
          <li><a href="#testimonials" onClick={() => setMenuOpen(false)}>Customers</a></li>
        </ul>

        <div className="navbar-actions">
          <a href="#cta" className="btn btn-ghost">Sign in</a>
          <a href="#cta" className="btn btn-primary">Get started free</a>
        </div>

        <button className="navbar-hamburger" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  );
}
