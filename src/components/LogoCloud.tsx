import styles from './LogoCloud.module.css';

const logos = [
  'Notion',
  'Figma',
  'Linear',
  'Vercel',
  'GitHub',
  'Stripe',
  'Slack',
  'Atlassian',
];

export default function LogoCloud() {
  return (
    <section className={styles.section}>
      <p className={styles.label}>Trusted by teams at world-class companies</p>
      <div className={styles.track}>
        <div className={styles.logos}>
          {[...logos, ...logos].map((name, i) => (
            <div key={`${name}-${i}`} className={styles.logo}>
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
