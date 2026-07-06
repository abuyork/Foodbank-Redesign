import type { AwardsContent } from '../../../content/types';
import styles from './AwardsBanner.module.css';

export default function AwardsBanner({ content }: { content: AwardsContent }) {
  return (
    <div className={styles.banner}>
      <ul className={styles.list}>
        {content.items.map((item) => (
          <li key={item} className={styles.item}>
            <span className={styles.dot}>•</span>
            <span>We were awarded {item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
