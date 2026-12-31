import { useEffect, useState } from 'react';
import logoImg from '../assets/jigar-real-1.jpg';
import { CloseIcon, MenuIcon } from './Icons';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Results', href: '#results' },
  { label: 'Macro Calc', href: '#calculator' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a href="#top" className="brand-logo" aria-label="Train With Jigar Home">
            <span className="brand-mark">
              <img src={logoImg} alt="Train With Jigar logo" />
            </span>
            <span className="brand-text">
              <span className="brand-name">TRAIN WITH JIGAR</span>
              <span className="brand-tag">Strength &amp; Conditioning</span>
            </span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <a href="#contact" className="btn btn-primary nav-cta">
              Book Free Consult
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Toggle menu"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn btn-primary"
            onClick={() => setMobileOpen(false)}
          >
            Book Free Consult
          </a>
        </div>
      )}
    </>
  );
}
