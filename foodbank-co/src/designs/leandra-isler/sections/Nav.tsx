import type { NavContent } from '../../../content/types';
import styles from './Nav.module.css';

export default function Nav({ content }: { content: NavContent }) {
  return (
    <nav className={styles.nav}>
      <div className={styles.brand}>
        <img className={styles.brandLogo} src={content.logoDark} alt="" />
        <span>FoodBank / Bali</span>
      </div>
      <ul className={styles.links}>
        {content.links.map((link) => (
          <li key={link.label}>
            <a
              className={styles.link}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <a className={styles.donateLink} href={content.donateHref}>
        {content.donateLabel} ↗
      </a>
    </nav>
  );
}
