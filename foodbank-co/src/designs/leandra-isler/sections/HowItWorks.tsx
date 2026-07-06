import type { HowItWorksContent } from '../../../content/types';
import styles from './HowItWorks.module.css';

export default function HowItWorks({ content }: { content: HowItWorksContent }) {
  return (
    <section className={styles.section}>
      <hr className="hairline" />
      <div style={{ marginTop: 'var(--section-gap)' }}>
        <h2 className={styles.heading}>{content.heading}</h2>
        <p className={styles.note}>* {content.note}</p>
        <div>
          {content.steps.map((step) => (
            <div key={step.index} className={styles.step}>
              <span className={styles.number}>{String(step.index).padStart(2, '0')}</span>
              <div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepBody}>{step.body}</p>
                {step.callout && (
                  <>
                    <p className={styles.calloutTitle}>{step.callout.title}</p>
                    <ul className={styles.calloutList}>
                      {step.callout.items.map((item) => (
                        <li key={item} className={styles.calloutItem}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className={styles.ctaRow}>
          {content.ctaRow.map((cta) => (
            <a key={cta.label} className={styles.ctaLink} href={cta.href}>
              {cta.label} ↗
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
