import type { SupportersContent } from '../../../content/types';
import styles from './Supporters.module.css';

export default function Supporters({ content }: { content: SupportersContent }) {
  return (
    <section className={styles.section}>
      <hr className="hairline" />
      <div style={{ marginTop: 'var(--section-gap)' }}>
        <h2 className={styles.heading}>{content.heading}</h2>
        <p className={styles.subheading}>{content.subheading}</p>
        <div className={styles.grid}>
          {content.testimonials.map((person) => (
            <div key={person.name} className={styles.card}>
              <img className={styles.photo} src={person.photo} alt={person.name} />
              <h3 className={styles.name}>{person.name}</h3>
              <p className={styles.role}>{person.role}</p>
              <p className={styles.quote}>{person.quote}</p>
              <div className={styles.footerRow}>
                <a
                  className={styles.website}
                  href={person.website.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {person.website.label}
                </a>
                <a className={styles.donateLink} href={person.donateHref}>
                  {person.donateLabel} ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
