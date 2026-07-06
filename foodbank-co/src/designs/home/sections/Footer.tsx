import type { FooterContent } from '../../../content/types';
import styles from './Footer.module.css';

export default function Footer({ content }: { content: FooterContent }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <img className={styles.logo} src={content.logo} alt="FoodBank" />
        <p className={styles.tagline}>{content.tagline}</p>
        <ul className={styles.links}>
          <li>
            <a className={styles.link} href={content.contactHref}>
              {content.contactLabel}
            </a>
          </li>
          <li>
            <a
              className={styles.link}
              href={content.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </li>
          <li>
            <a
              className={styles.link}
              href={content.facebookHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
