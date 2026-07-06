import type { AwardsContent } from '../../../content/types';
import styles from './AwardsBanner.module.css';

export default function AwardsBanner({ content }: { content: AwardsContent }) {
  return (
    <section className={styles.section}>
      <hr className="hairline" />
      <ul className={styles.list} style={{ marginTop: 40 }}>
        {content.items.map((item) => (
          <li key={item} className={styles.item}>
            We were awarded {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
