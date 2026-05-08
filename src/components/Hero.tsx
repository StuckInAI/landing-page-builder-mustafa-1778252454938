import { ArrowRight, Play } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.section}>
      <div className={styles.bgGlow1} />
      <div className={styles.bgGlow2} />
      <div className={styles.bgGrid} />

      <div className={styles.inner}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          <span>Introducing Lumina 2.0</span>
          <ArrowRight size={14} />
        </div>

        <h1 className={styles.headline}>
          The future of work
          <br />
          <span className={styles.gradientText}>starts here</span>
        </h1>

        <p className={styles.subheadline}>
          Lumina brings your team's tools, workflows, and ideas into one
          intelligent platform — so you can move faster, think clearer, and
          build what matters.
        </p>

        <div className={styles.actions}>
          <a href="#pricing" className={styles.primaryBtn}>
            Start for free
            <ArrowRight size={18} />
          </a>
          <button className={styles.secondaryBtn}>
            <div className={styles.playIcon}>
              <Play size={14} fill="currentColor" />
            </div>
            Watch demo
          </button>
        </div>

        <p className={styles.disclaimer}>
          No credit card required · 14-day free trial · Cancel anytime
        </p>

        <div className={styles.preview}>
          <div className={styles.previewInner}>
            <div className={styles.previewTopBar}>
              <div className={styles.dot} style={{ background: '#ef4444' }} />
              <div className={styles.dot} style={{ background: '#f59e0b' }} />
              <div className={styles.dot} style={{ background: '#10b981' }} />
              <div className={styles.previewTitle}>Lumina Dashboard</div>
            </div>
            <div className={styles.previewContent}>
              <div className={styles.previewSidebar}>
                {['Overview', 'Projects', 'Team', 'Analytics', 'Settings'].map((item) => (
                  <div key={item} className={styles.previewSidebarItem}>
                    <div className={styles.previewSidebarDot} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className={styles.previewMain}>
                <div className={styles.previewCards}>
                  {[
                    { label: 'Active Projects', value: '24', color: 'var(--color-primary-light)' },
                    { label: 'Team Members', value: '142', color: 'var(--color-accent)' },
                    { label: 'Tasks Done', value: '1,892', color: 'var(--color-success)' },
                  ].map((card) => (
                    <div key={card.label} className={styles.previewCard}>
                      <span className={styles.previewCardValue} style={{ color: card.color }}>
                        {card.value}
                      </span>
                      <span className={styles.previewCardLabel}>{card.label}</span>
                    </div>
                  ))}
                </div>
                <div className={styles.previewChart}>
                  {[40, 65, 45, 80, 60, 90, 75, 95, 70, 85].map((h, i) => (
                    <div
                      key={i}
                      className={styles.previewBar}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
