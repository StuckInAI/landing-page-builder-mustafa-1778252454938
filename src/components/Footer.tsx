import { Zap, Github, Twitter, Linkedin } from 'lucide-react';
import styles from './Footer.module.css';

const links = [
  {
    heading: 'Product',
    items: ['Features', 'Pricing', 'Changelog', 'Roadmap'],
  },
  {
    heading: 'Company',
    items: ['About', 'Blog', 'Careers', 'Press'],
  },
  {
    heading: 'Resources',
    items: ['Docs', 'API Reference', 'Status', 'Community'],
  },
  {
    heading: 'Legal',
    items: ['Privacy', 'Terms', 'Security', 'Cookies'],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="/" className={styles.logo}>
              <Zap size={20} className={styles.logoIcon} />
              <span>Lumina</span>
            </a>
            <p className={styles.tagline}>
              The all-in-one platform for modern teams. Build faster, think
              clearer, ship better.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialLink} aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href="#" className={styles.socialLink} aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="#" className={styles.socialLink} aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className={styles.nav}>
            {links.map((col) => (
              <div key={col.heading} className={styles.col}>
                <h4 className={styles.colHeading}>{col.heading}</h4>
                <ul className={styles.colLinks}>
                  {col.items.map((item) => (
                    <li key={item}>
                      <a href="#" className={styles.colLink}>{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <span className={styles.copy}>
            © {new Date().getFullYear()} Lumina, Inc. All rights reserved.
          </span>
          <span className={styles.copy}>Made with ♥ for builders</span>
        </div>
      </div>
    </footer>
  );
}
