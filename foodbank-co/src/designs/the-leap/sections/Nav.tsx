import type { NavContent } from '../../../content/types';
import styles from './Nav.module.css';

export default function Nav({ content }: { content: NavContent }) {
  return (
    <div style={{ padding: '16px 24px 0' }}>
      <nav className={styles.nav}>
        <img className={styles.logo} src={content.logoDark} alt="FoodBank" />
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
        <a className={styles.donateButton} href={content.donateHref}>
          {content.donateLabel}
        </a>
      </nav>
    </div>
  );
}
