import type { ImpactStatsContent } from '../../../content/types';
import styles from './ImpactStats.module.css';

export default function ImpactStats({ content }: { content: ImpactStatsContent }) {
  return (
    <section className={styles.section}>
      <div className={styles.textCol}>
        <h2 className={styles.heading}>{content.heading}</h2>
        <p className={styles.body}>{content.body}</p>
        <a
          className={styles.instaLink}
          href={content.instaHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content.instaLabel}
        </a>
      </div>
      <div className={styles.statGrid}>
        {content.stats.map((stat) => (
          <div key={stat.label} className={styles.statCard}>
            <p className={styles.statValue}>{stat.value}</p>
            <p className={styles.statLabel}>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
