import type { PhotoShowcaseContent } from '../../../content/types';
import styles from './PhotoShowcase.module.css';

export default function PhotoShowcase({ content }: { content: PhotoShowcaseContent }) {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {content.images.map((image, i) => (
          <div key={image} className={styles.imageWrap}>
            <img className={styles.image} src={image} alt={`FoodBank distribution in Bali, photo ${i + 1}`} />
          </div>
        ))}
      </div>
    </section>
  );
}
