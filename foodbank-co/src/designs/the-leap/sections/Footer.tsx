import type { FooterContent } from '../../../content/types';
import logoBlack from '../../../assets/images/logo/logo-black.svg';
import styles from './Footer.module.css';

export default function Footer({ content }: { content: FooterContent }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <img className={styles.logo} src={logoBlack} alt="FoodBank" />
          <p className={styles.tagline}>{content.tagline}</p>
        </div>
        <ul className={styles.links}>
          <li>
            <a className={styles.link} href={content.contactHref}>
              {content.contactLabel}
            </a>
          </li>
          <li>
            <a className={styles.link} href={content.instagramHref} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </li>
          <li>
            <a className={styles.link} href={content.facebookHref} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
