import type { AwardsContent } from '../../../content/types';
import styles from './AwardsBanner.module.css';

export default function AwardsBanner({ content }: { content: AwardsContent }) {
  return (
    <div className={styles.banner}>
      <span className="sectionLabel" style={{ maxWidth: 1200, margin: '0 auto 16px', display: 'block' }}>
        Recognition
      </span>
      <ul className={styles.list}>
        {content.items.map((item) => (
          <li key={item} className={styles.item}>
            We were awarded {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
