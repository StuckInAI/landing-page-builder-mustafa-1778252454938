import { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';
import styles from './Navbar.module.css';

const links = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Blog', href: '#' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <a href="/" className={styles.logo}>
          <Zap size={22} className={styles.logoIcon} />
          <span>Lumina</span>
        </a>

        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href} className={styles.link}>{link.label}</a>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <a href="#" className={styles.loginBtn}>Log in</a>
          <a href="#pricing" className={styles.ctaBtn}>Get started</a>
        </div>

        <button
          className={styles.menuToggle}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={styles.mobileLink}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className={styles.mobileActions}>
            <a href="#" className={styles.loginBtn}>Log in</a>
            <a href="#pricing" className={styles.ctaBtn}>Get started</a>
          </div>
        </div>
      )}
    </nav>
  );
}
