import type { NavContent } from '../../../content/types';
import styles from './Nav.module.css';

export default function Nav({ content }: { content: NavContent }) {
  return (
    <div className={styles.wrap}>
      <nav className={styles.pill}>
        <span className={styles.label}>
          FoodBank <span className={styles.plus}>+</span>
        </span>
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
          <li>
            <a className={styles.donateLink} href={content.donateHref}>
              {content.donateLabel}
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}
