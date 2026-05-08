import { Zap, Shield, BarChart2, Users, Layers, Globe } from 'lucide-react';
import styles from './Features.module.css';

const features = [
  {
    Icon: Zap,
    title: 'Blazing Fast',
    description:
      'Built on cutting-edge infrastructure that delivers sub-100ms response times globally, no matter where your team is.',
    gradient: 'linear-gradient(135deg, #7c3aed, #8b5cf6)',
  },
  {
    Icon: Shield,
    title: 'Enterprise Security',
    description:
      'SOC 2 Type II certified with end-to-end encryption, SSO, and fine-grained access controls to keep your data safe.',
    gradient: 'linear-gradient(135deg, #0891b2, #06b6d4)',
  },
  {
    Icon: BarChart2,
    title: 'Powerful Analytics',
    description:
      'Real-time dashboards and AI-powered insights help you understand your team\'s performance and bottlenecks at a glance.',
    gradient: 'linear-gradient(135deg, #059669, #10b981)',
  },
  {
    Icon: Users,
    title: 'Team Collaboration',
    description:
      'Multiplayer editing, threaded comments, and smart notifications keep everyone in sync without the noise.',
    gradient: 'linear-gradient(135deg, #d97706, #f59e0b)',
  },
  {
    Icon: Layers,
    title: 'Seamless Integrations',
    description:
      'Connect with 200+ tools including Slack, GitHub, Figma, and Notion. One platform, zero context switching.',
    gradient: 'linear-gradient(135deg, #db2777, #ec4899)',
  },
  {
    Icon: Globe,
    title: 'Global Scale',
    description:
      'Deploy across 30+ regions with automatic failover and 99.99% uptime SLA. Your team works, even when things break.',
    gradient: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Features</span>
          <h2 className={styles.title}>Everything your team needs</h2>
          <p className={styles.subtitle}>
            Lumina combines the best parts of your favorite tools into one
            cohesive experience — without the complexity.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map(({ Icon, title, description, gradient }) => (
            <div key={title} className={styles.card}>
              <div className={styles.iconWrap} style={{ background: gradient }}>
                <Icon size={22} color="#fff" />
              </div>
              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardDesc}>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
