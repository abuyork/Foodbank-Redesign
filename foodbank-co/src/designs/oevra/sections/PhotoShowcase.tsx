import type { PhotoShowcaseContent } from '../../../content/types';
import styles from './PhotoShowcase.module.css';

export default function PhotoShowcase({ content }: { content: PhotoShowcaseContent }) {
  return (
    <section className={styles.section}>
      <span className={`sectionLabel ${styles.label}`}>From the field</span>
      <div className={styles.strip}>
        {content.images.map((image, i) => (
          <img
            key={image}
            className={styles.imageCard}
            src={image}
            alt={`FoodBank distribution in Bali, photo ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
