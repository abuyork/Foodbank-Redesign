import type { HowItWorksContent } from '../../../content/types';
import styles from './HowItWorks.module.css';

export default function HowItWorks({ content }: { content: HowItWorksContent }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>{content.heading}</h2>
      <p className={styles.note}>
        <span className={styles.noteMark}>*</span> {content.note}
      </p>
      <div className={styles.steps}>
        {content.steps.map((step) => (
          <div key={step.index} className={styles.step}>
            <div className={styles.number}>{step.index}</div>
            <div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepBody}>{step.body}</p>
              {step.callout && (
                <div className={styles.callout}>
                  <p className={styles.calloutTitle}>{step.callout.title}</p>
                  <ul className={styles.calloutList}>
                    {step.callout.items.map((item) => (
                      <li key={item} className={styles.calloutItem}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className={styles.ctaRow}>
        {content.ctaRow.map((cta, i) => (
          <a
            key={cta.label}
            className={i === 0 ? styles.ctaFilled : styles.ctaGhost}
            href={cta.href}
          >
            {cta.label}
          </a>
        ))}
      </div>
    </section>
  );
}
