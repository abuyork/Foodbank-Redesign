import type { AwardsContent } from '../../../content/types';
import styles from './AwardsBanner.module.css';

export default function AwardsBanner({ content }: { content: AwardsContent }) {
  return (
    <div className={styles.wash}>
      <div className={styles.inner}>
        <ul className={styles.list}>
          {content.items.map((item) => (
            <li key={item} className={styles.item}>
              We were awarded {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
