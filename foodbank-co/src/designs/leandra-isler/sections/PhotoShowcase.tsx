import type { PhotoShowcaseContent } from '../../../content/types';
import styles from './PhotoShowcase.module.css';

export default function PhotoShowcase({ content }: { content: PhotoShowcaseContent }) {
  return (
    <section className={styles.section}>
      <hr className="hairline" />
      <p className={styles.label} style={{ marginTop: 40 }}>
        Specimens from the field
      </p>
      <div className={styles.strip}>
        {content.images.map((image, i) => (
          <img
            key={image}
            className={styles.image}
            src={image}
            alt={`FoodBank distribution in Bali, photo ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
