import type { HeroContent } from '../../../content/types';
import styles from './Hero.module.css';

export default function Hero({ content }: { content: HeroContent }) {
  return (
    <header className={styles.hero}>
      <h1 className={styles.wordmark}>{content.headline}</h1>
      <p className={styles.body}>{content.body}</p>
      <div className={styles.linkRow}>
        <a className={styles.link} href="#donate">
          {content.ctaDonateLabel}
        </a>
        <a className={styles.link} href={content.getFoodHref} target="_blank" rel="noopener noreferrer">
          {content.ctaGetFoodLabel}
        </a>
        <a className={styles.link} href="#">
          {content.shareLabel}
        </a>
      </div>
      <div className={styles.scroll}>
        <span className={styles.scrollText}>Scroll to Explore</span>
        <span className={styles.arrow}>↓</span>
      </div>
    </header>
  );
}
