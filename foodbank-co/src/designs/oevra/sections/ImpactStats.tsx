import type { ImpactStatsContent } from '../../../content/types';
import styles from './ImpactStats.module.css';

export default function ImpactStats({ content }: { content: ImpactStatsContent }) {
  return (
    <section className={styles.section}>
      <span className="sectionLabel">Our impact</span>
      <h2 className={styles.heading}>{content.heading}</h2>
      <p className={styles.body}>{content.body}</p>
      <a className={styles.instaLink} href={content.instaHref} target="_blank" rel="noopener noreferrer">
        {content.instaLabel}
      </a>
      <div className={styles.statRow}>
        {content.stats.map((stat, i) => (
          <div key={stat.label}>
            <span className="sectionLabel" style={{ marginBottom: 8 }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <p className={styles.statValue}>{stat.value}</p>
            <p className={styles.statLabel}>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
