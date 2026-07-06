import type { HeroContent } from '../../../content/types';
import heroSpecimen from '../../../assets/images/hero/hero-desktop-crop.jpg';
import styles from './Hero.module.css';

export default function Hero({ content }: { content: HeroContent }) {
  return (
    <header className={styles.hero}>
      <h1 className={styles.headline}>{content.headline}</h1>
      <img className={styles.image} src={heroSpecimen} alt="A child in Bali, helped by FoodBank" />
      <div className={styles.bottomRow}>
        <div>
          <p className={styles.body}>{content.body}</p>
          <div className={styles.links}>
            <a className={styles.link} href="#donate">
              {content.ctaDonateLabel} ↗
            </a>
            <a
              className={styles.link}
              href={content.getFoodHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {content.ctaGetFoodLabel} ↗
            </a>
            <a className={styles.link} href="#">
              {content.shareLabel}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
