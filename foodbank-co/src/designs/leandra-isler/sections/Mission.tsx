import type { MissionContent } from '../../../content/types';
import styles from './Mission.module.css';

export default function Mission({ content }: { content: MissionContent }) {
  return (
    <section className={styles.section}>
      <hr className="hairline" />
      <div style={{ marginTop: 'var(--section-gap)' }}>
        <h2 className={styles.heading}>{content.heading}</h2>
        {content.paragraphs.map((paragraph) => (
          <p key={paragraph} className={styles.paragraph}>
            {paragraph}
          </p>
        ))}
        <p className={styles.note}>{content.smallNote}</p>
      </div>
    </section>
  );
}
