import { Star } from 'lucide-react';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    quote:
      'Lumina replaced five tools for us overnight. Our team\'s velocity went up by 40% in the first month alone.',
    author: 'Sarah Chen',
    role: 'CTO',
    company: 'Arclight Labs',
    initials: 'SC',
    color: '#7c3aed',
  },
  {
    quote:
      'The analytics alone are worth the price. We finally understand where time goes and can actually fix it.',
    author: 'Marcus Webb',
    role: 'Head of Engineering',
    company: 'Pulse Systems',
    initials: 'MW',
    color: '#0891b2',
  },
  {
    quote:
      'I\'ve tried everything. Lumina is the only platform where my design team and dev team are both happy.',
    author: 'Priya Nair',
    role: 'VP of Product',
    company: 'Driftwave',
    initials: 'PN',
    color: '#059669',
  },
  {
    quote:
      'Setup took 20 minutes. We were shipping faster that same afternoon. Unbelievable onboarding experience.',
    author: 'James Okoye',
    role: 'Founder',
    company: 'Tokenframe',
    initials: 'JO',
    color: '#d97706',
  },
  {
    quote:
      'Security was our biggest concern. Lumina\'s SOC 2 certification and SSO made it a no-brainer for our compliance team.',
    author: 'Elena Kovacs',
    role: 'CISO',
    company: 'Nexora Financial',
    initials: 'EK',
    color: '#db2777',
  },
  {
    quote:
      'The integrations are seamless. Everything just works — GitHub, Slack, Figma — all without any custom scripts.',
    author: 'Tom Reeves',
    role: 'Engineering Manager',
    company: 'Skyforge',
    initials: 'TR',
    color: '#6d28d9',
  },
];

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Testimonials</span>
          <h2 className={styles.title}>Loved by builders everywhere</h2>
          <p className={styles.subtitle}>
            Join thousands of teams who've made Lumina their command center.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t) => (
            <div key={t.author} className={styles.card}>
              <div className={styles.stars}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
              <p className={styles.quote}>"{t.quote}"</p>
              <div className={styles.author}>
                <div
                  className={styles.avatar}
                  style={{ background: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className={styles.authorName}>{t.author}</div>
                  <div className={styles.authorRole}>
                    {t.role} · {t.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
