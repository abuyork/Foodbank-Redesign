import type { HeroContent } from '../../../content/types';
import heroSpecimen from '../../../assets/images/hero/hero-desktop-crop.jpg';
import styles from './Hero.module.css';

export default function Hero({ content }: { content: HeroContent }) {
  return (
    <header className={styles.hero}>
      <div className={styles.scroll}>SCROLL</div>
      <div className={styles.inner}>
        <span className="sectionLabel">Bali FoodBank</span>
        <h1 className={styles.headline}>{content.headline}</h1>
        <img className={styles.imageCard} src={heroSpecimen} alt="A child in Bali, helped by FoodBank" />
        <p className={styles.body}>{content.body}</p>
        <div className={styles.ctaRow}>
          <a className={styles.ghostButton} href="#donate">
            {content.ctaDonateLabel} →
          </a>
          <a
            className={styles.ghostButton}
            href={content.getFoodHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {content.ctaGetFoodLabel} →
          </a>
          <a className={styles.shareLink} href="#">
            {content.shareLabel}
          </a>
        </div>
      </div>
    </header>
  );
}
