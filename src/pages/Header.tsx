import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import './Landing.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`hm-header ${scrolled ? 'hm-header-scrolled' : ''}`}>
      <div className="hm-header-inner">
        <Link to="/" className="hm-brand">
          <img src={logo} alt="HomeMade" className="hm-logo" />
          <span className="hm-title">HomeMade</span>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hm-nav hm-nav-desktop">
          <Link to="/#features">Features</Link>
          <Link to="/blog">Blog</Link>
          <a href="#how-it-works">How it Works</a>
          <Link to="/contact">Contact Us</Link>
          <a href="#download">Download</a>
          <button className="hm-cta">Get Started</button>
        </nav>

        {/* Mobile Hamburger */}
        <button 
          className={`hm-hamburger ${menuOpen ? 'open' : ''}`} 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`hm-mobile-overlay ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)} />
      
      {/* Mobile Menu */}
      <nav className={`hm-mobile-menu ${menuOpen ? 'open' : ''}`}>
        <Link to="/#features" onClick={() => setMenuOpen(false)}>Features</Link>
        <Link to="/blog" onClick={() => setMenuOpen(false)}>Blog</Link>
        <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it Works</a>
        <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact Us</Link>
        <a href="#download" onClick={() => setMenuOpen(false)}>Download</a>
        <button className="hm-cta" onClick={() => setMenuOpen(false)}>Get Started</button>
      </nav>
    </header>
  );
}