import { ArrowRight, Sparkles } from 'lucide-react';
import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section className={styles.section}>
      <div className={styles.glow1} />
      <div className={styles.glow2} />
      <div className={styles.inner}>
        <div className={styles.iconWrap}>
          <Sparkles size={28} className={styles.icon} />
        </div>
        <h2 className={styles.title}>
          Ready to transform
          <br />
          <span className={styles.gradientText}>how your team works?</span>
        </h2>
        <p className={styles.subtitle}>
          Join 50,000+ teams already using Lumina to ship faster, collaborate
          better, and achieve more — starting today.
        </p>
        <div className={styles.actions}>
          <a href="#pricing" className={styles.primaryBtn}>
            Start for free
            <ArrowRight size={18} />
          </a>
          <a href="#" className={styles.secondaryBtn}>
            Talk to sales
          </a>
        </div>
        <p className={styles.footnote}>No credit card required · Set up in minutes</p>
      </div>
    </section>
  );
}
