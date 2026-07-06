import type { FooterContent } from '../../../content/types';
import { siteContent } from '../../../content/content';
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
        <div className={styles.col}>
          {siteContent.nav.links.map((link) => (
            <a
              key={link.label}
              className={styles.link}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className={styles.col}>
          <a className={styles.link} href={content.instagramHref} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a className={styles.link} href={content.facebookHref} target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}
