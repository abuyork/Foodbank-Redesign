import type { PaymentMethodsContent } from '../../../content/types';
import styles from './PaymentMethods.module.css';

export default function PaymentMethods({ content }: { content: PaymentMethodsContent }) {
  return (
    <section id="donate" className={styles.section}>
      <hr className="hairline" />
      <div className={styles.grid}>
        <div className={styles.col}>
          <h3 className={styles.heading}>{content.cards.heading}</h3>
          <p className={styles.body}>{content.cards.body}</p>
          <a className={styles.link} href="#donate">
            Donate with card ↗
          </a>
        </div>
        <div className={styles.col}>
          <h3 className={styles.heading}>{content.paypal.heading}</h3>
          <a
            className={styles.link}
            href={content.paypal.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            Donate via PayPal ↗
          </a>
          <p className={styles.note}>{content.paypal.note}</p>
        </div>
      </div>
    </section>
  );
}
