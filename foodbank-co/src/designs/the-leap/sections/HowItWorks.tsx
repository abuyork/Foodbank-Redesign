import type { HowItWorksContent } from '../../../content/types';
import styles from './HowItWorks.module.css';

export default function HowItWorks({ content }: { content: HowItWorksContent }) {
  const foodCallout = content.steps.find((step) => step.callout)?.callout;

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>{content.heading}</h2>
      <p className={styles.note}>* {content.note}</p>
      <div className={styles.row}>
        {content.steps.map((step, i) => (
          <div key={step.index} className={styles.step}>
            {i < content.steps.length - 1 && <span className={styles.arrow}>→</span>}
            <p className={styles.number}>{String(step.index).padStart(2, '0')}</p>
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <p className={styles.stepBody}>{step.body}</p>
          </div>
        ))}
      </div>
      {foodCallout && (
        <div className={styles.callout}>
          <p className={styles.calloutTitle}>{foodCallout.title}</p>
          <ul className={styles.calloutList}>
            {foodCallout.items.map((item) => (
              <li key={item} className={styles.calloutItem}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className={styles.ctaRow}>
        {content.ctaRow.map((cta, i) => (
          <a key={cta.label} className={i === 0 ? styles.limeButton : styles.outlinedButton} href={cta.href}>
            {cta.label}
          </a>
        ))}
      </div>
    </section>
  );
}
