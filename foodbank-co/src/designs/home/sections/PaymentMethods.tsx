import type { PaymentMethodsContent } from '../../../content/types';
import paypalLogo from '../../../assets/images/icons/paypal-w-cards-white.svg';
import styles from './PaymentMethods.module.css';

export default function PaymentMethods({ content }: { content: PaymentMethodsContent }) {
  return (
    <section id="donate" className={styles.section}>
      <div className={styles.grid}>
        <div className={styles.card}>
          <h3 className={styles.heading}>{content.cards.heading}</h3>
          <p className={styles.body}>{content.cards.body}</p>
          <button type="button" className={styles.button}>
            Donate with card
          </button>
        </div>
        <div className={styles.card}>
          <h3 className={styles.heading}>{content.paypal.heading}</h3>
          <img className={styles.paypalLogo} src={paypalLogo} alt="PayPal" />
          <a
            className={styles.button}
            href={content.paypal.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            Donate via PayPal
          </a>
          <p className={styles.note}>{content.paypal.note}</p>
        </div>
      </div>
    </section>
  );
}
