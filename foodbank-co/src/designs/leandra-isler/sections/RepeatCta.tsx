import type { RepeatCtaContent } from '../../../content/types';
import styles from './RepeatCta.module.css';

export default function RepeatCta({ content }: { content: RepeatCtaContent }) {
  return (
    <section className={styles.section}>
      <hr className="hairline" />
      <div style={{ marginTop: 'var(--section-gap)' }}>
        <p className={styles.body}>{content.body}</p>
        <a className={styles.cta} href={content.ctaHref}>
          {content.ctaLabel} ↗
        </a>
      </div>
    </section>
  );
}
