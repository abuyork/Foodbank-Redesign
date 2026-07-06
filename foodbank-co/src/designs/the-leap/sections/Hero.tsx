import type { HeroContent } from '../../../content/types';
import heroSpecimen from '../../../assets/images/hero/hero-desktop-crop.jpg';
import styles from './Hero.module.css';

export default function Hero({ content }: { content: HeroContent }) {
  return (
    <header className={styles.hero}>
      <div>
        <h1 className={styles.headline}>{content.headline}</h1>
        <p className={styles.body}>{content.body}</p>
        <div className={styles.ctaRow}>
          <a className={styles.limeButton} href="#donate">
            {content.ctaDonateLabel}
          </a>
          <a
            className={styles.outlinedButton}
            href={content.getFoodHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {content.ctaGetFoodLabel}
          </a>
        </div>
        <a className={styles.shareLink} href="#">
          {content.shareLabel}
        </a>
      </div>
      <div className={styles.imageWrap}>
        <img className={styles.image} src={heroSpecimen} alt="A child in Bali, helped by FoodBank" />
        <div className={styles.badge}>FoodBank / Bali</div>
      </div>
    </header>
  );
}
